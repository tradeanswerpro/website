"use client";

import Link from "next/link";
import { useState } from "react";

const GUIDES: [string, number, string, string, string[]][] = [
  ["Audit", 6, "How to find out how many calls you're really missing", "A 20-minute call-log audit that shows exactly where and when calls slip through.", ["Export the last 30 days of call logs from your carrier or VoIP provider.", "Filter for unanswered, voicemail and calls under 15 seconds (hang-ups).", "Group them by hour of day and day of week — the pattern is usually lunch, 4–7 PM and weekends.", "Call back a sample of 10. Ask whether they booked someone else.", "Multiply weekly missed calls by your average job value and close rate to size the leak."]],
  ["After hours", 5, "The after-hours answering playbook for contractors", "What to book, what to escalate and what can wait until morning.", ["Define your true emergencies in writing — keep the list short and specific.", "Decide what can be booked overnight for next-day service.", "Set your after-hours rate and make sure callers hear it before dispatch.", "Give your on-call tech a written summary before the transfer, not after.", "Text every caller a confirmation so they stop calling around."]],
  ["Emergencies", 7, "Writing an emergency call protocol your whole team can follow", "The questions, safety guidance and routing rules that keep customers safe and techs sane.", ["List the conditions that always escalate (e.g., gas smell, active water, sparking, no heat with vulnerable occupants).", "Write approved safety guidance word-for-word — no improvising.", "Set a primary on-call number and a backup chain with time limits.", "Decide what happens if nobody answers: callback promise and timeframe.", "Review recordings of escalated calls monthly and tighten the rules."]],
  ["Setup", 6, "What to look for in an AI receptionist for home services", "Seven questions to ask any vendor before you forward your phone line.", ["Can I hear it handle my kind of call before I sign?", "How does it decide what's an emergency — and can I change the rules?", "What happens when a caller asks for a person?", "Does it book into my software, or just take messages? Is that integration live today?", "How is pricing counted, and what are the overages?", "Who owns the recordings and customer data?", "Is there a pilot with a measurable target?"]],
  ["Follow-up", 4, "Estimate follow-up that doesn't feel pushy", "Simple SMS sequences that bring quotes back without annoying homeowners.", ["Send a thank-you text with the estimate summary the same day.", "Follow up at day 2 with one useful thing — photos, financing or a warranty detail.", "At day 7, ask a simple yes/no question about timing.", "Stop after three touches unless they reply.", "Always include an easy way to opt out."]],
  ["Peak season", 5, "Surviving the first heat wave (or storm) without losing calls", "How to prepare your phones before the busiest week of the year.", ["Turn on overflow forwarding before the forecast hits, not during.", "Open a same-day cancellation list and use it.", "Pre-approve overtime windows so the scheduler can book them.", "Prioritize existing members and vulnerable occupants in your rules.", "Review missed-call reports daily during the spike."]],
];
const CHECKS = [
  "Calls ring through to voicemail when techs are on jobs",
  "After-hours calls go to voicemail or a personal cell",
  "Nobody calls back hang-ups within 5 minutes",
  "We don't know how many calls we missed last month",
  "Estimate follow-up depends on someone remembering",
];

export function ResourcesBody() {
  const [open, setOpen] = useState(-1);
  const [ck, setCk] = useState<boolean[]>(CHECKS.map(() => false));
  const n = ck.filter(Boolean).length;
  return (
    <div className="wrap flex flex-wrap items-start gap-8">
      <div className="flex min-w-0 flex-[2_1_600px] flex-col gap-3">
        {GUIDES.map(([tag, mins, t, d, pts], i) => {
          const on = open === i;
          return (
            <article key={t} className={`overflow-hidden rounded-xl border bg-white ${on ? "border-[#B8CCF5]" : "border-line"}`}>
              <button type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)} className="flex w-full items-start justify-between gap-5 px-[26px] py-6 text-left text-text">
                <span>
                  <span className="eyebrow block text-cta">
                    {tag} · {mins} min read
                  </span>
                  <span className="mt-2.5 block text-xl font-extrabold tracking-[-0.015em]">{t}</span>
                  <span className="mt-2 block text-[15px] leading-normal text-muted">{d}</span>
                </span>
                <span className="shrink-0 pt-0.5 text-sm font-semibold whitespace-nowrap text-cta">{on ? "Close ×" : "Read guide →"}</span>
              </button>
              {on && (
                <div className="border-t border-[#EEF1F6] px-[26px] pb-[26px]">
                  <ol className="mt-[18px] list-decimal space-y-1.5 pl-5 text-[15px] leading-[1.7] text-[#344054]">
                    {pts.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ol>
                </div>
              )}
            </article>
          );
        })}
      </div>
      <aside className="flex flex-[1_1_300px] flex-col gap-4">
        <div className="rounded-xl bg-ink p-[26px] text-white">
          <div className="eyebrow text-accent-2">Free tool</div>
          <div className="mt-2.5 text-xl font-extrabold">Missed-call revenue calculator</div>
          <p className="mt-2 text-sm leading-relaxed text-mist">Put a dollar figure on your voicemail box in 60 seconds.</p>
          <Link href="/roi-calculator" className="btn-primary mt-[18px] w-full">
            CALCULATE MY LOST REVENUE
          </Link>
        </div>
        <div className="card p-[26px]">
          <div className="eyebrow text-cta">Checklist</div>
          <div className="mt-2.5 text-lg font-extrabold">Is your phone line leaking jobs?</div>
          <div className="mt-3.5 flex flex-col gap-1">
            {CHECKS.map((t, i) => (
              <label key={t} className="flex min-h-8 cursor-pointer items-start gap-2.5 py-1 text-sm leading-snug text-[#344054]">
                <input type="checkbox" checked={ck[i]} onChange={() => setCk((p) => p.map((v, j) => (j === i ? !v : v)))} className="mt-px h-[18px] w-[18px] shrink-0 accent-cta" />
                {t}
              </label>
            ))}
          </div>
          <div
            aria-live="polite"
            className={`mt-3.5 rounded-lg p-3 text-sm font-semibold ${n >= 3 ? "bg-[#FEF3F2] text-[#B42318]" : n ? "bg-[#FFF8EB] text-[#7A3E00]" : "bg-paper text-muted"}`}
          >
            {n === 0 ? "Tick any that apply to your business." : n <= 2 ? `${n} of 5: a few leaks worth fixing.` : `${n} of 5: you are likely losing booked jobs every week.`}
          </div>
        </div>
      </aside>
    </div>
  );
}
