import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatPrice } from "@/components/store/PriceTag";
import type { Order } from "@/lib/types/db";

export const metadata = { title: "Dashboard — Woolberry Admin" };

async function counts() {
  const supabase = await createClient();
  const [products, active, categories, orders, quotes] = await Promise.all([
    supabase.from("products").select("id", { count: "exact", head: true }),
    supabase.from("products").select("id", { count: "exact", head: true }).eq("status", "active"),
    supabase.from("categories").select("id", { count: "exact", head: true }),
    supabase.from("orders").select("id", { count: "exact", head: true }),
    supabase.from("orders").select("id", { count: "exact", head: true }).eq("type", "quote").eq("status", "quoted"),
  ]);
  return {
    products: products.count ?? 0, active: active.count ?? 0,
    categories: categories.count ?? 0, orders: orders.count ?? 0, quotes: quotes.count ?? 0,
  };
}

export default async function Dashboard() {
  const c = await counts();
  const supabase = await createClient();
  const { data: recent } = await supabase
    .from("orders").select("*").order("created_at", { ascending: false }).limit(5);
  const orders = (recent as Order[]) ?? [];

  const cards = [
    { label: "Products", value: c.products, href: "/admin/products" },
    { label: "Active", value: c.active, href: "/admin/products" },
    { label: "Categories", value: c.categories, href: "/admin/categories" },
    { label: "Orders", value: c.orders, href: "/admin/orders" },
    { label: "Open quotes", value: c.quotes, href: "/admin/orders" },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl text-taupe-deep">Dashboard</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {cards.map((k) => (
          <Link key={k.label} href={k.href} className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
            <div className="font-display text-3xl text-taupe-deep">{k.value}</div>
            <div className="mt-1 text-xs uppercase tracking-wider text-muted">{k.label}</div>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 font-display text-xl text-taupe-deep">Recent orders</h2>
      <div className="mt-4 overflow-hidden rounded-2xl border border-black/5 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-sand/60 text-left text-xs uppercase tracking-wider text-muted">
            <tr><th className="px-4 py-3">Buyer</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Total</th><th className="px-4 py-3">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {orders.length === 0 && <tr><td colSpan={4} className="px-4 py-6 text-center text-muted">No orders yet.</td></tr>}
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="px-4 py-3">{o.buyer_name}<div className="text-xs text-muted">{o.buyer_email}</div></td>
                <td className="px-4 py-3 capitalize">{o.type}</td>
                <td className="px-4 py-3">{formatPrice(o.subtotal, o.currency)}</td>
                <td className="px-4 py-3 capitalize">{o.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
