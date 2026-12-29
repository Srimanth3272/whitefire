import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { SiteShell } from "@/components/layout/SiteShell";
import { ShowroomClient } from "@/components/showroom/ShowroomClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Virtual Showroom & Customizer",
  description: "Explore WhiteFire Diamonds virtual showroom and customize metal purity, setting style, and solitaire range.",
};

export default async function ShowroomPage() {
  const [settings, rawProducts] = await Promise.all([
    getSiteSettings(),
    prisma.product.findMany({
      where: { isPublished: true, isArchived: false },
      include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
      take: 6,
    }),
  ]);

  const products = rawProducts.map((p) => ({
    ...p,
    price: settings.show_public_prices && p.priceVisible ? p.price : null,
    discountPrice: settings.show_public_prices && p.priceVisible ? p.discountPrice : null,
    displayPriceEnabled: settings.show_public_prices && p.priceVisible,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }));

  return (
    <SiteShell settings={settings}>
      <ShowroomClient products={products} />
    </SiteShell>
  );
}
