import Link from "next/link";
import { Faq } from "@/components/Faq";
import { CtaBand, PageHero } from "@/components/ui";
import { FAQ_GENERAL } from "@/lib/faq";

export const metadata = {
  title: "FAQ — AI Answering Service for Contractors",
  description: "Honest answers about Jobline's AI receptionist: emergencies, human transfer, keeping your number, Spanish, setup, the 30-day pilot, pricing, recordings and data.",
  alternates: { canonical: "/faq" },
};

const TRUST = [
  ["Are calls recorded, and do callers know?", "Calls are recorded and transcribed so you can review them. The greeting can include a recording notice, and we configure disclosures to match the consent rules in the states you serve. We recommend reviewing your requirements with counsel."],
  ["Who owns the customer data?", "You do. Caller details, recordings and transcripts belong to your business. You can export them, and we delete them on request when you leave, subject to legal retention requirements."],
  ["How is my data protected?", "We never sell your customer data, and access is limited to people who need it to support your account. [Confirm and describe encryption, hosting and certifications before launch.] Security documentation is available on request."],
  ["Do you send marketing texts to my customers?", "No. SMS messages are transactional — confirmations, reminders and follow-ups about the caller's own request — and use the wording you approve. Opt-out requests are honored automatically."],
  ["Is the AI trained on my calls?", "Your calls are used to improve your own configuration — scripts, questions and routing. We do not use your recordings to train models for other customers without your written permission."],
].map(([q, a]) => ({ q, a }));

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [...FAQ_GENERAL, ...TRUST].map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHero
        eyebrow="FAQ"
        title="Straight answers for skeptical owners."
        sub="If you're wondering whether an AI can really handle your customers, good. Here's exactly what it does — and doesn't do."
      />
      <section className="py-24">
        <div className="wrap flex flex-wrap gap-12">
          <div className="flex-[1_1_260px]">
            <div className="lg:sticky lg:top-24">
              <div className="eyebrow text-cta">Product, setup and pricing</div>
              <p className="mt-3.5 text-[15px] leading-relaxed text-muted">What contractors ask before they forward a phone line.</p>
              <Link href="/live-demo" className="btn-light mt-5">
                WATCH A SAMPLE CALL
              </Link>
            </div>
          </div>
          <div className="min-w-0 flex-[3_1_600px]">
            <Faq />
          </div>
        </div>
      </section>
      <section className="border-t border-line bg-white py-24">
        <div className="wrap flex flex-wrap gap-12">
          <div className="flex-[1_1_260px]">
            <div className="eyebrow text-cta">Trust, data and compliance</div>
            <p className="mt-3.5 text-[15px] leading-relaxed text-muted">Recordings, consent and who owns your customer data.</p>
          </div>
          <div className="min-w-0 flex-[3_1_600px]">
            <Faq items={TRUST} startClosed />
          </div>
        </div>
      </section>
      <CtaBand
        title="Still have a question?"
        sub="Ask a person. We'll answer it on a 20-minute demo — and play you the AI handling your kind of call."
        secondary={{ href: "/pricing", label: "SEE PRICING" }}
      />
    </>
  );
}
