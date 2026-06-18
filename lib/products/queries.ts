import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Product, Category } from "@/lib/types/db";

/**
 * Catalog reads. Every function returns an empty/null result when Supabase is
 * not configured, so the store pages fall back to the Layer 1 static gateway
 * and the build/runtime never fail for lack of a database.
 */

export async function getCategories(): Promise<Category[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  const { data } = await supabase.from("categories").select("*").order("position");
  return (data as Category[]) ?? [];
}

export async function getActiveProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("status", "active")
    .order("created_at", { ascending: false });
  return (data as Product[]) ?? [];
}

export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  const { data: cat } = await supabase.from("categories").select("id").eq("slug", categorySlug).single();
  if (!cat) return [];
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("status", "active")
    .eq("category_id", cat.id)
    .order("created_at", { ascending: false });
  return (data as Product[]) ?? [];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("status", "active")
    .maybeSingle();
  return (data as Product | null) ?? null;
}
