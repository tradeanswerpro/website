import Link from "next/link";
import { ArrowRight, Smartphone } from "lucide-react";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Customer Login",
  description: "Sign in to your Jobline dashboard to review calls, bookings and recovered revenue.",
  alternates: { canonical: "/login" },
  robots: { index: false },
};

export default function Login() {
  return (
    <section className="min-h-[640px] bg-ink pt-[150px] pb-[120px]">
      <div className="wrap max-w-[460px]">
        <div className="rounded-[14px] bg-white p-9 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
          <h1 className="text-[26px] font-extrabold tracking-[-0.02em]">Sign in to Jobline</h1>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">Review calls, reply to texts, and see every booking and recovered job.</p>
          {SITE.appUrl ? (
            <a href={SITE.appUrl} className="btn-primary mt-6 w-full">
              OPEN MY DASHBOARD <ArrowRight size={16} aria-hidden="true" />
            </a>
          ) : (
            <p className="mt-6 rounded-[10px] border border-line bg-paper p-4 text-sm leading-relaxed text-muted">
              Your dashboard sign-in link is sent by email when your account goes live. Can&apos;t find it? Call{" "}
              <a href={`tel:${SITE.salesTel}`}>{SITE.salesPhone}</a>.
            </p>
          )}
          <div className="mt-5 flex items-start gap-3 rounded-[10px] border border-line p-4 text-sm leading-relaxed text-muted">
            <Smartphone size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-cta" />
            <span>On the go? Use the mobile app with the same sign-in to answer texts and check today&apos;s bookings.</span>
          </div>
          <p className="mt-[22px] text-sm text-muted">
            Not a customer yet? <Link href="/book-a-demo">Book a demo</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
