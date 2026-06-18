import Link from "next/link";
import type { Product } from "@/lib/types/db";
import { PriceTag } from "./PriceTag";

export function ProductCard({ product }: { product: Product }) {
  const img = product.images[0];
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="aspect-[4/5] w-full overflow-hidden bg-sand">
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt={product.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted">No image</div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-lg text-taupe-deep">{product.name}</h3>
        <div className="mt-auto">
          <PriceTag price={product.base_price} currency={product.currency} moq={product.moq} />
        </div>
      </div>
    </Link>
  );
}
