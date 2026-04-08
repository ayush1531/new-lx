-- =============================================================
-- NewLuxe — Supabase Database Schema
-- =============================================================
-- HOW TO USE:
--   1. Open your Supabase project → SQL Editor
--   2. Paste and run this file first (schema.sql)
--   3. Then paste and run seed.sql to populate the data
-- =============================================================

-- Enable UUID helper (already available in Supabase by default)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =============================================================
-- TABLES
-- =============================================================

-- Categories ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.categories (
  id            UUID          DEFAULT gen_random_uuid() PRIMARY KEY,
  name          TEXT          NOT NULL,
  slug          TEXT          NOT NULL UNIQUE,
  image_url     TEXT,
  display_order INTEGER       NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE  public.categories            IS 'Top-level product categories shown in the category grid and mega-menu.';
COMMENT ON COLUMN public.categories.slug       IS 'URL-safe identifier used in /category/:slug routes.';
COMMENT ON COLUMN public.categories.image_url  IS 'Hero image for the category tile on the homepage.';

-- Products ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.products (
  id              TEXT          PRIMARY KEY,          -- e.g. "wh-001"
  name            TEXT          NOT NULL,
  category_slug   TEXT          NOT NULL
                    REFERENCES public.categories(slug)
                    ON DELETE CASCADE,
  subcategory     TEXT          NOT NULL DEFAULT '',
  price           NUMERIC(12,2) NOT NULL DEFAULT 0,
  currency        TEXT          NOT NULL DEFAULT 'INR',
  image_url       TEXT          NOT NULL DEFAULT '',
  hover_image_url TEXT,
  images          JSONB         NOT NULL DEFAULT '[]'::jsonb,   -- string[]
  description     TEXT          NOT NULL DEFAULT '',
  details         JSONB         NOT NULL DEFAULT '[]'::jsonb,   -- string[]
  colors          JSONB         NOT NULL DEFAULT '[]'::jsonb,   -- string[]
  is_new          BOOLEAN       NOT NULL DEFAULT FALSE,
  is_featured     BOOLEAN       NOT NULL DEFAULT FALSE,
  created_at      TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE  public.products                 IS 'Product catalogue — each row is a single product.';
COMMENT ON COLUMN public.products.id              IS 'Human-readable slug ID (e.g. wh-001). Must be unique.';
COMMENT ON COLUMN public.products.images          IS 'Ordered JSON array of full-size image URLs for the gallery.';
COMMENT ON COLUMN public.products.details         IS 'JSON array of bullet-point feature strings.';
COMMENT ON COLUMN public.products.colors          IS 'JSON array of colour option labels.';

-- =============================================================
-- INDEXES
-- =============================================================

CREATE INDEX IF NOT EXISTS idx_products_category_slug ON public.products(category_slug);
CREATE INDEX IF NOT EXISTS idx_products_is_new        ON public.products(is_new)        WHERE is_new = TRUE;
CREATE INDEX IF NOT EXISTS idx_products_is_featured   ON public.products(is_featured)   WHERE is_featured = TRUE;
CREATE INDEX IF NOT EXISTS idx_products_created_at    ON public.products(created_at DESC);

-- =============================================================
-- ROW LEVEL SECURITY
-- =============================================================

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products   ENABLE ROW LEVEL SECURITY;

-- Anyone (including unauthenticated visitors) can read ───────
CREATE POLICY "Public can read categories"
  ON public.categories FOR SELECT
  USING (true);

CREATE POLICY "Public can read products"
  ON public.products FOR SELECT
  USING (true);

-- Only authenticated users (admin) can write ─────────────────
CREATE POLICY "Authenticated can insert categories"
  ON public.categories FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can update categories"
  ON public.categories FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated can delete categories"
  ON public.categories FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated can insert products"
  ON public.products FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can update products"
  ON public.products FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated can delete products"
  ON public.products FOR DELETE
  TO authenticated
  USING (true);

-- =============================================================
-- AUTO-UPDATE updated_at
-- =============================================================

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_categories_updated_at
  BEFORE UPDATE ON public.categories
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
