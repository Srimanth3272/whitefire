"use client";

import React from "react";
import Link from "next/link";
import { Heart, Scale, ArrowRight } from "lucide-react";
import type { ProductDTO } from "@/types";
import { formatCurrency, getStatusLabel } from "@/lib/utils";
import { useStore } from "@/components/providers/StoreProvider";

export function ProductCard({ product }: { product: ProductDTO }) {
  const { wishlistIds, toggleWishlist, compareItems, toggleCompare } = useStore();
  const primaryImage = product.images?.find((i) => i.isPrimary)?.url || product.images?.[0]?.url || "/images/hero-necklace.jpg";
  const wishlisted = wishlistIds.includes(product.id);
  const compared = compareItems.some((c) => c.id === product.id);
  const showPrice = product.displayPriceEnabled !== false && product.price !== null;

  return (
    <div className="wf-card group flex h-full flex-col overflow-hidden bg-card-glow">
      <div className="relative aspect-[4/3] overflow-hidden bg-obsidian-950">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <img
            src={primaryImage}
            alt={product.name}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900/90 via-transparent to-transparent" />
        </Link>

        {/* Top badges */}
        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
          {product.isNewArrival && <span className="wf-pill-gold">New Arrival</span>}
          {!product.isNewArrival && product.isFeatured && <span className="wf-badge">Featured</span>}
          {product.isSampleData && (
            <span className="rounded-full bg-black/75 border border-white/15 px-2.5 py-0.5 text-[9px] uppercase tracking-wider text-ivory-dim backdrop-blur-md">
              Sample SKU
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="absolute right-3.5 top-3.5 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id, product.name)}
            aria-label="Toggle Wishlist"
            className={`flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition ${
              wishlisted
                ? "border-gold-400 bg-gold-400 text-obsidian-950"
                : "border-white/15 bg-black/55 text-ivory hover:border-gold-400/60 hover:text-gold-200"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${wishlisted ? "fill-current" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() =>
              toggleCompare({
                id: product.id,
                slug: product.slug,
                name: product.name,
                image: primaryImage,
              })
            }
            aria-label="Compare Product"
            className={`flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition ${
              compared
                ? "border-gold-400 bg-gold-400 text-obsidian-950"
                : "border-white/15 bg-black/55 text-ivory hover:border-gold-400/60 hover:text-gold-200"
            }`}
          >
            <Scale className="h-3.5 w-3.5" />
          </button>
        </div>

        <span className="absolute bottom-3 left-3.5 text-[10px] font-mono uppercase tracking-wider text-gold-300/90">
          {product.sku}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[10px] uppercase tracking-[0.18em] text-gold-400 mb-1.5">
          {product.category.name}
        </p>
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-serif text-[22px] font-medium leading-snug text-ivory transition group-hover:text-gold-100 line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <p className="mt-2 text-xs leading-relaxed text-ivory-dim line-clamp-2">
          {product.shortSummary || `${product.goldPurity} ${product.goldType} • ${product.settingType || "Fine Setting"}`}
        </p>

        {/* Key Specs Pill Row */}
        <div className="mt-3.5 flex flex-wrap gap-1.5 text-[10px] text-ivory-muted">
          <span className="rounded-full border border-gold-400/15 bg-obsidian-800/80 px-2.5 py-0.5">
            {product.goldPurity} {product.goldType}
          </span>
          {product.diamondCarat ? (
            <span className="rounded-full border border-gold-400/15 bg-obsidian-800/80 px-2.5 py-0.5">
              {product.diamondCarat.toFixed(2)} ct
            </span>
          ) : null}
          <span className="rounded-full border border-gold-400/15 bg-obsidian-800/80 px-2.5 py-0.5">
            {getStatusLabel(product.stockStatus)}
          </span>
        </div>

        {/* Footer Price / Quote */}
        <div className="mt-auto pt-5 flex items-end justify-between gap-3 border-t border-gold-400/10">
          <div>
            {showPrice && product.price !== null ? (
              product.discountPrice ? (
                <div className="flex flex-col">
                  <span className="text-[11px] text-ivory-dim line-through">
                    {formatCurrency(product.price, product.currency)}
                  </span>
                  <span className="text-lg font-medium text-gold-200">
                    {formatCurrency(product.discountPrice, product.currency)}
                  </span>
                </div>
              ) : (
                <span className="text-lg font-medium text-gold-200">
                  {formatCurrency(product.price, product.currency)}
                </span>
              )
            ) : (
              <span className="text-xs uppercase tracking-[0.14em] text-gold-300">
                Request Quotation
              </span>
            )}
          </div>
          <Link href={`/products/${product.slug}`} className="wf-link-arrow text-xs shrink-0">
            Explore <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
