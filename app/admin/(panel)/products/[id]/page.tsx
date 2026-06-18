import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { upsertProduct } from "../actions";
import { ImageUploader } from "../ImageUploader";
import type { Product, Category } from "@/lib/types/db";

export const metadata = { title: "Edit product — Woolberry Admin" };

type Params = { params: Promise<{ id: string }> };

const cls = "w-full rounded-lg border border-black/15 bg-white px-3 py-2 text-sm";

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-semibold text-taupe-deep">{label}</span>
      {children}
    </label>
  );
}

export default async function ProductForm({ params }: Params) {
  const { id } = await params;
  const isNew = id === "new";
  const supabase = await createClient();

  const { data: cats } = await supabase.from("categories").select("*").order("name");
  const categories = (cats as Category[]) ?? [];

  let product: Product | null = null;
  if (!isNew) {
    const { data } = await supabase.from("products").select("*").eq("id", id).maybeSingle();
    product = (data as Product | null) ?? null;
    if (!product) notFound();
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl text-taupe-deep">{isNew ? "New product" : `Edit: ${product!.name}`}</h1>
      <form action={upsertProduct} className="mt-6 grid gap-4 sm:grid-cols-2">
        {!isNew && <input type="hidden" name="id" value={product!.id} />}
        <F label="Name"><input name="name" defaultValue={product?.name} required className={cls} /></F>
        <F label="Slug"><input name="slug" defaultValue={product?.slug} required className={cls} /></F>
        <F label="Category">
          <select name="category_id" defaultValue={product?.category_id ?? ""} className={cls}>
            <option value="">— none —</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </F>
        <F label="Fabric"><input name="fabric" defaultValue={product?.fabric ?? ""} className={cls} /></F>
        <F label="Base price"><input name="base_price" type="number" step="0.01" defaultValue={product?.base_price ?? 0} className={cls} /></F>
        <F label="Currency"><input name="currency" defaultValue={product?.currency ?? "USD"} className={cls} /></F>
        <F label="MOQ"><input name="moq" type="number" defaultValue={product?.moq ?? 1} className={cls} /></F>
        <F label="Purchase mode">
          <select name="purchase_mode" defaultValue={product?.purchase_mode ?? "both"} className={cls}>
            <option value="both">Both (card + quote)</option>
            <option value="online">Online only</option>
            <option value="quote">Quote only</option>
          </select>
        </F>
        <F label="Sizes (comma-separated)"><input name="sizes" defaultValue={product?.sizes.join(", ")} className={cls} /></F>
        <F label="Colors (comma-separated)"><input name="colors" defaultValue={product?.colors.join(", ")} className={cls} /></F>
        <div className="sm:col-span-2"><F label="Description"><textarea name="description" rows={3} defaultValue={product?.description ?? ""} className={cls} /></F></div>
        <F label="Status">
          <select name="status" defaultValue={product?.status ?? "draft"} className={cls}>
            <option value="draft">Draft</option>
            <option value="active">Active</option>
            <option value="archived">Archived</option>
          </select>
        </F>
        <div className="sm:col-span-2">
          <span className="mb-1 block text-sm font-semibold text-taupe-deep">Images</span>
          <ImageUploader initial={product?.images ?? []} />
        </div>
        <div className="sm:col-span-2">
          <button className="rounded-full bg-taupe px-7 py-3 text-sm font-semibold text-cream hover:bg-taupe-deep">
            {isNew ? "Create product" : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
