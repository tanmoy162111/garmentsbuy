import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { HOME_MODULES } from "@/lib/content";

export function IntroBlock() {
  const { heading, body } = HOME_MODULES.intro;
  return (
    <section className="bg-ivory py-24">
      <Container className="text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-3xl font-extrabold text-navy md:text-5xl">{heading}</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">{body}</p>
        </Reveal>
      </Container>
    </section>
  );
}
