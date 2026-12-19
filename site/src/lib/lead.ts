// Client for the Worker's POST /api/lead (worker/index.ts).
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type LeadResult = { ok: true } | { ok: false; message: string; fields?: Record<string, string> };

export async function submitLead(payload: Record<string, unknown>): Promise<LeadResult> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) return { ok: true };
    const data = (await res.json().catch(() => ({}))) as { error?: string; fields?: Record<string, string> };
    if (res.status === 422) return { ok: false, message: "Please check the highlighted fields.", fields: data.fields };
    if (res.status === 429) return { ok: false, message: "Too many attempts. Please wait a minute and try again." };
    return { ok: false, message: "We couldn't send that just now." };
  } catch {
    return { ok: false, message: "We couldn't send that just now." };
  }
}
