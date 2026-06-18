"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth";
import type { OrderStatus } from "@/lib/types/db";

export async function updateOrderStatus(formData: FormData) {
  await requireAdmin();
  const supabase = await createClient();
  const id = String(formData.get("id"));
  const status = String(formData.get("status")) as OrderStatus;
  await supabase.from("orders").update({ status }).eq("id", id);
  revalidatePath("/admin/orders");
}
