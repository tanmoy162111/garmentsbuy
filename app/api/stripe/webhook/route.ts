import { NextResponse } from "next/server";
import { getStripe, isStripeConfigured } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";

/** Stripe sends raw-body events here; verify the signature, then mark the
 *  matching order paid when its Checkout Session completes. */
export async function POST(req: Request) {
  if (!isStripeConfigured) return NextResponse.json({ error: "not configured" }, { status: 503 });

  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const sig = req.headers.get("stripe-signature");
  if (!secret || !sig) return NextResponse.json({ error: "missing signature" }, { status: 400 });

  const body = await req.text();
  const stripe = getStripe();

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, secret);
  } catch (err) {
    return NextResponse.json({ error: `signature verification failed: ${(err as Error).message}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as { metadata?: { order_id?: string }; payment_intent?: string };
    const orderId = session.metadata?.order_id;
    if (orderId) {
      const supabase = createAdminClient();
      await supabase
        .from("orders")
        .update({ status: "paid", stripe_payment_intent_id: session.payment_intent ?? null })
        .eq("id", orderId);
    }
  }

  return NextResponse.json({ received: true });
}
