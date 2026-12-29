export type SupportedLocale = "EN" | "TA" | "HI";

export const TRANSLATIONS: Record<
  SupportedLocale,
  {
    nav: { home: string; collections: string; manufacturing: string; showroom: string; blog: string; contact: string; admin: string };
    cta: { explore: string; discoverMfg: string; requestQuote: string; viewAll: string };
  }
> = {
  EN: {
    nav: {
      home: "Home",
      collections: "Collections",
      manufacturing: "Manufacturing",
      showroom: "Showroom",
      blog: "Insights",
      contact: "Contact",
      admin: "Admin Portal",
    },
    cta: {
      explore: "Explore Collections",
      discoverMfg: "Discover Our Manufacturing",
      requestQuote: "Request a Quote",
      viewAll: "View Catalogue",
    },
  },
  TA: {
    nav: {
      home: "முகப்பு",
      collections: "சேகரிப்புகள்",
      manufacturing: "தயாரிப்பு",
      showroom: "காட்சியகம்",
      blog: "கட்டுரைகள்",
      contact: "தொடர்பு",
      admin: "நிர்வாகம்",
    },
    cta: {
      explore: "சேகரிப்புகளைப் பார்க்க",
      discoverMfg: "தயாரிப்புத் திறனை அறிய",
      requestQuote: "விலைக் குறிப்பு பெற",
      viewAll: "பட்டியல்",
    },
  },
  HI: {
    nav: {
      home: "होम",
      collections: "कलेक्शन",
      manufacturing: "मैन्युफैक्चरिंग",
      showroom: "शोरूम",
      blog: "इनसाइट्स",
      contact: "संपर्क",
      admin: "एडमिन पोर्टल",
    },
    cta: {
      explore: "कलेक्शन देखें",
      discoverMfg: "हमारा निर्माण जानें",
      requestQuote: "कोटेशन मांगें",
      viewAll: "कैटलॉग देखें",
    },
  },
};
