"use client";

import { useState } from "react";

const K30 = [
  ["Calls answered", "1,284", "+100% answer rate"],
  ["Missed calls recovered", "212", "+38 vs last period"],
  ["Appointments booked", "346", "27% of calls"],
  ["Qualified leads", "498", "39% of calls"],
  ["Est. revenue recovered", "$89,040", "at $420 avg job"],
  ["After-hours handled", "407", "32% of volume"],
];
const K7 = [
  ["Calls answered", "301", "+100% answer rate"],
  ["Missed calls recovered", "49", "+6 vs last week"],
  ["Appointments booked", "82", "27% of calls"],
  ["Qualified leads", "117", "39% of calls"],
  ["Est. revenue recovered", "$20,580", "at $420 avg job"],
  ["After-hours handled", "96", "32% of volume"],
];
const D30: [number, number, string][] = [[62, 30, "W1"], [70, 34, "W2"], [58, 28, "W3"], [84, 41, "W4"], [76, 38, "W5"], [90, 46, "W6"], [80, 40, "W7"]];
const D7: [number, number, string][] = [[40, 18, "Mon"], [52, 26, "Tue"], [46, 22, "Wed"], [60, 30, "Thu"], [72, 36, "Fri"], [88, 44, "Sat"], [64, 32, "Sun"]];
const ACTIVITY: [string, string, string, string][] = [
  ["9:41 PM", "Furnace not igniting · Dana K.", "BOOKED", "text-[#067647] bg-[#ECFDF3]"],
  ["8:17 PM", "Gas smell reported · Luis M.", "ESCALATED", "text-[#B54708] bg-[#FFF6E5]"],
  ["6:02 PM", "Missed call recovered via SMS · J. Ortiz", "RECOVERED", "text-[#1E4FB8] bg-[#EEF4FF]"],
  ["4:30 PM", "Duct cleaning quote · Priya S.", "BOOKED", "text-[#067647] bg-[#ECFDF3]"],
  ["1:12 PM", "Out of service area · 41 mi", "DECLINED", "text-muted bg-[#F2F4F7]"],
];

export function Dashboard() {
  const [range, setRange] = useState<7 | 30>(30);
  const kpis = range === 7 ? K7 : K30;
  const bars = range === 7 ? D7 : D30;
  const btn = (r: 7 | 30) => `rounded-md px-3.5 py-2 text-[13px] font-semibold ${range === r ? "bg-text text-white" : "text-muted"}`;

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-[680px]">
          <div className="eyebrow text-cta">Reporting</div>
          <h2 className="h2 mt-3.5">See exactly what every call turned into.</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">This is the dashboard you log into on Monday morning.</p>
        </div>
        <div className="flex gap-1 rounded-lg border border-line bg-white p-1" role="group" aria-label="Date range">
          <button type="button" aria-pressed={range === 7} onClick={() => setRange(7)} className={btn(7)}>
            7 days
          </button>
          <button type="button" aria-pressed={range === 30} onClick={() => setRange(30)} className={btn(30)}>
            30 days
          </button>
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-white shadow-[0_30px_60px_-40px_rgba(17,24,39,0.35)]">
        <div className="flex items-center justify-between border-b border-line bg-[#FBFCFE] px-5 py-3.5">
          <span className="font-bold">Overview · {range === 7 ? "Last 7 days" : "Last 30 days"}</span>
          <span className="rounded bg-[#FFF6E5] px-2 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] text-[#B54708]">DEMO DATA</span>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] border-b border-line">
          {kpis.map(([l, v, d]) => (
            <div key={l} className="border-r border-line p-5">
              <div className="text-[13px] text-muted">{l}</div>
              <div className="mt-1.5 text-[28px] font-extrabold tracking-[-0.02em]">{v}</div>
              <div className="mt-1 text-xs font-semibold text-[#067647]">{d}</div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))]">
          <div className="border-line p-6 md:border-r">
            <div className="flex justify-between text-[13px]">
              <span className="font-semibold">Calls by outcome</span>
              <span className="text-muted">
                <span className="mr-1.5 inline-block h-2 w-2 rounded-sm bg-cta" />
                Booked
                <span className="mr-1.5 ml-3 inline-block h-2 w-2 rounded-sm bg-[#B8CCF5]" />
                Handled
              </span>
            </div>
            <div className="mt-5 flex h-[180px] items-end gap-2 border-b border-line" role="img" aria-label="Bar chart of calls handled and booked per period (demo data)">
              {bars.map(([total, booked, l]) => (
                <div key={l} className="flex h-full flex-1 flex-col justify-end gap-0.5">
                  <div className="rounded-t-[3px] bg-[#B8CCF5] transition-[height] duration-500" style={{ height: `${total - booked}%` }} />
                  <div className="bg-cta transition-[height] duration-500" style={{ height: `${booked}%` }} />
                </div>
              ))}
            </div>
            <div className="mt-2 flex gap-2 text-[11px] text-muted">
              {bars.map(([, , l]) => (
                <span key={l} className="flex-1 text-center">
                  {l}
                </span>
              ))}
            </div>
          </div>
          <div className="p-6">
            <div className="mb-3.5 text-[13px] font-semibold">Recent activity</div>
            {ACTIVITY.map(([t, d, s, c], i) => (
              <div key={t} className={`grid grid-cols-[64px_1fr_auto] items-center gap-3 py-[11px] text-[13px] ${i < ACTIVITY.length - 1 ? "border-b border-[#EEF1F6]" : ""}`}>
                <span className="text-muted">{t}</span>
                <span>{d}</span>
                <span className={`rounded px-1.5 py-1 font-mono text-[11px] font-semibold ${c}`}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
