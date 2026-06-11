# Design

> Visual system for Meridian Sourcing. Captured from `app/globals.css` (`@theme`),
> `app/layout.tsx` (fonts), and the component layer. Tailwind v4, CSS-first — tokens
> live in the `@theme` block and become utility classes (`bg-navy`, `text-gold`, …).
> There is no `tailwind.config.js`.

## Theme

Single light-mode theme, locked at the page level (`:root { color-scheme: light }`).
The page does not invert section-to-section; dark sections are deep-navy panels within
one light document, not a theme switch. Mood: editorial, premium, trust-first — deep
navy authority with a restrained gold accent on warm-neutral paper.

## Color Palette

One accent (gold) over a navy + warm-neutral base. Color-consistency is locked: gold
is the only accent across the whole site; do not introduce a second accent hue.

| Token | Value | Role |
|---|---|---|
| `--color-navy` | `#0f2440` | Primary brand / default text on light, base for dark sections |
| `--color-navy-deep` | `#0c1d33` | Darker panels, stats strip, dropdown surfaces |
| `--color-navy-ink` | `#0a1726` | Deepest panel (editorial bands) |
| `--color-navy-mid` | `#1c3a5e` | Cards/tiles on dark, gradient partner |
| `--color-gold` | `#c9a227` | **Sole accent** — CTAs, kickers, links, stat figures |
| `--color-ivory` | `#fbfaf8` | Page background (warm near-white) |
| `--color-sand` | `#f3efe7` | Secondary warm neutral surface |
| `--color-muted` | `#56627a` | Body/secondary text on light |

Conventions: text on dark uses `text-white` / `text-white/75` / `text-white/70`.
Shadows are used sparingly and only where elevation maps to real hierarchy (media
cards, capability tiles, dropdowns). Gold accent saturation is intentionally muted
(brass, not neon) to read premium rather than promotional.

## Typography

Loaded via `next/font/google` in `layout.tsx`, bound to CSS font variables.

- **Display** (`--font-display`): **Inter Tight** (weights 600/700/800). Headings
  (`h1,h2,h3`) with `letter-spacing: -0.02em`. Used at `font-extrabold`.
- **Body** (`--font-body`): **Inter**. Default body, muted color, relaxed measure.
- **Scale in use:** hero `text-4xl md:text-6xl leading-[1.05]`; section H2
  `text-3xl md:text-4xl` (editorial sections may go to `md:text-5xl`); body
  `text-base`/`text-lg`; constrain prose to a comfortable measure (~`max-w-2xl`).
- **Eyebrows / kickers** (`Kicker`): `text-xs font-semibold uppercase tracking-[0.2em]
  text-gold`. **Use sparingly** — max ~1 per 3 sections on a page (see Layout). On
  inner pages, kickers double as section-anchor wayfinding labels and may appear more
  often for that functional reason.

> Note: Inter is a deliberate, retained choice for this B2B register (neutral,
> legible, trustworthy). A future "elevate" pass could move display to a more
> distinctive grotesk; not in scope today.

## Iconography

**Phosphor** (`@phosphor-icons/react`, SSR entry `/dist/ssr`) is the single icon
family. No Unicode glyphs as icons (no `▶ ✕ ☰ →`) and no hand-rolled SVG icon paths.
Standardize `weight="bold"`; size ~16 for inline arrows, ~20 for controls. One family
only.

## Components

- **Button** (`components/ui/Button.tsx`): pill (`rounded-full`), `primary`
  (gold bg / navy text) or `outline` (white border on dark). Tactile hover
  (`-translate-y-0.5`). Trailing `ArrowRight` icon where a forward action is implied.
- **Kicker / SectionHeading / PageHero**: shared heading primitives; PageHero is the
  navy top band on inner routes.
- **Reveal**: scroll-triggered fade-up (Framer Motion, `viewport once`); variants in
  `lib/motion.ts` (`fadeUp`, `stagger`).
- **MediaTextModule**: two-column image + text split (optional `reverse`, `dark`);
  optional kicker.
- **Cards/tiles**: rounded-2xl, hairline border on dark (`border-white/10`), shadow
  only where elevation is meaningful.

## Layout

- **Container**: centered max-width wrapper with consistent gutters (`components/ui/Container.tsx`).
- **Section rhythm**: vertical `py-24` (editorial bands `py-28`); alternating
  `bg-ivory` / `bg-white` / `bg-navy*` panels for cadence within one light theme.
- **Grid over flex-math**; declare mobile collapse per section.
- **Composition discipline (taste rules enforced on the home page):**
  - **Eyebrow restraint:** ≤ ~1 kicker per 3 sections. Home keeps kickers on Hero,
    Capabilities, People only.
  - **No 3 consecutive image+text splits.** A non-split editorial band breaks any run
    (e.g. the Sustainability "Beyond compliance" credential band sits between the
    Story and Innovation media splits).
  - **Layout-family variety:** video hero → stat strip → marquee → centered statement
    → coverflow → media split → editorial band → media split → centered heading → CTA
    band. No layout family repeats back-to-back.
  - Prefer asymmetric/left-aligned editorial composition over relentless centering.

## Motion

Framer Motion + Swiper. Restrained by brand mandate (anti "overdesigned agency"):
scroll-reveal fade-ups, one capabilities coverflow, one client marquee, subtle hover
lifts. No scroll-hijacking, pinning, or decorative perpetual motion. All motion
disabled under `prefers-reduced-motion`.
