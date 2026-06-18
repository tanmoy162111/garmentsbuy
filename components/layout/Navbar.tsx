"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react/dist/ssr";
import { NAV, BRAND } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { CartButton } from "@/components/store/CartButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  // Solid (light) once scrolled or when the mobile sheet is open; otherwise the
  // bar floats transparently over the dark hero with light text.
  const solid = scrolled || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? "border-b border-ink/10 bg-ivory/95 backdrop-blur" : "bg-transparent"}`}>
      <Container className="flex items-center justify-between py-4">
        <Link href="/" className={`font-display text-xl font-medium tracking-wide ${solid ? "text-ink" : "text-ivory"}`}>
          {BRAND.name}<span className="text-gold">.</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <div key={item.href} className="group relative">
              <Link href={item.href} aria-haspopup={item.children ? true : undefined}
                className={`text-sm transition-colors ${solid ? "text-ink/80 hover:text-ink" : "text-ivory/85 hover:text-ivory"}`}>{item.label}</Link>
              {item.children && (
                <div className="invisible absolute left-1/2 top-full w-60 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="rounded-xl border border-ink/10 bg-ivory p-2 shadow-xl">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} className="block rounded-lg px-3 py-2 text-sm text-ink/75 hover:bg-sand hover:text-gold">{c.label}</Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          <CartButton tone={solid ? "dark" : "light"} />
        </nav>

        <button className={`lg:hidden ${solid ? "text-ink" : "text-ivory"}`} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
          {open ? <X size={24} weight="bold" /> : <List size={24} weight="bold" />}
        </button>
      </Container>

      {open && (
        <div className="lg:hidden">
          <nav className="max-h-[80vh] overflow-y-auto border-t border-ink/10 bg-ivory px-5 pb-8 pt-2">
            {NAV.map((item) => (
              <div key={item.href} className="border-b border-ink/5 py-3">
                <Link href={item.href} onClick={() => setOpen(false)} className="block text-base font-medium text-ink">{item.label}</Link>
                {item.children && (
                  <div className="mt-2 flex flex-col gap-1 pl-3">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} onClick={() => setOpen(false)} className="text-sm text-muted hover:text-gold">{c.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="py-3">
              <Link href="/cart" onClick={() => setOpen(false)} className="block text-base font-medium text-ink">Cart</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
