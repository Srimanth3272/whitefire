"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Diamond,
  Globe2,
  ShieldCheck,
  Sparkles,
  Building2,
  CheckCircle2,
} from "lucide-react";

export function AboutClient() {
  const pillars = [
    {
      icon: Diamond,
      title: "Gee Beers Exports",
      desc: "Dedicated export arm and diamond cutting facility powering consistent grading and mine-to-market supply reliability.",
    },
    {
      icon: Globe2,
      title: "Belgium & Global Links",
      desc: "Close international business associations including links in Belgium — supporting access to natural rough and polished diamonds.",
    },
    {
      icon: Award,
      title: "Business Mint Award (2021)",
      desc: "Director Karan Bothra honoured with the Best Emerging Entrepreneur Award (Diamonds Category) in April 2021.",
    },
    {
      icon: Sparkles,
      title: "100+ Trade Shows",
      desc: "Over 100 domestic and international jewellery exhibitions participated across India and abroad including Singapore & IIJS.",
    },
  ];

  const metals = [
    { label: "Yellow Gold", detail: "22K traditional closed setting & 18K contemporary open setting", swatch: "linear-gradient(135deg,#f3d47f,#be8d2a)" },
    { label: "White Gold", detail: "Crisp modern 18K silhouettes & bridal diamond mountings", swatch: "linear-gradient(135deg,#f5f7fa,#a4adb8)" },
    { label: "Rose Gold", detail: "Warm champagne-rose tone crafted for contemporary luxury", swatch: "linear-gradient(135deg,#f1c3b0,#bd7c62)" },
    { label: "Platinum (PT950)", detail: "High-purity platinum ornaments in closed & open settings", swatch: "linear-gradient(135deg,#ffffff,#878e9b)" },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Cinematic Hero */}
      <section className="relative border-b border-gold-400/15 py-16 sm:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 60% at 68% 35%, rgba(124, 80, 32, 0.28) 0%, rgba(7,6,5,0.98) 78%)",
          }}
        />
        <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-3">
              <img
                src="/images/whitefire-logo-badge.jpg"
                alt="White Fire — The Name Of Diamond"
                className="h-11 w-auto rounded-lg border border-gold-400/25 object-contain bg-black"
              />
              <span className="wf-eyebrow">Our Heritage & Story</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.06] text-ivory">
              Almost Three Decades of <span className="wf-gold-text">Diamond Excellence</span>
            </h1>

            <p className="text-sm sm:text-[15px] leading-relaxed text-ivory-muted">
              <strong className="text-ivory">S. Goutham Bothra</strong> &amp;{" "}
              <strong className="text-ivory">S. Mahaveer Bothra</strong> hail from a family dealing in diamonds for
              almost three decades. Their extensive travel abroad, innovative ideas, and attention to detail led to the
              establishment of <strong className="text-ivory">WhiteFire Diamonds India Private Limited</strong>.
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-ivory-muted">
              Based in Chennai, the <strong className="text-ivory">WhiteFire Group of Companies</strong> unites our
              jewellery manufacturing house with <strong className="text-ivory">Gee Beers Exports</strong> — the export
              unit and diamond cutting factory — supported by close international business associations including
              associations in <strong className="text-ivory">Belgium</strong>.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/blog/karan-bothra-best-emerging-entrepreneur-diamonds-2021" className="wf-btn-gold text-xs py-3">
                Read Karan Bothra Feature <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/events" className="wf-btn-outline text-xs py-3">
                View Events &amp; Exhibitions
              </Link>
            </div>
          </motion.div>

          {/* Founders Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="wf-card overflow-hidden p-2 border-gold-400/30 shadow-luxury">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="/images/about-founders.jpg"
                  alt="Founders S. Goutham Bothra, Karan Bothra, and S. Mahaveer Bothra at WhiteFire booth"
                  className="w-full h-[380px] sm:h-[440px] object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="wf-eyebrow text-[10px]">The Bothra Family Leadership</p>
                  <p className="font-serif text-2xl text-ivory mt-1">
                    S. Goutham Bothra &nbsp;·&nbsp; Karan Bothra &nbsp;·&nbsp; S. Mahaveer Bothra
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Group Pillars */}
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="wf-card p-6 space-y-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-400/10 text-gold-300">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-2xl text-ivory">{item.title}</h3>
              <p className="text-xs text-ivory-muted leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Second-Generation Director Spotlight — Karan Bothra */}
      <section className="border-y border-gold-400/10 bg-obsidian-900/50 py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="wf-card p-7 border-gold-400/25 space-y-4">
              <span className="wf-pill-gold">April 2021 Recognition</span>
              <h2 className="font-serif text-3xl sm:text-4xl text-ivory leading-tight">
                Karan Bothra
              </h2>
              <p className="text-xs uppercase tracking-[0.18em] text-gold-300">
                Director — WhiteFire Diamonds India Pvt Ltd
              </p>
              <div className="rounded-xl border border-gold-400/20 bg-obsidian-950/75 p-4">
                <p className="text-sm font-medium text-gold-100">
                  Best Emerging Entrepreneur Award — Diamonds Category (2021)
                </p>
                <p className="text-xs text-ivory-dim mt-1">Conferred by Business Mint • Chennai, India</p>
              </div>
              <ul className="space-y-2 text-xs text-ivory-muted pt-1">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                  <span>Multi-round quality inspections delivering among the lowest rejection rates in South Indian retail selection.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                  <span>Second-generation entrepreneur driving fresh international design ideas across 100+ trade shows.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="wf-eyebrow">Precious Metals &amp; Manufacturing</p>
            <h2 className="font-serif text-3xl sm:text-5xl text-ivory leading-tight">
              Crafted Across Four Precious Metals
            </h2>
            <p className="text-sm text-ivory-muted leading-relaxed">
              Every ornament produced at our T. Nagar, Chennai workshops is tailored to regional bridal heritage or contemporary international aesthetics — balancing stone security, fine finishing, and enduring wearability.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {metals.map((m) => (
                <div key={m.label} className="rounded-xl border border-gold-400/15 bg-obsidian-850/80 p-4 flex items-start gap-3.5">
                  <span className="h-7 w-7 rounded-full shrink-0 border border-white/20 mt-0.5" style={{ background: m.swatch }} />
                  <div>
                    <h4 className="font-serif text-xl text-ivory">{m.label}</h4>
                    <p className="text-xs text-ivory-dim mt-0.5 leading-relaxed">{m.detail}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link href="/collections" className="wf-btn-gold text-xs py-3">
                Explore Collections <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/contact" className="wf-btn-outline text-xs py-3">
                <Building2 className="h-3.5 w-3.5" /> Visit Chennai Offices
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Group Timeline */}
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="wf-eyebrow mb-2">Journey of Trust</p>
          <h2 className="font-serif text-3xl sm:text-5xl text-ivory">WhiteFire Milestones</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {[
            { step: "Family Roots", title: "Nearly 3 Decades in Diamonds", text: "S. Goutham Bothra & S. Mahaveer Bothra built deep family foundations in rough & polished diamonds." },
            { step: "2006+", title: "Gee Beers Exports & Global Links", text: "Export arm and diamond cutting facility reinforced with international associations including Belgium." },
            { step: "2013", title: "WhiteFire Diamonds India Pvt Ltd", text: "Incorporated in Chennai specializing in 22K closed setting, 18K open setting, platinum, nose pins & solitaires." },
            { step: "2021 & Beyond", title: "Award & 100+ Trade Shows", text: "Director Karan Bothra honored by Business Mint (2021) as WhiteFire expanded to 100+ exhibitions and digital transformation." },
          ].map((m) => (
            <div key={m.step} className="wf-card p-6 relative">
              <span className="wf-badge mb-3">{m.step}</span>
              <h3 className="font-serif text-2xl text-ivory">{m.title}</h3>
              <p className="mt-2 text-xs text-ivory-dim leading-relaxed">{m.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 wf-card p-7 flex flex-col sm:flex-row items-center justify-between gap-4 border-gold-400/20">
          <div className="flex items-center gap-3.5">
            <ShieldCheck className="h-8 w-8 text-gold-300 shrink-0" />
            <div>
              <h4 className="font-serif text-2xl text-ivory">Looking for Our Exhibition Gallery?</h4>
              <p className="text-xs text-ivory-muted">Explore trade shows we attended, pavilions we conducted, and featured jewellery showcases.</p>
            </div>
          </div>
          <Link href="/events" className="wf-btn-gold text-xs py-3 shrink-0">
            Explore Events Page <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
