/**
 * Thin fetch wrapper for the NewLuxe backend API.
 *
 * Reads the Bearer token from tokenStore (localStorage) — zero direct
 * Supabase SDK calls are made here.
 *
 * Response envelope (every endpoint):
 *   { success: true,  data: T,       message?, meta }
 *   { success: false, error: { code, message, details? }, meta }
 */
import { tokenStore } from "@/lib/tokenStore";

// ─── Response envelope types ──────────────────────────────────────

export interface ApiMeta {
  requestId?: string;
  timestamp: string;
  version: string;
}

export interface ApiSuccess<T> {
  success: true;
  data: T;
  message?: string;
  meta: ApiMeta;
}

export interface ApiError {
  success: false;
  error: { code: string; message: string; details?: unknown };
  meta: ApiMeta;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

// ─── Custom error ─────────────────────────────────────────────────

export class ApiRequestError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly status: number,
    public readonly details?: unknown
  ) {
    super(message);
    this.name = "ApiRequestError";
  }
}

// ─── Core fetch ───────────────────────────────────────────────────

async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = tokenStore.getAccessToken();
  const authHeaders: Record<string, string> = token
    ? { Authorization: `Bearer ${token}` }
    : {};

  const res = await fetch(`/api${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...authHeaders,
      ...(options.headers ?? {}),
    },
  });

  const body: ApiResponse<T> = await res.json().catch(() => ({
    success: false as const,
    error: { code: "PARSE_ERROR", message: "Failed to parse server response." },
    meta: { timestamp: new Date().toISOString(), version: "1.0" },
  }));

  if (!body.success) {
    throw new ApiRequestError(
      body.error.code,
      body.error.message,
      res.status,
      body.error.details
    );
  }

  return body.data;
}

// ─── Public client ────────────────────────────────────────────────

export const apiClient = {
  get:    <T>(path: string) =>
    apiFetch<T>(path),

  post:   <T>(path: string, body: unknown) =>
    apiFetch<T>(path, { method: "POST",   body: JSON.stringify(body) }),

  patch:  <T>(path: string, body: unknown) =>
    apiFetch<T>(path, { method: "PATCH",  body: JSON.stringify(body) }),

  delete: <T>(path: string) =>
    apiFetch<T>(path, { method: "DELETE" }),
};
