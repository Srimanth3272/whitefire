import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { getSiteSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.whitefire.net"),
  title: {
    default: "WHITEFIRE Diamonds India Pvt Ltd | Luxury Diamond Jewellery Manufacturer",
    template: "%s | WHITEFIRE Diamonds",
  },
  description:
    "Chennai-based manufacturer, wholesaler, and exporter of 22K closed-setting, 18K open-setting, diamond nose pins, platinum jewellery, and certified solitaire diamonds.",
  keywords: [
    "WhiteFire Diamonds",
    "Chennai diamond manufacturer",
    "22K closed setting jewellery",
    "18K open setting diamond jewellery",
    "diamond nose pins wholesale",
    "platinum diamond jewellery India",
    "solitaire diamonds T. Nagar",
  ],
  openGraph: {
    title: "WHITEFIRE Diamonds India Pvt Ltd — Crafting Brilliance. Defining Excellence.",
    description:
      "Premium diamond jewellery manufacturing platform from T. Nagar, Chennai. Explore 22K closed setting, 18K open setting, platinum, nose pins, and solitaires.",
    type: "website",
    locale: "en_IN",
    siteName: "WHITEFIRE Diamonds",
    images: [{ url: "/images/hero-necklace.jpg", width: 1200, height: 630, alt: "WhiteFire Diamonds" }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: settings.company_name,
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.whitefire.net",
    telephone: settings.primary_phone,
    email: settings.primary_email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Unit No. 4, 9th Floor, Prashanth Real Gold Tower, No. 39, North Usman Road, T. Nagar",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600017",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-obsidian text-ivory antialiased selection:bg-gold-400/30 selection:text-gold-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <StoreProvider
          whatsappNumber={settings.whatsapp_number}
          globalShowPrices={settings.show_public_prices}
        >
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
