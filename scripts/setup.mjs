/**
 * NewLuxe — Full Database Setup
 * ─────────────────────────────
 * Runs setup.sql via the Supabase Management API.
 * That one file creates all tables AND inserts all seed data.
 *
 * Requires SUPABASE_ACCESS_TOKEN in .env:
 *   → https://supabase.com/dashboard/account/tokens  →  "Generate new token"
 *
 * Then run:  npm run setup
 */

import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { createClient } from "@supabase/supabase-js";

const __dirname = dirname(fileURLToPath(import.meta.url));

// ── Load .env ─────────────────────────────────────────────────────
function loadEnv() {
  try {
    const src = readFileSync(resolve(__dirname, "../.env"), "utf8");
    for (const line of src.split("\n")) {
      const t = line.trim();
      if (!t || t.startsWith("#")) continue;
      const eq = t.indexOf("=");
      if (eq === -1) continue;
      const key = t.slice(0, eq).trim();
      const val = t.slice(eq + 1).trim();
      if (val) process.env[key] = val;
    }
  } catch { /* no .env — use existing process.env */ }
}
loadEnv();

const SUPABASE_URL  = process.env.VITE_SUPABASE_URL;
const ANON_KEY      = process.env.VITE_SUPABASE_ANON_KEY;
const ACCESS_TOKEN  = process.env.SUPABASE_ACCESS_TOKEN;
const PROJECT_REF   = SUPABASE_URL?.match(/https:\/\/([^.]+)\.supabase\.co/)?.[1];

// ── Validation ────────────────────────────────────────────────────
if (!SUPABASE_URL || !ANON_KEY) {
  console.error("\n❌  VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are missing from .env\n");
  process.exit(1);
}
if (!ACCESS_TOKEN) {
  console.error(`
❌  SUPABASE_ACCESS_TOKEN is missing from .env

Steps to get it (takes ~30 seconds):
  1. Go to  https://supabase.com/dashboard/account/tokens
  2. Click  "Generate new token"
  3. Give it any name (e.g. newluxe-dev)
  4. Copy the  sbp_xxx...  value
  5. Add to .env:

       SUPABASE_ACCESS_TOKEN=sbp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

  6. Re-run:  npm run setup
`);
  process.exit(1);
}

// ── Load SQL ──────────────────────────────────────────────────────
const sql = readFileSync(resolve(__dirname, "../supabase/setup.sql"), "utf8");

// ── Run via Management API ────────────────────────────────────────
async function runSql(query) {
  const res = await fetch(
    `https://api.supabase.com/v1/projects/${PROJECT_REF}/database/query`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
      body: JSON.stringify({ query }),
    }
  );
  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText);
    throw new Error(`${res.status} — ${text}`);
  }
  return res.json().catch(() => null);
}

// ── Verify via JS client (public read) ───────────────────────────
const supabase = createClient(SUPABASE_URL, ANON_KEY);

async function verify() {
  const [{ data: cats }, { data: prods }] = await Promise.all([
    supabase.from("categories").select("slug"),
    supabase.from("products").select("id"),
  ]);
  return { cats: cats?.length ?? 0, prods: prods?.length ?? 0 };
}

// ── Main ──────────────────────────────────────────────────────────
(async () => {
  console.log(`
╔════════════════════════════════════════╗
║      NewLuxe — Database Setup          ║
╚════════════════════════════════════════╝
  Project : ${PROJECT_REF}
  URL     : ${SUPABASE_URL}
`);

  // Step 1 — Schema + seed via Management API
  process.stdout.write("🔧  Creating tables & seeding data… ");
  try {
    await runSql(sql);
    console.log("✓");
  } catch (err) {
    console.log("✗");
    console.error(`\n❌  Management API error: ${err.message}\n`);
    if (err.message.includes("401")) {
      console.error(
        "Your SUPABASE_ACCESS_TOKEN is invalid or expired.\n" +
        "Re-generate it at: https://supabase.com/dashboard/account/tokens\n"
      );
    }
    process.exit(1);
  }

  // Step 2 — Verify (read-only, always allowed with anon key)
  await new Promise((r) => setTimeout(r, 1200)); // wait for cache
  process.stdout.write("🔍  Verifying… ");
  try {
    const { cats, prods } = await verify();
    console.log(`✓  (${cats} categories, ${prods} products)\n`);
  } catch (err) {
    console.log(`⚠️  Could not verify: ${err.message}`);
  }

  console.log(`╔════════════════════════════════════════╗
║  ✅  Done! Start the app:              ║
║                                        ║
║     npm run dev                        ║
╚════════════════════════════════════════╝
`);
})();
