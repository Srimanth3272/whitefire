import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding WHITEFIRE 2.0 database...");

  // 1. Roles
  const superAdminRole = await prisma.role.upsert({
    where: { name: "SUPER_ADMIN" },
    update: {},
    create: {
      name: "SUPER_ADMIN",
      description: "Full system, pricing, team, blog, and settings control",
      permissions: JSON.stringify([
        "products:read", "products:write", "products:delete", "products:price",
        "blog:read", "blog:write", "blog:publish", "blog:delete",
        "enquiries:read", "enquiries:write", "enquiries:export",
        "settings:write", "users:manage", "logs:read",
      ]),
    },
  });

  await prisma.role.upsert({
    where: { name: "ADMIN" },
    update: {},
    create: {
      name: "ADMIN",
      description: "Catalogue, pricing, blog, and enquiry management",
      permissions: JSON.stringify([
        "products:read", "products:write", "products:price",
        "blog:read", "blog:write", "blog:publish",
        "enquiries:read", "enquiries:write", "enquiries:export",
        "logs:read",
      ]),
    },
  });

  const editorRole = await prisma.role.upsert({
    where: { name: "EDITOR" },
    update: {},
    create: {
      name: "EDITOR",
      description: "Editorial content and draft catalogue management",
      permissions: JSON.stringify([
        "products:read", "blog:read", "blog:write", "enquiries:read",
      ]),
    },
  });

  // 2. Admin Users (Change passwords immediately in production!)
  const adminPasswordHash = await bcrypt.hash("WhiteFire@2026!", 12);
  const editorPasswordHash = await bcrypt.hash("Editor@2026!", 12);

  const superAdmin = await prisma.adminUser.upsert({
    where: { email: "admin@whitefire.net" },
    update: {},
    create: {
      email: "admin@whitefire.net",
      name: "WhiteFire Administrator",
      title: "Managing Director Portal",
      passwordHash: adminPasswordHash,
      roleId: superAdminRole.id,
      isActive: true,
    },
  });

  await prisma.adminUser.upsert({
    where: { email: "editor@whitefire.net" },
    update: {},
    create: {
      email: "editor@whitefire.net",
      name: "Editorial Curator",
      title: "Content & Insights Editor",
      passwordHash: editorPasswordHash,
      roleId: editorRole.id,
      isActive: true,
    },
  });

  // 3. Product Categories (Verified from whitefire.net)
  const categoriesData = [
    {
      name: "22K Closed Setting Jewellery",
      slug: "22k-closed-setting",
      description:
        "Traditional South Indian 22K gold closed-setting artistry including Addigai, Vanki, Mugappu, Harams, and seven-stone earrings.",
      heroImage: "/images/hero-necklace.jpg",
      displayOrder: 1,
    },
    {
      name: "18K Open Setting Jewellery",
      slug: "18k-open-setting",
      description:
        "Contemporary 18K yellow, white, and rose gold open-setting creations engineered for maximum light return and daily sophistication.",
      heroImage: "/images/pendant-spotlight.jpg",
      displayOrder: 2,
    },
    {
      name: "Diamond Nose Pins",
      slug: "diamond-nose-pins",
      description:
        "Exclusive ready-stock nose pin manufacturing in screw-type and wire-type designs across 18K open and 22K closed settings (0.01 ct to 0.30 ct).",
      heroImage: "/images/earrings-pear.jpg",
      displayOrder: 3,
    },
    {
      name: "Platinum Jewellery",
      slug: "platinum-jewellery",
      description:
        "High-purity platinum ornaments crafted in both traditional closed and modern open settings with international purity documentation.",
      heroImage: "/images/solitaire-platinum.jpg",
      displayOrder: 4,
    },
    {
      name: "Solitaire Diamonds",
      slug: "solitaire-diamonds",
      description:
        "Ready stocks of natural solitaire diamonds ranging from 0.30 ct to 10 ct+ laser-inscribed and backed by major gemological laboratory reports.",
      heroImage: "/images/solitaire-gold.jpg",
      displayOrder: 5,
    },
    {
      name: "Custom Jewellery",
      slug: "custom-jewellery",
      description:
        "Bespoke bridal ensembles and B2B private-label manufacturing tailored to exact gold purity, diamond grading, and regional design specifications.",
      heroImage: "/images/bridal-rings.jpg",
      displayOrder: 6,
    },
  ];

  const categories: Record<string, string> = {};
  for (const cat of categoriesData) {
    const record = await prisma.productCategory.upsert({
      where: { slug: cat.slug },
      update: { description: cat.description, heroImage: cat.heroImage, displayOrder: cat.displayOrder },
      create: cat,
    });
    categories[cat.slug] = record.id;
  }

  // 4. Sample Products (Clearly marked isSampleData: true for easy replacement by admin)
  const sampleProducts = [
    {
      sku: "WF-22C-001",
      name: "Kanchipuram Pear Drop Diamond Necklace Set",
      slug: "kanchipuram-pear-drop-diamond-necklace-set",
      categorySlug: "22k-closed-setting",
      shortSummary: "Traditional 22K yellow gold closed-setting pear necklace with matching chandelier drops.",
      description:
        "Hand-assembled by master karigars in T. Nagar, Chennai, this sample signature necklace showcases classic pear-shaped natural diamond drops encircled by luminous halo clusters. Crafted to balance heirloom warmth with refined contemporary drape for bridal and B2B showroom displays.",
      goldType: "Yellow Gold",
      goldPurity: "22K",
      diamondCarat: 4.85,
      diamondColour: "E-F",
      diamondClarity: "VVS1-VVS2",
      jewelleryWeight: 42.6,
      settingType: "Closed Setting",
      price: 685000,
      discountPrice: 649000,
      stockStatus: "MADE_TO_ORDER",
      stockQty: 3,
      certification: "Editable Sample — Verify Lab Report",
      isFeatured: true,
      isNewArrival: true,
      images: [
        { url: "/images/hero-necklace.jpg", alt: "Pear drop diamond necklace set on black velvet", isPrimary: true },
        { url: "/images/necklace-drop.jpg", alt: "Close-up of pear diamond drop pendant", isPrimary: false },
        { url: "/images/earrings-pear.jpg", alt: "Matching pear chandelier diamond earrings", isPrimary: false },
      ],
      specs: {
        "Setting Style": "Traditional South Indian Closed Setting",
        "Finish": "High-Polish Antique Champagne",
        "Occasion": "Bridal / Heritage Showroom",
        "Included Pieces": "Necklace + Matching Ear Drops",
        "Sample Note": "Replace specifications & pricing via Admin Panel",
      },
    },
    {
      sku: "WF-18O-104",
      name: "Aurelia Halo Diamond Pendant",
      slug: "aurelia-halo-diamond-pendant",
      categorySlug: "18k-open-setting",
      shortSummary: "18K champagne gold open-setting halo pendant suspended on a fine link chain.",
      description:
        "Engineered to allow light to enter from every angle, this sample open-setting halo pendant frames a brilliant-cut natural center stone inside a sculptural floral diamond ring. Ideal for everyday luxury collections and curated retail counters.",
      goldType: "Rose Gold",
      goldPurity: "18K",
      diamondCarat: 1.42,
      diamondColour: "E-F",
      diamondClarity: "VVS2",
      jewelleryWeight: 5.8,
      settingType: "Open Setting",
      price: 198000,
      discountPrice: null,
      stockStatus: "IN_STOCK",
      stockQty: 8,
      certification: "Editable Sample — Verify Lab Report",
      isFeatured: true,
      isNewArrival: true,
      images: [
        { url: "/images/pendant-spotlight.jpg", alt: "18K halo diamond pendant on dark warm backdrop", isPrimary: true },
        { url: "/images/necklace-drop.jpg", alt: "Halo detail view", isPrimary: false },
      ],
      specs: {
        "Chain Length": "18 inches (Customizable)",
        "Center Cut": "Round Brilliant",
        "Bail Type": "Diamond-Studded Hinged Bail",
        "Clasp": "Lobster Lock",
        "Sample Note": "Representative showcase SKU — update live pricing in Admin",
      },
    },
    {
      sku: "WF-18O-208",
      name: "Radiant Line Diamond Tennis Bracelet",
      slug: "radiant-line-diamond-tennis-bracelet",
      categorySlug: "18k-open-setting",
      shortSummary: "Continuous row of matched round brilliant diamonds in articulated 18K yellow gold baskets.",
      description:
        "A timeless silhouette refined with precision-linked four-prong baskets for fluid movement along the wrist. This sample showcase bracelet pairs matched natural diamonds with a double-safety concealed box clasp suited for both wholesale orders and bespoke sizing.",
      goldType: "Yellow Gold",
      goldPurity: "18K",
      diamondCarat: 5.2,
      diamondColour: "F-G",
      diamondClarity: "VS1",
      jewelleryWeight: 14.4,
      settingType: "Open Setting",
      price: 495000,
      discountPrice: 468000,
      stockStatus: "IN_STOCK",
      stockQty: 5,
      certification: "Editable Sample — Verify Lab Report",
      isFeatured: true,
      isNewArrival: true,
      images: [
        { url: "/images/tennis-bracelet.jpg", alt: "18K yellow gold diamond tennis bracelet", isPrimary: true },
        { url: "/images/bridal-rings.jpg", alt: "Paired bridal sparkle styling", isPrimary: false },
      ],
      specs: {
        "Bracelet Length": "7.0 inches (Custom lengths on order)",
        "Basket Profile": "Low Articulated Open Gallery",
        "Clasp Security": "Box Clasp + Dual Figure-Eight Safeties",
        "Sample Note": "Editable pricing & carat breakdown in Admin",
      },
    },
    {
      sku: "WF-PT-301",
      name: "Celeste Halo Platinum Solitaire Ring",
      slug: "celeste-halo-platinum-solitaire-ring",
      categorySlug: "platinum-jewellery",
      shortSummary: "High-purity platinum halo solitaire ring featuring a radiant center stone and pavé shoulders.",
      description:
        "Crafted in pure, naturally white platinum to preserve icy brilliance across generations. The sample Celeste ring highlights a cathedral halo mounting with micro-pavé diamond shoulders designed to showcase certified solitaire stones from 0.50 ct upward.",
      goldType: "Platinum",
      goldPurity: "PT950",
      diamondCarat: 2.05,
      diamondColour: "D-E",
      diamondClarity: "VVS1",
      jewelleryWeight: 6.9,
      settingType: "Halo",
      price: 412000,
      discountPrice: null,
      stockStatus: "IN_STOCK",
      stockQty: 4,
      certification: "Editable Sample — Verify Lab Report",
      isFeatured: true,
      isNewArrival: true,
      images: [
        { url: "/images/solitaire-platinum.jpg", alt: "Platinum halo solitaire diamond ring floating above mirror surface", isPrimary: true },
        { url: "/images/bridal-rings.jpg", alt: "Alternate bridal ring profile", isPrimary: false },
      ],
      specs: {
        "Metal": "Platinum (PT950)",
        "Center Stone": "Round Brilliant (Accepts 0.30–3.00 ct)",
        "Band Width": "2.1 mm Pavé Shank",
        "Prong Count": "4 Claw Prongs",
        "Sample Note": "Replace with exact GIA/lot numbers via Admin",
      },
    },
    {
      sku: "WF-CUS-402",
      name: "Forever Vow Bridal Ring Duo",
      slug: "forever-vow-bridal-ring-duo",
      categorySlug: "custom-jewellery",
      shortSummary: "Matched 18K yellow gold solitaire engagement ring and sculpted eternity band.",
      description:
        "Designed as a harmonious bridal suite, this sample ring duo pairs a raised four-prong solitaire mounting with a flush-fitting channel-pavé eternity band. Available for custom sizing, metal-tone selection, and private-label showroom orders.",
      goldType: "Yellow Gold",
      goldPurity: "18K",
      diamondCarat: 1.88,
      diamondColour: "E-F",
      diamondClarity: "VVS2",
      jewelleryWeight: 7.4,
      settingType: "Prong",
      price: 274000,
      discountPrice: 259000,
      stockStatus: "MADE_TO_ORDER",
      stockQty: 6,
      certification: "Editable Sample — Verify Lab Report",
      isFeatured: true,
      isNewArrival: false,
      images: [
        { url: "/images/bridal-rings.jpg", alt: "Interlocking bridal solitaire and eternity band", isPrimary: true },
        { url: "/images/solitaire-gold.jpg", alt: "Detail of center solitaire prong setting", isPrimary: false },
      ],
      specs: {
        "Set Includes": "Solitaire Ring + Eternity Band",
        "Lead Time": "Made to order (Editable)",
        "Metal Options": "18K Yellow / White / Rose Gold / PT950",
        "Sample Note": "Update pricing & lead times inside Admin",
      },
    },
    {
      sku: "WF-NP-505",
      name: "Mayura Pear Drop Nose Pin & Stud Pair",
      slug: "mayura-pear-drop-nose-pin-stud-pair",
      categorySlug: "diamond-nose-pins",
      shortSummary: "Precision-crafted South Indian diamond nose pin style in secure screw-type mounting.",
      description:
        "Representing WhiteFire's dedicated Nosepin Exclusive programme of over 200+ ready-stock designs ranging from 0.01 ct to 0.30 ct, available across both screw-type and wire-type backings in 22K closed setting and 18K open setting.",
      goldType: "Yellow Gold",
      goldPurity: "22K",
      diamondCarat: 0.24,
      diamondColour: "E-F",
      diamondClarity: "VVS1",
      jewelleryWeight: 1.1,
      settingType: "Closed Setting",
      price: 28500,
      discountPrice: null,
      stockStatus: "IN_STOCK",
      stockQty: 45,
      certification: "Editable Sample — Verify Lab Report",
      isFeatured: false,
      isNewArrival: true,
      images: [
        { url: "/images/earrings-pear.jpg", alt: "Traditional diamond drop motif inspired by nose pin craftsmanship", isPrimary: true },
        { url: "/images/pendant-spotlight.jpg", alt: "Warm gold halo setting detail", isPrimary: false },
      ],
      specs: {
        "Backing Options": "Screw-Type / Wire-Type",
        "Carat Range": "0.01 ct to 0.30 ct (200+ Catalogue Designs)",
        "Setting Options": "22K Closed / 18K Open",
        "Wholesale MOQ": "Available on B2B enquiry",
      },
    },
    {
      sku: "WF-SOL-601",
      name: "Round Brilliant Solitaire — Sample Lot 1.50 ct",
      slug: "round-brilliant-solitaire-sample-lot",
      categorySlug: "solitaire-diamonds",
      shortSummary: "Sample natural solitaire listing showcasing WhiteFire's 0.30 ct to 10 ct+ ready-stock range.",
      description:
        "WhiteFire Diamonds maintains ready-stock natural solitaires ranging from 0.30 carats to 10 carats and above, laser-inscribed and supported by gemological certification reports. Request live stock sheets or wholesale parcel pricing directly from our Chennai desk.",
      goldType: "White Gold",
      goldPurity: "18K",
      diamondCarat: 1.5,
      diamondColour: "D-F",
      diamondClarity: "VVS1",
      jewelleryWeight: 0.3,
      settingType: "Open Setting",
      price: 620000,
      discountPrice: null,
      stockStatus: "LIMITED_STOCK",
      stockQty: 2,
      certification: "Editable Sample — GIA Laser-Inscribed Lot",
      isFeatured: false,
      isNewArrival: false,
      images: [
        { url: "/images/solitaire-gold.jpg", alt: "Solitaire diamond brilliance close-up", isPrimary: true },
        { url: "/images/solitaire-platinum.jpg", alt: "Mounted solitaire preview in platinum", isPrimary: false },
      ],
      specs: {
        "Stock Range": "0.30 ct to 10.00 ct+",
        "Shape": "Round Brilliant",
        "Inscription": "Laser-marked girdle (verify lot sheet)",
        "Pricing": "Live market rates — confirm via quotation",
      },
    },
    {
      sku: "WF-22C-014",
      name: "Heritage Addigai Diamond Collar (Sample)",
      slug: "heritage-addigai-diamond-collar-sample",
      categorySlug: "22k-closed-setting",
      shortSummary: "South Indian 22K gold closed-setting bridal collar engineered for heirloom comfort.",
      description:
        "A representative sample from WhiteFire's traditional closed-setting heritage line encompassing Addigai, Vanki, Mugappu, Harams, and seven-stone earrings. Each piece is hand-finished for smooth back-plates, secure foil setting, and balanced bridal weight.",
      goldType: "Yellow Gold",
      goldPurity: "22K",
      diamondCarat: 6.4,
      diamondColour: "E-F",
      diamondClarity: "VVS2",
      jewelleryWeight: 58.2,
      settingType: "Closed Setting",
      price: 925000,
      discountPrice: 889000,
      stockStatus: "MADE_TO_ORDER",
      stockQty: 2,
      certification: "Editable Sample — Verify Lab Report",
      isFeatured: false,
      isNewArrival: false,
      images: [
        { url: "/images/necklace-drop.jpg", alt: "Close-up of traditional diamond necklace craftsmanship", isPrimary: true },
        { url: "/images/craftsmanship-bench.jpg", alt: "Master jeweller hand-setting gold mounting", isPrimary: false },
      ],
      specs: {
        "Motif": "Classic South Indian Bridal Drop",
        "Back Finish": "Hand-burnished comfort foil plate",
        "B2B Customization": "Custom weight targets & stone grades",
      },
    },
  ];

  const createdProducts: Record<string, { id: string; price: number }> = {};
  for (const p of sampleProducts) {
    const existing = await prisma.product.findUnique({ where: { sku: p.sku } });
    if (existing) {
      createdProducts[p.sku] = { id: existing.id, price: existing.price };
      continue;
    }

    const created = await prisma.product.create({
      data: {
        sku: p.sku,
        name: p.name,
        slug: p.slug,
        categoryId: categories[p.categorySlug],
        shortSummary: p.shortSummary,
        description: p.description,
        goldType: p.goldType,
        goldPurity: p.goldPurity,
        diamondCarat: p.diamondCarat,
        diamondColour: p.diamondColour,
        diamondClarity: p.diamondClarity,
        jewelleryWeight: p.jewelleryWeight,
        settingType: p.settingType,
        specifications: JSON.stringify(p.specs),
        price: p.price,
        discountPrice: p.discountPrice,
        priceVisible: true,
        stockStatus: p.stockStatus,
        stockQty: p.stockQty,
        certification: p.certification,
        isFeatured: p.isFeatured,
        isNewArrival: p.isNewArrival,
        isPublished: true,
        isSampleData: true,
        viewsCount: Math.floor(Math.random() * 140) + 45,
        images: {
          create: p.images.map((img, i) => ({
            url: img.url,
            alt: img.alt,
            isPrimary: img.isPrimary,
            sortOrder: i,
          })),
        },
        priceHistory: {
          create: {
            previousPrice: p.price + 15000,
            newPrice: p.price,
            previousDiscount: p.discountPrice ? p.discountPrice + 10000 : null,
            newDiscount: p.discountPrice,
            reason: "Initial catalogue pricing calibration (sample seed)",
            changedById: superAdmin.id,
            changedByName: superAdmin.name,
          },
        },
      },
    });
    createdProducts[p.sku] = { id: created.id, price: created.price };
  }

  // 5. Blog Categories
  const blogCatNames = [
    "Diamond Education",
    "Jewellery Trends",
    "Manufacturing Excellence",
    "Gold and Platinum Jewellery",
    "Diamond Care",
    "Industry News",
    "Company Announcements",
    "Events and Exhibitions",
  ];
  const blogCats: Record<string, string> = {};
  for (const name of blogCatNames) {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const c = await prisma.blogCategory.upsert({
      where: { slug },
      update: {},
      create: { name, slug, description: `Insights and editorial coverage on ${name}.` },
    });
    blogCats[slug] = c.id;
  }

  // 6. Tags & Sample Blog Posts
  const tagNames = ["22K Gold", "Closed Setting", "Solitaires", "Platinum", "B2B Sourcing", "Craftsmanship", "Care Guide"];
  const tags: Record<string, string> = {};
  for (const name of tagNames) {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const t = await prisma.blogTag.upsert({ where: { slug }, update: {}, create: { name, slug } });
    tags[slug] = t.id;
  }

  const samplePosts = [
    {
      title: "Karan Bothra — Best Emerging Entrepreneur, Diamonds Category (2021)",
      slug: "karan-bothra-best-emerging-entrepreneur-diamonds-2021",
      categorySlug: "company-announcements",
      excerpt: "Recognized by Business Mint in April 2021, Director Karan Bothra continues the Bothra family's multi-decade diamond legacy with strict quality checks, modern design concepts, and 100+ trade show appearances.",
      coverImage: "/images/about-founders.jpg",
      authorName: "WhiteFire Editorial Desk",
      authorTitle: "Leadership Spotlight • Chennai",
      seoTitle: "Karan Bothra — Best Emerging Entrepreneur, Diamonds Category (2021) | WhiteFire Diamonds",
      metaDescription: "Profile of Karan Bothra, Director of Whitefire Diamonds India Private Limited, honored with the 2021 Best Emerging Entrepreneur Award (Diamonds Category) by Business Mint.",
      readingTimeMin: 4,
      isFeatured: true,
      tags: ["b2b-sourcing", "craftsmanship"],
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
      title: "From Mine to Market: Inside WhiteFire's Chennai & Belgium Diamond Network",
      slug: "mine-to-market-whitefire-chennai-belgium-network",
      categorySlug: "events-and-exhibitions",
      excerpt: "Learn how the WhiteFire Group of Companies — including export arm Gee Beers Exports and international associations in Belgium — supports reliable global diamond sourcing.",
      coverImage: "/images/events/event-mine-to-market.jpg",
      authorName: "WhiteFire Editorial Desk",
      authorTitle: "Global Trade Briefing",
      seoTitle: "WhiteFire Group & Gee Beers Exports | Chennai to Belgium Diamond Network",
      metaDescription: "Inside WhiteFire Diamonds India Pvt Ltd, Gee Beers Exports, its diamond cutting facility, and close international business associations in Belgium.",
      readingTimeMin: 4,
      isFeatured: false,
      tags: ["b2b-sourcing", "craftsmanship"],
      content: `## Three Decades of Diamond Heritage

Headquartered in **T. Nagar, Chennai**, the **WhiteFire Group of Companies** unites **WhiteFire Diamonds India Private Limited** with **Gee Beers Exports** — its dedicated export unit and diamond cutting facility.

## Global Associations & Sourcing Discipline

With close international business associations including links in **Belgium**, one of the world's foremost diamond trading hubs, the group ensures steady access to natural rough and polished stones across exacting colour and clarity standards.

## Complete Precious Metal Capabilities

From our Chennai workshops, the group manufactures diamond-studded jewellery across **Yellow Gold, White Gold, Rose Gold, and Platinum**, supplying leading jewellery showrooms across India and international markets.`,
    },
    {
      title: "Closed Setting vs Open Setting: Choosing the Right Diamond Craftsmanship",
      slug: "closed-setting-vs-open-setting-diamond-craftsmanship",
      categorySlug: "manufacturing-excellence",
      excerpt: "Explore how traditional 22K South Indian closed-setting artistry compares with modern 18K open-setting precision in durability, brilliance, and retail appeal.",
      coverImage: "/images/craftsmanship-bench.jpg",
      authorName: "WhiteFire Editorial Desk",
      authorTitle: "Chennai Manufacturing Insights",
      seoTitle: "Closed Setting vs Open Setting Diamond Jewellery | WhiteFire Diamonds",
      metaDescription: "Understand the difference between 22K closed-setting heritage pieces and 18K open-setting contemporary diamond jewellery manufactured in Chennai.",
      readingTimeMin: 5,
      isFeatured: true,
      tags: ["22k-gold", "closed-setting", "craftsmanship"],
      content: `## Two Traditions, One Standard of Precision

Across South India's fine jewellery heritage, few techniques command more respect than **22K closed-setting diamond work**. At WhiteFire Diamonds India Pvt Ltd in T. Nagar, Chennai, our workshops honour both classical closed-setting heirlooms and contemporary **18K open-setting** silhouettes under strict quality discipline.

## Understanding 22K Closed Setting

In traditional closed setting—frequently seen in **Addigai, Vanki, Mugappu, Harams, and seven-stone earrings**—each natural diamond is nestled snugly within a sculpted 22K gold seat, often backed by a delicate closed plate that creates a rich, unmistakable golden glow.

- **Heirloom Strength:** Thick surrounding metal rims offer exceptional stone security for ceremonial wear.
- **Warm South Indian Luminance:** Pairs harmoniously with traditional silk bridal attire and temple motifs.
- **Enduring Craft:** Hand-burnished seat contours require experienced bench artisans.

## Understanding 18K Open Setting

Open-setting jewellery raises the diamond on slender prongs or articulated baskets inside **18K yellow, white, or rose gold** (or **platinum**), allowing ambient light to enter freely from the sides and pavilion.

- **Maximum Light Return:** Ideal for halo pendants, tennis bracelets, and modern solitaire rings.
- **Lightweight Versatility:** Suited for everyday luxury and international retail collections.
- **Easy Inspection & Care:** Open galleries simplify routine ultrasonic or gentle brush cleaning.

## Partnering for Retail & Custom Collections

Whether your showroom serves traditional South Indian bridal families or contemporary urban collectors, combining both setting disciplines ensures balanced inventory depth. Contact our Chennai desk for custom private-label manufacturing guidance.`,
    },
    {
      title: "A Buyer's Guide to Natural Solitaire Diamonds from 0.30 ct to 10 ct+",
      slug: "buyers-guide-natural-solitaire-diamonds",
      categorySlug: "diamond-education",
      excerpt: "Master the 4Cs, laser inscription verification, and practical mounting advice before selecting your next certified solitaire stone.",
      coverImage: "/images/solitaire-platinum.jpg",
      authorName: "WhiteFire Editorial Desk",
      authorTitle: "Gemological Guide",
      seoTitle: "Solitaire Diamond Buying Guide (4Cs & Certification) | WhiteFire",
      metaDescription: "Learn how to evaluate cut, colour, clarity, carat weight, and certification when sourcing natural solitaire diamonds in India.",
      readingTimeMin: 6,
      isFeatured: false,
      tags: ["solitaires", "platinum", "b2b-sourcing"],
      content: `## Why Cut Leads the 4Cs

When comparing natural solitaire diamonds, **cut proportion** dictates how vividly light reflects back to the eye. Two stones of identical carat weight can look remarkably different if one loses light through an overly deep or shallow pavilion.

## Evaluating Colour, Clarity, and Carat

- **Colour (D–Z):** For platinum and white gold mountings, colourless grades preserve crisp ice-white brilliance. Yellow and rose gold lend warm harmony that complements near-colourless grades gracefully.
- **Clarity:** Loupe-clean grades such as VVS1, VVS2, and VS1 offer pristine beauty to the unaided eye while letting buyers allocate budget smartly toward cut quality and presence.
- **Carat Weight:** Always consider spread (millimetre diameter) alongside gram/carat weight.

## Certification & Laser Inscription

Verify the independent laboratory report number and match any girdle laser inscription prior to setting. WhiteFire's solitaire desk supports both individual buyers and wholesale showroom partners seeking ready-stock stones.`,
    },
    {
      title: "Platinum vs 18K White Gold: Comparing Purity, Feel & Everyday Care",
      slug: "platinum-vs-18k-white-gold-comparison",
      categorySlug: "gold-and-platinum-jewellery",
      excerpt: "A clear comparison of naturally white platinum and rhodium-finished 18K white gold for solitaire rings, bridal bands, and high-frequency wear.",
      coverImage: "/images/bridal-rings.jpg",
      authorName: "WhiteFire Editorial Desk",
      authorTitle: "Precious Metals Briefing",
      seoTitle: "Platinum vs 18K White Gold Jewellery | WhiteFire Diamonds",
      metaDescription: "Compare density, maintenance, prong durability, and aesthetic patina between platinum and 18K white gold diamond jewellery.",
      readingTimeMin: 4,
      isFeatured: false,
      tags: ["platinum", "care-guide"],
      content: `## Understanding Metal Colour & Longevity

Both **platinum (PT950)** and **18K white gold** frame diamonds with cool sophistication—yet their metallurgy behaves distinctly over decades of wear.

## Naturally White vs Rhodium-Finished

- **Platinum:** Naturally silvery-white with high density and hypoallergenic purity. Minor scratches displace metal rather than shaving it away, developing a soft heirloom patina that polishes cleanly.
- **18K White Gold:** Alloyed from 75% pure gold blended with bright metals and finished with rhodium plating. Lighter on the hand and versatile for elaborate pavé earrings and lightweight necklaces.

## Caring for Both Metals

Store diamond pieces separately inside soft cloth-lined compartments so neighbouring diamonds never graze polished shanks or delicate prongs. Schedule periodic prong inspections for daily-wear solitaire rings.`,
    },
  ];

  for (const post of samplePosts) {
    const existing = await prisma.blogPost.findUnique({ where: { slug: post.slug } });
    if (existing) continue;

    await prisma.blogPost.create({
      data: {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        coverImage: post.coverImage,
        categoryId: blogCats[post.categorySlug],
        authorId: superAdmin.id,
        authorName: post.authorName,
        authorTitle: post.authorTitle,
        seoTitle: post.seoTitle,
        metaDescription: post.metaDescription,
        readingTimeMin: post.readingTimeMin,
        status: "PUBLISHED",
        isFeatured: post.isFeatured,
        isSampleData: true,
        publishedAt: new Date(Date.now() - Math.floor(Math.random() * 12) * 86400000),
        viewsCount: Math.floor(Math.random() * 210) + 60,
        tags: {
          create: post.tags.map((slug) => ({ tagId: tags[slug] })),
        },
      },
    });
  }

  // 7. Sample Enquiries (Clearly demo records)
  const enquiryCount = await prisma.enquiry.count();
  if (enquiryCount === 0) {
    await prisma.enquiry.createMany({
      data: [
        {
          referenceNo: "WF-ENQ-2026-101",
          name: "Priya Narayanan (Sample)",
          companyName: "Meenakshi Fine Jewellers",
          email: "buyer.sample@example.com",
          phone: "+91 98400 00001",
          country: "India",
          enquiryType: "B2B Wholesale",
          productCategory: "22K Closed Setting Jewellery",
          productId: createdProducts["WF-22C-001"]?.id,
          message: "Sample B2B enquiry requesting wholesale manufacturing lead times and customization options for 22K closed-setting bridal necklaces.",
          status: "IN_PROGRESS",
          internalNotes: "Demo record — assign to wholesale sales desk.",
          assignedToId: superAdmin.id,
        },
        {
          referenceNo: "WF-ENQ-2026-102",
          name: "Arjun Krishnan (Sample)",
          companyName: "Private Client",
          email: "client.sample@example.com",
          phone: "+91 98400 00002",
          country: "India",
          enquiryType: "Quote Request",
          productCategory: "Platinum Jewellery",
          productId: createdProducts["WF-PT-301"]?.id,
          message: "Sample request for a customized platinum halo solitaire quotation in 1.50 ct range.",
          status: "NEW",
          assignedToId: superAdmin.id,
        },
      ],
    });
  }

  // 8. Sample Newsletter Subscribers
  await prisma.newsletterSubscriber.upsert({
    where: { email: "trade.sample@example.com" },
    update: {},
    create: { email: "trade.sample@example.com", name: "Sample Trade Subscriber", source: "homepage" },
  });

  // 9. Website Settings (Verified WhiteFire identity + Editable pricing visibility)
  const settings = [
    { key: "company_name", value: "WHITEFIRE DIAMONDS INDIA PVT LTD", group: "company", description: "Official legal entity name" },
    { key: "brand_short", value: "WHITEFIRE", group: "company", description: "Header brand mark word" },
    { key: "brand_sub", value: "DIAMONDS", group: "company", description: "Header brand subtitle" },
    { key: "registered_address", value: "Unit No. 4, 9th Floor, Prashanth Real Gold Tower, No. 39, North Usman Road, T. Nagar, Chennai - 600017, Tamil Nadu, India", group: "contact", description: "Registered / Accounts Office" },
    { key: "admin_address", value: "No. 13A, Nathamuni Street, T. Nagar, Chennai - 600017, Tamil Nadu, India", group: "contact", description: "Admin Office" },
    { key: "primary_phone", value: "+91 99625 72821", group: "contact", description: "Direct / Mobile contact" },
    { key: "admin_phone", value: "+91 44 4212 2827", group: "contact", description: "Admin office phone" },
    { key: "accounts_phone", value: "+91 44 4261 2827", group: "contact", description: "Accounts office phone" },
    { key: "primary_email", value: "info@whitefire.net", group: "contact", description: "Official company email" },
    { key: "secondary_email", value: "whitefirediamond@gmail.com", group: "contact", description: "Secondary enquiries email" },
    { key: "whatsapp_number", value: "919962572821", group: "contact", description: "Digits only for WhatsApp deep links" },
    { key: "google_maps_embed", value: "https://www.google.com/maps?q=Prashanth+Real+Gold+Tower+North+Usman+Road+T.+Nagar+Chennai+600017&output=embed", group: "contact", description: "Google Maps embed URL" },
    { key: "show_public_prices", value: "true", group: "pricing", description: "Global toggle: display prices publicly or require quotation request" },
    { key: "price_currency", value: "INR", group: "pricing", description: "Primary catalogue currency code" },
    { key: "hero_eyebrow", value: "CRAFTED TO PERFECTION", group: "hero", description: "Homepage hero eyebrow label" },
    { key: "hero_headline", value: "Crafting Brilliance. Defining Excellence.", group: "hero", description: "Homepage hero main headline" },
    { key: "hero_subheading", value: "Chennai-based manufacturer, wholesaler, and exporter of 22K closed-setting, 18K open-setting, platinum, nose pins, and certified solitaire diamond jewellery.", group: "hero", description: "Homepage hero subtitle" },
    { key: "leadership_summary", value: "Founded by family members with deep-rooted experience in the diamond trade — including S. Goutham Bothra, S. Mahaveer Bothra, and Karan Bothra — alongside export unit Gee Beers Exports.", group: "company", description: "Verified leadership summary from whitefire.net" },
    { key: "hero_stats_json", value: JSON.stringify([
      { value: "2013", label: "Incorporated in Chennai" },
      { value: "22K & 18K", label: "Closed & Open Setting" },
      { value: "200+", label: "Nose Pin Designs" },
      { value: "B2B", label: "Global Trade & Custom" },
    ]), group: "hero", description: "Editable hero metrics bar" },
  ];

  for (const s of settings) {
    await prisma.websiteSetting.upsert({
      where: { key: s.key },
      update: {},
      create: s,
    });
  }

  // 10. Seed Events & Exhibitions (From verified WhiteFire archive collage)
  const seedEvents = [
    {
      title: "WhiteFire International Showcase — Singapore (Booth G31)",
      slug: "whitefire-international-showcase-singapore-g31",
      eventType: "ATTENDED",
      location: "Singapore",
      eventDate: "International Trade Edition",
      summary: "Showcased WhiteFire natural diamond jewellery and WhiteFire Platinum collections to Southeast Asian retail and private buyers at Booth G31.",
      description: "At Singapore's premier international jewellery exhibition, WhiteFire Diamonds presented its signature diamond-studded gold and platinum ranges alongside solitaire offerings. Visitors experienced both traditional South Indian closed-setting masterpieces and sleek contemporary open-setting jewellery.",
      coverImage: "/images/events/event-singapore.jpg",
      galleryImages: JSON.stringify([
        { url: "/images/events/event-singapore.jpg", caption: "WhiteFire team at Booth G31, Singapore" },
        { url: "/images/solitaire-platinum.jpg", caption: "Platinum Solitaire Showcase", fixedPrice: 412000 },
        { url: "/images/pendant-spotlight.jpg", caption: "18K Halo Diamond Pendant", fixedPrice: 198000 },
      ]),
      fixedCost: null,
      costLabel: "Exhibition Showcase — Contact for Trade Quote",
      isFeatured: true,
      sortOrder: 1,
    },
    {
      title: "Mine to Market — Signature Exhibition Pavilion",
      slug: "mine-to-market-signature-exhibition-pavilion",
      eventType: "CONDUCTED",
      location: "Chennai & National Trade Fairs, India",
      eventDate: "Flagship Pavilion Series",
      summary: "WhiteFire's curated 'Welcome to the World of White Fire — Mine to Market' walkthrough highlighting diamond cutting and workshop craftsmanship.",
      description: "Designed as an immersive buyer pavilion, the Mine to Market showcase guided retail jewellers from rough diamond selection through Gee Beers Exports cutting facilities to finished 22K closed-setting and 18K open-setting jewellery ready for showroom counters.",
      coverImage: "/images/events/event-mine-to-market.jpg",
      galleryImages: JSON.stringify([
        { url: "/images/events/event-mine-to-market.jpg", caption: "Mine to Market Pavilion Entrance" },
        { url: "/images/events/event-diamond-display.jpg", caption: "Diamond Display Lounge" },
        { url: "/images/hero-necklace.jpg", caption: "Featured Bridal Pear Drop Set", fixedPrice: 649000 },
      ]),
      fixedCost: 649000,
      costLabel: "Featured Showcase Set (Indicative)",
      isFeatured: true,
      sortOrder: 2,
    },
    {
      title: "IIJS & National Jewellery Trade Show Pavilion",
      slug: "iijs-national-jewellery-trade-show-pavilion",
      eventType: "ATTENDED",
      location: "Mumbai & Major Indian Trade Hubs",
      eventDate: "100+ Trade Shows Milestone",
      summary: "Representing WhiteFire Diamonds across more than 100 domestic and national jewellery trade shows including the IIJS exhibition series.",
      description: "WhiteFire has participated in over 100 trade shows across India over the years, welcoming showrooms, distributors, and bridal buyers to inspect ready-stock nose pins, closed-setting heirlooms, and certified solitaires firsthand.",
      coverImage: "/images/events/event-pavilion.jpg",
      galleryImages: JSON.stringify([
        { url: "/images/events/event-pavilion.jpg", caption: "WhiteFire Signature Exhibition Booth" },
        { url: "/images/events/event-trade-stall.jpg", caption: "Buyer Consultation Desk" },
        { url: "/images/tennis-bracelet.jpg", caption: "Radiant Tennis Bracelet Display", fixedPrice: 468000 },
      ]),
      fixedCost: null,
      costLabel: "B2B Trade Buyers Only",
      isFeatured: false,
      sortOrder: 3,
    },
    {
      title: "International Partner Delegation & Recognition Meet",
      slug: "international-partner-delegation-recognition-meet",
      eventType: "CONDUCTED",
      location: "T. Nagar, Chennai Headquarters",
      eventDate: "Chennai Hosted Event",
      summary: "Hosting international diamond associates and trade delegates at WhiteFire's Chennai office for sourcing reviews and commemorative awards.",
      description: "Bringing together partners from global diamond trading centers including Belgium and Southeast Asia, WhiteFire hosts private review sessions in Chennai celebrating decades of trusted supply-chain collaboration.",
      coverImage: "/images/events/event-recognition.jpg",
      galleryImages: JSON.stringify([
        { url: "/images/events/event-recognition.jpg", caption: "Partner recognition ceremony in Chennai" },
        { url: "/images/about-founders.jpg", caption: "Founders & Leadership Team" },
      ]),
      fixedCost: null,
      costLabel: "By Invitation Only",
      isFeatured: false,
      sortOrder: 4,
    },
  ];

  for (const ev of seedEvents) {
    await prisma.event.upsert({
      where: { slug: ev.slug },
      update: {},
      create: { ...ev, isPublished: true },
    });
  }

  // 11. Activity Log seed
  const logCount = await prisma.adminActivityLog.count();
  if (logCount === 0) {
    await prisma.adminActivityLog.create({
      data: {
        adminId: superAdmin.id,
        adminName: superAdmin.name,
        action: "SYSTEM_SEED",
        entityType: "Settings",
        summary: "Initialized WHITEFIRE 2.0 platform with verified company info and clearly marked sample catalogue data.",
      },
    });
  }

  console.log("Seeding complete!");
  console.log("Default Admin login: admin@whitefire.net / WhiteFire@2026!");
  console.log("Default Editor login: editor@whitefire.net / Editor@2026!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
