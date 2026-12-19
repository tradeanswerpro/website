import { CtaBand, PageHero } from "@/components/ui";

export const metadata = {
  title: "Integrations — Built-In CRM, Calendar & Your Field-Service Software",
  description: "Every call, text and booking lands in Jobline's built-in CRM, calendar and mobile app. Connect ServiceTitan, Jobber, Housecall Pro and other tools through Zapier or webhooks.",
  alternates: { canonical: "/integrations" },
};

const FLOW = ["Incoming call", "AI conversation", "Qualification", "Booking", "Contact + notes", "Reporting"];
const BUILT_IN: [string, string][] = [
  ["Contacts & CRM", "Every caller becomes a contact, with the recording, transcript, notes and booking attached. Existing customers are matched by phone number."],
  ["Calendars & booking", "The AI books into the calendars and windows you set. Sync with Google or Outlook Calendar so your team sees jobs where they already look."],
  ["Two-way texting", "Missed-call text-back, booking confirmations and reminders go out from your business number, and replies land in one inbox."],
  ["Pipeline", "Track estimates and quotes from first call to won job, so follow-up doesn't depend on someone remembering."],
  ["Mobile app", "See calls, reply to texts and check today's bookings from the truck."],
  ["Reporting", "Calls answered, missed calls recovered, appointments booked and where every lead came from."],
];
const PLATFORMS = ["ServiceTitan", "Jobber", "Housecall Pro", "FieldRoutes", "PestPac", "QuickBooks"];
const MAPPING: [string, string][] = [
  ["Caller name + phone", "Contact record (matched if they're an existing customer)"],
  ["Service address", "Contact address, checked against your service area"],
  ["Problem in their words", "Call summary in the contact's notes"],
  ["Urgency + safety answers", "Tags such as emergency or same-day, plus an instant text alert"],
  ["Booked window", "Appointment on the right calendar"],
  ["Trade details (system age, roof type, pest…)", "Custom fields your techs can read before the visit"],
  ["Recording + transcript", "Saved with the conversation"],
  ["How they found you", "Lead source, for recovered-revenue reporting"],
];

export default function Integrations() {
  return (
    <>
      <PageHero
        eyebrow="Integrations"
        title="One place for every call, text and booking."
        sub="Jobline comes with its own CRM, calendar, texting inbox and mobile app, so booked jobs are usable on day one. Already run field-service software? We connect it through Zapier or webhooks where your platform allows."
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
          <div className="max-w-[740px]">
            <div className="eyebrow text-cta">Built in</div>
            <h2 className="mt-3.5 text-[clamp(28px,3vw,38px)] leading-[1.12] font-extrabold tracking-[-0.03em]">Everything a booked job needs, without another subscription.</h2>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {BUILT_IN.map(([n, d]) => (
              <div key={n} className="card p-[26px]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xl font-extrabold">{n}</span>
                  <span className="rounded bg-[#ECFDF3] px-2 py-1 font-mono text-[11px] font-semibold text-[#067647]">INCLUDED</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-24">
        <div className="wrap flex flex-wrap gap-12">
          <div className="flex-[1_1_380px]">
            <div className="eyebrow text-cta">Your field-service software</div>
            <h2 className="mt-3.5 text-[clamp(28px,3vw,38px)] leading-[1.12] font-extrabold tracking-[-0.03em]">Keep the software you dispatch from.</h2>
            <p className="mt-3.5 leading-relaxed text-muted">
              Jobline connects to other tools through Zapier or webhooks. What syncs, such as new customers, jobs or notes, depends on what your platform allows. We map it with you on the demo and confirm it before you sign.
            </p>
          </div>
          <div className="flex-[1.3_1_480px]">
            <div className="flex flex-wrap gap-2">
              {PLATFORMS.map((n) => (
                <span key={n} className="rounded-lg border border-line bg-paper px-3.5 py-2.5 text-sm font-semibold">
                  {n}
                </span>
              ))}
              <span className="rounded-lg border border-dashed border-[#CFD7E3] px-3.5 py-2.5 text-sm text-muted">and others with Zapier or an API</span>
            </div>
            <p className="mt-5 text-[13px] leading-relaxed text-muted">
              Company and product names are trademarks of their respective owners and are used only to describe compatibility. No partnership or certification is implied.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="wrap flex flex-wrap gap-10">
          <div className="flex-[1_1_320px]">
            <div className="eyebrow text-cta">After every call</div>
            <h2 className="mt-3.5 text-[clamp(28px,3vw,38px)] leading-[1.12] font-extrabold tracking-[-0.03em]">Exactly where each call detail lands.</h2>
            <p className="mt-3.5 leading-relaxed text-muted">Every call ends as a contact your office can act on, not a voicemail to decode.</p>
          </div>
          <div className="min-w-0 flex-[1.6_1_560px] overflow-x-auto rounded-xl border border-line bg-white">
            <table className="cmp min-w-[520px]">
              <thead>
                <tr>
                  <th scope="col" className="w-[38%] !text-left">
                    Captured on the call
                  </th>
                  <th scope="col" className="w-[62%] !text-left">
                    Saved in Jobline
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

      <CtaBand
        title="See how bookings will reach your team."
        sub="Tell us what you run today, and we'll show you the setup on your demo."
        secondary={{ href: "/how-it-works", label: "SEE HOW IT WORKS" }}
      />
    </>
  );
}
