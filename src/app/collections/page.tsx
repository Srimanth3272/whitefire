import React, { Suspense } from "react";
import type { Metadata } from "next";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { FALLBACK_PRODUCTS, FALLBACK_CATEGORIES } from "@/lib/fallback-data";
import { SiteShell } from "@/components/layout/SiteShell";
import { CatalogueClient } from "@/components/product/CatalogueClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Product Catalogue",
  description:
    "Explore WhiteFire Diamonds India Pvt Ltd collections: 22K closed setting, 18K open setting, diamond nose pins, platinum jewellery, solitaires, and custom pieces.",
};

export default async function CollectionsPage() {
  const settings = await getSiteSettings();
  let categories: any[] = [];
  let rawProducts: any[] = [];
  if (isDatabaseConfigured) {
    try {
      [categories, rawProducts] = await Promise.all([
        prisma.productCategory.findMany({ where: { isActive: true }, orderBy: { displayOrder: "asc" } }),
        prisma.product.findMany({
          where: { isPublished: true, isArchived: false },
          include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
          orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
        }),
      ]);
    } catch (err) {
      console.warn("Collections DB fallback:", err instanceof Error ? err.message : err);
    }
  }

  const finalCategories = categories.length > 0 ? categories : FALLBACK_CATEGORIES;
  const initialProducts = rawProducts.length > 0
    ? rawProducts.map((p) => ({
        ...p,
        price: settings.show_public_prices && p.priceVisible ? p.price : null,
        discountPrice: settings.show_public_prices && p.priceVisible ? p.discountPrice : null,
        displayPriceEnabled: settings.show_public_prices && p.priceVisible,
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      }))
    : FALLBACK_PRODUCTS;

  return (
    <SiteShell settings={settings}>
      <Suspense fallback={<div className="p-20 text-center text-ivory-dim">Loading catalogue...</div>}>
        <CatalogueClient initialProducts={initialProducts} categories={finalCategories} />
      </Suspense>
    </SiteShell>
  );
}
