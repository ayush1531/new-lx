/**
 * tokenStore — manages auth tokens entirely in localStorage.
 *
 * The Supabase SDK is disabled for session persistence so it never
 * makes direct calls to supabase.co from the browser.
 * All token reads/writes go through here.
 */

const KEYS = {
  ACCESS:    "nl_access_token",
  REFRESH:   "nl_refresh_token",
  EXPIRES_AT:"nl_expires_at",   // unix seconds
} as const;

export interface StoredTokens {
  access_token: string;
  refresh_token: string;
  expires_at: number;
}

export const tokenStore = {
  /** Save tokens returned by /api/auth/login or /api/auth/signup */
  set(tokens: StoredTokens): void {
    localStorage.setItem(KEYS.ACCESS,     tokens.access_token);
    localStorage.setItem(KEYS.REFRESH,    tokens.refresh_token);
    localStorage.setItem(KEYS.EXPIRES_AT, String(tokens.expires_at));
  },

  get(): StoredTokens | null {
    const access    = localStorage.getItem(KEYS.ACCESS);
    const refresh   = localStorage.getItem(KEYS.REFRESH);
    const expiresAt = Number(localStorage.getItem(KEYS.EXPIRES_AT) ?? 0);
    if (!access || !refresh) return null;
    return { access_token: access, refresh_token: refresh, expires_at: expiresAt };
  },

  getAccessToken(): string | null {
    return localStorage.getItem(KEYS.ACCESS);
  },

  /** True when the token expires within the next 5 minutes */
  isExpiringSoon(): boolean {
    const expiresAt = Number(localStorage.getItem(KEYS.EXPIRES_AT) ?? 0);
    const nowSeconds = Date.now() / 1000;
    return expiresAt > 0 && expiresAt - nowSeconds < 300;
  },

  isExpired(): boolean {
    const expiresAt = Number(localStorage.getItem(KEYS.EXPIRES_AT) ?? 0);
    return expiresAt > 0 && Date.now() / 1000 >= expiresAt;
  },

  clear(): void {
    localStorage.removeItem(KEYS.ACCESS);
    localStorage.removeItem(KEYS.REFRESH);
    localStorage.removeItem(KEYS.EXPIRES_AT);
  },

  /**
   * Decode the JWT sub (user ID) locally — no network call needed.
   * Returns null when there is no token or it can't be parsed.
   */
  getUserId(): string | null {
    const token = localStorage.getItem(KEYS.ACCESS);
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return (payload.sub as string) ?? null;
    } catch {
      return null;
    }
  },
};
