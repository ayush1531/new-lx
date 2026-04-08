import type { Request, Response, NextFunction } from "express";
import { adminSupabase } from "../lib/supabase.js";
import { unauthorized, authError } from "../lib/respond.js";

/** Attached to every request after token verification */
export interface AuthUser {
  id: string;
  email: string | undefined;
}

// Extend Express Request so routes can access req.user
declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

function extractToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (header?.startsWith("Bearer ")) return header.slice(7);
  return null;
}

/**
 * optionalAuth — extracts and verifies the Bearer token if present.
 * Sets req.user if valid; continues regardless (public routes).
 */
export async function optionalAuth(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  const token = extractToken(req);
  if (!token) return next();

  try {
    const { data } = await adminSupabase.auth.getUser(token);
    if (data.user) {
      req.user = { id: data.user.id, email: data.user.email };
    }
  } catch {
    // Invalid token — treat as unauthenticated
  }
  next();
}

/**
 * requireAuth — returns 401 if no valid Bearer token is present.
 * Use this on protected routes (profile, cart, orders, etc.).
 */
export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const token = extractToken(req);
  if (!token) {
    unauthorized(res, "Authorization header missing or malformed.", req);
    return;
  }

  const { data, error } = await adminSupabase.auth.getUser(token);
  if (error || !data.user) {
    authError(res, "Invalid or expired token.", req);
    return;
  }

  req.user = { id: data.user.id, email: data.user.email };
  next();
}
