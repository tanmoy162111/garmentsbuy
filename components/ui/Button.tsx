import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

type Props = { href: string; children: React.ReactNode; variant?: "primary" | "outline"; className?: string; arrow?: boolean };

export function Button({ href, children, variant = "primary", className = "", arrow = true }: Props) {
  const base = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5";
  const styles = variant === "primary"
    ? "bg-gold text-navy hover:brightness-105"
    : "border border-white/50 text-white hover:bg-white/10";
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
      {arrow && <ArrowRight size={16} weight="bold" aria-hidden />}
    </Link>
  );
}
