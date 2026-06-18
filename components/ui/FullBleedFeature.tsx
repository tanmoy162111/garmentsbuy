import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

type Props = {
  image: string;
  heading: string;
  body: string;
  cta?: string;
  href?: string;
  align?: "center" | "left" | "right";
  priority?: boolean;
};

// Full-bleed photograph with a serif headline laid over a dark scrim — the
// editorial "chapter break" rhythm (hero → statement → full-bleed → splits).
// The image drifts slowly (Ken Burns) under an alignment-aware scrim; text can
// anchor left, right, or center so consecutive features never repeat.
const SCRIM = {
  center: "bg-gradient-to-t from-navy-ink/85 via-navy-ink/45 to-navy-ink/35",
  left: "bg-gradient-to-r from-navy-ink/85 via-navy-ink/50 to-navy-ink/25",
  right: "bg-gradient-to-l from-navy-ink/85 via-navy-ink/50 to-navy-ink/25",
};

export function FullBleedFeature({ image, heading, body, cta, href, align = "center", priority }: Props) {
  const centered = align === "center";
  return (
    <section className="relative flex min-h-[78vh] items-center overflow-hidden">
      <img
        src={image}
        alt=""
        aria-hidden
        loading={priority ? "eager" : "lazy"}
        className="absolute inset-0 h-full w-full object-cover animate-kenburns"
      />
      <div className={`absolute inset-0 ${SCRIM[align]}`} />

      <Container className={`relative z-10 py-28 ${centered ? "text-center" : ""}`}>
        <Reveal className={centered ? "mx-auto max-w-3xl" : align === "right" ? "ml-auto max-w-2xl" : "max-w-2xl"}>
          <h2 className="text-4xl font-light leading-[1.08] text-ivory md:text-6xl">{heading}</h2>
          <p className={`mt-6 text-lg leading-relaxed text-ivory/80 ${centered ? "mx-auto max-w-2xl" : "max-w-xl"}`}>
            {body}
          </p>
          {cta && href && (
            <Link
              href={href}
              className="group mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold transition-all hover:gap-3"
            >
              {cta} <ArrowRight size={15} weight="bold" aria-hidden />
            </Link>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
