"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react/dist/ssr";
import { NAV } from "@/lib/content";
import { Container } from "@/components/ui/Container";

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

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "bg-navy/95 backdrop-blur" : "bg-transparent"}`}>
      <Container className="flex items-center justify-between py-4">
        <Link href="/" className="text-lg font-extrabold tracking-wide text-white">
          MERIDIAN<span className="text-gold">.</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <div key={item.href} className="group relative">
              <Link href={item.href} aria-haspopup={item.children ? true : undefined}
                className="text-sm font-medium text-white/85 hover:text-white">{item.label}</Link>
              {item.children && (
                <div className="invisible absolute left-1/2 top-full w-60 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="rounded-xl border border-white/10 bg-navy-deep p-2 shadow-xl">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} className="block rounded-lg px-3 py-2 text-sm text-white/75 hover:bg-white/5 hover:text-gold">{c.label}</Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <button className="text-white lg:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
          {open ? <X size={24} weight="bold" /> : <List size={24} weight="bold" />}
        </button>
      </Container>

      {open && (
        <div className="lg:hidden">
          <nav className="max-h-[80vh] overflow-y-auto border-t border-white/10 bg-navy px-5 pb-8 pt-2">
            {NAV.map((item) => (
              <div key={item.href} className="border-b border-white/5 py-3">
                <Link href={item.href} onClick={() => setOpen(false)} className="block text-base font-semibold text-white">{item.label}</Link>
                {item.children && (
                  <div className="mt-2 flex flex-col gap-1 pl-3">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} onClick={() => setOpen(false)} className="text-sm text-white/70 hover:text-gold">{c.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
