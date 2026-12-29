import React, { Suspense } from "react";
import type { Metadata } from "next";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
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

  const initialProducts = rawProducts.map((p) => ({
    ...p,
    price: settings.show_public_prices && p.priceVisible ? p.price : null,
    discountPrice: settings.show_public_prices && p.priceVisible ? p.discountPrice : null,
    displayPriceEnabled: settings.show_public_prices && p.priceVisible,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }));

  return (
    <SiteShell settings={settings}>
      <Suspense fallback={<div className="p-20 text-center text-ivory-dim">Loading catalogue...</div>}>
        <CatalogueClient initialProducts={initialProducts} categories={categories} />
      </Suspense>
    </SiteShell>
  );
}
