"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Clock, ArrowRight, BookOpen } from "lucide-react";
import type { BlogPostDTO } from "@/types";
import { formatDate } from "@/lib/utils";

export function BlogListClient({
  posts,
  categories,
}: {
  posts: BlogPostDTO[];
  categories: { id: string; name: string; slug: string }[];
}) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");

  const filtered = posts.filter((p) => {
    const matchCat = cat === "all" || p.category.slug === cat;
    const matchQ =
      !q.trim() ||
      p.title.toLowerCase().includes(q.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(q.toLowerCase());
    return matchCat && matchQ;
  });

  const featured = filtered.find((p) => p.isFeatured) || filtered[0];
  const rest = featured ? filtered.filter((p) => p.id !== featured.id) : [];

  return (
    <div className="mx-auto max-w-[1380px] px-5 sm:px-8 py-14">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="wf-eyebrow mb-2">WhiteFire Journal</p>
          <h1 className="font-serif text-4xl sm:text-6xl text-ivory">Insights & Diamond Education</h1>
          <p className="mt-2 text-sm text-ivory-muted max-w-2xl">
            Authoritative articles on diamond manufacturing, closed vs open setting, platinum, gold care, and trade updates.
          </p>
        </div>
        <div className="relative w-full lg:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ivory-dim" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search insights..."
            className="wf-input pl-10 py-2.5 text-xs"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-10">
        <button
          type="button"
          onClick={() => setCat("all")}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium border transition ${
            cat === "all"
              ? "bg-gold-gradient text-obsidian-950 border-transparent"
              : "border-gold-400/20 bg-obsidian-850 text-ivory-muted hover:text-ivory"
          }`}
        >
          All Topics
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.slug)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium border transition ${
              cat === c.slug
                ? "bg-gold-gradient text-obsidian-950 border-transparent"
                : "border-gold-400/20 bg-obsidian-850 text-ivory-muted hover:text-ivory"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {!featured ? (
        <div className="wf-card py-20 text-center">
          <p className="font-serif text-3xl text-ivory">No articles match your search</p>
        </div>
      ) : (
        <div className="space-y-10">
          {/* Featured Article */}
          <Link href={`/blog/${featured.slug}`} className="wf-card group grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
            <div className="lg:col-span-7 relative min-h-[280px] overflow-hidden bg-obsidian-950">
              <img
                src={featured.coverImage || "/images/craftsmanship-bench.jpg"}
                alt={featured.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="absolute left-5 top-5 wf-pill-gold">Featured Insight</span>
            </div>
            <div className="lg:col-span-5 p-8 flex flex-col justify-center space-y-4">
              <span className="wf-eyebrow">{featured.category.name}</span>
              <h2 className="font-serif text-3xl sm:text-4xl leading-tight text-ivory group-hover:text-gold-100 transition">
                {featured.title}
              </h2>
              <p className="text-sm text-ivory-muted leading-relaxed">{featured.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-ivory-dim">
                <span className="inline-flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" /> {formatDate(featured.publishedAt)}</span>
                <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {featured.readingTimeMin} min read</span>
              </div>
              <div className="pt-2">
                <span className="wf-link-arrow text-xs">Read Full Article <ArrowRight className="h-3.5 w-3.5" /></span>
              </div>
            </div>
          </Link>

          {/* Latest Articles Grid */}
          {rest.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="wf-card group overflow-hidden flex flex-col">
                  <div className="relative h-52 overflow-hidden bg-obsidian-950">
                    <img
                      src={post.coverImage || "/images/solitaire-platinum.jpg"}
                      alt={post.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 wf-badge">{post.category.name}</span>
                  </div>
                  <div className="p-6 flex flex-1 flex-col">
                    <div className="flex items-center gap-3 text-[11px] text-ivory-dim mb-2">
                      <span>{formatDate(post.publishedAt)}</span>
                      <span>•</span>
                      <span>{post.readingTimeMin} min read</span>
                    </div>
                    <h3 className="font-serif text-2xl text-ivory group-hover:text-gold-100 transition leading-snug">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-xs text-ivory-muted leading-relaxed line-clamp-3">{post.excerpt}</p>
                    <span className="mt-auto pt-5 inline-flex items-center gap-2 text-xs text-gold-300">
                      Read Article <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
