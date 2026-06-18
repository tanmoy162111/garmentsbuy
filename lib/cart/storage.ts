import type { CartLine } from "@/lib/types/db";

/** A line's identity for merge/update/remove: same product + size + color. */
type LineKey = { productId: string; size?: string; color?: string };

const sameLine = (a: CartLine | LineKey, b: CartLine | LineKey) =>
  a.productId === b.productId && (a.size ?? "") === (b.size ?? "") && (a.color ?? "") === (b.color ?? "");

/** Add a line, merging quantity into an existing identical line. Returns a new array. */
export function addLine(lines: CartLine[], incoming: CartLine): CartLine[] {
  const idx = lines.findIndex((l) => sameLine(l, incoming));
  if (idx === -1) return [...lines, { ...incoming }];
  const next = lines.slice();
  next[idx] = { ...next[idx], quantity: next[idx].quantity + incoming.quantity };
  return next;
}

/** Set an absolute quantity for the matching line (removes it if <= 0). */
export function setQuantity(lines: CartLine[], key: LineKey, quantity: number): CartLine[] {
  if (quantity <= 0) return removeLine(lines, key);
  return lines.map((l) => (sameLine(l, key) ? { ...l, quantity } : l));
}

/** Remove the matching line. */
export function removeLine(lines: CartLine[], key: LineKey): CartLine[] {
  return lines.filter((l) => !sameLine(l, key));
}

/** Total of every line, regardless of payable/quote. */
export function cartSubtotal(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
}

/**
 * A line is quote-only when its product is quote-only, or it's a `both` product
 * ordered at/above its MOQ (bulk → quote). Everything else is payable now
 * (online products, and `both` products below MOQ → sample/small order).
 */
export function isQuoteLine(l: CartLine): boolean {
  if (l.purchaseMode === "quote") return true;
  if (l.purchaseMode === "both") return l.quantity >= l.moq;
  return false; // "online"
}

export function splitCart(lines: CartLine[]): { payable: CartLine[]; quote: CartLine[] } {
  const payable: CartLine[] = [];
  const quote: CartLine[] = [];
  for (const l of lines) (isQuoteLine(l) ? quote : payable).push(l);
  return { payable, quote };
}

/** Subtotal of just the payable (card) lines — the amount charged at checkout. */
export function payableSubtotal(lines: CartLine[]): number {
  return cartSubtotal(splitCart(lines).payable);
}
