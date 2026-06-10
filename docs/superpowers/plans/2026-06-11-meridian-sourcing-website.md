# Meridian Sourcing Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished, lively multi-page marketing website for "Meridian Sourcing" (a fictional renowned Bangladesh apparel buying house), mirroring TAL Apparel's information architecture with a navy + gold editorial brand, a cinematic auto-play video hero, and a signature 3D coverflow slider.

**Architecture:** Next.js (App Router) + TypeScript + Tailwind CSS. All copy/data lives in a central `lib/content.ts` module so placeholder content swaps to real content without touching components. Shared `Navbar`/`Footer` wrap every route. Framer Motion drives scroll-reveal and micro-interactions; Swiper provides the 3D coverflow. Seven routes; mega-menu sub-items are on-page anchors.

**Tech Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Framer Motion, Swiper, Vitest + React Testing Library, ESLint.

---

## File Structure

```
app/
  layout.tsx              # root: fonts, metadata, <Navbar/> + <Footer/>
  globals.css             # Tailwind + brand CSS vars, base styles
  page.tsx                # Home (composes home modules)
  about/page.tsx
  sustainability/page.tsx
  capabilities/page.tsx
  innovation/page.tsx
  people/page.tsx
  contact/page.tsx
components/
  layout/Navbar.tsx       # mega-menu, transparent→solid on scroll, mobile drawer
  layout/Footer.tsx       # columns mirror nav
  ui/Container.tsx        # max-width wrapper
  ui/Button.tsx           # pill primary/secondary
  ui/Kicker.tsx           # uppercase gold label
  ui/SectionHeading.tsx   # kicker + heading + optional subtitle
  ui/Reveal.tsx           # Framer Motion scroll-reveal wrapper
  ui/CountUp.tsx          # animated number
  ui/PageHero.tsx         # inner-page hero banner
  home/HeroVideo.tsx      # cinematic bg video + modal showreel
  home/StatsStrip.tsx
  home/ClientMarquee.tsx
  home/IntroBlock.tsx
  home/CapabilitiesCoverflow.tsx   # Swiper 3D coverflow
  home/StoryModule.tsx
  home/SustainabilityModule.tsx
  home/InnovationModule.tsx
  home/PeopleModule.tsx
  home/CtaBand.tsx
  home/MediaTextModule.tsx         # reusable image+text module (DRY base for Story/Sustainability/Innovation)
  contact/ContactForm.tsx
lib/
  content.ts              # all nav, stats, capabilities, modules, pages copy
  motion.ts               # shared Framer Motion variants
test/
  setup.ts
public/
  README.md               # how to swap placeholder assets
  (video, posters, images, logos)
```

---

## Task 1: Scaffold Next.js project

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`

- [ ] **Step 1: Scaffold the app**

Run from the project root (`/home/tanmoy/Projects/Garments`):
```bash
npx create-next-app@latest . --typescript --tailwind --app --eslint --no-src-dir --import-alias "@/*" --use-npm --yes
```
Expected: project files created in the current directory. If it refuses because the directory is non-empty, scaffold into a temp dir and move files in:
```bash
npx create-next-app@latest meridian-tmp --typescript --tailwind --app --eslint --no-src-dir --import-alias "@/*" --use-npm --yes \
  && cp -r meridian-tmp/. . && rm -rf meridian-tmp
```

- [ ] **Step 2: Verify dev build runs**

Run: `npm run build`
Expected: PASS — "Compiled successfully", routes list shows `/`.

- [ ] **Step 3: Initialize git and commit**

```bash
git init && printf "node_modules\n.next\n.superpowers/\n.DS_Store\n" >> .gitignore
git add -A && git commit -m "chore: scaffold Next.js app with TypeScript and Tailwind"
```

---

## Task 2: Install dependencies and test tooling

**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`, `test/setup.ts`

- [ ] **Step 1: Install runtime + dev dependencies**

```bash
npm install framer-motion swiper
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom @vitejs/plugin-react
```

- [ ] **Step 2: Create `vitest.config.ts`**

```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./test/setup.ts"],
  },
  resolve: { alias: { "@": path.resolve(__dirname, ".") } },
});
```

- [ ] **Step 3: Create `test/setup.ts`**

```ts
import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// jsdom lacks these; components rely on them.
window.matchMedia = window.matchMedia || ((query: string) => ({
  matches: false, media: query, onchange: null,
  addEventListener: vi.fn(), removeEventListener: vi.fn(),
  addListener: vi.fn(), removeListener: vi.fn(), dispatchEvent: vi.fn(),
})) as unknown as typeof window.matchMedia;

window.HTMLMediaElement.prototype.play = vi.fn(() => Promise.resolve());
window.HTMLMediaElement.prototype.pause = vi.fn();
globalThis.IntersectionObserver = class {
  observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn();
} as unknown as typeof IntersectionObserver;
```

- [ ] **Step 4: Add test script to `package.json`**

Add to `"scripts"`:
```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 5: Verify the test runner starts**

Run: `npm test`
Expected: "No test files found" (exit 0 is fine) — runner is wired.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "chore: add framer-motion, swiper, and vitest test tooling"
```

---

## Task 3: Brand theme tokens and global styles

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Define brand tokens in `app/globals.css`**

Replace the file body (keep the `@import "tailwindcss";` line at top) with:
```css
@import "tailwindcss";

@theme {
  --color-navy: #0f2440;
  --color-navy-deep: #0c1d33;
  --color-navy-ink: #0a1726;
  --color-navy-mid: #1c3a5e;
  --color-gold: #c9a227;
  --color-ivory: #fbfaf8;
  --color-sand: #f3efe7;
  --color-muted: #56627a;
  --font-display: var(--font-display), "Inter", system-ui, sans-serif;
  --font-body: var(--font-body), "Inter", system-ui, sans-serif;
}

:root { color-scheme: light; }
body { background: var(--color-ivory); color: var(--color-navy); font-family: var(--font-body); }
h1,h2,h3 { font-family: var(--font-display); letter-spacing: -0.02em; }

@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.animate-marquee { animation: marquee 28s linear infinite; }

@media (prefers-reduced-motion: reduce) {
  .animate-marquee { animation: none; }
}
```

- [ ] **Step 2: Wire fonts + base metadata in `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const display = Inter_Tight({ subsets: ["latin"], weight: ["600","700","800"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Meridian Sourcing — Sourcing the world's wardrobe from Bangladesh",
  description: "A leading Bangladesh apparel buying house: full-service sourcing, merchandising, quality assurance and compliance — sketch to shipment.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body className="min-h-screen antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

Note: `Navbar`/`Footer` are created in Task 6; build will fail until then — that is expected and resolved within this plan. Proceed to Task 4 before building.

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat: add Meridian brand theme tokens, fonts, and global styles"
```

---

## Task 4: Central content module

**Files:**
- Create: `lib/content.ts`

- [ ] **Step 1: Write the content/data module**

```ts
export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const NAV: NavItem[] = [
  { label: "About Us", href: "/about", children: [
    { label: "Overview", href: "/about#overview" },
    { label: "Our Story", href: "/about#story" },
    { label: "Newsroom", href: "/about#newsroom" },
    { label: "Awards", href: "/about#awards" },
  ]},
  { label: "Sustainability & Compliance", href: "/sustainability", children: [
    { label: "Our Commitment", href: "/sustainability#commitment" },
    { label: "Environment", href: "/sustainability#environment" },
    { label: "Social", href: "/sustainability#social" },
    { label: "Supply Chain", href: "/sustainability#supply-chain" },
    { label: "Certifications", href: "/sustainability#certifications" },
    { label: "Reports", href: "/sustainability#reports" },
  ]},
  { label: "Capabilities", href: "/capabilities", children: [
    { label: "Sourcing", href: "/capabilities#sourcing" },
    { label: "Merchandising", href: "/capabilities#merchandising" },
    { label: "Quality Assurance", href: "/capabilities#qa" },
    { label: "Compliance & Logistics", href: "/capabilities#logistics" },
  ]},
  { label: "Innovation", href: "/innovation", children: [
    { label: "Digital Sourcing", href: "/innovation#digital" },
    { label: "Technology", href: "/innovation#technology" },
  ]},
  { label: "People", href: "/people", children: [
    { label: "Life at Meridian", href: "/people#life" },
    { label: "Culture", href: "/people#culture" },
    { label: "Careers", href: "/people#careers" },
  ]},
  { label: "Contact Us", href: "/contact" },
];

export const BRAND = {
  name: "Meridian Sourcing",
  tagline: "Sourcing the world's wardrobe from Bangladesh",
  kicker: "Bangladesh · Est. 1998",
  heroSub: "Full-service apparel sourcing, merchandising and quality assurance — sketch to shipment.",
};

export const STATS = [
  { value: 25, suffix: "+", label: "Years" },
  { value: 120, suffix: "+", label: "Partner factories" },
  { value: 8, suffix: "M", label: "Units / month" },
  { value: 30, suffix: "+", label: "Countries shipped" },
];

export const CLIENTS = ["NORTHWIND", "BRANDT & CO", "AURELIA", "VESTRA", "KESTREL", "LUMEN", "HOLLAND", "PARAGON"];

export const CAPABILITY_CARDS = [
  { title: "Knitwear", blurb: "T-shirts, polos, sportswear, loungewear.", image: "/images/cap-knit.jpg" },
  { title: "Woven", blurb: "Shirts, blouses, dresses, outerwear.", image: "/images/cap-woven.jpg" },
  { title: "Denim", blurb: "Jeans, jackets, washes and finishes.", image: "/images/cap-denim.jpg" },
  { title: "Sweater", blurb: "Jumpers, cardigans, fine to chunky gauge.", image: "/images/cap-sweater.jpg" },
  { title: "Workwear", blurb: "Uniforms, hi-vis, medical, corporate.", image: "/images/cap-workwear.jpg" },
];

export const SERVICES = [
  { id: "sourcing", title: "Sourcing", blurb: "Factory matching, costing and negotiation across a vetted partner network." },
  { id: "merchandising", title: "Merchandising", blurb: "Development, sampling and critical-path management from concept to bulk." },
  { id: "qa", title: "Quality Assurance", blurb: "Inline and final inspection to AQL, with full pre-shipment QC." },
  { id: "logistics", title: "Compliance & Logistics", blurb: "Social/technical audits, documentation, shipping and live tracking." },
];

export const PROCESS = ["Design", "Sampling", "Production", "Quality Control", "Shipping"];

export const CERTS = ["BSCI", "WRAP", "Sedex", "OEKO-TEX", "GOTS", "ISO 9001"];

export const HOME_MODULES = {
  intro: {
    heading: "Clothing the world, sourced with trust",
    body: "Since 1998, Meridian has connected global brands with Bangladesh's finest, most compliant manufacturers — a true one-stop sourcing partner from first sketch to final shipment.",
  },
  story: {
    kicker: "The Meridian Story", heading: "From a Dhaka desk to 30+ markets",
    body: "What began as one merchandiser's promise — honest, transparent sourcing — is today a buying house trusted by brands on five continents.",
    cta: "Read our story", href: "/about#story", image: "/images/story.jpg",
  },
  sustainability: {
    kicker: "Sustainability & Compliance", heading: "Beyond compliance",
    body: "Every partner factory is audited against BSCI, WRAP, Sedex and OEKO-TEX standards. Ethical, accountable, transparent — by default.",
    cta: "Our commitment", href: "/sustainability#commitment", image: "/images/sustainability.jpg",
  },
  innovation: {
    kicker: "Innovation", heading: "Sourcing, smarter",
    body: "Real-time order tracking, digital QA reporting and a live critical-path dashboard keep your collection on time and on standard.",
    cta: "See how", href: "/innovation#digital", image: "/images/innovation.jpg",
  },
  people: {
    kicker: "Our People", heading: "Powered by people who care",
    body: "Merchandisers, QA inspectors and compliance experts on the ground in Dhaka — your team in Bangladesh.",
  },
};
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: PASS (no type errors in `lib/content.ts`).

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat: add central content/data module"
```

---

## Task 5: UI primitives

**Files:**
- Create: `components/ui/Container.tsx`, `Button.tsx`, `Kicker.tsx`, `SectionHeading.tsx`, `Reveal.tsx`, `CountUp.tsx`
- Create: `lib/motion.ts`
- Test: `test/CountUp.test.tsx`

- [ ] **Step 1: Write `lib/motion.ts`**

```ts
import type { Variants } from "framer-motion";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
```

- [ ] **Step 2: Write `components/ui/Container.tsx`**

```tsx
export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 md:px-8 ${className}`}>{children}</div>;
}
```

- [ ] **Step 3: Write `components/ui/Button.tsx`**

```tsx
import Link from "next/link";

type Props = { href: string; children: React.ReactNode; variant?: "primary" | "outline"; className?: string };

export function Button({ href, children, variant = "primary", className = "" }: Props) {
  const base = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5";
  const styles = variant === "primary"
    ? "bg-gold text-navy hover:brightness-105"
    : "border border-white/50 text-white hover:bg-white/10";
  return <Link href={href} className={`${base} ${styles} ${className}`}>{children}</Link>;
}
```

- [ ] **Step 4: Write `components/ui/Kicker.tsx`**

```tsx
export function Kicker({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`text-xs font-semibold uppercase tracking-[0.2em] text-gold ${className}`}>{children}</span>;
}
```

- [ ] **Step 5: Write `components/ui/SectionHeading.tsx`**

```tsx
import { Kicker } from "./Kicker";

type Props = { kicker?: string; heading: string; subtitle?: string; light?: boolean; center?: boolean };

export function SectionHeading({ kicker, heading, subtitle, light, center }: Props) {
  return (
    <div className={center ? "text-center" : ""}>
      {kicker && <Kicker>{kicker}</Kicker>}
      <h2 className={`mt-3 text-3xl font-extrabold md:text-4xl ${light ? "text-white" : "text-navy"}`}>{heading}</h2>
      {subtitle && <p className={`mt-3 max-w-2xl text-base ${center ? "mx-auto" : ""} ${light ? "text-white/75" : "text-muted"}`}>{subtitle}</p>}
    </div>
  );
}
```

- [ ] **Step 6: Write `components/ui/Reveal.tsx`**

```tsx
"use client";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={fadeUp} initial="hidden"
      whileInView="show" viewport={{ once: true, margin: "-80px" }}>
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 7: Write the failing test `test/CountUp.test.tsx`**

```tsx
import { render, screen } from "@testing-library/react";
import { CountUp } from "@/components/ui/CountUp";

test("renders the final value and suffix", () => {
  render(<CountUp value={120} suffix="+" />);
  expect(screen.getByText(/120\+/)).toBeInTheDocument();
});
```

- [ ] **Step 8: Run test to verify it fails**

Run: `npx vitest run test/CountUp.test.tsx`
Expected: FAIL — cannot resolve `@/components/ui/CountUp`.

- [ ] **Step 9: Write `components/ui/CountUp.tsx`**

```tsx
"use client";
import { useEffect, useRef, useState } from "react";

export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [n, setN] = useState(value); // start at final value so SSR/tests show it
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) { setN(value); return; }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min((t - t0) / 1200, 1);
          setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        setN(0);
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return <span ref={ref}>{n}{suffix}</span>;
}
```

- [ ] **Step 10: Run test to verify it passes**

Run: `npx vitest run test/CountUp.test.tsx`
Expected: PASS.

- [ ] **Step 11: Commit**

```bash
git add -A && git commit -m "feat: add UI primitives (Container, Button, Kicker, SectionHeading, Reveal, CountUp)"
```

---

## Task 6: Navbar (mega-menu) and Footer

**Files:**
- Create: `components/layout/Navbar.tsx`, `components/layout/Footer.tsx`
- Test: `test/Navbar.test.tsx`

- [ ] **Step 1: Write the failing test `test/Navbar.test.tsx`**

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Navbar } from "@/components/layout/Navbar";

test("mobile menu toggles open and shows nav links", async () => {
  const user = userEvent.setup();
  render(<Navbar />);
  const toggle = screen.getByRole("button", { name: /open menu/i });
  await user.click(toggle);
  expect(screen.getByRole("button", { name: /close menu/i })).toBeInTheDocument();
  // a top-level nav label appears in the opened drawer
  expect(screen.getAllByText("Capabilities").length).toBeGreaterThan(0);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run test/Navbar.test.tsx`
Expected: FAIL — cannot resolve `@/components/layout/Navbar`.

- [ ] **Step 3: Write `components/layout/Navbar.tsx`**

```tsx
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV, BRAND } from "@/lib/content";
import { Container } from "@/components/ui/Container";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "bg-navy/95 backdrop-blur" : "bg-transparent"}`}>
      <Container className="flex items-center justify-between py-4">
        <Link href="/" className="text-lg font-extrabold tracking-wide text-white">
          MERIDIAN<span className="text-gold">.</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <div key={item.href} className="group relative">
              <Link href={item.href} className="text-sm font-medium text-white/85 hover:text-white">{item.label}</Link>
              {item.children && (
                <div className="invisible absolute left-1/2 top-full w-60 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  <div className="rounded-xl border border-white/10 bg-navy-deep p-2 shadow-xl">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} className="block rounded-lg px-3 py-2 text-sm text-white/75 hover:bg-white/5 hover:text-gold">{c.label}</Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <button className="text-white lg:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
          {open ? "✕" : "☰"}
        </button>
      </Container>

      {open && (
        <div className="lg:hidden">
          <nav className="max-h-[80vh] overflow-y-auto border-t border-white/10 bg-navy px-5 pb-8 pt-2">
            {NAV.map((item) => (
              <div key={item.href} className="border-b border-white/5 py-3">
                <Link href={item.href} onClick={() => setOpen(false)} className="block text-base font-semibold text-white">{item.label}</Link>
                {item.children && (
                  <div className="mt-2 flex flex-col gap-1 pl-3">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} onClick={() => setOpen(false)} className="text-sm text-white/70 hover:text-gold">{c.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run test/Navbar.test.tsx`
Expected: PASS.

- [ ] **Step 5: Write `components/layout/Footer.tsx`**

```tsx
import Link from "next/link";
import { NAV } from "@/lib/content";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="bg-navy-ink text-white/70">
      <Container className="grid grid-cols-2 gap-8 py-14 md:grid-cols-4 lg:grid-cols-6">
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <div className="text-lg font-extrabold text-white">MERIDIAN<span className="text-gold">.</span></div>
          <p className="mt-3 text-sm text-white/60">Sourcing the world's wardrobe from Bangladesh.</p>
        </div>
        {NAV.filter((n) => n.children).map((col) => (
          <div key={col.href}>
            <div className="text-xs font-semibold uppercase tracking-wider text-white">{col.label}</div>
            <ul className="mt-3 space-y-2">
              {col.children!.map((c) => (
                <li key={c.href}><Link href={c.href} className="text-sm hover:text-gold">{c.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 md:flex-row">
          <span>© 2026 Meridian Sourcing. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-gold">LinkedIn</Link>
            <Link href="#" className="hover:text-gold">Facebook</Link>
            <Link href="#" className="hover:text-gold">Terms</Link>
            <Link href="#" className="hover:text-gold">Cookie Policy</Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
```

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: add mega-menu Navbar with mobile drawer and Footer"
```

---

## Task 7: Placeholder assets + README

**Files:**
- Create: `public/README.md`
- Create: placeholder image/video references

- [ ] **Step 1: Add placeholder assets**

Create lightweight placeholders so the build works offline. Use solid-color SVGs saved as the referenced `.jpg` paths is not valid; instead reference real files. Run:
```bash
mkdir -p public/images public/video
# Generate simple placeholder JPEGs via ImageMagick if available, else create SVG placeholders:
for n in hero-poster story sustainability innovation cap-knit cap-woven cap-denim cap-sweater cap-workwear about-hero; do
  printf '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="100%%" height="100%%" fill="#1c3a5e"/><text x="50%%" y="50%%" fill="#c9a227" font-family="sans-serif" font-size="48" text-anchor="middle" dominant-baseline="middle">%s</text></svg>' "$n" > "public/images/$n.svg"
done
```
Update `lib/content.ts` image paths from `.jpg` to `.svg` to match (e.g., `/images/cap-knit.svg`). The hero video will use a poster image only until a real `.mp4` is added (see HeroVideo task — it tolerates a missing video source by showing the poster).

- [ ] **Step 2: Write `public/README.md`**

```md
# Asset swap guide

Placeholders here are royalty-free stand-ins. To use real assets:

- **Hero video:** add `public/video/hero.mp4` (1080p, ~10–20s loop, compressed < 6 MB).
  Update `HeroVideo` `src` if the filename differs. Keep `public/images/hero-poster.svg`
  (or replace with a `.jpg`) as the poster/reduced-motion fallback.
- **Section + capability images:** replace files in `public/images/` keeping the same names,
  or update paths in `lib/content.ts`.
- **Client logos:** currently rendered as text wordmarks in `ClientMarquee`. Swap for `<img>`
  logos in `public/images/clients/` when available.
```

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "chore: add placeholder assets and asset-swap README"
```

---

## Task 8: Home — HeroVideo with showreel modal

**Files:**
- Create: `components/home/HeroVideo.tsx`
- Test: `test/HeroVideo.test.tsx`

- [ ] **Step 1: Write the failing test `test/HeroVideo.test.tsx`**

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HeroVideo } from "@/components/home/HeroVideo";

test("opens and closes the showreel modal", async () => {
  const user = userEvent.setup();
  render(<HeroVideo />);
  expect(screen.queryByRole("dialog")).toBeNull();
  await user.click(screen.getByRole("button", { name: /watch film/i }));
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /close/i }));
  expect(screen.queryByRole("dialog")).toBeNull();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run test/HeroVideo.test.tsx`
Expected: FAIL — cannot resolve module.

- [ ] **Step 3: Write `components/home/HeroVideo.tsx`**

```tsx
"use client";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import { BRAND } from "@/lib/content";

export function HeroVideo() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
        autoPlay muted loop playsInline poster="/images/hero-poster.svg"
      >
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <img src="/images/hero-poster.svg" alt="" aria-hidden className="absolute inset-0 hidden h-full w-full object-cover motion-reduce:block" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/65 to-navy-deep/85" />

      <Container className="relative z-10 py-32 text-center">
        <Kicker>{BRAND.kicker}</Kicker>
        <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-extrabold leading-[1.05] text-white md:text-6xl">{BRAND.tagline}</h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-white/80 md:text-lg">{BRAND.heroSub}</p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Button href="/contact">Start Sourcing →</Button>
          <button onClick={() => setOpen(true)} aria-label="Watch film"
            className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-white/10">
            ▶ Watch film
          </button>
        </div>
      </Container>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="Meridian showreel"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-5" onClick={() => setOpen(false)}>
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setOpen(false)} aria-label="Close"
              className="absolute -top-10 right-0 text-2xl text-white/80 hover:text-white">✕</button>
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-navy-deep">
              <video className="h-full w-full" controls autoPlay playsInline poster="/images/hero-poster.svg">
                <source src="/video/hero.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run test/HeroVideo.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: add cinematic HeroVideo with showreel modal and reduced-motion fallback"
```

---

## Task 9: Home — StatsStrip, ClientMarquee, IntroBlock

**Files:**
- Create: `components/home/StatsStrip.tsx`, `ClientMarquee.tsx`, `IntroBlock.tsx`

- [ ] **Step 1: Write `components/home/StatsStrip.tsx`**

```tsx
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { STATS } from "@/lib/content";

export function StatsStrip() {
  return (
    <section className="bg-navy-deep py-12 text-white">
      <Container className="grid grid-cols-2 gap-8 md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <div className="text-4xl font-extrabold text-gold md:text-5xl"><CountUp value={s.value} suffix={s.suffix} /></div>
            <div className="mt-2 text-sm text-white/70">{s.label}</div>
          </div>
        ))}
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Write `components/home/ClientMarquee.tsx`**

```tsx
import { CLIENTS } from "@/lib/content";

export function ClientMarquee() {
  const row = [...CLIENTS, ...CLIENTS];
  return (
    <section className="border-b border-black/5 bg-white py-8">
      <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted/70">Trusted by global brands</p>
      <div className="group relative overflow-hidden">
        <div className="flex w-max gap-12 whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused]">
          {row.map((c, i) => (
            <span key={i} className="text-lg font-bold tracking-wide text-muted/60">{c}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Write `components/home/IntroBlock.tsx`**

```tsx
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { HOME_MODULES } from "@/lib/content";

export function IntroBlock() {
  const { heading, body } = HOME_MODULES.intro;
  return (
    <section className="bg-ivory py-24">
      <Container className="text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-3xl font-extrabold text-navy md:text-5xl">{heading}</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">{body}</p>
        </Reveal>
      </Container>
    </section>
  );
}
```

- [ ] **Step 4: Typecheck**

Run: `npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: add StatsStrip, ClientMarquee, and IntroBlock home sections"
```

---

## Task 10: Home — CapabilitiesCoverflow (3D slider)

**Files:**
- Create: `components/home/CapabilitiesCoverflow.tsx`

- [ ] **Step 1: Write `components/home/CapabilitiesCoverflow.tsx`**

```tsx
"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CAPABILITY_CARDS } from "@/lib/content";

export function CapabilitiesCoverflow() {
  return (
    <section className="bg-navy py-24">
      <Container>
        <SectionHeading center light kicker="Our Capabilities" heading="Built for every product category"
          subtitle="Knit, woven, denim, sweater and workwear — full-package development from a single trusted partner." />
      </Container>
      <div className="mt-12">
        <Swiper
          modules={[EffectCoverflow, Autoplay, Pagination]}
          effect="coverflow" grabCursor centeredSlides loop
          slidesPerView="auto"
          autoplay={{ delay: 2600, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          coverflowEffect={{ rotate: 38, stretch: 0, depth: 140, modifier: 1, slideShadows: true }}
        >
          {CAPABILITY_CARDS.map((c) => (
            <SwiperSlide key={c.title} className="!w-72 md:!w-80">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy-mid shadow-2xl">
                <img src={c.image} alt={c.title} className="h-72 w-full object-cover" />
                <div className="p-5">
                  <h3 className="text-xl font-bold text-white">{c.title}</h3>
                  <p className="mt-1 text-sm text-white/70">{c.blurb}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat: add 3D coverflow Capabilities slider"
```

---

## Task 11: Home — MediaTextModule + Story/Sustainability/Innovation/People/CTA

**Files:**
- Create: `components/home/MediaTextModule.tsx`, `StoryModule.tsx`, `SustainabilityModule.tsx`, `InnovationModule.tsx`, `PeopleModule.tsx`, `CtaBand.tsx`

- [ ] **Step 1: Write reusable `components/home/MediaTextModule.tsx`**

```tsx
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Kicker } from "@/components/ui/Kicker";

type Props = {
  kicker: string; heading: string; body: string; cta?: string; href?: string;
  image: string; reverse?: boolean; dark?: boolean;
};

export function MediaTextModule({ kicker, heading, body, cta, href, image, reverse, dark }: Props) {
  return (
    <section className={dark ? "bg-navy-deep py-24" : "bg-white py-24"}>
      <Container className={`grid items-center gap-10 md:grid-cols-2 ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}>
        <Reveal>
          <img src={image} alt={heading} className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" />
        </Reveal>
        <Reveal>
          <Kicker>{kicker}</Kicker>
          <h2 className={`mt-3 text-3xl font-extrabold md:text-4xl ${dark ? "text-white" : "text-navy"}`}>{heading}</h2>
          <p className={`mt-4 text-lg ${dark ? "text-white/75" : "text-muted"}`}>{body}</p>
          {cta && href && (
            <Link href={href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:gap-3 transition-all">
              {cta} →
            </Link>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Write the four wrapper modules**

`components/home/StoryModule.tsx`:
```tsx
import { MediaTextModule } from "./MediaTextModule";
import { HOME_MODULES } from "@/lib/content";
export function StoryModule() { return <MediaTextModule {...HOME_MODULES.story} />; }
```

`components/home/SustainabilityModule.tsx`:
```tsx
import { MediaTextModule } from "./MediaTextModule";
import { HOME_MODULES } from "@/lib/content";
export function SustainabilityModule() { return <MediaTextModule {...HOME_MODULES.sustainability} reverse dark />; }
```

`components/home/InnovationModule.tsx`:
```tsx
import { MediaTextModule } from "./MediaTextModule";
import { HOME_MODULES } from "@/lib/content";
export function InnovationModule() { return <MediaTextModule {...HOME_MODULES.innovation} />; }
```

`components/home/PeopleModule.tsx`:
```tsx
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HOME_MODULES } from "@/lib/content";
export function PeopleModule() {
  const { kicker, heading, body } = HOME_MODULES.people;
  return (
    <section className="bg-navy py-24">
      <Container>
        <Reveal><SectionHeading center light kicker={kicker} heading={heading} subtitle={body} /></Reveal>
      </Container>
    </section>
  );
}
```

- [ ] **Step 3: Write `components/home/CtaBand.tsx`**

```tsx
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function CtaBand() {
  return (
    <section className="border-t border-gold/30 bg-gradient-to-br from-navy-mid to-navy py-20 text-center">
      <Container>
        <h2 className="text-3xl font-extrabold text-white md:text-4xl">Ready to build your collection?</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/75">Tell us what you're making. We'll show you how Meridian sources it.</p>
        <div className="mt-8 flex justify-center"><Button href="/contact">Contact Meridian →</Button></div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 4: Typecheck**

Run: `npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: add media/text home modules (Story, Sustainability, Innovation, People) and CTA band"
```

---

## Task 12: Compose the Home page

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Write `app/page.tsx`**

```tsx
import { HeroVideo } from "@/components/home/HeroVideo";
import { StatsStrip } from "@/components/home/StatsStrip";
import { ClientMarquee } from "@/components/home/ClientMarquee";
import { IntroBlock } from "@/components/home/IntroBlock";
import { CapabilitiesCoverflow } from "@/components/home/CapabilitiesCoverflow";
import { StoryModule } from "@/components/home/StoryModule";
import { SustainabilityModule } from "@/components/home/SustainabilityModule";
import { InnovationModule } from "@/components/home/InnovationModule";
import { PeopleModule } from "@/components/home/PeopleModule";
import { CtaBand } from "@/components/home/CtaBand";

export default function Home() {
  return (
    <>
      <HeroVideo />
      <StatsStrip />
      <ClientMarquee />
      <IntroBlock />
      <CapabilitiesCoverflow />
      <StoryModule />
      <SustainabilityModule />
      <InnovationModule />
      <PeopleModule />
      <CtaBand />
    </>
  );
}
```

- [ ] **Step 2: Build the site**

Run: `npm run build`
Expected: PASS — `/` compiles. Fix any import/type errors before continuing.

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat: compose Home page from all modules"
```

---

## Task 13: PageHero + inner pages (About, Sustainability, Capabilities, Innovation, People)

**Files:**
- Create: `components/ui/PageHero.tsx`
- Create: `app/about/page.tsx`, `app/sustainability/page.tsx`, `app/capabilities/page.tsx`, `app/innovation/page.tsx`, `app/people/page.tsx`

- [ ] **Step 1: Write `components/ui/PageHero.tsx`**

```tsx
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

export function PageHero({ kicker, title, subtitle }: { kicker: string; title: string; subtitle?: string }) {
  return (
    <section className="bg-navy pt-36 pb-20">
      <Container>
        <Kicker>{kicker}</Kicker>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold text-white md:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-white/75">{subtitle}</p>}
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Write `app/about/page.tsx`**

```tsx
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { STATS } from "@/lib/content";
import { CountUp } from "@/components/ui/CountUp";

export const metadata: Metadata = { title: "About Us — Meridian Sourcing" };

export default function About() {
  return (
    <>
      <PageHero kicker="About Us" title="A buying house built on trust" subtitle="Since 1998, connecting global brands with Bangladesh's most capable, compliant manufacturers." />
      <section id="overview" className="bg-white py-20">
        <Container className="grid gap-10 md:grid-cols-2">
          <Reveal><img src="/images/about-hero.svg" alt="Meridian team" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" /></Reveal>
          <Reveal>
            <SectionHeading kicker="Overview" heading="Your team in Bangladesh" />
            <p className="mt-4 text-lg text-muted">Meridian is a full-service buying house: sourcing, merchandising, sampling, quality assurance, compliance and logistics under one roof. We act as your eyes, hands and conscience on the ground.</p>
          </Reveal>
        </Container>
      </section>
      <section id="story" className="bg-ivory py-20">
        <Container>
          <SectionHeading kicker="Our Story" heading="From a Dhaka desk to 30+ markets" />
          <p className="mt-4 max-w-3xl text-lg text-muted">What began as one merchandiser's promise — honest, transparent sourcing — is today a buying house trusted by brands on five continents. Our founder's principle still governs every order: tell the truth, inspect everything, deliver on time.</p>
        </Container>
      </section>
      <section id="newsroom" className="bg-white py-20">
        <Container>
          <SectionHeading kicker="Newsroom" heading="Latest from Meridian" />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {["New denim washing partner onboarded","Meridian passes annual Sedex audit","Opening a Chattogram liaison office"].map((t) => (
              <Reveal key={t}><article className="rounded-2xl border border-black/5 bg-ivory p-6"><div className="text-xs font-semibold uppercase tracking-wider text-gold">2026</div><h3 className="mt-2 text-lg font-bold text-navy">{t}</h3></article></Reveal>
            ))}
          </div>
        </Container>
      </section>
      <section id="awards" className="bg-navy-deep py-20 text-white">
        <Container className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center"><div className="text-4xl font-extrabold text-gold"><CountUp value={s.value} suffix={s.suffix} /></div><div className="mt-2 text-sm text-white/70">{s.label}</div></div>
          ))}
        </Container>
      </section>
    </>
  );
}
```

- [ ] **Step 3: Write `app/sustainability/page.tsx`**

```tsx
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CERTS } from "@/lib/content";

export const metadata: Metadata = { title: "Sustainability & Compliance — Meridian Sourcing" };

const SECTIONS = [
  { id: "commitment", k: "Our Commitment", h: "Beyond compliance", b: "Compliance is the floor, not the ceiling. We hold partner factories to standards that protect workers and the planet." },
  { id: "environment", k: "Environment", h: "Lower-impact production", b: "Water-saving washes, energy audits and responsible chemical management across our partner network." },
  { id: "social", k: "Social", h: "Worker wellbeing first", b: "Fair wages, safe buildings and grievance mechanisms — verified by independent audits." },
  { id: "supply-chain", k: "Supply Chain", h: "Full traceability", b: "Mill-to-shipment transparency so you always know where your garments come from." },
];

export default function Sustainability() {
  return (
    <>
      <PageHero kicker="Sustainability & Compliance" title="Ethical, audited, accountable" subtitle="Every partner factory is held to BSCI, WRAP, Sedex and OEKO-TEX standards." />
      {SECTIONS.map((s, i) => (
        <section key={s.id} id={s.id} className={i % 2 ? "bg-ivory py-20" : "bg-white py-20"}>
          <Container><Reveal><SectionHeading kicker={s.k} heading={s.h} subtitle={s.b} /></Reveal></Container>
        </section>
      ))}
      <section id="certifications" className="bg-navy py-20 text-white">
        <Container>
          <SectionHeading center light kicker="Certifications" heading="Standards we hold partners to" />
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {CERTS.map((c) => (<span key={c} className="rounded-xl border border-white/15 bg-navy-mid px-6 py-4 text-lg font-bold text-gold">{c}</span>))}
          </div>
        </Container>
      </section>
      <section id="reports" className="bg-white py-20">
        <Container><SectionHeading kicker="Reports" heading="Download our reports" subtitle="Annual sustainability and compliance reports (sample placeholders)." />
          <ul className="mt-6 space-y-3">
            {["Sustainability Report 2025","Code of Conduct","Compliance Summary 2025"].map((r) => (<li key={r}><a href="#" className="text-navy underline-offset-4 hover:text-gold hover:underline">{r} (PDF)</a></li>))}
          </ul>
        </Container>
      </section>
    </>
  );
}
```

- [ ] **Step 4: Write `app/capabilities/page.tsx`**

```tsx
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICES, PROCESS, CAPABILITY_CARDS } from "@/lib/content";

export const metadata: Metadata = { title: "Capabilities — Meridian Sourcing" };

export default function Capabilities() {
  return (
    <>
      <PageHero kicker="Capabilities" title="Full-package sourcing, end to end" subtitle="From factory selection to final shipment — one accountable partner." />
      {SERVICES.map((s, i) => (
        <section key={s.id} id={s.id} className={i % 2 ? "bg-ivory py-20" : "bg-white py-20"}>
          <Container><Reveal><SectionHeading kicker="Capability" heading={s.title} subtitle={s.blurb} /></Reveal></Container>
        </section>
      ))}
      <section className="bg-navy py-20 text-white">
        <Container>
          <SectionHeading center light kicker="How we work" heading="From design to delivery in five steps" />
          <ol className="mt-10 grid gap-4 md:grid-cols-5">
            {PROCESS.map((p, i) => (
              <li key={p} className="rounded-2xl border border-white/10 bg-navy-mid p-5 text-center">
                <div className="text-2xl font-extrabold text-gold">{i + 1}</div><div className="mt-2 text-sm font-semibold">{p}</div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <section className="bg-white py-20">
        <Container>
          <SectionHeading kicker="Product categories" heading="What we make" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITY_CARDS.map((c) => (
              <Reveal key={c.title}><div className="overflow-hidden rounded-2xl border border-black/5 shadow"><img src={c.image} alt={c.title} className="h-56 w-full object-cover" /><div className="p-5"><h3 className="text-lg font-bold text-navy">{c.title}</h3><p className="mt-1 text-sm text-muted">{c.blurb}</p></div></div></Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
```

- [ ] **Step 5: Write `app/innovation/page.tsx`**

```tsx
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = { title: "Innovation — Meridian Sourcing" };

const ITEMS = [
  { id: "digital", k: "Digital Sourcing", h: "A live critical-path dashboard", b: "Track every order from sampling to shipment in real time, with automatic alerts when a milestone slips." },
  { id: "technology", k: "Technology", h: "Digital QA, fewer surprises", b: "Inspectors log defects on tablets against AQL; you see photographic QA reports the same day." },
];

export default function Innovation() {
  return (
    <>
      <PageHero kicker="Innovation" title="Sourcing, smarter" subtitle="Technology that makes a buying house faster, clearer and more accountable." />
      {ITEMS.map((s, i) => (
        <section key={s.id} id={s.id} className={i % 2 ? "bg-ivory py-20" : "bg-white py-20"}>
          <Container><Reveal><SectionHeading kicker={s.k} heading={s.h} subtitle={s.b} /></Reveal></Container>
        </section>
      ))}
    </>
  );
}
```

- [ ] **Step 6: Write `app/people/page.tsx`**

```tsx
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "People & Careers — Meridian Sourcing" };

const ROLES = ["Senior Merchandiser — Knitwear","QA Inspector — Woven","Compliance Officer","Sourcing Coordinator"];

export default function People() {
  return (
    <>
      <PageHero kicker="People" title="Powered by people who care" subtitle="Merchandisers, QA inspectors and compliance experts on the ground in Dhaka." />
      <section id="life" className="bg-white py-20"><Container><Reveal><SectionHeading kicker="Life at Meridian" heading="Your team in Bangladesh" subtitle="A multinational, multidisciplinary team that treats your order like their own." /></Reveal></Container></section>
      <section id="culture" className="bg-ivory py-20"><Container><Reveal><SectionHeading kicker="Culture" heading="Honest, rigorous, kind" subtitle="We hire for integrity and train for excellence." /></Reveal></Container></section>
      <section id="careers" className="bg-navy py-20 text-white">
        <Container>
          <SectionHeading center light kicker="Careers" heading="Open roles" />
          <ul className="mx-auto mt-8 max-w-xl space-y-3">
            {ROLES.map((r) => (<li key={r} className="flex items-center justify-between rounded-xl border border-white/10 bg-navy-mid px-5 py-4"><span>{r}</span><span className="text-gold">Apply →</span></li>))}
          </ul>
          <div className="mt-10 flex justify-center"><Button href="/contact">Join Us →</Button></div>
        </Container>
      </section>
    </>
  );
}
```

- [ ] **Step 7: Build**

Run: `npm run build`
Expected: PASS — all five routes compile.

- [ ] **Step 8: Commit**

```bash
git add -A && git commit -m "feat: add About, Sustainability, Capabilities, Innovation, and People pages"
```

---

## Task 14: Contact page + ContactForm (UI only)

**Files:**
- Create: `components/contact/ContactForm.tsx`, `app/contact/page.tsx`
- Test: `test/ContactForm.test.tsx`

- [ ] **Step 1: Write the failing test `test/ContactForm.test.tsx`**

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "@/components/contact/ContactForm";

test("shows validation errors when submitting empty, then success when filled", async () => {
  const user = userEvent.setup();
  render(<ContactForm />);
  await user.click(screen.getByRole("button", { name: /send inquiry/i }));
  expect(await screen.findByText(/please enter your name/i)).toBeInTheDocument();

  await user.type(screen.getByLabelText(/name/i), "Jane Buyer");
  await user.type(screen.getByLabelText(/email/i), "jane@brand.com");
  await user.type(screen.getByLabelText(/message/i), "We need 20k polos.");
  await user.click(screen.getByRole("button", { name: /send inquiry/i }));
  expect(await screen.findByText(/thank you/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run test/ContactForm.test.tsx`
Expected: FAIL — cannot resolve module.

- [ ] **Step 3: Write `components/contact/ContactForm.tsx`**

```tsx
"use client";
import { useState } from "react";

type Errors = { name?: string; email?: string; message?: string };

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const next: Errors = {};
    if (!name) next.name = "Please enter your name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) next.email = "Please enter a valid email.";
    if (!message) next.message = "Please enter a message.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-gold/30 bg-ivory p-10 text-center">
        <h3 className="text-2xl font-extrabold text-navy">Thank you</h3>
        <p className="mt-2 text-muted">Your inquiry has been received. A Meridian merchandiser will reply within one business day.</p>
      </div>
    );
  }

  const field = "mt-1 w-full rounded-lg border border-black/10 bg-white px-4 py-3 text-navy outline-none focus:border-gold";
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="name" className="text-sm font-semibold text-navy">Name</label>
        <input id="name" name="name" className={field} />
        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="company" className="text-sm font-semibold text-navy">Company</label>
          <input id="company" name="company" className={field} />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-navy">Email</label>
          <input id="email" name="email" type="email" className={field} />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="country" className="text-sm font-semibold text-navy">Country</label>
          <input id="country" name="country" className={field} />
        </div>
        <div>
          <label htmlFor="interest" className="text-sm font-semibold text-navy">Interest</label>
          <select id="interest" name="interest" className={field}>
            <option>Knitwear</option><option>Woven</option><option>Denim</option><option>Sweater</option><option>Workwear</option><option>Other</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-semibold text-navy">Message</label>
        <textarea id="message" name="message" rows={5} className={field} />
        {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
      </div>
      <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-semibold text-navy transition-transform hover:-translate-y-0.5">Send inquiry →</button>
    </form>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run test/ContactForm.test.tsx`
Expected: PASS.

- [ ] **Step 5: Write `app/contact/page.tsx`**

```tsx
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = { title: "Contact — Meridian Sourcing" };

export default function Contact() {
  return (
    <>
      <PageHero kicker="Contact Us" title="Let's build your collection" subtitle="Tell us what you're making — a merchandiser replies within one business day." />
      <section className="bg-white py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <ContactForm />
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-navy">Dhaka Head Office</h3>
              <p className="mt-2 text-muted">House 12, Road 7, Banani, Dhaka 1213, Bangladesh<br />+880 2 9000 000 · hello@meridiansourcing.com</p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-navy">Liaison Office</h3>
              <p className="mt-2 text-muted">Chattogram, Bangladesh</p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-black/5">
              <iframe title="Map" className="h-72 w-full" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=90.30%2C23.70%2C90.45%2C23.83&layer=mapnik" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
```

- [ ] **Step 6: Build**

Run: `npm run build`
Expected: PASS — `/contact` compiles.

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat: add Contact page with validated UI-only inquiry form"
```

---

## Task 15: Final verification pass

**Files:** none (verification only)

- [ ] **Step 1: Run the full test suite**

Run: `npm test`
Expected: PASS — CountUp, Navbar, HeroVideo, ContactForm tests green.

- [ ] **Step 2: Lint**

Run: `npm run lint`
Expected: PASS (no errors). Fix any warnings that are errors.

- [ ] **Step 3: Production build**

Run: `npm run build`
Expected: PASS — all 7 routes (`/`, `/about`, `/sustainability`, `/capabilities`, `/innovation`, `/people`, `/contact`) listed.

- [ ] **Step 4: Manual smoke test**

Run: `npm run dev` and open http://localhost:3000. Verify:
- Navbar transparent over hero, turns solid navy on scroll; mega-menu dropdowns work; mobile drawer opens/closes.
- Hero shows poster (video plays if `hero.mp4` present); "Watch film" opens/closes modal; Esc closes it.
- Stats count up on scroll; client marquee scrolls and pauses on hover.
- Capabilities coverflow is draggable and autoplays with 3D tilt.
- Story/Sustainability/Innovation modules reveal on scroll; Sustainability is reversed/dark.
- All 6 inner pages render with PageHero and anchored sections; footer links resolve.
- Contact form: empty submit shows errors; valid submit shows success state.
- Toggle OS "reduce motion" → hero shows static poster, counters show final values, marquee static.

- [ ] **Step 5: Commit any fixes**

```bash
git add -A && git commit -m "chore: final verification fixes"
```

---

## Self-Review Notes (spec coverage)

- Brand/palette/typography → Tasks 3, 5. ✓
- TAL-mirrored IA + mega-menu + footer mirror → Tasks 4, 6. ✓
- Cinematic auto-play video hero + showreel modal + reduced-motion fallback → Task 8. ✓
- 3D coverflow in Capabilities → Task 10. ✓
- Stats count-up, client marquee, intro, alternating modules, CTA → Tasks 9, 11, 12. ✓
- All 7 routes → Tasks 12–14. ✓
- Contact form UI-only with validation + success → Task 14. ✓
- Accessibility (keyboard nav, Esc modal, reduced motion, alt text) → Tasks 6, 8, 15. ✓
- Central content module for easy swap + asset README → Tasks 4, 7. ✓
- Testing/verification gate → Tasks 5,6,8,14,15. ✓
- frontend-design / ui-ux-pro-max polish → applied during execution of Tasks 8–14.

**Open item carried from spec:** final font pairing and specific stock video/images are chosen during execution; defaults (Inter/Inter Tight, SVG placeholders + optional `hero.mp4`) keep the build green meanwhile.
```
