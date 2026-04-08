import { createClient } from "@supabase/supabase-js";
import { ENV } from "../env.js";

/**
 * Admin client — uses service-role key to bypass RLS.
 * Only used server-side. Never exposed to the browser.
 */
export const adminSupabase = createClient(
  ENV.SUPABASE_URL,
  ENV.SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);

/**
 * Create a per-request Supabase client scoped to the caller's JWT.
 * This respects RLS — the user only sees rows they're allowed to see.
 */
export function userSupabase(accessToken: string) {
  return createClient(ENV.SUPABASE_URL, ENV.SUPABASE_ANON_KEY, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
    global: {
      headers: { Authorization: `Bearer ${accessToken}` },
    },
  });
}
