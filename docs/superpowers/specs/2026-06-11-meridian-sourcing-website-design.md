# Meridian Sourcing — Website Design Spec

**Date:** 2026-06-11
**Status:** Approved (design), pending implementation plan
**Type:** Marketing website (fictional showcase brand)

---

## 1. Overview

A polished, lively marketing website for **Meridian Sourcing**, a fictional but plausible
renowned Bangladesh apparel **buying house**. The site is a showcase build: the brand, copy,
and imagery are invented and clearly swappable for real assets later.

The information architecture, section rhythm, and tone mirror **TAL Apparel**
(https://www.talapparel.com/): a mega-menu nav, a cinematic hero, a sequence of full-width
alternating photo modules each anchored by a large headline, and a footer that mirrors the nav.
The brand styling is our own: **Modern Editorial layout with Heritage navy + gold palette**.

### Goals
- Look like the website of an established, trustworthy, global-scale buying house.
- Feel **lively** — motion and interactivity throughout, not a static brochure.
- Centerpiece hero: a **cinematic auto-playing background video** + headline.
- A standout **3D image coverflow slider** in the Capabilities section.

### Non-goals (YAGNI)
- No real backend. The contact form is **UI only** (no email/DB wiring this round).
- No CMS, auth, e-commerce, or blog engine. "Newsroom" content is static.
- No multilingual implementation (English only; language selector is out of scope for now).
- No real analytics/SEO infrastructure beyond sensible per-page metadata.

---

## 2. Brand

- **Name:** Meridian Sourcing
- **Wordmark:** `MERIDIAN.` (the period rendered in gold)
- **Tagline:** "Sourcing the world's wardrobe from Bangladesh."
- **Founded (fictional):** Est. 1998
- **Tone:** Professional, aspirational, human-centric. Authoritative ("leading buying house,"
  "trusted worldwide") softened with warmth ("powered by people who care").

### Visual system
- **Palette:**
  - Navy (primary): `#0f2440`
  - Navy-deep (sections/footer): `#0c1d33` / `#0a1726`
  - Navy-mid (cards/gradients): `#1c3a5e`
  - Gold (accent): `#c9a227`
  - Ivory (background): `#fbfaf8`
  - Sand (alt background): `#f3efe7`
  - Ink/body text on light: `#56627a` (muted), `#0f2440` (headings)
- **Typography:** Modern sans-serif. Headings: a strong geometric/grotesque sans
  (e.g., Clash Display / Geist / Inter Tight — final pick during implementation), bold,
  tight tracking. Body: a clean readable sans (e.g., Inter). Large headline scale,
  generous whitespace (editorial).
- **Components:** Pill-shaped buttons (gold primary on navy, outline secondary), rounded
  cards, uppercase gold kicker labels above section headlines.
- **Imagery:** High-resolution apparel/manufacturing/lifestyle photography. Royalty-free
  stock used as placeholders, swappable later.

---

## 3. Tech Stack & Architecture

- **Framework:** Next.js (App Router) + TypeScript.
- **Styling:** Tailwind CSS, with brand tokens defined in the Tailwind theme.
- **Animation/interactivity:**
  - **Framer Motion** for scroll-reveal, staggered entrances, and micro-interactions.
  - **Swiper.js** (or equivalent) `EffectCoverflow` for the 3D image slider.
  - Lightweight count-up for animated stats; CSS marquee for the client logo strip.
- **Design execution:** Implementation will be driven through the **frontend-design** and
  **ui-ux-pro-max** skills for polish, spacing, type, and interaction quality.
- **Assets:** Hero video + posters and section images sourced as royalty-free placeholders,
  stored in `/public`. A README notes how to swap them.

### Project structure (indicative)
```
app/
  layout.tsx            # root layout: fonts, <Navbar/>, <Footer/>, metadata
  page.tsx              # Home
  about/page.tsx
  sustainability/page.tsx
  capabilities/page.tsx
  innovation/page.tsx
  people/page.tsx
  contact/page.tsx
components/
  layout/Navbar.tsx     # mega-menu, transparent→solid on scroll
  layout/Footer.tsx     # columns mirror nav
  ui/                   # Button, Kicker, SectionHeading, Card, Container, Reveal
  home/                 # HeroVideo, StatsStrip, ClientMarquee, IntroBlock,
                        # CapabilitiesCoverflow, StoryModule, SustainabilityModule,
                        # InnovationModule, PeopleModule, CtaBand
  contact/ContactForm.tsx
lib/content.ts          # static content/data (nav, stats, capabilities, etc.)
public/                 # video, posters, images, logos
```

Each component has one clear purpose, receives content via props/the `lib/content.ts`
data module, and can be understood and tested independently.

---

## 4. Information Architecture

**Mega-menu navigation** (sticky; transparent over hero, solid navy on scroll):

| Menu | Sub-items |
|---|---|
| **About Us** | Overview, Our Story, Newsroom, Awards |
| **Sustainability & Compliance** | Our Commitment, Environment, Social, Supply Chain, Certifications, Reports |
| **Capabilities** | Sourcing, Merchandising, Quality Assurance, Compliance & Logistics |
| **Innovation** | Digital Sourcing, Technology |
| **People** | Life at Meridian, Culture, Careers |
| **Contact Us** | — |

For this build, sub-items are **on-page anchor sections** within their parent page (not
separate routes), keeping the page set to the seven routes below while preserving TAL's
menu depth. (Promoting any sub-item to its own route is a later enhancement.)

**Pages (routes):** Home · About Us · Sustainability & Compliance · Capabilities ·
Innovation · People/Careers · Contact Us.

**Footer:** columns mirror the nav, plus social icons (LinkedIn, Facebook), legal links
(Terms, Cookie Policy), and copyright "© 2026 Meridian Sourcing."

---

## 5. Homepage Modules (top-to-bottom)

Mirrors TAL's section rhythm. Every module uses scroll-reveal entrance animation.

1. **Cinematic Hero** — full-bleed auto-playing, muted, looping background video with a
   navy gradient overlay. Centered: gold kicker ("Bangladesh · Est. 1998"), large headline
   ("Sourcing the world's wardrobe from Bangladesh"), short subline, and two CTAs
   ("Start Sourcing →" gold pill, "Watch film ▶" outline). "Watch film" opens an accessible
   modal with the full showreel. Respects `prefers-reduced-motion` (falls back to poster image).
2. **Stats Strip** — navy band, four animated count-up metrics (25+ years, 120+ factories,
   8M units/mo, 30+ countries).
3. **Client Marquee** — "Trusted by global brands" with a continuously scrolling row of
   placeholder brand logos (pauses on hover).
4. **Intro / Heritage Tagline** — centered statement block ("Clothing the world, sourced
   with trust") + short founding paragraph. (TAL's "Clothing the world Sustainably" beat.)
5. **Capabilities — 3D Coverflow Slider** ✦ — navy section; a Swiper coverflow of category/
   service cards (Sourcing, Merchandising, Quality Assurance, Compliance & Logistics, plus
   product categories: Knit, Woven, Denim, Sweater, Workwear). Draggable + autoplay,
   3D-tilted side cards, gold-accented active card. The site's signature interactive moment.
6. **The Meridian Story** — image + text module (heritage narrative, founder vision),
   "Read our story →". (TAL's "Tale of the Thread".)
7. **Sustainability & Compliance** — reversed image/text module on deep navy
   ("Beyond compliance"; BSCI · WRAP · Sedex · OEKO-TEX), "Our commitment →".
8. **Innovation** — image + text module ("Sourcing, smarter"; real-time tracking, digital QA),
   "See how →". (TAL's "Innofacturer in Action".)
9. **Our People** — centered module on navy ("Powered by people who care").
10. **CTA Band** — gradient navy band with gold-bordered top, "Ready to build your
    collection?" + "Contact Meridian →".
11. **Footer** — mirrors nav (see §4).

---

## 6. Other Pages

Each page reuses the shared Navbar/Footer, a page hero banner (image + kicker + heading),
scroll-reveal sections, and the brand component set. Anchor sub-sections match the nav.

- **About Us** — Overview, Our Story (extended heritage narrative + founder/CEO message),
  by-the-numbers, Newsroom (static news cards), Awards & Recognitions (logo/badge grid),
  offices.
- **Sustainability & Compliance** — Commitment statement, Environment, Social, Supply Chain
  transparency, Certifications (BSCI/WRAP/Sedex/OEKO-TEX badge grid), downloadable Reports
  (static links/placeholders).
- **Capabilities** — detail sections for Sourcing, Merchandising, Sampling & Development,
  Quality Assurance/QC, Compliance, Logistics; plus product categories with galleries
  (Knit, Woven, Denim, Sweater, Workwear). The "How we work" 5-step process
  (Design → Sampling → Production → QC → Shipping) lives here and/or on Home.
- **Innovation** — Digital Sourcing tools, order tracking, technology narrative.
- **People / Careers** — Life at Meridian, culture, team, open-roles list (static),
  "Join Us" CTA (links to contact).
- **Contact Us** — inquiry form (UI only: name, company, email, country, interest, message,
  with client-side validation + success state, **no real submission**), office addresses
  (Dhaka HQ + a placeholder overseas liaison office), embedded map, direct contact details.

---

## 7. Cross-cutting Concerns

- **Responsive:** Mobile-first. Mega-menu collapses to an animated full-screen mobile drawer.
  Coverflow and modules adapt to single-column on small screens.
- **Accessibility:** Semantic landmarks, keyboard-navigable menu and modal (focus trap +
  Esc), alt text on images, sufficient contrast (navy/gold/ivory verified), visible focus
  states, `prefers-reduced-motion` honored by all animations and the hero video.
- **Performance:** Video served compressed with a poster fallback and lazy/deferred load;
  images via `next/image`; animation libraries imported where used; coverflow loaded for its
  section. Target good Lighthouse scores.
- **SEO:** Per-page `<title>`/meta description, Open Graph tags, sensible heading hierarchy.
- **Content:** All copy/data centralized in `lib/content.ts` so real content can replace
  placeholders without touching component code. A `/public` README documents asset swaps.

---

## 8. Testing & Verification

- **Component-level:** render tests for key components (Navbar mega-menu open/close, mobile
  drawer, ContactForm validation + success state, hero reduced-motion fallback).
- **Build/lint:** `next build`, `eslint`, and TypeScript must pass clean.
- **Manual/visual UAT:** each homepage module and each page reviewed against this spec
  (structure, palette, motion); responsive check at mobile/tablet/desktop; keyboard + reduced-
  motion pass on hero modal and nav.
- Verification gate before "done": build passes, no console errors, all seven routes render,
  hero video auto-plays muted/looping with poster fallback, coverflow is draggable, contact
  form validates and shows success — with evidence captured.

---

## 9. Open Items (to settle during implementation)

- Final font pairing (driven by frontend-design / ui-ux-pro-max recommendation).
- Specific royalty-free hero video + section images chosen.
- Exact coverflow card set (services-only vs. services + product categories) — default:
  product categories for visual richness, services represented as labeled cards.
