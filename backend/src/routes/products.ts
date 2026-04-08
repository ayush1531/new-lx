import { Router } from "express";
import { adminSupabase } from "../lib/supabase.js";
import { optionalAuth } from "../middleware/auth.js";
import { ok, notFound, badRequest, serverError } from "../lib/respond.js";

const router = Router();

const PRODUCT_SELECT = `
  id, name, category_slug, subcategory, price, currency,
  image_url, hover_image_url, images, description, details, colors,
  is_new, is_featured, created_at,
  categories ( name )
`.trim();

/**
 * GET /api/products
 * All products. Optional query params:
 *   ?is_new=true  ?is_featured=true  ?limit=N
 */
router.get("/", optionalAuth, async (req, res, next) => {
  try {
    let query = adminSupabase
      .from("products")
      .select(PRODUCT_SELECT)
      .order("created_at", { ascending: false });

    if (req.query.is_new === "true")      query = query.eq("is_new", true);
    if (req.query.is_featured === "true") query = query.eq("is_featured", true);
    if (req.query.limit) {
      const limit = Number(req.query.limit);
      if (isNaN(limit) || limit < 1) return badRequest(res, "limit must be a positive integer.", req);
      query = query.limit(limit);
    }

    const { data, error } = await query;
    if (error) return serverError(res, error.message, req);

    return ok(res, data ?? [], req);
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/products/search?q=
 * Full-text search on name, subcategory, description.
 */
router.get("/search", optionalAuth, async (req, res, next) => {
  try {
    const q = String(req.query.q ?? "").trim();
    if (!q || q.length < 2) return ok(res, [], req);

    const { data, error } = await adminSupabase
      .from("products")
      .select(PRODUCT_SELECT)
      .or(`name.ilike.%${q}%,subcategory.ilike.%${q}%,description.ilike.%${q}%`)
      .order("created_at", { ascending: false })
      .limit(20);

    if (error) return serverError(res, error.message, req);

    return ok(res, data ?? [], req);
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/products/category/:slug
 * All products in a category.
 * Optional ?sort=price-asc|price-desc|new|featured
 */
router.get("/category/:slug", optionalAuth, async (req, res, next) => {
  try {
    const { slug } = req.params;
    const sort = String(req.query.sort ?? "");

    let query = adminSupabase
      .from("products")
      .select(PRODUCT_SELECT)
      .eq("category_slug", slug);

    if      (sort === "price-asc")   query = query.order("price", { ascending: true });
    else if (sort === "price-desc")  query = query.order("price", { ascending: false });
    else if (sort === "new")         query = query.eq("is_new", true).order("created_at", { ascending: false });
    else if (sort === "featured")    query = query.order("is_featured", { ascending: false });
    else                             query = query.order("created_at", { ascending: false });

    const { data, error } = await query;
    if (error) return serverError(res, error.message, req);

    return ok(res, data ?? [], req);
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/products/:id/related
 * Related products in the same category (excludes this product).
 */
router.get("/:id/related", optionalAuth, async (req, res, next) => {
  try {
    const limit = Number(req.query.limit ?? 4);

    const { data: product, error: pErr } = await adminSupabase
      .from("products")
      .select("category_slug")
      .eq("id", req.params.id)
      .single();

    if (pErr || !product) return ok(res, [], req);

    const { data, error } = await adminSupabase
      .from("products")
      .select(PRODUCT_SELECT)
      .eq("category_slug", product.category_slug)
      .neq("id", req.params.id)
      .limit(limit);

    if (error) return serverError(res, error.message, req);

    return ok(res, data ?? [], req);
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/products/:id
 * Single product by ID.
 */
router.get("/:id", optionalAuth, async (req, res, next) => {
  try {
    const { data, error } = await adminSupabase
      .from("products")
      .select(PRODUCT_SELECT)
      .eq("id", req.params.id)
      .single();

    if (error || !data) return notFound(res, `Product "${req.params.id}" not found.`, req);

    return ok(res, data, req);
  } catch (err) {
    next(err);
  }
});

export default router;
