import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PRODUCT_CATEGORIES } from "@/lib/content";
import { getActiveProducts } from "@/lib/products/queries";
import { ProductGrid } from "@/components/store/ProductGrid";

export const metadata: Metadata = { title: "Products — Woolberry Tex" };

export default async function Products() {
  const products = await getActiveProducts();
  const hasStore = products.length > 0;

  return (
    <>
      <PageHero
        kicker="Products"
        title="From knitwear to home textiles"
        subtitle={
          hasStore
            ? "Browse our products, view pricing and order online or request a bulk quote."
            : "24+ product categories under one roof — explore our range below. Online ordering and live pricing are coming soon."
        }
      />

      <section className="bg-cream py-20">
        <Container>
          {hasStore ? (
            <ProductGrid products={products} />
          ) : (
            <>
              <p className="mb-10 max-w-2xl text-lg text-muted">
                Browse the categories Woolberry Tex sources and develops. An online store with live
                pricing, sample purchase and bulk quote requests is on the way — in the meantime,{" "}
                <a href="/contact" className="text-gold underline-offset-4 hover:underline">talk to us about a quote</a>.
              </p>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {PRODUCT_CATEGORIES.map((c) => (
                  <Reveal key={c.name}>
                    <article className="flex h-full flex-col rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
                      <h3 className="font-display text-xl text-taupe-deep">{c.name}</h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{c.items.join(", ")}</p>
                      {c.note && <p className="mt-4 text-xs leading-relaxed text-gold">{c.note}</p>}
                    </article>
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </Container>
      </section>
    </>
  );
}
