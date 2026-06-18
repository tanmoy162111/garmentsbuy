"use client";
import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import type { CartLine } from "@/lib/types/db";
import { addLine, setQuantity, removeLine, cartSubtotal } from "./storage";

const STORAGE_KEY = "woolberry-cart";

type LineKey = { productId: string; size?: string; color?: string };

type CartValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (line: CartLine) => void;
  setQty: (key: LineKey, quantity: number) => void;
  remove: (key: LineKey) => void;
  clear: () => void;
};

const CartCtx = createContext<CartValue | null>(null);

/** Read the persisted cart. Returns [] on the server (no localStorage). */
function loadCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartLine[]) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  // Lazy initializer hydrates from localStorage on the client without a
  // setState-in-effect (server renders []).
  const [lines, setLines] = useState<CartLine[]>(loadCart);

  // Persist on every change. Writing to storage is not a setState, so no
  // cascading-render concerns.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* storage full / unavailable — non-fatal */
    }
  }, [lines]);

  const add = useCallback((line: CartLine) => setLines((l) => addLine(l, line)), []);
  const setQty = useCallback((key: LineKey, q: number) => setLines((l) => setQuantity(l, key, q)), []);
  const remove = useCallback((key: LineKey) => setLines((l) => removeLine(l, key)), []);
  const clear = useCallback(() => setLines([]), []);

  const count = lines.reduce((n, l) => n + l.quantity, 0);
  const value: CartValue = { lines, count, subtotal: cartSubtotal(lines), add, setQty, remove, clear };

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart(): CartValue {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
