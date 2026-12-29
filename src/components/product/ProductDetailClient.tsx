"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Heart,
  Scale,
  MessageCircle,
  Download,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  Printer,
} from "lucide-react";
import type { ProductDTO } from "@/types";
import { buildWhatsAppLink, formatCurrency, getStatusLabel, safeJsonParse } from "@/lib/utils";
import { useStore } from "@/components/providers/StoreProvider";
import { Viewer360 } from "./Viewer360";
import { QuoteModal } from "@/components/ui/QuoteModal";
import { ProductCard } from "./ProductCard";

export function ProductDetailClient({
  product,
  relatedProducts,
  whatsappNumber,
}: {
  product: ProductDTO;
  relatedProducts: ProductDTO[];
  whatsappNumber: string;
}) {
  const { wishlistIds, toggleWishlist, compareItems, toggleCompare } = useStore();
  const [quoteOpen, setQuoteOpen] = useState(false);

  const sequenceFrames = safeJsonParse<string[]>(product.sequence360, []);
  const imageUrls = product.images?.map((i) => i.url) || [];
  const viewerFrames = sequenceFrames.length > 0 ? sequenceFrames : imageUrls;

  const wishlisted = wishlistIds.includes(product.id);
  const compared = compareItems.some((c) => c.id === product.id);
  const showPrice = product.displayPriceEnabled !== false && product.price !== null;
  const specsObj = safeJsonParse<Record<string, string>>(product.specifications, {});
  const primaryImage = imageUrls[0] || "/images/hero-necklace.jpg";

  return (
    <div className="mx-auto max-w-[1380px] px-5 sm:px-8 py-10 sm:py-14">
      <div className="no-print mb-6 flex items-center justify-between">
        <Link href="/collections" className="inline-flex items-center gap-2 text-xs text-ivory-muted hover:text-gold-200">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Catalogue
        </Link>
        <span className="text-[11px] font-mono text-gold-300">{product.sku}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: 360 Interactive Gallery */}
        <div className="lg:col-span-7">
          <Viewer360 frames={viewerFrames} productName={product.name} />
        </div>

        {/* Right: Info & Actions */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="wf-badge">{product.category.name}</span>
              {product.isNewArrival && <span className="wf-pill-gold">New Arrival</span>}
              {product.isSampleData && (
                <span className="rounded-full border border-white/15 bg-obsidian-800 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-ivory-dim">
                  Sample Data
                </span>
              )}
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl leading-tight text-ivory">{product.name}</h1>
            <p className="mt-3 text-sm leading-relaxed text-ivory-muted">{product.description}</p>
          </div>

          {/* Pricing Block */}
          <div className="wf-card p-5 border-gold-400/25">
            {showPrice && product.price !== null ? (
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-ivory-dim mb-1">
                  Live Catalogue Price ({product.currency})
                </p>
                {product.discountPrice ? (
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-4xl text-gold-200">
                      {formatCurrency(product.discountPrice, product.currency)}
                    </span>
                    <span className="text-base text-ivory-dim line-through">
                      {formatCurrency(product.price, product.currency)}
                    </span>
                  </div>
                ) : (
                  <span className="font-serif text-4xl text-gold-200">
                    {formatCurrency(product.price, product.currency)}
                  </span>
                )}
                <p className="mt-1.5 text-[11px] text-ivory-dim">
                  Indicative showcase pricing — confirm final bullion/carat rates via quotation.
                </p>
              </div>
            ) : (
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-gold-300 mb-1">Quotation Only</p>
                <p className="font-serif text-2xl text-ivory">Price Available on Request</p>
                <p className="mt-1 text-xs text-ivory-dim">
                  Contact our Chennai wholesale desk for current gold & diamond quotation.
                </p>
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-gold-400/10 flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" /> {getStatusLabel(product.stockStatus)}
              </span>
              <span className="text-ivory-dim">Qty Available: {product.stockQty}</span>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="no-print space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button type="button" onClick={() => setQuoteOpen(true)} className="wf-btn-gold py-3 text-xs">
                Request a Quote
              </button>
              <a
                href={buildWhatsAppLink(
                  whatsappNumber,
                  `Hello WhiteFire Diamonds, I am interested in ${product.name} (SKU: ${product.sku}). Please share details and quote.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="wf-btn-outline py-3 text-xs"
              >
                <MessageCircle className="h-4 w-4 text-gold-300" />
                WhatsApp Enquiry
              </a>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                className={`wf-btn-outline py-2.5 px-3 text-[11px] ${
                  wishlisted ? "border-gold-400 bg-gold-400/15 text-gold-100" : ""
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${wishlisted ? "fill-current" : ""}`} />
                {wishlisted ? "Saved" : "Wishlist"}
              </button>
              <button
                type="button"
                onClick={() =>
                  toggleCompare({ id: product.id, slug: product.slug, name: product.name, image: primaryImage })
                }
                className={`wf-btn-outline py-2.5 px-3 text-[11px] ${
                  compared ? "border-gold-400 bg-gold-400/15 text-gold-100" : ""
                }`}
              >
                <Scale className="h-3.5 w-3.5" />
                {compared ? "Added" : "Compare"}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="wf-btn-outline py-2.5 px-3 text-[11px]"
              >
                <Printer className="h-3.5 w-3.5" />
                Spec Sheet
              </button>
            </div>

            <a
              href="/api/catalogue/export"
              className="flex items-center justify-center gap-2 rounded-full border border-gold-400/15 bg-obsidian-850 py-2.5 text-[11px] text-ivory-muted hover:text-gold-200 hover:border-gold-400/40 transition"
            >
              <Download className="h-3.5 w-3.5" /> Download Complete Digital Catalogue (CSV)
            </a>
          </div>

          {/* Core Specs Grid */}
          <div className="wf-card p-5 space-y-4">
            <h3 className="wf-eyebrow">Jewellery Specifications</h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {[
                ["Metal Type", product.goldType],
                ["Gold / Metal Purity", product.goldPurity],
                ["Setting Style", product.settingType || "—"],
                ["Diamond Carat", product.diamondCarat ? `${product.diamondCarat.toFixed(2)} ct` : "—"],
                ["Diamond Colour", product.diamondColour || "—"],
                ["Diamond Clarity", product.diamondClarity || "—"],
                ["Gross Weight", product.jewelleryWeight ? `${product.jewelleryWeight} g` : "—"],
                ["SKU Reference", product.sku],
              ].map(([label, val]) => (
                <div key={label} className="rounded-lg border border-white/5 bg-obsidian-950/60 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-ivory-dim">{label}</p>
                  <p className="mt-1 font-medium text-ivory">{val}</p>
                </div>
              ))}
            </div>

            {product.certification && (
              <div className="flex items-start gap-2.5 rounded-xl border border-gold-400/20 bg-gold-400/5 p-3 text-xs">
                <ShieldCheck className="h-4 w-4 text-gold-300 shrink-0 mt-0.5" />
                <div>
                  <p className="text-gold-200 font-medium">Certification / Verification Note</p>
                  <p className="text-ivory-dim mt-0.5">{product.certification}</p>
                </div>
              </div>
            )}

            {Object.keys(specsObj).length > 0 && (
              <div className="pt-2 border-t border-gold-400/10 space-y-2 text-xs">
                {Object.entries(specsObj).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-1 border-b border-white/5 last:border-0">
                    <span className="text-ivory-dim">{k}</span>
                    <span className="text-ivory text-right">{v}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related Creations */}
      {relatedProducts.length > 0 && (
        <section className="no-print mt-20">
          <div className="wf-divider mb-12" />
          <p className="wf-eyebrow mb-2">Recommended By WhiteFire</p>
          <h2 className="font-serif text-3xl text-ivory mb-8">Related Jewellery Pieces</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((rp) => (
              <ProductCard key={rp.id} product={rp} />
            ))}
          </div>
        </section>
      )}

      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        productName={product.name}
        productId={product.id}
        categoryName={product.category.name}
      />
    </div>
  );
}
