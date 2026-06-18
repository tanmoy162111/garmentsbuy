import { Kicker } from "./Kicker";

type Props = { kicker?: string; heading: string; subtitle?: string; light?: boolean; center?: boolean };

export function SectionHeading({ kicker, heading, subtitle, light, center }: Props) {
  return (
    <div className={center ? "text-center" : ""}>
      {kicker && <Kicker>{kicker}</Kicker>}
      <h2 className={`mt-4 text-3xl font-light leading-[1.12] md:text-5xl ${light ? "text-ivory" : "text-ink"}`}>{heading}</h2>
      {subtitle && <p className={`mt-4 max-w-2xl text-lg leading-relaxed ${center ? "mx-auto" : ""} ${light ? "text-ivory/75" : "text-muted"}`}>{subtitle}</p>}
    </div>
  );
}
