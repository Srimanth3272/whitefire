import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { SiteShell } from "@/components/layout/SiteShell";
import { BlogListClient } from "@/components/blog/BlogListClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Insights & Blog",
  description: "Diamond education, manufacturing excellence, gold & platinum jewellery guides, and WhiteFire Diamonds announcements.",
};

export default async function BlogPage() {
  const [settings, categories, rawPosts] = await Promise.all([
    getSiteSettings(),
    prisma.blogCategory.findMany({ orderBy: { name: "asc" } }),
    prisma.blogPost.findMany({
      where: { status: "PUBLISHED" },
      include: { category: true, tags: { include: { tag: true } } },
      orderBy: [{ isFeatured: "desc" }, { publishedAt: "desc" }],
    }),
  ]);

  const posts = rawPosts.map((p) => ({
    ...p,
    publishedAt: p.publishedAt ? p.publishedAt.toISOString() : null,
  }));

  return (
    <SiteShell settings={settings}>
      <BlogListClient posts={posts} categories={categories} />
    </SiteShell>
  );
}
