/**
 * NewLuxe — Supabase Data Seed Script
 * ------------------------------------
 * Requires tables to already exist (run supabase/setup.sql first).
 * Uses the service-role key so it can bypass RLS for seeding.
 *
 * Usage:
 *   node scripts/seed.mjs
 *
 * Set SUPABASE_SERVICE_ROLE_KEY in your .env before running.
 * If not set, the script falls back to the anon key (inserts
 * only work if RLS allows it — usually only in the SQL editor).
 */

import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// ── Load .env manually (no dotenv dependency needed) ──────────────
function loadEnv() {
  try {
    const env = readFileSync(resolve(__dirname, "../.env"), "utf8");
    for (const line of env.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      const val = trimmed.slice(eq + 1).trim();
      process.env[key] = val;
    }
  } catch {
    // .env not found — rely on existing process.env
  }
}
loadEnv();

const SUPABASE_URL =
  process.env.VITE_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.VITE_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error(
    "❌  Missing VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY in .env"
  );
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// ── Data ──────────────────────────────────────────────────────────

const U = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const categories = [
  { name: "Women's Handbags",             slug: "womens-handbags",             image_url: U("1548036328-c9fa89d128fa"), display_order: 1 },
  { name: "Wallets & Small Leather Goods", slug: "wallets-small-leather-goods", image_url: U("1627128424750-84267f9fdc2c"), display_order: 2 },
  { name: "Women's Accessories",           slug: "womens-accessories",           image_url: U("1511499767150-a48a237f0083"), display_order: 3 },
  { name: "Perfumes",                      slug: "perfumes",                     image_url: U("1541643600914-78b084683601"), display_order: 4 },
  { name: "Men's Bags",                    slug: "mens-bags",                    image_url: U("1553062407-98eeb64c6a62"), display_order: 5 },
  { name: "Women's Shoes",                 slug: "womens-shoes",                 image_url: U("1543163521-1bf539c55dd2"), display_order: 6 },
];

const products = [
  // Women's Handbags
  { id:"wh-001", name:"Petite Malle",       category_slug:"womens-handbags",             subcategory:"Mini Bags",       price:395000, currency:"INR", image_url:U("1548036328-c9fa89d128fa"), hover_image_url:U("1584917865442-de89df76afd3"), images:[U("1548036328-c9fa89d128fa",1200),U("1584917865442-de89df76afd3",1200)], description:"An iconic hard-sided bag inspired by the Maison's heritage of trunk-making.", details:["Calfskin leather","Gold-tone brass hardware","Removable leather strap","Interior flat pocket","Magnetic closure"], colors:["Black","Cognac","Cream"], is_new:true,  is_featured:false },
  { id:"wh-002", name:"Grand Sac Tote",     category_slug:"womens-handbags",             subcategory:"Tote Bags",       price:285000, currency:"INR", image_url:U("1590874103328-eac38a683ce7"), hover_image_url:U("1548036328-c9fa89d128fa"),       images:[U("1590874103328-eac38a683ce7",1200),U("1548036328-c9fa89d128fa",1200)], description:"A spacious tote crafted from supple leather, perfect for everyday elegance.", details:["Smooth calfskin","Interior zip pocket","D-ring for bag charm","Canvas lining"], colors:["Ivory","Camel","Black"], is_new:false, is_featured:true  },
  { id:"wh-003", name:"Pochette Étoile",    category_slug:"womens-handbags",             subcategory:"Shoulder Bags",   price:225000, currency:"INR", image_url:U("1584917865442-de89df76afd3"), hover_image_url:U("1590874103328-eac38a683ce7"),    images:[U("1584917865442-de89df76afd3",1200)],                                    description:"A refined shoulder bag that embodies effortless sophistication.",             details:["Grained leather","Adjustable strap","Gold hardware","Two-way zipper"],                                          colors:["Rose","Bordeaux","Navy"],  is_new:false, is_featured:false },
  { id:"wh-004", name:"Clutch Soirée",      category_slug:"womens-handbags",             subcategory:"Evening Bags",    price:175000, currency:"INR", image_url:U("1562259949-e8e7290083f6"),    hover_image_url:U("1584917865442-de89df76afd3"),    images:[U("1562259949-e8e7290083f6",1200)],                                       description:"An exquisite evening clutch for the most refined occasions.",                  details:["Patent leather","Crystal clasp","Silk lining","Optional chain strap"],                                         colors:["Gold","Silver","Black"],  is_new:true,  is_featured:false },
  // Wallets
  { id:"wlg-001",name:"Zippy Wallet",       category_slug:"wallets-small-leather-goods", subcategory:"Long Wallets",    price: 85000, currency:"INR", image_url:U("1627128424750-84267f9fdc2c"), hover_image_url:U("1548036328-c9fa89d128fa"),       images:[U("1627128424750-84267f9fdc2c",1200)],                                    description:"The classic long wallet with a zip-around closure.",                            details:["Calfskin leather","Zip-around closure","12 card slots","Bill compartment"],                                    colors:["Black","Tan","Burgundy"], is_new:false, is_featured:false },
  { id:"wlg-002",name:"Slim Card Holder",   category_slug:"wallets-small-leather-goods", subcategory:"Card Holders",    price: 45000, currency:"INR", image_url:U("1523170335-f4cc34f5bc12"),    hover_image_url:U("1627128424750-84267f9fdc2c"),    images:[U("1523170335-f4cc34f5bc12",1200)],                                       description:"A sleek card holder for the minimalist who values quality.",                    details:["Epi leather","6 card slots","Bill slot","Slim profile"],                                                       colors:["Black","Navy","Forest Green"], is_new:true, is_featured:false },
  { id:"wlg-003",name:"Compact Wallet",     category_slug:"wallets-small-leather-goods", subcategory:"Compact Wallets", price: 62000, currency:"INR", image_url:U("1548036328-c9fa89d128fa"),    hover_image_url:U("1523170335-f4cc34f5bc12"),       images:[U("1548036328-c9fa89d128fa",1200)],                                       description:"A compact bi-fold wallet with elegant organization.",                           details:["Full-grain leather","8 card slots","Coin pouch","Bill compartments"],                                          colors:["Brown","Black","Cognac"], is_new:false, is_featured:false },
  // Accessories
  { id:"wa-001", name:"Silk Carré Scarf",   category_slug:"womens-accessories",          subcategory:"Scarves",         price: 55000, currency:"INR", image_url:U("1601924582970-9238bcb495d9"), hover_image_url:U("1594633313593-bab3825d0987"),    images:[U("1601924582970-9238bcb495d9",1200)],                                    description:"A luxurious silk scarf featuring an exclusive print from our archives.",        details:["100% silk twill","Hand-rolled edges","90 × 90 cm","Dry clean only"],                                           colors:["Ivory / Gold","Black / White","Blue / Red"], is_new:false, is_featured:true  },
  { id:"wa-002", name:"Aviator Sunglasses", category_slug:"womens-accessories",          subcategory:"Sunglasses",      price: 38000, currency:"INR", image_url:U("1511499767150-a48a237f0083"), hover_image_url:U("1601924582970-9238bcb495d9"),    images:[U("1511499767150-a48a237f0083",1200)],                                    description:"Timeless aviator frames with premium UV-protective lenses.",                    details:["Metal frame","UV400 polarised lenses","Hard case included","Adjustable nose pads"], colors:["Gold / Brown","Silver / Grey","Black / Green"], is_new:true, is_featured:false },
  // Perfumes
  { id:"pf-001", name:"Rose Oud Absolu",    category_slug:"perfumes",                    subcategory:"Women's Fragrances",price:22000,currency:"INR", image_url:U("1541643600914-78b084683601"), hover_image_url:U("1617093695189-7b3f54c0f574"),    images:[U("1541643600914-78b084683601",1200)],                                    description:"A sensual fragrance blending Bulgarian rose with precious oud wood.",           details:["75 ml Eau de Parfum","Top notes: Rose, Bergamot","Heart: Oud, Amber","Base: Sandalwood, Musk"], colors:[], is_new:true, is_featured:false },
  { id:"pf-002", name:"Vétiver Noir",       category_slug:"perfumes",                    subcategory:"Men's Fragrances",price: 18000, currency:"INR", image_url:U("1617093695189-7b3f54c0f574"), hover_image_url:U("1541643600914-78b084683601"),    images:[U("1617093695189-7b3f54c0f574",1200)],                                    description:"A sophisticated masculine fragrance with deep smoky vetiver notes.",            details:["100 ml Eau de Toilette","Top notes: Bergamot, Pepper","Heart: Vétiver, Cedarwood","Base: Leather, Amber"], colors:[], is_new:false, is_featured:false },
  // Men's Bags
  { id:"mb-001", name:"Briefcase Héritage", category_slug:"mens-bags",                   subcategory:"Briefcases",      price:325000, currency:"INR", image_url:U("1553062407-98eeb64c6a62"),    hover_image_url:U("1575032617751-6ddec2089882"),    images:[U("1553062407-98eeb64c6a62",1200),U("1575032617751-6ddec2089882",1200)], description:"An elegant briefcase combining sophistication with practicality.",               details:["Full-grain leather","Laptop sleeve (up to 15\")","Multiple organiser pockets","Aged brass hardware"], colors:["Dark Brown","Black","Cognac"], is_new:false, is_featured:true  },
  { id:"mb-002", name:"Messenger Bag",      category_slug:"mens-bags",                   subcategory:"Shoulder Bags",   price:195000, currency:"INR", image_url:U("1575032617751-6ddec2089882"), hover_image_url:U("1553062407-98eeb64c6a62"),        images:[U("1575032617751-6ddec2089882",1200)],                                    description:"A versatile messenger bag for the modern gentleman on the move.",               details:["Canvas with leather trim","Adjustable strap","Magnetic closure","Padded compartment"], colors:["Brown / Tan","Navy / Black"], is_new:true, is_featured:false },
  // Women's Shoes
  { id:"ws-001", name:"Archlight Pump",     category_slug:"womens-shoes",                subcategory:"Pumps",           price:115000, currency:"INR", image_url:U("1543163521-1bf539c55dd2"),    hover_image_url:U("1491553895911-0055eca6402d"),    images:[U("1543163521-1bf539c55dd2",1200)],                                       description:"A sculptural heel that pushes the boundaries of luxury footwear design.",       details:["Calfskin upper","Leather sole","9 cm heel","Padded insole"],                                                   colors:["Black","Nude","White"],   is_new:true,  is_featured:false },
  { id:"ws-002", name:"Open-Toe Mule",      category_slug:"womens-shoes",                subcategory:"Sandals",         price: 89000, currency:"INR", image_url:U("1491553895911-0055eca6402d"), hover_image_url:U("1543163521-1bf539c55dd2"),        images:[U("1491553895911-0055eca6402d",1200)],                                    description:"Effortless elegance in a sleek open-toe mule with a kitten heel.",              details:["Patent leather upper","7 cm heel","Leather lining","Antique gold hardware"],                                  colors:["Blush","Black Patent","Cream"], is_new:false, is_featured:true  },
];

// ── Seed helpers ──────────────────────────────────────────────────

async function upsertCategories() {
  console.log("📁  Seeding categories…");
  const { error } = await supabase
    .from("categories")
    .upsert(categories, { onConflict: "slug" });
  if (error) throw new Error(`categories: ${error.message}`);
  console.log(`   ✓  ${categories.length} categories`);
}

async function upsertProducts() {
  console.log("📦  Seeding products…");
  // Supabase upsert has a row limit — batch in chunks of 50
  const CHUNK = 50;
  for (let i = 0; i < products.length; i += CHUNK) {
    const chunk = products.slice(i, i + CHUNK);
    const { error } = await supabase
      .from("products")
      .upsert(chunk, { onConflict: "id" });
    if (error) throw new Error(`products[${i}]: ${error.message}`);
  }
  console.log(`   ✓  ${products.length} products`);
}

// ── Main ──────────────────────────────────────────────────────────

(async () => {
  console.log("\n🚀  NewLuxe seed — connecting to", SUPABASE_URL, "\n");
  try {
    await upsertCategories();
    await upsertProducts();
    console.log("\n✅  Seed complete!\n");
  } catch (err) {
    console.error("\n❌  Seed failed:", err.message);
    console.error(
      "\nMake sure you have run supabase/setup.sql first and that",
      "\nSUPABASE_SERVICE_ROLE_KEY (or VITE_SUPABASE_ANON_KEY) is set.\n"
    );
    process.exit(1);
  }
})();
