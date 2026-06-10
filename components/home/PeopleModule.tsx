import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HOME_MODULES } from "@/lib/content";

export function PeopleModule() {
  const { kicker, heading, body } = HOME_MODULES.people;
  return (
    <section className="bg-navy py-24">
      <Container>
        <Reveal><SectionHeading center light kicker={kicker} heading={heading} subtitle={body} /></Reveal>
      </Container>
    </section>
  );
}
