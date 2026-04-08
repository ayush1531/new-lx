/**
 * AuthContext — fully backend-driven auth.
 *
 * ✅ All API calls go to /api/auth/...  (Express → Supabase admin SDK)
 * ✅ Tokens stored in localStorage via tokenStore — NO direct supabase.co calls
 * ✅ Google OAuth still uses the Supabase SDK (browser redirect — unavoidable)
 *    but the resulting tokens are captured in AuthCallback, not via SDK session.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { apiClient, ApiRequestError } from "@/lib/apiClient";
import { tokenStore, type StoredTokens } from "@/lib/tokenStore";

// ─── Domain types ─────────────────────────────────────────────────

export interface AppUser {
  id: string;
  email?: string;
  metadata: Record<string, unknown>;
  profile?: Record<string, unknown> | null;
  createdAt?: string;
  lastSignIn?: string;
}

interface AuthSession {
  access_token: string;
  refresh_token: string;
  expires_at: number;
}

// ─── API response shapes ──────────────────────────────────────────

interface LoginResponse {
  user: AppUser;
  session: AuthSession;
}

interface SignupResponse {
  user: AppUser | null;
  session: AuthSession | null;
  needsEmailConfirmation: boolean;
}

// ─── Context contract ─────────────────────────────────────────────

type AuthContextValue = {
  ready: boolean;
  configured: boolean;
  user: AppUser | null;
  isAuthenticated: boolean;
  signInWithPassword: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (args: {
    email: string;
    password: string;
    metadata: Record<string, unknown>;
  }) => Promise<{ error: Error | null; needsEmailConfirmation: boolean }>;
  signInWithGoogle: () => Promise<{ error: Error | null }>;
  signInWithMagicLink: (email: string) => Promise<{ error: Error | null }>;
  resetPassword: (email: string) => Promise<{ error: Error | null }>;
  updatePassword: (newPassword: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  /** Called by AuthCallback after parsing tokens from the URL hash */
  setSessionFromTokens: (tokens: StoredTokens) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

// ─── Helper ───────────────────────────────────────────────────────

function toError(err: unknown): Error {
  if (err instanceof Error) return err;
  return new Error(String(err));
}

// ─── Provider ─────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]   = useState<AppUser | null>(null);
  const [ready, setReady] = useState(false);
  const refreshTimer      = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Fetch /api/auth/me and update state ──────────────────────────
  const loadUser = useCallback(async (): Promise<AppUser | null> => {
    try {
      const data = await apiClient.get<AppUser>("/auth/me");
      setUser(data);
      return data;
    } catch {
      setUser(null);
      return null;
    }
  }, []);

  // ── Schedule a token refresh before expiry ────────────────────────
  const scheduleRefresh = useCallback((expiresAt: number) => {
    if (refreshTimer.current) clearTimeout(refreshTimer.current);

    const nowSeconds = Date.now() / 1000;
    // Refresh 5 minutes before expiry (or immediately if already past)
    const delayMs = Math.max(0, (expiresAt - nowSeconds - 300) * 1000);

    refreshTimer.current = setTimeout(async () => {
      const stored = tokenStore.get();
      if (!stored) return;
      try {
        const fresh = await apiClient.post<StoredTokens>("/auth/refresh", {
          refresh_token: stored.refresh_token,
        });
        tokenStore.set(fresh);
        scheduleRefresh(fresh.expires_at);
      } catch {
        // Refresh failed — clear session
        tokenStore.clear();
        setUser(null);
      }
    }, delayMs);
  }, []);

  // ── On mount: restore session from localStorage ───────────────────
  useEffect(() => {
    const stored = tokenStore.get();
    if (!stored) {
      setReady(true);
      return;
    }
    if (tokenStore.isExpired()) {
      // Try to refresh before giving up
      apiClient
        .post<StoredTokens>("/auth/refresh", { refresh_token: stored.refresh_token })
        .then((fresh) => {
          tokenStore.set(fresh);
          scheduleRefresh(fresh.expires_at);
          return loadUser();
        })
        .catch(() => { tokenStore.clear(); setUser(null); })
        .finally(() => setReady(true));
    } else {
      scheduleRefresh(stored.expires_at);
      loadUser().finally(() => setReady(true));
    }

    return () => { if (refreshTimer.current) clearTimeout(refreshTimer.current); };
  }, [loadUser, scheduleRefresh]);

  // ── setSessionFromTokens — called by AuthCallback ────────────────
  const setSessionFromTokens = useCallback(
    async (tokens: StoredTokens) => {
      tokenStore.set(tokens);
      scheduleRefresh(tokens.expires_at);
      const u = await loadUser();
      window.dispatchEvent(
        new CustomEvent("nl:auth:change", { detail: { type: "signin", userId: u?.id } })
      );
    },
    [loadUser, scheduleRefresh]
  );

  // ── signInWithPassword ────────────────────────────────────────────
  const signInWithPassword = useCallback(
    async (email: string, password: string) => {
      if (!isSupabaseConfigured)
        return { error: new Error("Not configured.") };
      try {
        const res = await apiClient.post<LoginResponse>("/auth/login", { email, password });
        tokenStore.set(res.session);
        scheduleRefresh(res.session.expires_at);
        setUser(res.user);
        window.dispatchEvent(
          new CustomEvent("nl:auth:change", { detail: { type: "signin", userId: res.user.id } })
        );
        return { error: null };
      } catch (err) {
        return { error: toError(err) };
      }
    },
    [scheduleRefresh]
  );

  // ── signUp ────────────────────────────────────────────────────────
  const signUp = useCallback(
    async (args: { email: string; password: string; metadata: Record<string, unknown> }) => {
      if (!isSupabaseConfigured)
        return { error: new Error("Not configured."), needsEmailConfirmation: false };
      try {
        const res = await apiClient.post<SignupResponse>("/auth/signup", {
          email: args.email,
          password: args.password,
          metadata: args.metadata,
        });
        if (res.session && res.user) {
          tokenStore.set(res.session);
          scheduleRefresh(res.session.expires_at);
          setUser(res.user);
          window.dispatchEvent(
            new CustomEvent("nl:auth:change", { detail: { type: "signin", userId: res.user.id } })
          );
        }
        return { error: null, needsEmailConfirmation: res.needsEmailConfirmation };
      } catch (err) {
        return { error: toError(err), needsEmailConfirmation: false };
      }
    },
    [scheduleRefresh]
  );

  // ── Google OAuth — must stay client-side (browser redirect) ──────
  const signInWithGoogle = useCallback(async () => {
    if (!supabase)
      return { error: new Error("Not configured.") };
    const redirectTo =
      typeof window !== "undefined"
        ? `${window.location.origin}/auth/callback`
        : `${window.location.origin}/auth/callback`;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo, skipBrowserRedirect: false },
    });
    return { error: error ? new Error(error.message) : null };
  }, []);

  // ── Magic link ────────────────────────────────────────────────────
  const signInWithMagicLink = useCallback(async (email: string) => {
    try {
      await apiClient.post("/auth/magic-link", { email });
      return { error: null };
    } catch (err) {
      return { error: toError(err) };
    }
  }, []);

  // ── Forgot password ───────────────────────────────────────────────
  const resetPassword = useCallback(async (email: string) => {
    try {
      await apiClient.post("/auth/forgot-password", { email });
      return { error: null };
    } catch (err) {
      return { error: toError(err) };
    }
  }, []);

  // ── Update password (user must be signed in) ──────────────────────
  const updatePassword = useCallback(async (newPassword: string) => {
    try {
      await apiClient.post("/auth/update-password", { password: newPassword });
      return { error: null };
    } catch (err) {
      return { error: toError(err) };
    }
  }, []);

  // ── Sign out ──────────────────────────────────────────────────────
  const signOut = useCallback(async () => {
    try {
      await apiClient.post("/auth/logout", {});
    } catch {
      // best-effort server invalidation
    }
    tokenStore.clear();
    if (refreshTimer.current) clearTimeout(refreshTimer.current);
    setUser(null);
    window.dispatchEvent(
      new CustomEvent("nl:auth:change", { detail: { type: "signout" } })
    );
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      ready,
      configured: isSupabaseConfigured,
      user,
      isAuthenticated: !!user,
      signInWithPassword,
      signUp,
      signInWithGoogle,
      signInWithMagicLink,
      resetPassword,
      updatePassword,
      signOut,
      setSessionFromTokens,
    }),
    [
      ready, user,
      signInWithPassword, signUp, signInWithGoogle,
      signInWithMagicLink, resetPassword, updatePassword,
      signOut, setSessionFromTokens,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
