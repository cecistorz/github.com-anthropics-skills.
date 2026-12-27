/**
 * Browser client for the Studio API, proxied same-origin at /api/studio (see next.config.ts).
 * Every request carries the CSRF header; the session lives in an HttpOnly cookie the script never sees.
 */
export type Role = "contributor" | "editor" | "chief_editor" | "admin";
export type Status = "draft" | "in_review" | "approved" | "scheduled" | "published" | "retracted";
export type Action = "submit" | "request_changes" | "approve" | "schedule" | "publish" | "unschedule" | "retract";
export type L10n = { pt: string; en: string };

export type Me = { id: string; email: string; displayName: string; roles: Role[]; mfa: boolean; permissions: string[] };

export type StudioArticle = {
  id: string; slug: string; section: string; template: "feature" | "longform" | "opinion"; access: "open" | "members"; status: Status;
  title: L10n; dek: L10n; byline: L10n; body: L10n; plate: { motif: string; tone: string; caption: L10n }; tags: string[];
  publishedAt: string | null; live: boolean; version: number; createdAt: string; updatedAt: string; actions: Action[];
  revisions?: { date: string; kind: string; note: L10n }[];
};

export class StudioError extends Error {
  constructor(public status: number, public code: string, public body: Record<string, unknown>) {
    super(code);
  }
}

export async function api<T>(path: string, init: { method?: string; body?: unknown; signal?: AbortSignal } = {}): Promise<T> {
  const method = init.method ?? "GET";
  const payload = method === "GET" ? undefined : JSON.stringify(init.body ?? {});
  const res = await fetch(`/api/studio${path}`, {
    method,
    credentials: "same-origin",
    cache: "no-store",
    signal: init.signal,
    headers: { accept: "application/json", "x-hlj-studio": "1", ...(payload ? { "content-type": "application/json" } : {}) },
    body: payload,
  });
  if (res.status === 204) return undefined as T;
  const text = await res.text();
  let body: Record<string, unknown> = {};
  try {
    body = text ? (JSON.parse(text) as Record<string, unknown>) : {};
  } catch {
    body = {};
  }
  if (!res.ok) throw new StudioError(res.status, typeof body.error === "string" ? body.error : `http_${res.status}`, body);
  return body as T;
}

export const can = (me: Me | null, permission: string) => Boolean(me?.permissions.includes(permission));
