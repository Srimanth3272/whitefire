import type { MetadataRoute } from "next";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.whitefire.net";

  const staticRoutes = [
    "",
    "/about",
    "/collections",
    "/events",
    "/manufacturing",
    "/showroom",
    "/blog",
    "/contact",
    "/compare",
    "/wishlist",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  if (!isDatabaseConfigured) {
    return staticRoutes;
  }

  try {
    const [products, posts] = await Promise.all([
      prisma.product.findMany({
        where: { isPublished: true, isArchived: false },
        select: { slug: true, updatedAt: true },
      }),
      prisma.blogPost.findMany({
        where: { status: "PUBLISHED" },
        select: { slug: true, updatedAt: true },
      }),
    ]);

    const productUrls = products.map((p) => ({
      url: `${baseUrl}/products/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

    const blogUrls = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    }));

    return [...staticRoutes, ...productUrls, ...blogUrls];
  } catch {
    return staticRoutes;
  }
}
