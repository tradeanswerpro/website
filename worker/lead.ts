// Lead validation, shared by the Worker. Pure functions, no runtime deps, so
// they can be unit-tested under plain Node.

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const LEAD_KINDS = ["demo", "demo_slot", "estimate"] as const;
export type LeadKind = (typeof LEAD_KINDS)[number];

export type Lead = {
  kind: LeadKind;
  email: string;
  phone: string;
  name?: string;
  business?: string;
  trade?: string;
  volume?: string;
  jobValue?: string;
  platform?: string;
  challenge?: string;
  notes?: string;
  slot?: string;
  scenario?: string;
  estimate?: Record<string, number>;
};

type Result = { ok: true; lead: Lead } | { ok: false; errors: Record<string, string> };

const TEXT_FIELDS: Record<string, number> = {
  name: 100,
  business: 150,
  trade: 50,
  volume: 50,
  jobValue: 50,
  platform: 80,
  challenge: 150,
  notes: 2000,
  slot: 80,
  scenario: 120,
};
const ESTIMATE_KEYS = ["missedPerWeek", "jobValue", "conversion", "recoveryRate", "monthlyLoss", "monthlyRecovered"];

// Strip control characters (keeps \n and \t in free text) and trim.
const clean = (v: string) => v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();

export function validateLead(input: unknown): Result {
  const errors: Record<string, string> = {};
  if (!input || typeof input !== "object" || Array.isArray(input)) return { ok: false, errors: { body: "Expected a JSON object." } };
  const b = input as Record<string, unknown>;

  const kind = b.kind;
  if (typeof kind !== "string" || !(LEAD_KINDS as readonly string[]).includes(kind)) errors.kind = "Unknown form.";

  const email = typeof b.email === "string" ? clean(b.email).toLowerCase() : "";
  if (email.length > 254 || !EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";

  const phoneRaw = typeof b.phone === "string" ? clean(b.phone) : "";
  const digits = phoneRaw.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15 || phoneRaw.length > 30) errors.phone = "Enter a 10-digit phone number.";

  const lead: Lead = { kind: kind as LeadKind, email, phone: phoneRaw };
  for (const [k, max] of Object.entries(TEXT_FIELDS)) {
    const v = b[k];
    if (v === undefined || v === null || v === "") continue;
    if (typeof v !== "string") {
      errors[k] = "Invalid value.";
      continue;
    }
    const c = clean(v);
    if (c.length > max) errors[k] = `Must be ${max} characters or fewer.`;
    else if (c) (lead as Record<string, unknown>)[k] = c;
  }

  if (kind === "demo") {
    if (!lead.name || lead.name.length < 2) errors.name = "Please enter your name.";
    if (!lead.business || lead.business.length < 2) errors.business = "Please enter your business name.";
    if (!lead.trade) errors.trade = "Please choose your trade.";
  }
  if (kind === "demo_slot" && !lead.slot) errors.slot = "Choose a time.";

  if (b.estimate !== undefined) {
    const e = b.estimate;
    if (!e || typeof e !== "object" || Array.isArray(e)) errors.estimate = "Invalid estimate.";
    else {
      const out: Record<string, number> = {};
      for (const k of ESTIMATE_KEYS) {
        const v = (e as Record<string, unknown>)[k];
        if (v === undefined) continue;
        if (typeof v !== "number" || !Number.isFinite(v) || v < 0 || v > 1e9) errors.estimate = "Invalid estimate.";
        else out[k] = Math.round(v * 100) / 100;
      }
      lead.estimate = out;
    }
  }

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, lead };
}
