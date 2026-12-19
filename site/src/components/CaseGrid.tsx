"use client";

import { useState } from "react";
import { PlaceholderMetrics } from "./ui";

const CASES: [string, string, string, string][] = [
  ["HVAC", "6 trucks · residential", "Summer overflow and after-hours calls went to voicemail while two CSRs were swamped.", "24/7 answering with same-day booking, a cancellation list and on-call routing for vulnerable occupants."],
  ["Plumbing", "3 trucks · owner-operator", "The owner answered emergency calls from job sites; routine calls were missed during jobs.", "Emergency triage with on-call paging, after-hours rate disclosure and automatic routine booking."],
  ["Roofing", "4 crews · residential", "Post-storm call spikes overwhelmed a two-person office for days at a time.", "Simultaneous answering, zone-based inspection booking and SMS estimate follow-up."],
  ["Electrical", "4 vans · residential + light commercial", "EV charger and panel inquiries were lost while electricians were on jobs.", "Safety-first triage, EV and panel qualification, and estimate booking with photo requests."],
  ["Pest control", "5 routes · residential", "Spring call spikes, and one-time callers were never offered a recurring plan.", "Instant answering with pest ID, plan offers on every call and re-service handling."],
  ["Restoration", "2 crews · water mitigation", "Overnight losses reached voicemail and went to the next company on the list.", "Instant loss intake, insurance capture and on-call paging with confirmed callbacks."],
];
const FILTERS = ["All", "HVAC", "Plumbing", "Roofing", "Electrical", "Pest control", "Restoration"];

export function CaseGrid() {
  const [f, setF] = useState("All");
  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by trade">
        {FILTERS.map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={l === f}
            onClick={() => setF(l)}
            className={`min-h-10 rounded-md border px-4 text-sm font-semibold ${l === f ? "border-text bg-text text-white" : "border-line bg-white text-[#344054]"}`}
          >
            {l}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {CASES.filter((c) => f === "All" || c[0] === f).map(([trade, size, ch, so]) => (
          <article key={trade} className="card flex flex-col gap-4 rounded-[14px] p-7">
            <div className="flex flex-wrap justify-between gap-3">
              <span className="eyebrow text-cta">
                {trade} · {size}
              </span>
              <span className="rounded bg-[#FFF6E5] px-2 py-1 font-mono text-[11px] font-semibold text-[#B54708]">SAMPLE</span>
            </div>
            <div className="text-[22px] font-extrabold tracking-[-0.02em]">[{trade} customer company name]</div>
            <div className="grid gap-4 text-[15px] leading-relaxed text-muted sm:grid-cols-2">
              <div>
                <div className="mb-1 font-bold text-text">Challenge</div>
                {ch}
              </div>
              <div>
                <div className="mb-1 font-bold text-text">Solution</div>
                {so}
              </div>
            </div>
            <PlaceholderMetrics />
            <blockquote className="rounded-[10px] border border-dashed border-[#CFD7E3] p-4 text-sm text-muted">[Approved customer testimonial — quote, name, title, company.]</blockquote>
          </article>
        ))}
      </div>
    </>
  );
}
