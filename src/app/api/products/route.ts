import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category") || "";
    const q = searchParams.get("q")?.trim() || "";
    const purity = searchParams.get("purity") || "";
    const metal = searchParams.get("metal") || "";
    const sort = searchParams.get("sort") || "featured";
    const featuredOnly = searchParams.get("featured") === "true";

    const where: Record<string, unknown> = {
      isPublished: true,
      isArchived: false,
    };

    if (category && category !== "all") {
      where.category = { slug: category };
    }
    if (purity && purity !== "all") {
      where.goldPurity = purity;
    }
    if (metal && metal !== "all") {
      where.goldType = metal;
    }
    if (featuredOnly) {
      where.isFeatured = true;
    }
    if (q) {
      where.OR = [
        { name: { contains: q } },
        { sku: { contains: q } },
        { description: { contains: q } },
        { settingType: { contains: q } },
      ];
    }

    let orderBy: Record<string, string>[] = [{ isFeatured: "desc" }, { createdAt: "desc" }];
    if (sort === "price_asc") orderBy = [{ price: "asc" }];
    else if (sort === "price_desc") orderBy = [{ price: "desc" }];
    else if (sort === "newest") orderBy = [{ isNewArrival: "desc" }, { createdAt: "desc" }];
    else if (sort === "popular") orderBy = [{ viewsCount: "desc" }];

    const [products, settings] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          category: { select: { id: true, name: true, slug: true } },
          images: { orderBy: { sortOrder: "asc" } },
        },
        orderBy,
      }),
      getSiteSettings(),
    ]);

    // Respect global & per-product price visibility on public API responses
    const serialized = products.map((p) => {
      const canShowPrice = settings.show_public_prices && p.priceVisible;
      return {
        ...p,
        price: canShowPrice ? p.price : null,
        discountPrice: canShowPrice ? p.discountPrice : null,
        displayPriceEnabled: canShowPrice,
      };
    });

    return NextResponse.json({
      products: serialized,
      globalShowPrices: settings.show_public_prices,
      currency: settings.price_currency,
    });
  } catch (err) {
    console.error("Products GET error:", err);
    return NextResponse.json({ error: "Failed to load products" }, { status: 500 });
  }
}
