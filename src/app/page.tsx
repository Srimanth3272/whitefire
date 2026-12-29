import React from "react";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { SiteShell } from "@/components/layout/SiteShell";
import { HomepageClient } from "@/components/home/HomepageClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const settings = await getSiteSettings();

  if (!isDatabaseConfigured) {
    return (
      <SiteShell settings={settings}>
        <HomepageClient
          settings={settings}
          featuredProducts={[]}
          categories={[]}
          latestPosts={[]}
        />
      </SiteShell>
    );
  }

  let featuredRaw: any[] = [];
  let categories: any[] = [];
  let latestPostsRaw: any[] = [];
  try {
    [featuredRaw, categories, latestPostsRaw] = await Promise.all([
      prisma.product.findMany({
        where: { isPublished: true, isArchived: false },
        include: {
          category: true,
          images: { orderBy: { sortOrder: "asc" } },
        },
        orderBy: [{ isFeatured: "desc" }, { isNewArrival: "desc" }, { createdAt: "desc" }],
        take: 8,
      }),
      prisma.productCategory.findMany({
        where: { isActive: true },
        include: { _count: { select: { products: { where: { isPublished: true, isArchived: false } } } } },
        orderBy: { displayOrder: "asc" },
      }),
      prisma.blogPost.findMany({
        where: { status: "PUBLISHED" },
        include: { category: true, tags: { include: { tag: true } } },
        orderBy: [{ isFeatured: "desc" }, { publishedAt: "desc" }],
        take: 3,
      }),
    ]);
  } catch (err) {
    console.warn("Homepage DB fallback:", err instanceof Error ? err.message : err);
  }

  const featuredProducts = featuredRaw.map((p) => ({
    ...p,
    price: settings.show_public_prices && p.priceVisible ? p.price : null,
    discountPrice: settings.show_public_prices && p.priceVisible ? p.discountPrice : null,
    displayPriceEnabled: settings.show_public_prices && p.priceVisible,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }));

  const latestPosts = latestPostsRaw.map((post) => ({
    ...post,
    publishedAt: post.publishedAt ? post.publishedAt.toISOString() : null,
  }));

  return (
    <SiteShell settings={settings}>
      <HomepageClient
        settings={settings}
        featuredProducts={featuredProducts}
        categories={categories}
        latestPosts={latestPosts}
      />
    </SiteShell>
  );
}
