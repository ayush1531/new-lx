import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** Load .env from the project root (one level above backend/) */
function loadRootEnv() {
  try {
    const src = readFileSync(resolve(__dirname, "../../.env"), "utf8");
    for (const line of src.split("\n")) {
      const t = line.trim();
      if (!t || t.startsWith("#")) continue;
      const eq = t.indexOf("=");
      if (eq === -1) continue;
      const key = t.slice(0, eq).trim();
      const val = t.slice(eq + 1).trim();
      if (val && !process.env[key]) process.env[key] = val;
    }
  } catch {
    // .env not found — rely on existing process.env
  }
}

loadRootEnv();

function required(name: string): string {
  const v = process.env[name];
  if (!v) {
    console.error(`\n❌  Missing env var: ${name}\n`);
    process.exit(1);
  }
  return v;
}

export const ENV = {
  PORT: Number(process.env.API_PORT ?? 3001),
  NODE_ENV: process.env.NODE_ENV ?? "development",

  SUPABASE_URL: required("VITE_SUPABASE_URL"),
  /** Anon key — used for public reads (our RLS allows public SELECT) */
  SUPABASE_ANON_KEY: required("VITE_SUPABASE_ANON_KEY"),
  /**
   * Service-role key — bypasses RLS for admin operations.
   * Get from: Supabase → Project Settings → API → service_role key
   * Optional: falls back to anon key if not set (read-only works fine).
   */
  SUPABASE_SERVICE_ROLE_KEY:
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.VITE_SUPABASE_ANON_KEY ?? "",

  /** Frontend origin allowed in CORS */
  FRONTEND_URL: process.env.FRONTEND_URL ?? "http://localhost:8080",
} as const;
