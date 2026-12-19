import Link from "next/link";
import { PageHero } from "@/components/ui";
import { CallFlow } from "@/components/CallFlow";

export const metadata = {
  title: "How It Works — From Missed Call to Booked Job",
  description: "See how Jobline answers, qualifies, books and escalates calls for home-service contractors — including emergency routing, human fallback and a 48-hour standard setup.",
  alternates: { canonical: "/how-it-works" },
};

const STEPS: [string, string][] = [
  ["01 — ANSWER", "AI answers incoming calls 24/7, on the first ring."],
  ["02 — QUALIFY", "Understands needs, location, urgency and service requirements."],
  ["03 — BOOK", "Schedules qualified appointments within your availability."],
  ["04 — RECOVER", "Records, updates your systems and reports recovered revenue."],
];

const FALLBACK: [string, string][] = [
  ["On request.", "Any caller who asks for a person gets transferred — no loops, no arguing."],
  ["By rule.", "Emergencies, VIP customers, commercial accounts or specific job types go straight to your team."],
  ["When unsure.", "If the AI isn't confident, it transfers or takes a detailed message — it never guesses on price or availability."],
  ["No answer.", "If nobody picks up, the AI takes a detailed message, your team gets an instant text alert and the caller is told when to expect a callback."],
];

const SETUPS: [string, string, string, boolean][] = [
  ["Overflow only", "Your office answers first. Unanswered or busy calls forward to Jobline after a set number of rings.", "BEST FOR: STAFFED OFFICES", false],
  ["Overflow + after hours", "Overflow during the day, every call after hours, on weekends and holidays. Where most shops should start.", "RECOMMENDED", true],
  ["AI first", "Jobline answers every call, books routine work and transfers anything that needs a person to your team.", "BEST FOR: OWNER-OPERATORS", false],
];

const TIMELINE: [string, string, string][] = [
  ["HOUR 0", "Kickoff call", "45 minutes on services, service area, pricing rules, booking windows and emergencies."],
  ["HOURS 1–24", "We build it", "Call flows, your emergency playbook, transfer rules and calendars. Connecting other software can add time."],
  ["HOURS 24–48", "You test it", "Call it yourself, listen to sample recordings and request changes before launch."],
  ["LAUNCH", "Turn on forwarding", "A two-minute change with your phone carrier. Your number stays the same."],
  ["WEEKLY", "Report + tune", "Calls, bookings and recovered revenue, plus script tweaks from real calls."],
];

export default function HowItWorks() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="From missed call to booked job. Automatically."
        sub="Jobline sits in front of your phone line. It answers every call you can't, follows the rules you set, and hands your team finished work — booked jobs, routed emergencies and a clear record of every conversation."
      >
        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-edge bg-edge sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([k, d]) => (
            <div key={k} className="bg-panel p-6">
              <div className="font-mono text-[13px] font-semibold text-accent-2">{k}</div>
              <p className="mt-2.5 text-[15px] leading-normal text-[#C3CCDA]">{d}</p>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="py-[104px]">
        <div className="wrap">
          <CallFlow />
        </div>
      </section>

      <section className="border-y border-line bg-white py-[104px]">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <div>
            <div className="eyebrow text-cta">Human fallback</div>
            <h2 className="mt-3.5 text-[clamp(30px,3.4vw,44px)] leading-[1.1] font-extrabold tracking-[-0.03em]">The AI handles the routine. Your people handle the rest.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-muted">You decide exactly when a call goes to a person. Nothing is left to the AI&apos;s judgment that you haven&apos;t approved.</p>
            <ul className="mt-7 flex flex-col gap-3.5 leading-normal">
              {FALLBACK.map(([b, t]) => (
                <li key={b} className="flex gap-3">
                  <span className="font-extrabold text-cta">→</span>
                  <span>
                    <strong>{b}</strong> {t}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-ink p-6 text-white shadow-[0_30px_60px_-36px_rgba(17,24,39,0.6)]">
            <div className="flex justify-between font-mono text-[11px] font-semibold tracking-[0.08em] text-[#9AA6B8]">
              <span>WARM TRANSFER · TO ON-CALL</span>
              <span>DEMO</span>
            </div>
            <div className="mt-[18px] rounded-[10px] border border-warn/35 bg-warn/10 p-4">
              <div className="font-mono text-xs font-bold text-warn">SMS → MARCUS (ON-CALL)</div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#E6EBF3]">
                Incoming transfer in 10s. Sarah T., 1208 Elm St. Burst pipe under kitchen sink. Main shut off ✓. After-hours rate accepted. No electrical risk reported.
              </p>
            </div>
            <div className="mt-4 flex flex-col gap-2 text-sm">
              <div className="flex justify-between rounded-lg bg-white/5 px-3 py-2.5">
                <span>1 · Marcus (on-call)</span>
                <span className="font-semibold text-ok">Answered · 18s</span>
              </div>
              <div className="flex justify-between rounded-lg bg-white/[0.02] px-3 py-2.5 text-[#8693A8]">
                <span>2 · Backup tech</span>
                <span>Not needed</span>
              </div>
              <div className="flex justify-between rounded-lg bg-white/[0.02] px-3 py-2.5 text-[#8693A8]">
                <span>3 · Owner</span>
                <span>Not needed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-[104px]">
        <div className="wrap">
          <div className="max-w-[720px]">
            <div className="eyebrow text-cta">Your phone setup</div>
            <h2 className="mt-3.5 text-[clamp(30px,3.4vw,44px)] leading-[1.1] font-extrabold tracking-[-0.03em]">Keep your number. Choose how much the AI covers.</h2>
          </div>
          <div className="mt-11 grid gap-4 md:grid-cols-3">
            {SETUPS.map(([t, d, tag, hi]) => (
              <div key={t} className={`rounded-xl bg-white p-7 ${hi ? "border-2 border-cta" : "border border-line"}`}>
                <div className="text-[19px] font-extrabold">{t}</div>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{d}</p>
                <div className="mt-4 font-mono text-[11px] font-semibold text-cta">{tag}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-[104px] text-white">
        <div className="wrap">
          <div className="max-w-[720px]">
            <div className="eyebrow text-accent-2">Setup</div>
            <h2 className="mt-3.5 text-[clamp(30px,3.4vw,44px)] leading-[1.1] font-extrabold tracking-[-0.03em]">Live in about 48 hours. Around two hours of your time.</h2>
          </div>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TIMELINE.map(([k, t, d]) => (
              <li key={k} className="rounded-xl border border-edge bg-panel p-6">
                <div className="font-mono text-xs font-semibold text-accent-2">{k}</div>
                <div className="mt-2.5 text-[17px] font-bold">{t}</div>
                <p className="mt-2 text-sm leading-relaxed text-mist">{d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/book-a-demo" className="btn-primary">
              BOOK MY FREE DEMO
            </Link>
            <Link href="/live-demo" className="btn-ghost">
              WATCH IT HANDLE A CALL
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
