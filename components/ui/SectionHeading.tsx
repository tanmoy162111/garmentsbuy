import { Kicker } from "./Kicker";

type Props = { kicker?: string; heading: string; subtitle?: string; light?: boolean; center?: boolean };

export function SectionHeading({ kicker, heading, subtitle, light, center }: Props) {
  return (
    <div className={center ? "text-center" : ""}>
      {kicker && <Kicker>{kicker}</Kicker>}
      <h2 className={`mt-3 text-3xl font-extrabold md:text-4xl ${light ? "text-white" : "text-navy"}`}>{heading}</h2>
      {subtitle && <p className={`mt-3 max-w-2xl text-base ${center ? "mx-auto" : ""} ${light ? "text-white/75" : "text-muted"}`}>{subtitle}</p>}
    </div>
  );
}
