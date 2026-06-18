import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PriceTag } from "@/components/store/PriceTag";
import { AddToCart } from "@/components/store/AddToCart";
import { getProductBySlug } from "@/lib/products/queries";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  return { title: product ? `${product.name} — Woolberry Tex` : "Product — Woolberry Tex" };
}

export default async function ProductDetail({ params }: Params) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  return (
    <section className="bg-cream pt-32 pb-20">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl bg-sand">
          {product.images[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.images[0]} alt={product.name} className="aspect-[4/5] w-full object-cover" />
          ) : (
            <div className="flex aspect-[4/5] items-center justify-center text-muted">No image</div>
          )}
          {product.images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {product.images.slice(1, 5).map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt="" className="aspect-square w-full rounded-lg object-cover" />
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="font-display text-4xl text-taupe-deep">{product.name}</h1>
          <div className="mt-4">
            <PriceTag price={product.base_price} currency={product.currency} moq={product.moq} />
          </div>
          {product.description && <p className="mt-6 text-lg leading-relaxed text-muted">{product.description}</p>}
          {product.fabric && <p className="mt-3 text-sm text-gold">Fabric: {product.fabric}</p>}
          <div className="mt-8">
            <AddToCart product={product} />
          </div>
        </div>
      </Container>
    </section>
  );
}
