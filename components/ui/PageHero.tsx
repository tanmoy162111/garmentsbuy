import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

export function PageHero({ kicker, title, subtitle }: { kicker: string; title: string; subtitle?: string }) {
  return (
    <section className="bg-navy pt-36 pb-20">
      <Container>
        <Kicker>{kicker}</Kicker>
        <h1 className="mt-4 max-w-3xl text-4xl font-light leading-[1.1] text-ivory md:text-6xl">{title}</h1>
        {subtitle && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ivory/75">{subtitle}</p>}
      </Container>
    </section>
  );
}
