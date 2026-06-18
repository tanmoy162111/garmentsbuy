import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";
import { CONTACT } from "@/lib/content";

export const metadata: Metadata = { title: "Contact Us — Woolberry Tex" };

export default function Contact() {
  return (
    <>
      <PageHero kicker="Contact Us" title="Let's build your collection" subtitle="Tell us what you're sourcing — our merchandising team replies within one business day." />
      <section className="bg-white py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <ContactForm />
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-navy">Head Office</h3>
              <p className="mt-2 text-muted">
                {CONTACT.address}
                <br />
                {CONTACT.phone} · {CONTACT.email}
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-navy">Online</h3>
              <p className="mt-2 text-muted">{CONTACT.website}</p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-black/5">
              <iframe title="Map — Uttara, Dhaka" className="h-72 w-full" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=90.37%2C23.85%2C90.42%2C23.89&layer=mapnik" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
