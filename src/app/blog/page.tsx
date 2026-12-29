import React from "react";
import type { Metadata } from "next";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { FALLBACK_BLOG_POSTS, FALLBACK_BLOG_CATEGORIES } from "@/lib/fallback-data";
import { SiteShell } from "@/components/layout/SiteShell";
import { BlogListClient } from "@/components/blog/BlogListClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Insights & Blog",
  description: "Diamond education, manufacturing excellence, gold & platinum jewellery guides, and WhiteFire Diamonds announcements.",
};

export default async function BlogPage() {
  const settings = await getSiteSettings();
  let categories: any[] = [];
  let rawPosts: any[] = [];
  if (isDatabaseConfigured) {
    try {
      [categories, rawPosts] = await Promise.all([
        prisma.blogCategory.findMany({ orderBy: { name: "asc" } }),
        prisma.blogPost.findMany({
          where: { status: "PUBLISHED" },
          include: { category: true, tags: { include: { tag: true } } },
          orderBy: [{ isFeatured: "desc" }, { publishedAt: "desc" }],
        }),
      ]);
    } catch (err) {
      console.warn("Blog DB fallback:", err instanceof Error ? err.message : err);
    }
  }

  const finalCategories = categories.length > 0 ? categories : FALLBACK_BLOG_CATEGORIES;
  const posts = rawPosts.length > 0
    ? rawPosts.map((p) => ({
        ...p,
        publishedAt: p.publishedAt ? p.publishedAt.toISOString() : null,
      }))
    : FALLBACK_BLOG_POSTS;

  return (
    <SiteShell settings={settings}>
      <BlogListClient posts={posts} categories={finalCategories} />
    </SiteShell>
  );
}
