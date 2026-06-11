"use client";
import { useEffect, useRef, useState } from "react";
import { Play, X } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import { BRAND } from "@/lib/content";

export function HeroVideo() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Move focus into the dialog on open; restore it to the trigger on close
  // (only after it has been opened, so we don't steal focus on initial load).
  useEffect(() => {
    if (open) { closeRef.current?.focus(); wasOpen.current = true; }
    else if (wasOpen.current) triggerRef.current?.focus();
  }, [open]);

  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
        autoPlay muted loop playsInline poster="/images/hero-poster.svg"
      >
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <img src="/images/hero-poster.svg" alt="" aria-hidden className="absolute inset-0 hidden h-full w-full object-cover motion-reduce:block" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/65 to-navy-deep/85" />

      <Container className="relative z-10 py-32 text-center">
        <Kicker>{BRAND.kicker}</Kicker>
        <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-extrabold leading-[1.05] text-white md:text-6xl">{BRAND.tagline}</h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-white/80 md:text-lg">{BRAND.heroSub}</p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Button href="/contact">Start Sourcing</Button>
          <button ref={triggerRef} onClick={() => setOpen(true)} aria-label="Watch film"
            className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-white/10">
            <Play size={16} weight="fill" aria-hidden /> Watch film
          </button>
        </div>
      </Container>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="Meridian showreel"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-5" onClick={() => setOpen(false)}>
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button ref={closeRef} onClick={() => setOpen(false)} aria-label="Close"
              className="absolute -top-10 right-0 text-white/80 hover:text-white"><X size={26} weight="bold" /></button>
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-navy-deep">
              <video className="h-full w-full" controls autoPlay playsInline poster="/images/hero-poster.svg">
                <source src="/video/hero.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
