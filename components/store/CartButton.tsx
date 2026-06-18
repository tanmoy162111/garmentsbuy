"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart/CartContext";

/** Navbar cart link with a live item-count badge. */
export function CartButton({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const { count } = useCart();
  return (
    <Link
      href="/cart"
      className={`relative text-sm transition-colors ${tone === "light" ? "text-ivory/85 hover:text-ivory" : "text-ink/80 hover:text-ink"}`}
      aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
    >
      Cart
      {count > 0 && (
        <span className="absolute -right-4 -top-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
