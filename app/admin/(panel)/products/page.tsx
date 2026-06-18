import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatPrice } from "@/components/store/PriceTag";
import { deleteProduct } from "./actions";
import type { Product } from "@/lib/types/db";

export const metadata = { title: "Products — Woolberry Admin" };

export default async function AdminProducts() {
  const supabase = await createClient();
  const { data } = await supabase.from("products").select("*").order("created_at", { ascending: false });
  const products = (data as Product[]) ?? [];

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-taupe-deep">Products</h1>
        <Link href="/admin/products/new" className="rounded-full bg-taupe px-5 py-2 text-sm font-semibold text-cream hover:bg-taupe-deep">New product</Link>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-black/5 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-sand/60 text-left text-xs uppercase tracking-wider text-muted">
            <tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Price</th><th className="px-4 py-3">MOQ</th><th className="px-4 py-3">Mode</th><th className="px-4 py-3">Status</th><th className="px-4 py-3"></th></tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {products.length === 0 && <tr><td colSpan={6} className="px-4 py-6 text-center text-muted">No products yet.</td></tr>}
            {products.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3">{p.name}<div className="text-xs text-muted">/{p.slug}</div></td>
                <td className="px-4 py-3">{formatPrice(p.base_price, p.currency)}</td>
                <td className="px-4 py-3">{p.moq}</td>
                <td className="px-4 py-3 capitalize">{p.purchase_mode}</td>
                <td className="px-4 py-3 capitalize">{p.status}</td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/products/${p.id}`} className="text-gold hover:underline">Edit</Link>
                  <form action={deleteProduct} className="ml-3 inline">
                    <input type="hidden" name="id" value={p.id} />
                    <button className="text-red-600 hover:underline">Delete</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
