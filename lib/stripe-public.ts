/**
 * Client-safe flag: are card payments enabled? Driven by the presence of the
 * public Stripe key (NEXT_PUBLIC_* vars are inlined at build time, so this is
 * safe to read in client components). When false, the store operates purely as
 * a quote/RFQ system; set the Stripe keys to turn card checkout on.
 */
export const cardPaymentsEnabled = Boolean(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
