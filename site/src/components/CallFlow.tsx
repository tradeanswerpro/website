"use client";

import { useState } from "react";

type Path = "routine" | "emergency" | "human" | "out";

const TRUNK: [string, string, string][] = [
  ["INCOMING", "Call arrives", "Forwarded from your number — overflow, after hours or all calls."],
  ["ANSWER", "AI greets the caller", "Your company name and greeting, first ring, no hold queue."],
  ["UNDERSTAND", "Need + urgency", "What is wrong, how urgent, any safety risk."],
  ["QUALIFY", "Address + fit", "Service area, job type, customer details."],
];

const BRANCHES: [Path, string, string, string[]][] = [
  ["routine", "Routine job", "✓ ROUTINE → BOOKED", ["Checks your availability", "Offers the best windows", "Books the job with notes", "Sends SMS confirmation"]],
  ["emergency", "Emergency", "⚠ EMERGENCY → ESCALATED", ["Gives your approved safety guidance", "Texts summary to on-call", "Warm-transfers the caller", "Follows backup chain if needed"]],
  ["human", "Asks for a person", "☎ ASKS FOR A PERSON", ["Confirms who they need", "Warm-transfers to your team", "If no answer: detailed message", "Callback time texted to caller"]],
  ["out", "Out of area", "✕ OUT OF AREA", ["Politely explains coverage", "Offers a referral if you have one", "Logs the lead and source", "No truck rolls on bad-fit jobs"]],
];

export function CallFlow() {
  const [path, setPath] = useState<Path>("routine");
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-[640px]">
          <div className="eyebrow text-cta">The call flow</div>
          <h2 className="mt-3.5 text-[clamp(30px,3.4vw,44px)] leading-[1.1] font-extrabold tracking-[-0.03em]">Every call takes the right path.</h2>
          <p className="mt-3.5 text-[17px] leading-relaxed text-muted">Pick a call type to trace its route.</p>
        </div>
        <div className="flex flex-wrap gap-1 rounded-lg border border-line bg-white p-1" role="group" aria-label="Call type">
          {BRANCHES.map(([k, label]) => (
            <button
              key={k}
              type="button"
              aria-pressed={path === k}
              onClick={() => setPath(k)}
              className={`min-h-10 rounded-md px-3.5 text-sm font-semibold ${path === k ? "bg-text text-white" : "text-muted"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-10 rounded-[14px] border border-line bg-white p-[clamp(20px,3vw,40px)]">
        <div className="flex flex-wrap gap-2.5">
          {TRUNK.map(([k, t, d]) => (
            <div key={k} className="flex-[1_1_160px] rounded-[10px] border border-[#B8CCF5] bg-[#EEF4FF] p-4">
              <div className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#1E4FB8]">{k}</div>
              <div className="mt-1.5 font-bold">{t}</div>
              <div className="mt-1 text-[13px] leading-snug text-muted">{d}</div>
            </div>
          ))}
        </div>
        <div className="my-[18px] text-center font-mono text-xs font-semibold tracking-[0.08em] text-muted">↓ AI DECIDES THE PATH USING YOUR RULES ↓</div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BRANCHES.map(([k, , head, steps]) => {
            const on = path === k;
            const em = k === "emergency";
            return (
              <div
                key={k}
                className={`rounded-[10px] border p-[18px] transition-colors ${on ? (em ? "border-[#F59E0B] bg-[#FFF8EB]" : "border-cta bg-[#F3F7FF]") : "border-line bg-[#FBFCFE]"}`}
              >
                <div className={`font-mono text-[11px] font-bold tracking-[0.08em] ${on ? (em ? "text-[#B54708]" : "text-[#1E4FB8]") : "text-muted"}`}>{head}</div>
                <ol className="mt-3 list-decimal pl-[18px] text-sm leading-[1.7] text-[#344054]">
                  {steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
        <div className="mt-[18px] rounded-[10px] border border-line bg-paper px-4 py-3.5 text-sm text-[#344054]">
          <strong>Every path ends the same way:</strong> recording + transcript saved, CRM or calendar updated, and the outcome counted in your weekly report.
        </div>
      </div>
    </div>
  );
}
