import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAdminActivity, requireAdminApi } from "@/lib/auth";
import { slugify } from "@/lib/utils";

export const dynamic = "force-dynamic";

const createProductSchema = z.object({
  sku: z.string().min(2),
  name: z.string().min(3),
  slug: z.string().optional(),
  categoryId: z.string().min(1),
  shortSummary: z.string().optional(),
  description: z.string().min(10),
  goldType: z.string().min(2),
  goldPurity: z.string().min(2),
  diamondCarat: z.coerce.number().nullable().optional(),
  diamondColour: z.string().nullable().optional(),
  diamondClarity: z.string().nullable().optional(),
  jewelleryWeight: z.coerce.number().nullable().optional(),
  settingType: z.string().nullable().optional(),
  specifications: z.string().nullable().optional(),
  price: z.coerce.number().nonnegative(),
  discountPrice: z.coerce.number().nonnegative().nullable().optional(),
  priceVisible: z.boolean().optional(),
  stockStatus: z.string().optional(),
  stockQty: z.coerce.number().int().nonnegative().optional(),
  certification: z.string().nullable().optional(),
  isFeatured: z.boolean().optional(),
  isNewArrival: z.boolean().optional(),
  isPublished: z.boolean().optional(),
  images: z.array(z.object({ url: z.string().min(1), alt: z.string().optional(), isPrimary: z.boolean().optional() })).optional(),
  sequence360: z.array(z.string()).optional(),
});

export async function GET(req: Request) {
  const { errorResponse } = await requireAdminApi("products:read");
  if (errorResponse) return errorResponse;

  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim() || "";
  const status = searchParams.get("status") || "all";

  const where: Record<string, unknown> = { isArchived: false };
  if (status === "published") where.isPublished = true;
  if (status === "draft") where.isPublished = false;
  if (status === "archived") where.isArchived = true;
  if (q) {
    where.OR = [{ name: { contains: q } }, { sku: { contains: q } }];
  }

  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where,
      include: {
        category: true,
        images: { orderBy: { sortOrder: "asc" } },
        _count: { select: { priceHistory: true } },
      },
      orderBy: { updatedAt: "desc" },
    }),
    prisma.productCategory.findMany({ orderBy: { displayOrder: "asc" } }),
  ]);

  return NextResponse.json({ products, categories });
}

export async function POST(req: Request) {
  const { admin, errorResponse } = await requireAdminApi("products:write");
  if (errorResponse || !admin) return errorResponse!;

  try {
    const body = await req.json();
    const parsed = createProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid product data" }, { status: 400 });
    }

    const d = parsed.data;
    const baseSlug = slugify(d.slug || d.name);
    const existingSlug = await prisma.product.findUnique({ where: { slug: baseSlug } });
    const slug = existingSlug ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const existingSku = await prisma.product.findUnique({ where: { sku: d.sku.trim().toUpperCase() } });
    if (existingSku) {
      return NextResponse.json({ error: "A product with this SKU already exists" }, { status: 409 });
    }

    const product = await prisma.$transaction(async (tx) => {
      const created = await tx.product.create({
        data: {
          sku: d.sku.trim().toUpperCase(),
          name: d.name.trim(),
          slug,
          categoryId: d.categoryId,
          shortSummary: d.shortSummary?.trim() || null,
          description: d.description.trim(),
          goldType: d.goldType,
          goldPurity: d.goldPurity,
          diamondCarat: d.diamondCarat ?? null,
          diamondColour: d.diamondColour ?? null,
          diamondClarity: d.diamondClarity ?? null,
          jewelleryWeight: d.jewelleryWeight ?? null,
          settingType: d.settingType ?? null,
          specifications: d.specifications ?? null,
          price: d.price,
          discountPrice: d.discountPrice || null,
          priceVisible: d.priceVisible ?? true,
          stockStatus: d.stockStatus || "IN_STOCK",
          stockQty: d.stockQty ?? 1,
          certification: d.certification || null,
          isFeatured: d.isFeatured ?? false,
          isNewArrival: d.isNewArrival ?? false,
          isPublished: d.isPublished ?? true,
          isSampleData: false,
          sequence360: d.sequence360?.length ? JSON.stringify(d.sequence360) : null,
          images: {
            create: (d.images?.length ? d.images : [{ url: "/images/hero-necklace.jpg", alt: d.name, isPrimary: true }]).map(
              (img, idx) => ({
                url: img.url,
                alt: img.alt || d.name,
                isPrimary: img.isPrimary ?? idx === 0,
                sortOrder: idx,
              })
            ),
          },
        },
        include: { category: true, images: true },
      });

      await tx.productPriceHistory.create({
        data: {
          productId: created.id,
          previousPrice: created.price,
          newPrice: created.price,
          previousDiscount: created.discountPrice,
          newDiscount: created.discountPrice,
          reason: "Initial SKU creation",
          changedById: admin.id,
          changedByName: admin.name,
        },
      });

      return created;
    });

    await logAdminActivity({
      adminId: admin.id,
      adminName: admin.name,
      action: "PRODUCT_CREATE",
      entityType: "Product",
      entityId: product.id,
      summary: `Created product ${product.sku} — ${product.name}`,
      ipAddress: getClientIp(req),
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    console.error("Admin product create error:", err);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
