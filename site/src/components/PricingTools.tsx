"use client";

import { useState } from "react";

const PLANS: [string, number, number, number][] = [
  ["Starter", 199, 150, 1.25],
  ["Pro", 499, 500, 1.0],
  ["Multi-location", 999, 1500, 0.8],
];
const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

export function PlanFinder() {
  const [calls, setCalls] = useState(300);
  const costs = PLANS.map(([, base, incl, over]) => base + Math.max(0, calls - incl) * over);
  const best = costs.indexOf(Math.min(...costs));
  return (
    <div className="flex flex-wrap gap-12">
      <div className="flex-[1_1_380px]">
        <div className="eyebrow text-cta">Plan finder</div>
        <h2 className="mt-3.5 text-[clamp(28px,3vw,38px)] leading-[1.12] font-extrabold tracking-[-0.03em]">What would you actually pay?</h2>
        <p className="mt-3.5 leading-relaxed text-muted">Estimate the calls Jobline would answer each month — overflow plus after hours, or all calls if you go AI-first.</p>
        <div className="mt-7">
          <div className="flex items-baseline justify-between">
            <label htmlFor="pf-calls" className="text-[15px] font-semibold">
              AI-handled calls per month
            </label>
            <span className="font-mono text-[22px] font-bold">{calls}</span>
          </div>
          <input id="pf-calls" type="range" min={25} max={3000} step={25} value={calls} onChange={(e) => setCalls(Number(e.target.value))} className="mt-2.5 h-8 w-full accent-cta" />
        </div>
      </div>
      <div className="flex flex-[1.2_1_460px] flex-col gap-2.5" aria-live="polite">
        {PLANS.map(([name, , incl, over], i) => {
          const extra = Math.max(0, calls - incl);
          return (
            <div key={name} className={`flex items-center justify-between gap-4 rounded-[10px] px-5 py-[18px] ${i === best ? "border-2 border-cta bg-[#F3F7FF]" : "border border-line bg-white"}`}>
              <div>
                <div className="font-bold">
                  {name} {i === best && <span className="ml-1.5 font-mono text-[10px] font-semibold text-[#1E4FB8]">BEST FIT</span>}
                </div>
                <div className="mt-0.5 text-[13px] text-muted">
                  {extra ? `${incl.toLocaleString("en-US")} included + ${extra.toLocaleString("en-US")} × $${over.toFixed(2)}` : `${calls} of ${incl.toLocaleString("en-US")} included calls used`}
                </div>
              </div>
              <div className="text-2xl font-extrabold tracking-[-0.02em] whitespace-nowrap">
                {money(costs[i])}
                <span className="text-[13px] font-medium text-muted">/mo</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function StaffCompare() {
  const [wage, setWage] = useState(20);
  const [hours, setHours] = useState(128);
  const staff = wage * hours * 4.33;
  const pct = Math.max(2, Math.min(100, (499 / staff) * 100));
  return (
    <div className="flex flex-wrap items-start gap-12">
      <div className="flex-[1_1_380px]">
        <div className="eyebrow text-cta">Versus hiring</div>
        <h2 className="mt-3.5 text-[clamp(28px,3vw,38px)] leading-[1.12] font-extrabold tracking-[-0.03em]">What would it cost to staff these hours?</h2>
        <p className="mt-3.5 leading-relaxed text-muted">
          An honest comparison: a great CSR does things the AI can&apos;t, like building relationships and handling complex customers. But covering nights, weekends and overflow with people gets
          expensive fast. Plug in your own numbers.
        </p>
        <div className="mt-7 flex flex-col gap-[18px]">
          <div>
            <div className="flex justify-between">
              <label htmlFor="h-wage" className="text-[15px] font-semibold">
                Hourly wage
              </label>
              <span className="font-mono text-lg font-bold">${wage}</span>
            </div>
            <input id="h-wage" type="range" min={12} max={40} value={wage} onChange={(e) => setWage(Number(e.target.value))} className="h-8 w-full accent-cta" />
          </div>
          <div>
            <div className="flex justify-between">
              <label htmlFor="h-hours" className="text-[15px] font-semibold">
                Extra coverage hours per week
              </label>
              <span className="font-mono text-lg font-bold">{hours}</span>
            </div>
            <input id="h-hours" type="range" min={10} max={128} step={2} value={hours} onChange={(e) => setHours(Number(e.target.value))} className="h-8 w-full accent-cta" />
            <div className="mt-0.5 text-xs text-muted">128 hrs ≈ every hour outside a 40-hour office week.</div>
          </div>
        </div>
      </div>
      <div className="card flex-[1_1_400px] rounded-[14px] p-8" aria-live="polite">
        <div className="text-sm text-muted">Wages alone for {hours} hrs/week</div>
        <div className="mt-1 text-[44px] font-extrabold tracking-[-0.03em]">
          {money(staff)}
          <span className="text-base font-medium text-muted">/mo</span>
        </div>
        <div className="mt-[18px] h-2.5 rounded-[5px] bg-[#CFD7E3]" />
        <div className="mt-6 text-sm text-muted">Jobline Pro, 500 calls</div>
        <div className="mt-1 text-[44px] font-extrabold tracking-[-0.03em] text-[#1E4FB8]">
          $499<span className="text-base font-medium text-muted">/mo</span>
        </div>
        <div className="mt-[18px] h-2.5 overflow-hidden rounded-[5px] bg-[#F2F4F7]">
          <div className="h-full rounded-[5px] bg-cta" style={{ width: `${pct.toFixed(1)}%` }} />
        </div>
        <p className="mt-[22px] text-[13px] leading-relaxed text-muted">
          Staffing estimate = wage × hours × 4.33 weeks. Excludes payroll taxes, benefits, training, turnover and the fact that one person can only take one call at a time.
        </p>
      </div>
    </div>
  );
}
