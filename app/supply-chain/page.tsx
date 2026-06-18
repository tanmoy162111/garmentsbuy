import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SUPPLY_CHAIN_MGMT, LOGISTICS } from "@/lib/content";

export const metadata: Metadata = { title: "Supply Chain — Woolberry Tex" };

export default function SupplyChain() {
  return (
    <>
      <PageHero
        kicker="Supply Chain"
        title="Complete visibility, on time"
        subtitle="Production planning, shipment coordination, export documentation and real-time order tracking — end to end."
      />

      <section className="bg-white py-20">
        <Container>
          <SectionHeading kicker="Production & Supply Chain Management" heading={SUPPLY_CHAIN_MGMT.heading} />
          <ul className="mt-8 grid gap-x-10 gap-y-4 md:grid-cols-2">
            {SUPPLY_CHAIN_MGMT.items.map((s) => (
              <Reveal key={s}>
                <li className="flex gap-3 text-muted"><span className="text-gold" aria-hidden>—</span>{s}</li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-cream py-20">
        <Container className="grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <img src="/images/innovation.jpg" alt="Logistics and shipment coordination" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" />
          </Reveal>
          <Reveal>
            <SectionHeading kicker="Supply Chain & Logistics Support" heading="From sourcing to final delivery" />
            {LOGISTICS.map((p) => (
              <p key={p} className="mt-4 text-lg text-muted">{p}</p>
            ))}
          </Reveal>
        </Container>
      </section>
    </>
  );
}
