import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { STATS, HOME_MODULES } from "@/lib/content";

// Asymmetric 4/8 split: a small serif claim on the left, four left-aligned
// figures on the right. Hairline left-borders group the data — no cards.
export function StatsStrip() {
  const { kicker, heading } = HOME_MODULES.stats;
  return (
    <section className="border-y border-ink/10 bg-sand/60">
      <Container className="py-16 md:py-24">
        <div className="md:grid md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">{kicker}</span>
            <h2 className="mt-4 max-w-xs text-2xl font-light leading-snug text-ink md:text-3xl">{heading}</h2>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-12 md:col-span-8 md:mt-0">
            {STATS.map((s) => (
              <div key={s.label} className="border-l border-ink/15 pl-5">
                <div className="font-display text-5xl font-light text-ink md:text-6xl">
                  <CountUp value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
