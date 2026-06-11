import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Kicker } from "@/components/ui/Kicker";

type Props = {
  kicker?: string; heading: string; body: string; cta?: string; href?: string;
  image: string; reverse?: boolean; dark?: boolean;
};

export function MediaTextModule({ kicker, heading, body, cta, href, image, reverse, dark }: Props) {
  return (
    <section className={dark ? "bg-navy-deep py-24" : "bg-white py-24"}>
      <Container className={`grid items-center gap-10 md:grid-cols-2 ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}>
        <Reveal>
          <img src={image} alt={heading} className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" />
        </Reveal>
        <Reveal>
          {kicker && <Kicker>{kicker}</Kicker>}
          <h2 className={`${kicker ? "mt-3" : ""} text-3xl font-extrabold md:text-4xl ${dark ? "text-white" : "text-navy"}`}>{heading}</h2>
          <p className={`mt-4 text-lg ${dark ? "text-white/75" : "text-muted"}`}>{body}</p>
          {cta && href && (
            <Link href={href} className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold transition-all hover:gap-3">
              {cta} <ArrowRight size={16} weight="bold" aria-hidden />
            </Link>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
