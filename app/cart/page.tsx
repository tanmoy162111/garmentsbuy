"use client";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { useCart } from "@/lib/cart/CartContext";
import { splitCart, payableSubtotal } from "@/lib/cart/storage";
import { formatPrice } from "@/components/store/PriceTag";
import { cardPaymentsEnabled } from "@/lib/stripe-public";

export default function CartPage() {
  const { lines, setQty, remove, subtotal } = useCart();
  const split = splitCart(lines);
  // Without card payments, the whole cart is a quote.
  const payable = cardPaymentsEnabled ? split.payable : [];
  const quote = cardPaymentsEnabled ? split.quote : lines;
  const currency = lines[0]?.currency ?? "USD";

  if (lines.length === 0) {
    return (
      <section className="bg-cream pt-32 pb-20">
        <Container>
          <h1 className="font-display text-4xl text-taupe-deep">Your cart is empty</h1>
          <Link href="/products" className="mt-6 inline-block text-gold underline-offset-4 hover:underline">Browse products →</Link>
        </Container>
      </section>
    );
  }

  return (
    <section className="bg-cream pt-32 pb-20">
      <Container className="grid gap-12 lg:grid-cols-[1fr_22rem]">
        <div>
          <h1 className="font-display text-4xl text-taupe-deep">Your cart</h1>
          <ul className="mt-8 divide-y divide-black/10">
            {lines.map((l) => {
              const key = { productId: l.productId, size: l.size, color: l.color };
              const isQuote = quote.includes(l);
              return (
                <li key={`${l.productId}-${l.size}-${l.color}`} className="flex gap-4 py-5">
                  <div className="h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-sand">
                    {l.image && /* eslint-disable-next-line @next/next/no-img-element */ <img src={l.image} alt="" className="h-full w-full object-cover" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between gap-4">
                      <span className="font-semibold text-taupe-deep">{l.name}</span>
                      <span className="text-taupe-deep">{formatPrice(l.unitPrice * l.quantity, l.currency)}</span>
                    </div>
                    <p className="text-xs text-muted">
                      {[l.size, l.color].filter(Boolean).join(" · ")}
                      {isQuote && <span className="ml-2 rounded bg-gold/15 px-2 py-0.5 text-gold">Quote</span>}
                    </p>
                    <div className="mt-2 flex items-center gap-3">
                      <input
                        type="number" min={1} value={l.quantity}
                        onChange={(e) => setQty(key, Math.max(1, Number(e.target.value) || 1))}
                        className="w-20 rounded-lg border border-black/15 bg-white px-2 py-1 text-sm"
                      />
                      <button onClick={() => remove(key)} className="text-xs text-muted underline-offset-2 hover:text-ink hover:underline">Remove</button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <aside className="h-fit rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
          <h2 className="font-display text-xl text-taupe-deep">Summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-muted">Items total</dt><dd>{formatPrice(subtotal, currency)}</dd></div>
            {payable.length > 0 && (
              <div className="flex justify-between"><dt className="text-muted">Payable now</dt><dd className="font-semibold">{formatPrice(payableSubtotal(lines), currency)}</dd></div>
            )}
            {quote.length > 0 && (
              <p className="pt-2 text-xs text-muted">{quote.length} item{quote.length === 1 ? "" : "s"} will be sent as a bulk quote request — no charge today.</p>
            )}
          </dl>
          <Link href="/checkout" className="mt-6 block rounded-full bg-taupe px-6 py-3 text-center text-sm font-semibold text-cream transition-colors hover:bg-taupe-deep">
            Proceed to checkout
          </Link>
        </aside>
      </Container>
    </section>
  );
}
