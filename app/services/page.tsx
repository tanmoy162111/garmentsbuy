import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICES, SERVICES_INTRO, BUYER_SUPPORT, PRODUCT_DEVELOPMENT, PRODUCTION_MANAGEMENT } from "@/lib/content";

export const metadata: Metadata = { title: "Services — Woolberry Tex" };

export default function Services() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="Complete apparel export support"
        subtitle={SERVICES_INTRO}
      />

      <section id="services" className="bg-white py-20">
        <Container>
          <SectionHeading kicker="Our Services" heading="End-to-end sourcing services" />
          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <Reveal key={s}>
                <li className="flex gap-3 font-semibold text-taupe-deep">
                  <span className="text-gold" aria-hidden>—</span>
                  {s}
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section id="buyer-support" className="bg-cream py-20">
        <Container>
          <SectionHeading kicker="Global Buyer Support" heading="A smooth, hassle-free experience" />
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {BUYER_SUPPORT.map((b) => (
              <Reveal key={b.title}>
                <article className="h-full rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
                  <h3 className="font-display text-lg text-taupe-deep">{b.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{b.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="product-development" className="bg-white py-20">
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <SectionHeading kicker="Product Development & Sampling" heading="From concept to approved sample" />
            <ul className="mt-8 space-y-3">
              {PRODUCT_DEVELOPMENT.map((p) => (
                <Reveal key={p}>
                  <li className="flex gap-3 text-muted"><span className="text-gold" aria-hidden>—</span>{p}</li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div id="production-management">
            <SectionHeading kicker="Production Management" heading="Controlled, monitored, on time" />
            <ul className="mt-8 space-y-3">
              {PRODUCTION_MANAGEMENT.map((p) => (
                <Reveal key={p}>
                  <li className="flex gap-3 text-muted"><span className="text-gold" aria-hidden>—</span>{p}</li>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
