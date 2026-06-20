"use client";
import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { useCart } from "@/lib/cart/CartContext";
import { splitCart, payableSubtotal, cartSubtotal } from "@/lib/cart/storage";
import { formatPrice } from "@/components/store/PriceTag";
import { cardPaymentsEnabled } from "@/lib/stripe-public";
import { submitQuote, startPayment, type BuyerInfo } from "./actions";

export default function CheckoutPage() {
  const { lines } = useCart();
  const split = splitCart(lines);
  // When card payments are off, the whole cart is treated as a quote request.
  const payable = cardPaymentsEnabled ? split.payable : [];
  const quote = cardPaymentsEnabled ? split.quote : lines;
  const currency = lines[0]?.currency ?? "USD";
  const [buyer, setBuyer] = useState<BuyerInfo>({ name: "", email: "", company: "", phone: "", address: "", notes: "" });
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const set = (k: keyof BuyerInfo) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setBuyer((b) => ({ ...b, [k]: e.target.value }));

  if (lines.length === 0) {
    return (
      <section className="bg-cream pt-32 pb-20">
        <Container>
          <h1 className="font-display text-4xl text-taupe-deep">Nothing to check out</h1>
          <Link href="/products" className="mt-6 inline-block text-gold underline-offset-4 hover:underline">Browse products →</Link>
        </Container>
      </section>
    );
  }

  const valid = buyer.name.trim() && /.+@.+\..+/.test(buyer.email);

  async function run(action: "pay" | "quote") {
    setError(null);
    if (!valid) { setError("Please enter your name and a valid email."); return; }
    setBusy(true);
    const res = action === "pay" ? await startPayment(buyer, lines) : await submitQuote(buyer, lines);
    // A successful action redirects server-side; reaching here means it returned an error.
    setBusy(false);
    if (res && !res.ok) setError(res.error ?? "Something went wrong.");
  }

  return (
    <section className="bg-cream pt-32 pb-20">
      <Container className="grid gap-12 lg:grid-cols-[1fr_22rem]">
        <div>
          <h1 className="font-display text-4xl text-taupe-deep">Checkout</h1>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Field label="Full name *"><input value={buyer.name} onChange={set("name")} className="field" /></Field>
            <Field label="Email *"><input type="email" value={buyer.email} onChange={set("email")} className="field" /></Field>
            <Field label="Company"><input value={buyer.company} onChange={set("company")} className="field" /></Field>
            <Field label="Phone"><input value={buyer.phone} onChange={set("phone")} className="field" /></Field>
            <Field label="Shipping address" full><textarea value={buyer.address} onChange={set("address")} rows={2} className="field" /></Field>
            <Field label="Order notes" full><textarea value={buyer.notes} onChange={set("notes")} rows={2} className="field" /></Field>
          </div>
          {error && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        </div>

        <aside className="h-fit space-y-4 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
          <h2 className="font-display text-xl text-taupe-deep">Summary</h2>
          <div className="flex justify-between text-sm"><span className="text-muted">Items total</span><span>{formatPrice(cartSubtotal(lines), currency)}</span></div>

          {payable.length > 0 && (
            <>
              <div className="flex justify-between text-sm"><span className="text-muted">Payable now</span><span className="font-semibold">{formatPrice(payableSubtotal(lines), currency)}</span></div>
              <button disabled={busy} onClick={() => run("pay")} className="block w-full rounded-full bg-taupe px-6 py-3 text-center text-sm font-semibold text-cream transition-colors hover:bg-taupe-deep disabled:opacity-60">
                {busy ? "Please wait…" : "Pay by card"}
              </button>
            </>
          )}

          {quote.length > 0 && (
            <>
              <p className="text-xs text-muted">{quote.length} item{quote.length === 1 ? "" : "s"} sent as a bulk quote — no charge today.</p>
              <button disabled={busy} onClick={() => run("quote")} className="block w-full rounded-full border border-taupe px-6 py-3 text-center text-sm font-semibold text-taupe-deep transition-colors hover:bg-sand disabled:opacity-60">
                {busy ? "Please wait…" : "Submit quote request"}
              </button>
            </>
          )}
        </aside>
      </Container>

      <style>{`.field{width:100%;border:1px solid rgba(0,0,0,.15);border-radius:.5rem;background:#fff;padding:.5rem .75rem;font-size:.95rem}`}</style>
    </section>
  );
}

function Field({ label, full, children }: { label: string; full?: boolean; children: React.ReactNode }) {
  return (
    <label className={`block text-sm ${full ? "sm:col-span-2" : ""}`}>
      <span className="mb-1 block font-semibold text-taupe-deep">{label}</span>
      {children}
    </label>
  );
}
