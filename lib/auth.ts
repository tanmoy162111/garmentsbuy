import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Profile } from "@/lib/types/db";

/** Current authenticated user (or null). */
export async function getSessionUser() {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  return data.user;
}

/**
 * Server guard for admin pages: redirects to /admin/login unless the signed-in
 * user has an `admin` profile role. Returns the profile when authorized.
 */
export async function requireAdmin(): Promise<Profile> {
  if (!isSupabaseConfigured) redirect("/admin/login");
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/admin/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", auth.user.id)
    .maybeSingle();

  if (!profile || (profile as Profile).role !== "admin") redirect("/admin/login");
  return profile as Profile;
}
