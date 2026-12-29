"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, ArrowRight, MessageCircle } from "lucide-react";
import type { SiteSettingsMap } from "@/lib/settings";
import { buildWhatsAppLink } from "@/lib/utils";
import { useStore } from "@/components/providers/StoreProvider";

export function Footer({ settings }: { settings: SiteSettingsMap }) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { notify } = useStore();

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "footer" }),
      });
      const data = await res.json();
      if (res.ok) {
        notify(data.message || "Subscribed to WhiteFire Insights!", "success");
        setEmail("");
      } else {
        notify(data.error || "Please enter a valid email.", "error");
      }
    } catch {
      notify("Unable to subscribe right now.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="no-print border-t border-gold-400/15 bg-obsidian-950/95">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex flex-col leading-none">
              <span className="font-serif text-3xl tracking-[0.16em] text-ivory">
                {settings.brand_short}
              </span>
              <span className="mt-1 text-[10px] tracking-[0.42em] text-gold-400">
                {settings.brand_sub} INDIA PVT LTD
              </span>
            </div>
            <p className="text-sm leading-relaxed text-ivory-muted max-w-sm">
              Manufacturer, wholesaler, and exporter of fine diamond-studded jewellery in 22K gold closed setting,
              18K open setting, platinum, nose pins, and certified solitaires — crafted in T. Nagar, Chennai.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={buildWhatsAppLink(
                  settings.whatsapp_number,
                  "Hello WhiteFire Diamonds, I would like to enquire about your collections."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="wf-btn-outline py-2 px-4 text-xs"
              >
                <MessageCircle className="h-3.5 w-3.5 text-gold-300" />
                WhatsApp Desk
              </a>
              <Link href="/api/catalogue/export" className="wf-btn-outline py-2 px-4 text-xs">
                Download Catalogue
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="wf-eyebrow">Collections</h4>
            <ul className="space-y-2.5 text-sm text-ivory-muted">
              <li><Link href="/collections?category=22k-closed-setting" className="hover:text-gold-200 transition">22K Closed Setting</Link></li>
              <li><Link href="/collections?category=18k-open-setting" className="hover:text-gold-200 transition">18K Open Setting</Link></li>
              <li><Link href="/collections?category=diamond-nose-pins" className="hover:text-gold-200 transition">Diamond Nose Pins</Link></li>
              <li><Link href="/collections?category=platinum-jewellery" className="hover:text-gold-200 transition">Platinum Jewellery</Link></li>
              <li><Link href="/collections?category=solitaire-diamonds" className="hover:text-gold-200 transition">Solitaire Diamonds</Link></li>
              <li><Link href="/collections?category=custom-jewellery" className="hover:text-gold-200 transition">Custom Jewellery</Link></li>
            </ul>
          </div>

          {/* Corporate */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="wf-eyebrow">Platform</h4>
            <ul className="space-y-2.5 text-sm text-ivory-muted">
              <li><Link href="/about" className="hover:text-gold-200 transition">About Us</Link></li>
              <li><Link href="/events" className="hover:text-gold-200 transition">Events &amp; Exhibitions</Link></li>
              <li><Link href="/manufacturing" className="hover:text-gold-200 transition">Manufacturing</Link></li>
              <li><Link href="/showroom" className="hover:text-gold-200 transition">Virtual Showroom</Link></li>
              <li><Link href="/blog" className="hover:text-gold-200 transition">Insights &amp; Blog</Link></li>
              <li><Link href="/compare" className="hover:text-gold-200 transition">Compare Pieces</Link></li>
              <li><Link href="/contact" className="hover:text-gold-200 transition">Contact &amp; B2B</Link></li>
              <li><Link href="/admin" className="hover:text-gold-200 transition">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <h4 className="wf-eyebrow">Chennai Headquarters</h4>
            <div className="space-y-2.5 text-xs text-ivory-muted leading-relaxed">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-gold-400 mt-0.5" />
                <span>{settings.registered_address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                <span>{settings.primary_phone} &nbsp;|&nbsp; {settings.admin_phone}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                <a href={`mailto:${settings.primary_email}`} className="hover:text-gold-200">
                  {settings.primary_email}
                </a>
              </p>
            </div>

            <form onSubmit={subscribe} className="pt-2">
              <label className="block text-[11px] uppercase tracking-[0.18em] text-gold-300 mb-2">
                Trade & Insights Newsletter
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="wf-input py-2.5 text-xs"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="wf-btn-gold shrink-0 px-4 py-2.5 text-xs"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="wf-divider my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory-dim">
          <p>© {new Date().getFullYear()} {settings.company_name}. All rights reserved.</p>
          <p>Sample catalogue entries & prices are clearly marked and editable via Admin Portal.</p>
        </div>
      </div>
    </footer>
  );
}
