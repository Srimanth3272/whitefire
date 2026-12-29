"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, User, Heart, Menu, X, Globe, Diamond } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { TRANSLATIONS, type SupportedLocale } from "@/lib/i18n";

export function Navbar({ brandShort = "WHITEFIRE", brandSub = "DIAMONDS" }: { brandShort?: string; brandSub?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, setLocale, wishlistIds } = useStore();
  const t = TRANSLATIONS[locale].nav;

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/", label: t.home },
    { href: "/about", label: "About" },
    { href: "/collections", label: t.collections },
    { href: "/events", label: "Events" },
    { href: "/manufacturing", label: t.manufacturing },
    { href: "/blog", label: t.blog },
    { href: "/contact", label: t.contact },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    router.push(`/collections?q=${encodeURIComponent(searchQuery.trim())}`);
    setSearchQuery("");
  };

  return (
    <>
      <header
        className={`no-print sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-gold-400/15 bg-obsidian/92 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.65)]"
            : "border-b border-white/5 bg-obsidian/65 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1380px] items-center justify-between px-5 sm:px-8">
          {/* Brand Wordmark (Exact GoldenHue serif hierarchy) */}
          <Link href="/" className="group flex flex-col leading-none">
            <span className="font-serif text-[22px] sm:text-[25px] font-medium tracking-[0.16em] text-ivory transition-colors group-hover:text-gold-100">
              {brandShort}
            </span>
            <span className="mt-0.5 text-center text-[9px] font-medium tracking-[0.42em] text-gold-300/90">
              {brandSub}
            </span>
          </Link>

          {/* Center Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {links.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-[13px] tracking-[0.02em] transition-colors ${
                    active ? "font-medium text-gold-200" : "text-ivory-muted hover:text-ivory"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full bg-gold-gradient" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions (Matching Image 1's Search Circle + Bordered Pill + Gold Pill) */}
          <div className="flex items-center gap-2.5">
            {/* Locale selector */}
            <div className="hidden xl:flex items-center gap-1 rounded-full border border-gold-400/15 bg-obsidian-850/70 px-2.5 py-1.5 text-[11px] text-ivory-muted">
              <Globe className="h-3 w-3 text-gold-400" />
              <select
                aria-label="Language"
                value={locale}
                onChange={(e) => setLocale(e.target.value as SupportedLocale)}
                className="bg-transparent text-ivory-muted outline-none cursor-pointer"
              >
                <option value="EN" className="bg-obsidian-900">EN</option>
                <option value="TA" className="bg-obsidian-900">தமிழ்</option>
                <option value="HI" className="bg-obsidian-900">हिन्दी</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search Catalogue"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/20 bg-obsidian-850/80 text-ivory-muted transition hover:border-gold-400/50 hover:text-gold-100"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/20 bg-obsidian-850/80 text-ivory-muted transition hover:border-gold-400/50 hover:text-gold-100"
            >
              <Heart className="h-4 w-4" />
              {wishlistIds.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-gold-400 px-1 text-[9px] font-bold text-obsidian-950">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <Link
              href="/collections"
              className="hidden sm:inline-flex h-9 items-center justify-center rounded-full border border-gold-400/25 bg-obsidian-850/70 px-4 text-[12px] font-medium text-ivory transition hover:border-gold-400/60 hover:bg-gold-400/10"
            >
              Catalogue
            </Link>

            <Link
              href="/admin"
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full bg-gold-gradient px-4 text-[12px] font-semibold text-obsidian-950 shadow-gold-pill transition hover:brightness-105"
            >
              <User className="h-3.5 w-3.5" />
              <span>Admin</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-gold-400/25 text-ivory"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gold-400/15 bg-obsidian-900/98 backdrop-blur-xl px-6 py-5 space-y-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block py-2 text-sm border-b border-white/5 ${
                  pathname === link.href ? "text-gold-200 font-medium" : "text-ivory-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-3 pt-3">
              <Link
                href="/collections"
                onClick={() => setMobileOpen(false)}
                className="wf-btn-outline flex-1 py-2.5 text-xs"
              >
                Catalogue
              </Link>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="wf-btn-gold flex-1 py-2.5 text-xs"
              >
                <User className="h-3.5 w-3.5" /> Admin Portal
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Search Overlay Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/80 pt-24 px-4 backdrop-blur-sm"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="wf-card w-full max-w-xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-gold-300">
                <Diamond className="h-4 w-4" />
                <span className="wf-eyebrow">Search WhiteFire Catalogue</span>
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-ivory-dim hover:text-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search SKU, 22K necklace, tennis bracelet, solitaire, nose pin..."
                className="wf-input flex-1"
              />
              <button type="submit" className="wf-btn-gold px-6 py-2.5">
                Search
              </button>
            </form>
            <div className="mt-4 flex flex-wrap gap-2">
              {["22K Closed Setting", "Solitaire", "Tennis Bracelet", "Nose Pin", "Platinum"].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    router.push(`/collections?q=${encodeURIComponent(term)}`);
                  }}
                  className="rounded-full border border-gold-400/20 bg-obsidian-800 px-3 py-1 text-[11px] text-ivory-muted hover:border-gold-400/50 hover:text-gold-100"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
