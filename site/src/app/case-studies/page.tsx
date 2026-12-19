import { CaseGrid } from "@/components/CaseGrid";
import { CtaBand, PageHero, SampleNotice } from "@/components/ui";

export const metadata = {
  title: "Case Studies — Recovered Revenue for Home-Service Contractors",
  description: "How contractors use Jobline to answer every call, book more jobs and measure recovered revenue. Sample case study formats and our measurement methodology.",
  alternates: { canonical: "/case-studies" },
};

const MEASURE: [string, string][] = [
  ["Calls handled", "conversations the AI held, excluding spam and wrong numbers under 20 seconds."],
  ["Recovered calls", "calls that arrived after hours, during overflow or unanswered by your team."],
  ["Jobs booked", "recovered calls that became an appointment in your calendar or CRM."],
  ["Revenue recovered", "invoiced value of those jobs where your CRM provides it; otherwise jobs booked × the average job value you confirm."],
];

export default function CaseStudies() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="Real calls. Real jobs. Measurable results."
        sub="Every result we publish is backed by call recordings and booking records the customer has approved. Until those are in, we show you the format — not made-up numbers."
      />
      <section className="pt-[72px] pb-24">
        <div className="wrap">
          <SampleNotice>
            <strong>Sample content.</strong> The cards below show how verified customer results will be presented. Company names, figures and testimonials are placeholders to be replaced with approved
            customer evidence.
          </SampleNotice>
          <CaseGrid />
        </div>
      </section>
      <section className="border-t border-line bg-white py-24">
        <div className="wrap flex flex-wrap gap-12">
          <div className="flex-[1_1_380px]">
            <div className="eyebrow text-cta">How we measure</div>
            <h2 className="mt-3.5 text-[clamp(28px,3vw,38px)] leading-[1.12] font-extrabold tracking-[-0.03em]">Every number is auditable.</h2>
            <p className="mt-3.5 leading-relaxed text-muted">&quot;Recovered revenue&quot; is easy to inflate. Here&apos;s exactly how we count it, so you can check our math.</p>
          </div>
          <ol className="flex flex-[1.3_1_480px] flex-col gap-2.5">
            {MEASURE.map(([b, t]) => (
              <li key={b} className="rounded-[10px] border border-line px-5 py-[18px]">
                <strong>{b}</strong> <span className="text-muted">— {t}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand
        title="Want to be our next case study?"
        sub="Start a 30-day pilot. If it works, we'll tell the story together — with your numbers and your approval."
        primary={{ href: "/book-a-demo", label: "START MY RECOVERY PILOT" }}
        secondary={{ href: "/roi-calculator", label: "CALCULATE MY LOST REVENUE" }}
      />
    </>
  );
}
