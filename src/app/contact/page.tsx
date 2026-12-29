import React from "react";
import type { Metadata } from "next";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { getSiteSettings } from "@/lib/settings";
import { SiteShell } from "@/components/layout/SiteShell";
import { ContactForm } from "@/components/contact/ContactForm";
import { buildWhatsAppLink } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact & B2B Enquiries",
  description: "Contact WhiteFire Diamonds India Pvt Ltd in T. Nagar, Chennai for wholesale diamond jewellery, custom orders, and solitaire enquiries.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <SiteShell settings={settings}>
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 py-14 sm:py-16">
        <div className="mb-12">
          <p className="wf-eyebrow mb-2">Connect With Chennai HQ</p>
          <h1 className="font-serif text-4xl sm:text-6xl text-ivory">Contact & B2B Wholesale Desk</h1>
          <p className="mt-2 text-sm text-ivory-muted max-w-2xl">
            Reach our T. Nagar, Chennai offices for retail inquiries, wholesale showroom partnerships, custom bridal orders, and export requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <ContactForm whatsappNumber={settings.whatsapp_number} />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="wf-card p-6 space-y-5">
              <h3 className="wf-eyebrow">Verified Office Details</h3>

              <div className="flex items-start gap-3.5 text-sm">
                <MapPin className="h-5 w-5 text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-ivory">Registered / Accounts Office</p>
                  <p className="text-xs text-ivory-muted leading-relaxed mt-1">{settings.registered_address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-sm">
                <MapPin className="h-5 w-5 text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-ivory">Admin Office</p>
                  <p className="text-xs text-ivory-muted leading-relaxed mt-1">{settings.admin_address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-sm">
                <Phone className="h-5 w-5 text-gold-400 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs text-ivory-muted">
                  <p><span className="text-ivory">Mobile / Direct:</span> {settings.primary_phone}</p>
                  <p><span className="text-ivory">Admin Desk:</span> {settings.admin_phone}</p>
                  <p><span className="text-ivory">Accounts Desk:</span> {settings.accounts_phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-sm">
                <Mail className="h-5 w-5 text-gold-400 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs text-ivory-muted">
                  <p><a href={`mailto:${settings.primary_email}`} className="hover:text-gold-200">{settings.primary_email}</a></p>
                  <p><a href={`mailto:${settings.secondary_email}`} className="hover:text-gold-200">{settings.secondary_email}</a></p>
                </div>
              </div>

              <a
                href={buildWhatsAppLink(settings.whatsapp_number, "Hello WhiteFire Diamonds, I would like to connect with your Chennai desk.")}
                target="_blank"
                rel="noopener noreferrer"
                className="wf-btn-outline w-full text-xs py-3"
              >
                <MessageCircle className="h-4 w-4 text-gold-300" />
                Chat Directly on WhatsApp
              </a>
            </div>

            {/* Google Maps Embed */}
            <div className="wf-card overflow-hidden">
              <iframe
                title="WhiteFire Diamonds Chennai Office Map"
                src={settings.google_maps_embed}
                className="h-64 w-full border-0 grayscale-[35%] contrast-[1.08] opacity-90"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
