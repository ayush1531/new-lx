import type { Request, Response, NextFunction } from "express";
import { fail } from "../lib/respond.js";

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  const message = err instanceof Error ? err.message : "Internal server error.";
  console.error(`[error] [${req.ctx?.requestId ?? "-"}] ${req.method} ${req.path} —`, message);
  fail(res, 500, "SERVER_ERROR", message, req);
}
