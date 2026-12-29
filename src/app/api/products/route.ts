import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { FALLBACK_PRODUCTS } from "@/lib/fallback-data";

export const dynamic = "force-dynamic";

function filterFallbackProducts(params: URLSearchParams, globalShowPrices: boolean) {
  const category = params.get("category") || "";
  const q = params.get("q")?.trim().toLowerCase() || "";
  const purity = params.get("purity") || "";
  const metal = params.get("metal") || "";
  const sort = params.get("sort") || "featured";
  const featuredOnly = params.get("featured") === "true";

  let list = [...FALLBACK_PRODUCTS];
  if (category && category !== "all") list = list.filter((p) => p.category.slug === category);
  if (purity && purity !== "all") list = list.filter((p) => p.goldPurity === purity);
  if (metal && metal !== "all") list = list.filter((p) => p.goldType === metal);
  if (featuredOnly) list = list.filter((p) => p.isFeatured);
  if (q) {
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.settingType || "").toLowerCase().includes(q)
    );
  }
  if (sort === "price_asc") list.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
  else if (sort === "price_desc") list.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
  else if (sort === "popular") list.sort((a, b) => b.viewsCount - a.viewsCount);

  return list.map((p) => {
    const canShow = globalShowPrices && p.priceVisible;
    return { ...p, price: canShow ? p.price : null, discountPrice: canShow ? p.discountPrice : null, displayPriceEnabled: canShow };
  });
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const settings = await getSiteSettings();

  if (!isDatabaseConfigured) {
    return NextResponse.json({
      products: filterFallbackProducts(searchParams, settings.show_public_prices),
      globalShowPrices: settings.show_public_prices,
      currency: settings.price_currency,
    });
  }

  try {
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

    const [products] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          category: { select: { id: true, name: true, slug: true } },
          images: { orderBy: { sortOrder: "asc" } },
        },
        orderBy,
      }),
    ]);

    if (products.length === 0 && !category && !q && !purity && !metal) {
      return NextResponse.json({
        products: filterFallbackProducts(searchParams, settings.show_public_prices),
        globalShowPrices: settings.show_public_prices,
        currency: settings.price_currency,
      });
    }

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
    console.error("Products GET fallback:", err);
    return NextResponse.json({
      products: filterFallbackProducts(searchParams, settings.show_public_prices),
      globalShowPrices: settings.show_public_prices,
      currency: settings.price_currency,
    });
  }
}
