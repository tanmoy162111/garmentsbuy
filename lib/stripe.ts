import "server-only";
import Stripe from "stripe";

/** Server-side Stripe client. Throws if used without a configured secret key
 *  (the card-payment path is only reachable once Stripe is set up). */
export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("Stripe not configured (STRIPE_SECRET_KEY).");
  return new Stripe(key);
}

export const isStripeConfigured = Boolean(process.env.STRIPE_SECRET_KEY);
