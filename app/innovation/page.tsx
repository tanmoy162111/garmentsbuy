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
