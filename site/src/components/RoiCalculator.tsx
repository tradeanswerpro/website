"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { EMAIL_RE, submitLead } from "@/lib/lead";
import type { TradeKey } from "@/lib/site";

type Trade = TradeKey | "other";

const DEFAULTS: Record<Trade, [number, number, number]> = {
  hvac: [15, 450, 35],
  plumbing: [14, 400, 40],
  electrical: [10, 375, 35],
  roofing: [8, 1200, 25],
  garage: [12, 325, 45],
  pest: [12, 250, 40],
  landscaping: [10, 300, 30],
  restoration: [5, 3500, 30],
  other: [10, 400, 35],
};

const LABELS: Record<Trade, string> = {
  hvac: "HVAC",
  plumbing: "Plumbing",
  electrical: "Electrical",
  roofing: "Roofing",
  garage: "Garage doors",
  pest: "Pest control",
  landscaping: "Landscaping",
  restoration: "Restoration",
  other: "Other home service",
};

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const clamp = (v: string, lo: number, hi: number) => {
  const n = parseFloat(v);
  return Number.isNaN(n) ? lo : Math.min(hi, Math.max(lo, n));
};

export function RoiCalculator({ trade: initial = "hvac" }: { trade?: Trade }) {
  const id = useId();
  const [trade, setTrade] = useState<Trade>(initial);
  const d = DEFAULTS[trade];
  const [missed, setMissed] = useState<number | null>(null);
  const [job, setJob] = useState<number | null>(null);
  const [conv, setConv] = useState<number | null>(null);
  const [rec, setRec] = useState(50);
  const [em, setEm] = useState("");
  const [ph, setPh] = useState("");
  const [err, setErr] = useState<{ em?: boolean; ph?: boolean; msg?: string }>({});
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [hp, setHp] = useState("");

  const m = missed ?? d[0];
  const j = job ?? d[1];
  const c = conv ?? d[2];
  const monthlyCalls = m * 4.33;
  const loss = monthlyCalls * j * (c / 100);
  const recM = loss * (rec / 100);
  const jobsToCover = Math.max(1, Math.ceil(499 / Math.max(j, 1)));

  const reset = () => {
    setMissed(null);
    setJob(null);
    setConv(null);
    setRec(50);
  };

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const okE = EMAIL_RE.test(em.trim());
    const okP = ph.replace(/\D/g, "").length >= 10;
    if (okE && okP) {
      setBusy(true);
      const res = await submitLead({
        kind: "estimate",
        email: em,
        phone: ph,
        trade,
        website: hp,
        estimate: { missedPerWeek: m, jobValue: j, conversion: c, recoveryRate: rec, monthlyLoss: Math.round(loss), monthlyRecovered: Math.round(recM) },
      });
      setBusy(false);
      if (res.ok) return setSent(true);
      return setErr({ msg: `${res.message} Please try again.` });
    }
    setErr({
      em: !okE,
      ph: !okP,
      msg: !okE && !okP ? "Enter a valid email and a 10-digit phone number." : !okE ? "Enter a valid email address." : "Enter a 10-digit phone number.",
    });
  };

  const label = "text-sm font-semibold";
  const range = "h-7 w-full accent-cta";

  return (
    <div className="flex flex-wrap overflow-hidden rounded-[14px] border border-line bg-white shadow-[0_30px_60px_-44px_rgba(17,24,39,0.45)]">
      <form onSubmit={(e) => e.preventDefault()} aria-label="Your business inputs" className="flex min-w-0 flex-[1_1_420px] flex-col gap-6 p-[clamp(24px,3vw,40px)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="eyebrow text-cta">Your numbers</span>
          <button type="button" onClick={reset} className="min-h-11 text-[13px] font-semibold text-muted">
            Reset to trade defaults
          </button>
        </div>
        <div>
          <label htmlFor={`${id}-trade`} className={`${label} mb-2 block`}>
            Trade
          </label>
          <select
            id={`${id}-trade`}
            value={trade}
            onChange={(e) => {
              setTrade(e.target.value as Trade);
              reset();
            }}
            className="field border-[#CFD7E3]"
          >
            {(Object.keys(LABELS) as Trade[]).map((k) => (
              <option key={k} value={k}>
                {LABELS[k]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <div className="mb-2.5 flex items-baseline justify-between">
            <label htmlFor={`${id}-missed`} className={label}>
              Missed calls per week
            </label>
            <span className="font-mono text-lg font-bold">{m}</span>
          </div>
          <input id={`${id}-missed`} type="range" min={1} max={100} value={m} onChange={(e) => setMissed(clamp(e.target.value, 1, 100))} className={range} />
          <p className="mt-1 text-xs text-muted">Include voicemails, hang-ups and after-hours calls.</p>
        </div>
        <div>
          <div className="mb-2.5 flex items-center justify-between gap-3">
            <label htmlFor={`${id}-job`} className={label}>
              Average job value
            </label>
            <div className="flex min-h-10 items-center rounded-lg border border-[#CFD7E3] px-2.5">
              <span className="text-muted">$</span>
              <input
                aria-label="Average job value in dollars"
                type="number"
                min={25}
                max={25000}
                step={25}
                value={j}
                onChange={(e) => setJob(clamp(e.target.value, 25, 25000))}
                className="w-24 bg-transparent px-1 py-2 font-mono font-bold"
              />
            </div>
          </div>
          <input id={`${id}-job`} type="range" min={50} max={10000} step={25} value={Math.min(10000, Math.max(50, j))} onChange={(e) => setJob(clamp(e.target.value, 25, 25000))} className={range} />
        </div>
        <div>
          <div className="mb-2.5 flex items-baseline justify-between gap-3">
            <label htmlFor={`${id}-conv`} className={label}>
              Missed callers likely to become customers
            </label>
            <span className="font-mono text-lg font-bold">{c}%</span>
          </div>
          <input id={`${id}-conv`} type="range" min={5} max={90} value={c} onChange={(e) => setConv(clamp(e.target.value, 5, 90))} className={range} />
        </div>
        <div className="rounded-[10px] border border-line bg-paper p-4">
          <div className="mb-2.5 flex items-baseline justify-between">
            <label htmlFor={`${id}-rec`} className={label}>
              Recovery assumption
            </label>
            <span className="font-mono text-lg font-bold">{rec}%</span>
          </div>
          <input id={`${id}-rec`} type="range" min={10} max={90} step={5} value={rec} onChange={(e) => setRec(clamp(e.target.value, 10, 90))} className={range} />
          <p className="mt-1 text-xs leading-normal text-muted">
            Share of lost revenue you assume could realistically be recovered. Default 50% — adjust to be as conservative as you like.
          </p>
        </div>
      </form>

      <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-5 bg-ink p-[clamp(24px,3vw,40px)] text-white" aria-live="polite">
        <span className="eyebrow text-accent-2">Your estimated monthly opportunity</span>
        <div>
          <div className="text-[13px] text-[#9AA6B8]">Estimated revenue lost to missed calls / month</div>
          <div className="mt-1.5 text-[clamp(44px,5vw,60px)] leading-[1.05] font-extrabold tracking-[-0.035em]">{money(loss)}</div>
          <div className="mt-1.5 text-[15px] text-[#C3CCDA]">{money(loss * 12)} per year</div>
        </div>
        <div className="rounded-[10px] border border-accent-2/35 bg-accent/15 p-[18px]">
          <div className="flex flex-wrap justify-between gap-3">
            <span className="text-[13px] text-[#C3CCDA]">Potentially recoverable at {rec}%</span>
            <span className="font-mono text-[11px] font-semibold text-accent-2">ESTIMATE</span>
          </div>
          <div className="mt-1.5 flex flex-wrap items-baseline gap-2.5">
            <span className="text-[32px] font-extrabold tracking-[-0.02em]">{money(recM)}</span>
            <span className="text-sm text-[#9AA6B8]">
              / month · {money(recM * 12)} / year
            </span>
          </div>
          <div className="mt-3.5 h-2 overflow-hidden rounded bg-white/10">
            <div className="h-full rounded bg-accent-2 transition-[width] duration-300" style={{ width: `${rec}%` }} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-[10px] border border-white/10 bg-white/5 p-3.5">
            <div className="text-xs text-[#9AA6B8]">Weekly missed opportunities</div>
            <div className="mt-1.5 font-mono text-xl font-bold">{((m * c) / 100).toFixed(1)} jobs</div>
          </div>
          <div className="rounded-[10px] border border-white/10 bg-white/5 p-3.5">
            <div className="text-xs text-[#9AA6B8]">Monthly missed calls</div>
            <div className="mt-1.5 font-mono text-xl font-bold">{monthlyCalls.toFixed(1)}</div>
          </div>
        </div>
        <p className="text-[13px] leading-normal text-[#C3CCDA]">
          For reference: at {money(j)} per job, about {jobsToCover} recovered {jobsToCover === 1 ? "job covers" : "jobs cover"} a month of the proposed Pro plan ($499).
        </p>
        <details className="border-t border-white/10 pt-3.5 text-[13px] leading-relaxed text-[#9AA6B8]">
          <summary className="min-h-8 cursor-pointer font-semibold text-[#C3CCDA]">How this is calculated</summary>
          <div className="mt-2 font-mono text-xs text-[#C3CCDA]">
            Monthly missed calls = {m} × 4.33 = {monthlyCalls.toFixed(1)}
            <br />
            Monthly lost revenue = {monthlyCalls.toFixed(1)} × {money(j)} × {c}% = {money(loss)}
            <br />
            Recoverable = {money(loss)} × {rec}% = {money(recM)}
          </div>
        </details>
        <p className="text-xs leading-normal text-[#8693A8]">
          Results are estimates based on the assumptions you entered, not guaranteed outcomes. Actual results depend on your call mix, service area, pricing and close rate.
        </p>
        <div className="mt-auto flex flex-col gap-2.5">
          {!sent ? (
            <form onSubmit={send} noValidate aria-label="Email me this estimate" className="rounded-[10px] border border-white/10 bg-white/[0.03] p-3.5">
              <div className="text-[13px] font-semibold text-[#E6EBF3]">Get my recovery estimate, with your inputs</div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <label htmlFor={`${id}-em`} className="sr-only">
                  Email
                </label>
                <input
                  id={`${id}-em`}
                  type="email"
                  autoComplete="email"
                  placeholder="Email"
                  value={em}
                  aria-invalid={!!err.em}
                  onChange={(e) => {
                    setEm(e.target.value);
                    setErr({});
                  }}
                  className={`min-h-11 min-w-0 flex-[1_1_150px] rounded-lg border bg-ink-2 px-3 text-sm text-white placeholder:text-[#8693A8] ${err.em ? "border-red-400" : "border-white/15"}`}
                />
                <label htmlFor={`${id}-ph`} className="sr-only">
                  Mobile phone
                </label>
                <input
                  id={`${id}-ph`}
                  type="tel"
                  autoComplete="tel"
                  placeholder="Mobile phone"
                  value={ph}
                  aria-invalid={!!err.ph}
                  onChange={(e) => {
                    setPh(e.target.value);
                    setErr({});
                  }}
                  className={`min-h-11 min-w-0 flex-[1_1_130px] rounded-lg border bg-ink-2 px-3 text-sm text-white placeholder:text-[#8693A8] ${err.ph ? "border-red-400" : "border-white/15"}`}
                />
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor={`${id}-web`}>Website</label>
                  <input id={`${id}-web`} tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
                </div>
                <button type="submit" disabled={busy} className="min-h-11 flex-[1_1_100%] rounded-lg border border-white/25 text-xs font-bold tracking-[0.06em] text-white disabled:cursor-wait disabled:opacity-70">
                  {busy ? "SENDING…" : "GET MY RECOVERY ESTIMATE"}
                </button>
              </div>
              <div role="alert" className="mt-1.5 text-xs text-red-300">
                {err.msg}
              </div>
            </form>
          ) : (
            <div role="status" className="rounded-[10px] border border-ok/35 bg-ok/10 p-3.5 text-[13px] leading-normal text-[#D0D7E2]">
              <strong className="text-ok">✓ Got it. We&apos;ll send your estimate to {em}</strong>
              <br />
              {money(loss)}/mo at risk · {money(recM)}/mo recoverable at {rec}%.
            </div>
          )}
          <Link href="/book-a-demo" className="btn-primary min-h-[52px]">
            SHOW ME HOW TO RECOVER THIS REVENUE →
          </Link>
        </div>
      </div>
    </div>
  );
}
