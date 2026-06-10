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
