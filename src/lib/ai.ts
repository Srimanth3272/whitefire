export interface AssistantReply {
  answer: string;
  suggestions: string[];
  recommendedSlugs?: string[];
}

export function generateJewelleryAssistantReply(
  query: string,
  catalogSummary: { name: string; slug: string; category: string; goldPurity: string; settingType?: string | null; price?: number; priceVisible?: boolean }[]
): AssistantReply {
  const q = query.toLowerCase();

  if (q.includes("closed") || q.includes("22k") || q.includes("addigai") || q.includes("vanki") || q.includes("haram")) {
    const matches = catalogSummary.filter((p) => p.goldPurity.includes("22") || (p.settingType || "").toLowerCase().includes("closed")).slice(0, 2);
    return {
      answer:
        "22K Closed Setting jewellery is a signature South Indian craft mastered at WhiteFire Diamonds in T. Nagar, Chennai. Natural diamonds are snugly seated within 22K gold bezels—often finished with smooth closed back-plates—ideal for Addigai, Vanki, Mugappu, Harams, and seven-stone earrings.",
      suggestions: ["Show me 22K closed setting pieces", "Compare closed vs open setting", "Request B2B catalogue"],
      recommendedSlugs: matches.map((m) => m.slug),
    };
  }

  if (q.includes("open") || q.includes("18k") || q.includes("tennis") || q.includes("pendant")) {
    const matches = catalogSummary.filter((p) => p.goldPurity.includes("18") || (p.settingType || "").toLowerCase().includes("open")).slice(0, 2);
    return {
      answer:
        "18K Open Setting jewellery elevates each diamond on slender prongs or open baskets in yellow, white, or rose gold—allowing maximum ambient light to enter for crisp brilliance. It is ideal for tennis bracelets, halo pendants, daily-wear earrings, and contemporary bridal designs.",
      suggestions: ["Recommend solitaire rings", "Explain 18K vs 22K gold", "WhatsApp enquiry"],
      recommendedSlugs: matches.map((m) => m.slug),
    };
  }

  if (q.includes("nose") || q.includes("screw") || q.includes("wire")) {
    const matches = catalogSummary.filter((p) => p.category.toLowerCase().includes("nose")).slice(0, 2);
    return {
      answer:
        "WhiteFire operates a dedicated Nosepin Exclusive line featuring 200+ ready-stock designs spanning 0.01 ct to 0.30 ct, manufactured in both screw-type and wire-type backings across 22K closed setting and 18K open setting options.",
      suggestions: ["B2B nose pin wholesale quote", "Explore platinum jewellery", "Contact Chennai office"],
      recommendedSlugs: matches.map((m) => m.slug),
    };
  }

  if (q.includes("platinum") || q.includes("pt950") || q.includes("solitaire") || q.includes("gia") || q.includes("4c")) {
    const matches = catalogSummary.filter((p) => p.goldPurity.includes("PT") || p.category.toLowerCase().includes("solitaire")).slice(0, 2);
    return {
      answer:
        "WhiteFire manufactures high-purity platinum jewellery in both traditional closed and modern open settings, and maintains ready stocks of natural solitaire diamonds from 0.30 ct to 10 ct+ with laser inscription and independent gemological lab documentation. When evaluating diamonds, prioritize Cut proportion first, followed by Colour (D–Z), Clarity (IF–VS2), and Carat weight.",
      suggestions: ["Platinum vs 18K white gold", "Request solitaire stock sheet", "Open Virtual Showroom"],
      recommendedSlugs: matches.map((m) => m.slug),
    };
  }

  if (q.includes("b2b") || q.includes("wholesale") || q.includes("quote") || q.includes("price") || q.includes("export") || q.includes("contact") || q.includes("address")) {
    return {
      answer:
        "WHITEFIRE DIAMONDS INDIA PVT LTD serves jewellery retailers, wholesalers, and international trade buyers (alongside export unit Gee Beers Exports) from T. Nagar, Chennai.\n\n• Direct / WhatsApp: +91 99625 72821\n• Admin Office: +91 44 4212 2827\n• Email: info@whitefire.net\n• Registered Office: Unit No. 4, 9th Floor, Prashanth Real Gold Tower, No. 39, North Usman Road, T. Nagar, Chennai - 600017.",
      suggestions: ["Open B2B Enquiry Form", "Browse Custom Jewellery", "Explore Collections"],
    };
  }

  const featured = catalogSummary.slice(0, 2);
  return {
    answer:
      "Welcome to WhiteFire Diamonds India Pvt Ltd. I can explain our 22K closed-setting heritage pieces, 18K open-setting collections, 200+ nose pin designs, platinum jewellery, certified solitaires (0.30 ct to 10 ct+), the diamond 4Cs, or connect your showroom directly with our Chennai B2B desk.",
    suggestions: ["Explain 22K closed setting", "Diamond 4Cs & Solitaires", "B2B Wholesale Enquiry", "Nose Pin range"],
    recommendedSlugs: featured.map((m) => m.slug),
  };
}

export function generateBlogAssistDraft(topic: string, category: string, tone: string) {
  const cleanTopic = topic.trim() || "Timeless Diamond Craftsmanship in Chennai";
  const slug = cleanTopic
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 68);

  return {
    suggestedTitle: `${cleanTopic}: A ${tone || "Luxury Editorial"} Perspective`,
    suggestedSlug: slug,
    seoTitle: `${cleanTopic} | WhiteFire Diamonds India Pvt Ltd`,
    metaDescription: `Discover ${cleanTopic.toLowerCase()} through WhiteFire Diamonds' Chennai manufacturing perspective — covering craftsmanship, ${category.toLowerCase()}, and buyer guidance.`,
    excerpt: `An editorial overview of ${cleanTopic.toLowerCase()}, highlighting practical considerations for fine jewellery collectors and B2B showroom partners.`,
    outlineMarkdown: `## Introduction: Why ${cleanTopic} Matters\n\nIntroduce how ${cleanTopic.toLowerCase()} shapes modern diamond jewellery buying and manufacturing standards at WhiteFire Diamonds India Pvt Ltd.\n\n## Core Craftsmanship & Material Principles\n\n- **Metal Purity:** Compare 22K yellow gold, 18K gold alloys, and platinum options as appropriate.\n- **Setting Precision:** Outline how closed-setting and open-setting choices affect durability and brilliance.\n- **Stone Verification:** Always verify lab reports and exact diamond specifications before finalization.\n\n## Practical Advice for Buyers & Retail Partners\n\nShare actionable guidance for inspecting workmanship, comfort-fit finishing, and long-term jewellery care.\n\n## Partner with WhiteFire Diamonds\n\nInvite readers to explore the live catalogue or connect with our T. Nagar, Chennai desk for custom requirements.\n\n> _AI-generated draft outline — verify all technical statements and company claims before publishing._`,
  };
}
