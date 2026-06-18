import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { HOME_MODULES } from "@/lib/content";

// The opening statement — a large serif paragraph pushed right on a 12-column
// grid, with a quiet kicker rail holding the left third empty. The asymmetric
// whitespace is the design.
export function IntroBlock() {
  const { kicker, body } = HOME_MODULES.intro;
  return (
    <section className="bg-ivory py-28 md:py-40">
      <Container>
        <div className="md:grid md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-3">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">{kicker}</span>
            <span className="mt-5 hidden h-px w-16 bg-ink/20 md:block" aria-hidden />
          </Reveal>
          <Reveal className="mt-8 md:col-span-9 md:mt-0 lg:col-span-8">
            <p className="font-display text-3xl font-light leading-[1.3] text-ink md:text-[2.6rem] md:leading-[1.28]">
              {body}
            </p>
            <Link
              href="/about"
              className="group mt-10 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold transition-all hover:gap-3"
            >
              About us <ArrowRight size={15} weight="bold" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
