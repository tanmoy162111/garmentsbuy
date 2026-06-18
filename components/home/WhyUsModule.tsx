import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { WHY_US, BRAND } from "@/lib/content";

// "Why Choose Woolberry Tex" — a slate band (deck slide 10) closing the home page.
export function WhyUsModule() {
  return (
    <section className="bg-slate py-24 text-cream">
      <Container>
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Why us</span>
        <h2 className="mt-4 max-w-2xl text-3xl font-light leading-[1.15] md:text-5xl">
          Why choose Woolberry Tex
        </h2>
        <ul className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_US.map((w) => (
            <Reveal key={w}>
              <li className="flex gap-3 text-cream/90">
                <span className="text-gold" aria-hidden>—</span>
                {w}
              </li>
            </Reveal>
          ))}
        </ul>
        <p className="mt-12 font-display text-xl italic text-gold md:text-2xl">{BRAND.promise}</p>
      </Container>
    </section>
  );
}
