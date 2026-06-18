/** Formats a price + currency and the minimum order quantity. */
export function formatPrice(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

export function PriceTag({ price, currency, moq }: { price: number; currency: string; moq?: number }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="font-display text-xl text-taupe-deep">{formatPrice(price, currency)}</span>
      {moq && moq > 1 && (
        <span className="text-xs font-semibold uppercase tracking-wider text-muted">MOQ {moq}</span>
      )}
    </div>
  );
}
