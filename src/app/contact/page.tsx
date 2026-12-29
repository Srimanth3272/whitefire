import React from "react";
import type { Metadata } from "next";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { getSiteSettings } from "@/lib/settings";
import { SiteShell } from "@/components/layout/SiteShell";
import { ContactForm } from "@/components/contact/ContactForm";
import { RegistrationForm } from "@/components/contact/RegistrationForm";
import { buildWhatsAppLink } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us & Registration",
  description: "Accounts Office & Admin Office contact details for WhiteFire Diamonds India Pvt Ltd, T. Nagar, Chennai - 600017.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <SiteShell settings={settings}>
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 py-14 sm:py-16 space-y-12">
        <div>
          <p className="wf-eyebrow mb-2">Chennai Headquarters</p>
          <h1 className="font-serif text-4xl sm:text-6xl text-ivory">Contact Us</h1>
          <p className="mt-2 text-sm text-ivory-muted max-w-2xl">
            Reach our Accounts Office or Admin Office in T. Nagar, Chennai, register as a valued client or trade member, or send a direct B2B enquiry.
          </p>
        </div>

        {/* Exact Contact Office Details (matching uploaded screenshot) + Registration Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="wf-card p-7 space-y-6 border-gold-400/20">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-400/10 text-gold-300">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="space-y-1.5">
                  <h2 className="font-serif text-2xl text-ivory">Accounts Office</h2>
                  <p className="text-sm leading-relaxed text-ivory-muted">
                    Unit No.4, 9th Floor,<br />
                    Prashanth Real Gold Tower,<br />
                    T.Nagar, Chennai - 600017<br />
                    Tamil Nadu - India.
                  </p>
                  <p className="pt-1 text-sm font-medium text-gold-200 inline-flex items-center gap-2">
                    <Phone className="h-4 w-4" /> Phone: +91 44 4261 2827
                  </p>
                </div>
              </div>

              <div className="wf-divider" />

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-400/10 text-gold-300">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="space-y-1.5">
                  <h2 className="font-serif text-2xl text-ivory">Admin Office</h2>
                  <p className="text-sm leading-relaxed text-ivory-muted">
                    No. 13A, Nathamuni Street<br />
                    T.Nagar, Chennai - 600017<br />
                    Tamil Nadu - India.
                  </p>
                  <p className="pt-1 text-sm font-medium text-gold-200 inline-flex items-center gap-2">
                    <Phone className="h-4 w-4" /> Phone: +91 44 4212 2827
                  </p>
                </div>
              </div>

              <div className="wf-divider" />

              <div className="flex flex-wrap gap-3 text-xs text-ivory-muted">
                <a href={`mailto:${settings.primary_email}`} className="wf-btn-outline py-2 px-4 text-xs">
                  <Mail className="h-3.5 w-3.5 text-gold-300" /> {settings.primary_email}
                </a>
                <a
                  href={buildWhatsAppLink(settings.whatsapp_number, "Hello WhiteFire Diamonds, I would like to connect with your Chennai desk.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wf-btn-outline py-2 px-4 text-xs"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-gold-300" /> WhatsApp ({settings.primary_phone})
                </a>
              </div>
            </div>

            <div className="wf-card overflow-hidden">
              <iframe
                title="WhiteFire Diamonds T. Nagar Chennai Map"
                src={settings.google_maps_embed}
                className="h-64 w-full border-0 grayscale-[35%] contrast-[1.08] opacity-90"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <RegistrationForm />
          </div>
        </div>

        {/* Full B2B Wholesale & Custom Jewellery Enquiry Form */}
        <div className="pt-4">
          <ContactForm whatsappNumber={settings.whatsapp_number} />
        </div>
      </div>
    </SiteShell>
  );
}
