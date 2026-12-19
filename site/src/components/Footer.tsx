import Link from "next/link";
import { Logo } from "./Logo";
import { SITE, TRADE_NAV, tradeHref } from "@/lib/site";

const COLS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Product",
    links: [
      { href: "/how-it-works", label: "How It Works" },
      { href: "/live-demo", label: "Live AI Demo" },
      { href: "/roi-calculator", label: "ROI Calculator" },
      { href: "/pricing", label: "Pricing" },
      { href: "/integrations", label: "Integrations" },
      { href: "/book-a-demo", label: "Book a Demo" },
    ],
  },
  { title: "Industries", links: TRADE_NAV.map((t) => ({ href: tradeHref(t.slug), label: t.name })) },
  {
    title: "Resources",
    links: [
      { href: "/resources", label: "Guides & articles" },
      { href: "/case-studies", label: "Case Studies" },
      { href: "/faq", label: "FAQ" },
      { href: "/compare", label: "Compare alternatives" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/book-a-demo", label: "Contact sales" },
      { href: "/login", label: "Customer login" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[#141C2E] bg-[#060A13] pt-[72px] pb-28 text-[#C3CCDA] lg:pb-16">
      <div className="wrap">
        <div className="flex flex-wrap gap-x-10 gap-y-12">
          <div className="max-w-[340px] flex-[1_1_280px]">
            <Logo />
            <p className="mt-[18px] text-sm leading-relaxed text-[#9AA6B8]">
              The missed-revenue recovery system for home-service businesses. We answer, qualify and book the calls you&apos;re already paying to generate.
            </p>
            <div className="mt-5 text-sm leading-[1.9] text-[#9AA6B8]">
              <div>
                Sales: <a href={`tel:${SITE.salesTel}`} className="text-[#C3CCDA]">{SITE.salesPhone}</a>
              </div>
              {SITE.email && (
                <div>
                  Email: <a href={`mailto:${SITE.email}`} className="text-[#C3CCDA]">{SITE.email}</a>
                </div>
              )}
            </div>
          </div>
          <div className="grid flex-[3_1_560px] grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-8">
            {COLS.map((c) => (
              <div key={c.title}>
                <div className="eyebrow text-[11px] text-accent-2">{c.title}</div>
                <ul className="mt-4 space-y-0 text-sm leading-[2.2]">
                  {c.links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link href={l.href} className="text-[#C3CCDA] no-underline hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-[#141C2E] pt-6 text-[13px] text-[#8693A8]">
          <span>© {new Date().getFullYear()} Jobline. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/legal#privacy" className="text-[#8693A8]">
              Privacy Policy
            </Link>
            <Link href="/legal#terms" className="text-[#8693A8]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
