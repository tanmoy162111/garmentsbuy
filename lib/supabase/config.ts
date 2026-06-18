/** Shared Supabase env access + a guard for Layer-1-only deployments. */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/** True only when both public Supabase vars are present. Store/admin features
 *  check this and degrade gracefully ("coming soon") when unconfigured, so the
 *  marketing site keeps building and running without a database. */
export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
