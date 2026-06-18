import { createClient } from "@/lib/supabase/server";
import { formatPrice } from "@/components/store/PriceTag";
import { updateOrderStatus } from "./actions";
import type { Order, OrderItem, OrderStatus } from "@/lib/types/db";

export const metadata = { title: "Orders & Quotes — Woolberry Admin" };

const STATUSES: OrderStatus[] = ["pending", "paid", "quoted", "confirmed", "cancelled"];

export default async function AdminOrders() {
  const supabase = await createClient();
  const { data: orderData } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
  const orders = (orderData as Order[]) ?? [];
  const { data: itemData } = await supabase.from("order_items").select("*");
  const items = (itemData as OrderItem[]) ?? [];
  const itemsByOrder = new Map<string, OrderItem[]>();
  for (const it of items) itemsByOrder.set(it.order_id, [...(itemsByOrder.get(it.order_id) ?? []), it]);

  return (
    <div>
      <h1 className="font-display text-3xl text-taupe-deep">Orders & Quotes</h1>
      <div className="mt-6 space-y-4">
        {orders.length === 0 && <p className="rounded-2xl border border-black/5 bg-white p-6 text-center text-muted">No orders yet.</p>}
        {orders.map((o) => (
          <article key={o.id} className="rounded-2xl border border-black/5 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="font-semibold text-taupe-deep">
                  {o.buyer_name}
                  <span className={`ml-2 rounded px-2 py-0.5 text-xs ${o.type === "quote" ? "bg-gold/15 text-gold" : "bg-slate/15 text-slate"}`}>{o.type}</span>
                </div>
                <div className="text-xs text-muted">{o.buyer_email}{o.buyer_company ? ` · ${o.buyer_company}` : ""}{o.buyer_phone ? ` · ${o.buyer_phone}` : ""}</div>
                <div className="text-xs text-muted">{new Date(o.created_at).toLocaleString()}</div>
              </div>
              <div className="text-right">
                <div className="font-display text-lg text-taupe-deep">{formatPrice(o.subtotal, o.currency)}</div>
                <form action={updateOrderStatus} className="mt-1 flex items-center gap-2">
                  <input type="hidden" name="id" value={o.id} />
                  <select name="status" defaultValue={o.status} className="rounded-lg border border-black/15 bg-white px-2 py-1 text-xs">
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <button className="rounded-full bg-taupe px-3 py-1 text-xs font-semibold text-cream hover:bg-taupe-deep">Update</button>
                </form>
              </div>
            </div>
            <ul className="mt-3 border-t border-black/5 pt-3 text-sm">
              {(itemsByOrder.get(o.id) ?? []).map((it) => (
                <li key={it.id} className="flex justify-between py-0.5 text-muted">
                  <span>{it.quantity} × {it.product_name}{[it.size, it.color].filter(Boolean).length ? ` (${[it.size, it.color].filter(Boolean).join(", ")})` : ""}</span>
                  <span>{formatPrice(it.line_total, o.currency)}</span>
                </li>
              ))}
            </ul>
            {o.notes && <p className="mt-2 text-xs italic text-muted">Notes: {o.notes}</p>}
          </article>
        ))}
      </div>
    </div>
  );
}
