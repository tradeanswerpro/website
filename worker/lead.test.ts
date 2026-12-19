import { test } from "node:test";
import assert from "node:assert/strict";
import { validateLead } from "./lead.ts";
import worker, { handleLead, memoryRateLimit } from "./index.ts";

const demo = { kind: "demo", name: "Ana Ruiz", business: "Ruiz HVAC", trade: "HVAC", phone: "(512) 555-0100", email: "Ana@Example.com" };
const req = (body: unknown, h: Record<string, string> = {}) =>
  new Request("https://site.test/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://site.test", "CF-Connecting-IP": crypto.randomUUID(), ...h },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

test("valid demo lead normalizes email", () => {
  const r = validateLead(demo);
  assert.ok(r.ok);
  if (r.ok) assert.equal(r.lead.email, "ana@example.com");
});
test("rejects bad email, short phone, missing demo fields", () => {
  const r = validateLead({ kind: "demo", email: "nope", phone: "123" });
  assert.ok(!r.ok);
  if (!r.ok) assert.deepEqual(Object.keys(r.errors).sort(), ["business", "email", "name", "phone", "trade"]);
});
test("rejects unknown kind, non-object, oversize and wrong types", () => {
  assert.ok(!validateLead(null).ok);
  assert.ok(!validateLead([]).ok);
  assert.ok(!validateLead({ ...demo, kind: "admin" }).ok);
  assert.ok(!validateLead({ ...demo, notes: "x".repeat(2001) }).ok);
  assert.ok(!validateLead({ ...demo, name: { $ne: 1 } }).ok);
  assert.ok(!validateLead({ ...demo, kind: "estimate", estimate: { monthlyLoss: Infinity } }).ok);
});
test("estimate lead keeps only known numeric keys", () => {
  const r = validateLead({ kind: "estimate", email: "a@b.co", phone: "5125550100", estimate: { monthlyLoss: 1234.567, evil: 1 } });
  assert.ok(r.ok);
  if (r.ok) assert.deepEqual(r.lead.estimate, { monthlyLoss: 1234.57 });
});
test("strips control characters", () => {
  const r = validateLead({ ...demo, name: "Ana\u0000 Ruiz\u0007" });
  assert.ok(r.ok);
  if (r.ok) assert.equal(r.lead.name, "Ana Ruiz");
});

test("handler: method, origin, content type, json, validation, config", async () => {
  const env = { ASSETS: { fetch: async () => new Response("asset") } };
  assert.equal((await handleLead(new Request("https://site.test/api/lead"), env)).status, 405);
  assert.equal((await handleLead(req(demo, { Origin: "https://evil.test" }), env)).status, 403);
  assert.equal((await handleLead(req(demo, { "Content-Type": "text/plain" }), env)).status, 415);
  assert.equal((await handleLead(req("{bad"), env)).status, 400);
  assert.equal((await handleLead(req({ kind: "demo" }), env)).status, 422);
  assert.equal((await handleLead(req("x".repeat(20000)), env)).status, 413);
  assert.equal((await handleLead(req(demo), env)).status, 503);
  assert.equal((await handleLead(req({ ...demo, website: "spam" }), env)).status, 200);
});

test("handler: delivers to webhook with bearer secret, 502 on webhook failure", async () => {
  const orig = globalThis.fetch;
  let seen: { url: string; auth: string | null; body: any } | null = null;
  let status = 200;
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    seen = { url, auth: new Headers(init.headers).get("Authorization"), body: JSON.parse(init.body as string) };
    return new Response("", { status });
  }) as typeof fetch;
  try {
    const env = { ASSETS: { fetch: async () => new Response("") }, LEAD_WEBHOOK_URL: "https://hook.test/x", LEAD_WEBHOOK_SECRET: "s3cret" };
    const ok = await handleLead(req(demo), env);
    assert.equal(ok.status, 200);
    assert.equal(seen!.url, "https://hook.test/x");
    assert.equal(seen!.auth, "Bearer s3cret");
    assert.equal(seen!.body.business, "Ruiz HVAC");
    status = 500;
    assert.equal((await handleLead(req(demo), env)).status, 502);
  } finally {
    globalThis.fetch = orig;
  }
});

test("rate limit: 8 per minute per key", () => {
  const now = 1_000_000;
  for (let i = 0; i < 8; i++) assert.ok(memoryRateLimit("ip-x", now));
  assert.ok(!memoryRateLimit("ip-x", now));
  assert.ok(memoryRateLimit("ip-x", now + 61_000));
});

test("router: api 404, health, assets passthrough", async () => {
  const env = { ASSETS: { fetch: async () => new Response("asset") } };
  const ctx = { waitUntil() {} };
  assert.equal((await worker.fetch(new Request("https://site.test/api/nope"), env, ctx)).status, 404);
  assert.equal((await worker.fetch(new Request("https://site.test/api/health"), env, ctx)).status, 200);
  assert.equal(await (await worker.fetch(new Request("https://site.test/pricing"), env, ctx)).text(), "asset");
});
