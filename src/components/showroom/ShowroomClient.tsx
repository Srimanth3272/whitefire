"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, Rotate3d } from "lucide-react";
import type { ProductDTO } from "@/types";
import { QuoteModal } from "@/components/ui/QuoteModal";

const METALS = [
  { id: "22K Yellow Gold", swatch: "linear-gradient(135deg, #f3d27d, #c9972e)", tone: "sepia(0.35) saturate(1.25)", preview: "/images/hero-necklace.jpg" },
  { id: "18K Rose Gold", swatch: "linear-gradient(135deg, #f0c2ae, #c17e64)", tone: "sepia(0.28) hue-rotate(-14deg) saturate(1.15)", preview: "/images/pendant-spotlight.jpg" },
  { id: "18K White Gold", swatch: "linear-gradient(135deg, #f2f4f8, #a7adb8)", tone: "grayscale(0.65) brightness(1.06)", preview: "/images/solitaire-platinum.jpg" },
  { id: "Platinum (PT950)", swatch: "linear-gradient(135deg, #ffffff, #8e94a0)", tone: "grayscale(0.85) contrast(1.08) brightness(1.08)", preview: "/images/solitaire-platinum.jpg" },
];

const SETTINGS = ["Traditional Closed Setting (22K)", "Modern Open Setting (18K)", "Halo Cathedral Solitaire", "Articulated Tennis Basket"];
const CARATS = ["0.30 ct – 0.50 ct", "0.75 ct – 1.00 ct", "1.50 ct – 2.50 ct", "3.00 ct – 10.00 ct+"];
const CLARITIES = ["IF / VVS1", "VVS2", "VS1", "VS2"];

export function ShowroomClient({ products }: { products: ProductDTO[] }) {
  const [metalIdx, setMetalIdx] = useState(3);
  const [setting, setSetting] = useState(SETTINGS[2]);
  const [carat, setCarat] = useState(CARATS[2]);
  const [clarity, setClarity] = useState(CLARITIES[0]);
  const [quoteOpen, setQuoteOpen] = useState(false);

  const selectedMetal = METALS[metalIdx];
  const customSpecSummary = `${selectedMetal.id} • ${setting} • ${carat} • ${clarity}`;

  return (
    <div className="mx-auto max-w-[1380px] px-5 sm:px-8 py-12 sm:py-16 space-y-20">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <p className="wf-eyebrow mb-3">Interactive Digital Experience</p>
        <h1 className="font-serif text-4xl sm:text-6xl text-ivory">Virtual Showroom & Bespoke Customizer</h1>
        <p className="mt-3 text-sm text-ivory-muted leading-relaxed">
          Preview metal finishes, setting architectures, and solitaire grading preferences — then submit your custom specification directly to our Chennai master artisans.
        </p>
      </div>

      {/* Interactive Customizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 wf-card relative overflow-hidden flex flex-col justify-between p-6 sm:p-8 min-h-[420px]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 65% 60% at 50% 45%, rgba(201, 160, 99, 0.16) 0%, rgba(7,6,5,0.92) 80%)",
            }}
          />
          <div className="relative flex items-center justify-between">
            <span className="wf-badge inline-flex items-center gap-1.5">
              <Sparkles className="h-3 w-3" /> Real Studio Photography Preview
            </span>
            <span className="text-[11px] text-ivory-dim inline-flex items-center gap-1.5">
              <Rotate3d className="h-3.5 w-3.5 text-gold-300" /> Finish Simulation
            </span>
          </div>

          <div className="relative my-6 flex items-center justify-center">
            <img
              src={selectedMetal.preview}
              alt={selectedMetal.id}
              style={{ filter: selectedMetal.tone }}
              className="max-h-[290px] w-full object-contain rounded-2xl transition-all duration-500 animate-float-subtle"
            />
          </div>

          <div className="relative border-t border-gold-400/15 pt-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-gold-300">Your Bespoke Configuration</p>
              <p className="text-sm font-medium text-ivory mt-0.5">{customSpecSummary}</p>
            </div>
            <button type="button" onClick={() => setQuoteOpen(true)} className="wf-btn-gold text-xs py-2.5">
              Request Custom Quote
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className="lg:col-span-5 wf-card p-6 sm:p-7 space-y-6">
          <div>
            <h3 className="wf-eyebrow mb-3">1. Select Precious Metal</h3>
            <div className="grid grid-cols-2 gap-2.5">
              {METALS.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMetalIdx(idx)}
                  className={`flex items-center gap-2.5 rounded-xl border p-3 text-left text-xs transition ${
                    idx === metalIdx
                      ? "border-gold-400 bg-gold-400/12 text-gold-100"
                      : "border-white/10 bg-obsidian-950/70 text-ivory-muted hover:border-gold-400/35"
                  }`}
                >
                  <span className="h-5 w-5 rounded-full shrink-0 border border-white/25" style={{ background: m.swatch }} />
                  <span className="font-medium leading-tight">{m.id}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="wf-eyebrow mb-3">2. Setting Style</h3>
            <div className="space-y-2">
              {SETTINGS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSetting(s)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                    setting === s
                      ? "border-gold-400 bg-gold-400/12 text-gold-100"
                      : "border-white/10 bg-obsidian-950/70 text-ivory-muted hover:border-gold-400/35"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <h3 className="wf-eyebrow mb-2">3. Carat Range</h3>
              <select className="wf-input text-xs py-2.5" value={carat} onChange={(e) => setCarat(e.target.value)}>
                {CARATS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <h3 className="wf-eyebrow mb-2">4. Clarity</h3>
              <select className="wf-input text-xs py-2.5" value={clarity} onChange={(e) => setClarity(e.target.value)}>
                {CLARITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <p className="text-[11px] text-ivory-dim leading-relaxed border-t border-white/10 pt-4">
            Note: Photography demonstrates representative real studio assets with finish previews — custom CAD renders and certified lot options are shared after quotation review.
          </p>
        </div>
      </div>

      {/* Virtual Showroom Gallery */}
      <section>
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="wf-eyebrow mb-2">Curated Gallery Walk</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-ivory">Virtual Showroom Highlights</h2>
          </div>
          <Link href="/collections" className="wf-link-arrow text-xs">
            Full Catalogue <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.slice(0, 6).map((p) => (
            <Link key={p.id} href={`/products/${p.slug}`} className="wf-card group overflow-hidden">
              <div className="relative h-60 overflow-hidden bg-obsidian-950">
                <img
                  src={p.images?.[0]?.url || "/images/hero-necklace.jpg"}
                  alt={p.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-gold-300">{p.goldPurity} • {p.settingType}</p>
                  <h3 className="font-serif text-2xl text-ivory mt-0.5">{p.name}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        productName={`Custom Jewellery: ${customSpecSummary}`}
        categoryName="Custom Jewellery"
      />
    </div>
  );
}
