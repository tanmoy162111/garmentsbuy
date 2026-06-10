import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

export function PageHero({ kicker, title, subtitle }: { kicker: string; title: string; subtitle?: string }) {
  return (
    <section className="bg-navy pt-36 pb-20">
      <Container>
        <Kicker>{kicker}</Kicker>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold text-white md:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-white/75">{subtitle}</p>}
      </Container>
    </section>
  );
}
