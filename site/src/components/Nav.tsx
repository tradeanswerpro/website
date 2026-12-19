"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { SITE, TRADE_NAV, tradeHref } from "@/lib/site";

const LINKS = [
  { href: "/how-it-works", label: "How It Works" },
  { href: "/roi-calculator", label: "ROI Calculator" },
  { href: "/pricing", label: "Pricing" },
  { href: "/case-studies", label: "Case Studies" },
];

export function Nav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [ind, setInd] = useState(false);
  const closeT = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenu(false);
    setInd(false);
  }, [path]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setInd(false);
        setMenu(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const active = (href: string) => path === href || path.startsWith(href + "/");
  const solid = scrolled || menu;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[68px] border-b backdrop-blur-md transition-colors ${
          solid ? "border-white/10 bg-ink/95" : "border-transparent bg-ink/55"
        }`}
      >
        <nav aria-label="Main" className="wrap flex h-full items-center justify-between gap-6">
          <Logo />
          <div className="hidden items-center gap-1 lg:flex">
            <Link
              href="/how-it-works"
              className={`px-3 py-2.5 text-sm font-medium no-underline ${active("/how-it-works") ? "text-white" : "text-[#B5BFCE] hover:text-white"}`}
            >
              How It Works
            </Link>
            <div
              className="relative"
              onMouseEnter={() => {
                if (closeT.current) clearTimeout(closeT.current);
                setInd(true);
              }}
              onMouseLeave={() => {
                closeT.current = setTimeout(() => setInd(false), 120);
              }}
            >
              <button
                type="button"
                aria-expanded={ind}
                aria-controls="industries-menu"
                onClick={() => setInd((v) => !v)}
                className={`flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium ${active("/industries") ? "text-white" : "text-[#B5BFCE] hover:text-white"}`}
              >
                Industries <ChevronDown size={14} aria-hidden="true" />
              </button>
              {ind && (
                <div id="industries-menu" className="absolute top-full left-[-120px] pt-2">
                  <div className="grid w-[460px] grid-cols-2 gap-0.5 rounded-xl border border-white/10 bg-ink-2 p-2.5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]">
                    {TRADE_NAV.map((t) => (
                      <Link key={t.slug} href={tradeHref(t.slug)} className="block rounded-lg px-3 py-2.5 text-white no-underline hover:bg-white/5 hover:text-white">
                        <span className="block text-sm font-semibold">{t.name}</span>
                        <span className="mt-0.5 block text-xs text-[#9AA6B8]">{t.sub}</span>
                      </Link>
                    ))}
                    <Link href="/industries" className="col-span-2 mt-1 block border-t border-white/10 px-3 py-2.5 text-[13px] font-semibold text-accent-2 no-underline">
                      View all industries →
                    </Link>
                  </div>
                </div>
              )}
            </div>
            {LINKS.slice(1).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`px-3 py-2.5 text-sm font-medium no-underline ${active(l.href) ? "text-white" : "text-[#B5BFCE] hover:text-white"}`}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="hidden items-center gap-2 lg:flex">
            <a href={`tel:${SITE.salesTel}`} className="flex items-center gap-1.5 px-2 py-2.5 text-sm font-semibold whitespace-nowrap text-white no-underline hover:text-white" aria-label={`Call sales at ${SITE.salesPhone}`}>
              <Phone size={14} className="text-accent-2" aria-hidden="true" />
              <span className="hidden xl:inline">{SITE.salesPhone}</span>
              <span className="xl:hidden">Call</span>
            </a>
            <Link href="/login" className="px-3.5 py-2.5 text-sm font-medium text-[#B5BFCE] no-underline hover:text-white">
              Login
            </Link>
            <Link href="/book-a-demo" className="inline-flex min-h-10 items-center rounded-lg bg-cta px-4 text-sm font-semibold text-white no-underline hover:bg-cta-hover hover:text-white">
              Book a Demo
            </Link>
          </div>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white lg:hidden"
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? "Close menu" : "Open menu"}
            onClick={() => setMenu((v) => !v)}
          >
            {menu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {menu && (
        <div id="mobile-menu" className="fixed inset-x-0 top-[68px] bottom-0 z-40 overflow-y-auto bg-ink px-5 pt-4 pb-32 lg:hidden">
          {[{ href: "/how-it-works", label: "How It Works" }].map((l) => (
            <Link key={l.href} href={l.href} className="block border-b border-white/10 px-1 py-4 text-lg font-semibold text-white no-underline">
              {l.label}
            </Link>
          ))}
          <div className="px-1 pt-4 pb-2 font-mono text-[11px] font-semibold tracking-[0.1em] text-accent-2">INDUSTRIES</div>
          <div className="grid grid-cols-2 gap-1 border-b border-white/10 pb-3">
            {TRADE_NAV.map((t) => (
              <Link key={t.slug} href={tradeHref(t.slug)} className="block px-1 py-3 text-[15px] text-[#D0D7E2] no-underline">
                {t.name}
              </Link>
            ))}
          </div>
          {[...LINKS.slice(1), { href: "/live-demo", label: "Live AI Demo" }].map((l) => (
            <Link key={l.href} href={l.href} className="block border-b border-white/10 px-1 py-4 text-lg font-semibold text-white no-underline">
              {l.label}
            </Link>
          ))}
          <a href={`tel:${SITE.salesTel}`} className="block border-b border-white/10 px-1 py-4 text-lg font-semibold text-white no-underline">
            Call sales · {SITE.salesPhone}
          </a>
          <Link href="/login" className="block px-1 py-4 text-base text-[#B5BFCE] no-underline">
            Login
          </Link>
        </div>
      )}

      <div className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-white/10 bg-ink/95 px-3 py-2.5 lg:hidden">
        <Link href="/live-demo" className="flex min-h-12 flex-1 items-center justify-center rounded-lg border border-white/25 text-sm font-semibold text-white no-underline">
          See the AI demo
        </Link>
        <Link href="/book-a-demo" className="flex min-h-12 flex-1 items-center justify-center rounded-lg bg-cta text-sm font-semibold text-white no-underline">
          Book a Demo
        </Link>
      </div>
    </>
  );
}
