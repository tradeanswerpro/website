import Link from "next/link";

export function PageHero({
  eyebrow,
  title,
  sub,
  center = false,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  center?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative overflow-hidden bg-ink pt-[140px] pb-[88px] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "radial-gradient(800px 400px at 30% 0%, rgba(57,120,246,.22), transparent 70%)" }}
      />
      <div className={`wrap relative ${center ? "max-w-[900px] text-center" : ""}`}>
        <div className="eyebrow text-accent-2">{eyebrow}</div>
        <h1 className={`h1 mt-4 ${center ? "mx-auto" : "max-w-[860px]"}`}>{title}</h1>
        {sub && <p className={`mt-5 text-[19px] leading-relaxed text-mist ${center ? "mx-auto" : ""} max-w-[660px]`}>{sub}</p>}
        {children}
      </div>
    </header>
  );
}

export function SectionHead({
  eyebrow,
  title,
  sub,
  dark = false,
  center = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`max-w-[740px] ${center ? "mx-auto text-center" : ""}`}>
      <div className={`eyebrow ${dark ? "text-accent-2" : "text-cta"}`}>{eyebrow}</div>
      <h2 className="h2 mt-3.5">{title}</h2>
      {sub && <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-mist" : "text-muted"}`}>{sub}</p>}
    </div>
  );
}

export function CtaBand({
  title,
  sub,
  primary = { href: "/book-a-demo", label: "BOOK MY FREE DEMO" },
  secondary,
}: {
  title: string;
  sub?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-center text-white">
      <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(700px 360px at 50% 110%, rgba(57,120,246,.32), transparent 70%)" }} />
      <div className="wrap relative max-w-[860px]">
        <h2 className="text-[clamp(32px,4.2vw,54px)] leading-[1.06] font-extrabold tracking-[-0.035em] text-balance">{title}</h2>
        {sub && <p className="mx-auto mt-5 max-w-[600px] text-lg leading-relaxed text-mist">{sub}</p>}
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href={primary.href} className="btn-primary">
            {primary.label}
          </Link>
          {secondary && (
            <Link href={secondary.href} className="btn-ghost">
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function SampleNotice({ children }: { children: React.ReactNode }) {
  return <div className="rounded-lg border border-[#F8D9A0] bg-[#FFF6E5] px-4 py-3 text-sm leading-relaxed text-[#7A3E00]">{children}</div>;
}

export function ScenarioCard({ tag, title, challenge, solution }: { tag: string; title: string; challenge: string; solution: string }) {
  return (
    <article className="card flex flex-col gap-4 rounded-[14px] p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="eyebrow text-cta">{tag}</span>
        <span className="rounded bg-paper px-2 py-1 font-mono text-[11px] font-semibold text-muted">TYPICAL SCENARIO</span>
      </div>
      <h3 className="text-[21px] leading-snug font-extrabold tracking-[-0.02em]">{title}</h3>
      <div className="grid gap-4 text-[15px] leading-relaxed text-muted sm:grid-cols-2">
        <div>
          <div className="mb-1 font-bold text-text">The problem</div>
          {challenge}
        </div>
        <div>
          <div className="mb-1 font-bold text-text">How Jobline handles it</div>
          {solution}
        </div>
      </div>
      <div className="mt-auto border-t border-line pt-3.5 text-[13px] text-muted">
        <span className="font-semibold text-text">Measured in your pilot:</span> calls answered · jobs booked · revenue recovered
      </div>
    </article>
  );
}
