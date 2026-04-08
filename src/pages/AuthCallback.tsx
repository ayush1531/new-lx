/**
 * AuthCallback — handles Supabase email-link redirects.
 *
 * Supabase puts tokens in the URL hash:
 *   #access_token=...&refresh_token=...&expires_at=...&type=signup|recovery|magiclink
 *
 * We parse these directly (NO supabase SDK calls) → store in tokenStore
 * → call /api/auth/me → redirect to the right page.
 */
import { useEffect, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import type { StoredTokens } from "@/lib/tokenStore";

function parseHash(): Record<string, string> {
  return Object.fromEntries(
    new URLSearchParams(window.location.hash.replace(/^#/, ""))
  );
}

export default function AuthCallback() {
  const navigate = useNavigate();
  const { setSessionFromTokens } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const handled = useRef(false);

  useEffect(() => {
    if (handled.current) return;
    handled.current = true;

    const hash = parseHash();

    // Supabase error in hash (e.g. expired link)
    if (hash.error_description) {
      setError(decodeURIComponent(hash.error_description.replace(/\+/g, " ")));
      return;
    }

    const { access_token, refresh_token, expires_at, type } = hash;

    if (!access_token || !refresh_token) {
      setError("No tokens found in the confirmation link. It may have already been used.");
      return;
    }

    const tokens: StoredTokens = {
      access_token,
      refresh_token,
      expires_at: Number(expires_at ?? 0),
    };

    // Store tokens + load user from backend (no supabase.co call)
    setSessionFromTokens(tokens)
      .then(() => {
        // Clean the hash from the URL (security hygiene)
        window.history.replaceState(null, "", window.location.pathname);

        if (type === "recovery") {
          // Password reset — redirect to the update-password page
          navigate("/update-password", { replace: true });
        } else {
          // signup / magiclink / any other type — go home
          const greeting = type === "signup" ? "Your account is confirmed. Welcome!" : "You're signed in!";
          toast.success(greeting);
          navigate("/", { replace: true });
        }
      })
      .catch(() => {
        setError("We couldn't verify your session. Please sign in again.");
        window.history.replaceState(null, "", window.location.pathname);
      });
  }, [navigate, setSessionFromTokens]);

  // ── Error state ──────────────────────────────────────────────────
  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <div className="text-center max-w-sm">
          <Link to="/" className="font-heading text-lg tracking-luxury uppercase inline-block mb-10">
            NewLuxe
          </Link>
          <div className="mb-6 w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
              <path
                d="M10 6v4m0 4h.01M19 10a9 9 0 11-18 0 9 9 0 0118 0z"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                className="stroke-destructive"
              />
            </svg>
          </div>
          <h2 className="font-heading text-xl mb-3">Link expired</h2>
          <p className="text-sm text-muted-foreground mb-8 leading-relaxed">{error}</p>
          <Link
            to="/?login=1"
            className="inline-block bg-foreground text-background px-8 py-3.5 text-xs tracking-luxury uppercase font-medium hover:opacity-90 transition-opacity"
          >
            Back to sign in
          </Link>
        </div>
      </div>
    );
  }

  // ── Loading state ─────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="text-center">
        <Link to="/" className="font-heading text-lg tracking-luxury uppercase inline-block mb-12">
          NewLuxe
        </Link>
        <div className="flex justify-center mb-6">
          <div
            className="w-8 h-8 border-2 border-foreground/20 border-t-foreground rounded-full"
            style={{ animation: "spin 0.9s linear infinite" }}
          />
        </div>
        <p className="text-sm text-muted-foreground tracking-wide">Confirming your account…</p>
      </div>
    </div>
  );
}
