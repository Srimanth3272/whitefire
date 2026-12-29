import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { SiteShell } from "@/components/layout/SiteShell";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = await prisma.product.findFirst({
    where: { slug: params.slug, isPublished: true, isArchived: false },
    include: { images: { take: 1 }, category: true },
  });
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.shortSummary || product.description.slice(0, 155),
    openGraph: {
      title: `${product.name} | WHITEFIRE Diamonds`,
      description: product.shortSummary || product.description.slice(0, 155),
      images: product.images[0]?.url ? [{ url: product.images[0].url }] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const [settings, productRaw] = await Promise.all([
    getSiteSettings(),
    prisma.product.findFirst({
      where: { slug: params.slug, isPublished: true, isArchived: false },
      include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
    }),
  ]);

  if (!productRaw) notFound();

  await prisma.product.update({
    where: { id: productRaw.id },
    data: { viewsCount: { increment: 1 } },
  }).catch(() => {});

  const relatedRaw = await prisma.product.findMany({
    where: {
      isPublished: true,
      isArchived: false,
      id: { not: productRaw.id },
    },
    include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
    orderBy: { categoryId: productRaw.categoryId ? "asc" : "desc" },
    take: 3,
  });

  const serialize = (p: typeof productRaw) => ({
    ...p,
    price: settings.show_public_prices && p.priceVisible ? p.price : null,
    discountPrice: settings.show_public_prices && p.priceVisible ? p.discountPrice : null,
    displayPriceEnabled: settings.show_public_prices && p.priceVisible,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  });

  return (
    <SiteShell settings={settings}>
      <ProductDetailClient
        product={serialize(productRaw)}
        relatedProducts={relatedRaw.map(serialize)}
        whatsappNumber={settings.whatsapp_number}
      />
    </SiteShell>
  );
}
