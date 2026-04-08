import { Router } from "express";
import { adminSupabase } from "../lib/supabase.js";
import { optionalAuth } from "../middleware/auth.js";
import { ok, notFound, serverError } from "../lib/respond.js";

const router = Router();

/**
 * GET /api/categories
 * Returns all categories ordered by display_order,
 * including a product_count per category.
 * Public — no auth required.
 */
router.get("/", optionalAuth, async (req, res, next) => {
  try {
    const [{ data: cats, error: catErr }, { data: prods, error: prodErr }] =
      await Promise.all([
        adminSupabase
          .from("categories")
          .select("id, name, slug, image_url, display_order")
          .order("display_order"),
        adminSupabase.from("products").select("category_slug"),
      ]);

    if (catErr) return serverError(res, catErr.message, req);
    if (prodErr) return serverError(res, prodErr.message, req);

    const countMap: Record<string, number> = {};
    for (const p of prods ?? []) {
      countMap[p.category_slug] = (countMap[p.category_slug] ?? 0) + 1;
    }

    const data = (cats ?? []).map((c) => ({
      ...c,
      product_count: countMap[c.slug] ?? 0,
    }));

    return ok(res, data, req);
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/categories/:slug
 * Returns a single category by slug.
 */
router.get("/:slug", optionalAuth, async (req, res, next) => {
  try {
    const { data, error } = await adminSupabase
      .from("categories")
      .select("id, name, slug, image_url, display_order")
      .eq("slug", req.params.slug)
      .single();

    if (error || !data) return notFound(res, `Category "${req.params.slug}" not found.`, req);

    return ok(res, data, req);
  } catch (err) {
    next(err);
  }
});

export default router;
