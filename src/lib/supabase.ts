import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url    = import.meta.env.VITE_SUPABASE_URL?.trim();
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export const isSupabaseConfigured = Boolean(url && anonKey);

/**
 * The Supabase client is kept ONLY for OAuth provider redirects (Google).
 * Session persistence and token management are handled by our own
 * tokenStore + Express backend — so we disable all SDK-level auth features
 * that would make direct calls to supabase.co from the browser.
 */
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url!, anonKey!, {
      auth: {
        persistSession:    false, // we manage tokens ourselves
        autoRefreshToken:  false, // we refresh via /api/auth/refresh
        detectSessionInUrl:false, // we parse the hash in AuthCallback
        storageKey:        "nl_sb_unused",
      },
    })
  : null;
