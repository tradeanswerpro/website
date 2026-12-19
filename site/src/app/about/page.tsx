import Link from "next/link";

export const metadata = {
  title: "About — Missed-Revenue Recovery for Home-Service Businesses",
  description: "Jobline helps 1–20 truck home-service contractors recover the jobs they already pay to generate, with honest AI that answers, books and escalates calls 24/7.",
  alternates: { canonical: "/about" },
};

const RULES: [string, string][] = [
  ["Outcomes over features", "We measure ourselves in booked jobs and recovered revenue, not minutes of AI talk time."],
  ["Honest by default", "No invented stats, no fake integrations, no countdown timers. If something is planned, we say planned."],
  ["Humans stay in charge", "Your rules decide what the AI handles. Emergencies and judgment calls go to your people."],
  ["Built for the trades", "Designed for 1–20 truck shops — the owners who answer the phone from a ladder."],
];

export default function About() {
  return (
    <>
      <header className="bg-ink pt-[140px] pb-[104px] text-white">
        <div className="wrap flex flex-wrap items-end gap-14">
          <div className="flex-[1.3_1_520px]">
            <div className="eyebrow text-accent-2">About</div>
            <h1 className="h1 mt-4">We recover the jobs you&apos;re already paying to generate.</h1>
          </div>
          <p className="flex-[1_1_380px] text-lg leading-relaxed text-mist">
            Contractors spend real money on ads, reviews, trucks and referrals to make the phone ring. Then the call comes in while everyone&apos;s on a job, and it goes to voicemail. We built Jobline to
            close that leak — not to sell &quot;AI,&quot; but to put more booked work on the board.
          </p>
        </div>
      </header>
      <section className="py-[104px]">
        <div className="wrap">
          <div className="eyebrow text-cta">What we believe</div>
          <h2 className="mt-3.5 text-[clamp(30px,3.4vw,44px)] leading-[1.1] font-extrabold tracking-[-0.03em]">Four rules we don&apos;t bend.</h2>
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RULES.map(([t, d], i) => (
              <div key={t} className="card p-7">
                <div className="font-mono text-xs font-semibold text-cta">0{i + 1}</div>
                <div className="mt-3 text-[19px] font-extrabold">{t}</div>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-ink py-[104px] text-white">
        <div className="wrap flex flex-wrap items-center gap-12">
          <div className="flex-[1_1_480px]">
            <h2 className="text-[clamp(30px,3.6vw,44px)] leading-[1.1] font-extrabold tracking-[-0.03em]">See it on your own calls.</h2>
            <p className="mt-4 text-lg leading-relaxed text-mist">The best way to judge us is a 30-day pilot with a booking target we agree on together.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/book-a-demo" className="btn-primary">
              BOOK MY FREE DEMO
            </Link>
            <Link href="/case-studies" className="btn-ghost">
              HOW WE MEASURE RESULTS
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
