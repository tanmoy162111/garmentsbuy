# Woolberry Tex — Layer 1 (Rebrand & Content) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the Meridian Sourcing template into the Woolberry Tex content site — real PDF copy, the deck's visual identity, and a page structure matching the company profile.

**Architecture:** Static Next.js 16 App Router site. All copy stays centralized in `lib/content.ts` (typed constants); design tokens live in `app/globals.css` `@theme`; pages compose `components/ui` + `components/home` blocks. No backend in this layer.

**Tech Stack:** Next.js 16, React 19, Tailwind v4 (CSS-first), Framer Motion, next/font/google (Playfair Display + Geist), Vitest + Testing Library.

**Reference:** spec at `docs/superpowers/specs/2026-06-18-woolberry-tex-design.md`; source PDF `Woolberry Tex Company Profile.pdf`.

---

## File structure

- `lib/content.ts` — **rewrite** all constants to Woolberry data (BRAND, NAV, STATS, CORE_VALUES, MISSION_VISION, PRODUCT_CATEGORIES, SERVICES, BUYER_SUPPORT, QUALITY, COMPLIANCE, SUPPLY_CHAIN, WHY_US, CONTACT, HOME_MODULES).
- `app/globals.css` — **modify** `@theme` palette + font vars.
- `app/layout.tsx` — **modify** fonts (Playfair Display) + metadata.
- `components/ui/BrandBadge.tsx` — **create** circular seal component.
- `app/page.tsx` + `components/home/*` — **modify** copy/props to Woolberry.
- `app/about/page.tsx` — **rewrite** (Overview, Bangladesh industry, Core Values, Mission/Vision, Promise).
- `app/products/page.tsx` — **create** (category gateway from slides 5–7).
- `app/services/page.tsx` — **create** (slides 8, 11, 13).
- `app/quality-compliance/page.tsx` — **create** (slides 9, 10, 12).
- `app/supply-chain/page.tsx` — **create** (slides 9, 14).
- `app/contact/page.tsx` — **modify** real contact details.
- `components/layout/Navbar.tsx` + `Footer.tsx` — **modify** to Woolberry NAV/contact.
- Retire `app/innovation`, `app/people`, `app/capabilities`, `app/sustainability` (content folded into new pages).
- `test/*` — **update** broken assertions; add `BrandBadge` test.

---

## Task 1: Brand tokens & fonts

**Files:**
- Modify: `app/globals.css:3-15`
- Modify: `app/layout.tsx:1-18`

- [ ] **Step 1: Replace the `@theme` palette in `app/globals.css`**

```css
@theme {
  --color-taupe: #6e6055;
  --color-taupe-deep: #564a40;
  --color-cream: #efeae1;
  --color-cream-soft: #f5f1ea;
  --color-slate: #3d5a73;
  --color-slate-deep: #2c4358;
  --color-gold: #9a8755;
  --color-ink: #2a2521;
  --color-muted: #7a7066;
  --font-display: var(--font-display), Georgia, "Times New Roman", serif;
  --font-body: var(--font-body), "Geist", system-ui, sans-serif;
}
```

- [ ] **Step 2: Update `body` background + selection in `app/globals.css`**

Change `body { background: var(--color-ivory); ... }` to `var(--color-cream)`, and `::selection { background: var(--color-slate); color: var(--color-cream); }`.

- [ ] **Step 3: Swap display font in `app/layout.tsx`**

```tsx
import { Geist, Playfair_Display } from "next/font/google";

const body = Geist({ subsets: ["latin"], variable: "--font-body" });
const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
});
```

- [ ] **Step 4: Update metadata in `app/layout.tsx`**

```tsx
export const metadata: Metadata = {
  title: "Woolberry Tex — Where quality meets global fashion",
  description: "Woolberry Tex is a leading apparel sourcing and buying house in Bangladesh, delivering high-quality products, competitive pricing and reliable supply-chain solutions to international buyers worldwide.",
};
```

- [ ] **Step 5: Verify build compiles**

Run: `npm run build`
Expected: build succeeds (color utility classes like `bg-ivory`/`text-navy` will now fail in components — those are fixed in later tasks; if build fails only on missing colors, proceed, they are addressed in Task 4+). If it blocks, continue to Task 2–4 then re-run.

- [ ] **Step 6: Commit**

```bash
git add app/globals.css app/layout.tsx
git commit -m "feat(brand): Woolberry Tex palette + Playfair Display + metadata"
```

---

## Task 2: Rewrite `lib/content.ts` with Woolberry data

**Files:**
- Modify (rewrite): `lib/content.ts`

- [ ] **Step 1: Replace the entire file** with Woolberry constants. Use this content verbatim (sourced from the PDF):

```ts
export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const BRAND = {
  name: "Woolberry Tex",
  tagline: "Where quality meets global fashion, we make it happen",
  kicker: "Apparel Sourcing & Buying House · Dhaka, Bangladesh",
  heroSub: "A leading apparel sourcing and buying house delivering high-quality products, competitive pricing and reliable supply-chain solutions to international buyers worldwide.",
  promise: "Delivering Quality, Creating Value, Building Trust.",
};

export const CONTACT = {
  address: "Room-01, 3rd Floor, Kushol Center, Sector-03, Uttara, Dhaka",
  phone: "+880 1624 285070",
  email: "info@woolberrytex.com",
  website: "www.woolberrytex.com",
};

export const NAV: NavItem[] = [
  { label: "About Us", href: "/about", children: [
    { label: "Overview", href: "/about#overview" },
    { label: "Bangladesh Garment Industry", href: "/about#bangladesh-industry" },
    { label: "Core Values", href: "/about#values" },
    { label: "Mission & Vision", href: "/about#mission-vision" },
  ]},
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services", children: [
    { label: "Our Services", href: "/services#services" },
    { label: "Global Buyer Support", href: "/services#buyer-support" },
    { label: "Product Development & Sampling", href: "/services#product-development" },
    { label: "Production Management", href: "/services#production-management" },
  ]},
  { label: "Quality & Compliance", href: "/quality-compliance", children: [
    { label: "Quality Assurance", href: "/quality-compliance#quality-assurance" },
    { label: "Compliance & Sustainability", href: "/quality-compliance#compliance" },
    { label: "Legal & Ethical Practices", href: "/quality-compliance#legal-ethical" },
  ]},
  { label: "Supply Chain", href: "/supply-chain" },
  { label: "Contact Us", href: "/contact" },
];

export const STATS = [
  { value: 24, suffix: "+", label: "Product categories" },
  { value: 100, suffix: "%", label: "Compliant factories" },
  { value: 360, suffix: "°", label: "Sourcing support" },
  { value: 1, suffix: "-stop", label: "Sourcing solution" },
];

export const CORE_VALUES = [
  "Quality Excellence",
  "Integrity & Transparency",
  "Compliance & Sustainability",
  "Customer Satisfaction",
  "Continuous Improvement",
  "Reliability & Responsibility",
  "Commitment to Excellence",
  "Timely Delivery",
  "Value Creation",
];

export const PROMISE = "To deliver quality products, ethical sourcing solutions and exceptional service while building lasting partnerships with buyers around the world.";

export const MISSION = "To provide global buyers with high-quality products through ethical sourcing, strict quality control, competitive pricing and timely delivery while maintaining complete transparency and customer satisfaction.";

export const VISION = "To become one of the most trusted and reliable sourcing and buying organizations in Bangladesh by creating long-term partnerships with customers worldwide through quality, integrity and innovation.";

export const ABOUT_US = [
  "Woolberry Tex is a leading apparel sourcing and buying house based in Bangladesh, dedicated to providing high-quality products, competitive pricing and reliable supply-chain solutions to international buyers worldwide.",
  "Woolberry Tex specializes in sourcing, product development, quality assurance, production management, compliance monitoring and export coordination. Our commitment is to ensure that every order is executed with excellence, transparency and professionalism.",
];

export const BANGLADESH_INDUSTRY = [
  "The Bangladesh garment industry is one of the world's leading apparel manufacturing hubs, playing a vital role in global textile and clothing supply chains. It is well known for its large production capacity, cost-effective manufacturing, and ability to fulfil bulk orders for international brands and retailers.",
  "The industry covers a wide range of products including knitwear, woven garments, and denim, supported by a strong network of factories and skilled workers. With continuous development in technology, infrastructure, and quality standards, Bangladesh has become a trusted sourcing destination for global buyers seeking reliable, high-quality, and competitively priced apparel solutions.",
];

export type ProductCategory = { name: string; items: string[]; note?: string };

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  { name: "Knitwear", items: ["Polo Shirts", "Tank Tops", "Sweatshirts", "Hoodies", "Joggers", "Leggings", "Sportswear", "Activewear", "Thermal Wear", "Sleepwear", "Children's Knitwear"], note: "Fabric: Cotton, Organic Cotton, Polyester, Cotton Blends & Sustainable Fabrics." },
  { name: "Woven Garments", items: ["Formal Shirts", "Casual Shirts", "Blouses", "Dresses", "Trousers", "Chino Pants", "Cargo Pants", "Shorts", "Skirts", "Jackets", "Workwear", "Uniforms"], note: "Fabric: Poplin, Twill, Oxford, Linen, Cotton Stretch & Polyester-Cotton Blends." },
  { name: "Denim Products", items: ["Skinny Jeans", "Straight Fit Jeans", "Denim Jackets", "Denim Shirts", "Denim Shorts", "Denim Skirts", "Denim Dresses", "Denim Overalls", "Children's Denim Wear"], note: "Finishing: Stone Wash, Enzyme Wash, Vintage Wash, Distressed Wash & Eco-Friendly Denim Processing." },
  { name: "Winter Wear", items: ["Hoodies", "Sweatshirts", "Cardigans", "Pullovers", "Jackets", "Coats", "Thermal Tops", "Winter Leggings"] },
  { name: "Sweaters", items: ["Pullover Sweaters", "Cardigan Sweaters", "V-Neck Sweaters", "Crew Neck Sweaters", "Turtleneck Sweaters"] },
  { name: "Work Wear", items: ["Industrial Work Shirts", "Work Trousers", "Coveralls", "Bib Overalls", "Work Jackets", "Safety Vests", "T-Shirts", "Polo Shirts", "Uniforms"] },
  { name: "Sleep Wear", items: ["Pajama Sets", "Nightgowns", "Sleepshirts", "Sleep Shorts", "Sleep Pants", "Camisole Sleep Sets", "Thermal Sleepwear", "Maternity Sleepwear"] },
  { name: "Children's Wear", items: ["Kids T-Shirts", "Polo Shirts", "Jeans", "Trousers", "Shorts", "Skirts", "Baby Rompers", "Bodysuits", "Hoodies", "Sweatshirts", "Jackets", "Sleepwear Sets"] },
  { name: "Active Wear", items: ["Gym Tank Tops", "Yoga / Gym Leggings", "Hoodies", "Sports Sweatshirts", "Tops", "Jackets", "Joggers", "Tracksuits", "Athletic Sets"] },
  { name: "Sports Wear", items: ["Jerseys", "Sports Polo Shirts", "T-Shirts", "Shorts", "Jackets", "Hoodies", "Sweatshirts", "Pants", "Joggers"] },
  { name: "Lingerie", items: ["Bra / Panty Sets", "Briefs", "Thongs", "Boyshorts", "Bodysuits", "Chemises", "Babydolls", "Lingerie Robes", "Nightwear Sets"] },
  { name: "Leather Goods", items: ["Leather Jackets", "Shorts", "Handbags", "Leather Backpacks", "Wallets", "Belts", "Card Holders", "Key Holders", "Gloves", "Shoes", "Boots"] },
  { name: "Jute Products", items: ["Jute Bags", "Pouches", "Sacks", "Floor Mats", "Carpets", "Wall Hangings", "Storage Baskets", "Cushion Covers", "Rope & Twine Products"] },
  { name: "Footwear Products", items: ["Sneakers", "Shoes", "Loafers", "Boots", "Sandals", "Slippers", "Espadrilles", "Moccasins", "Industrial Boots", "Hiking Shoes", "Socks"] },
  { name: "Home Textiles", items: ["Bed Sheets", "Duvet Covers", "Blankets", "Throws", "Mattress", "Curtain", "Table Cloths", "Towels", "Bathrobes"] },
  { name: "Uniforms", items: ["School & College", "Corporate", "Hotel Staff", "Airline Cabin Crew", "Hospital Nurse Uniform", "Doctor Apron", "Industrial Coveralls", "Factory Worker", "Security Guard", "Maintenance Staff", "Housekeeping Uniforms"] },
];

export const SERVICES = [
  "Product Sourcing",
  "Product Development",
  "Vendor Selection",
  "Trim & Fabrics Sourcing",
  "Cost Negotiation",
  "Sampling Management",
  "Production Monitoring",
  "Quality Control & Inspection",
  "Compliance Monitoring",
  "Logistics Support",
  "Export Documentation Support",
];

export const SERVICES_INTRO = "Woolberry Tex provides complete apparel export support services to ensure reliable and timely delivery for global buyers. We are committed to maintaining strong supplier coordination, strict quality control, and efficient logistics management to deliver world-class apparel solutions.";

export type Block = { title: string; body: string };

export const BUYER_SUPPORT: Block[] = [
  { title: "End-to-End Sourcing & Development Support", body: "We provide complete assistance from product development to final shipment, ensuring global buyers receive a smooth and hassle-free sourcing experience. This includes fabric selection, sample development, cost negotiation, and production coordination. Our goal is to help buyers convert their ideas into finished products efficiently and accurately." },
  { title: "Real-Time Communication & Order Transparency", body: "We maintain continuous and transparent communication with buyers throughout the entire production cycle. Regular updates on sampling, production status, quality checks, and shipment schedules ensure buyers stay fully informed at every stage, reducing risk and improving trust, enabling quick decision-making, faster approvals, and smooth workflow management." },
  { title: "Quality Assurance & On-Time Delivery Commitment", body: "We implement strict quality control at every production stage and ensure all products meet international standards and buyer requirements. Along with quality assurance, we focus strongly on on-time shipment and reliable delivery, helping buyers maintain their market deadlines without disruption." },
];

export const PRODUCT_DEVELOPMENT = [
  "Trend analysis and product concept development based on buyer requirements",
  "Fabric selection and trim sourcing for approved designs",
  "Tech pack review and specification clarification with buyers",
  "Sample development including proto, fit, and pre-production samples",
  "Size set and measurement verification for accuracy",
  "Buyer feedback integration and sample revision management",
  "Final sample approval before bulk production start",
];

export const PRODUCTION_MANAGEMENT = [
  "Production planning and factory capacity allocation",
  "Material sourcing and raw material readiness tracking",
  "Continuous production monitoring and progress updates",
  "Quality control during inline, midline, and final stages",
  "Coordination between merchandising, production, and factory teams",
  "Risk identification and problem-solving during production",
  "On-time shipment planning and delivery execution",
];

export const QUALITY_ASSURANCE = [
  "At Woolberry Tex, we implement strict quality control procedures including fabric inspection, inline production checks, measurement verification, workmanship evaluation, and final random inspections. Our commitment to quality helps minimize defects, maintain product consistency, and ensure that every shipment meets the highest standards of excellence and customer satisfaction.",
  "Our experienced quality assurance team works closely with manufacturing partners to identify and resolve potential issues before shipment. Through continuous monitoring, detailed reporting, and adherence to international quality standards, we ensure that buyers receive products that meet their specifications, strengthen brand reputation, and build long-term customer confidence.",
];

export const COMPLIANCE = {
  heading: "Ethical Manufacturing & Compliance Standards",
  items: [
    "Strict compliance with international labor laws and buyer codes of conduct",
    "Ensuring safe, healthy and secure working environments",
    "Regular workplace safety and worker welfare monitoring",
    "Promoting fair wages and ethical employment practices",
    "Promoting eco-friendly and sustainable manufacturing practices",
  ],
};

export const LEGAL_ETHICAL = [
  "Legal Compliance",
  "Proper Export Documentation",
  "Ethical Sourcing",
  "Labor & Human Rights",
  "Business Transparency",
  "Environmental Responsibility",
  "Anti-Corruption Policy",
  "Quality & Compliance Assurance",
  "Ethical and Sustainable Sourcing",
];

export const SUPPLY_CHAIN_MGMT = {
  heading: "Our end-to-end supply chain management includes",
  items: [
    "End-to-end production planning and scheduling",
    "Continuous monitoring of factory production progress",
    "Strong coordination between sourcing, merchandising & production teams",
    "Efficient logistics planning and shipment coordination",
    "Ensuring on-time delivery and shipment performance",
    "Real-time order tracking and transparent buyer communication",
  ],
};

export const LOGISTICS = [
  "At Woolberry Tex, we provide comprehensive supply chain and logistics support to ensure the smooth movement of products from sourcing and production to final delivery. Our team closely coordinates with suppliers, manufacturers, freight forwarders, and shipping partners to maintain efficient operations, minimize delays, and ensure timely execution of every order.",
  "Our dedicated team manages production planning, shipment scheduling, export documentation, and delivery tracking to provide complete visibility and control. We help buyers reduce lead times, minimize risks, and ensure products reach their destination safely and on schedule.",
];

export const WHY_US = [
  "Reliable Buying House in Bangladesh",
  "Strong Network of Compliant Factories",
  "Competitive Pricing",
  "High-Quality Products",
  "Professional Merchandising Team",
  "Strict Quality Control",
  "Timely Delivery",
  "One-Stop Sourcing Solution",
  "Global Export Expertise",
];

export const FOOTER_CTA = {
  heading: "Tell us what you're sourcing next.",
  cta: "Start a conversation",
  href: "/contact",
};

export const HOME_MODULES = {
  intro: {
    kicker: "Who we are",
    heading: "A trusted sourcing partner from Bangladesh",
    body: "Woolberry Tex connects international buyers with Bangladesh's most capable, compliant manufacturers — a one-stop buying house for sourcing, development, quality assurance and export.",
  },
  stats: { kicker: "At a glance", heading: "Built for global buyers" },
  products: {
    kicker: "What we make", heading: "From knitwear to home textiles",
    body: "Knitwear, woven, denim, sweaters, activewear, lingerie, leather, jute, footwear, home textiles and uniforms — 24+ product categories under one roof.",
    cta: "Explore products", href: "/products", image: "/images/story.jpg",
  },
  quality: {
    kicker: "Quality & Compliance", heading: "Inspected at every stage",
    body: "Fabric inspection, inline checks, measurement verification and final random inspection — every shipment meets international standards and buyer codes of conduct.",
    cta: "Our quality approach", href: "/quality-compliance#quality-assurance", image: "/images/sustainability.jpg",
  },
  supply: {
    kicker: "Supply Chain", heading: "Complete visibility, on time",
    body: "End-to-end production planning, shipment coordination, export documentation and real-time order tracking keep your collection on schedule.",
    cta: "How we deliver", href: "/supply-chain", image: "/images/innovation.jpg",
  },
};
```

- [ ] **Step 2: Verify the file type-checks against importers**

Run: `npx tsc --noEmit` (or `npm run build` later in Task 8).
Expected: errors only in components/pages still importing removed constants (`CLIENTS`, `CAPABILITY_CARDS`, `PROCESS`, `CERTS`) — fixed in Tasks 4–6.

- [ ] **Step 3: Commit**

```bash
git add lib/content.ts
git commit -m "feat(content): replace Meridian copy with Woolberry Tex data from PDF"
```

---

## Task 3: BrandBadge component

**Files:**
- Create: `components/ui/BrandBadge.tsx`
- Test: `test/BrandBadge.test.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { BrandBadge } from "@/components/ui/BrandBadge";

describe("BrandBadge", () => {
  it("renders the brand name and circular tagline", () => {
    render(<BrandBadge />);
    expect(screen.getByText("Woolberry Tex")).toBeInTheDocument();
    expect(
      screen.getByText(/WHERE QUALITY MEETS GLOBAL FASHION/i)
    ).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run test/BrandBadge.test.tsx`
Expected: FAIL — cannot resolve `@/components/ui/BrandBadge`.

- [ ] **Step 3: Implement `components/ui/BrandBadge.tsx`**

```tsx
import { BRAND } from "@/lib/content";

const RING_TEXT = "WHERE QUALITY MEETS GLOBAL FASHION · WE MAKE IT HAPPEN · ";

/** Circular brand seal from the company profile: wordmark inside a rotating-tagline ring. */
export function BrandBadge({ className = "", size = 160 }: { className?: string; size?: number }) {
  const chars = RING_TEXT.split("");
  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-label={`${BRAND.name} — ${BRAND.tagline}`}
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full text-gold" aria-hidden="true">
        <defs>
          <path id="badge-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current" style={{ fontSize: 11, letterSpacing: 2 }}>
          <textPath href="#badge-ring" startOffset="0">
            {chars.join("")}
          </textPath>
        </text>
      </svg>
      <span className="font-display text-base font-semibold text-taupe-deep">{BRAND.name}</span>
      <span className="sr-only">{RING_TEXT}</span>
    </div>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run test/BrandBadge.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add components/ui/BrandBadge.tsx test/BrandBadge.test.tsx
git commit -m "feat(ui): circular Woolberry brand badge component"
```

---

## Task 4: Rebrand home modules

**Files:**
- Modify: `app/page.tsx`
- Modify: `components/home/HeroVideo.tsx`, `IntroBlock.tsx`, `StatsStrip.tsx`, `StoryModule.tsx`, `SustainabilityModule.tsx`, `InnovationModule.tsx` (repurpose), `PeopleModule.tsx` (repurpose)

- [ ] **Step 1: Repoint `app/page.tsx`** to Woolberry modules. Rename the three feature modules to products/quality/supply usage:

```tsx
import { HeroVideo } from "@/components/home/HeroVideo";
import { IntroBlock } from "@/components/home/IntroBlock";
import { StatsStrip } from "@/components/home/StatsStrip";
import { StoryModule } from "@/components/home/StoryModule";
import { SustainabilityModule } from "@/components/home/SustainabilityModule";
import { InnovationModule } from "@/components/home/InnovationModule";
import { WhyUsModule } from "@/components/home/WhyUsModule";

export default function Home() {
  return (
    <>
      <HeroVideo />
      <IntroBlock />
      <StatsStrip />
      <StoryModule />          {/* products teaser → HOME_MODULES.products */}
      <SustainabilityModule /> {/* quality teaser → HOME_MODULES.quality */}
      <InnovationModule />     {/* supply teaser → HOME_MODULES.supply */}
      <WhyUsModule />          {/* Why Choose Woolberry Tex band */}
    </>
  );
}
```

- [ ] **Step 2: Update each home module** to read its renamed `HOME_MODULES.*` key and Woolberry colors (`bg-cream`/`bg-taupe`/`text-slate` replacing `bg-ivory`/`bg-navy`/`text-gold` where used). For `StoryModule` use `HOME_MODULES.products`; `SustainabilityModule` use `HOME_MODULES.quality`; `InnovationModule` use `HOME_MODULES.supply`. Update `HeroVideo` headline/sub to `BRAND.tagline`/`BRAND.heroSub` and place `<BrandBadge />`. Update `IntroBlock` to `HOME_MODULES.intro`. Update `StatsStrip` heading to `HOME_MODULES.stats` (STATS already rewritten).

- [ ] **Step 3: Create `components/home/WhyUsModule.tsx`** (new band, slate background, lists `WHY_US` + `BRAND.promise`):

```tsx
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { WHY_US, BRAND } from "@/lib/content";

export function WhyUsModule() {
  return (
    <section className="bg-slate py-20 text-cream">
      <Container>
        <h2 className="font-display text-3xl md:text-4xl">Why choose Woolberry Tex</h2>
        <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_US.map((w) => (
            <Reveal key={w}><li className="flex gap-3 text-cream/90"><span className="text-gold">—</span>{w}</li></Reveal>
          ))}
        </ul>
        <p className="mt-10 font-display text-xl text-gold">{BRAND.promise}</p>
      </Container>
    </section>
  );
}
```

- [ ] **Step 4: Delete repurposed module file `PeopleModule.tsx`** (no longer imported) and remove its import anywhere.

Run: `git rm components/home/PeopleModule.tsx components/home/CapabilitiesCoverflow.tsx components/home/ClientMarquee.tsx components/home/CtaBand.tsx` (only those not referenced after edits; keep any still used — verify with `grep -rl <Name> app components`).

- [ ] **Step 5: Run build to verify home compiles**

Run: `npm run build`
Expected: home route compiles; remaining errors only in other routes (fixed in Tasks 5–6).

- [ ] **Step 6: Commit**

```bash
git add app/page.tsx components/home
git commit -m "feat(home): rebrand home modules to Woolberry content"
```

---

## Task 5: About page rewrite

**Files:**
- Modify (rewrite): `app/about/page.tsx`

- [ ] **Step 1: Rewrite `app/about/page.tsx`** with sections `#overview`, `#bangladesh-industry`, `#values`, `#mission-vision`, plus the Promise, reading `ABOUT_US`, `BANGLADESH_INDUSTRY`, `CORE_VALUES`, `MISSION`, `VISION`, `PROMISE`. Use `PageHero`, `Container`, `SectionHeading`, `Reveal`. Replace all `bg-ivory/bg-navy*/text-gold/text-navy` with `bg-cream/bg-taupe/text-gold/text-taupe-deep`. Metadata title: `"About Us — Woolberry Tex"`. Use real images from `public/images/` (`people.jpg`, `story.jpg`).

```tsx
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ABOUT_US, BANGLADESH_INDUSTRY, CORE_VALUES, MISSION, VISION, PROMISE } from "@/lib/content";

export const metadata: Metadata = { title: "About Us — Woolberry Tex" };

export default function About() {
  return (
    <>
      <PageHero kicker="About Us" title="A buying house built on trust" subtitle="A leading apparel sourcing and buying house in Bangladesh, serving international buyers worldwide." />
      <section id="overview" className="bg-white py-20">
        <Container className="grid gap-10 md:grid-cols-2">
          <Reveal><img src="/images/people.jpg" alt="Woolberry Tex apparel" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" /></Reveal>
          <Reveal>
            <SectionHeading kicker="Overview" heading="About us" />
            {ABOUT_US.map((p) => (<p key={p} className="mt-4 text-lg text-muted">{p}</p>))}
          </Reveal>
        </Container>
      </section>
      <section id="bangladesh-industry" className="bg-cream py-20">
        <Container className="grid gap-10 md:grid-cols-2">
          <Reveal>
            <SectionHeading kicker="Context" heading="Bangladesh garment industry" />
            {BANGLADESH_INDUSTRY.map((p) => (<p key={p} className="mt-4 text-lg text-muted">{p}</p>))}
          </Reveal>
          <Reveal><img src="/images/story.jpg" alt="Garment manufacturing in Bangladesh" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" /></Reveal>
        </Container>
      </section>
      <section id="values" className="bg-white py-20">
        <Container>
          <SectionHeading kicker="What guides us" heading="Our core values" />
          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((v) => (<Reveal key={v}><li className="flex gap-3 font-semibold text-taupe-deep"><span className="text-gold">—</span>{v}</li></Reveal>))}
          </ul>
          <p className="mt-10 max-w-3xl text-lg italic text-muted">&ldquo;{PROMISE}&rdquo;</p>
        </Container>
      </section>
      <section id="mission-vision" className="bg-taupe py-20 text-cream">
        <Container className="grid gap-12 md:grid-cols-2">
          <div><h3 className="font-display text-2xl text-gold">Mission</h3><p className="mt-4 text-cream/90">{MISSION}</p></div>
          <div><h3 className="font-display text-2xl text-gold">Vision</h3><p className="mt-4 text-cream/90">{VISION}</p></div>
        </Container>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Run build for the about route**

Run: `npm run build`
Expected: about route compiles.

- [ ] **Step 3: Commit**

```bash
git add app/about/page.tsx
git commit -m "feat(about): Woolberry about, industry, values, mission/vision"
```

---

## Task 6: New pages — products, services, quality-compliance, supply-chain; retire stale routes

**Files:**
- Create: `app/products/page.tsx`, `app/services/page.tsx`, `app/quality-compliance/page.tsx`, `app/supply-chain/page.tsx`
- Modify: `app/contact/page.tsx`
- Delete: `app/innovation/`, `app/people/`, `app/capabilities/`, `app/sustainability/`

- [ ] **Step 1: Create `app/products/page.tsx`** — category gateway listing `PRODUCT_CATEGORIES` as cards (each card: name, items joined, optional note). Include a banner noting "Online store coming soon — browse our categories and request a quote." (placeholder for Layer 2). Metadata `"Products — Woolberry Tex"`.

```tsx
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PRODUCT_CATEGORIES } from "@/lib/content";

export const metadata: Metadata = { title: "Products — Woolberry Tex" };

export default function Products() {
  return (
    <>
      <PageHero kicker="Products" title="From knitwear to home textiles" subtitle="24+ product categories under one roof — explore our range below. Online ordering is coming soon." />
      <section className="bg-cream py-20">
        <Container className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_CATEGORIES.map((c) => (
            <Reveal key={c.name}>
              <article className="h-full rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
                <h3 className="font-display text-xl text-taupe-deep">{c.name}</h3>
                <p className="mt-3 text-sm text-muted">{c.items.join(", ")}</p>
                {c.note && <p className="mt-3 text-xs text-gold">{c.note}</p>}
              </article>
            </Reveal>
          ))}
        </Container>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Create `app/services/page.tsx`** — sections `#services` (list `SERVICES` + `SERVICES_INTRO`), `#buyer-support` (`BUYER_SUPPORT` blocks), `#product-development` (`PRODUCT_DEVELOPMENT` list), `#production-management` (`PRODUCTION_MANAGEMENT` list). Pattern mirrors the About page (PageHero + sections + Reveal). Metadata `"Services — Woolberry Tex"`.

- [ ] **Step 3: Create `app/quality-compliance/page.tsx`** — sections `#quality-assurance` (`QUALITY_ASSURANCE` paragraphs), `#compliance` (`COMPLIANCE.heading` + items), `#legal-ethical` (`LEGAL_ETHICAL` list). Metadata `"Quality & Compliance — Woolberry Tex"`.

- [ ] **Step 4: Create `app/supply-chain/page.tsx`** — sections for `SUPPLY_CHAIN_MGMT` (heading + items) and `LOGISTICS` paragraphs. Metadata `"Supply Chain — Woolberry Tex"`.

- [ ] **Step 5: Update `app/contact/page.tsx`** — replace Meridian contact details with `CONTACT` (address, phone, email, website); keep the existing UI-only `ContactForm`. Update metadata to `"Contact Us — Woolberry Tex"`.

- [ ] **Step 6: Delete stale routes**

Run: `git rm -r app/innovation app/people app/capabilities app/sustainability`

- [ ] **Step 7: Run full build**

Run: `npm run build`
Expected: all routes compile; no references to deleted routes/constants remain (if `Navbar`/`Footer` still link them, fix in Task 7 — but NAV was already rewritten in Task 2, so links point to new routes).

- [ ] **Step 8: Commit**

```bash
git add app
git commit -m "feat(pages): products, services, quality-compliance, supply-chain; retire stale routes"
```

---

## Task 7: Navbar & Footer

**Files:**
- Modify: `components/layout/Navbar.tsx`, `components/layout/Footer.tsx`

- [ ] **Step 1: Update `Navbar`** — ensure it renders `BRAND.name` as the wordmark, consumes the rewritten `NAV` (already structurally compatible), and uses Woolberry color classes (`text-taupe-deep`, `bg-cream`, hover `text-gold`) instead of navy/gold-on-navy. No structural change to the mega-menu logic.

- [ ] **Step 2: Update `Footer`** — render `CONTACT` (address, phone, email, website), `BRAND.name`, `BRAND.promise`, and `NAV` links; swap navy backgrounds for `bg-taupe`/`bg-taupe-deep` and ivory text for `text-cream`. Remove any `CLIENTS`/`CERTS` usage.

- [ ] **Step 3: Run build + lint**

Run: `npm run build && npm run lint`
Expected: both pass.

- [ ] **Step 4: Commit**

```bash
git add components/layout
git commit -m "feat(layout): Woolberry navbar + footer with real contact details"
```

---

## Task 8: Test updates & final verification

**Files:**
- Modify: `test/HeroVideo.test.tsx`, `test/Navbar.test.tsx`, `test/ContactForm.test.tsx`, `test/CountUp.test.tsx` (whichever assert Meridian strings)

- [ ] **Step 1: Run the suite to find breakage**

Run: `npm test`
Expected: failures where tests assert "Meridian"/old nav labels/old contact info.

- [ ] **Step 2: Update each failing assertion** to the Woolberry equivalent (e.g. brand name, nav labels from new `NAV`, contact email `info@woolberrytex.com`). Do not weaken tests — match the new real content.

- [ ] **Step 3: Run the full suite**

Run: `npm test`
Expected: all tests PASS.

- [ ] **Step 4: Full verification**

Run: `npm run build && npm run lint && npm test`
Expected: all three succeed. Grep guard: `grep -ri "meridian" app components lib test` returns nothing.

- [ ] **Step 5: Commit**

```bash
git add test
git commit -m "test: update assertions for Woolberry Tex rebrand"
```

---

## Self-review notes

- **Spec coverage:** Layer 1 §5.1 (Task 1), §5.2 BrandBadge (Task 3), §5.3 NAV (Task 2), §5.4 all pages (Tasks 4–6), §5.5 acceptance (Task 8). Covered.
- **Type consistency:** constant names used in pages (Tasks 4–6) exactly match those defined in Task 2 (`ABOUT_US`, `BANGLADESH_INDUSTRY`, `CORE_VALUES`, `MISSION`, `VISION`, `PROMISE`, `PRODUCT_CATEGORIES`, `SERVICES`, `SERVICES_INTRO`, `BUYER_SUPPORT`, `PRODUCT_DEVELOPMENT`, `PRODUCTION_MANAGEMENT`, `QUALITY_ASSURANCE`, `COMPLIANCE`, `LEGAL_ETHICAL`, `SUPPLY_CHAIN_MGMT`, `LOGISTICS`, `WHY_US`, `CONTACT`, `HOME_MODULES`).
- **Layer boundary:** no Supabase/Stripe in this layer; `/products` ships as a static category gateway with a "store coming soon" note, upgraded in Layer 2.
```
