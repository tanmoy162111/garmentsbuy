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
          <p className="mt-4 max-w-3xl text-lg text-muted">What began as one merchandiser&apos;s promise — honest, transparent sourcing — is today a buying house trusted by brands on five continents. Our founder&apos;s principle still governs every order: tell the truth, inspect everything, deliver on time.</p>
        </Container>
      </section>
      <section id="newsroom" className="bg-white py-20">
        <Container>
          <SectionHeading kicker="Newsroom" heading="Latest from Meridian" />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {["New denim washing partner onboarded", "Meridian passes annual Sedex audit", "Opening a Chattogram liaison office"].map((t) => (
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
