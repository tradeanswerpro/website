import Link from "next/link";
import { BookDemoForm } from "@/components/BookDemoForm";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Book a Demo — See How Jobline Handles Your Calls",
  description: "Book a free 20-minute demo. See the AI configured for your trade, review your missed-call revenue, and map out a 30-day Recovered Revenue Pilot.",
  alternates: { canonical: "/book-a-demo" },
};

const POINTS: [string, string][] = [
  ["See it handle your calls.", "We walk through call scenarios built around your trade, services and emergency rules."],
  ["Size the opportunity.", "We walk through your call log and job values together."],
  ["Plan your pilot.", "Agree a booking target and see exactly what setup involves."],
];

export default function BookDemo() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pt-[132px] pb-[120px] text-white">
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(700px 400px at 85% 10%, rgba(57,120,246,.22), transparent 70%)" }} />
        <div className="wrap relative flex flex-wrap items-start gap-14">
          <div className="flex-[1_1_400px] pt-3">
            <div className="eyebrow text-accent-2">Book a demo</div>
            <h1 className="mt-4 text-[clamp(36px,4.2vw,54px)] leading-[1.06] font-extrabold tracking-[-0.035em] text-balance">See what your missed calls are worth — and how to win them back.</h1>
            <p className="mt-5 text-lg leading-relaxed text-mist">
              20 minutes with a specialist who knows the trades. No pressure, no 60-slide deck. Prefer to talk now? Call{" "}
              <a href={`tel:${SITE.salesTel}`} className="text-accent-2">
                {SITE.salesPhone}
              </a>
              .
            </p>
            <ul className="mt-8 flex flex-col gap-4">
              {POINTS.map(([b, t], i) => (
                <li key={b} className="flex gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent/20 font-mono text-xs font-bold text-accent-2">{i + 1}</span>
                  <span className="leading-normal text-[#D0D7E2]">
                    <strong className="text-white">{b}</strong> {t}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <BookDemoForm />
        </div>
      </section>
      <section className="py-[72px]">
        <div className="wrap flex flex-wrap justify-center gap-x-12 gap-y-4 text-center text-sm text-muted">
          <span>✓ No credit card required</span>
          <span>✓ Keep your existing number</span>
          <span>✓ 30-day pilot with agreed target</span>
          <span>
            ✓ Prefer to explore first? <Link href="/live-demo">Try the demo</Link> or <Link href="/roi-calculator">run the numbers</Link>
          </span>
        </div>
      </section>
    </>
  );
}
