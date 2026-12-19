"use client";

import { useState } from "react";
import { ScenarioCard } from "./ui";

const CASES: [string, string, string, string][] = [
  ["HVAC", "6 trucks · residential", "Summer overflow and after-hours calls went to voicemail while two CSRs were swamped.", "24/7 answering with same-day booking, a cancellation list and on-call routing for vulnerable occupants."],
  ["Plumbing", "3 trucks · owner-operator", "The owner answered emergency calls from job sites; routine calls were missed during jobs.", "Emergency triage with on-call paging, after-hours rate disclosure and automatic routine booking."],
  ["Roofing", "4 crews · residential", "Post-storm call spikes overwhelmed a two-person office for days at a time.", "Overflow answering, missed-call text-back, zone-based inspection booking and SMS estimate follow-up."],
  ["Electrical", "4 vans · residential + light commercial", "EV charger and panel inquiries were lost while electricians were on jobs.", "Safety-first triage, EV and panel qualification, and estimate booking with photo requests."],
  ["Pest control", "5 routes · residential", "Spring call spikes, and one-time callers were never offered a recurring plan.", "Instant answering with pest ID, plan offers on every call and re-service handling."],
  ["Restoration", "2 crews · water mitigation", "Overnight losses reached voicemail and went to the next company on the list.", "Instant loss intake, insurance capture and on-call paging with confirmed callbacks."],
];
const TITLES: Record<string, string> = {
  HVAC: "Peak-season overflow, without hiring another CSR",
  Plumbing: "Emergencies triaged while the owner is under a sink",
  Roofing: "Storm surges captured instead of sent to voicemail",
  Electrical: "Panel and EV leads qualified while vans are on site",
  "Pest control": "One-time callers turned into recurring plans",
  Restoration: "3 AM water losses answered first",
};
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
          <ScenarioCard key={trade} tag={`${trade} · ${size}`} title={TITLES[trade] ?? trade} challenge={ch} solution={so} />
        ))}
      </div>
    </>
  );
}
