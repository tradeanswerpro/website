export const metadata = {
  title: "Privacy Policy & Terms of Service",
  description: "Jobline privacy policy and terms of service.",
  alternates: { canonical: "/legal" },
};

const PRIVACY: [string, string][] = [
  ["Information we collect", "Information you provide (name, business, contact details, form responses); call data processed on behalf of our customers (caller phone number, recordings, transcripts, appointment details); and website usage data."],
  ["How we use it", "To provide and improve the service, schedule demos, deliver bookings and reports to customers, and meet legal obligations. We do not sell personal information."],
  ["Call recordings and consent", "[Describe recording disclosures, consent practices by jurisdiction and retention periods.]"],
  ["SMS messaging", "[Describe transactional messaging, opt-out handling and carrier requirements.]"],
  ["Your rights and contact", "[Access, correction, deletion requests; state privacy rights; contact address privacy@[yourdomain].com.]"],
];
const TERMS: [string, string][] = [
  ["The service", "[Scope of AI answering, booking, routing and reporting; customer responsibilities for call-flow rules and emergency protocols.]"],
  ["Plans, usage and billing", "[Plan allowances, overage rates, billing cycle, taxes, plan changes.]"],
  ["Recovered Revenue Pilot", "[Pilot fee, booking target definition, measurement method, eligibility, waiver or credit terms — agreed in writing before launch.]"],
  ["Limitations", "[The service is not an emergency service and does not replace 911; limitation of liability; warranties.]"],
  ["Termination", "[Cancellation, data export and deletion on termination.]"],
];

function Block({ id, title, items }: { id: string; title: string; items: [string, string][] }) {
  return (
    <section id={id} className="scroll-mt-24 py-10">
      <div className="wrap max-w-[820px] leading-[1.75] text-[#344054]">
        <h2 className="mb-4 text-[30px] font-extrabold tracking-[-0.02em] text-text">{title}</h2>
        {items.map(([h, p]) => (
          <div key={h}>
            <h3 className="mt-7 mb-1.5 font-bold text-text">{h}</h3>
            <p>{p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Legal() {
  return (
    <>
      <header className="bg-ink pt-[140px] pb-16 text-white">
        <div className="wrap max-w-[820px]">
          <div className="eyebrow text-accent-2">Legal</div>
          <h1 className="mt-4 text-[clamp(36px,4vw,50px)] leading-[1.08] font-extrabold tracking-[-0.03em]">Privacy Policy &amp; Terms of Service</h1>
          <p className="mt-4 text-mist">
            Last updated: [date] ·{" "}
            <a href="#privacy" className="text-accent-2">
              Privacy
            </a>{" "}
            ·{" "}
            <a href="#terms" className="text-accent-2">
              Terms
            </a>
          </p>
        </div>
      </header>
      <div className="wrap max-w-[820px] pt-8">
        <div className="rounded-[10px] border border-[#F8D9A0] bg-[#FFF6E5] px-[18px] py-3.5 text-sm leading-relaxed text-[#7A3E00]">
          <strong>Draft outline for legal review.</strong> This structure lists the topics these documents need to cover. Have counsel draft and approve the final text before launch.
        </div>
      </div>
      <Block id="privacy" title="Privacy Policy" items={PRIVACY} />
      <div className="pb-14">
        <Block id="terms" title="Terms of Service" items={TERMS} />
      </div>
    </>
  );
}
