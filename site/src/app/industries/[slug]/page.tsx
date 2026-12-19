import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { INDUSTRIES } from "@/lib/industries";
import { TRADE_NAV, tradeHref, type TradeKey } from "@/lib/site";
import { RoiCalculator } from "@/components/RoiCalculator";
import { DemoSim } from "@/components/DemoSim";
import { Faq } from "@/components/Faq";
import { PlaceholderMetrics } from "@/components/ui";

const META: Record<TradeKey, [string, string]> = {
  hvac: ["AI Answering Service for HVAC Contractors", "Jobline answers HVAC calls 24/7, triages no-heat and no-cool emergencies, and books repairs, tune-ups and replacement estimates."],
  plumbing: ["AI Receptionist for Plumbers", "Answer every plumbing call: emergency triage, on-call paging and automatic booking for routine jobs, 24/7."],
  electrical: ["AI Answering Service for Electricians", "Safety-first call screening for electrical contractors, with panel, EV charger and service-call booking around the clock."],
  roofing: ["Automated Lead Follow-Up for Roofing Companies", "Capture every roofing lead while crews are on the job: storm-surge answering, inspection booking and SMS follow-up."],
  garage: ["AI Call Answering for Garage Door Companies", "Turn emergency garage door calls into same-day booked appointments with first-ring AI answering."],
  pest: ["AI Receptionist for Pest Control Companies", "Capture every pest inquiry, book inspections and offer recurring plans on every call with 24/7 AI answering."],
  landscaping: ["AI Answering Service for Landscapers", "Book quote walks and win maintenance contracts while your crews stay in the field."],
  restoration: ["24/7 Answering for Restoration Companies", "Instant water, fire and mold loss intake with insurance capture and on-call crew paging."],
};

const bySlug = (slug: string) => TRADE_NAV.find((t) => t.slug === slug);

export function generateStaticParams() {
  return TRADE_NAV.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = bySlug((await params).slug);
  if (!t) return {};
  const [title, description] = META[t.key];
  return { title, description, alternates: { canonical: tradeHref(t.slug) }, openGraph: { title, description } };
}

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const t = bySlug((await params).slug);
  if (!t) notFound();
  const d = INDUSTRIES[t.key];
  const esc = d.hero.kind.startsWith("⚠");
  const [missed, job, conv] = d.roi;
  const loss = missed * 4.33 * job * (conv / 100);
  const tags = ["HIGHEST VOLUME", "URGENT", "HIGHEST VALUE"];

  return (
    <>
      <header className="relative overflow-hidden bg-ink pt-[132px] pb-24 text-white">
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(800px 420px at 80% 10%, rgba(57,120,246,.22), transparent 70%)" }} />
        <div className="wrap relative flex flex-wrap items-center gap-14">
          <div className="min-w-0 flex-[1.2_1_460px]">
            <nav aria-label="Breadcrumb" className="mb-[22px] text-[13px] text-[#8693A8]">
              <Link href="/industries" className="text-mist">
                Industries
              </Link>{" "}
              <span aria-hidden="true">/</span> <span className="text-white">{d.name}</span>
            </nav>
            <div className="eyebrow text-accent-2">{d.eyebrow}</div>
            <h1 className="mt-4 text-[clamp(38px,4.4vw,56px)] leading-[1.06] font-extrabold tracking-[-0.035em] text-balance">{d.h1}</h1>
            <p className="mt-[22px] max-w-[580px] text-lg leading-relaxed text-mist">{d.sub}</p>
            <div className="mt-[34px] flex flex-wrap gap-3">
              <a href="#demo" className="btn-primary">
                {d.heroCta}
              </a>
              <a href="#roi" className="btn-ghost">
                CALCULATE YOUR LOST REVENUE
              </a>
            </div>
          </div>
          <div className="min-w-0 flex-[1_1_380px]">
            <div
              role="img"
              aria-label={`Example ${d.name} call handled by Jobline: ${d.hero.req} — ${d.hero.out}`}
              className="overflow-hidden rounded-xl border border-white/10 bg-ink-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]"
            >
              <div className="flex justify-between border-b border-white/10 px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.06em] text-[#9AA6B8]">
                <span>CALL · {d.hero.when}</span>
                <span>DEMO DATA</span>
              </div>
              <div className="flex flex-col gap-4 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent font-bold">{d.hero.initial}</div>
                  <div>
                    <div className="font-bold">{d.hero.caller}</div>
                    <div className="mt-0.5 text-[13px] text-[#9AA6B8]">{d.hero.req}</div>
                  </div>
                </div>
                <div className="rounded-lg bg-white/5 px-3.5 py-3 text-sm leading-normal text-[#E6EBF3]">“{d.hero.quote}”</div>
                <div className="flex flex-wrap gap-1.5">
                  {d.hero.chips.map((c) => (
                    <span key={c} className="rounded border border-accent-2/25 bg-accent-2/10 px-2 py-1 text-xs text-[#C9DAFF]">
                      {c}
                    </span>
                  ))}
                </div>
                <div className={`rounded-lg border p-3.5 ${esc ? "border-warn/40 bg-warn/[0.08]" : "border-ok/35 bg-ok/[0.08]"}`}>
                  <div className={`font-mono text-[11px] font-bold tracking-[0.08em] ${esc ? "text-warn" : "text-ok"}`}>{d.hero.kind}</div>
                  <div className="mt-1.5 font-bold">{d.hero.out}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="py-[104px]">
        <div className="wrap">
          <div className="eyebrow text-cta">Where {d.short} jobs slip away</div>
          <h2 className="mt-3.5 max-w-[760px] text-[clamp(30px,3.4vw,44px)] leading-[1.1] font-extrabold tracking-[-0.03em]">{d.momentsHead}</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {d.moments.map((m, i) => (
              <div key={m.t} className="card flex flex-col gap-3 p-7">
                <span className={`font-mono text-[11px] font-semibold tracking-[0.1em] ${i === 1 ? "text-[#B54708]" : "text-cta"}`}>{"tag" in m && m.tag ? m.tag : tags[i]}</span>
                <div className="text-[19px] font-bold tracking-[-0.01em]">{m.t}</div>
                <p className="text-[15px] leading-relaxed text-muted">{m.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-[104px]">
        <div className="wrap">
          <div className="card overflow-hidden rounded-[14px]">
            <div className="flex flex-wrap items-end justify-between gap-4 px-8 pt-8">
              <div>
                <div className="eyebrow text-[#B54708]">Emergency triage playbook</div>
                <h2 className="mt-3 text-[clamp(26px,2.8vw,36px)] leading-[1.15] font-extrabold tracking-[-0.025em]">Exactly how urgent {d.lower} calls are handled.</h2>
              </div>
              <span className="max-w-[360px] text-[13px] text-muted">Example protocol. You approve every rule and every word before launch.</span>
            </div>
            <div className="mt-7 grid gap-px border-t border-line bg-line md:grid-cols-3">
              <div className="bg-white p-7">
                <div className="font-bold">Escalates when…</div>
                <div className="mt-3.5 flex flex-col gap-2">
                  {d.play.triggers.map((x) => (
                    <span key={x} className="rounded-md border border-[#F8D9A0] bg-[#FFF8EB] px-2.5 py-2 text-sm text-[#7A3E00]">
                      {x}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-white p-7">
                <div className="font-bold">Screening questions on every call</div>
                <ol className="mt-3.5 list-decimal space-y-1.5 pl-[18px] text-sm leading-relaxed text-[#344054]">
                  {d.play.questions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ol>
              </div>
              <div className="flex flex-col gap-[18px] bg-white p-7">
                <div>
                  <div className="font-bold">Approved safety wording</div>
                  <p className="mt-2.5 rounded-lg bg-paper p-3 text-sm leading-relaxed text-[#344054]">{d.play.safety}</p>
                </div>
                <div>
                  <div className="font-bold">Who gets the call</div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#344054]">{d.play.route}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="roi" className="scroll-mt-20 border-y border-line bg-white py-[104px]">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-8">
            <div className="flex-[1_1_520px]">
              <div className="eyebrow text-cta">{d.short} ROI example</div>
              <h2 className="mt-3.5 text-[clamp(30px,3.4vw,44px)] leading-[1.1] font-extrabold tracking-[-0.03em]">What missed calls cost a typical {d.lower} shop.</h2>
            </div>
            <div className="flex-[1_1_380px] rounded-[10px] border border-line bg-paper px-5 py-[18px] text-sm leading-relaxed text-[#344054]">
              <strong className="text-text">Worked example:</strong> {missed} missed calls/week × 4.33 × {money(job)} avg job × {conv}% would-be customers ={" "}
              <strong className="text-text">{money(loss)}/month</strong> at risk. {d.roiNote} <strong className="text-text">High-ticket range:</strong> {d.ticket} These are starting assumptions —
              change them below.
            </div>
          </div>
          <RoiCalculator trade={t.key} />
        </div>
      </section>

      <section id="demo" className="scroll-mt-20 bg-ink py-[104px] text-white">
        <div className="wrap">
          <div className="eyebrow text-accent-2">Try these {d.short} prompts</div>
          <h2 className="mt-3.5 max-w-[760px] text-[clamp(30px,3.4vw,44px)] leading-[1.1] font-extrabold tracking-[-0.03em]">Hear how it handles your callers.</h2>
          <div className="mt-6 mb-10 flex flex-wrap gap-2">
            {d.prompts.map((p) => (
              <span key={p} className="rounded-md border border-white/15 px-3 py-2 text-sm text-[#D0D7E2]">
                “{p}”
              </span>
            ))}
          </div>
          <DemoSim scenario={t.key} only={d.demo} />
        </div>
      </section>

      <section className="py-[104px]">
        <div className="wrap">
          <div className="eyebrow text-cta">Built for {d.short}</div>
          <h2 className="mt-3.5 max-w-[760px] text-[clamp(30px,3.4vw,44px)] leading-[1.1] font-extrabold tracking-[-0.03em]">Configured around how {d.lower} work actually gets booked.</h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {d.caps.map((c) => (
              <div key={c.t} className="bg-white p-[26px]">
                <div className="text-[17px] font-bold">{c.t}</div>
                <p className="mt-2 text-[15px] leading-normal text-muted">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-[104px]">
        <div className="wrap flex flex-wrap gap-4">
          <div className="card flex-[1_1_380px] p-8">
            <div className="eyebrow text-cta">Relevant integrations</div>
            <p className="mt-3.5 text-[15px] leading-relaxed text-muted">
              Platforms {d.lower} contractors commonly run on. Every listed integration is planned — we&apos;ll confirm what&apos;s live for your system before you sign.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {d.integrations.map((i) => (
                <span key={i} className="rounded-lg border border-line px-3.5 py-2.5 text-sm font-semibold">
                  {i} <span className="ml-1 font-mono text-[10px] font-semibold text-muted">PLANNED</span>
                </span>
              ))}
            </div>
            <Link href="/integrations" className="mt-5 inline-block font-semibold no-underline">
              Integration details →
            </Link>
          </div>
          <article className="card flex flex-[1.3_1_460px] flex-col gap-3.5 p-8">
            <div className="flex flex-wrap justify-between gap-3">
              <span className="eyebrow text-cta">Case study · {d.cs.size}</span>
              <span className="rounded bg-[#FFF6E5] px-2 py-1 font-mono text-[11px] font-semibold text-[#B54708]">SAMPLE LAYOUT</span>
            </div>
            <div className="text-xl font-bold">[{d.name} customer company name]</div>
            <p className="text-[15px] leading-relaxed text-muted">
              <strong className="text-text">Challenge:</strong> {d.cs.ch}
            </p>
            <p className="text-[15px] leading-relaxed text-muted">
              <strong className="text-text">Solution:</strong> {d.cs.so}
            </p>
            <PlaceholderMetrics />
            <blockquote className="rounded-lg border border-dashed border-[#CFD7E3] p-3.5 text-sm text-muted">[Approved customer testimonial — name, title, company. Added once the customer signs off.]</blockquote>
          </article>
        </div>
      </section>

      <section className="border-t border-line bg-white py-[104px]">
        <div className="wrap flex flex-wrap gap-12">
          <div className="flex-[1_1_300px]">
            <div className="eyebrow text-cta">{d.short} FAQ</div>
            <h2 className="mt-3.5 text-[clamp(30px,3.2vw,40px)] leading-[1.12] font-extrabold tracking-[-0.03em]">Questions {d.lower} owners ask us.</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              More in the <Link href="/faq">full FAQ</Link>.
            </p>
          </div>
          <div className="min-w-0 flex-[2_1_560px]">
            <Faq items={d.faqs} />
          </div>
        </div>
      </section>

      <section className="bg-ink py-[104px] text-center text-white">
        <div className="wrap max-w-[860px]">
          <h2 className="text-[clamp(32px,4vw,50px)] leading-[1.08] font-extrabold tracking-[-0.035em] text-balance">{d.cta}</h2>
          <p className="mx-auto mt-[18px] max-w-[600px] text-lg leading-relaxed text-mist">
            Start with a 30-day Recovered Revenue Pilot. If we don&apos;t hit the agreed booking target, your pilot fee is waived or credited.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/book-a-demo" className="btn-primary">
              BOOK MY FREE DEMO
            </Link>
            <Link href="/pricing" className="btn-ghost">
              SEE PRICING
            </Link>
          </div>
        </div>
        <div className="wrap mt-[72px] flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-8 text-sm">
          <span className="text-[#8693A8]">Other trades:</span>
          {TRADE_NAV.filter((x) => x.slug !== t.slug).map((x) => (
            <Link key={x.slug} href={tradeHref(x.slug)} className="text-[#C3CCDA]">
              {x.name}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
