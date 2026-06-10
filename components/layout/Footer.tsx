import Link from "next/link";
import { NAV } from "@/lib/content";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="bg-navy-ink text-white/70">
      <Container className="grid grid-cols-2 gap-8 py-14 md:grid-cols-4 lg:grid-cols-6">
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <div className="text-lg font-extrabold text-white">MERIDIAN<span className="text-gold">.</span></div>
          <p className="mt-3 text-sm text-white/60">Sourcing the world&apos;s wardrobe from Bangladesh.</p>
        </div>
        {NAV.filter((n) => n.children).map((col) => (
          <div key={col.href}>
            <div className="text-xs font-semibold uppercase tracking-wider text-white">{col.label}</div>
            <ul className="mt-3 space-y-2">
              {col.children!.map((c) => (
                <li key={c.href}><Link href={c.href} className="text-sm hover:text-gold">{c.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 md:flex-row">
          <span>© 2026 Meridian Sourcing. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-gold">LinkedIn</Link>
            <Link href="#" className="hover:text-gold">Facebook</Link>
            <Link href="#" className="hover:text-gold">Terms</Link>
            <Link href="#" className="hover:text-gold">Cookie Policy</Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
