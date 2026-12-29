import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAdminActivity, requireAdminApi } from "@/lib/auth";

const updateSchema = z.object({
  name: z.string().min(3).optional(),
  categoryId: z.string().optional(),
  shortSummary: z.string().nullable().optional(),
  description: z.string().min(10).optional(),
  goldType: z.string().optional(),
  goldPurity: z.string().optional(),
  diamondCarat: z.coerce.number().nullable().optional(),
  diamondColour: z.string().nullable().optional(),
  diamondClarity: z.string().nullable().optional(),
  jewelleryWeight: z.coerce.number().nullable().optional(),
  settingType: z.string().nullable().optional(),
  specifications: z.string().nullable().optional(),
  priceVisible: z.boolean().optional(),
  stockStatus: z.string().optional(),
  stockQty: z.coerce.number().int().nonnegative().optional(),
  certification: z.string().nullable().optional(),
  isFeatured: z.boolean().optional(),
  isNewArrival: z.boolean().optional(),
  isPublished: z.boolean().optional(),
  isArchived: z.boolean().optional(),
  images: z.array(z.object({ url: z.string().min(1), alt: z.string().optional(), isPrimary: z.boolean().optional() })).optional(),
  sequence360: z.array(z.string()).optional(),
});

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const { errorResponse } = await requireAdminApi("products:read");
  if (errorResponse) return errorResponse;

  const product = await prisma.product.findUnique({
    where: { id: params.id },
    include: {
      category: true,
      images: { orderBy: { sortOrder: "asc" } },
      priceHistory: { orderBy: { createdAt: "desc" } },
    },
  });
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ product });
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const { admin, errorResponse } = await requireAdminApi("products:write");
  if (errorResponse || !admin) return errorResponse!;

  try {
    const body = await req.json();
    const parsed = updateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid update" }, { status: 400 });
    }

    const { images, sequence360, ...fields } = parsed.data;

    const updated = await prisma.$transaction(async (tx) => {
      if (images) {
        await tx.productImage.deleteMany({ where: { productId: params.id } });
        await tx.productImage.createMany({
          data: images.map((img, i) => ({
            productId: params.id,
            url: img.url,
            alt: img.alt || fields.name || "WhiteFire Jewellery",
            isPrimary: img.isPrimary ?? i === 0,
            sortOrder: i,
          })),
        });
      }

      return tx.product.update({
        where: { id: params.id },
        data: {
          ...fields,
          ...(sequence360 !== undefined ? { sequence360: JSON.stringify(sequence360) } : {}),
        },
        include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
      });
    });

    await logAdminActivity({
      adminId: admin.id,
      adminName: admin.name,
      action: "PRODUCT_UPDATE",
      entityType: "Product",
      entityId: updated.id,
      summary: `Updated product ${updated.sku} — ${updated.name}`,
      ipAddress: getClientIp(req),
    });

    return NextResponse.json({ product: updated });
  } catch (err) {
    console.error("Product update error:", err);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { admin, errorResponse } = await requireAdminApi("products:delete");
  if (errorResponse || !admin) return errorResponse!;

  try {
    const product = await prisma.product.findUnique({ where: { id: params.id } });
    if (!product) return NextResponse.json({ error: "Product not found" }, { status: 404 });

    await prisma.product.update({
      where: { id: params.id },
      data: { isArchived: true, isPublished: false },
    });

    await logAdminActivity({
      adminId: admin.id,
      adminName: admin.name,
      action: "PRODUCT_ARCHIVE",
      entityType: "Product",
      entityId: product.id,
      summary: `Archived product ${product.sku} — ${product.name}`,
      ipAddress: getClientIp(req),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to archive product" }, { status: 500 });
  }
}
