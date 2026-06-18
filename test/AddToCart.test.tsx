import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach } from "vitest";
import { AddToCart } from "@/components/store/AddToCart";
import { CartProvider } from "@/lib/cart/CartContext";
import type { Product } from "@/lib/types/db";

const product = (over: Partial<Product> = {}): Product => ({
  id: "p1", slug: "tee", name: "Tee", category_id: null, description: null, fabric: null,
  base_price: 12, currency: "USD", moq: 50, sizes: [], colors: [], images: [],
  purchase_mode: "both", status: "active", created_at: "", updated_at: "", ...over,
});

describe("AddToCart", () => {
  beforeEach(() => localStorage.clear());

  it("labels a small 'both' order as a cart purchase", () => {
    render(<CartProvider><AddToCart product={product({ moq: 50 })} /></CartProvider>);
    // default qty 1 < moq 50 → payable
    expect(screen.getByRole("button", { name: /add to cart/i })).toBeInTheDocument();
  });

  it("labels a quote-only product as a quote request", () => {
    render(<CartProvider><AddToCart product={product({ purchase_mode: "quote" })} /></CartProvider>);
    expect(screen.getByRole("button", { name: /add to quote request/i })).toBeInTheDocument();
  });

  it("confirms after adding to cart", async () => {
    const user = userEvent.setup();
    render(<CartProvider><AddToCart product={product({ purchase_mode: "online" })} /></CartProvider>);
    await user.click(screen.getByRole("button", { name: /add to cart/i }));
    expect(screen.getByRole("button", { name: /added/i })).toBeInTheDocument();
  });
});
