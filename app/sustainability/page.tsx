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
            {["Sustainability Report 2025", "Code of Conduct", "Compliance Summary 2025"].map((r) => (<li key={r}><a href="#" className="text-navy underline-offset-4 hover:text-gold hover:underline">{r} (PDF)</a></li>))}
          </ul>
        </Container>
      </section>
    </>
  );
}
