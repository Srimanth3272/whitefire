import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Diamond, Hammer, Globe2, ShieldCheck } from "lucide-react";
import { getSiteSettings } from "@/lib/settings";
import { SiteShell } from "@/components/layout/SiteShell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Manufacturing & Heritage",
  description:
    "Discover WhiteFire Diamonds India Pvt Ltd's T. Nagar, Chennai workshops specializing in 22K closed-setting, 18K open-setting, nose pins, platinum, and solitaires.",
};

export default async function ManufacturingPage() {
  const settings = await getSiteSettings();

  const capabilities = [
    {
      title: "22K Closed Setting Heritage",
      desc: "Traditional South Indian closed-setting artistry including Addigai, Vanki, Mugappu, Harams, and seven-stone earrings — hand-finished for heirloom strength and warm golden luminance.",
      img: "/images/hero-necklace.jpg",
      points: ["Comfort-burnished closed back-plates", "Traditional & bridal ceremonial profiles", "Custom weight targets for retail showrooms"],
    },
    {
      title: "18K Open Setting Contemporaries",
      desc: "Modern open-basket rings, tennis bracelets, halo pendants, and lightweight daily-wear collections in yellow, white, and rose gold engineered for maximum light return.",
      img: "/images/tennis-bracelet.jpg",
      points: ["Precision articulated prongs & galleries", "Yellow, White & Rose Gold alloy options", "Scalable B2B replenishment lines"],
    },
    {
      title: "Platinum & Solitaire Programme",
      desc: "High-purity platinum jewellery alongside ready-stock natural solitaires spanning 0.30 ct to 10 ct+ backed by independent gemological lab documentation.",
      img: "/images/solitaire-platinum.jpg",
      points: ["Traditional closed & modern open platinum settings", "Laser-inscribed solitaire stones (verify lot reports)", "Custom solitaire mounting fabrication"],
    },
    {
      title: "Nosepin Exclusive Manufacturing",
      desc: "Dedicated ready-stock manufacturing featuring 200+ designs from 0.01 ct to 0.30 ct across screw-type and wire-type backings in both 22K closed and 18K open settings.",
      img: "/images/earrings-pear.jpg",
      points: ["Screw-type & wire-type comfort engineering", "200+ catalogued ready-stock patterns", "Wholesale assortment customization"],
    },
  ];

  return (
    <SiteShell settings={settings}>
      {/* Hero Banner */}
      <section className="relative border-b border-gold-400/15 py-16 sm:py-24 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 65% 60% at 70% 35%, rgba(124, 80, 32, 0.24) 0%, rgba(7,6,5,0.98) 78%)" }}
        />
        <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="wf-eyebrow">Manufacturing & Heritage</p>
            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.06] text-ivory">
              Crafted in Chennai. Trusted Across Trade Networks.
            </h1>
            <p className="text-sm sm:text-[15px] leading-relaxed text-ivory-muted">
              {settings.leadership_summary}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/contact" className="wf-btn-gold text-xs py-3">
                Request Wholesale Partnership <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/collections" className="wf-btn-outline text-xs py-3">
                View Live Catalogue
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-gold-400/20 shadow-luxury">
              <img
                src="/images/craftsmanship-bench.jpg"
                alt="Master jeweller bench work at WhiteFire Diamonds"
                className="w-full h-[380px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 py-20 space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <p className="wf-eyebrow mb-2">Production Disciplines</p>
          <h2 className="font-serif text-3xl sm:text-5xl text-ivory">Precision Across Every Metal & Setting</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {capabilities.map((cap) => (
            <div key={cap.title} className="wf-card overflow-hidden flex flex-col">
              <img src={cap.img} alt={cap.title} className="h-60 w-full object-cover" />
              <div className="p-7 flex-1 flex flex-col">
                <h3 className="font-serif text-3xl text-ivory">{cap.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory-muted">{cap.desc}</p>
                <ul className="mt-5 space-y-2 text-xs text-ivory-dim">
                  {cap.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-gold-400 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Export & Trade Highlights */}
      <section className="border-t border-gold-400/10 bg-obsidian-900/50 py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 grid grid-cols-1 md:grid-cols-4 gap-5">
          {[
            { icon: Hammer, title: "Dedicated Workshops", desc: "Hand-setting & finishing teams operating from T. Nagar, Chennai." },
            { icon: Diamond, title: "Diamond Sourcing", desc: "Sister export arm Gee Beers Exports supporting international trade supply." },
            { icon: ShieldCheck, title: "Quality Verification", desc: "Structured lot inspection and independent certification report options." },
            { icon: Globe2, title: "Exhibitions & Trade", desc: "Active engagement across national and regional gems & jewellery trade platforms." },
          ].map((item) => (
            <div key={item.title} className="wf-card p-6 space-y-3">
              <item.icon className="h-6 w-6 text-gold-300" />
              <h4 className="font-serif text-2xl text-ivory">{item.title}</h4>
              <p className="text-xs text-ivory-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
