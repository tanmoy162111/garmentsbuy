export function Kicker({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`text-xs font-semibold uppercase tracking-[0.2em] text-gold ${className}`}>{children}</span>;
}
