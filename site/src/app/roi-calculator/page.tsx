import Link from "next/link";
import { PageHero } from "@/components/ui";
import { RoiCalculator } from "@/components/RoiCalculator";

export const metadata = {
  title: "Missed-Call Revenue Calculator for Contractors",
  description: "Calculate how much revenue missed calls cost your HVAC, plumbing, electrical or roofing business — with transparent, editable assumptions.",
  alternates: { canonical: "/roi-calculator" },
};

const TIPS: [string, string][] = [
  ["Finding your missed calls", "Check your phone carrier or VoIP call log for unanswered, voicemail and abandoned calls over the last four weeks, then divide by four. Don't forget calls that rang through to a cell phone after hours."],
  ["Choosing a job value", "Use your average invoice for the kind of jobs that come in by phone. Leave out large installs if they're rare — a conservative number makes a more useful estimate."],
  ["Conversion and recovery", "Not every missed caller would have booked. Set the share you think would have, then the share of that you believe an always-on answering system could realistically win back."],
];

export default function RoiPage() {
  return (
    <>
      <PageHero eyebrow="ROI calculator" title="How much revenue are missed calls costing your business?" sub="Four numbers. Instant results. Every assumption visible and editable — no email required." />
      <section className="py-16">
        <div className="wrap">
          <RoiCalculator />
        </div>
      </section>
      <section className="pb-[104px]">
        <div className="wrap grid gap-4 md:grid-cols-3">
          {TIPS.map(([t, d]) => (
            <div key={t} className="card p-7">
              <div className="eyebrow text-cta">{t}</div>
              <p className="mt-3.5 text-[15px] leading-relaxed text-[#344054]">{d}</p>
            </div>
          ))}
        </div>
        <div className="wrap mt-4">
          <div className="flex flex-wrap items-center justify-between gap-8 rounded-[14px] bg-ink p-[clamp(28px,4vw,48px)] text-white">
            <div className="flex-[1_1_520px]">
              <h2 className="text-[clamp(26px,3vw,36px)] leading-[1.15] font-extrabold tracking-[-0.025em]">Want to see the real number, not an estimate?</h2>
              <p className="mt-3 leading-relaxed text-mist">The 30-day Recovered Revenue Pilot measures it on your actual calls, with recordings to back every booking.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/book-a-demo" className="btn-primary">
                SHOW ME HOW TO RECOVER THIS
              </Link>
              <Link href="/pricing" className="btn-ghost">
                SEE PRICING
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
