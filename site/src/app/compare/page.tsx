import Link from "next/link";
import { PageHero } from "@/components/ui";

export const metadata = {
  title: "Jobline vs. Answering Services & AI Receptionists",
  description: "How a missed-revenue recovery system compares with human answering services, low-cost AI receptionists, enterprise AI platforms and AI built into field-service software.",
  alternates: { canonical: "/compare" },
};

const COLS = ["Human answering service", "Low-cost AI receptionist", "Enterprise AI platform", "AI built into your FSM"];
const ROWS: string[][] = [
  ["Built for", "1–20 truck contractors", "Any business", "Any small business", "Multi-location and PE-backed operators", "Customers of that platform"],
  ["Published pricing", "Yes — tiers, allowances, overages", "Often quote-based", "Usually published", "Usually quote-only", "Varies by plan"],
  ["Pricing model", "Flat monthly + per-call overage", "Per minute or per call", "Per minute or per customer", "Custom contract", "Add-on or per call"],
  ["Try it before you buy", "Scenario demos + live walkthrough", "Free trial common", "Sometimes", "Sales-led demo", "Sometimes"],
  ["Trade emergency triage", "Per-trade playbook you approve", "Scripted by agents", "Generic", "Yes", "Varies"],
  ["Books into your schedule", "Calendar; FSM integrations planned", "Usually takes messages", "Varies; often calendar", "Yes", "Yes, natively"],
  ["Works with your current software", "Major platforms planned", "Not applicable", "Varies", "Major platforms", "Only its own"],
  ["Outcome guarantee", "Booked-job pilot target", "Rare", "Rare", "Rare", "Rare"],
  ["Human fallback", "Your team, by your rules", "A person on every call", "Varies", "Yes", "Yes"],
  ["Recovered-revenue reporting", "Weekly, auditable", "Call logs", "Call logs", "Yes", "Varies"],
];
const CHOOSE: [string, string][] = [
  ["Choose a human service if…", "you want a person's voice on every call, mostly need messages taken, and your office calls back first thing the next morning."],
  ["Choose a low-cost AI tool if…", "you mainly need calls answered and messages captured, and you're happy to configure scripts yourself without trade-specific triage."],
  ["Choose an enterprise platform if…", "you run many locations, want a full AI front office, and can support a longer sales process and custom contract."],
  ["Choose your FSM's built-in AI if…", "you're committed to one platform for the long run and value the tightest link to its data over everything else."],
];

export default function Compare() {
  return (
    <>
      <PageHero
        eyebrow="Compare alternatives"
        title="Answering the phone isn't the goal. Booking the job is."
        sub="The market has split into layers: human answering services, low-cost AI receptionists, enterprise AI platforms, and AI built into field-service software. Here's how they compare for a 1–20 truck contractor — by category, not by cherry-picked claims about any one company."
      />
      <section className="py-[88px]">
        <div className="wrap">
          <div className="overflow-x-auto rounded-xl border border-line bg-white">
            <table className="cmp min-w-[980px]">
              <thead>
                <tr>
                  <th scope="col" className="w-[20%] !text-left">
                    What matters
                  </th>
                  <th scope="col" className="w-[18%] !bg-[#EEF4FF] text-[#1E4FB8]">
                    Jobline
                  </th>
                  {COLS.map((c) => (
                    <th key={c} scope="col" className="w-[15.5%]">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([f, j, ...rest]) => (
                  <tr key={f}>
                    <th scope="row">{f}</th>
                    <td className="bg-[#F6F9FF] font-semibold">{j}</td>
                    {rest.map((x, i) => (
                      <td key={i}>{x}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3.5 text-[13px] leading-relaxed text-muted">
            General categories based on public competitor websites reviewed in December 2026; individual providers vary. When publishing a page about a specific company, use only claims verified from
            that company&apos;s current public materials, cite the source and date, and review with counsel.
          </p>
        </div>
      </section>
      <section className="pb-24">
        <div className="wrap flex flex-wrap gap-4">
          {CHOOSE.map(([t, d]) => (
            <div key={t} className="card flex-[1_1_320px] p-7">
              <div className="eyebrow text-cta">{t}</div>
              <p className="mt-3.5 text-[15px] leading-relaxed text-[#344054]">{d}</p>
            </div>
          ))}
          <div className="min-w-0 flex-[2_1_640px] rounded-xl bg-ink p-7 text-white">
            <div className="eyebrow text-accent-2">Choose Jobline if…</div>
            <p className="mt-3.5 text-[15px] leading-relaxed text-[#D0D7E2]">
              you run 1–20 trucks, want missed calls turned into booked jobs with your emergency rules built in, need a published price, and want a pilot that proves the revenue before you commit.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/book-a-demo" className="btn-primary">
                START MY RECOVERY PILOT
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
