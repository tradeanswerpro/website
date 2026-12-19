"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SCENARIOS } from "@/lib/demo";
import { SITE } from "@/lib/site";

type Key = keyof typeof SCENARIOS;
const STEP_NAMES = ["Answer", "Understand", "Collect details", "Qualify", "Check availability", "Book", "Escalate"];

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setR(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return r;
}

export function DemoSim({ scenario, only }: { scenario?: Key; only?: readonly Key[] }) {
  const keys = (only ?? ["hvac", "plumbing", "electrical", "roofing"]) as Key[];
  const [key, setKey] = useState<Key>(scenario ?? keys[0]);
  const [idx, setIdx] = useState(99);
  const [playing, setPlaying] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const reduced = useReducedMotion();
  const sc = SCENARIOS[key];

  const stop = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };
  useEffect(() => stop, []);
  useEffect(() => {
    if (reduced) {
      stop();
      setPlaying(false);
      setIdx(99);
    }
  }, [reduced]);

  const run = (k: Key) => {
    stop();
    setKey(k);
    if (reduced) {
      setIdx(99);
      setPlaying(false);
      return;
    }
    const total = SCENARIOS[k].lines.length;
    let i = 1;
    setIdx(1);
    setPlaying(true);
    timer.current = setInterval(() => {
      i += 1;
      if (i >= total) {
        stop();
        setIdx(99);
        setPlaying(false);
      } else setIdx(i);
    }, 1200);
  };

  const shown = sc.lines.slice(0, idx);
  const done = idx >= sc.lines.length;
  const reached = Math.max(0, ...shown.map((l) => l[2] as number));
  const used = new Set(sc.lines.map((l) => l[2] as number));
  const esc = sc.out[0] === "escalated";
  const secs = Math.min(shown.length * 9, 120);
  const fmtT = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.demoPhone);
      setCopied("✓ Copied");
      setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied("Copy blocked — select it");
    }
  };

  return (
    <div className="flex flex-wrap gap-5 text-white">
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
        <div className="rounded-xl border border-white/10 bg-ink-2 p-6">
          {SITE.demoLineLive ? (
            <>
              <div className="inline-flex items-center gap-2 rounded border border-ok/35 bg-ok/10 px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-ok">
                <span className="h-1.5 w-1.5 animate-blink rounded-full bg-ok" aria-hidden="true" /> LIVE DEMO LINE · 24/7
              </div>
              <div className="mt-[18px] text-[13px] text-[#9AA6B8]">Call the AI receptionist now</div>
              <div className="mt-1 flex flex-wrap items-center gap-2.5">
                <a href={`tel:${SITE.demoTel}`} className="font-mono text-[clamp(24px,2.6vw,30px)] font-bold text-white no-underline hover:text-accent-2">
                  {SITE.demoPhone}
                </a>
                <button type="button" onClick={copy} aria-live="polite" className="min-h-11 rounded-lg border border-white/20 bg-white/5 px-3.5 text-[13px] font-semibold hover:border-accent-2">
                  {copied ?? "Copy number"}
                </button>
              </div>
              <div className="mt-4 border-t border-white/10 pt-4">
                <div className="font-mono text-[11px] font-semibold tracking-[0.1em] text-accent-2">THE TWO-CALL TEST</div>
                <ol className="mt-2.5 list-decimal pl-[18px] text-[13px] leading-relaxed text-[#C3CCDA]">
                  <li>Call and ask to book a job in your trade.</li>
                  <li>Call back from the same phone. It should recognize you and your appointment.</li>
                </ol>
              </div>
            </>
          ) : (
            <>
              <div className="inline-flex rounded border border-warn/35 bg-warn/15 px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-warn">SIMULATED CALLS</div>
              <p className="mt-4 text-[15px] leading-relaxed text-[#C3CCDA]">
                These are scripted walk-throughs of real call flows: what the caller says, what the AI asks, and what lands in your system.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#C3CCDA]">Want to hear it on a scenario from your own shop? We&apos;ll run it live on your demo call.</p>
              <Link href="/book-a-demo" className="btn-primary mt-5 self-start">
                BOOK A LIVE WALKTHROUGH
              </Link>
            </>
          )}
        </div>
        <div className="rounded-xl border border-white/10 bg-ink-2 p-5">
          <div className="mb-3 font-mono text-[11px] font-semibold tracking-[0.12em] text-accent-2">PICK A SCENARIO</div>
          <div className="flex flex-col gap-1.5" role="group" aria-label="Call scenarios">
            {keys.map((k) => {
              const on = k === key;
              return (
                <button
                  key={k}
                  type="button"
                  aria-pressed={on}
                  onClick={() => run(k)}
                  className={`flex min-h-11 flex-col gap-0.5 rounded-lg border px-3.5 py-3 text-left ${on ? "border-accent-2/50 bg-accent/15" : "border-white/10 hover:border-white/25"}`}
                >
                  <span className={`font-mono text-[10px] font-semibold tracking-[0.1em] ${on ? "text-accent-2" : "text-[#8693A8]"}`}>{SCENARIOS[k].label}</span>
                  <span className="text-sm leading-snug">“{SCENARIOS[k].prompt}”</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-[2_1_520px] flex-col overflow-hidden rounded-xl border border-white/10 bg-ink-2">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-[18px] py-3.5">
          <div className="flex items-center gap-2.5">
            <span className={`h-2 w-2 rounded-full ${playing ? "bg-ok" : "bg-[#8693A8]"}`} />
            <span className="text-sm font-semibold">
              {sc.caller} · {sc.label.split(" ·")[0]}
            </span>
            <span className="font-mono text-xs text-[#8693A8]">{fmtT(secs)}</span>
          </div>
          <button type="button" onClick={() => run(key)} className="min-h-10 rounded-lg bg-cta px-3.5 text-[13px] font-semibold">
            {playing ? "Playing…" : done ? "↻ Replay call" : "▶ Play call"}
          </button>
        </div>
        <ol className="flex flex-wrap gap-1.5 border-b border-white/10 px-[18px] py-3" aria-label="Call steps">
          {STEP_NAMES.map((label, i) => {
            const n = i + 1;
            const has = used.has(n);
            const live = has && shown.some((l) => l[2] === n);
            const cur = live && n === reached && !done;
            return (
              <li
                key={label}
                className={`flex items-center gap-1.5 rounded-md border px-2 py-1.5 text-xs font-semibold ${
                  cur ? "border-accent-2/40 bg-cta text-white" : live ? "border-accent-2/40 bg-accent/15 text-white" : has ? "border-white/10 text-[#9AA6B8]" : "border-white/5 text-[#7F8BA0]"
                }`}
              >
                <span className="font-mono text-[10px]">0{n}</span>
                {has ? label : `${label} · n/a`}
              </li>
            );
          })}
        </ol>
        <div className="flex min-h-[340px] flex-1 flex-col gap-3 p-[18px]">
          {shown.map((l, i) => {
            const who = l[0];
            return (
              <div key={`${key}-${i}`} className={`flex animate-rise flex-col ${who === "c" ? "items-end" : "items-start"}`}>
                <span className="mb-1 font-mono text-[10px] font-semibold tracking-[0.1em] text-[#7F8BA0]">
                  {who === "ai" ? "JOBLINE AI" : who === "c" ? sc.caller.toUpperCase() : "SYSTEM"}
                </span>
                <div
                  className={`max-w-[82%] rounded-lg border px-3 py-2.5 text-sm leading-normal ${
                    who === "ai" ? "border-transparent bg-white/5 text-[#E6EBF3]" : who === "c" ? "border-transparent bg-accent/25 text-[#E6EBF3]" : "border-warn/35 bg-warn/10 text-[#FCD34D]"
                  }`}
                >
                  {l[1]}
                </div>
              </div>
            );
          })}
        </div>
        {done && (
          <div className={`mx-[18px] mb-[18px] rounded-[10px] border p-4 ${esc ? "border-warn/40 bg-warn/[0.08]" : "border-ok/35 bg-ok/[0.08]"}`}>
            <div className="flex flex-wrap justify-between gap-3">
              <span className={`font-mono text-xs font-bold tracking-[0.08em] ${esc ? "text-warn" : "text-ok"}`}>{esc ? "⚠ ESCALATED TO A HUMAN" : "✓ JOB BOOKED"}</span>
              <span className="font-mono text-[11px] text-[#8693A8]">SIMULATED OUTCOME</span>
            </div>
            <div className="mt-2 font-bold">{sc.out[1]}</div>
            <ul className="mt-2.5 list-disc pl-[18px] text-[13px] leading-relaxed text-[#C3CCDA]">
              {sc.out[2].map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="mt-3.5 flex flex-wrap gap-2.5">
              <div className="grid flex-[1_1_220px] grid-cols-2 gap-1.5">
                {[
                  ["Answered", "1st ring"],
                  ["Time to outcome", fmtT(sc.lines.length * 9)],
                  ["Details captured", `${sc.wb.length} of ${sc.wb.length}`],
                  ["Outcome", esc ? `Human in ${key === "plumbing" ? "18s" : "6 min"}` : "Booked"],
                ].map(([l, v]) => (
                  <div key={l} className="rounded-lg bg-white/5 p-2.5">
                    <div className="text-[11px] text-[#9AA6B8]">{l}</div>
                    <div className="mt-1 font-mono text-sm font-bold">{v}</div>
                  </div>
                ))}
              </div>
              <div className="flex-[1.3_1_260px] rounded-lg bg-paper p-3 text-text">
                <div className="flex justify-between font-mono text-[10px] font-semibold tracking-[0.08em] text-muted">
                  <span>WRITTEN TO YOUR SYSTEM</span>
                  <span>JOB RECORD</span>
                </div>
                <dl className="mt-2 grid grid-cols-[78px_1fr] gap-x-2.5 gap-y-1 text-xs">
                  {sc.wb.map(([k, v]) => (
                    <div key={k} className="contents">
                      <dt className="text-muted">{k}</dt>
                      <dd className="font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
