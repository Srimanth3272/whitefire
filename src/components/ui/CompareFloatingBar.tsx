"use client";

import React from "react";
import Link from "next/link";
import { Scale, X, ArrowRight } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";

export function CompareFloatingBar() {
  const { compareItems, clearCompare, toggleCompare } = useStore();
  if (compareItems.length === 0) return null;

  return (
    <div className="no-print fixed bottom-5 left-5 z-[65] max-w-md wf-glass rounded-2xl p-3 shadow-luxury border border-gold-400/30">
      <div className="flex items-center justify-between gap-4 mb-2">
        <div className="flex items-center gap-2 text-xs text-gold-200 font-medium">
          <Scale className="h-3.5 w-3.5" />
          <span>Compare ({compareItems.length}/4)</span>
        </div>
        <button type="button" onClick={clearCompare} className="text-[11px] text-ivory-dim hover:text-ivory">
          Clear
        </button>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex -space-x-2">
          {compareItems.map((item) => (
            <div key={item.id} className="relative group">
              <img
                src={item.image}
                alt={item.name}
                className="h-9 w-9 rounded-full object-cover border border-gold-400/40"
              />
              <button
                type="button"
                onClick={() => toggleCompare(item)}
                className="absolute -right-1 -top-1 hidden group-hover:flex h-4 w-4 items-center justify-center rounded-full bg-obsidian-950 text-ivory border border-gold-400/40"
              >
                <X className="h-2.5 w-2.5" />
              </button>
            </div>
          ))}
        </div>
        <Link href="/compare" className="wf-btn-gold py-2 px-4 text-[11px] ml-auto">
          Compare Now <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}
