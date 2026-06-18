"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth";
import type { PurchaseMode, ProductStatus } from "@/lib/types/db";

const list = (v: FormDataEntryValue | null) =>
  String(v ?? "").split(",").map((s) => s.trim()).filter(Boolean);

export async function upsertProduct(formData: FormData) {
  await requireAdmin();
  const supabase = await createClient();
  const id = String(formData.get("id") ?? "");

  const row = {
    slug: String(formData.get("slug") ?? "").trim(),
    name: String(formData.get("name") ?? "").trim(),
    category_id: String(formData.get("category_id") ?? "") || null,
    description: String(formData.get("description") ?? "") || null,
    fabric: String(formData.get("fabric") ?? "") || null,
    base_price: Number(formData.get("base_price") ?? 0),
    currency: String(formData.get("currency") ?? "USD"),
    moq: Number(formData.get("moq") ?? 1),
    sizes: list(formData.get("sizes")),
    colors: list(formData.get("colors")),
    images: list(formData.get("images")),
    purchase_mode: (String(formData.get("purchase_mode") ?? "both") as PurchaseMode),
    status: (String(formData.get("status") ?? "draft") as ProductStatus),
  };

  if (id) await supabase.from("products").update(row).eq("id", id);
  else await supabase.from("products").insert(row);

  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function deleteProduct(formData: FormData) {
  await requireAdmin();
  const supabase = await createClient();
  await supabase.from("products").delete().eq("id", String(formData.get("id")));
  revalidatePath("/admin/products");
}
