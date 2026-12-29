"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import type { ProductDTO } from "@/types";
import { ProductCard } from "@/components/product/ProductCard";
import { Navbar } from "@/components/layout/Navbar";
import { DiamondAssistant } from "@/components/ui/DiamondAssistant";

export default function WishlistPage() {
  const { visitorKey, wishlistIds } = useStore();
  const [products, setProducts] = useState<ProductDTO[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!visitorKey) return;
    setLoading(true);
    fetch(`/api/wishlist?visitorKey=${encodeURIComponent(visitorKey)}`)
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items)) {
          setProducts(d.items.map((i: { product: ProductDTO }) => i.product));
        }
      })
      .finally(() => setLoading(false));
  }, [visitorKey, wishlistIds]);

  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      <main className="mx-auto max-w-[1380px] px-5 sm:px-8 py-14">
        <div className="mb-10">
          <p className="wf-eyebrow mb-2">Saved Selections</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-ivory">Your Personal Wishlist</h1>
        </div>

        {loading ? (
          <p className="text-sm text-ivory-dim">Loading saved pieces...</p>
        ) : products.length === 0 ? (
          <div className="wf-card py-20 text-center space-y-4">
            <Heart className="h-10 w-10 text-gold-400 mx-auto" />
            <h2 className="font-serif text-3xl text-ivory">No saved jewellery yet</h2>
            <p className="text-sm text-ivory-dim">Tap the heart icon on any piece to save it here across visits.</p>
            <Link href="/collections" className="wf-btn-gold text-xs py-3">
              Explore Collections <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </main>
      <DiamondAssistant />
    </div>
  );
}
