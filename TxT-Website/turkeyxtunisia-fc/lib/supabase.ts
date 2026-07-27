import { createClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client. Uses the SERVICE ROLE key, which bypasses
 * row-level security — that's fine here because this client is only ever
 * imported in server components / API routes (never sent to the browser),
 * and every write path is already gated by requireAdmin() in lib/session.ts.
 */
export function getSupabaseServer() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables. See README.md."
    );
  }
  return createClient(url, key, { auth: { persistSession: false } });
}
