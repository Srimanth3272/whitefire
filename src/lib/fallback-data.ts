import type { ProductDTO, ProductCategoryDTO, BlogPostDTO } from "@/types";

export interface EventGalleryPhoto {
  url: string;
  caption?: string;
  fixedPrice?: number | null;
}

export interface EventDTO {
  id: string;
  title: string;
  slug: string;
  eventType: string; // ATTENDED, CONDUCTED, UPCOMING
  location: string;
  eventDate: string;
  summary: string;
  description: string;
  coverImage: string;
  galleryImages: string | null;
  fixedCost: number | null;
  costLabel: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  sortOrder: number;
}

export const FALLBACK_CATEGORIES: (ProductCategoryDTO & { _count: { products: number } })[] = [
  {
    id: "cat-22k-closed",
    name: "22K Closed Setting Jewellery",
    slug: "22k-closed-setting",
    description:
      "Traditional South Indian 22K gold closed-setting artistry including Addigai, Vanki, Mugappu, Harams, and seven-stone earrings.",
    heroImage: "/images/hero-necklace.jpg",
    _count: { products: 2 },
  },
  {
    id: "cat-18k-open",
    name: "18K Open Setting Jewellery",
    slug: "18k-open-setting",
    description:
      "Contemporary 18K yellow, white, and rose gold open-setting creations engineered for maximum light return and daily sophistication.",
    heroImage: "/images/pendant-spotlight.jpg",
    _count: { products: 2 },
  },
  {
    id: "cat-nose-pins",
    name: "Diamond Nose Pins",
    slug: "diamond-nose-pins",
    description:
      "Exclusive ready-stock nose pin manufacturing in screw-type and wire-type designs across 18K open and 22K closed settings (0.01 ct to 0.30 ct).",
    heroImage: "/images/earrings-pear.jpg",
    _count: { products: 1 },
  },
  {
    id: "cat-platinum",
    name: "Platinum Jewellery",
    slug: "platinum-jewellery",
    description:
      "High-purity platinum ornaments crafted in both traditional closed and modern open settings with international purity documentation.",
    heroImage: "/images/solitaire-platinum.jpg",
    _count: { products: 1 },
  },
  {
    id: "cat-solitaires",
    name: "Solitaire Diamonds",
    slug: "solitaire-diamonds",
    description:
      "Ready stocks of natural solitaire diamonds ranging from 0.30 ct to 10 ct+ laser-inscribed and backed by major gemological laboratory reports.",
    heroImage: "/images/solitaire-gold.jpg",
    _count: { products: 1 },
  },
  {
    id: "cat-custom",
    name: "Custom Jewellery",
    slug: "custom-jewellery",
    description:
      "Bespoke bridal ensembles and B2B private-label manufacturing tailored to exact gold purity, diamond grading, and regional design specifications.",
    heroImage: "/images/bridal-rings.jpg",
    _count: { products: 1 },
  },
];

const nowIso = new Date().toISOString();

export const FALLBACK_PRODUCTS: ProductDTO[] = [
  {
    id: "fb-1",
    sku: "WF-22C-001",
    name: "Kanchipuram Pear Drop Diamond Necklace Set",
    slug: "kanchipuram-pear-drop-diamond-necklace-set",
    categoryId: "cat-22k-closed",
    category: FALLBACK_CATEGORIES[0],
    shortSummary: "Traditional 22K yellow gold closed-setting pear necklace with matching chandelier drops.",
    description:
      "Hand-assembled by master karigars in T. Nagar, Chennai, this signature necklace showcases classic pear-shaped natural diamond drops encircled by luminous halo clusters. Crafted to balance heirloom warmth with refined contemporary drape for bridal and B2B showroom displays.",
    goldType: "Yellow Gold",
    goldPurity: "22K",
    diamondCarat: 4.85,
    diamondColour: "E-F",
    diamondClarity: "VVS1-VVS2",
    jewelleryWeight: 42.6,
    settingType: "Closed Setting",
    specifications: JSON.stringify({
      "Setting Style": "Traditional South Indian Closed Setting",
      Finish: "High-Polish Antique Champagne",
      Occasion: "Bridal / Heritage Showroom",
      "Included Pieces": "Necklace + Matching Ear Drops",
    }),
    price: 685000,
    discountPrice: 649000,
    currency: "INR",
    priceVisible: true,
    displayPriceEnabled: true,
    stockStatus: "MADE_TO_ORDER",
    stockQty: 3,
    certification: "Editable Sample — Verify Lab Report",
    isFeatured: true,
    isNewArrival: true,
    isPublished: true,
    isSampleData: true,
    viewsCount: 184,
    sequence360: null,
    images: [
      { id: "i1", url: "/images/hero-necklace.jpg", alt: "Pear drop diamond necklace set", isPrimary: true, sortOrder: 0 },
      { id: "i2", url: "/images/necklace-drop.jpg", alt: "Pear drop closeup", isPrimary: false, sortOrder: 1 },
      { id: "i3", url: "/images/earrings-pear.jpg", alt: "Matching earrings", isPrimary: false, sortOrder: 2 },
    ],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "fb-2",
    sku: "WF-18O-104",
    name: "Aurelia Halo Diamond Pendant",
    slug: "aurelia-halo-diamond-pendant",
    categoryId: "cat-18k-open",
    category: FALLBACK_CATEGORIES[1],
    shortSummary: "18K champagne gold open-setting halo pendant suspended on a fine link chain.",
    description:
      "Engineered to allow light to enter from every angle, this open-setting halo pendant frames a brilliant-cut natural center stone inside a sculptural floral diamond ring. Ideal for everyday luxury collections and curated retail counters.",
    goldType: "Rose Gold",
    goldPurity: "18K",
    diamondCarat: 1.42,
    diamondColour: "E-F",
    diamondClarity: "VVS2",
    jewelleryWeight: 5.8,
    settingType: "Open Setting",
    specifications: JSON.stringify({
      "Chain Length": "18 inches (Customizable)",
      "Center Cut": "Round Brilliant",
      "Bail Type": "Diamond-Studded Hinged Bail",
    }),
    price: 198000,
    discountPrice: null,
    currency: "INR",
    priceVisible: true,
    displayPriceEnabled: true,
    stockStatus: "IN_STOCK",
    stockQty: 8,
    certification: "Editable Sample — Verify Lab Report",
    isFeatured: true,
    isNewArrival: true,
    isPublished: true,
    isSampleData: true,
    viewsCount: 152,
    sequence360: null,
    images: [
      { id: "i4", url: "/images/pendant-spotlight.jpg", alt: "18K halo diamond pendant", isPrimary: true, sortOrder: 0 },
      { id: "i5", url: "/images/necklace-drop.jpg", alt: "Halo detail", isPrimary: false, sortOrder: 1 },
    ],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "fb-3",
    sku: "WF-18O-208",
    name: "Radiant Line Diamond Tennis Bracelet",
    slug: "radiant-line-diamond-tennis-bracelet",
    categoryId: "cat-18k-open",
    category: FALLBACK_CATEGORIES[1],
    shortSummary: "Continuous row of matched round brilliant diamonds in articulated 18K yellow gold baskets.",
    description:
      "A timeless silhouette refined with precision-linked four-prong baskets for fluid movement along the wrist. Pairs matched natural diamonds with a double-safety concealed box clasp suited for both wholesale orders and bespoke sizing.",
    goldType: "Yellow Gold",
    goldPurity: "18K",
    diamondCarat: 5.2,
    diamondColour: "F-G",
    diamondClarity: "VS1",
    jewelleryWeight: 14.4,
    settingType: "Open Setting",
    specifications: JSON.stringify({
      "Bracelet Length": "7.0 inches (Custom lengths on order)",
      "Clasp Security": "Box Clasp + Dual Figure-Eight Safeties",
    }),
    price: 495000,
    discountPrice: 468000,
    currency: "INR",
    priceVisible: true,
    displayPriceEnabled: true,
    stockStatus: "IN_STOCK",
    stockQty: 5,
    certification: "Editable Sample — Verify Lab Report",
    isFeatured: true,
    isNewArrival: true,
    isPublished: true,
    isSampleData: true,
    viewsCount: 140,
    sequence360: null,
    images: [
      { id: "i6", url: "/images/tennis-bracelet.jpg", alt: "Radiant diamond tennis bracelet", isPrimary: true, sortOrder: 0 },
      { id: "i7", url: "/images/bridal-rings.jpg", alt: "Bridal sparkle styling", isPrimary: false, sortOrder: 1 },
    ],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "fb-4",
    sku: "WF-PT-301",
    name: "Celeste Halo Platinum Solitaire Ring",
    slug: "celeste-halo-platinum-solitaire-ring",
    categoryId: "cat-platinum",
    category: FALLBACK_CATEGORIES[3],
    shortSummary: "High-purity platinum halo solitaire ring featuring a radiant center stone and pavé shoulders.",
    description:
      "Crafted in pure, naturally white platinum to preserve icy brilliance across generations. Highlights a cathedral halo mounting with micro-pavé diamond shoulders designed to showcase certified solitaire stones from 0.50 ct upward.",
    goldType: "Platinum",
    goldPurity: "PT950",
    diamondCarat: 2.05,
    diamondColour: "D-E",
    diamondClarity: "VVS1",
    jewelleryWeight: 6.9,
    settingType: "Halo",
    specifications: JSON.stringify({
      Metal: "Platinum (PT950)",
      "Center Stone": "Round Brilliant (Accepts 0.30–3.00 ct)",
      "Band Width": "2.1 mm Pavé Shank",
    }),
    price: 412000,
    discountPrice: null,
    currency: "INR",
    priceVisible: true,
    displayPriceEnabled: true,
    stockStatus: "IN_STOCK",
    stockQty: 4,
    certification: "Editable Sample — Verify Lab Report",
    isFeatured: true,
    isNewArrival: true,
    isPublished: true,
    isSampleData: true,
    viewsCount: 215,
    sequence360: null,
    images: [
      { id: "i8", url: "/images/solitaire-platinum.jpg", alt: "Platinum halo solitaire ring", isPrimary: true, sortOrder: 0 },
      { id: "i9", url: "/images/bridal-rings.jpg", alt: "Alternate bridal profile", isPrimary: false, sortOrder: 1 },
    ],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "fb-5",
    sku: "WF-CUS-402",
    name: "Forever Vow Bridal Ring Duo",
    slug: "forever-vow-bridal-ring-duo",
    categoryId: "cat-custom",
    category: FALLBACK_CATEGORIES[5],
    shortSummary: "Matched 18K yellow gold solitaire engagement ring and sculpted eternity band.",
    description:
      "Designed as a harmonious bridal suite pairing a raised four-prong solitaire mounting with a flush-fitting eternity band. Available for custom sizing, metal-tone selection, and private-label showroom orders.",
    goldType: "Yellow Gold",
    goldPurity: "18K",
    diamondCarat: 1.88,
    diamondColour: "E-F",
    diamondClarity: "VVS2",
    jewelleryWeight: 7.4,
    settingType: "Prong",
    specifications: JSON.stringify({
      "Set Includes": "Solitaire Ring + Eternity Band",
      "Metal Options": "18K Yellow / White / Rose Gold / PT950",
    }),
    price: 274000,
    discountPrice: 259000,
    currency: "INR",
    priceVisible: true,
    displayPriceEnabled: true,
    stockStatus: "MADE_TO_ORDER",
    stockQty: 6,
    certification: "Editable Sample — Verify Lab Report",
    isFeatured: true,
    isNewArrival: false,
    isPublished: true,
    isSampleData: true,
    viewsCount: 112,
    sequence360: null,
    images: [
      { id: "i10", url: "/images/bridal-rings.jpg", alt: "Bridal diamond ring duo", isPrimary: true, sortOrder: 0 },
      { id: "i11", url: "/images/solitaire-gold.jpg", alt: "Center stone closeup", isPrimary: false, sortOrder: 1 },
    ],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "fb-6",
    sku: "WF-NP-505",
    name: "Mayura Pear Drop Nose Pin & Stud Pair",
    slug: "mayura-pear-drop-nose-pin-stud-pair",
    categoryId: "cat-nose-pins",
    category: FALLBACK_CATEGORIES[2],
    shortSummary: "South Indian diamond nose pin style in secure screw-type mounting (200+ ready designs).",
    description:
      "Representing WhiteFire's dedicated Nosepin Exclusive programme of over 200+ ready-stock designs ranging from 0.01 ct to 0.30 ct, available across both screw-type and wire-type backings in 22K closed setting and 18K open setting.",
    goldType: "Yellow Gold",
    goldPurity: "22K",
    diamondCarat: 0.24,
    diamondColour: "E-F",
    diamondClarity: "VVS1",
    jewelleryWeight: 1.1,
    settingType: "Closed Setting",
    specifications: JSON.stringify({
      "Backing Options": "Screw-Type / Wire-Type",
      "Carat Range": "0.01 ct to 0.30 ct (200+ Designs)",
      "Setting Options": "22K Closed / 18K Open",
    }),
    price: 28500,
    discountPrice: null,
    currency: "INR",
    priceVisible: true,
    displayPriceEnabled: true,
    stockStatus: "IN_STOCK",
    stockQty: 45,
    certification: "Editable Sample — Verify Lab Report",
    isFeatured: false,
    isNewArrival: true,
    isPublished: true,
    isSampleData: true,
    viewsCount: 98,
    sequence360: null,
    images: [
      { id: "i12", url: "/images/earrings-pear.jpg", alt: "Traditional diamond drop nose pin style", isPrimary: true, sortOrder: 0 },
      { id: "i13", url: "/images/pendant-spotlight.jpg", alt: "Gold halo detail", isPrimary: false, sortOrder: 1 },
    ],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "fb-7",
    sku: "WF-SOL-601",
    name: "Round Brilliant Solitaire — 1.50 ct Showcase",
    slug: "round-brilliant-solitaire-sample-lot",
    categoryId: "cat-solitaires",
    category: FALLBACK_CATEGORIES[4],
    shortSummary: "Natural solitaire diamond showcase representing WhiteFire's 0.30 ct to 10 ct+ ready stock.",
    description:
      "WhiteFire Diamonds maintains ready-stock natural solitaires ranging from 0.30 carats to 10 carats and above, laser-inscribed and supported by gemological certification reports. Request live stock sheets or wholesale parcel pricing directly from our Chennai desk.",
    goldType: "White Gold",
    goldPurity: "18K",
    diamondCarat: 1.5,
    diamondColour: "D-F",
    diamondClarity: "VVS1",
    jewelleryWeight: 0.3,
    settingType: "Open Setting",
    specifications: JSON.stringify({
      "Stock Range": "0.30 ct to 10.00 ct+",
      Shape: "Round Brilliant",
      Inscription: "Laser-marked girdle (verify lot sheet)",
    }),
    price: 620000,
    discountPrice: null,
    currency: "INR",
    priceVisible: true,
    displayPriceEnabled: true,
    stockStatus: "LIMITED_STOCK",
    stockQty: 2,
    certification: "Editable Sample — GIA Laser-Inscribed Lot",
    isFeatured: false,
    isNewArrival: false,
    isPublished: true,
    isSampleData: true,
    viewsCount: 129,
    sequence360: null,
    images: [
      { id: "i14", url: "/images/solitaire-gold.jpg", alt: "Solitaire diamond brilliance", isPrimary: true, sortOrder: 0 },
      { id: "i15", url: "/images/solitaire-platinum.jpg", alt: "Mounted solitaire preview", isPrimary: false, sortOrder: 1 },
    ],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "fb-8",
    sku: "WF-22C-014",
    name: "Heritage Addigai Diamond Collar",
    slug: "heritage-addigai-diamond-collar-sample",
    categoryId: "cat-22k-closed",
    category: FALLBACK_CATEGORIES[0],
    shortSummary: "South Indian 22K gold closed-setting bridal collar engineered for heirloom comfort.",
    description:
      "A signature design from WhiteFire's traditional closed-setting heritage line encompassing Addigai, Vanki, Mugappu, Harams, and seven-stone earrings. Hand-finished for smooth back-plates, secure foil setting, and balanced bridal weight.",
    goldType: "Yellow Gold",
    goldPurity: "22K",
    diamondCarat: 6.4,
    diamondColour: "E-F",
    diamondClarity: "VVS2",
    jewelleryWeight: 58.2,
    settingType: "Closed Setting",
    specifications: JSON.stringify({
      Motif: "Classic South Indian Bridal Drop",
      "Back Finish": "Hand-burnished comfort foil plate",
    }),
    price: 925000,
    discountPrice: 889000,
    currency: "INR",
    priceVisible: true,
    displayPriceEnabled: true,
    stockStatus: "MADE_TO_ORDER",
    stockQty: 2,
    certification: "Editable Sample — Verify Lab Report",
    isFeatured: false,
    isNewArrival: false,
    isPublished: true,
    isSampleData: true,
    viewsCount: 104,
    sequence360: null,
    images: [
      { id: "i16", url: "/images/necklace-drop.jpg", alt: "Traditional diamond necklace drop", isPrimary: true, sortOrder: 0 },
      { id: "i17", url: "/images/craftsmanship-bench.jpg", alt: "Master jeweller hand-setting gold mounting", isPrimary: false, sortOrder: 1 },
    ],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
];

export const FALLBACK_BLOG_CATEGORIES = [
  { id: "bc-1", name: "Company Announcements", slug: "company-announcements" },
  { id: "bc-2", name: "Diamond Education", slug: "diamond-education" },
  { id: "bc-3", name: "Manufacturing Excellence", slug: "manufacturing-excellence" },
  { id: "bc-4", name: "Gold and Platinum Jewellery", slug: "gold-and-platinum-jewellery" },
  { id: "bc-5", name: "Events and Exhibitions", slug: "events-and-exhibitions" },
  { id: "bc-6", name: "Jewellery Trends", slug: "jewellery-trends" },
  { id: "bc-7", name: "Diamond Care", slug: "diamond-care" },
  { id: "bc-8", name: "Industry News", slug: "industry-news" },
];

export const FALLBACK_BLOG_POSTS: BlogPostDTO[] = [
  {
    id: "blog-karan-2021",
    title: "Karan Bothra — Best Emerging Entrepreneur, Diamonds Category (2021)",
    slug: "karan-bothra-best-emerging-entrepreneur-diamonds-2021",
    excerpt:
      "Recognized by Business Mint in April 2021, Director Karan Bothra continues the Bothra family's multi-decade diamond legacy with strict quality checks, modern design concepts, and 100+ trade show appearances.",
    coverImage: "/images/about-founders.jpg",
    category: FALLBACK_BLOG_CATEGORIES[0],
    authorName: "WhiteFire Editorial Desk",
    authorTitle: "Leadership Spotlight • Chennai",
    seoTitle: "Karan Bothra — Best Emerging Entrepreneur, Diamonds Category (2021) | WhiteFire Diamonds",
    metaDescription:
      "Profile of Karan Bothra, Director of Whitefire Diamonds India Private Limited, honored with the 2021 Best Emerging Entrepreneur Award (Diamonds Category) by Business Mint.",
    readingTimeMin: 4,
    status: "PUBLISHED",
    isFeatured: true,
    isSampleData: false,
    publishedAt: "2021-04-15T10:00:00.000Z",
    viewsCount: 412,
    tags: [
      { tag: { id: "t1", name: "Karan Bothra", slug: "karan-bothra" } },
      { tag: { id: "t2", name: "Leadership", slug: "leadership" } },
      { tag: { id: "t3", name: "Award 2021", slug: "award-2021" } },
    ],
    content: `## Best Emerging Entrepreneur — Diamonds Category (2021)

In April 2021, **Karan Bothra**, Director of **Whitefire Diamonds India Private Limited** in Chennai, was honoured with the **Best Emerging Entrepreneur Award (Diamonds Category)** by **Business Mint**.

Hailing from a respected family of diamond merchants backed by decades of industry heritage, Karan leads Whitefire Diamonds — originally founded by his father and uncle (**S. Goutham Bothra** and **S. Mahaveer Bothra**) — bringing modern strategy, international design sensibility, and customer-first transparency to the manufacturing and wholesaling of natural diamonds and diamond-studded jewellery worldwide.

## Uncompromising Quality for South India

South India is celebrated as one of the most quality-conscious diamond markets in the world. Under Karan Bothra and the Whitefire team:

- Every diamond leaving the Chennai workshop undergoes **multiple rounds of strict quality checks** before reaching retailers or end wearers.
- Whitefire has earned recognition among retail jewellers for achieving some of the **lowest rejection rates during selection**, backed by disciplined grading and precision setting standards.
- The company delivers complete collections across **22K Closed Setting**, **18K Open Setting**, **Platinum Jewellery**, **200+ ready-stock Nose Pins**, and **certified Solitaires**.

## Innovation, Travel & 100+ Trade Shows

A second-generation entrepreneur with a natural flair for diamonds, Karan has introduced fresh concepts in diamond jewellery design inspired by extensive travel across global jewellery fairs and expos.

Over the years, **Whitefire Diamonds has participated in more than 100 trade shows** across India and internationally — including prominent platforms such as **IIJS (India International Jewellery Show)** and international showcases like **Singapore** — building trusted partnerships across the entire diamond supply chain.

## Relationship-Driven Millennial Leadership

Known throughout the trade for strong networking and transparent business ethics, Karan believes trust between wholesaler, retailer, and family buyer is the true cornerstone of the diamond industry. His fresh outlook continues to modernize marketing, digital presentation, and manufacturing excellence for the next generation of Whitefire Diamonds India Pvt Ltd.`,
  },
  {
    id: "blog-closed-open",
    title: "Closed Setting vs Open Setting: Choosing the Right Diamond Craftsmanship",
    slug: "closed-setting-vs-open-setting-diamond-craftsmanship",
    excerpt:
      "Explore how traditional 22K South Indian closed-setting artistry compares with modern 18K open-setting precision in durability, brilliance, and retail appeal.",
    coverImage: "/images/craftsmanship-bench.jpg",
    category: FALLBACK_BLOG_CATEGORIES[2],
    authorName: "WhiteFire Editorial Desk",
    authorTitle: "Chennai Manufacturing Insights",
    seoTitle: "Closed Setting vs Open Setting Diamond Jewellery | WhiteFire Diamonds",
    metaDescription:
      "Understand the difference between 22K closed-setting heritage pieces and 18K open-setting contemporary diamond jewellery manufactured in Chennai.",
    readingTimeMin: 5,
    status: "PUBLISHED",
    isFeatured: false,
    isSampleData: false,
    publishedAt: "2026-01-12T10:00:00.000Z",
    viewsCount: 248,
    tags: [
      { tag: { id: "t4", name: "22K Gold", slug: "22k-gold" } },
      { tag: { id: "t5", name: "Closed Setting", slug: "closed-setting" } },
    ],
    content: `## Two Traditions, One Standard of Precision

Across South India's fine jewellery heritage, few techniques command more respect than **22K closed-setting diamond work**. At WhiteFire Diamonds India Pvt Ltd in T. Nagar, Chennai, our workshops honour both classical closed-setting heirlooms and contemporary **18K open-setting** silhouettes under strict quality discipline.

## Understanding 22K Closed Setting

In traditional closed setting—seen in **Addigai, Vanki, Mugappu, Harams, and seven-stone earrings**—each natural diamond is snugly seated inside a sculpted 22K gold seat with a smooth closed plate that radiates classic golden warmth.

- **Heirloom Strength:** Thick surrounding metal rims deliver dependable stone security for ceremonial wear.
- **South Indian Luminance:** Pairs harmoniously with traditional silk bridal attire and temple motifs.

## Understanding 18K Open Setting

Open-setting jewellery raises each diamond on slender prongs or articulated baskets inside **18K yellow, white, or rose gold** (or **platinum**), welcoming ambient light from every side for vivid modern fire.

- **Maximum Light Return:** Ideal for halo pendants, tennis bracelets, and modern solitaire rings.
- **Everyday Versatility:** Lightweight ergonomics designed for contemporary collectors worldwide.`,
  },
  {
    id: "blog-belgium-group",
    title: "From Mine to Market: Inside WhiteFire's Chennai & Belgium Diamond Network",
    slug: "mine-to-market-whitefire-chennai-belgium-network",
    excerpt:
      "Learn how the WhiteFire Group of Companies — including export arm Gee Beers Exports and international associations in Belgium — supports reliable global diamond sourcing.",
    coverImage: "/images/events/event-mine-to-market.jpg",
    category: FALLBACK_BLOG_CATEGORIES[4],
    authorName: "WhiteFire Editorial Desk",
    authorTitle: "Global Trade Briefing",
    seoTitle: "WhiteFire Group & Gee Beers Exports | Chennai to Belgium Diamond Network",
    metaDescription:
      "Inside WhiteFire Diamonds India Pvt Ltd, Gee Beers Exports, its diamond cutting facility, and close international business associations in Belgium.",
    readingTimeMin: 4,
    status: "PUBLISHED",
    isFeatured: false,
    isSampleData: false,
    publishedAt: "2026-02-04T10:00:00.000Z",
    viewsCount: 196,
    tags: [
      { tag: { id: "t6", name: "Gee Beers Exports", slug: "gee-beers-exports" } },
      { tag: { id: "t7", name: "Belgium", slug: "belgium" } },
    ],
    content: `## Three Decades of Diamond Heritage

Headquartered in **T. Nagar, Chennai**, the **WhiteFire Group of Companies** unites **WhiteFire Diamonds India Private Limited** with **Gee Beers Exports** — its dedicated export unit and diamond cutting facility.

## Global Associations & Sourcing Discipline

With close international business associations including links in **Belgium**, one of the world's foremost diamond trading hubs, the group ensures steady access to natural rough and polished stones across exacting colour and clarity standards.

## Complete Precious Metal Capabilities

From our Chennai workshops, the group manufactures diamond-studded jewellery across **Yellow Gold, White Gold, Rose Gold, and Platinum**, supplying leading jewellery showrooms across India and international markets.`,
  },
  {
    id: "blog-solitaire-guide",
    title: "A Buyer's Guide to Natural Solitaire Diamonds from 0.30 ct to 10 ct+",
    slug: "buyers-guide-natural-solitaire-diamonds",
    excerpt:
      "Master the 4Cs, laser inscription verification, and practical mounting advice before selecting your next certified solitaire stone.",
    coverImage: "/images/solitaire-platinum.jpg",
    category: FALLBACK_BLOG_CATEGORIES[1],
    authorName: "WhiteFire Editorial Desk",
    authorTitle: "Gemological Guide",
    seoTitle: "Solitaire Diamond Buying Guide (4Cs & Certification) | WhiteFire",
    metaDescription:
      "Learn how to evaluate cut, colour, clarity, carat weight, and certification when sourcing natural solitaire diamonds in India.",
    readingTimeMin: 6,
    status: "PUBLISHED",
    isFeatured: false,
    isSampleData: false,
    publishedAt: "2026-02-20T10:00:00.000Z",
    viewsCount: 175,
    tags: [
      { tag: { id: "t8", name: "Solitaires", slug: "solitaires" } },
      { tag: { id: "t9", name: "Platinum", slug: "platinum" } },
    ],
    content: `## Why Cut Leads the 4Cs

When comparing natural solitaire diamonds, **cut proportion** dictates how vividly light returns to the eye. Two stones of identical carat weight can look remarkably different depending on pavilion depth and table symmetry.

## Evaluating Colour, Clarity & Carat

- **Colour (D–Z):** Colourless stones look especially crisp in platinum and 18K white gold mountings.
- **Clarity (IF–VS2):** VVS1, VVS2, and VS1 stones offer eye-clean beauty across both daily wear and heirloom pieces.
- **Laser Inscription:** Always verify the independent gemological laboratory report number prior to mounting.`,
  },
];

export const FALLBACK_EVENTS: EventDTO[] = [
  {
    id: "ev-singapore",
    title: "WhiteFire International Showcase — Singapore (Booth G31)",
    slug: "whitefire-international-showcase-singapore-g31",
    eventType: "ATTENDED",
    location: "Singapore",
    eventDate: "International Trade Edition",
    summary:
      "Showcased WhiteFire natural diamond jewellery and WhiteFire Platinum collections to Southeast Asian retail and private buyers at Booth G31.",
    description:
      "At Singapore's premier international jewellery exhibition, WhiteFire Diamonds presented its signature diamond-studded gold and platinum ranges alongside solitaire offerings. Visitors experienced both traditional South Indian closed-setting masterpieces and sleek contemporary open-setting jewellery.",
    coverImage: "/images/events/event-singapore.jpg",
    galleryImages: JSON.stringify([
      { url: "/images/events/event-singapore.jpg", caption: "WhiteFire team at Booth G31, Singapore" },
      { url: "/images/solitaire-platinum.jpg", caption: "Platinum Solitaire Showcase", fixedPrice: 412000 },
      { url: "/images/pendant-spotlight.jpg", caption: "18K Halo Diamond Pendant", fixedPrice: 198000 },
    ]),
    fixedCost: null,
    costLabel: "Exhibition Showcase — Contact for Trade Quote",
    isFeatured: true,
    isPublished: true,
    sortOrder: 1,
  },
  {
    id: "ev-mine-to-market",
    title: "Mine to Market — Signature Exhibition Pavilion",
    slug: "mine-to-market-signature-exhibition-pavilion",
    eventType: "CONDUCTED",
    location: "Chennai & National Trade Fairs, India",
    eventDate: "Flagship Pavilion Series",
    summary:
      "WhiteFire's curated 'Welcome to the World of White Fire — Mine to Market' walkthrough highlighting ethical diamond cutting and workshop craftsmanship.",
    description:
      "Designed as an immersive buyer pavilion, the Mine to Market showcase guided retail jewellers from rough diamond selection through Gee Beers Exports cutting facilities to finished 22K closed-setting and 18K open-setting jewellery ready for showroom counters.",
    coverImage: "/images/events/event-mine-to-market.jpg",
    galleryImages: JSON.stringify([
      { url: "/images/events/event-mine-to-market.jpg", caption: "Mine to Market Pavilion Entrance" },
      { url: "/images/events/event-diamond-display.jpg", caption: "Diamond Display Lounge" },
      { url: "/images/hero-necklace.jpg", caption: "Featured Bridal Pear Drop Set", fixedPrice: 649000 },
    ]),
    fixedCost: 649000,
    costLabel: "Featured Showcase Set (Indicative)",
    isFeatured: true,
    isPublished: true,
    sortOrder: 2,
  },
  {
    id: "ev-pavilion",
    title: "IIJS & National Jewellery Trade Show Pavilion",
    slug: "iijs-national-jewellery-trade-show-pavilion",
    eventType: "ATTENDED",
    location: "Mumbai & Major Indian Trade Hubs",
    eventDate: "100+ Trade Shows Milestone",
    summary:
      "Representing WhiteFire Diamonds across more than 100 domestic and national jewellery trade shows including the IIJS exhibition series.",
    description:
      "WhiteFire has participated in over 100 trade shows across India over the years, welcoming showrooms, distributors, and bridal buyers to inspect ready-stock nose pins, closed-setting heirlooms, and certified solitaires firsthand.",
    coverImage: "/images/events/event-pavilion.jpg",
    galleryImages: JSON.stringify([
      { url: "/images/events/event-pavilion.jpg", caption: "WhiteFire Signature Exhibition Booth" },
      { url: "/images/events/event-trade-stall.jpg", caption: "Buyer Consultation Desk" },
      { url: "/images/tennis-bracelet.jpg", caption: "Radiant Tennis Bracelet Display", fixedPrice: 468000 },
    ]),
    fixedCost: null,
    costLabel: "B2B Trade Buyers Only",
    isFeatured: false,
    isPublished: true,
    sortOrder: 3,
  },
  {
    id: "ev-recognition",
    title: "International Partner Delegation & Recognition Meet",
    slug: "international-partner-delegation-recognition-meet",
    eventType: "CONDUCTED",
    location: "T. Nagar, Chennai Headquarters",
    eventDate: "Chennai Hosted Event",
    summary:
      "Hosting international diamond associates and trade delegates at WhiteFire's Chennai office for sourcing reviews and commemorative awards.",
    description:
      "Bringing together partners from global diamond trading centers including Belgium and Southeast Asia, WhiteFire hosts private review sessions in Chennai celebrating decades of trusted supply-chain collaboration.",
    coverImage: "/images/events/event-recognition.jpg",
    galleryImages: JSON.stringify([
      { url: "/images/events/event-recognition.jpg", caption: "Partner recognition ceremony in Chennai" },
      { url: "/images/about-founders.jpg", caption: "Founders & Leadership Team" },
    ]),
    fixedCost: null,
    costLabel: "By Invitation Only",
    isFeatured: false,
    isPublished: true,
    sortOrder: 4,
  },
];
