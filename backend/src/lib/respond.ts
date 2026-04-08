/**
 * Centralized response helpers — every API endpoint uses these
 * so every response has the same shape.
 *
 * Success shape:
 * {
 *   "success": true,
 *   "data": <payload>,
 *   "message": "optional",
 *   "meta": { "requestId": "...", "timestamp": "...", "version": "1.0" }
 * }
 *
 * Error shape:
 * {
 *   "success": false,
 *   "error": { "code": "ERROR_CODE", "message": "human message", "details": [...] },
 *   "meta": { "requestId": "...", "timestamp": "..." }
 * }
 */
import type { Request, Response } from "express";

// ─── Meta builder ─────────────────────────────────────────────────

function buildMeta(req?: Request) {
  return {
    requestId: (req as Request & { ctx?: { requestId: string } })?.ctx?.requestId,
    timestamp: new Date().toISOString(),
    version: "1.0",
  };
}

// ─── Error codes ──────────────────────────────────────────────────

export type ErrorCode =
  | "VALIDATION_ERROR"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "AUTH_ERROR"
  | "SERVER_ERROR"
  | "BAD_REQUEST";

// ─── Success responses ────────────────────────────────────────────

export function ok<T>(
  res: Response,
  data: T,
  req?: Request,
  message?: string
): void {
  res.status(200).json({
    success: true,
    data,
    ...(message ? { message } : {}),
    meta: buildMeta(req),
  });
}

export function created<T>(
  res: Response,
  data: T,
  req?: Request,
  message?: string
): void {
  res.status(201).json({
    success: true,
    data,
    ...(message ? { message } : {}),
    meta: buildMeta(req),
  });
}

export function noContent(res: Response, req?: Request): void {
  res.status(200).json({
    success: true,
    data: null,
    meta: buildMeta(req),
  });
}

// ─── Error responses ──────────────────────────────────────────────

export function fail(
  res: Response,
  status: number,
  code: ErrorCode,
  message: string,
  req?: Request,
  details?: unknown
): void {
  res.status(status).json({
    success: false,
    error: {
      code,
      message,
      ...(details !== undefined ? { details } : {}),
    },
    meta: buildMeta(req),
  });
}

// Convenience wrappers
export const badRequest  = (res: Response, msg: string, req?: Request, details?: unknown) =>
  fail(res, 400, "BAD_REQUEST",       msg, req, details);

export const unauthorized = (res: Response, msg = "Unauthorized.", req?: Request) =>
  fail(res, 401, "UNAUTHORIZED",      msg, req);

export const forbidden   = (res: Response, msg = "Forbidden.", req?: Request) =>
  fail(res, 403, "FORBIDDEN",         msg, req);

export const notFound    = (res: Response, msg: string, req?: Request) =>
  fail(res, 404, "NOT_FOUND",         msg, req);

export const conflict    = (res: Response, msg: string, req?: Request) =>
  fail(res, 409, "CONFLICT",          msg, req);

export const serverError = (res: Response, msg = "Internal server error.", req?: Request) =>
  fail(res, 500, "SERVER_ERROR",      msg, req);

export const authError   = (res: Response, msg: string, req?: Request) =>
  fail(res, 401, "AUTH_ERROR",        msg, req);
