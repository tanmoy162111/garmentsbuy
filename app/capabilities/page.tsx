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
