import Link from "next/link";

type Props = { href: string; children: React.ReactNode; variant?: "primary" | "outline"; className?: string };

export function Button({ href, children, variant = "primary", className = "" }: Props) {
  const base = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5";
  const styles = variant === "primary"
    ? "bg-gold text-navy hover:brightness-105"
    : "border border-white/50 text-white hover:bg-white/10";
  return <Link href={href} className={`${base} ${styles} ${className}`}>{children}</Link>;
}
