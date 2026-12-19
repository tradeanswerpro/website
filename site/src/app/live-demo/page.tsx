import Link from "next/link";
import { DemoSim } from "@/components/DemoSim";

export const metadata = {
  title: "Live AI Demo — Watch the AI Receptionist Handle Contractor Calls",
  description: "Try a simulated demo of Jobline's AI receptionist across HVAC, plumbing, electrical, roofing, garage door, pest, landscaping and restoration calls.",
  alternates: { canonical: "/live-demo" },
};

const ALL = ["hvac", "plumbing", "electrical", "roofing", "garage", "pest", "landscaping", "restoration"] as const;

const LISTEN: [string, string][] = [
  ["01 · ANSWER", "Picks up on the first ring with your company name."],
  ["02 · UNDERSTAND", "Figures out what's wrong in the caller's own words."],
  ["03 · COLLECT DETAILS", "Address, contact and the job details your tech needs."],
  ["04 · QUALIFY", "Service area, job fit and urgency, by your rules."],
  ["05 · CHECK AVAILABILITY", "Offers only windows you've opened for that job type."],
  ["06 · BOOK", "Confirms the appointment and texts the customer."],
  ["07 · ESCALATE", "Hands urgent or unusual calls to your people, fast."],
];

export default function LiveDemo() {
  return (
    <>
      <section className="bg-ink pt-[140px] pb-[104px] text-white">
        <div className="wrap">
          <div className="mb-12 max-w-[760px]">
            <div className="eyebrow text-accent-2">Live AI demo</div>
            <h1 className="h1 mt-4">Don&apos;t take our word for it. Follow a call from ring to booking.</h1>
            <p className="mt-5 text-[19px] leading-relaxed text-mist">Eight common contractor calls. Watch each one get answered, qualified, booked — or handed to a human when it should be.</p>
          </div>
          <DemoSim only={ALL} />
        </div>
      </section>
      <section className="py-[104px]">
        <div className="wrap">
          <div className="max-w-[720px]">
            <div className="eyebrow text-cta">What to listen for</div>
            <h2 className="mt-3.5 text-[clamp(30px,3.4vw,44px)] leading-[1.1] font-extrabold tracking-[-0.03em]">Seven things a good receptionist does on every call.</h2>
          </div>
          <ol className="mt-11 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {LISTEN.map(([k, d]) => (
              <li key={k} className="card p-[22px]">
                <div className={`font-mono text-xs font-semibold ${k.startsWith("07") ? "text-[#B54708]" : "text-cta"}`}>{k}</div>
                <p className="mt-2 text-[15px] leading-normal text-[#344054]">{d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-xl border border-[#F8D9A0] bg-[#FFF8EB] px-8 py-7">
            <div className="flex-[1_1_520px]">
              <div className="text-lg font-extrabold text-[#7A3E00]">About this demo</div>
              <p className="mt-2 text-[15px] leading-relaxed text-[#7A3E00]">
                These are scripted walk-throughs of real call flows, not recordings of live AI calls. On your demo, we&apos;ll run the scenarios that matter to your shop and answer every question about how your calls would be handled.
              </p>
            </div>
            <Link href="/book-a-demo" className="btn-primary">
              BOOK A LIVE WALKTHROUGH
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
