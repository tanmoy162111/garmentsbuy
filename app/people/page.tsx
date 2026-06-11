import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = { title: "People & Careers — Meridian Sourcing" };

const ROLES = ["Senior Merchandiser — Knitwear", "QA Inspector — Woven", "Compliance Officer", "Sourcing Coordinator"];

export default function People() {
  return (
    <>
      <PageHero kicker="People" title="Powered by people who care" subtitle="Merchandisers, QA inspectors and compliance experts on the ground in Dhaka." />
      <section id="life" className="bg-white py-20"><Container><Reveal><SectionHeading kicker="Life at Meridian" heading="Your team in Bangladesh" subtitle="A multinational, multidisciplinary team that treats your order like their own." /></Reveal></Container></section>
      <section id="culture" className="bg-ivory py-20"><Container><Reveal><SectionHeading kicker="Culture" heading="Honest, rigorous, kind" subtitle="We hire for integrity and train for excellence." /></Reveal></Container></section>
      <section id="careers" className="bg-navy py-20 text-white">
        <Container>
          <SectionHeading center light kicker="Careers" heading="Open roles" />
          <ul className="mx-auto mt-8 max-w-xl space-y-3">
            {ROLES.map((r) => (<li key={r} className="flex items-center justify-between rounded-xl border border-white/10 bg-navy-mid px-5 py-4"><span>{r}</span><span className="inline-flex items-center gap-1 text-gold">Apply <ArrowRight size={14} weight="bold" aria-hidden /></span></li>))}
          </ul>
          <div className="mt-10 flex justify-center"><Button href="/contact">Join Us</Button></div>
        </Container>
      </section>
    </>
  );
}
