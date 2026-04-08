import { Router } from "express";
import { createClient } from "@supabase/supabase-js";
import { adminSupabase } from "../lib/supabase.js";
import { ENV } from "../env.js";
import { requireAuth, optionalAuth } from "../middleware/auth.js";
import {
  ok,
  created,
  noContent,
  badRequest,
  authError,
  notFound,
  conflict,
  serverError,
} from "../lib/respond.js";

const router = Router();

/**
 * Create a fresh Supabase client with the anon key.
 * Used for auth operations that the user initiates (signUp, signIn)
 * so Supabase's own session / email-confirm flow runs normally.
 */
function anonClient() {
  return createClient(ENV.SUPABASE_URL, ENV.SUPABASE_ANON_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

// ─── POST /api/auth/signup ─────────────────────────────────────────
/**
 * Register a new user.
 * Body: { email, password, metadata: { title, first_name, last_name, phone_code, phone, dob_month, subscribe_newsletter } }
 * Returns: { user, session?, needsEmailConfirmation }
 */
router.post("/signup", async (req, res, next) => {
  try {
    const { email, password, metadata = {} } = req.body as {
      email?: string;
      password?: string;
      metadata?: Record<string, unknown>;
    };

    if (!email?.trim())    return badRequest(res, "Email is required.", req);
    if (!password)         return badRequest(res, "Password is required.", req);
    if (password.length < 6)
      return badRequest(res, "Password must be at least 6 characters.", req);

    const origin = req.headers.origin ?? ENV.FRONTEND_URL;
    const redirectTo = `${origin}/auth/callback`;

    const { data, error } = await anonClient().auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        emailRedirectTo: redirectTo,
        data: metadata,
      },
    });

    if (error) {
      if (error.message.toLowerCase().includes("already registered")) {
        return conflict(res, "An account with this email already exists.", req);
      }
      return authError(res, error.message, req);
    }

    const needsEmailConfirmation = !data.session;

    return created(
      res,
      {
        user: data.user
          ? {
              id: data.user.id,
              email: data.user.email,
              metadata: data.user.user_metadata,
              createdAt: data.user.created_at,
            }
          : null,
        session: data.session
          ? {
              access_token: data.session.access_token,
              refresh_token: data.session.refresh_token,
              expires_at: data.session.expires_at,
            }
          : null,
        needsEmailConfirmation,
      },
      req,
      needsEmailConfirmation
        ? "Account created. Please check your email to confirm."
        : "Account created successfully. Welcome!"
    );
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/auth/login ──────────────────────────────────────────
/**
 * Sign in with email + password.
 * Body: { email, password }
 * Returns: { user, session: { access_token, refresh_token, expires_at } }
 */
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body as {
      email?: string;
      password?: string;
    };

    if (!email?.trim()) return badRequest(res, "Email is required.", req);
    if (!password)      return badRequest(res, "Password is required.", req);

    const { data, error } = await anonClient().auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });

    if (error) {
      return authError(
        res,
        error.message.includes("Invalid login credentials")
          ? "Incorrect email or password."
          : error.message,
        req
      );
    }

    return ok(
      res,
      {
        user: {
          id: data.user.id,
          email: data.user.email,
          metadata: data.user.user_metadata,
          createdAt: data.user.created_at,
        },
        session: {
          access_token: data.session.access_token,
          refresh_token: data.session.refresh_token,
          expires_at: data.session.expires_at,
        },
      },
      req,
      "Welcome back!"
    );
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/auth/logout ─────────────────────────────────────────
/**
 * Sign out the current user.
 * Requires Authorization header.
 * Invalidates the user's session server-side.
 */
router.post("/logout", requireAuth, async (req, res, next) => {
  try {
    await adminSupabase.auth.admin.signOut(req.user!.id);
    return noContent(res, req);
  } catch (err) {
    next(err);
  }
});

// ─── GET /api/auth/me ──────────────────────────────────────────────
/**
 * Return the currently authenticated user + their profile.
 * Requires Authorization header.
 */
router.get("/me", requireAuth, async (req, res, next) => {
  try {
    const { data: userData, error: userErr } =
      await adminSupabase.auth.admin.getUserById(req.user!.id);

    if (userErr || !userData.user) {
      return notFound(res, "User not found.", req);
    }

    // Fetch profile row if it exists
    const { data: profile } = await adminSupabase
      .from("profiles")
      .select("title, first_name, last_name, phone_code, phone, dob_month, subscribe_newsletter")
      .eq("id", req.user!.id)
      .single();

    return ok(
      res,
      {
        id: userData.user.id,
        email: userData.user.email,
        metadata: userData.user.user_metadata,
        profile: profile ?? null,
        createdAt: userData.user.created_at,
        lastSignIn: userData.user.last_sign_in_at,
      },
      req
    );
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/auth/forgot-password ───────────────────────────────
/**
 * Send a password reset email.
 * Body: { email }
 */
router.post("/forgot-password", async (req, res, next) => {
  try {
    const { email } = req.body as { email?: string };
    if (!email?.trim()) return badRequest(res, "Email is required.", req);

    const origin = req.headers.origin ?? ENV.FRONTEND_URL;
    const redirectTo = `${origin}/auth/callback`;

    const { error } = await anonClient().auth.resetPasswordForEmail(
      email.trim().toLowerCase(),
      { redirectTo }
    );

    if (error) return serverError(res, error.message, req);

    // Always respond with success regardless of whether the email exists
    // (prevents email enumeration)
    return ok(res, null, req, "If an account exists, a reset link has been sent.");
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/auth/refresh ────────────────────────────────────────
/**
 * Refresh an access token using a refresh token.
 * Body: { refresh_token }
 * Returns: new { access_token, refresh_token, expires_at }
 */
router.post("/refresh", async (req, res, next) => {
  try {
    const { refresh_token } = req.body as { refresh_token?: string };
    if (!refresh_token) return badRequest(res, "refresh_token is required.", req);

    const { data, error } = await anonClient().auth.refreshSession({
      refresh_token,
    });

    if (error || !data.session) {
      return authError(res, "Invalid or expired refresh token.", req);
    }

    return ok(
      res,
      {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
        expires_at: data.session.expires_at,
      },
      req
    );
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/auth/update-password ───────────────────────────────
/**
 * Update the currently authenticated user's password.
 * Body: { password }
 * PROTECTED — requires valid Bearer token.
 */
router.post("/update-password", requireAuth, async (req, res, next) => {
  try {
    const { password } = req.body as { password?: string };
    if (!password)           return badRequest(res, "password is required.", req);
    if (password.length < 6) return badRequest(res, "Password must be at least 6 characters.", req);

    const { error } = await adminSupabase.auth.admin.updateUserById(req.user!.id, {
      password,
    });

    if (error) return serverError(res, error.message, req);

    return ok(res, null, req, "Password updated successfully.");
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/auth/magic-link ─────────────────────────────────────
/**
 * Send a magic-link (OTP) sign-in email.
 * Body: { email }
 */
router.post("/magic-link", optionalAuth, async (req, res, next) => {
  try {
    const { email } = req.body as { email?: string };
    if (!email?.trim()) return badRequest(res, "Email is required.", req);

    const emailRedirectTo = `${req.headers.origin ?? ENV.FRONTEND_URL}/auth/callback`;

    const { error } = await anonClient().auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: { emailRedirectTo },
    });

    if (error) return serverError(res, error.message, req);

    return ok(res, null, req, "Check your inbox for the sign-in link.");
  } catch (err) {
    next(err);
  }
});

export default router;
