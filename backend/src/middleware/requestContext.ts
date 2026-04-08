import type { Request, Response, NextFunction } from "express";
import { randomUUID } from "crypto";

export interface RequestContext {
  requestId: string;
  startedAt: Date;
}

// Augment Express Request
declare global {
  namespace Express {
    interface Request {
      ctx: RequestContext;
    }
  }
}

/**
 * Attaches a unique requestId + start timestamp to every incoming request.
 * Also sets X-Request-Id response header so clients can trace calls.
 */
export function requestContext(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const requestId = (req.headers["x-request-id"] as string) ?? randomUUID();
  req.ctx = { requestId, startedAt: new Date() };
  res.setHeader("X-Request-Id", requestId);
  next();
}
