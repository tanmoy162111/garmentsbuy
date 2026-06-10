import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function CtaBand() {
  return (
    <section className="border-t border-gold/30 bg-gradient-to-br from-navy-mid to-navy py-20 text-center">
      <Container>
        <h2 className="text-3xl font-extrabold text-white md:text-4xl">Ready to build your collection?</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/75">Tell us what you&apos;re making. We&apos;ll show you how Meridian sources it.</p>
        <div className="mt-8 flex justify-center"><Button href="/contact">Contact Meridian →</Button></div>
      </Container>
    </section>
  );
}
