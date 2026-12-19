import Link from "next/link";
import { Check, Phone } from "lucide-react";
import { HeroConsole } from "@/components/HeroConsole";
import { RoiCalculator } from "@/components/RoiCalculator";
import { DemoSim } from "@/components/DemoSim";
import { Dashboard } from "@/components/Dashboard";
import { Faq } from "@/components/Faq";
import { CtaBand, PlaceholderMetrics, SampleNotice, SectionHead } from "@/components/ui";
import { tradeHref } from "@/lib/site";

export const metadata = {
  title: { absolute: "Jobline — Missed-Call Recovery & AI Booking for Home-Service Contractors" },
  description:
    "Jobline answers, qualifies and books your incoming calls 24/7 — recovering the jobs HVAC, plumbing, electrical and roofing contractors are already paying to generate.",
  alternates: { canonical: "/" },
};

const INTEGRATIONS = ["ServiceTitan", "Jobber", "Housecall Pro", "FieldRoutes", "PestPac", "Google Calendar"];

const BEFORE = [
  "Calls go unanswered while technicians are working.",
  "After-hours customers reach voicemail.",
  "Leads call competitors instead.",
  "Office staff can't handle every inquiry.",
  "Follow-up gets forgotten.",
  "Revenue opportunities disappear.",
];
const AFTER = [
  "Every call receives an immediate response.",
  "Customers get help around the clock.",
  "Qualified leads are booked.",
  "Urgent calls reach the right person.",
  "Every opportunity is tracked.",
  "Your team has fewer repetitive tasks.",
];

const TRADE_CARDS: [string, string, string, string][] = [
  ["hvac", "HVAC", "Peak-season overflow on the hottest and coldest days of the year.", "It's 94° and the AC is blowing warm. Can someone come today?"],
  ["plumbing", "Plumbing", "Emergencies sorted from routine work, with the on-call plumber paged.", "Water is coming through the ceiling. I need someone now."],
  ["electrical", "Electrical", "Safety-first triage, then panel upgrades and EV chargers booked as estimates.", "My breaker keeps tripping when the dryer runs."],
  ["roofing", "Roofing", "Storm surges and high-value estimate requests captured while crews are up top.", "Hail last night. I think we need an inspection for insurance."],
  ["garage-doors", "Garage doors", "Stuck doors and snapped springs — customers book whoever answers first.", "The spring snapped and my car is trapped inside."],
  ["pest-control", "Pest control", "One-time calls converted into recurring service plans.", "We found mouse droppings in the pantry this morning."],
  ["landscaping", "Landscaping", "Spring rush quotes and maintenance contracts while crews are mowing.", "Can I get a quote for weekly mowing and spring cleanup?"],
  ["restoration", "Restoration", "Water and fire losses at 3 AM — the first company to answer gets the claim.", "Our basement flooded overnight. Do you work with insurance?"],
];

const FEATURES: [string, string][] = [
  ["24/7 AI call answering", "Nights, weekends and lunch breaks stop costing you jobs. Every caller gets a real conversation on the first ring."],
  ["Missed-call recovery", "Hang-ups and abandoned calls get an instant text-back and a follow-up call, so the lead returns to you."],
  ["Automated appointment booking", "Books into the windows you set, with the job type, address and notes your tech needs."],
  ["Emergency call routing", "Your protocols decide what counts as urgent. Those calls go straight to your on-call person."],
  ["Lead qualification", "Screens service area, job type and urgency, so trucks roll to work worth doing."],
  ["SMS follow-up", "Confirmations, reminders and estimate nudges go out automatically, cutting no-shows and lost quotes."],
  ["CRM integration", "Customer, job and call details land in your system of record, with no double entry. (Planned per platform.)"],
  ["Recordings and transcripts", "Hear exactly what was said on every call. Coach your team and settle disputes in seconds."],
  ["Performance analytics", "See calls, bookings and recovered revenue by week, source and trade — proof, not promises."],
  ["Bilingual support", "English and Spanish callers are served in their language, opening up customers competitors turn away."],
];

const OFFER: [string, string][] = [
  ["Done-for-you setup", "Live in about 48 hours."],
  ["Custom call flows", "Your services, areas and emergency rules."],
  ["AI answering + booking", "Live on your line, 24/7."],
  ["CRM integration", "Where supported."],
  ["Weekly reporting", "Calls, bookings, revenue."],
  ["Call recordings", "Every conversation saved."],
  ["Agreed success metric", "Set together up front."],
  ["No long-term commitment", "During the pilot."],
];

const CASES: [string, string, string][] = [
  ["HVAC · 6 trucks", "Summer overflow and after-hours calls going to voicemail.", "24/7 answering with same-day booking and on-call routing."],
  ["Plumbing · 3 trucks", "Owner answering emergency calls from job sites.", "Emergency triage with on-call paging and routine jobs booked automatically."],
  ["Roofing · 4 crews", "Post-storm call spikes overwhelming the office.", "Unlimited simultaneous answering with inspection booking and SMS follow-up."],
];

export default function Home() {
  return (
    <>
      <header className="relative overflow-hidden bg-ink pt-[132px] pb-[88px] text-white">
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(900px 480px at 78% 20%, rgba(57,120,246,.20), transparent 70%)" }} />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "linear-gradient(180deg,#000,transparent 85%)",
          }}
        />
        <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-md border border-white/15 bg-white/5 py-1.5 pr-3 pl-2">
              <span className="rounded bg-accent px-1.5 py-1 font-mono text-[11px] font-semibold tracking-[0.08em]">NEW</span>
              <span className="text-[13px] text-[#C3CCDA]">The 30-day Recovered Revenue Pilot</span>
            </div>
            <h1 className="max-w-[620px] text-[clamp(40px,4.4vw,58px)] leading-[1.05] font-extrabold tracking-[-0.035em] text-balance">
              Every missed call is a job your competitor just booked.
            </h1>
            <p className="mt-6 max-w-[560px] text-[clamp(17px,1.5vw,19px)] leading-relaxed text-mist">
              Turn missed calls, after-hours inquiries, and unanswered leads into booked jobs. Our AI answers, qualifies, and schedules customers 24/7 — while your team stays focused on the work.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#demo" className="btn-primary">
                <Phone size={16} aria-hidden="true" />
                HEAR IT ANSWER YOUR CALL
              </a>
              <a href="#roi" className="btn-ghost">
                CALCULATE YOUR LOST REVENUE
              </a>
            </div>
            <p className="mt-[22px] flex items-start gap-2 text-[13px] text-[#8693A8]">
              <Check size={14} strokeWidth={2.5} className="mt-0.5 shrink-0 text-accent-2" aria-hidden="true" />
              Built for home-service businesses. Works alongside your existing operation. Answers in English and Spanish.
            </p>
          </div>
          <HeroConsole />
        </div>
      </header>

      <section className="border-b border-line bg-white py-8">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <div>
            <div className="eyebrow text-text">Built for the people who keep homes running.</div>
            <div className="mt-1.5 text-xs text-muted">Designed to connect with the tools contractors already run on · English &amp; Spanish · integration status: planned</div>
          </div>
          <div className="flex flex-wrap items-center gap-x-9 gap-y-3 text-[17px] font-bold tracking-[-0.01em] text-muted">
            {INTEGRATIONS.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28">
        <div className="wrap">
          <SectionHead
            eyebrow="The leak in your marketing budget"
            title="You're already paying for the leads. Why let them disappear?"
            sub="Ads, your website, Google reviews, the truck wrap — they all make the phone ring. When nobody picks up, that spend goes to whoever answers next."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            <div className="card p-8">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-[#B42318]">Before · how calls leak</span>
                <span className="font-mono text-[11px] font-semibold text-muted">VOICEMAIL (3)</span>
              </div>
              <div className="mt-5 flex flex-col gap-2 text-sm">
                {[
                  ["MISSED", "(512) ••• 0193 · 2:14 PM · tech on a roof", "bg-[#FEF3F2] text-[#B42318]"],
                  ["MISSED", "(512) ••• 7741 · 8:52 PM · after hours", "bg-[#FEF3F2] text-[#B42318]"],
                  ["HUNG UP", "(737) ••• 2208 · 0:41 on hold", "bg-[#F2F4F7] text-muted"],
                ].map(([k, t, c]) => (
                  <div key={t} className={`flex items-center gap-3 rounded-lg px-3.5 py-3 ${c.split(" ")[0]}`}>
                    <span className={`w-14 font-mono text-[11px] font-bold ${c.split(" ")[1]}`}>{k}</span>
                    <span className="text-text">{t}</span>
                  </div>
                ))}
              </div>
              <ul className="mt-6 grid gap-x-6 gap-y-3 text-[15px] leading-snug text-[#344054] sm:grid-cols-2">
                {BEFORE.map((t) => (
                  <li key={t}>× {t}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-edge bg-ink p-8 text-white">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-accent-2">After · every call works for you</span>
                <span className="font-mono text-[11px] font-semibold text-ok">ANSWERED (3)</span>
              </div>
              <div className="mt-5 flex flex-col gap-2 text-sm">
                {[
                  ["BOOKED", "Water heater repair · Thu 9–11 AM", "border-ok/20 bg-ok/[0.08] text-ok"],
                  ["ROUTED", "No heat, infant at home → on-call tech", "border-warn/25 bg-warn/10 text-warn"],
                  ["SMS", "Estimate follow-up sent · reply received", "border-accent-2/25 bg-accent-2/10 text-accent-2"],
                ].map(([k, t, c]) => (
                  <div key={t} className={`flex items-center gap-3 rounded-lg border px-3.5 py-3 ${c}`}>
                    <span className="w-14 font-mono text-[11px] font-bold">{k}</span>
                    <span className="text-white">{t}</span>
                  </div>
                ))}
              </div>
              <ul className="mt-6 grid gap-x-6 gap-y-3 text-[15px] leading-snug text-[#D0D7E2] sm:grid-cols-2">
                {AFTER.map((t) => (
                  <li key={t}>✓ {t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="roi" className="scroll-mt-20 border-y border-line bg-white py-[104px]">
        <div className="wrap">
          <div className="mb-11">
            <SectionHead
              eyebrow="Revenue calculator"
              title="How much revenue are missed calls costing your business?"
              sub="Move the sliders to match your shop. The math updates instantly — no form, no email required."
            />
          </div>
          <RoiCalculator />
        </div>
      </section>

      <section id="demo" className="scroll-mt-20 bg-ink py-28 text-white">
        <div className="wrap">
          <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
            <SectionHead
              dark
              eyebrow="Hear the AI"
              title="Don't take our word for it. Hear it for yourself."
              sub="Pick a real-world scenario and watch exactly how the call is answered, qualified, booked — or escalated to a human."
            />
            <Link href="/live-demo" className="btn-ghost">
              TRY THE AI RECEPTIONIST →
            </Link>
          </div>
          <DemoSim />
        </div>
      </section>

      <section className="py-28">
        <div className="wrap">
          <SectionHead center eyebrow="How it works" title="From missed call to booked job. Automatically." />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="card lift p-6">
              <div className="font-mono text-[13px] font-semibold text-cta">01 — ANSWER</div>
              <div className="my-5 flex h-[92px] flex-col justify-center gap-2 rounded-lg bg-[#F2F5FA] px-3.5">
                <div className="text-xs text-muted">Incoming · 9:14 PM</div>
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
                  Answered in 1 ring
                </div>
              </div>
              <p className="text-[15px] leading-normal text-[#344054]">AI answers incoming calls 24/7 — including the overflow when your office line is busy.</p>
            </div>
            <div className="card lift p-6">
              <div className="font-mono text-[13px] font-semibold text-cta">02 — QUALIFY</div>
              <div className="my-5 flex h-[92px] flex-wrap content-center gap-1.5 rounded-lg bg-[#F2F5FA] px-3.5 text-xs">
                <span className="rounded border border-line bg-white px-2 py-1">Water heater</span>
                <span className="rounded border border-[#F8D9A0] bg-[#FFF7E6] px-2 py-1">Urgent</span>
                <span className="rounded border border-line bg-white px-2 py-1">ZIP 78704 ✓</span>
                <span className="rounded border border-line bg-white px-2 py-1">Homeowner</span>
              </div>
              <p className="text-[15px] leading-normal text-[#344054]">Understands the customer&apos;s needs, location, urgency, and service requirements.</p>
            </div>
            <div className="card lift p-6">
              <div className="font-mono text-[13px] font-semibold text-cta">03 — BOOK</div>
              <div className="my-5 grid h-[92px] grid-cols-3 gap-1.5 rounded-lg bg-[#F2F5FA] p-3.5">
                <span className="rounded border border-line bg-white" />
                <span className="flex items-center justify-center rounded bg-cta text-[11px] font-semibold text-white">9–11</span>
                <span className="rounded border border-line bg-white" />
                <span className="rounded border border-line bg-white" />
                <span className="rounded bg-[#E6EBF3]" />
                <span className="rounded border border-line bg-white" />
              </div>
              <p className="text-[15px] leading-normal text-[#344054]">Schedules qualified appointments based on business-defined availability and service areas.</p>
            </div>
            <div className="card lift p-6">
              <div className="font-mono text-[13px] font-semibold text-cta">04 — RECOVER</div>
              <div className="my-5 flex h-[92px] flex-col justify-center gap-1.5 rounded-lg bg-[#F2F5FA] px-3.5">
                <div className="text-xs text-muted">Recovered this month · demo</div>
                <div className="text-2xl font-extrabold tracking-[-0.02em]">$14,860</div>
              </div>
              <p className="text-[15px] leading-normal text-[#344054]">Records the conversation, updates connected systems, and reports the recovered opportunity.</p>
            </div>
          </div>
          <div className="mt-9 text-center">
            <Link href="/how-it-works" className="font-semibold no-underline">
              See the full call flow and human fallback →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-[104px]">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHead eyebrow="Industries" title="Built for the way contractors actually work." />
            <Link href="/industries" className="font-semibold no-underline">
              All industries →
            </Link>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRADE_CARDS.map(([slug, name, desc, quote]) => (
              <Link key={slug} href={tradeHref(slug)} className="lift flex flex-col rounded-xl border border-line bg-paper p-6 text-text no-underline hover:text-text">
                <span className="eyebrow text-cta">{name}</span>
                <span className="mt-3.5 text-sm leading-normal text-muted">{desc}</span>
                <span className="mt-4 rounded-lg border border-line bg-white p-3 text-[13px] leading-snug">“{quote}”</span>
                <span className="mt-auto pt-4 text-sm font-semibold text-cta">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-28 text-white">
        <div className="wrap">
          <SectionHead dark eyebrow="Platform" title="More than answering the phone. Recovering the entire opportunity." />
          <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-edge bg-edge md:grid-cols-2">
            {FEATURES.map(([t, d]) => (
              <div key={t} className="bg-panel p-7">
                <div className="text-[17px] font-bold">{t}</div>
                <p className="mt-2 text-[15px] leading-normal text-mist">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28">
        <div className="wrap">
          <Dashboard />
        </div>
      </section>

      <section className="border-y border-line bg-white py-[104px]">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="Integrations"
              title="Works with the systems you already use."
              sub="No rip-and-replace. Jobline sits in front of your phone line and hands finished work to the tools your office already runs."
            />
            <div className="mt-7 flex flex-wrap gap-2">
              {["ServiceTitan", "Jobber", "Housecall Pro", "FieldRoutes", "PestPac", "Google / Outlook Calendar"].map((n) => (
                <span key={n} className="rounded-lg border border-line px-3.5 py-2.5 text-sm font-semibold">
                  {n} <span className="ml-1.5 font-mono text-[10px] font-semibold text-muted">PLANNED</span>
                </span>
              ))}
            </div>
            <p className="mt-[18px] text-[13px] text-muted">
              We list an integration as live only once it&apos;s built and verified. <Link href="/integrations">See integration status →</Link>
            </p>
          </div>
          <ol className="flex flex-col">
            {["Incoming call", "AI conversation", "Customer qualification", "Appointment booking", "CRM update", "Performance reporting"].map((s, i) => (
              <li key={s}>
                {i > 0 && <div aria-hidden="true" className="ml-[30px] h-4 w-px bg-[#B8CCF5]" />}
                <div className={`flex items-center gap-4 rounded-[10px] border px-[18px] py-3.5 ${i === 3 ? "border-cta bg-[#EEF4FF]" : "border-line bg-paper"}`}>
                  <span className="font-mono text-xs font-semibold text-cta">0{i + 1}</span>
                  <span className="font-semibold">{s}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHead eyebrow="Proof" title="Real calls. Real jobs. Measurable results." />
            <Link href="/case-studies" className="font-semibold no-underline">
              All case studies →
            </Link>
          </div>
          <div className="mt-5">
            <SampleNotice>Sample layouts. These cards show the format real customer results will use. Figures are illustrative, not customer data.</SampleNotice>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {CASES.map(([tag, ch, so]) => (
              <article key={tag} className="card flex flex-col gap-4 p-7">
                <div className="flex justify-between">
                  <span className="eyebrow text-cta">{tag}</span>
                  <span className="font-mono text-[10px] font-semibold text-[#B54708]">SAMPLE</span>
                </div>
                <div className="text-xl font-bold tracking-[-0.01em]">[Customer company name]</div>
                <p className="text-[15px] leading-normal text-muted">
                  <strong className="text-text">Challenge:</strong> {ch} <strong className="text-text">Solution:</strong> {so}
                </p>
                <PlaceholderMetrics />
                <blockquote className="rounded-lg border border-dashed border-[#CFD7E3] p-3.5 text-sm text-muted">[Approved customer testimonial goes here — name, title, company.]</blockquote>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-28">
        <div className="wrap">
          <div className="relative grid gap-12 overflow-hidden rounded-2xl bg-ink p-[clamp(32px,5vw,64px)] text-white lg:grid-cols-2">
            <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(600px 300px at 90% 0%, rgba(57,120,246,.22), transparent 70%)" }} />
            <div className="relative">
              <div className="eyebrow text-accent-2">The 30-day Recovered Revenue Pilot</div>
              <h2 className="mt-3.5 text-[clamp(30px,3.4vw,42px)] leading-[1.12] font-extrabold tracking-[-0.03em]">Try the system. See what it recovers. Decide with confidence.</h2>
              <div className="mt-7 rounded-[10px] border border-accent-2/35 bg-accent/10 p-5">
                <div className="font-mono text-[11px] font-semibold tracking-[0.1em] text-accent-2">THE GUARANTEE</div>
                <p className="mt-2.5 text-lg leading-normal font-semibold">If we don&apos;t hit the agreed booking target during your pilot, your pilot fee is waived or credited.</p>
                <p className="mt-2.5 text-[13px] leading-normal text-mist">
                  The booking target (for example, 10 booked jobs in 30 days), eligibility and how it&apos;s measured are agreed in writing before launch. And you&apos;re never charged for a call the AI couldn&apos;t handle.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/book-a-demo" className="btn-primary">
                  START MY RECOVERY PILOT
                </Link>
                <Link href="/pricing#pilot" className="btn-ghost">
                  PILOT TERMS
                </Link>
              </div>
            </div>
            <ul className="relative grid content-center gap-3 sm:grid-cols-2">
              {OFFER.map(([t, d]) => (
                <li key={t} className="rounded-[10px] border border-white/10 bg-white/5 p-4 text-[15px]">
                  <strong>{t}</strong>
                  <div className="mt-1 text-[13px] text-mist">{d}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-[104px]">
        <div className="wrap">
          <SectionHead center eyebrow="Pricing" title="Less than one recovered job a month." sub="Clear allowances. Published overages. No surprises." />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-line p-7">
              <div className="font-bold">Starter</div>
              <div className="mt-1 text-sm text-muted">For smaller contractors</div>
              <div className="mt-5">
                <span className="text-[40px] font-extrabold tracking-[-0.03em]">$199</span>
                <span className="text-muted">/mo</span>
              </div>
              <ul className="mt-5 list-disc pl-[18px] text-sm leading-[1.9] text-[#344054]">
                <li>150 AI-handled calls / mo</li>
                <li>24/7 answering + booking</li>
                <li>Calendar booking</li>
                <li>SMS confirmations</li>
                <li>Email support</li>
              </ul>
            </div>
            <div className="relative rounded-xl border-2 border-cta p-[27px]">
              <span className="absolute -top-3 left-[27px] rounded bg-cta px-2 py-1.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-white">MOST CHOSEN</span>
              <div className="font-bold">Pro</div>
              <div className="mt-1 text-sm text-muted">For growing teams</div>
              <div className="mt-5">
                <span className="text-[40px] font-extrabold tracking-[-0.03em]">$499</span>
                <span className="text-muted">/mo</span>
              </div>
              <ul className="mt-5 list-disc pl-[18px] text-sm leading-[1.9] text-[#344054]">
                <li>500 AI-handled calls / mo</li>
                <li>Emergency routing + transfers</li>
                <li>One field-service integration*</li>
                <li>SMS follow-up sequences</li>
                <li>Bilingual (EN/ES)</li>
                <li>Priority support</li>
              </ul>
            </div>
            <div className="rounded-xl border border-line p-7">
              <div className="font-bold">Multi-location</div>
              <div className="mt-1 text-sm text-muted">For larger operations</div>
              <div className="mt-5">
                <span className="text-sm text-muted">Starting at </span>
                <span className="text-[40px] font-extrabold tracking-[-0.03em]">$999</span>
                <span className="text-muted">/mo</span>
              </div>
              <ul className="mt-5 list-disc pl-[18px] text-sm leading-[1.9] text-[#344054]">
                <li>1,500 pooled calls / mo</li>
                <li>Multiple numbers + locations</li>
                <li>Custom routing by branch</li>
                <li>Integrations scoped per project*</li>
                <li>Dedicated success manager</li>
              </ul>
            </div>
          </div>
          <p className="mt-6 text-center text-[13px] text-muted">Proposed pricing. Final pricing depends on call volume and implementation requirements. *Integrations where supported.</p>
          <div className="mt-6 text-center">
            <Link href="/pricing" className="btn-light">
              COMPARE PLANS
            </Link>
          </div>
        </div>
      </section>

      <section className="py-28">
        <div className="wrap flex flex-wrap gap-12">
          <div className="flex-[1_1_300px]">
            <div className="eyebrow text-cta">FAQ</div>
            <h2 className="mt-3.5 text-[clamp(32px,3.6vw,42px)] leading-[1.1] font-extrabold tracking-[-0.03em]">Straight answers for skeptical owners.</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Still unsure? <Link href="/book-a-demo">Talk to a person</Link> or <Link href="/faq">read every answer</Link>.
            </p>
          </div>
          <div className="min-w-0 flex-[2_1_560px]">
            <Faq />
          </div>
        </div>
      </section>

      <CtaBand
        title="Your next booked job could be the call you're missing right now."
        sub="See how much revenue your business could recover with an AI system built for contractors."
        secondary={{ href: "/#roi", label: "CALCULATE MY LOST REVENUE" }}
      />
    </>
  );
}
