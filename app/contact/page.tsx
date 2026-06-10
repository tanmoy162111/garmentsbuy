import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = { title: "Contact — Meridian Sourcing" };

export default function Contact() {
  return (
    <>
      <PageHero kicker="Contact Us" title="Let's build your collection" subtitle="Tell us what you're making — a merchandiser replies within one business day." />
      <section className="bg-white py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <ContactForm />
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-navy">Dhaka Head Office</h3>
              <p className="mt-2 text-muted">House 12, Road 7, Banani, Dhaka 1213, Bangladesh<br />+880 2 9000 000 · hello@meridiansourcing.com</p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-navy">Liaison Office</h3>
              <p className="mt-2 text-muted">Chattogram, Bangladesh</p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-black/5">
              <iframe title="Map" className="h-72 w-full" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=90.30%2C23.70%2C90.45%2C23.83&layer=mapnik" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
