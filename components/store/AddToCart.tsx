"use client";
import { useState } from "react";
import type { Product, CartLine } from "@/lib/types/db";
import { useCart } from "@/lib/cart/CartContext";
import { isQuoteLine } from "@/lib/cart/storage";

/** Quantity picker + add button. The button label reflects whether the chosen
 *  quantity will be a card purchase ("Add to cart") or a bulk quote request. */
export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(product.moq > 1 ? 1 : 1);
  const [size, setSize] = useState(product.sizes[0] ?? "");
  const [color, setColor] = useState(product.colors[0] ?? "");
  const [added, setAdded] = useState(false);

  const line: CartLine = {
    productId: product.id, slug: product.slug, name: product.name,
    unitPrice: product.base_price, currency: product.currency, moq: product.moq,
    purchaseMode: product.purchase_mode, quantity: qty,
    size: size || undefined, color: color || undefined, image: product.images[0],
  };
  const quote = isQuoteLine(line);

  return (
    <div className="space-y-4">
      {product.sizes.length > 0 && (
        <label className="block text-sm">
          <span className="mb-1 block font-semibold text-taupe-deep">Size</span>
          <select value={size} onChange={(e) => setSize(e.target.value)} className="w-full rounded-lg border border-black/15 bg-white px-3 py-2">
            {product.sizes.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
      )}
      {product.colors.length > 0 && (
        <label className="block text-sm">
          <span className="mb-1 block font-semibold text-taupe-deep">Color</span>
          <select value={color} onChange={(e) => setColor(e.target.value)} className="w-full rounded-lg border border-black/15 bg-white px-3 py-2">
            {product.colors.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
      )}
      <label className="block text-sm">
        <span className="mb-1 block font-semibold text-taupe-deep">Quantity</span>
        <input
          type="number" min={1} value={qty}
          onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
          className="w-32 rounded-lg border border-black/15 bg-white px-3 py-2"
        />
      </label>
      {product.purchase_mode === "both" && (
        <p className="text-xs text-muted">Orders of {product.moq}+ are handled as a bulk quote; smaller quantities can be purchased directly.</p>
      )}
      <button
        type="button"
        onClick={() => { add(line); setAdded(true); setTimeout(() => setAdded(false), 1800); }}
        className="rounded-full bg-taupe px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-taupe-deep"
      >
        {added ? "Added ✓" : quote ? "Add to quote request" : "Add to cart"}
      </button>
    </div>
  );
}
