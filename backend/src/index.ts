import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

import { ENV } from "./env.js";
import { requestContext } from "./middleware/requestContext.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { fail } from "./lib/respond.js";

import authRouter       from "./routes/auth.js";
import categoriesRouter from "./routes/categories.js";
import productsRouter   from "./routes/products.js";
import profileRouter    from "./routes/profile.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const isProd    = ENV.NODE_ENV === "production";

const app = express();

// ── Security ──────────────────────────────────────────────────────
app.use(
  helmet({
    // Allow inline scripts/styles that Vite injects into the SPA
    contentSecurityPolicy: isProd ? undefined : false,
  })
);

// In production the frontend is served from the same origin — CORS is only
// needed for external consumers.  In dev we allow the Vite dev-server ports.
const allowedOrigins = [
  ENV.FRONTEND_URL,
  "http://localhost:8080",
  "http://localhost:8081",
  "http://localhost:5173",
];

// Patterns for tunnel/preview origins allowed in non-production
const tunnelPatterns = [
  /\.trycloudflare\.com$/,
  /\.loca\.lt$/,
  /\.ngrok[-.]io$/,
  /\.ngrok-free\.app$/,
];

app.use(
  cors({
    origin: (origin, cb) => {
      // Same-origin requests (e.g. SSR, curl) have no Origin header — allow them
      if (!origin) return cb(null, true);
      if (allowedOrigins.includes(origin)) return cb(null, true);
      // Allow tunnel domains in development so npm run share works
      if (!isProd && tunnelPatterns.some((re) => re.test(origin))) return cb(null, true);
      cb(new Error(`CORS: origin ${origin} not allowed`));
    },
    methods:         ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders:  ["Content-Type", "Authorization", "X-Request-Id"],
    exposedHeaders:  ["X-Request-Id"],
    credentials:     true,
  })
);

// ── Request context ───────────────────────────────────────────────
app.use(requestContext);

// ── Logging & body parsing ────────────────────────────────────────
app.use(morgan(isProd ? "combined" : "dev"));
app.use(express.json());

// ── Health check ──────────────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    data: { status: "ok", service: "newluxe-api", env: ENV.NODE_ENV },
    meta: {
      requestId: req.ctx.requestId,
      timestamp: new Date().toISOString(),
      version: "1.0",
    },
  });
});

// ── API routes ────────────────────────────────────────────────────
app.use("/api/auth",       authRouter);
app.use("/api/categories", categoriesRouter);
app.use("/api/products",   productsRouter);
app.use("/api/profile",    profileRouter);

// ── Serve built React frontend in production ─────────────────────
// The Vite build output (`dist/`) is placed at the project root.
// In production (Railway / Render) the cwd is the project root.
if (isProd) {
  // dist/ relative to project root (two levels up from backend/src/)
  const distDir = resolve(__dirname, "../../dist");

  if (existsSync(distDir)) {
    app.use(express.static(distDir));

    // SPA fallback — serve index.html for every non-API route so that
    // React Router client-side routing works (e.g. /product/wh-001)
    app.get("*", (req, res) => {
      if (req.path.startsWith("/api")) return res.status(404).end();
      res.sendFile(resolve(distDir, "index.html"));
    });

    console.log(`\n📦  Serving frontend from: ${distDir}`);
  } else {
    console.warn(`\n⚠️   dist/ not found at ${distDir} — run "npm run build" first.`);
  }
}

// ── 404 for API routes ────────────────────────────────────────────
app.use((req, res) => {
  fail(res, 404, "NOT_FOUND", `Route ${req.method} ${req.path} not found.`, req);
});

// ── Global error handler ──────────────────────────────────────────
app.use(errorHandler);

// ── Start ─────────────────────────────────────────────────────────
app.listen(ENV.PORT, () => {
  console.log(`
╔══════════════════════════════════════════╗
║   NewLuxe  ${isProd ? "PRODUCTION" : "development".padEnd(12)}  v1.0     ║
╠══════════════════════════════════════════╣
║  Port    : ${String(ENV.PORT).padEnd(30)}║
║  Env     : ${ENV.NODE_ENV.padEnd(30)}║
║  Supabase: ${ENV.SUPABASE_URL.slice(8, 38).padEnd(30)}║
╚══════════════════════════════════════════╝`);
});

export default app;
