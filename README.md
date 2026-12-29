# WHITEFIRE 2.0 — Premium Diamond Jewellery Platform

Modern, full-stack luxury corporate website & management platform built for **WHITEFIRE DIAMONDS INDIA PVT LTD** (T. Nagar, Chennai, Tamil Nadu, India).

## Highlights

- **Luxury Obsidian & Champagne-Gold Design System:** Warm obsidian black (`#070605`), bronze radial spotlights, hairline champagne-gold borders (`rgba(215,180,126,0.14)`), ivory display serif (`Cormorant Garamond`), and clean UI sans (`Plus Jakarta Sans`).
- **Dynamic Product Catalogue (`/collections`, `/products/[slug]`):** Search, category filters, metal/purity filters, sorting, side-by-side comparison (`/compare`), DB-backed wishlist (`/wishlist`), interactive 360° drag viewer, printable spec sheet, downloadable CSV catalogue, WhatsApp enquiry, and Request a Quote modal.
- **Virtual Showroom & Customizer (`/showroom`):** Metal finish preview, setting style selection, carat & clarity configurator linked to instant quotation submission.
- **Secure Admin Portal (`/admin`):**
  - Server-side bcrypt password hashing, signed HTTP-only JWT + DB session revocation, RBAC (`SUPER_ADMIN`, `ADMIN`, `EDITOR`), login rate limiting, and audit logs.
  - Full Product CRUD with image uploads, archive/publish toggles, and **Transactional Price Management** (`ProductPriceHistory` + mandatory reason + confirmation + instant `revalidatePath` propagation).
  - Full Blog CMS (`/blog`, `/blog/[slug]`) with Markdown preview, SEO metadata, tags, drafts/scheduled/published status, and **AI Blog Writing Assistant** (requires admin review before publication).
  - B2B Enquiry management pipeline, attachment download, Email/WhatsApp actions, CSV exports, Newsletter subscribers, and Global Website Settings (including one-click **Show Prices / Quotation Only** toggle).
- **AI Jewellery Assistant:** Public floating concierge answering verified WhiteFire company, 4Cs, purity, and B2B questions with live product recommendations.
- **SEO & Multi-language:** Dynamic metadata, Open Graph, JSON-LD `JewelryStore`, `sitemap.xml`, `robots.txt`, and EN / தமிழ் / हिन्दी UI switcher.

## Local Quick Start

```bash
npm install
npm run db:setup
npm run dev
```

Open `http://localhost:3000`.

### Demo Admin Credentials (Change Immediately in Production)

- **Super Admin:** `admin@whitefire.net` / `WhiteFire@2026!`
- **Editor:** `editor@whitefire.net` / `Editor@2026!`

## Switching to PostgreSQL in Production

1. Copy `prisma/schema.postgresql.prisma` over `prisma/schema.prisma`.
2. Set `DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/whitefire?schema=public"` in your environment.
3. Run `npx prisma migrate deploy && npm run db:seed`.

## Verified Company Identity & Sample Data Notice

Company legal name, T. Nagar Chennai addresses, phone numbers, emails, product categories, and family leadership references are migrated from `https://www.whitefire.net/`. Representative product SKUs, prices, sample blog articles, and demo enquiries are explicitly labeled as sample data so administrators can replace them inside `/admin`.
