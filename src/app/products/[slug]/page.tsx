import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { FALLBACK_PRODUCTS } from "@/lib/fallback-data";
import { SiteShell } from "@/components/layout/SiteShell";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  let product: any = null;
  if (isDatabaseConfigured) {
    product = await prisma.product
      .findFirst({ where: { slug: params.slug, isPublished: true, isArchived: false }, include: { images: { take: 1 } } })
      .catch(() => null);
  }
  if (!product) product = FALLBACK_PRODUCTS.find((p) => p.slug === params.slug) || null;
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.shortSummary || product.description.slice(0, 155),
    openGraph: {
      title: `${product.name} | WHITEFIRE Diamonds`,
      description: product.shortSummary || product.description.slice(0, 155),
      images: product.images?.[0]?.url ? [{ url: product.images[0].url }] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const settings = await getSiteSettings();
  let productRaw: any = null;
  let relatedRaw: any[] = [];

  if (isDatabaseConfigured) {
    try {
      productRaw = await prisma.product.findFirst({
        where: { slug: params.slug, isPublished: true, isArchived: false },
        include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
      });
      if (productRaw) {
        await prisma.product.update({ where: { id: productRaw.id }, data: { viewsCount: { increment: 1 } } }).catch(() => {});
        relatedRaw = await prisma.product.findMany({
          where: { isPublished: true, isArchived: false, id: { not: productRaw.id } },
          include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
          take: 3,
        });
      }
    } catch {
      // fall through
    }
  }

  if (!productRaw) {
    productRaw = FALLBACK_PRODUCTS.find((p) => p.slug === params.slug) || null;
    relatedRaw = FALLBACK_PRODUCTS.filter((p) => p.slug !== params.slug).slice(0, 3);
  }

  if (!productRaw) notFound();

  const serialize = (p: any) => ({
    ...p,
    price: settings.show_public_prices && p.priceVisible ? p.price : null,
    discountPrice: settings.show_public_prices && p.priceVisible ? p.discountPrice : null,
    displayPriceEnabled: settings.show_public_prices && p.priceVisible,
    createdAt: typeof p.createdAt === "string" ? p.createdAt : p.createdAt.toISOString(),
    updatedAt: typeof p.updatedAt === "string" ? p.updatedAt : p.updatedAt.toISOString(),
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
