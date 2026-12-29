"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Scale, X, ArrowRight } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import type { ProductDTO } from "@/types";
import { formatCurrency, getStatusLabel } from "@/lib/utils";
import { Navbar } from "@/components/layout/Navbar";
import { DiamondAssistant } from "@/components/ui/DiamondAssistant";

export default function ComparePage() {
  const { compareItems, toggleCompare, clearCompare } = useStore();
  const [products, setProducts] = useState<ProductDTO[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.products)) {
          const ids = new Set(compareItems.map((c) => c.id));
          setProducts(d.products.filter((p: ProductDTO) => ids.has(p.id)));
        }
      })
      .catch(() => {});
  }, [compareItems]);

  const rows: { label: string; render: (p: ProductDTO) => string }[] = [
    { label: "SKU", render: (p) => p.sku },
    { label: "Category", render: (p) => p.category.name },
    {
      label: "Price",
      render: (p) =>
        p.displayPriceEnabled !== false && p.price !== null
          ? formatCurrency(p.discountPrice ?? p.price, p.currency)
          : "Request Quote",
    },
    { label: "Metal Type", render: (p) => p.goldType },
    { label: "Purity", render: (p) => p.goldPurity },
    { label: "Setting Style", render: (p) => p.settingType || "—" },
    { label: "Diamond Carat", render: (p) => (p.diamondCarat ? `${p.diamondCarat.toFixed(2)} ct` : "—") },
    { label: "Colour", render: (p) => p.diamondColour || "—" },
    { label: "Clarity", render: (p) => p.diamondClarity || "—" },
    { label: "Weight", render: (p) => (p.jewelleryWeight ? `${p.jewelleryWeight} g` : "—") },
    { label: "Availability", render: (p) => getStatusLabel(p.stockStatus) },
    { label: "Certification", render: (p) => p.certification || "Verify with desk" },
  ];

  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      <main className="mx-auto max-w-[1380px] px-5 sm:px-8 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="wf-eyebrow mb-2">Side-by-Side Analysis</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-ivory">Compare Jewellery Pieces</h1>
          </div>
          {compareItems.length > 0 && (
            <button type="button" onClick={clearCompare} className="wf-btn-outline text-xs py-2.5">
              Clear Comparison
            </button>
          )}
        </div>

        {products.length === 0 ? (
          <div className="wf-card py-20 text-center space-y-4">
            <Scale className="h-10 w-10 text-gold-400 mx-auto" />
            <h2 className="font-serif text-3xl text-ivory">Your Comparison Tray is Empty</h2>
            <p className="text-sm text-ivory-dim max-w-md mx-auto">
              Select the scale icon on up to 4 pieces in our catalogue to compare gold purity, carat weight, clarity, and pricing.
            </p>
            <Link href="/collections" className="wf-btn-gold text-xs py-3">
              Browse Catalogue <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="wf-card overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead>
                <tr className="border-b border-gold-400/15">
                  <th className="w-44 p-5 text-[11px] uppercase tracking-wider text-gold-300">Specification</th>
                  {products.map((p) => {
                    const img = p.images?.[0]?.url || "/images/hero-necklace.jpg";
                    return (
                      <th key={p.id} className="p-5 align-top">
                        <div className="relative mb-3">
                          <img src={img} alt={p.name} className="h-36 w-full rounded-xl object-cover" />
                          <button
                            type="button"
                            onClick={() => toggleCompare({ id: p.id, slug: p.slug, name: p.name, image: img })}
                            className="absolute right-2 top-2 rounded-full bg-black/75 p-1 text-ivory hover:text-gold-200"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <Link href={`/products/${p.slug}`} className="font-serif text-xl text-ivory hover:text-gold-200">
                          {p.name}
                        </Link>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="p-4 text-ivory-dim font-medium">{row.label}</td>
                    {products.map((p) => (
                      <td key={p.id} className="p-4 text-ivory">
                        {row.render(p)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
      <DiamondAssistant />
    </div>
  );
}
