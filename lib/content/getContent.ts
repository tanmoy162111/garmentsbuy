import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/**
 * Read a CMS-editable content block by key from `site_content`, falling back to
 * the compiled-in default (from `lib/content.ts`) when the row is missing or
 * Supabase isn't configured. This is what lets the marketing site render
 * whether or not the database/CMS has been set up.
 */
export async function getContent<T>(key: string, fallback: T): Promise<T> {
  if (!isSupabaseConfigured) return fallback;
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("site_content").select("value").eq("key", key).maybeSingle();
    return (data?.value as T) ?? fallback;
  } catch {
    return fallback;
  }
}
