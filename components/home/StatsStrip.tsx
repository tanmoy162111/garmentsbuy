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
