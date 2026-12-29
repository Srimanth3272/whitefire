import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Clock, BookOpen, User } from "lucide-react";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { FALLBACK_BLOG_POSTS } from "@/lib/fallback-data";
import { SiteShell } from "@/components/layout/SiteShell";
import { MarkdownRenderer } from "@/components/blog/MarkdownRenderer";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  let post: any = null;
  if (isDatabaseConfigured) {
    post = await prisma.blogPost.findFirst({ where: { slug: params.slug, status: "PUBLISHED" } }).catch(() => null);
  }
  if (!post) post = FALLBACK_BLOG_POSTS.find((p) => p.slug === params.slug) || null;
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.seoTitle || post.title,
    description: post.metaDescription || post.excerpt,
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.metaDescription || post.excerpt,
      type: "article",
      images: post.coverImage ? [{ url: post.coverImage }] : undefined,
    },
  };
}

export default async function BlogDetailPage({ params }: { params: { slug: string } }) {
  const settings = await getSiteSettings();
  let post: any = null;
  let related: any[] = [];

  if (isDatabaseConfigured) {
    try {
      post = await prisma.blogPost.findFirst({
        where: { slug: params.slug, status: "PUBLISHED" },
        include: { category: true, tags: { include: { tag: true } } },
      });
      if (post) {
        await prisma.blogPost.update({ where: { id: post.id }, data: { viewsCount: { increment: 1 } } }).catch(() => {});
        related = await prisma.blogPost.findMany({
          where: { status: "PUBLISHED", id: { not: post.id } },
          include: { category: true },
          orderBy: { publishedAt: "desc" },
          take: 3,
        });
      }
    } catch {
      // fall through to curated fallback
    }
  }

  if (!post) {
    post = FALLBACK_BLOG_POSTS.find((p) => p.slug === params.slug) || null;
    related = FALLBACK_BLOG_POSTS.filter((p) => p.slug !== params.slug).slice(0, 3);
  }

  if (!post) notFound();

  return (
    <SiteShell settings={settings}>
      <article className="mx-auto max-w-4xl px-5 sm:px-8 py-12 sm:py-16">
        <Link href="/blog" className="inline-flex items-center gap-2 text-xs text-ivory-muted hover:text-gold-200 mb-8">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to All Insights
        </Link>

        <header className="space-y-5">
          <span className="wf-badge">{post.category.name}</span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-ivory">
            {post.title}
          </h1>
          <p className="text-base sm:text-lg text-ivory-muted leading-relaxed">{post.excerpt}</p>
          <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-ivory-dim border-y border-gold-400/15 py-4">
            <span className="inline-flex items-center gap-1.5 text-ivory">
              <User className="h-3.5 w-3.5 text-gold-400" /> {post.authorName}
              {post.authorTitle ? ` • ${post.authorTitle}` : ""}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5 text-gold-400" /> {formatDate(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-gold-400" /> {post.readingTimeMin} min read
            </span>
          </div>
        </header>

        {post.coverImage && (
          <div className="my-10 overflow-hidden rounded-3xl border border-gold-400/20 shadow-luxury">
            <img src={post.coverImage} alt={post.title} className="w-full max-h-[460px] object-cover" />
          </div>
        )}

        <MarkdownRenderer content={post.content} />

        {/* Tags & Sharing */}
        <div className="mt-12 pt-8 border-t border-gold-400/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((t: { tag: { id: string; name: string } }) => (
              <span key={t.tag.id} className="rounded-full border border-gold-400/20 bg-obsidian-850 px-3 py-1 text-[11px] text-gold-200">
                #{t.tag.name}
              </span>
            ))}
          </div>
          <ShareButtons title={post.title} slug={post.slug} />
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="mx-auto max-w-[1380px] px-5 sm:px-8 pb-20">
          <div className="wf-divider mb-12" />
          <p className="wf-eyebrow mb-2">Continue Reading</p>
          <h2 className="font-serif text-3xl text-ivory mb-8">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((r) => (
              <Link key={r.id} href={`/blog/${r.slug}`} className="wf-card group overflow-hidden p-5 space-y-3">
                <span className="wf-badge">{r.category.name}</span>
                <h3 className="font-serif text-2xl text-ivory group-hover:text-gold-100 transition">{r.title}</h3>
                <p className="text-xs text-ivory-dim line-clamp-2">{r.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </SiteShell>
  );
}
