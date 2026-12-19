import Link from "next/link";
import { Faq } from "@/components/Faq";
import { PlanFinder, StaffCompare } from "@/components/PricingTools";

export const metadata = {
  title: "Pricing — AI Answering & Missed-Call Recovery for Contractors",
  description: "Transparent proposed pricing for Jobline: Starter $199/mo, Pro $499/mo, Multi-location from $999/mo, with published call allowances, overages and pilot terms.",
  alternates: { canonical: "/pricing" },
};

type Tier = { name: string; who: string; price: string; from?: boolean; incl: string; over: string; feats: string[]; cta: string; hi?: boolean };
const TIERS: Tier[] = [
  {
    name: "Starter",
    who: "For smaller contractors, 1–3 trucks",
    price: "$199",
    incl: "150 AI-handled calls / month",
    over: "$1.25",
    feats: ["24/7 answering, 1 number, 1 location", "Booking into Google or Outlook Calendar", "SMS confirmations", "Emergency transfer to one number", "Recordings + transcripts (90 days)", "Email support"],
    cta: "START WITH STARTER",
  },
  {
    name: "Pro",
    who: "For growing teams, 4–20 trucks",
    price: "$499",
    incl: "500 AI-handled calls / month",
    over: "$1.00",
    feats: [
      "Everything in Starter",
      "Emergency routing + backup on-call chain",
      "Missed-call text-back + SMS follow-up",
      "One field-service integration*",
      "Bilingual English / Spanish",
      "Weekly recovered-revenue report",
      "Recordings + transcripts (12 months)",
      "Priority phone + email support",
    ],
    cta: "START MY RECOVERY PILOT",
    hi: true,
  },
  {
    name: "Multi-location",
    who: "For larger and multi-branch operations",
    price: "$999",
    from: true,
    incl: "1,500 pooled calls / month",
    over: "$0.80",
    feats: ["Everything in Pro", "Multiple numbers + locations", "Routing by branch, zone or trade", "Integrations scoped per project*", "Custom reporting by location", "Dedicated success manager"],
    cta: "TALK TO SALES",
  },
];

const ROWS: [string, string, string, string][] = [
  ["Monthly price", "$199", "$499", "from $999"],
  ["AI-handled calls included", "150", "500", "1,500 pooled"],
  ["Overage per additional call", "$1.25", "$1.00", "$0.80"],
  ["Locations / phone numbers", "1 / 1", "1 / up to 3", "Multiple"],
  ["24/7 answering, simultaneous calls", "✓", "✓", "✓"],
  ["Appointment booking", "Calendar", "Calendar or FSM*", "Calendar or FSM*"],
  ["Emergency routing", "Transfer to 1 number", "Rules + backup chain", "By branch / zone"],
  ["Missed-call text-back", "—", "✓", "✓"],
  ["SMS follow-up sequences", "Confirmations only", "✓", "✓"],
  ["Bilingual English / Spanish", "—", "✓", "✓"],
  ["Field-service software integration", "—", "1, where supported*", "Scoped per project*"],
  ["Recordings + transcripts", "90 days", "12 months", "Custom"],
  ["Reporting", "Dashboard", "+ weekly revenue report", "+ per-location"],
  ["Support", "Email", "Priority phone + email", "Dedicated manager"],
  ["Human backup for complex calls", "Add-on (planned)", "Add-on (planned)", "Add-on (planned)"],
  ["Setup", "Done-for-you · ~48 hrs", "Done-for-you · ~48 hrs", "Scoped project"],
];

const PILOT: [string, string][] = [
  ["Before launch:", "we agree in writing on the booking target (for example, 10 booked jobs in 30 days), how bookings are counted, eligibility and the pilot fee."],
  ["Setup in about 48 hours, no setup fee:", "done-for-you call flows, your emergency playbook, and CRM integration where supported."],
  ["During the pilot:", "AI answering and booking on your line, weekly performance reports and every call recorded."],
  ["Day 30:", "we review results against the target together. Hit it, and you choose a plan. Miss it, and the pilot fee is waived or credited per the agreed terms."],
  ["No charge for calls the AI couldn't handle,", "and no long-term commitment. Cancel by turning off call forwarding."],
];

const FAQS = [
  ["What counts as an AI-handled call?", "Any call the AI answers and holds a conversation on. Spam, robocalls and wrong numbers under 20 seconds are not counted against your allowance."],
  ["What happens if I go over my allowance?", "Calls are never dropped. Additional calls are billed at your plan's published overage rate, and we will suggest a plan change if another tier would cost less."],
  ["Is there a setup fee?", "No. Standard done-for-you setup is included on Starter and Pro and usually takes about 48 hours. Multi-location rollouts and complex integrations are scoped and quoted before you commit, never after the demo."],
  ["Can I add a human backup?", "A human safety-net add-on is planned: the AI answers first, and a live person handles calls your rules flag as complex. Ask about availability on your demo."],
  ["Is there a contract?", "No long-term commitment during the 30-day pilot. After that, plans are month-to-month unless you choose otherwise."],
  ["Are integrations included?", "Pro includes one field-service integration where it is supported for your platform. All integrations are currently planned; we confirm availability for your system before you sign."],
].map(([q, a]) => ({ q, a }));

export default function Pricing() {
  return (
    <>
      <header className="bg-ink pt-[140px] pb-40 text-center text-white">
        <div className="wrap max-w-[860px]">
          <div className="inline-flex rounded border border-warn/35 bg-warn/15 px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-warn">PROPOSED PRICING · CONFIRMED ON YOUR DEMO</div>
          <h1 className="h1 mx-auto mt-5">Priced against the jobs you&apos;re losing, not the minutes you use.</h1>
          <p className="mx-auto mt-5 max-w-[640px] text-[19px] leading-relaxed text-mist">
            Published allowances, published overages, no long-term contract during your pilot. No countdown timers, no &quot;limited-time&quot; discounts.
          </p>
        </div>
      </header>

      <section className="-mt-[104px] pb-24">
        <div className="wrap grid items-stretch gap-4 md:grid-cols-3">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={`relative flex flex-col rounded-[14px] bg-white ${t.hi ? "border-2 border-cta p-[31px] shadow-[0_30px_60px_-40px_rgba(43,102,224,0.55)]" : "border border-line p-8 shadow-[0_30px_60px_-44px_rgba(17,24,39,0.5)]"}`}
            >
              {t.hi && <span className="absolute -top-[13px] left-[31px] rounded bg-cta px-2 py-1.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-white">MOST CHOSEN</span>}
              <div className="text-xl font-extrabold">{t.name}</div>
              <div className="mt-1 text-sm text-muted">{t.who}</div>
              <div className="mt-6">
                {t.from && <span className="text-[15px] text-muted">from </span>}
                <span className="text-5xl font-extrabold tracking-[-0.04em]">{t.price}</span>
                <span className="text-muted">/month</span>
              </div>
              <div className={`mt-4 rounded-lg px-3.5 py-3 text-sm leading-relaxed ${t.hi ? "bg-[#EEF4FF]" : "bg-paper"}`}>
                <strong>{t.incl.split(" ")[0]}</strong> {t.incl.split(" ").slice(1).join(" ")}
                <br />
                then <strong>{t.over}</strong> per call
              </div>
              <ul className="mt-[22px] mb-7 list-disc pl-[18px] text-sm leading-loose text-[#344054]">
                {t.feats.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link href="/book-a-demo" className={`${t.hi ? "btn-primary" : "btn-light"} mt-auto`}>
                {t.cta}
              </Link>
            </div>
          ))}
        </div>
        <p className="wrap mt-5 text-center text-[13px] leading-relaxed text-muted">
          Proposed pricing; final pricing depends on usage and implementation requirements. An &quot;AI-handled call&quot; is any call the AI answers and holds a conversation on; spam and wrong numbers under 20
          seconds are not counted. *Integrations only where supported for your platform — all are currently planned.
        </p>
      </section>

      <section className="border-y border-line bg-white py-24">
        <div className="wrap">
          <PlanFinder />
        </div>
      </section>

      <section className="py-24">
        <div className="wrap">
          <div className="eyebrow text-cta">Compare plans</div>
          <h2 className="mt-3.5 mb-8 text-[clamp(28px,3vw,38px)] leading-[1.12] font-extrabold tracking-[-0.03em]">Everything, side by side.</h2>
          <div className="overflow-x-auto rounded-xl border border-line bg-white">
            <table className="cmp min-w-[720px]">
              <thead>
                <tr>
                  <th scope="col" className="w-[40%] !text-left">
                    Feature
                  </th>
                  <th scope="col" className="w-[20%]">
                    Starter
                  </th>
                  <th scope="col" className="w-[20%] !bg-[#EEF4FF] text-[#1E4FB8]">
                    Pro
                  </th>
                  <th scope="col" className="w-[20%]">
                    Multi-location
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([f, a, b, c]) => (
                  <tr key={f}>
                    <th scope="row">{f}</th>
                    <td>{a}</td>
                    <td className="bg-[#F6F9FF]">{b}</td>
                    <td>{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3.5 text-[13px] text-muted">*ServiceTitan, Jobber, Housecall Pro, FieldRoutes and PestPac integrations are planned. We confirm availability for your platform before you sign.</p>
        </div>
      </section>

      <section id="pilot" className="scroll-mt-20 bg-ink py-24 text-white">
        <div className="wrap flex flex-wrap gap-12">
          <div className="flex-[1_1_400px]">
            <div className="eyebrow text-accent-2">Pilot terms</div>
            <h2 className="mt-3.5 text-[clamp(28px,3.2vw,40px)] leading-[1.12] font-extrabold tracking-[-0.03em]">The 30-day Recovered Revenue Pilot.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-mist">Try the system on your real calls. See what it recovers. Decide with confidence.</p>
            <div className="mt-7 rounded-[10px] border border-accent-2/35 bg-accent/10 p-5">
              <div className="font-mono text-[11px] font-semibold tracking-[0.1em] text-accent-2">THE GUARANTEE</div>
              <p className="mt-2.5 text-[17px] leading-normal font-semibold">If we don&apos;t hit the agreed booking target during your pilot, your pilot fee is waived or credited.</p>
            </div>
            <Link href="/book-a-demo" className="btn-primary mt-7">
              START MY RECOVERY PILOT
            </Link>
          </div>
          <ol className="flex flex-[1.2_1_460px] flex-col gap-2.5">
            {PILOT.map(([b, t]) => (
              <li key={b} className="rounded-[10px] border border-edge bg-panel px-5 py-[18px]">
                <strong>{b}</strong> <span className="text-[#C3CCDA]">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24">
        <div className="wrap">
          <StaffCompare />
        </div>
      </section>

      <section className="border-t border-line bg-white py-24">
        <div className="wrap flex flex-wrap gap-12">
          <div className="flex-[1_1_300px]">
            <div className="eyebrow text-cta">Pricing FAQ</div>
            <h2 className="mt-3.5 text-[clamp(28px,3vw,38px)] leading-[1.12] font-extrabold tracking-[-0.03em]">No fine print surprises.</h2>
          </div>
          <div className="min-w-0 flex-[2_1_560px]">
            <Faq items={FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
