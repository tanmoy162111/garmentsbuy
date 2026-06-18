import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/ui/Reveal";

type Props = {
  kicker?: string;
  heading: string;
  body: string;
  cta?: string;
  href?: string;
  image: string;
  reverse?: boolean;
  footnote?: string;
};

// Editorial split on a full-width 12-column grid: the photograph bleeds to the
// viewport edge while the text keeps to the inner columns. `reverse` flips the
// image to the right edge and shifts the aspect ratio wider, so back-to-back
// instances never mirror each other exactly. Collapses to a single column
// below md. Max two of these run back-to-back on the page.
export function MediaTextModule({ kicker, heading, body, cta, href, image, reverse, footnote }: Props) {
  return (
    <section className="overflow-hidden bg-ivory py-24 md:py-32">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-10 px-5 md:grid md:grid-cols-12 md:items-center md:gap-y-0 md:px-0">
        <Reveal className={reverse ? "md:col-span-7 md:col-start-6 md:row-start-1" : "md:col-span-7 md:col-start-1"}>
          <img
            src={image}
            alt={heading}
            loading="lazy"
            className={`w-full object-cover ${reverse ? "aspect-[16/11]" : "aspect-[4/5]"}`}
          />
        </Reveal>
        <Reveal
          className={
            reverse
              ? "md:col-span-4 md:col-start-2 md:row-start-1 md:pr-12"
              : "md:col-span-4 md:col-start-9 md:pr-8 lg:pr-14"
          }
        >
          {kicker && (
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">{kicker}</span>
          )}
          <h2 className={`${kicker ? "mt-5" : ""} text-3xl font-light leading-[1.1] text-ink md:text-5xl`}>{heading}</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{body}</p>
          {footnote && <p className="mt-5 text-sm leading-relaxed text-muted/80">{footnote}</p>}
          {cta && href && (
            <Link
              href={href}
              className="group mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold transition-all hover:gap-3"
            >
              {cta} <ArrowRight size={15} weight="bold" aria-hidden />
            </Link>
          )}
        </Reveal>
      </div>
    </section>
  );
}
