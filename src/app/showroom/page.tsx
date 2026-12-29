import React from "react";
import type { Metadata } from "next";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { FALLBACK_PRODUCTS } from "@/lib/fallback-data";
import { SiteShell } from "@/components/layout/SiteShell";
import { ShowroomClient } from "@/components/showroom/ShowroomClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Virtual Showroom & Customizer",
  description: "Explore WhiteFire Diamonds virtual showroom and customize metal purity, setting style, and solitaire range.",
};

export default async function ShowroomPage() {
  const settings = await getSiteSettings();
  let rawProducts: any[] = [];
  if (isDatabaseConfigured) {
    try {
      rawProducts = await prisma.product.findMany({
        where: { isPublished: true, isArchived: false },
        include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
        orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
        take: 6,
      });
    } catch (err) {
      console.warn("Showroom DB fallback:", err instanceof Error ? err.message : err);
    }
  }

  const products = rawProducts.length > 0
    ? rawProducts.map((p) => ({
        ...p,
        price: settings.show_public_prices && p.priceVisible ? p.price : null,
        discountPrice: settings.show_public_prices && p.priceVisible ? p.discountPrice : null,
        displayPriceEnabled: settings.show_public_prices && p.priceVisible,
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      }))
    : FALLBACK_PRODUCTS.slice(0, 6);

  return (
    <SiteShell settings={settings}>
      <ShowroomClient products={products} />
    </SiteShell>
  );
}
