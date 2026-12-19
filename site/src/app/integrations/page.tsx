import Link from "next/link";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata = {
  title: "Integrations — ServiceTitan, Jobber, Housecall Pro & More",
  description: "How Jobline connects to the field-service and calendar tools contractors use. Honest integration status for ServiceTitan, Jobber, Housecall Pro, FieldRoutes, PestPac and calendars.",
  alternates: { canonical: "/integrations" },
};

const FLOW = ["Incoming call", "AI conversation", "Qualification", "Booking", "CRM update", "Reporting"];
const PLATFORMS: [string, string, string][] = [
  ["ServiceTitan", "Intended: create customers and jobs, book into dispatch board capacity, attach call recordings.", "For HVAC · Plumbing · Electrical"],
  ["Jobber", "Intended: create clients and requests, schedule visits and assessments, sync notes.", "For Landscaping · Cleaning · General"],
  ["Housecall Pro", "Intended: create customers and jobs, book into available windows, add job notes.", "For HVAC · Plumbing · Garage doors"],
  ["FieldRoutes", "Intended: create customers, book initial services and capture recurring-plan interest.", "For Pest control · Lawn care"],
  ["PestPac", "Intended: create accounts and service orders, book inspections and re-services.", "For Pest control"],
  ["Google & Outlook Calendar", "Intended: read availability and write appointments with customer and job details.", "For every trade"],
];
const MAPPING: [string, string][] = [
  ["Caller name + phone", "Customer record (matched if they're existing)"],
  ["Service address", "Location, checked against your service area"],
  ["Problem in their words", "Job summary + job type"],
  ["Urgency + safety answers", "Priority tag; emergency flag if escalated"],
  ["Booked window", "Appointment on the right calendar or tech"],
  ["Trade details (system age, roof type, pest…)", "Job notes for the technician"],
  ["Recording + transcript", "Link attached to the job"],
  ["How they found you", "Lead source, for recovered-revenue reporting"],
];
const FALLBACKS: [string, string][] = [
  ["Shared calendar", "Bookings land on a calendar your dispatcher already watches."],
  ["Structured job email", "Customer, address, issue, urgency and recording link — ready to paste."],
  ["Instant SMS alerts", "Owners and dispatchers get a text for every booking or escalation."],
  ["Webhook / Zapier-style export", "Send call outcomes to any system that accepts incoming data. (Planned.)"],
];

export default function Integrations() {
  return (
    <>
      <PageHero
        eyebrow="Integrations"
        title="Works with the systems you already use."
        sub={'No rip-and-replace. Jobline sits in front of your phone line and hands finished work to the tools your office already runs. We only call an integration "live" once it\'s built and verified.'}
      >
        <div className="mt-12 flex flex-wrap items-center gap-2.5 text-sm font-semibold">
          {FLOW.map((s, i) => (
            <span key={s} className="flex items-center gap-2.5">
              {i > 0 && (
                <span aria-hidden="true" className="text-accent-2">
                  →
                </span>
              )}
              <span className={`rounded-lg px-4 py-3 ${s === "Booking" ? "bg-cta" : "border border-edge bg-ink-2"}`}>{s}</span>
            </span>
          ))}
        </div>
      </PageHero>

      <section className="py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <div className="eyebrow text-cta">Integration status</div>
              <h2 className="mt-3.5 text-[clamp(28px,3vw,38px)] leading-[1.12] font-extrabold tracking-[-0.03em]">Where each connection stands.</h2>
            </div>
            <div className="flex flex-wrap gap-4 text-[13px] text-muted">
              <span>
                <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#067647]" />
                Live
              </span>
              <span>
                <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-cta" />
                Planned
              </span>
              <span>
                <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#CFD7E3]" />
                On request
              </span>
            </div>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PLATFORMS.map(([n, d, f]) => (
              <div key={n} className="card p-[26px]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xl font-extrabold">{n}</span>
                  <span className="rounded bg-[#EEF4FF] px-2 py-1 font-mono text-[11px] font-semibold text-[#1E4FB8]">PLANNED</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{d}</p>
                <div className="mt-3.5 text-[13px] text-[#344054]">{f}</div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            Company and product names are trademarks of their respective owners and are used to describe compatibility goals only; no partnership or certification is implied. Using something else?{" "}
            <Link href="/book-a-demo">Tell us on a demo</Link> — we prioritize the roadmap by customer demand.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="wrap flex flex-wrap gap-10">
          <div className="flex-[1_1_320px]">
            <div className="eyebrow text-cta">The writeback</div>
            <h2 className="mt-3.5 text-[clamp(28px,3vw,38px)] leading-[1.12] font-extrabold tracking-[-0.03em]">Exactly where each call detail lands.</h2>
            <p className="mt-3.5 leading-relaxed text-muted">Every call ends as a structured job record, not a voicemail transcript. Field names vary by platform; this is the intended mapping.</p>
            <div className="card mt-6 p-5">
              <div className="font-bold">What if my software is down?</div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                The design goal is that no booking is lost: the AI still confirms with the caller, the job is queued and retried, and your team gets the full details by text and email right away.
              </p>
            </div>
          </div>
          <div className="min-w-0 flex-[1.6_1_560px] overflow-x-auto rounded-xl border border-line bg-white">
            <table className="cmp min-w-[520px]">
              <thead>
                <tr>
                  <th scope="col" className="w-[38%] !text-left">
                    Captured on the call
                  </th>
                  <th scope="col" className="w-[62%] !text-left">
                    Written to your system
                  </th>
                </tr>
              </thead>
              <tbody>
                {MAPPING.map(([a, b]) => (
                  <tr key={a}>
                    <th scope="row">{a}</th>
                    <td className="!text-left">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-24">
        <div className="wrap flex flex-wrap gap-12">
          <div className="flex-[1_1_380px]">
            <div className="eyebrow text-cta">No integration yet?</div>
            <h2 className="mt-3.5 text-[clamp(28px,3vw,38px)] leading-[1.12] font-extrabold tracking-[-0.03em]">You still get booked jobs on day one.</h2>
            <p className="mt-3.5 leading-relaxed text-muted">Until a direct connection is live for your platform, Jobline delivers every booking in a format your office can act on in seconds.</p>
          </div>
          <div className="grid flex-[1.3_1_480px] gap-3 sm:grid-cols-2">
            {FALLBACKS.map(([t, d]) => (
              <div key={t} className="rounded-xl border border-line p-[22px]">
                <div className="font-bold">{t}</div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Check compatibility with your setup."
        sub="Tell us your platform and we'll show exactly how bookings will reach your team."
        secondary={{ href: "/how-it-works", label: "SEE HOW IT WORKS" }}
      />
    </>
  );
}
