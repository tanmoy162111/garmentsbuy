import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { NAV, FOOTER_CTA, BRAND, CONTACT } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { getContent } from "@/lib/content/getContent";

export async function Footer() {
  // CMS-editable: falls back to lib/content.ts defaults when unset.
  const brand = await getContent("brand", BRAND);
  const contact = await getContent("contact", CONTACT);
  return (
    <footer className="bg-navy-ink text-white/70">
      <div className="border-b border-white/10">
        <Container className="flex flex-col gap-8 py-20 md:flex-row md:items-end md:justify-between md:py-28">
          <h2 className="max-w-xl text-3xl font-light leading-[1.15] text-white md:text-5xl">{FOOTER_CTA.heading}</h2>
          <Link
            href={FOOTER_CTA.href}
            className="group inline-flex items-center gap-2 pb-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold transition-all hover:gap-3"
          >
            {FOOTER_CTA.cta} <ArrowRight size={15} weight="bold" aria-hidden />
          </Link>
        </Container>
      </div>
      <Container className="grid grid-cols-2 gap-8 py-14 md:grid-cols-4 lg:grid-cols-6">
        <div className="col-span-2 md:col-span-4 lg:col-span-2">
          <div className="font-display text-xl font-medium text-white">{brand.name}<span className="text-gold">.</span></div>
          <p className="mt-3 max-w-xs text-sm text-white/60">{brand.tagline}.</p>
          <address className="mt-5 space-y-1 text-sm not-italic text-white/60">
            <p>{contact.address}</p>
            <p>{contact.phone}</p>
            <p><a href={`mailto:${contact.email}`} className="hover:text-gold">{contact.email}</a></p>
          </address>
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
          <span>© 2026 {brand.name}. All rights reserved.</span>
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
