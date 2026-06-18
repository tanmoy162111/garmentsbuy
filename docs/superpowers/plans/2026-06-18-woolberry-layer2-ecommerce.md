# Woolberry Tex — Layer 2 (E-commerce) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** A Products store where buyers browse products with prices/MOQ, add to a cart, and at checkout either pay by card (Stripe) for sample/small orders or submit a bulk quote request — the hybrid model.

**Architecture:** Catalog data in Supabase (Layer-2 foundation already added). Cart is client-side in `localStorage` via a React context. Checkout splits lines into payable (Stripe PaymentIntent) vs quote-only (order row, no payment) based on each product's `purchase_mode` and quantity vs `moq`. All store features degrade gracefully to the Layer 1 "category gateway" when Supabase is not configured, so the build stays green without credentials.

**Tech Stack:** Next.js 16 App Router, Supabase JS, Stripe, Vitest.

**Reference:** spec `docs/superpowers/specs/2026-06-18-woolberry-tex-design.md` §6–7; foundation in `lib/supabase/*`, `lib/stripe.ts`, `lib/types/db.ts`, `supabase/schema.sql`.

---

## File structure

- `lib/cart/storage.ts` — pure cart math (add/update/remove/totals) + payable/quote split. **Pure, fully unit-tested.**
- `lib/cart/CartContext.tsx` — client provider persisting cart to `localStorage`.
- `lib/products/queries.ts` — Supabase reads (active products, by category, by slug); returns `[]` when unconfigured.
- `components/store/ProductCard.tsx`, `ProductGrid.tsx`, `PriceTag.tsx`, `AddToCart.tsx`, `CartButton.tsx`.
- `app/products/page.tsx` — upgrade: live grid when configured, else category gateway (Layer 1).
- `app/products/[slug]/page.tsx` — product detail.
- `app/cart/page.tsx` — cart with payable/quote split summary.
- `app/checkout/page.tsx` + `app/checkout/actions.ts` — buyer form; quote server action + Stripe intent.
- `app/checkout/success/page.tsx`, `app/checkout/quote-received/page.tsx`.
- `app/api/stripe/webhook/route.ts` — confirm `orders.status='paid'` on `payment_intent.succeeded`.
- `app/layout.tsx` — wrap children in `CartProvider`; add `CartButton` to `Navbar`.
- Tests: `test/cart-storage.test.ts` (math + split), `test/AddToCart.test.tsx`.

---

## Task 1: Cart math & split logic (TDD, no external deps)

**Files:** Create `lib/cart/storage.ts`; Test `test/cart-storage.test.ts`.

- [ ] **Step 1: Failing tests** covering: `addLine` merges same product+size+color and sums quantity; `setQuantity`/`removeLine`; `cartSubtotal` = Σ unitPrice×quantity; `splitCart` returns `{ payable, quote }` where a line is **quote** if `purchaseMode==='quote'` OR (`purchaseMode==='both'` AND `quantity >= moq`), else **payable** (`purchaseMode==='online'`, or `both` below moq). `payableSubtotal` sums only payable lines.

```ts
import { describe, it, expect } from "vitest";
import { addLine, setQuantity, removeLine, cartSubtotal, splitCart, payableSubtotal } from "@/lib/cart/storage";
import type { CartLine } from "@/lib/types/db";

const base: CartLine = { productId: "p1", slug: "tee", name: "Tee", unitPrice: 10, currency: "USD", moq: 50, purchaseMode: "both", quantity: 1 };

describe("cart storage", () => {
  it("merges identical lines", () => {
    let c: CartLine[] = [];
    c = addLine(c, { ...base, quantity: 2 });
    c = addLine(c, { ...base, quantity: 3 });
    expect(c).toHaveLength(1);
    expect(c[0].quantity).toBe(5);
  });
  it("treats different size as separate lines", () => {
    let c: CartLine[] = addLine([], { ...base, size: "M" });
    c = addLine(c, { ...base, size: "L" });
    expect(c).toHaveLength(2);
  });
  it("computes subtotal", () => {
    const c = [{ ...base, quantity: 4 }];
    expect(cartSubtotal(c)).toBe(40);
  });
  it("splits payable vs quote by mode and moq", () => {
    const online = { ...base, productId: "a", purchaseMode: "online" as const, quantity: 1 };
    const quoteOnly = { ...base, productId: "b", purchaseMode: "quote" as const, quantity: 1 };
    const bothSmall = { ...base, productId: "c", purchaseMode: "both" as const, moq: 50, quantity: 10 };
    const bothBulk = { ...base, productId: "d", purchaseMode: "both" as const, moq: 50, quantity: 50 };
    const { payable, quote } = splitCart([online, quoteOnly, bothSmall, bothBulk]);
    expect(payable.map((l) => l.productId).sort()).toEqual(["a", "c"]);
    expect(quote.map((l) => l.productId).sort()).toEqual(["b", "d"]);
  });
});
```

- [ ] **Step 2:** Run `npx vitest run test/cart-storage.test.ts` → FAIL.
- [ ] **Step 3:** Implement `lib/cart/storage.ts` (pure functions; line identity = productId+size+color).
- [ ] **Step 4:** Run tests → PASS.
- [ ] **Step 5:** Commit `feat(cart): pure cart math and payable/quote split`.

## Task 2: Cart context (localStorage)

**Files:** Create `lib/cart/CartContext.tsx`.
- [ ] `"use client"` provider: state `CartLine[]`, hydrate from `localStorage["woolberry-cart"]` on mount, persist on change; expose `add/setQty/remove/clear/lines/subtotal`. `useCart()` hook. Commit.

## Task 3: Product queries

**Files:** Create `lib/products/queries.ts`.
- [ ] `getActiveProducts()`, `getProductsByCategory(slug)`, `getProductBySlug(slug)`, `getCategories()` using `lib/supabase/server`. Each returns empty/null when `!isSupabaseConfigured`. Commit.

## Task 4: Store UI components

**Files:** Create `components/store/{PriceTag,ProductCard,ProductGrid,AddToCart,CartButton}.tsx`; Test `test/AddToCart.test.tsx`.
- [ ] `PriceTag` formats price+currency and shows `MOQ {moq}`. `ProductCard` links to `/products/[slug]`, shows first image, name, PriceTag. `AddToCart` (client) qty input + button calling `useCart().add`; shows "Request quote" vs "Add to cart" label from `purchaseMode`/qty. Test AddToCart renders correct label and increments. Commit.

## Task 5: Pages — products, detail, cart

**Files:** Modify `app/products/page.tsx`; Create `app/products/[slug]/page.tsx`, `app/cart/page.tsx`.
- [ ] Products: if `getActiveProducts()` non-empty render `ProductGrid`, else keep the Layer 1 category gateway. Detail: gallery, PriceTag, fabric, sizes/colors, `AddToCart`; `notFound()` if missing. Cart: list lines with qty controls, show `splitCart` summary (payable subtotal + "X items need a quote"), link to `/checkout`. Commit.

## Task 6: Checkout + Stripe + quote

**Files:** Create `app/checkout/page.tsx`, `app/checkout/actions.ts`, `app/checkout/success/page.tsx`, `app/checkout/quote-received/page.tsx`, `app/api/stripe/webhook/route.ts`.
- [ ] Checkout form (name, email, company, phone, address). `submitQuote(formData, lines)` server action: insert `orders(type='quote', status='quoted')` + `order_items`, redirect to `/checkout/quote-received`. `createPaymentIntent(...)` server action: insert `orders(type='payment', status='pending')`, create Stripe PaymentIntent for `payableSubtotal`, return client secret; client confirms with Stripe.js → `/checkout/success`. Webhook route verifies signature, sets `orders.status='paid'`. When Stripe/Supabase unconfigured, checkout shows an explanatory notice instead of erroring. Commit.

## Task 7: Wire provider + nav + verify

**Files:** Modify `app/layout.tsx`, `components/layout/Navbar.tsx`.
- [ ] Wrap `<main>` in `<CartProvider>`; add `<CartButton>` (cart count) to Navbar. Run `npm test && npm run build && npm run lint` → all green. Commit.

---

## Self-review
- Spec §6.1 routes → Tasks 5–6. §6.2 hybrid split → Task 1 (`splitCart`) + Task 6. §6.3 acceptance → Task 7 (needs live creds to fully exercise; logic unit-tested in Task 1). Data model §7 already in `supabase/schema.sql`.
- Graceful degradation keeps the build green without credentials; live payment/quote persistence requires Supabase + Stripe env vars.
