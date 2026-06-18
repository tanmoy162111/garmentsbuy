import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ABOUT_US, BANGLADESH_INDUSTRY, CORE_VALUES, MISSION, VISION, PROMISE } from "@/lib/content";

export const metadata: Metadata = { title: "About Us — Woolberry Tex" };

export default function About() {
  return (
    <>
      <PageHero
        kicker="About Us"
        title="A buying house built on trust"
        subtitle="A leading apparel sourcing and buying house in Bangladesh, serving international buyers worldwide."
      />

      <section id="overview" className="bg-white py-20">
        <Container className="grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <img src="/images/people.jpg" alt="Woolberry Tex apparel" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" />
          </Reveal>
          <Reveal>
            <SectionHeading kicker="Overview" heading="About us" />
            {ABOUT_US.map((p) => (
              <p key={p} className="mt-4 text-lg text-muted">{p}</p>
            ))}
          </Reveal>
        </Container>
      </section>

      <section id="bangladesh-industry" className="bg-cream py-20">
        <Container className="grid items-center gap-10 md:grid-cols-2">
          <Reveal className="md:order-2">
            <img src="/images/story.jpg" alt="Garment manufacturing in Bangladesh" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" />
          </Reveal>
          <Reveal className="md:order-1">
            <SectionHeading kicker="Context" heading="Bangladesh garment industry" />
            {BANGLADESH_INDUSTRY.map((p) => (
              <p key={p} className="mt-4 text-lg text-muted">{p}</p>
            ))}
          </Reveal>
        </Container>
      </section>

      <section id="values" className="bg-white py-20">
        <Container>
          <SectionHeading kicker="What guides us" heading="Our core values" />
          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((v) => (
              <Reveal key={v}>
                <li className="flex gap-3 font-semibold text-taupe-deep">
                  <span className="text-gold" aria-hidden>—</span>
                  {v}
                </li>
              </Reveal>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl text-lg italic text-muted">&ldquo;{PROMISE}&rdquo;</p>
        </Container>
      </section>

      <section id="mission-vision" className="bg-taupe py-20 text-cream">
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="font-display text-2xl text-gold">Mission</h3>
            <p className="mt-4 text-cream/90">{MISSION}</p>
          </div>
          <div>
            <h3 className="font-display text-2xl text-gold">Vision</h3>
            <p className="mt-4 text-cream/90">{VISION}</p>
          </div>
        </Container>
      </section>
    </>
  );
}
