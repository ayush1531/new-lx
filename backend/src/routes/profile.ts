import { Router } from "express";
import { adminSupabase } from "../lib/supabase.js";
import { requireAuth } from "../middleware/auth.js";
import { ok, notFound, serverError } from "../lib/respond.js";

const router = Router();

const PROFILE_FIELDS =
  "id, email, title, first_name, last_name, phone_code, phone, dob_month, subscribe_newsletter, created_at";

/**
 * GET /api/profile
 * Returns the logged-in user's profile.
 * PROTECTED — requires valid Bearer token.
 */
router.get("/", requireAuth, async (req, res, next) => {
  try {
    const { data, error } = await adminSupabase
      .from("profiles")
      .select(PROFILE_FIELDS)
      .eq("id", req.user!.id)
      .single();

    if (error || !data) return notFound(res, "Profile not found.", req);

    return ok(res, data, req);
  } catch (err) {
    next(err);
  }
});

/**
 * PATCH /api/profile
 * Update the logged-in user's profile fields.
 * PROTECTED — requires valid Bearer token.
 */
router.patch("/", requireAuth, async (req, res, next) => {
  try {
    const allowed = [
      "title",
      "first_name",
      "last_name",
      "phone_code",
      "phone",
      "dob_month",
      "subscribe_newsletter",
    ] as const;

    const updates: Record<string, unknown> = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    const { data, error } = await adminSupabase
      .from("profiles")
      .update(updates)
      .eq("id", req.user!.id)
      .select(PROFILE_FIELDS)
      .single();

    if (error) return serverError(res, error.message, req);

    return ok(res, data, req, "Profile updated.");
  } catch (err) {
    next(err);
  }
});

export default router;
