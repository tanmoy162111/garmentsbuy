import { Container } from "@/components/ui/Container";
import { BrandBadge } from "@/components/ui/BrandBadge";
import { BRAND } from "@/lib/content";

// Full-bleed autoplay video hero. No overlay controls or modal — the moving
// fabric IS the hero. Under prefers-reduced-motion the video is swapped for the
// poster still via CSS (motion-reduce variants), so no client JS is needed.
// Composition is bottom-left anchored: kicker rule, headline, then the subline
// and scroll cue facing each other across the baseline.
export function HeroVideo() {
  return (
    <section className="relative flex min-h-[100dvh] items-end overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero-poster.jpg"
      >
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <img
        src="/images/hero-poster.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 hidden h-full w-full object-cover motion-reduce:block"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-ink/85 via-navy/40 to-navy/30" />

      <BrandBadge
        tone="light"
        size={150}
        className="absolute right-6 top-28 z-10 hidden md:inline-flex lg:right-12"
      />

      <Container className="relative z-10 pb-20 pt-44 md:pb-24">
        <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.26em] text-ivory/75">
          <span className="h-px w-12 bg-gold" aria-hidden />
          {BRAND.kicker}
        </p>
        <h1 className="mt-6 max-w-3xl text-balance text-5xl font-light leading-[1.05] text-ivory md:text-7xl">
          {BRAND.tagline}
        </h1>
        <div className="mt-10 flex items-end justify-between gap-10">
          <p className="max-w-md text-base leading-relaxed text-ivory/80 md:text-lg">
            {BRAND.heroSub}
          </p>
          <div className="hidden items-center gap-4 pb-1 md:flex" aria-hidden>
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-ivory/55">Scroll</span>
            <span className="block h-14 w-px overflow-hidden bg-ivory/25">
              <span className="block h-1/2 w-full bg-gold animate-scrollcue" />
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
