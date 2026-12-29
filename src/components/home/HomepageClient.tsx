"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Play,
  Diamond,
  ShieldCheck,
  Award,
  Globe2,
  Sparkles,
  Hammer,
  CheckCircle2,
  MessageCircle,
  BookOpen,
  Clock,
} from "lucide-react";
import type { ProductDTO, ProductCategoryDTO, BlogPostDTO } from "@/types";
import type { SiteSettingsMap } from "@/lib/settings";
import { formatCurrency, formatDate, buildWhatsAppLink } from "@/lib/utils";
import { ProductCard } from "@/components/product/ProductCard";
import { useStore } from "@/components/providers/StoreProvider";

export function HomepageClient({
  settings,
  featuredProducts,
  categories,
  latestPosts,
}: {
  settings: SiteSettingsMap;
  featuredProducts: ProductDTO[];
  categories: (ProductCategoryDTO & { _count: { products: number } })[];
  latestPosts: BlogPostDTO[];
}) {
  const { notify } = useStore();
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const spotlightItems = featuredProducts.length > 0 ? featuredProducts.slice(0, 3) : [];
  const activeSpotlight = spotlightItems[spotlightIdx % Math.max(1, spotlightItems.length)];

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail, source: "homepage" }),
      });
      const data = await res.json();
      if (res.ok) {
        notify(data.message || "Subscribed!", "success");
        setNewsletterEmail("");
      } else {
        notify(data.error || "Invalid email", "error");
      }
    } catch {
      notify("Unable to subscribe right now", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const formatSpotlightPrice = (p?: ProductDTO) => {
    if (!p) return "Request Quotation";
    if (!settings.show_public_prices || !p.priceVisible || p.price === null) return "Request Quotation";
    return formatCurrency(p.discountPrice ?? p.price, p.currency);
  };

  const sparkleCoords = [
    { top: "18%", left: "14%", size: 4, delay: "0s" },
    { top: "24%", left: "78%", size: 5, delay: "1.1s" },
    { top: "48%", left: "88%", size: 3, delay: "2.2s" },
    { top: "64%", left: "22%", size: 4, delay: "0.8s" },
    { top: "32%", left: "62%", size: 3, delay: "1.8s" },
    { top: "74%", left: "71%", size: 4, delay: "2.9s" },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* ============================================================
          SECTION 1: GOLDENHUE-INSPIRED SPLIT BENTO OBSIDIAN HERO
         ============================================================ */}
      <section className="relative border-b border-gold-400/10 bg-obsidian">
        {/* Ambient warm bronze/champagne glow matching Image 1 */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 64% 62% at 54% 34%, rgba(124, 80, 32, 0.30) 0%, rgba(36, 24, 14, 0.22) 45%, rgba(7, 6, 5, 0.98) 80%)",
          }}
        />
        {/* Subtle hero velvet jewellery photograph anchored in center-right */}
        <div
          aria-hidden
          className="pointer-events-none absolute right-[18%] top-2 hidden lg:block h-[500px] w-[520px] opacity-85"
          style={{
            maskImage: "radial-gradient(ellipse 72% 72% at 54% 48%, black 38%, transparent 88%)",
            WebkitMaskImage: "radial-gradient(ellipse 72% 72% at 54% 48%, black 38%, transparent 88%)",
          }}
        >
          <img
            src="/images/hero-necklace.jpg"
            alt=""
            className="h-full w-full object-cover object-center mix-blend-lighten"
          />
        </div>

        <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 pt-12 pb-12 lg:pt-16 lg:pb-14">
          {/* Top Split Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy Block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="lg:col-span-7 space-y-6 z-10"
            >
              <p className="wf-eyebrow">{settings.hero_eyebrow}</p>

              <h1 className="font-serif text-[46px] sm:text-[62px] lg:text-[72px] font-medium leading-[1.03] tracking-[-0.015em] text-ivory">
                {settings.hero_headline.split(".").map((part, idx, arr) =>
                  part.trim() ? (
                    <span key={idx} className="block">
                      {part.trim()}
                      {idx < arr.length - 1 ? "." : ""}
                    </span>
                  ) : null
                )}
              </h1>

              <p className="max-w-lg text-[15px] sm:text-[16px] leading-relaxed text-ivory-muted">
                {settings.hero_subheading}
              </p>

              {/* CTA Row */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link href="/collections" className="wf-btn-gold px-7 py-3.5 text-sm">
                  <span>Explore Collections</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/manufacturing"
                  className="group inline-flex items-center gap-3 rounded-full border border-transparent px-2 py-2 text-sm text-ivory transition hover:text-gold-200"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/40 bg-obsidian-850/80 text-gold-200 transition group-hover:border-gold-300 group-hover:bg-gold-400/15">
                    <Play className="h-3.5 w-3.5 ml-0.5" />
                  </span>
                  <span>Discover Our Manufacturing</span>
                </Link>
              </div>

              {/* Hairline-divided metrics bar (exact Image 1 layout, editable via Admin) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 pt-8 border-t border-gold-400/10 max-w-xl">
                {settings.hero_stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className={`pr-4 ${idx !== 0 ? "sm:border-l sm:border-gold-400/15 sm:pl-4" : ""}`}
                  >
                    <p className="font-serif text-[26px] font-medium leading-none text-ivory">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-[11px] text-ivory-dim leading-snug">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Mobile Hero Image Preview */}
            <div className="lg:hidden overflow-hidden rounded-2xl border border-gold-400/15 bg-obsidian-900">
              <img
                src="/images/hero-necklace.jpg"
                alt="WhiteFire signature pear drop diamond necklace set"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            {/* Right Floating Premium Collection Spotlight Card (Exact Image 1 right card) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.12 }}
              className="lg:col-span-5 lg:pl-14 xl:pl-20 z-10"
            >
              <div className="relative overflow-hidden rounded-[22px] border border-gold-400/20 bg-gradient-to-br from-[#17110b]/95 via-[#0d0a07]/96 to-[#080605] p-6 sm:p-7 shadow-luxury">
                {/* Warm right-side glow */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-gold-500/15 blur-3xl"
                />

                <div className="relative grid grid-cols-12 gap-3 items-center min-h-[260px]">
                  <div className="col-span-7 flex flex-col justify-between h-full py-1 z-10">
                    <div>
                      <p className="wf-eyebrow text-[10px]">Premium Spotlight</p>
                      <h2 className="mt-2.5 font-serif text-[28px] leading-[1.12] text-ivory">
                        {activeSpotlight?.name || "Aurelia Halo Diamond Pendant"}
                      </h2>
                      <p className="mt-2.5 text-xs text-ivory-muted leading-relaxed">
                        {activeSpotlight
                          ? `${activeSpotlight.goldPurity} ${activeSpotlight.goldType} • ${activeSpotlight.settingType || "Natural Diamonds"}`
                          : "18K Rose Gold with Natural Diamonds"}
                      </p>
                    </div>

                    <div className="mt-6 space-y-3">
                      <p className="text-xl font-medium text-gold-200">
                        {formatSpotlightPrice(activeSpotlight)}
                      </p>
                      <Link
                        href={activeSpotlight ? `/products/${activeSpotlight.slug}` : "/collections"}
                        className="wf-link-arrow text-xs"
                      >
                        Explore Piece <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  <div className="col-span-5 relative h-60 -mr-4">
                    <img
                      src={
                        activeSpotlight?.images?.[0]?.url || "/images/pendant-spotlight.jpg"
                      }
                      alt={activeSpotlight?.name || "Featured Diamond Pendant"}
                      className="h-full w-full object-cover rounded-xl transition-all duration-500"
                      style={{
                        maskImage: "linear-gradient(to left, black 62%, transparent 100%)",
                        WebkitMaskImage: "linear-gradient(to left, black 62%, transparent 100%)",
                      }}
                    />
                  </div>
                </div>

                {/* Carousel indicator dots */}
                {spotlightItems.length > 1 && (
                  <div className="mt-4 flex items-center justify-center gap-2">
                    {spotlightItems.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSpotlightIdx(idx)}
                        aria-label={`View spotlight ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === spotlightIdx % spotlightItems.length
                            ? "w-5 bg-gold-300"
                            : "w-1.5 bg-ivory-subtle hover:bg-ivory-dim"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* ============================================================
              BOTTOM 3-COLUMN BENTO SHOWCASE (EXACT IMAGE 1 CARDS)
             ============================================================ */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left Bento Card: Signature Closed Setting */}
            <div className="wf-card lg:col-span-3 relative overflow-hidden p-6 flex flex-col justify-between min-h-[225px]">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="wf-eyebrow text-[10px]">Signature Collection</p>
                  <h3 className="mt-2 font-serif text-[25px] leading-[1.15] text-ivory">
                    Discover Our
                    <span className="block wf-gold-text">Closed Setting</span>
                  </h3>
                </div>
                <div className="flex -space-x-2.5 shrink-0">
                  <img
                    src="/images/earrings-pear.jpg"
                    alt=""
                    className="h-11 w-11 rounded-full object-cover border border-gold-400/40"
                  />
                  <img
                    src="/images/necklace-drop.jpg"
                    alt=""
                    className="h-11 w-11 rounded-full object-cover border border-gold-400/40"
                  />
                </div>
              </div>
              <p className="mt-3 text-xs text-ivory-dim leading-relaxed max-w-[220px]">
                22K South Indian heirloom craft — Addigai, Vanki, Mugappu & Harams.
              </p>
              <div className="pt-5">
                <Link href="/collections?category=22k-closed-setting" className="wf-link-arrow text-xs">
                  Learn More <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Center Wide Bento Card: Radiant Tennis Bracelet */}
            <div className="wf-card lg:col-span-6 relative overflow-hidden min-h-[225px] grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 p-6 flex flex-col justify-between z-10 bg-gradient-to-r from-[#0e0b08] via-[#0e0b08]/95 to-transparent">
                <div>
                  <span className="wf-pill-gold mb-3">New Arrival</span>
                  <h3 className="font-serif text-[29px] leading-[1.1] text-ivory">
                    Radiant
                    <span className="block">Tennis Bracelet</span>
                  </h3>
                  <p className="mt-2 text-xs text-ivory-dim">
                    Classic brilliance, precision 18K open-setting baskets.
                  </p>
                </div>
                <div className="pt-4 space-y-2.5">
                  <p className="text-lg font-medium text-gold-200">
                    {formatSpotlightPrice(featuredProducts.find((p) => p.sku === "WF-18O-208"))}
                  </p>
                  <Link href="/collections?category=18k-open-setting" className="wf-link-arrow text-xs">
                    Discover More <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
              <div className="sm:col-span-7 relative min-h-[160px]">
                <img
                  src="/images/tennis-bracelet.jpg"
                  alt="Radiant diamond tennis bracelet"
                  className="h-full w-full object-cover object-center"
                />
                <div className="hidden sm:block absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#0e0b08] to-transparent" />
              </div>
            </div>

            {/* Right Bento Card: Bridal & Custom */}
            <div className="wf-card lg:col-span-3 relative overflow-hidden p-6 flex flex-col justify-between min-h-[225px]">
              <img
                src="/images/bridal-rings.jpg"
                alt="Exclusive bridal diamond rings"
                className="pointer-events-none absolute -right-4 -bottom-4 h-36 w-40 object-cover opacity-90"
                style={{
                  maskImage: "radial-gradient(circle at 65% 65%, black 38%, transparent 82%)",
                  WebkitMaskImage: "radial-gradient(circle at 65% 65%, black 38%, transparent 82%)",
                }}
              />
              <div className="relative z-10">
                <p className="wf-eyebrow text-[10px]">Bridal Edition</p>
                <h3 className="mt-2 font-serif text-[25px] leading-[1.15] text-ivory">
                  Exclusive
                  <span className="block">Bridal Jewellery</span>
                </h3>
                <p className="mt-2 text-xs text-ivory-dim max-w-[175px]">
                  Bespoke diamond suites crafted to order.
                </p>
              </div>
              <div className="relative z-10 pt-5">
                <Link href="/collections?category=custom-jewellery" className="wf-link-arrow text-xs">
                  View Collection <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Trust Strip (Exact Image 1 bottom icon bar — strictly honest claims) */}
          <div className="mt-10 pt-8 border-t border-gold-400/12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { icon: Diamond, title: "Natural Diamonds", sub: "0.01 ct to 10 ct+ Range" },
              { icon: ShieldCheck, title: "Lab Documentation", sub: "Independent Report Options" },
              { icon: Hammer, title: "Direct Manufacturing", sub: "T. Nagar, Chennai Workshops" },
              { icon: Award, title: "22K, 18K & Platinum", sub: "Closed & Open Settings" },
              { icon: Globe2, title: "B2B & Exports", sub: "Wholesale & Custom Orders" },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-400/20 bg-obsidian-850 text-gold-300">
                  <item.icon className="h-[18px] w-[18px] stroke-[1.5]" />
                </div>
                <div>
                  <p className="text-[12px] font-medium text-ivory leading-tight">{item.title}</p>
                  <p className="text-[11px] text-ivory-dim mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: AURELIA-INSPIRED PLATINUM SOLITAIRE SPOTLIGHT
         ============================================================ */}
      <section className="relative overflow-hidden border-b border-gold-400/10 py-24 sm:py-28 bg-obsidian-950">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 50% 44%, rgba(92, 95, 108, 0.25) 0%, rgba(42, 34, 24, 0.20) 42%, rgba(7, 6, 5, 0.98) 78%)",
          }}
        />
        {sparkleCoords.map((s, idx) => (
          <span
            key={idx}
            className="sparkle-dot"
            style={{
              top: s.top,
              left: s.left,
              width: s.size * 2,
              height: s.size * 2,
              animationDelay: s.delay,
            }}
          />
        ))}

        <div className="relative mx-auto max-w-[1160px] px-5 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="wf-eyebrow mb-4">Platinum & Solitaire Excellence</p>
            <h2 className="font-serif text-[40px] sm:text-[54px] lg:text-[62px] font-medium leading-[1.08] text-ivory">
              Timeless Elegance in Every Detail
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm sm:text-[15px] text-ivory-muted">
              Discover handcrafted platinum ornaments and ready-stock natural solitaire diamonds ranging from 0.30 ct to 10 ct+.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="mx-auto mt-10 max-w-2xl"
          >
            <div className="relative mx-auto overflow-hidden rounded-3xl">
              <img
                src="/images/solitaire-platinum.jpg"
                alt="Platinum halo solitaire diamond ring"
                className="w-full h-auto object-cover animate-float-subtle"
                style={{
                  maskImage: "radial-gradient(ellipse 84% 78% at 50% 50%, black 56%, transparent 98%)",
                  WebkitMaskImage: "radial-gradient(ellipse 84% 78% at 50% 50%, black 56%, transparent 98%)",
                }}
              />
            </div>
          </motion.div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/collections?category=platinum-jewellery" className="wf-btn-gold px-7 py-3.5 text-sm">
              Explore Platinum & Solitaires
            </Link>
            <Link href="/showroom" className="wf-btn-outline px-7 py-3.5 text-sm">
              Virtual Showroom & Customizer
            </Link>
          </div>
          <p className="mt-5 text-[11px] tracking-[0.14em] uppercase text-ivory-dim">
            Natural Gemstones &nbsp;·&nbsp; Traditional Closed & Modern Open Settings &nbsp;·&nbsp; Chennai Craftsmanship
          </p>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: PRODUCT CATEGORIES GRID
         ============================================================ */}
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 py-20 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="wf-eyebrow mb-2">Six Core Disciplines</p>
            <h2 className="font-serif text-3xl sm:text-5xl text-ivory">Curated Manufacturing Categories</h2>
          </div>
          <Link href="/collections" className="wf-link-arrow self-start sm:self-auto">
            Browse Full Catalogue <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/collections?category=${cat.slug}`}
              className="wf-card group overflow-hidden flex flex-col"
            >
              <div className="relative h-52 overflow-hidden bg-obsidian-950">
                <img
                  src={cat.heroImage || "/images/hero-necklace.jpg"}
                  alt={cat.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-obsidian-900/30 to-transparent" />
                <span className="absolute bottom-3.5 left-4 wf-badge">
                  {cat._count.products} {cat._count.products === 1 ? "Listing" : "Listings"}
                </span>
              </div>
              <div className="p-6 flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl text-ivory group-hover:text-gold-100 transition">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ivory-dim">{cat.description}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-xs text-gold-300 group-hover:gap-3 transition-all">
                  Explore Category <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============================================================
          SECTION 4: FEATURED PRODUCTS (LIVE FROM PRISMA DB)
         ============================================================ */}
      <section className="border-y border-gold-400/10 bg-obsidian-900/55 py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="wf-eyebrow mb-2">Live Catalogue Showcase</p>
              <h2 className="font-serif text-3xl sm:text-5xl text-ivory">Featured Diamond Creations</h2>
              <p className="mt-2 text-xs text-ivory-dim">
                Prices update instantaneously across the site whenever adjusted inside the protected Admin Portal.
              </p>
            </div>
            <Link href="/collections" className="wf-btn-outline self-start sm:self-auto text-xs py-2.5">
              View All Products <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.slice(0, 6).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: ARTISAN MANUFACTURING CAPABILITIES (EXACT IMAGE 2)
         ============================================================ */}
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-gold-400/20 shadow-luxury">
              <img
                src="/images/craftsmanship-bench.jpg"
                alt="Master artisan setting a diamond into a gold ring under warm lamp light"
                className="w-full h-[380px] sm:h-[440px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <div>
                  <p className="wf-eyebrow text-[10px]">T. Nagar, Chennai Workshop</p>
                  <p className="font-serif text-xl text-ivory">Hand-Finished Precision Setting</p>
                </div>
                <span className="wf-badge">Heritage + Modern</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="wf-eyebrow">Company Heritage & Manufacturing</p>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-ivory">
              Mastery Forged Across Generations of the Diamond Trade
            </h2>
            <p className="text-sm leading-relaxed text-ivory-muted">
              Incorporated in 2013 in Chennai, <strong className="text-ivory">{settings.company_name}</strong> brings together deep family heritage in diamonds — led by S. Goutham Bothra, S. Mahaveer Bothra, and Karan Bothra — alongside its sister export unit, <strong className="text-ivory">Gee Beers Exports</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                { title: "22K Closed Setting", desc: "Addigai, Vanki, Mugappu, Harams & seven-stone earrings." },
                { title: "18K Open Setting", desc: "Contemporary rings, tennis bracelets, pendants & daily wear." },
                { title: "Nosepin Exclusive", desc: "200+ ready-stock screw-type & wire-type designs (0.01–0.30 ct)." },
                { title: "Platinum & Solitaires", desc: "High-purity PT950 & certified solitaires (0.30–10 ct+)." },
              ].map((cap) => (
                <div key={cap.title} className="rounded-xl border border-gold-400/15 bg-obsidian-850/80 p-4">
                  <div className="flex items-center gap-2 text-gold-300 mb-1.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <h4 className="font-medium text-ivory text-sm">{cap.title}</h4>
                  </div>
                  <p className="text-xs text-ivory-dim leading-relaxed">{cap.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/manufacturing" className="wf-btn-gold text-xs py-3">
                Explore Manufacturing Details <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/contact" className="wf-btn-outline text-xs py-3">
                Partner With Our Wholesale Desk
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 6: WHY CHOOSE WHITEFIRE & INTERNATIONAL TRADE
         ============================================================ */}
      <section className="border-y border-gold-400/10 bg-obsidian-900/50 py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="wf-eyebrow mb-2">Why Choose WhiteFire</p>
            <h2 className="font-serif text-3xl sm:text-5xl text-ivory">Built for Retail & Global Trade Partners</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Sparkles, title: "Dual Setting Expertise", text: "Seamless manufacturing across both traditional South Indian closed-setting and modern open-setting diamond jewellery." },
              { icon: Diamond, title: "Ready-Stock Breadth", text: "Extensive ready inventory across nose pins (200+ designs) and natural solitaire diamonds (0.30 ct to 10 ct+)." },
              { icon: Globe2, title: "International Reach", text: "Active B2B trade network backed by export arm Gee Beers Exports and international diamond sourcing associations." },
              { icon: ShieldCheck, title: "Transparent Digital Ops", text: "Real-time quotation controls, downloadable catalogues, specification comparison, and structured enquiry workflows." },
            ].map((item) => (
              <div key={item.title} className="wf-card p-6 space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-400/10 text-gold-300">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-2xl text-ivory">{item.title}</h3>
                <p className="text-xs leading-relaxed text-ivory-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 7: LATEST BLOGS & INDUSTRY INSIGHTS
         ============================================================ */}
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 py-20 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="wf-eyebrow mb-2">Journal & Diamond Education</p>
            <h2 className="font-serif text-3xl sm:text-5xl text-ivory">Latest Insights</h2>
          </div>
          <Link href="/blog" className="wf-link-arrow self-start sm:self-auto">
            Read All Articles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="wf-card group overflow-hidden flex flex-col">
              <div className="relative h-48 overflow-hidden bg-obsidian-950">
                <img
                  src={post.coverImage || "/images/craftsmanship-bench.jpg"}
                  alt={post.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 wf-badge">{post.category.name}</span>
              </div>
              <div className="p-6 flex flex-1 flex-col">
                <div className="flex items-center gap-3 text-[11px] text-ivory-dim mb-2">
                  <span className="inline-flex items-center gap-1"><BookOpen className="h-3 w-3" /> {formatDate(post.publishedAt)}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readingTimeMin} min read</span>
                </div>
                <h3 className="font-serif text-2xl leading-snug text-ivory group-hover:text-gold-100 transition line-clamp-2">
                  {post.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-ivory-muted line-clamp-3">{post.excerpt}</p>
                <span className="mt-auto pt-5 inline-flex items-center gap-2 text-xs text-gold-300">
                  Read Article <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============================================================
          SECTION 8: B2B ENQUIRY & NEWSLETTER CTA
         ============================================================ */}
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 pb-24">
        <div className="wf-card relative overflow-hidden p-8 sm:p-12 lg:p-14 border-gold-400/25">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold-500/15 blur-3xl"
          />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="wf-eyebrow">Customer & B2B Wholesale Desk</p>
              <h2 className="font-serif text-3xl sm:text-5xl leading-tight text-ivory">
                Ready to Source Directly From Our Chennai Workshop?
              </h2>
              <p className="text-sm text-ivory-muted max-w-xl leading-relaxed">
                Connect with WhiteFire Diamonds for wholesale pricing, bespoke bridal orders, private-label showroom manufacturing, or solitaire stock sheets.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/contact" className="wf-btn-gold text-xs py-3 px-6">
                  Submit B2B Enquiry <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={buildWhatsAppLink(
                    settings.whatsapp_number,
                    "Hello WhiteFire Diamonds, I would like to discuss a wholesale or custom jewellery enquiry."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wf-btn-outline text-xs py-3 px-6"
                >
                  <MessageCircle className="h-4 w-4 text-gold-300" />
                  WhatsApp Now
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-gold-400/20 bg-obsidian-950/75 p-6">
              <h3 className="font-serif text-2xl text-ivory">Subscribe to Trade Insights</h3>
              <p className="mt-1.5 text-xs text-ivory-dim">
                Receive new collection alerts, exhibition announcements, and diamond education notes.
              </p>
              <form onSubmit={handleNewsletter} className="mt-5 space-y-3">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="yourname@company.com"
                  className="wf-input text-xs"
                />
                <button type="submit" disabled={submitting} className="wf-btn-gold w-full text-xs py-3">
                  {submitting ? "Subscribing..." : "Join the Mailing List"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
