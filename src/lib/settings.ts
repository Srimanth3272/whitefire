import { prisma, isDatabaseConfigured } from "./prisma";
import { safeJsonParse } from "./utils";

export interface HeroStat {
  value: string;
  label: string;
}

export interface SiteSettingsMap {
  company_name: string;
  brand_short: string;
  brand_sub: string;
  registered_address: string;
  admin_address: string;
  primary_phone: string;
  admin_phone: string;
  accounts_phone: string;
  primary_email: string;
  secondary_email: string;
  whatsapp_number: string;
  google_maps_embed: string;
  show_public_prices: boolean;
  price_currency: string;
  hero_eyebrow: string;
  hero_headline: string;
  hero_subheading: string;
  leadership_summary: string;
  hero_stats: HeroStat[];
}

export const DEFAULT_SITE_SETTINGS: SiteSettingsMap = {
  company_name: "WHITEFIRE DIAMONDS INDIA PVT LTD",
  brand_short: "WHITEFIRE",
  brand_sub: "DIAMONDS",
  registered_address:
    "Unit No. 4, 9th Floor, Prashanth Real Gold Tower, No. 39, North Usman Road, T. Nagar, Chennai - 600017, Tamil Nadu, India",
  admin_address: "No. 13A, Nathamuni Street, T. Nagar, Chennai - 600017, Tamil Nadu, India",
  primary_phone: "+91 99625 72821",
  admin_phone: "+91 44 4212 2827",
  accounts_phone: "+91 44 4261 2827",
  primary_email: "info@whitefire.net",
  secondary_email: "whitefirediamond@gmail.com",
  whatsapp_number: "919962572821",
  google_maps_embed:
    "https://www.google.com/maps?q=Prashanth+Real+Gold+Tower+North+Usman+Road+T.+Nagar+Chennai+600017&output=embed",
  show_public_prices: true,
  price_currency: "INR",
  hero_eyebrow: "CRAFTED TO PERFECTION",
  hero_headline: "Crafting Brilliance. Defining Excellence.",
  hero_subheading:
    "Chennai-based manufacturer, wholesaler, and exporter of 22K closed-setting, 18K open-setting, platinum, nose pins, and certified solitaire diamond jewellery.",
  leadership_summary:
    "Founded by family members with deep-rooted experience in the diamond trade — including S. Goutham Bothra, S. Mahaveer Bothra, and Karan Bothra — alongside export unit Gee Beers Exports.",
  hero_stats: [
    { value: "2013", label: "Incorporated in Chennai" },
    { value: "22K & 18K", label: "Closed & Open Setting" },
    { value: "200+", label: "Nose Pin Designs" },
    { value: "B2B", label: "Global Trade & Custom" },
  ],
};

export async function getSiteSettings(): Promise<SiteSettingsMap> {
  if (!isDatabaseConfigured) {
    return DEFAULT_SITE_SETTINGS;
  }
  try {
    const rows = await prisma.websiteSetting.findMany();
    const map: Record<string, string> = {};
    for (const r of rows) map[r.key] = r.value;

    return {
      company_name: map.company_name || DEFAULT_SITE_SETTINGS.company_name,
      brand_short: map.brand_short || DEFAULT_SITE_SETTINGS.brand_short,
      brand_sub: map.brand_sub || DEFAULT_SITE_SETTINGS.brand_sub,
      registered_address: map.registered_address || DEFAULT_SITE_SETTINGS.registered_address,
      admin_address: map.admin_address || DEFAULT_SITE_SETTINGS.admin_address,
      primary_phone: map.primary_phone || DEFAULT_SITE_SETTINGS.primary_phone,
      admin_phone: map.admin_phone || DEFAULT_SITE_SETTINGS.admin_phone,
      accounts_phone: map.accounts_phone || DEFAULT_SITE_SETTINGS.accounts_phone,
      primary_email: map.primary_email || DEFAULT_SITE_SETTINGS.primary_email,
      secondary_email: map.secondary_email || DEFAULT_SITE_SETTINGS.secondary_email,
      whatsapp_number: map.whatsapp_number || DEFAULT_SITE_SETTINGS.whatsapp_number,
      google_maps_embed: map.google_maps_embed || DEFAULT_SITE_SETTINGS.google_maps_embed,
      show_public_prices: map.show_public_prices !== "false",
      price_currency: map.price_currency || DEFAULT_SITE_SETTINGS.price_currency,
      hero_eyebrow: map.hero_eyebrow || DEFAULT_SITE_SETTINGS.hero_eyebrow,
      hero_headline: map.hero_headline || DEFAULT_SITE_SETTINGS.hero_headline,
      hero_subheading: map.hero_subheading || DEFAULT_SITE_SETTINGS.hero_subheading,
      leadership_summary: map.leadership_summary || DEFAULT_SITE_SETTINGS.leadership_summary,
      hero_stats: safeJsonParse<HeroStat[]>(map.hero_stats_json, DEFAULT_SITE_SETTINGS.hero_stats),
    };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}
