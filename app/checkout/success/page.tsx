"use client";
import { useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { useCart } from "@/lib/cart/CartContext";

export default function CheckoutSuccess() {
  const { clear } = useCart();
  useEffect(() => { clear(); }, [clear]);
  return (
    <section className="bg-cream pt-32 pb-20">
      <Container>
        <h1 className="font-display text-4xl text-taupe-deep">Thank you — payment received</h1>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Your order is confirmed and our team will be in touch about production and shipment.
          A receipt has been sent to your email.
        </p>
        <Link href="/products" className="mt-8 inline-block text-gold underline-offset-4 hover:underline">Continue browsing →</Link>
      </Container>
    </section>
  );
}
