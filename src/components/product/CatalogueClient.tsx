"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, Download, Scale, X } from "lucide-react";
import Link from "next/link";
import type { ProductDTO, ProductCategoryDTO } from "@/types";
import { ProductCard } from "@/components/product/ProductCard";
import { useStore } from "@/components/providers/StoreProvider";

export function CatalogueClient({
  initialProducts,
  categories,
}: {
  initialProducts: ProductDTO[];
  categories: ProductCategoryDTO[];
}) {
  const searchParams = useSearchParams();
  const { compareItems } = useStore();

  const [products, setProducts] = useState<ProductDTO[]>(initialProducts);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "all");
  const [purity, setPurity] = useState("all");
  const [metal, setMetal] = useState("all");
  const [sort, setSort] = useState("featured");

  const fetchFiltered = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q.trim()) params.set("q", q.trim());
      if (category !== "all") params.set("category", category);
      if (purity !== "all") params.set("purity", purity);
      if (metal !== "all") params.set("metal", metal);
      if (sort) params.set("sort", sort);

      const res = await fetch(`/api/products?${params.toString()}`, { cache: "no-store" });
      const data = await res.json();
      if (Array.isArray(data.products)) setProducts(data.products);
    } catch {
      // keep previous list
    } finally {
      setLoading(false);
    }
  }, [q, category, purity, metal, sort]);

  useEffect(() => {
    const t = setTimeout(fetchFiltered, 180);
    return () => clearTimeout(t);
  }, [fetchFiltered]);

  const resetFilters = () => {
    setQ("");
    setCategory("all");
    setPurity("all");
    setMetal("all");
    setSort("featured");
  };

  return (
    <div className="mx-auto max-w-[1380px] px-5 sm:px-8 py-12 sm:py-16">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="wf-eyebrow mb-2">Dynamic Product Catalogue</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-ivory">WhiteFire Diamond Collections</h1>
          <p className="mt-2 text-sm text-ivory-muted max-w-2xl">
            Filter across 22K closed-setting, 18K open-setting, nose pins, platinum, solitaires, and custom pieces.
            All prices reflect live Admin Portal settings.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {compareItems.length > 0 && (
            <Link href="/compare" className="wf-btn-outline text-xs py-2.5">
              <Scale className="h-3.5 w-3.5 text-gold-300" />
              Compare ({compareItems.length})
            </Link>
          )}
          <a href="/api/catalogue/export" className="wf-btn-gold text-xs py-2.5">
            <Download className="h-3.5 w-3.5" />
            Download Catalogue (CSV)
          </a>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-6">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition border ${
            category === "all"
              ? "bg-gold-gradient text-obsidian-950 border-transparent"
              : "border-gold-400/20 bg-obsidian-850 text-ivory-muted hover:border-gold-400/50 hover:text-ivory"
          }`}
        >
          All Collections
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategory(cat.slug)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition border ${
              category === cat.slug
                ? "bg-gold-gradient text-obsidian-950 border-transparent"
                : "border-gold-400/20 bg-obsidian-850 text-ivory-muted hover:border-gold-400/50 hover:text-ivory"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Search & Filter Toolbar */}
      <div className="wf-card p-4 mb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-4 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ivory-dim" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search name, SKU, setting..."
              className="wf-input pl-10 py-2.5 text-xs"
            />
          </div>

          <div className="md:col-span-2">
            <select value={purity} onChange={(e) => setPurity(e.target.value)} className="wf-input py-2.5 text-xs">
              <option value="all">All Purities</option>
              <option value="22K">22K Gold</option>
              <option value="18K">18K Gold</option>
              <option value="14K">14K Gold</option>
              <option value="PT950">Platinum (PT950)</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select value={metal} onChange={(e) => setMetal(e.target.value)} className="wf-input py-2.5 text-xs">
              <option value="all">All Metals</option>
              <option value="Yellow Gold">Yellow Gold</option>
              <option value="White Gold">White Gold</option>
              <option value="Rose Gold">Rose Gold</option>
              <option value="Platinum">Platinum</option>
            </select>
          </div>

          <div className="md:col-span-3 flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-gold-400 shrink-0" />
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="wf-input py-2.5 text-xs">
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: New Arrivals</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="popular">Sort: Most Viewed</option>
            </select>
          </div>

          <div className="md:col-span-1 flex justify-end">
            <button
              type="button"
              onClick={resetFilters}
              title="Reset Filters"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/20 text-ivory-dim hover:text-gold-200 hover:border-gold-400/50"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-ivory-dim mb-6">
        <p>
          Showing <span className="text-ivory font-medium">{products.length}</span> fine jewellery{" "}
          {products.length === 1 ? "piece" : "pieces"}
          {loading ? " • updating..." : ""}
        </p>
        <p className="hidden sm:block">Sample SKUs are labeled for easy replacement inside /admin</p>
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className="wf-card py-20 text-center space-y-4">
          <p className="font-serif text-3xl text-ivory">No matching pieces found</p>
          <p className="text-sm text-ivory-dim">Try adjusting your category, metal purity, or search keywords.</p>
          <button type="button" onClick={resetFilters} className="wf-btn-gold text-xs py-2.5">
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
