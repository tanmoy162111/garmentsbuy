"use client";
import { useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { useCart } from "@/lib/cart/CartContext";

export default function QuoteReceived() {
  const { clear } = useCart();
  useEffect(() => { clear(); }, [clear]);
  return (
    <section className="bg-cream pt-32 pb-20">
      <Container>
        <h1 className="font-display text-4xl text-taupe-deep">Quote request received</h1>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Thank you. Our merchandising team will review your requirements and reply with pricing
          and terms within one business day.
        </p>
        <Link href="/products" className="mt-8 inline-block text-gold underline-offset-4 hover:underline">Continue browsing →</Link>
      </Container>
    </section>
  );
}
