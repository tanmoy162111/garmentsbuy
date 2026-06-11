import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { HOME_MODULES, CERTS } from "@/lib/content";

// A full-width editorial credential band — deliberately NOT an image+text split, to
// break the run of media modules (Story → here → Innovation) and surface compliance
// as evidence. See DESIGN.md "Composition discipline".
export function SustainabilityModule() {
  const { heading, body, cta, href } = HOME_MODULES.sustainability;
  return (
    <section className="bg-navy-ink py-28 text-white">
      <Container>
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="text-3xl font-extrabold leading-[1.05] md:text-5xl">{heading}</h2>
            <p className="mt-5 max-w-[60ch] text-lg text-white/75">{body}</p>
            {cta && href && (
              <Link href={href} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-gold transition-all hover:gap-3">
                {cta} <ArrowRight size={16} weight="bold" aria-hidden />
              </Link>
            )}
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-16 border-t border-white/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Audited against</p>
            <ul className="mt-6 flex flex-wrap gap-x-12 gap-y-5">
              {CERTS.map((c) => (
                <li key={c} className="text-lg font-bold tracking-wide text-white/80">{c}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
