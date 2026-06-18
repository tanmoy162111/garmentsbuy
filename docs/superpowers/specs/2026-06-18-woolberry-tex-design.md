# Woolberry Tex — Website, E-commerce & Admin CMS

**Date:** 2026-06-18
**Status:** Approved for implementation
**Source brief:** `Woolberry Tex Company Profile.pdf` (15 slides) + client request for an e-commerce Products section and an admin panel/CMS.

## 1. Background

The existing repository is a polished but fictional apparel-sourcing marketing site
("Meridian Sourcing"). It uses Next.js 16 App Router, React 19, Tailwind v4 (CSS-first
`@theme`), Framer Motion, and Swiper, with all copy centralized in `lib/content.ts`.

The client, **Woolberry Tex** — a real apparel sourcing & buying house in Uttara, Dhaka,
Bangladesh — has supplied a 15-slide company profile. We are repurposing this codebase as
their production site and extending it with two new subsystems: a product store with hybrid
checkout, and an admin panel/CMS.

## 2. Goals

1. **Rebrand + real content** — replace all Meridian content/branding with Woolberry Tex's,
   structured around the pages in the PDF, in the deck's visual identity.
2. **E-commerce** — a Products section where buyers browse products with prices and either
   pay online (samples/small orders) or submit a bulk quote/order request (hybrid model).
3. **Admin + CMS** — an authenticated admin panel for product/category CRUD, order & quote
   management, and editing site content.

## 3. Decisions (locked)

| Decision | Choice | Notes |
|---|---|---|
| Checkout model | **Hybrid** | Online card payment for sample/small orders; quote/order request for bulk. Driven by per-product `purchase_mode` + quantity vs MOQ. |
| Backend / data | **Supabase** | Postgres + Auth + Storage in one service. |
| Payments (card path) | **Stripe** | Default; deck targets international buyers. Revisitable → SSLCommerz/bKash if client prefers BD-local. |
| Buyer login | **Optional / guest checkout** | Guests can pay or request quotes with contact details; registered buyers get order history. Default; revisitable. |
| Hosting | **Vercel** | Next.js native; Supabase + Stripe via env vars. |
| Sequencing | **Designed together, built in order** | Layer 1 → 2 → 3; data model finalized up front. |

## 4. Architecture

```
Next.js 16 (App Router, RSC)
├── Marketing pages (Server Components)
│     read site content from Supabase `site_content`,
│     fall back to lib/content.ts seed defaults
├── Store (/products, /products/[slug], /cart, /checkout)
│     products/categories from Supabase; cart client-side (localStorage);
│     checkout → Stripe (card) or quote request (order row)
├── Admin (/admin/*) — Supabase Auth + `admin` role
│     product/category CRUD, order/quote inbox, content editor
└── Supabase: Postgres (data) + Auth (buyers/admin) + Storage (product images)
    Stripe: PaymentIntents for the card path
```

**Layer dependency:** Layer 1 is fully shippable as a static-content site. Layers 2 and 3
both depend on the Supabase schema (Section 7), introduced when Layer 2 begins. Content
becoming DB-backed (Layer 3's CMS) is designed so `lib/content.ts` remains the seed/fallback,
so Layer 1 never blocks on the database.

## 5. Layer 1 — Rebrand & Content

### 5.1 Design tokens (`app/globals.css`)
Retune `@theme` to the deck palette (replacing navy/gold/ivory set):
- `--color-taupe: #6e6055` (primary warm surface — About/feature panels)
- `--color-taupe-deep: #564a40` (headings on light)
- `--color-cream: #efeae1` (page background, replaces ivory)
- `--color-slate: #3d5a73` (accent panel — "Why Choose" block)
- `--color-gold: #9a8755` (badge / hairline accents)
- `--color-ink: #2a2521`, `--color-muted: #7a7066`
- Display font → **Playfair Display** (high-contrast Didone, matches deck headings) via
  `next/font/google`; body stays a clean humanist sans (Geist retained).

### 5.2 Reusable additions (`components/ui/`)
- `BrandBadge` — the circular "WHERE QUALITY MEETS GLOBAL FASHION, WE MAKE IT HAPPEN" seal
  with the Woolberry wordmark, used in hero/section corners as in the deck.

### 5.3 Navigation (`lib/content.ts` `NAV`)
- About Us → `#overview`, `#bangladesh-industry`, `#values`, `#mission-vision`
- Products → category submenu (also the store entry)
- Services → `#services`, `#buyer-support`, `#product-development`, `#production-management`
- Quality & Compliance → `#quality-assurance`, `#compliance`, `#legal-ethical`
- Supply Chain → `#supply-chain`, `#logistics`
- Contact Us

### 5.4 Pages (content mapped from PDF slides)
| Route | Slides | Sections |
|---|---|---|
| `/` (home) | 1, 2, 4, 10 | Hero + badge, intro, core values teaser, "Why Choose Woolberry Tex" band, product/category teaser, CTA |
| `/about` | 2, 3, 4 | Overview, About Bangladesh Garment Industry, Core Values, Mission/Vision, Our Promise |
| `/products` | 5, 6, 7 | All ~24 categories (Knitwear, Woven, Denim, Winter Wear, Work Wear, Sweaters, Sleep Wear, Children's Wear, Active Wear, Lingerie, Jute, Home Textiles, Sports Wear, Leather Goods, Footwear, Uniforms…) — store gateway |
| `/services` | 8, 11, 13 | Our Services (11), Global Buyer Support, Product Development & Sampling, Production Management |
| `/quality-compliance` | 9, 10, 12 | Quality Assurance, Compliance & Sustainability, Legal & Ethical Business Practices |
| `/supply-chain` | 9, 14 | Production & Supply Chain Management, Supply Chain & Logistics Support |
| `/contact` | 15 | Real address, phone, email; existing UI-only inquiry form retuned |

Meridian-only routes (`/innovation`, `/people`, `/capabilities`, `/sustainability`) are
restructured/retired into the above. All copy moves into `lib/content.ts` as typed Woolberry
constants.

### 5.5 Layer 1 acceptance
- No "Meridian" strings remain; all pages render Woolberry PDF content.
- Palette/fonts match the deck; brand badge present.
- `npm run build`, `npm run lint`, `npm test` pass; existing tests updated.

## 6. Layer 2 — E-commerce

### 6.1 Routes
- `/products` — category-grouped catalog (extends Layer 1 page with live product grids)
- `/products/[category]` — products in a category
- `/products/[category]/[slug]` — product detail: gallery, price, MOQ, sizes, colors, fabric,
  "Add to cart" and/or "Request quote" by `purchase_mode`
- `/cart` — line items, quantities, subtotal, split into payable vs quote-only
- `/checkout` — buyer/shipping details; card path (Stripe) and/or quote submission
- `/checkout/success`, `/checkout/quote-received`

### 6.2 Cart & checkout logic (hybrid)
- Cart held in `localStorage` (guest-friendly), hydrated client-side.
- Each line's product `purchase_mode` ∈ {`online`, `quote`, `both`} + quantity vs `moq`
  decides whether it's payable now or quote-only.
- Checkout creates an `orders` row (`type` = `payment` or `quote`). `payment` → Stripe
  PaymentIntent, confirmed via webhook; `quote` → stored + notification to Woolberry.

### 6.3 Layer 2 acceptance
- Buyers browse real products with prices, add to cart, and complete either a card payment
  (Stripe test mode) or a quote request; orders persist in Supabase.

## 7. Data model (Supabase / Postgres)

```
categories(id, slug, name, parent_id?, position, image_url?, blurb?)
products(id, slug, name, category_id, description, fabric, base_price numeric,
         currency, moq int, sizes text[], colors text[], images text[],
         purchase_mode enum('online','quote','both'), status enum('draft','active','archived'),
         created_at, updated_at)
orders(id, type enum('payment','quote'), status enum('pending','paid','quoted','confirmed','cancelled'),
       buyer_name, buyer_email, buyer_company, buyer_phone, shipping_address jsonb,
       currency, subtotal numeric, stripe_payment_intent_id?, notes, created_at)
order_items(id, order_id, product_id, product_name, unit_price numeric, quantity int,
            size?, color?, line_total numeric)
profiles(id -> auth.users, full_name, company, role enum('buyer','admin') default 'buyer')
site_content(key text primary key, value jsonb, updated_at)   -- CMS-backed copy
```
- **RLS:** public read on `active` products/categories and `site_content`; writes restricted to
  `admin` role. Buyers read their own orders; admins read all.
- Supabase Storage bucket `product-images` for uploads.

## 8. Layer 3 — Admin panel + CMS

### 8.1 Routes (`/admin`, gated by Supabase Auth + `admin` role via middleware)
- `/admin` — dashboard (counts, recent orders/quotes)
- `/admin/products` — list + create/edit/delete; image upload to Storage
- `/admin/categories` — manage category tree
- `/admin/orders` — orders & quote inbox; view + update status
- `/admin/content` — edit `site_content` blocks (hero, about, services, stats, contact, etc.)
- `/admin/login` — Supabase email/password auth

### 8.2 CMS model
`lib/content.ts` constants are migrated to `site_content` rows keyed by section
(e.g. `brand`, `home.intro`, `services`, `stats`, `contact`) holding JSON of the same shape.
Marketing pages read via a `getContent(key)` helper that returns the DB value or the
`lib/content.ts` default. Admin editor renders typed forms per section.

### 8.3 Layer 3 acceptance
- Admin logs in; performs product/category CRUD with image upload; sees orders/quotes and
  updates status; edits site content and sees it reflected on the public site.

## 9. Testing & non-goals

- **Testing:** Vitest + Testing Library for client components (cart logic, checkout split,
  product detail, admin forms). Stripe in test mode; Supabase via a test/seed project or
  mocks for unit tests.
- **Non-goals (this milestone):** multi-currency pricing engine, shipping-rate calculation,
  inventory/stock tracking, multi-language, buyer-to-buyer messaging, analytics dashboards
  beyond basic counts.

## 10. Open items (defaulted, client may revisit)

1. Payment gateway: **Stripe** (vs SSLCommerz/bKash).
2. Buyer login: **optional/guest** (vs required accounts).
