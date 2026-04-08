-- ================================================================
-- NewLuxe — COMPLETE SETUP SQL
-- ================================================================
-- Paste the ENTIRE contents of this file into:
--   Supabase Dashboard → SQL Editor → New query → Run
--
-- This file is safe to re-run (uses IF NOT EXISTS / ON CONFLICT).
-- It creates: profiles, categories, products tables + RLS + seed.
-- ================================================================


-- ────────────────────────────────────────────────────────────────
-- PART 1 — PROFILES (created from auth.users on signup)
-- ────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.profiles (
  id                  UUID        PRIMARY KEY
                        REFERENCES auth.users(id) ON DELETE CASCADE,
  email               TEXT,
  title               TEXT,
  first_name          TEXT,
  last_name           TEXT,
  phone_code          TEXT,
  phone               TEXT,
  dob_month           TEXT,
  subscribe_newsletter BOOLEAN    NOT NULL DEFAULT FALSE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS profiles_email_idx ON public.profiles(email);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "profiles_select_own" ON public.profiles;
CREATE POLICY "profiles_select_own"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_insert_own" ON public.profiles;
CREATE POLICY "profiles_insert_own"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- Auto-create profile when a new user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public AS $$
DECLARE
  meta JSONB := COALESCE(NEW.raw_user_meta_data, '{}'::jsonb);
BEGIN
  INSERT INTO public.profiles (
    id, email, title, first_name, last_name,
    phone_code, phone, dob_month, subscribe_newsletter
  )
  VALUES (
    NEW.id,
    NEW.email,
    NULLIF(TRIM(meta ->> 'title'), ''),
    NULLIF(TRIM(meta ->> 'first_name'), ''),
    NULLIF(TRIM(meta ->> 'last_name'), ''),
    NULLIF(TRIM(meta ->> 'phone_code'), ''),
    NULLIF(TRIM(meta ->> 'phone'), ''),
    NULLIF(TRIM(meta ->> 'dob_month'), ''),
    CASE LOWER(COALESCE(meta ->> 'subscribe_newsletter', 'false'))
      WHEN 'true' THEN TRUE ELSE FALSE
    END
  )
  ON CONFLICT (id) DO UPDATE SET
    email                = EXCLUDED.email,
    title                = COALESCE(public.profiles.title,     EXCLUDED.title),
    first_name           = COALESCE(public.profiles.first_name, EXCLUDED.first_name),
    last_name            = COALESCE(public.profiles.last_name,  EXCLUDED.last_name),
    phone_code           = COALESCE(public.profiles.phone_code, EXCLUDED.phone_code),
    phone                = COALESCE(public.profiles.phone,      EXCLUDED.phone),
    dob_month            = COALESCE(public.profiles.dob_month,  EXCLUDED.dob_month),
    subscribe_newsletter = EXCLUDED.subscribe_newsletter,
    updated_at           = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- ────────────────────────────────────────────────────────────────
-- PART 2 — CATEGORIES
-- ────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.categories (
  id            UUID          DEFAULT gen_random_uuid() PRIMARY KEY,
  name          TEXT          NOT NULL,
  slug          TEXT          NOT NULL UNIQUE,
  image_url     TEXT,
  display_order INTEGER       NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read categories" ON public.categories;
CREATE POLICY "Public can read categories"
  ON public.categories FOR SELECT USING (TRUE);

DROP POLICY IF EXISTS "Authenticated can insert categories" ON public.categories;
CREATE POLICY "Authenticated can insert categories"
  ON public.categories FOR INSERT TO authenticated WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Authenticated can update categories" ON public.categories;
CREATE POLICY "Authenticated can update categories"
  ON public.categories FOR UPDATE TO authenticated USING (TRUE);

DROP POLICY IF EXISTS "Authenticated can delete categories" ON public.categories;
CREATE POLICY "Authenticated can delete categories"
  ON public.categories FOR DELETE TO authenticated USING (TRUE);


-- ────────────────────────────────────────────────────────────────
-- PART 3 — PRODUCTS
-- ────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.products (
  id              TEXT          PRIMARY KEY,
  name            TEXT          NOT NULL,
  category_slug   TEXT          NOT NULL
                    REFERENCES public.categories(slug) ON DELETE CASCADE,
  subcategory     TEXT          NOT NULL DEFAULT '',
  price           NUMERIC(12,2) NOT NULL DEFAULT 0,
  currency        TEXT          NOT NULL DEFAULT 'INR',
  image_url       TEXT          NOT NULL DEFAULT '',
  hover_image_url TEXT,
  images          JSONB         NOT NULL DEFAULT '[]'::jsonb,
  description     TEXT          NOT NULL DEFAULT '',
  details         JSONB         NOT NULL DEFAULT '[]'::jsonb,
  colors          JSONB         NOT NULL DEFAULT '[]'::jsonb,
  is_new          BOOLEAN       NOT NULL DEFAULT FALSE,
  is_featured     BOOLEAN       NOT NULL DEFAULT FALSE,
  created_at      TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_category_slug ON public.products(category_slug);
CREATE INDEX IF NOT EXISTS idx_products_is_new        ON public.products(is_new)        WHERE is_new = TRUE;
CREATE INDEX IF NOT EXISTS idx_products_is_featured   ON public.products(is_featured)   WHERE is_featured = TRUE;
CREATE INDEX IF NOT EXISTS idx_products_created_at    ON public.products(created_at DESC);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read products" ON public.products;
CREATE POLICY "Public can read products"
  ON public.products FOR SELECT USING (TRUE);

DROP POLICY IF EXISTS "Authenticated can insert products" ON public.products;
CREATE POLICY "Authenticated can insert products"
  ON public.products FOR INSERT TO authenticated WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Authenticated can update products" ON public.products;
CREATE POLICY "Authenticated can update products"
  ON public.products FOR UPDATE TO authenticated USING (TRUE);

DROP POLICY IF EXISTS "Authenticated can delete products" ON public.products;
CREATE POLICY "Authenticated can delete products"
  ON public.products FOR DELETE TO authenticated USING (TRUE);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$;

DROP TRIGGER IF EXISTS trg_categories_updated_at ON public.categories;
CREATE TRIGGER trg_categories_updated_at
  BEFORE UPDATE ON public.categories
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_products_updated_at ON public.products;
CREATE TRIGGER trg_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();


-- ────────────────────────────────────────────────────────────────
-- PART 4 — SEED: CATEGORIES
-- ────────────────────────────────────────────────────────────────

INSERT INTO public.categories (name, slug, image_url, display_order) VALUES
('Women''s Handbags',             'womens-handbags',             'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80', 1),
('Wallets & Small Leather Goods', 'wallets-small-leather-goods', 'https://images.unsplash.com/photo-1627128424750-84267f9fdc2c?auto=format&fit=crop&w=800&q=80', 2),
('Women''s Accessories',          'womens-accessories',          'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80', 3),
('Perfumes',                      'perfumes',                    'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80', 4),
('Men''s Bags',                   'mens-bags',                   'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80', 5),
('Women''s Shoes',                'womens-shoes',                'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80', 6)
ON CONFLICT (slug) DO UPDATE SET
  name          = EXCLUDED.name,
  image_url     = EXCLUDED.image_url,
  display_order = EXCLUDED.display_order,
  updated_at    = NOW();


-- ────────────────────────────────────────────────────────────────
-- PART 5 — SEED: PRODUCTS
-- ────────────────────────────────────────────────────────────────

INSERT INTO public.products
  (id, name, category_slug, subcategory, price, currency,
   image_url, hover_image_url, images, description, details, colors, is_new, is_featured)
VALUES

-- Women's Handbags
('wh-001','Petite Malle','womens-handbags','Mini Bags',395000,'INR',
 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80"]',
 'An iconic hard-sided bag inspired by the Maison''s heritage of trunk-making. Crafted from premium calfskin leather with polished brass hardware.',
 '["Calfskin leather","Gold-tone brass hardware","Removable leather strap","Interior flat pocket","Magnetic closure"]',
 '["Black","Cognac","Cream"]', TRUE, FALSE),

('wh-002','Grand Sac Tote','womens-handbags','Tote Bags',285000,'INR',
 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80',
 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80"]',
 'A spacious tote crafted from supple leather, perfect for everyday elegance.',
 '["Smooth calfskin","Interior zip pocket","D-ring for bag charm","Canvas lining"]',
 '["Ivory","Camel","Black"]', FALSE, TRUE),

('wh-003','Pochette Étoile','womens-handbags','Shoulder Bags',225000,'INR',
 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80"]',
 'A refined shoulder bag that embodies effortless sophistication.',
 '["Grained leather","Adjustable strap","Gold hardware","Two-way zipper"]',
 '["Rose","Bordeaux","Navy"]', FALSE, FALSE),

('wh-004','Clutch Soirée','womens-handbags','Evening Bags',175000,'INR',
 'https://images.unsplash.com/photo-1562259949-e8e7290083f6?auto=format&fit=crop&w=800&q=80',
 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1562259949-e8e7290083f6?auto=format&fit=crop&w=1200&q=80"]',
 'An exquisite evening clutch for the most refined occasions.',
 '["Patent leather","Crystal clasp","Silk lining","Optional chain strap"]',
 '["Gold","Silver","Black"]', TRUE, FALSE),

-- Wallets & Small Leather Goods
('wlg-001','Zippy Wallet','wallets-small-leather-goods','Long Wallets',85000,'INR',
 'https://images.unsplash.com/photo-1627128424750-84267f9fdc2c?auto=format&fit=crop&w=800&q=80',
 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1627128424750-84267f9fdc2c?auto=format&fit=crop&w=1200&q=80"]',
 'The classic long wallet with a zip-around closure and generous card storage.',
 '["Calfskin leather","Zip-around closure","12 card slots","Bill compartment"]',
 '["Black","Tan","Burgundy"]', FALSE, FALSE),

('wlg-002','Slim Card Holder','wallets-small-leather-goods','Card Holders',45000,'INR',
 'https://images.unsplash.com/photo-1523170335-f4cc34f5bc12?auto=format&fit=crop&w=800&q=80',
 'https://images.unsplash.com/photo-1627128424750-84267f9fdc2c?auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1523170335-f4cc34f5bc12?auto=format&fit=crop&w=1200&q=80"]',
 'A sleek card holder for the minimalist who values quality.',
 '["Epi leather","6 card slots","Bill slot","Slim profile"]',
 '["Black","Navy","Forest Green"]', TRUE, FALSE),

('wlg-003','Compact Wallet','wallets-small-leather-goods','Compact Wallets',62000,'INR',
 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
 'https://images.unsplash.com/photo-1523170335-f4cc34f5bc12?auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80"]',
 'A compact bi-fold wallet with elegant organization.',
 '["Full-grain leather","8 card slots","Coin pouch","Bill compartments"]',
 '["Brown","Black","Cognac"]', FALSE, FALSE),

-- Women's Accessories
('wa-001','Silk Carré Scarf','womens-accessories','Scarves',55000,'INR',
 'https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&w=800&q=80',
 'https://images.unsplash.com/photo-1594633313593-bab3825d0987?auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&w=1200&q=80"]',
 'A luxurious silk scarf featuring an exclusive print from our archives.',
 '["100% silk twill","Hand-rolled edges","90 × 90 cm","Dry clean only"]',
 '["Ivory / Gold","Black / White","Blue / Red"]', FALSE, TRUE),

('wa-002','Aviator Sunglasses','womens-accessories','Sunglasses',38000,'INR',
 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
 'https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=80"]',
 'Timeless aviator frames with premium UV-protective lenses.',
 '["Metal frame","UV400 polarised lenses","Hard case included","Adjustable nose pads"]',
 '["Gold / Brown","Silver / Grey","Black / Green"]', TRUE, FALSE),

-- Perfumes
('pf-001','Rose Oud Absolu','perfumes','Women''s Fragrances',22000,'INR',
 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80',
 'https://images.unsplash.com/photo-1617093695189-7b3f54c0f574?auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1200&q=80"]',
 'A sensual and opulent fragrance blending Bulgarian rose with precious oud wood.',
 '["75 ml Eau de Parfum","Top notes: Rose, Bergamot","Heart: Oud, Amber","Base: Sandalwood, Musk"]',
 '[]', TRUE, FALSE),

('pf-002','Vétiver Noir','perfumes','Men''s Fragrances',18000,'INR',
 'https://images.unsplash.com/photo-1617093695189-7b3f54c0f574?auto=format&fit=crop&w=800&q=80',
 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1617093695189-7b3f54c0f574?auto=format&fit=crop&w=1200&q=80"]',
 'A sophisticated masculine fragrance with deep smoky vetiver notes.',
 '["100 ml Eau de Toilette","Top notes: Bergamot, Pepper","Heart: Vétiver, Cedarwood","Base: Leather, Amber"]',
 '[]', FALSE, FALSE),

-- Men's Bags
('mb-001','Briefcase Héritage','mens-bags','Briefcases',325000,'INR',
 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
 'https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=1200&q=80"]',
 'An elegant briefcase combining sophistication with practicality.',
 '["Full-grain leather","Laptop sleeve (up to 15\")","Multiple organiser pockets","Aged brass hardware"]',
 '["Dark Brown","Black","Cognac"]', FALSE, TRUE),

('mb-002','Messenger Bag','mens-bags','Shoulder Bags',195000,'INR',
 'https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=800&q=80',
 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=1200&q=80"]',
 'A versatile messenger bag for the modern gentleman on the move.',
 '["Canvas with leather trim","Adjustable strap","Magnetic closure","Padded compartment"]',
 '["Brown / Tan","Navy / Black"]', TRUE, FALSE),

-- Women's Shoes
('ws-001','Archlight Pump','womens-shoes','Pumps',115000,'INR',
 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80',
 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=80"]',
 'A sculptural heel that pushes the boundaries of luxury footwear design.',
 '["Calfskin upper","Leather sole","9 cm heel","Padded insole"]',
 '["Black","Nude","White"]', TRUE, FALSE),

('ws-002','Open-Toe Mule','womens-shoes','Sandals',89000,'INR',
 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80',
 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80',
 '["https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1200&q=80"]',
 'Effortless elegance in a sleek open-toe mule with a kitten heel.',
 '["Patent leather upper","7 cm heel","Leather lining","Antique gold hardware"]',
 '["Blush","Black Patent","Cream"]', FALSE, TRUE)

ON CONFLICT (id) DO UPDATE SET
  name            = EXCLUDED.name,
  category_slug   = EXCLUDED.category_slug,
  subcategory     = EXCLUDED.subcategory,
  price           = EXCLUDED.price,
  image_url       = EXCLUDED.image_url,
  hover_image_url = EXCLUDED.hover_image_url,
  images          = EXCLUDED.images,
  description     = EXCLUDED.description,
  details         = EXCLUDED.details,
  colors          = EXCLUDED.colors,
  is_new          = EXCLUDED.is_new,
  is_featured     = EXCLUDED.is_featured,
  updated_at      = NOW();
