"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth";

/** Upsert a site_content block. `value` is submitted as JSON text and parsed;
 *  invalid JSON returns an error string instead of saving. */
export async function saveContent(formData: FormData): Promise<{ ok: boolean; error?: string }> {
  await requireAdmin();
  const key = String(formData.get("key") ?? "").trim();
  const raw = String(formData.get("value") ?? "");
  if (!key) return { ok: false, error: "Missing key." };

  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return { ok: false, error: "Value must be valid JSON." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("site_content").upsert({ key, value }, { onConflict: "key" });
  if (error) return { ok: false, error: error.message };

  revalidatePath("/", "layout");
  return { ok: true };
}
