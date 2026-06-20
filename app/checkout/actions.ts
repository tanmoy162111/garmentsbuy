"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getStripe, isStripeConfigured } from "@/lib/stripe";
import type { CartLine } from "@/lib/types/db";

export type BuyerInfo = {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  address?: string;
  notes?: string;
};

type Result = { ok: boolean; error?: string; redirectUrl?: string };

/** Re-fetch authoritative prices/modes from the DB so totals can't be tampered
 *  with client-side. Returns the trusted lines keyed by the submitted cart. */
async function trustedLines(lines: CartLine[]) {
  const supabase = await createClient();
  const ids = [...new Set(lines.map((l) => l.productId))];
  const { data } = await supabase.from("products").select("*").in("id", ids).eq("status", "active");
  const byId = new Map((data ?? []).map((p) => [p.id, p]));
  return lines.flatMap((l) => {
    const p = byId.get(l.productId);
    if (!p) return [];
    return [{ ...l, unitPrice: Number(p.base_price), currency: p.currency, moq: p.moq, purchaseMode: p.purchase_mode }];
  });
}

const isQuote = (l: CartLine) =>
  l.purchaseMode === "quote" || (l.purchaseMode === "both" && l.quantity >= l.moq);

async function insertOrder(
  type: "payment" | "quote",
  status: string,
  buyer: BuyerInfo,
  lines: CartLine[],
) {
  const supabase = await createClient();
  const subtotal = lines.reduce((s, l) => s + l.unitPrice * l.quantity, 0);
  const { data: order, error } = await supabase
    .from("orders")
    .insert({
      type, status,
      buyer_name: buyer.name, buyer_email: buyer.email,
      buyer_company: buyer.company || null, buyer_phone: buyer.phone || null,
      shipping_address: buyer.address ? { text: buyer.address } : null,
      currency: lines[0]?.currency ?? "USD", subtotal, notes: buyer.notes || null,
    })
    .select("id")
    .single();
  if (error || !order) throw new Error(error?.message ?? "Could not create order");

  const items = lines.map((l) => ({
    order_id: order.id, product_id: l.productId, product_name: l.name,
    unit_price: l.unitPrice, quantity: l.quantity, size: l.size ?? null,
    color: l.color ?? null, line_total: l.unitPrice * l.quantity,
  }));
  await supabase.from("order_items").insert(items);
  return order.id as string;
}

/**
 * Record a quote request (no payment). When Stripe is configured, only the
 * quote/bulk lines are submitted (payable lines go through `startPayment`).
 * When Stripe is NOT configured, the whole cart is quoted — so the store works
 * as a complete RFQ system until card payments are switched on.
 */
export async function submitQuote(buyer: BuyerInfo, lines: CartLine[]): Promise<Result> {
  if (!isSupabaseConfigured) return { ok: false, error: "Store is not configured yet." };
  const trustedAll = await trustedLines(lines);
  const trusted = isStripeConfigured ? trustedAll.filter(isQuote) : trustedAll;
  if (trusted.length === 0) return { ok: false, error: "No items to quote." };
  try {
    await insertOrder("quote", "quoted", buyer, trusted);
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to submit quote." };
  }
  redirect("/checkout/quote-received");
}

/** Create a Stripe Checkout Session for the payable lines and redirect to it. */
export async function startPayment(buyer: BuyerInfo, lines: CartLine[]): Promise<Result> {
  if (!isSupabaseConfigured || !isStripeConfigured)
    return { ok: false, error: "Online payment is not configured yet." };
  const trusted = (await trustedLines(lines)).filter((l) => !isQuote(l));
  if (trusted.length === 0) return { ok: false, error: "No payable items." };

  let url: string | null = null;
  try {
    const orderId = await insertOrder("payment", "pending", buyer, trusted);
    const stripe = getStripe();
    const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: buyer.email,
      line_items: trusted.map((l) => ({
        quantity: l.quantity,
        price_data: {
          currency: (l.currency || "usd").toLowerCase(),
          unit_amount: Math.round(l.unitPrice * 100),
          product_data: { name: l.name + [l.size, l.color].filter(Boolean).map((x) => ` · ${x}`).join("") },
        },
      })),
      success_url: `${base}/checkout/success`,
      cancel_url: `${base}/cart`,
      metadata: { order_id: orderId },
    });
    url = session.url;
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to start payment." };
  }
  if (url) redirect(url);
  return { ok: false, error: "Stripe did not return a checkout URL." };
}
