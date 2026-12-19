"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { EMAIL_RE, submitLead } from "@/lib/lead";
import { SITE } from "@/lib/site";

type F = { name: string; biz: string; trade: string; phone: string; email: string; vol: string; job: string; plat: string; prob: string; chal: string };
type Errs = Partial<Record<keyof F, string>>;

const TRADES = ["HVAC", "Plumbing", "Electrical", "Roofing", "Garage doors", "Pest control", "Landscaping", "Restoration", "Other home service"];
const SCENS: Record<string, string[]> = {
  HVAC: ["No-cool call", "No heat with an infant", "Replacement quote"],
  Plumbing: ["Burst pipe", "Sewer backup", "Water heater failure"],
  Electrical: ["Sparking outlet", "Tripping breaker", "EV charger quote"],
  Roofing: ["Storm damage", "Active leak", "Replacement quote"],
  "Garage doors": ["Car trapped", "Broken spring", "New door quote"],
  "Pest control": ["Termite swarm", "Rodents", "Plan renewal"],
  Landscaping: ["Maintenance quote", "Storm cleanup", "Design-build estimate"],
  Restoration: ["Basement flood", "Sewage backup", "Mold discovery"],
};
const TIMES = ["9:00 AM", "10:30 AM", "1:00 PM", "3:30 PM"];

function Field({ id, label, error, children }: { id: string; label: React.ReactNode; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      {children}
      <div id={`${id}-e`} className="mt-1 text-[13px] text-[#B42318]">
        {error}
      </div>
    </div>
  );
}

export function BookDemoForm() {
  const [f, setF] = useState<F>({ name: "", biz: "", trade: "", phone: "", email: "", vol: "", job: "", plat: "", prob: "", chal: "" });
  const [e, setE] = useState<Errs>({});
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const [scen, setScen] = useState<string | null>(null);
  const [days, setDays] = useState<Date[]>([]);
  const focusRef = useRef<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [sendErr, setSendErr] = useState("");
  const [hp, setHp] = useState("");
  const [slotState, setSlotState] = useState<"idle" | "saving" | "saved" | "error">("idle");

  useEffect(() => {
    const out: Date[] = [];
    const d = new Date();
    while (out.length < 5) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0 && d.getDay() !== 6) out.push(new Date(d));
    }
    setDays(out);
  }, []);

  useEffect(() => {
    if (focusRef.current) {
      document.getElementById(focusRef.current)?.focus();
      focusRef.current = null;
    }
  });

  const set = (k: keyof F) => (ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setF((p) => ({ ...p, [k]: ev.target.value }));
    setE((p) => ({ ...p, [k]: undefined }));
  };
  const cls = (k: keyof F) => `field ${e[k] ? "border-[#D92D20]" : "border-[#CFD7E3]"}`;
  const aria = (k: keyof F) => ({ "aria-invalid": !!e[k], "aria-describedby": `bd-${k}-e` });
  const first = f.name.trim().split(" ")[0] || "";

  const fail = (r: Errs) => {
    setE(r);
    focusRef.current = `bd-${Object.keys(r)[0]}`;
  };

  const next = (ev: React.FormEvent) => {
    ev.preventDefault();
    const r: Errs = {};
    if (f.name.trim().length < 2) r.name = "Please enter your name.";
    if (f.biz.trim().length < 2) r.biz = "Please enter your business name.";
    if (!f.trade) r.trade = "Please choose your trade.";
    if (f.phone.replace(/\D/g, "").length < 10) r.phone = "Enter a 10-digit phone number.";
    if (!EMAIL_RE.test(f.email.trim())) r.email = "Enter a valid email address.";
    if (Object.keys(r).length) return fail(r);
    setE({});
    setStep(2);
  };
  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const r: Errs = {};
    if (!f.vol) r.vol = "Choose a range — “Not sure” is fine.";
    if (!f.job) r.job = "Choose a range — a rough guess is fine.";
    if (Object.keys(r).length) return fail(r);
    setE({});
    setSendErr("");
    setBusy(true);
    const res = await submitLead({
      kind: "demo",
      name: f.name,
      business: f.biz,
      trade: f.trade,
      phone: f.phone,
      email: f.email,
      volume: f.vol,
      jobValue: f.job,
      platform: f.plat,
      challenge: f.prob,
      notes: f.chal,
      website: hp,
    });
    setBusy(false);
    if (!res.ok) return setSendErr(res.message);
    setStep(3);
  };
  const pickSlot = async (s: string) => {
    setSlot(s);
    setSlotState("saving");
    const res = await submitLead({ kind: "demo_slot", slot: s, name: f.name, phone: f.phone, email: f.email, website: hp });
    setSlotState(res.ok ? "saved" : "error");
  };

  const fmtDay = (d: Date) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  const scens = useMemo(() => SCENS[f.trade] ?? ["After-hours emergency", "Routine booking", "Quote request"], [f.trade]);

  return (
    <div className="min-w-0 flex-[1_1_480px] rounded-[14px] bg-white p-[clamp(24px,3vw,36px)] text-text shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
      {step < 3 && (
        <div className="mb-6 flex items-center gap-2.5" aria-label={`Step ${step} of 2`}>
          <div className="h-1 flex-1 rounded-sm bg-cta" />
          <div className={`h-1 flex-1 rounded-sm ${step >= 2 ? "bg-cta" : "bg-line"}`} />
          <span className="ml-1.5 font-mono text-xs font-semibold text-muted">STEP {step} OF 2</span>
        </div>
      )}

      {step === 1 && (
        <form onSubmit={next} noValidate className="flex flex-col gap-4">
          <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">Tell us about you</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="bd-name" label="Your name" error={e.name}>
              <input id="bd-name" autoComplete="name" value={f.name} onChange={set("name")} className={cls("name")} {...aria("name")} />
            </Field>
            <Field id="bd-biz" label="Business name" error={e.biz}>
              <input id="bd-biz" autoComplete="organization" value={f.biz} onChange={set("biz")} className={cls("biz")} {...aria("biz")} />
            </Field>
          </div>
          <Field id="bd-trade" label="Trade" error={e.trade}>
            <select id="bd-trade" value={f.trade} onChange={set("trade")} className={cls("trade")} {...aria("trade")}>
              <option value="">Select your trade</option>
              {TRADES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="bd-phone" label="Mobile phone" error={e.phone}>
              <input id="bd-phone" type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} className={cls("phone")} {...aria("phone")} />
            </Field>
            <Field id="bd-email" label="Work email" error={e.email}>
              <input id="bd-email" type="email" autoComplete="email" value={f.email} onChange={set("email")} className={cls("email")} {...aria("email")} />
            </Field>
          </div>
          <button type="submit" className="mt-1 min-h-[52px] rounded-lg bg-cta text-sm font-bold tracking-[0.05em] text-white hover:bg-cta-hover">
            CONTINUE →
          </button>
          <p className="text-xs leading-normal text-muted">
            We&apos;ll only use your details to schedule and prepare your demo. <Link href="/legal#privacy">Privacy Policy</Link>
          </p>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={submit} noValidate className="flex flex-col gap-4" aria-busy={busy}>
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="bd-website">Website</label>
            <input id="bd-website" tabIndex={-1} autoComplete="off" value={hp} onChange={(ev) => setHp(ev.target.value)} />
          </div>
          <h2 className="text-[22px] font-extrabold tracking-[-0.02em]">Help us prepare, {first || "there"}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="bd-vol" label="Monthly inbound calls" error={e.vol}>
              <select id="bd-vol" value={f.vol} onChange={set("vol")} className={cls("vol")} {...aria("vol")}>
                <option value="">Select a range</option>
                {["Under 200", "200–500", "500–1,000", "1,000–2,500", "2,500+", "Not sure"].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </Field>
            <Field id="bd-job" label="Average job value" error={e.job}>
              <select id="bd-job" value={f.job} onChange={set("job")} className={cls("job")} {...aria("job")}>
                <option value="">Select a range</option>
                {["Under $300", "$300–$750", "$750–$2,500", "$2,500–$10,000", "$10,000+"].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </Field>
          </div>
          <Field id="bd-plat" label="Current scheduling platform">
            <select id="bd-plat" value={f.plat} onChange={set("plat")} className="field border-[#CFD7E3]">
              <option value="">Select (optional)</option>
              {["ServiceTitan", "Jobber", "Housecall Pro", "FieldRoutes", "PestPac", "Google / Outlook Calendar", "Paper or whiteboard", "Other"].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
          <Field id="bd-prob" label="Biggest operational challenge">
            <select id="bd-prob" value={f.prob} onChange={set("prob")} className="field border-[#CFD7E3]">
              <option value="">Select (optional)</option>
              {["Missed calls while techs are on jobs", "After-hours and weekend calls", "Booking and scheduling", "Follow-up on quotes and estimates", "Something else"].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
          <Field
            id="bd-chal"
            label={
              <>
                Anything else we should know? <span className="font-normal text-muted">(optional)</span>
              </>
            }
          >
            <textarea
              id="bd-chal"
              rows={2}
              value={f.chal}
              onChange={set("chal")}
              placeholder="e.g. We miss calls after 5 PM and on Saturdays."
              className="w-full resize-y rounded-lg border border-[#CFD7E3] px-3.5 py-3 text-[15px] leading-normal"
            />
          </Field>
          <div className="flex flex-wrap gap-2.5">
            <button type="button" onClick={() => setStep(1)} className="min-h-[52px] rounded-lg border border-[#CFD7E3] bg-white px-5 text-sm font-semibold">
              ← Back
            </button>
            <button type="submit" disabled={busy} className="min-h-[52px] flex-1 rounded-lg bg-cta text-sm font-bold tracking-[0.05em] text-white hover:bg-cta-hover disabled:cursor-wait disabled:opacity-70">
              {busy ? "SENDING…" : "REQUEST MY DEMO"}
            </button>
          </div>
          <div role="alert" className="text-sm text-[#B42318]">
            {sendErr && (
              <>
                {sendErr} Please try again, or call <a href={`tel:${SITE.salesTel}`}>{SITE.salesPhone}</a>.
              </>
            )}
          </div>
        </form>
      )}

      {step === 3 && (
        <div className="flex flex-col gap-[18px]">
          <div className="flex items-center gap-2.5 font-mono text-xs font-bold tracking-[0.08em] text-[#067647]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ECFDF3]">✓</span>DETAILS RECEIVED
          </div>
          <h2 className="text-2xl font-extrabold tracking-[-0.02em]">{slot ? `You're on the calendar, ${first}.` : `Thanks, ${first}. Let's pick a time.`}</h2>
          {SITE.bookingUrl ? (
            <>
              <p className="text-[15px] leading-normal text-muted">Pick a time for your 20-minute demo. You&apos;ll get a confirmation by text and email.</p>
              <iframe
                src={SITE.bookingUrl}
                title="Book your demo"
                loading="lazy"
                className="h-[720px] w-full rounded-lg border border-line"
              />
              <p className="text-[13px] text-muted">
                Calendar not loading? Call <a href={`tel:${SITE.salesTel}`}>{SITE.salesPhone}</a> and we&apos;ll book it with you.
              </p>
            </>
          ) : !slot ? (
            <>
              <p className="text-[15px] leading-normal text-muted">Pick a preferred time for your 20-minute demo (Central Time).</p>
              <div className="rounded-lg border border-[#F8D9A0] bg-[#FFF8EB] px-3 py-2.5 text-xs leading-normal text-[#7A3E00]">
                These are requested times. A specialist confirms yours by text before the call.
              </div>
              <div className="flex gap-1.5 overflow-x-auto pb-1" role="group" aria-label="Choose a day">
                {days.map((d, i) => (
                  <button
                    key={d.toISOString()}
                    type="button"
                    aria-pressed={i === day}
                    onClick={() => setDay(i)}
                    className={`min-h-[60px] flex-[1_0_72px] rounded-lg border ${i === day ? "border-cta bg-cta text-white" : "border-line bg-white"}`}
                  >
                    <span className="block text-xs font-semibold">{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
                    <span className="mt-0.5 block font-extrabold">{d.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(110px,1fr))] gap-2" role="group" aria-label="Choose a time">
                {TIMES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => days[day] && pickSlot(`${fmtDay(days[day])} · ${t} CT`)}
                    className="min-h-12 rounded-lg border border-[#B8CCF5] bg-white text-[15px] font-semibold text-[#1E4FB8]"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="rounded-[10px] border border-[#B8CCF5] bg-[#F3F7FF] p-[18px]">
                <div className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#1E4FB8]">REQUESTED TIME</div>
                <div className="mt-1.5 text-xl font-extrabold">{slot}</div>
                <div className="mt-1 text-[13px] text-muted">
                  A specialist will confirm by text to {f.phone} and email to {f.email}.
                </div>
                <div role="status" className="mt-2 text-[13px] font-semibold">
                  {slotState === "saving" && <span className="text-muted">Sending your requested time…</span>}
                  {slotState === "saved" && <span className="text-[#067647]">✓ Requested time sent.</span>}
                  {slotState === "error" && (
                    <span className="text-[#B42318]">
                      We couldn&apos;t send this time. Call <a href={`tel:${SITE.salesTel}`}>{SITE.salesPhone}</a> and we&apos;ll book it for you.
                    </span>
                  )}
                </div>
              </div>
              <button type="button" onClick={() => setSlot(null)} className="min-h-11 self-start rounded-lg border border-[#CFD7E3] bg-white px-3.5 text-sm font-semibold">
                Choose a different time
              </button>
              <div>
                <div className="text-sm font-bold">Which call scenario do you want to hear on the demo?</div>
                <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Demo scenario">
                  {scens.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={scen === s}
                      onClick={() => setScen(s)}
                      className={`min-h-10 rounded-md border px-3 text-[13px] font-semibold ${scen === s ? "border-cta bg-cta text-white" : "border-[#CFD7E3] bg-white"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-[15px] leading-relaxed text-[#344054]">
                <strong>Next step:</strong> before the call, pull last month&apos;s missed and after-hours calls from your phone system. We&apos;ll use them to set your pilot target.
              </p>
            </>
          )}
          <div className="border-t border-line pt-4">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-bold">Your details</span>
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setSlot(null);
                }}
                className="min-h-10 text-[13px] font-semibold text-cta"
              >
                Edit
              </button>
            </div>
            <dl className="mt-2 grid grid-cols-[130px_1fr] gap-x-3 gap-y-1.5 text-[13px]">
              {[
                ["Name", f.name],
                ["Business", `${f.biz} · ${f.trade}`],
                ["Calls / month", f.vol],
                ["Avg job value", f.job],
                ["Platform", f.plat || "Not specified"],
                ["Challenge", f.prob || "Not specified"],
              ].map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-muted">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
