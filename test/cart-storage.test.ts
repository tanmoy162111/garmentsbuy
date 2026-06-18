import { describe, it, expect } from "vitest";
import { addLine, setQuantity, removeLine, cartSubtotal, splitCart, payableSubtotal } from "@/lib/cart/storage";
import type { CartLine } from "@/lib/types/db";

const base: CartLine = {
  productId: "p1", slug: "tee", name: "Tee", unitPrice: 10, currency: "USD",
  moq: 50, purchaseMode: "both", quantity: 1,
};

describe("cart storage", () => {
  it("merges identical lines by product/size/color", () => {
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

  it("setQuantity updates a line and removeLine deletes it", () => {
    let c: CartLine[] = addLine([], { ...base, quantity: 1 });
    c = setQuantity(c, { productId: "p1" }, 7);
    expect(c[0].quantity).toBe(7);
    c = removeLine(c, { productId: "p1" });
    expect(c).toHaveLength(0);
  });

  it("computes subtotal across lines", () => {
    const c = [{ ...base, quantity: 4 }, { ...base, productId: "p2", unitPrice: 5, quantity: 2 }];
    expect(cartSubtotal(c)).toBe(50);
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

  it("payableSubtotal sums only payable lines", () => {
    const payable = { ...base, productId: "a", purchaseMode: "online" as const, unitPrice: 10, quantity: 2 };
    const quote = { ...base, productId: "b", purchaseMode: "quote" as const, unitPrice: 99, quantity: 3 };
    expect(payableSubtotal([payable, quote])).toBe(20);
  });
});
