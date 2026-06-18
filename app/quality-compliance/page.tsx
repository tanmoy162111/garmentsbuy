import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { QUALITY_ASSURANCE, COMPLIANCE, LEGAL_ETHICAL } from "@/lib/content";

export const metadata: Metadata = { title: "Quality & Compliance — Woolberry Tex" };

export default function QualityCompliance() {
  return (
    <>
      <PageHero
        kicker="Quality & Compliance"
        title="Inspected at every stage"
        subtitle="Strict quality control and ethical, compliant manufacturing across our partner network."
      />

      <section id="quality-assurance" className="bg-white py-20">
        <Container className="grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <img src="/images/sustainability.jpg" alt="Quality inspection at Woolberry Tex" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" />
          </Reveal>
          <Reveal>
            <SectionHeading kicker="Quality Assurance" heading="Quality, controlled" />
            {QUALITY_ASSURANCE.map((p) => (
              <p key={p} className="mt-4 text-lg text-muted">{p}</p>
            ))}
          </Reveal>
        </Container>
      </section>

      <section id="compliance" className="bg-taupe py-20 text-cream">
        <Container>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Compliance & Sustainability</span>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-light leading-[1.15] md:text-4xl">{COMPLIANCE.heading}</h2>
          <ul className="mt-8 grid gap-x-10 gap-y-4 md:grid-cols-2">
            {COMPLIANCE.items.map((c) => (
              <Reveal key={c}>
                <li className="flex gap-3 text-cream/90"><span className="text-gold" aria-hidden>—</span>{c}</li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section id="legal-ethical" className="bg-cream py-20">
        <Container>
          <SectionHeading kicker="Legal & Ethical Business Practices" heading="Doing business the right way" />
          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {LEGAL_ETHICAL.map((l) => (
              <Reveal key={l}>
                <li className="flex gap-3 font-semibold text-taupe-deep"><span className="text-gold" aria-hidden>—</span>{l}</li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
