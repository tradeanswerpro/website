import Link from "next/link";
import { PageHero } from "@/components/ui";
import { tradeHref } from "@/lib/site";

export const metadata = {
  title: "Industries We Serve — AI Call Answering for Home-Service Contractors",
  description: "Missed-call recovery and AI appointment booking built for HVAC, plumbing, electrical, roofing, garage door, pest control, landscaping and restoration businesses.",
  alternates: { canonical: "/industries" },
};

const CARDS: [string, string, string, string, string, string][] = [
  ["hvac", "HVAC", "Your next AC repair customer shouldn't reach voicemail.", "No cool, no heat, tune-ups", "Gas smell, no heat + vulnerable occupant", "System replacements"],
  ["plumbing", "Plumbing", "Every unanswered plumbing call is another job someone else gets.", "Clogs, leaks, water heaters", "Active leaks, sewage backups", "Repipes, water heater swaps"],
  ["electrical", "Electrical", "Never let another electrical service request disappear.", "Tripping breakers, dead outlets", "Burning smell, sparking, power loss", "Panels, EV chargers, generators"],
  ["roofing", "Roofing", "Capture every roofing lead, even when you're on the job.", "Inspections, leaks, estimates", "Active leaks needing a tarp", "Storm claims, full replacements"],
  ["garage-doors", "Garage doors", "Turn emergency garage door calls into booked appointments.", "Broken springs, off-track doors", "Car trapped, door stuck open", "New doors and openers"],
  ["pest-control", "Pest control", "Capture every pest inquiry before customers call someone else.", "Rodents, ants, wasps", "Stinging insects near entries", "Recurring plans, termites"],
  ["landscaping", "Landscaping", "Keep your schedule full while your crews are in the field.", "Mowing quotes, cleanups", "Broken irrigation, storm debris", "Maintenance contracts, hardscape"],
  ["restoration", "Restoration", "When water damage happens, every unanswered call matters.", "Water, fire, mold losses", "Every active loss, any hour", "Mitigation + reconstruction"],
];

const RULES: [string, string][] = [
  ["Emergency criteria", "What counts as urgent, what safety guidance to give, and who gets paged."],
  ["Qualifying questions", "System age, roof type, pest, lot size — whatever your techs need to know."],
  ["Appointment types", "Service calls, estimates and maintenance — each with its own windows and durations."],
  ["Revenue tracking", "Recovered revenue measured against the job values you set for each service."],
];

export default function Industries() {
  return (
    <>
      <PageHero
        center
        eyebrow="Industries"
        title="Built for the way contractors actually work."
        sub="Every trade gets different calls, different emergencies and different high-value jobs. Jobline is configured for yours — not a generic receptionist script with your logo on it."
      />
      <section className="py-24">
        <div className="wrap grid gap-5 lg:grid-cols-2">
          {CARDS.map(([slug, name, head, calls, esc, value]) => (
            <Link key={slug} href={tradeHref(slug)} className="lift flex flex-col gap-4 rounded-xl border border-line bg-white p-8 text-text no-underline hover:text-text">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-cta">{name}</span>
                <span className="text-sm font-semibold text-cta">View {name} →</span>
              </div>
              <div className="text-2xl font-extrabold tracking-[-0.02em]">{head}</div>
              <div className="grid grid-cols-3 gap-3 border-t border-line pt-4 text-[13px] leading-normal text-muted">
                {[
                  ["Typical calls", calls],
                  ["Escalates", esc],
                  ["High-value", value],
                ].map(([l, v]) => (
                  <div key={l}>
                    <div className="mb-1 font-bold text-text">{l}</div>
                    {v}
                  </div>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="pb-[104px]">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-8 rounded-[14px] border border-line bg-white p-10">
            <div className="flex-[1_1_480px]">
              <div className="eyebrow text-cta">Other home services</div>
              <h2 className="mt-3 text-[28px] leading-tight font-extrabold tracking-[-0.02em]">Don&apos;t see your trade?</h2>
              <p className="mt-3 leading-relaxed text-muted">
                Pool service, appliance repair, septic, chimney, window cleaning, handyman — if your business runs on inbound calls and booked appointments, the same system applies. We&apos;ll
                configure the call flow for your services on the demo.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/book-a-demo" className="btn-primary">
                BOOK A DEMO
              </Link>
              <Link href="/roi-calculator" className="btn-light">
                CALCULATE LOST REVENUE
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-ink py-[104px] text-white">
        <div className="wrap">
          <div className="eyebrow text-accent-2">What changes by trade</div>
          <h2 className="mt-3.5 text-[clamp(30px,3.4vw,42px)] leading-[1.1] font-extrabold tracking-[-0.03em]">Same system. Your rules.</h2>
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RULES.map(([t, d], i) => (
              <div key={t} className="rounded-xl border border-edge bg-panel p-6">
                <div className="font-mono text-xs font-semibold text-accent-2">0{i + 1}</div>
                <div className="mt-3 text-[17px] font-bold">{t}</div>
                <p className="mt-2 text-sm leading-relaxed text-mist">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
