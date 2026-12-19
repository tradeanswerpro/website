// Cloudflare Worker: serves the static Next.js export (site/out) via the ASSETS
// binding and handles the small API the marketing site needs.
//
//   POST /api/lead    Book-a-demo, demo time and ROI-estimate submissions
//   GET  /api/health  Liveness check
//
// Configuration (set with `npx wrangler secret put <NAME>`; never commit values):
//   LEAD_WEBHOOK_URL    Required to accept leads. Receives each lead as JSON
//                       (Zapier/Make/n8n hook, CRM inbound webhook, Slack workflow...).
//   LEAD_WEBHOOK_SECRET Optional. Sent as `Authorization: Bearer <secret>` to the webhook.
//   ALLOWED_ORIGINS     Optional, comma-separated. Extra origins allowed to POST
//                       (the Worker's own origin is always allowed).
// Optional binding: LEAD_RATE_LIMITER (Workers Rate Limiting API) for a global
// per-IP limit; without it a per-isolate in-memory limit is used.

import { validateLead } from "./lead.ts";

interface Fetcher {
  fetch(req: Request): Promise<Response>;
}
interface RateLimiter {
  limit(opts: { key: string }): Promise<{ success: boolean }>;
}
export interface Env {
  ASSETS: Fetcher;
  LEAD_WEBHOOK_URL?: string;
  LEAD_WEBHOOK_SECRET?: string;
  ALLOWED_ORIGINS?: string;
  LEAD_RATE_LIMITER?: RateLimiter;
}
interface Ctx {
  waitUntil(p: Promise<unknown>): void;
}

const MAX_BODY = 16 * 1024;
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();

const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Cache-Control": "no-store",
};

export function json(status: number, body: unknown, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...SECURITY_HEADERS, ...extra },
  });
}

export function memoryRateLimit(key: string, now = Date.now()): boolean {
  const list = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_PER_WINDOW) {
    hits.set(key, list);
    return false;
  }
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return true;
}

function originAllowed(req: Request, env: Env): boolean {
  const origin = req.headers.get("Origin");
  if (!origin) return req.headers.get("Sec-Fetch-Site") !== "cross-site";
  const self = new URL(req.url).origin;
  const extra = (env.ALLOWED_ORIGINS ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  return origin === self || extra.includes(origin);
}

export async function handleLead(req: Request, env: Env): Promise<Response> {
  if (req.method !== "POST") return json(405, { error: "method_not_allowed" }, { Allow: "POST" });
  if (!originAllowed(req, env)) return json(403, { error: "forbidden_origin" });
  if (!(req.headers.get("Content-Type") ?? "").toLowerCase().startsWith("application/json"))
    return json(415, { error: "unsupported_media_type" });

  const ip = req.headers.get("CF-Connecting-IP") ?? "unknown";
  const allowed = env.LEAD_RATE_LIMITER ? (await env.LEAD_RATE_LIMITER.limit({ key: ip })).success : memoryRateLimit(ip);
  if (!allowed) return json(429, { error: "rate_limited" }, { "Retry-After": "60" });

  const declared = Number(req.headers.get("Content-Length") ?? 0);
  if (declared > MAX_BODY) return json(413, { error: "payload_too_large" });
  const raw = await req.text();
  if (raw.length > MAX_BODY) return json(413, { error: "payload_too_large" });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { error: "invalid_json" });
  }

  // Honeypot: bots fill hidden fields. Pretend success, drop the submission.
  if (body && typeof body === "object" && (body as Record<string, unknown>).website) return json(200, { ok: true });

  const result = validateLead(body);
  if (!result.ok) return json(422, { error: "validation_failed", fields: result.errors });

  if (!env.LEAD_WEBHOOK_URL) {
    console.error("lead rejected: LEAD_WEBHOOK_URL is not configured");
    return json(503, { error: "not_configured" });
  }

  const payload = {
    ...result.lead,
    receivedAt: new Date().toISOString(),
    source: req.headers.get("Referer") ?? undefined,
    country: req.headers.get("CF-IPCountry") ?? undefined,
  };
  try {
    const res = await fetch(env.LEAD_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(env.LEAD_WEBHOOK_SECRET ? { Authorization: `Bearer ${env.LEAD_WEBHOOK_SECRET}` } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error(`lead delivery failed: webhook responded ${res.status}`);
      return json(502, { error: "delivery_failed" });
    }
  } catch (err) {
    console.error(`lead delivery failed: ${(err as Error).name}`);
    return json(502, { error: "delivery_failed" });
  }
  console.log(`lead accepted: ${result.lead.kind}`);
  return json(200, { ok: true });
}

export default {
  async fetch(req: Request, env: Env, _ctx: Ctx): Promise<Response> {
    const { pathname } = new URL(req.url);
    if (pathname === "/api/lead") return handleLead(req, env);
    if (pathname === "/api/health") return json(200, { ok: true });
    if (pathname.startsWith("/api/")) return json(404, { error: "not_found" });
    return env.ASSETS.fetch(req);
  },
};
