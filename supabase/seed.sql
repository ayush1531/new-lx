-- =============================================================
-- NewLuxe — Seed Data
-- Run AFTER schema.sql
-- =============================================================

-- Helper base URL
-- All images use Unsplash CDN — swap these for your own
-- hosted assets when moving to production.

-- =============================================================
-- CATEGORIES
-- =============================================================

INSERT INTO public.categories (name, slug, image_url, display_order) VALUES
(
  'Women''s Handbags',
  'womens-handbags',
  'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
  1
),
(
  'Wallets & Small Leather Goods',
  'wallets-small-leather-goods',
  'https://images.unsplash.com/photo-1627128424750-84267f9fdc2c?auto=format&fit=crop&w=800&q=80',
  2
),
(
  'Women''s Accessories',
  'womens-accessories',
  'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
  3
),
(
  'Perfumes',
  'perfumes',
  'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80',
  4
),
(
  'Men''s Bags',
  'mens-bags',
  'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
  5
),
(
  'Women''s Shoes',
  'womens-shoes',
  'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80',
  6
)
ON CONFLICT (slug) DO UPDATE SET
  name          = EXCLUDED.name,
  image_url     = EXCLUDED.image_url,
  display_order = EXCLUDED.display_order,
  updated_at    = NOW();

-- =============================================================
-- PRODUCTS
-- =============================================================

INSERT INTO public.products
  (id, name, category_slug, subcategory, price, currency,
   image_url, hover_image_url, images, description, details, colors,
   is_new, is_featured)
VALUES

-- ── Women's Handbags ────────────────────────────────────────

(
  'wh-001', 'Petite Malle', 'womens-handbags', 'Mini Bags',
  395000, 'INR',
  'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80"]',
  'An iconic hard-sided bag inspired by the Maison''s heritage of trunk-making. Crafted from premium calfskin leather with polished brass hardware.',
  '["Calfskin leather","Gold-tone brass hardware","Removable leather strap","Interior flat pocket","Magnetic closure"]',
  '["Black","Cognac","Cream"]',
  TRUE, FALSE
),
(
  'wh-002', 'Grand Sac Tote', 'womens-handbags', 'Tote Bags',
  285000, 'INR',
  'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80"]',
  'A spacious tote crafted from supple leather, perfect for everyday elegance.',
  '["Smooth calfskin","Interior zip pocket","D-ring for bag charm","Canvas lining"]',
  '["Ivory","Camel","Black"]',
  FALSE, TRUE
),
(
  'wh-003', 'Pochette Étoile', 'womens-handbags', 'Shoulder Bags',
  225000, 'INR',
  'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80"]',
  'A refined shoulder bag that embodies effortless sophistication.',
  '["Grained leather","Adjustable strap","Gold hardware","Two-way zipper"]',
  '["Rose","Bordeaux","Navy"]',
  FALSE, FALSE
),
(
  'wh-004', 'Clutch Soirée', 'womens-handbags', 'Evening Bags',
  175000, 'INR',
  'https://images.unsplash.com/photo-1562259949-e8e7290083f6?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1562259949-e8e7290083f6?auto=format&fit=crop&w=1200&q=80"]',
  'An exquisite evening clutch for the most refined occasions.',
  '["Patent leather","Crystal clasp","Silk lining","Optional chain strap"]',
  '["Gold","Silver","Black"]',
  TRUE, FALSE
),

-- ── Wallets & Small Leather Goods ───────────────────────────

(
  'wlg-001', 'Zippy Wallet', 'wallets-small-leather-goods', 'Long Wallets',
  85000, 'INR',
  'https://images.unsplash.com/photo-1627128424750-84267f9fdc2c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1627128424750-84267f9fdc2c?auto=format&fit=crop&w=1200&q=80"]',
  'The classic long wallet with a zip-around closure and generous card storage.',
  '["Calfskin leather","Zip-around closure","12 card slots","Bill compartment"]',
  '["Black","Tan","Burgundy"]',
  FALSE, FALSE
),
(
  'wlg-002', 'Slim Card Holder', 'wallets-small-leather-goods', 'Card Holders',
  45000, 'INR',
  'https://images.unsplash.com/photo-1523170335-f4cc34f5bc12?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1627128424750-84267f9fdc2c?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1523170335-f4cc34f5bc12?auto=format&fit=crop&w=1200&q=80"]',
  'A sleek card holder for the minimalist who values quality.',
  '["Epi leather","6 card slots","Bill slot","Slim profile"]',
  '["Black","Navy","Forest Green"]',
  TRUE, FALSE
),
(
  'wlg-003', 'Compact Wallet', 'wallets-small-leather-goods', 'Compact Wallets',
  62000, 'INR',
  'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1523170335-f4cc34f5bc12?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80"]',
  'A compact bi-fold wallet with elegant organization.',
  '["Full-grain leather","8 card slots","Coin pouch","Bill compartments"]',
  '["Brown","Black","Cognac"]',
  FALSE, FALSE
),

-- ── Women's Accessories ──────────────────────────────────────

(
  'wa-001', 'Silk Carré Scarf', 'womens-accessories', 'Scarves',
  55000, 'INR',
  'https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1594633313593-bab3825d0987?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&w=1200&q=80"]',
  'A luxurious silk scarf featuring an exclusive print from our archives.',
  '["100% silk twill","Hand-rolled edges","90 × 90 cm","Dry clean only"]',
  '["Ivory / Gold","Black / White","Blue / Red"]',
  FALSE, TRUE
),
(
  'wa-002', 'Aviator Sunglasses', 'womens-accessories', 'Sunglasses',
  38000, 'INR',
  'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=80"]',
  'Timeless aviator frames with premium UV-protective lenses.',
  '["Metal frame","UV400 polarised lenses","Hard case included","Adjustable nose pads"]',
  '["Gold / Brown","Silver / Grey","Black / Green"]',
  TRUE, FALSE
),

-- ── Perfumes ────────────────────────────────────────────────

(
  'pf-001', 'Rose Oud Absolu', 'perfumes', 'Women''s Fragrances',
  22000, 'INR',
  'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1617093695189-7b3f54c0f574?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1200&q=80"]',
  'A sensual and opulent fragrance blending Bulgarian rose with precious oud wood.',
  '["75 ml Eau de Parfum","Top notes: Rose, Bergamot","Heart: Oud, Amber","Base: Sandalwood, Musk"]',
  '[]',
  TRUE, FALSE
),
(
  'pf-002', 'Vétiver Noir', 'perfumes', 'Men''s Fragrances',
  18000, 'INR',
  'https://images.unsplash.com/photo-1617093695189-7b3f54c0f574?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1617093695189-7b3f54c0f574?auto=format&fit=crop&w=1200&q=80"]',
  'A sophisticated masculine fragrance with deep smoky vetiver notes.',
  '["100 ml Eau de Toilette","Top notes: Bergamot, Pepper","Heart: Vétiver, Cedarwood","Base: Leather, Amber"]',
  '[]',
  FALSE, FALSE
),

-- ── Men's Bags ──────────────────────────────────────────────

(
  'mb-001', 'Briefcase Héritage', 'mens-bags', 'Briefcases',
  325000, 'INR',
  'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=1200&q=80"]',
  'An elegant briefcase combining sophistication with practicality.',
  '["Full-grain leather","Laptop sleeve (up to 15\")","Multiple organiser pockets","Aged brass hardware"]',
  '["Dark Brown","Black","Cognac"]',
  FALSE, TRUE
),
(
  'mb-002', 'Messenger Bag', 'mens-bags', 'Shoulder Bags',
  195000, 'INR',
  'https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=1200&q=80"]',
  'A versatile messenger bag for the modern gentleman on the move.',
  '["Canvas with leather trim","Adjustable strap","Magnetic closure","Padded compartment"]',
  '["Brown / Tan","Navy / Black"]',
  TRUE, FALSE
),

-- ── Women's Shoes ────────────────────────────────────────────

(
  'ws-001', 'Archlight Pump', 'womens-shoes', 'Pumps',
  115000, 'INR',
  'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=80"]',
  'A sculptural heel that pushes the boundaries of luxury footwear design.',
  '["Calfskin upper","Leather sole","9 cm heel","Padded insole"]',
  '["Black","Nude","White"]',
  TRUE, FALSE
),
(
  'ws-002', 'Open-Toe Mule', 'womens-shoes', 'Sandals',
  89000, 'INR',
  'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1200&q=80"]',
  'Effortless elegance in a sleek open-toe mule with a kitten heel.',
  '["Patent leather upper","7 cm heel","Leather lining","Antique gold hardware"]',
  '["Blush","Black Patent","Cream"]',
  FALSE, TRUE
)

ON CONFLICT (id) DO UPDATE SET
  name            = EXCLUDED.name,
  category_slug   = EXCLUDED.category_slug,
  subcategory     = EXCLUDED.subcategory,
  price           = EXCLUDED.price,
  currency        = EXCLUDED.currency,
  image_url       = EXCLUDED.image_url,
  hover_image_url = EXCLUDED.hover_image_url,
  images          = EXCLUDED.images,
  description     = EXCLUDED.description,
  details         = EXCLUDED.details,
  colors          = EXCLUDED.colors,
  is_new          = EXCLUDED.is_new,
  is_featured     = EXCLUDED.is_featured,
  updated_at      = NOW();
