"use client";

import { useEffect, useState } from "react";
import { Check, Phone } from "lucide-react";

const LINES = [
  { who: "AI RECEPTIONIST", text: "Hi, thanks for calling Lone Star Comfort. Are you looking to schedule an AC repair?", ai: true },
  { who: "MICHAEL R.", text: "Yeah — it stopped cooling this afternoon. It's 88 in the house.", ai: false },
  { who: "AI RECEPTIONIST", text: "Sorry about that. What's the service address so I can confirm we cover your area?", ai: true },
  { who: "MICHAEL R.", text: "4417 Ridgeview Drive, 78745.", ai: false },
  { who: "AI RECEPTIONIST", text: "You're in our area. I can get a tech out tomorrow, 8 to 10 AM. Want me to book that?", ai: true },
];

export function HeroConsole() {
  const [phase, setPhase] = useState(7);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let t: ReturnType<typeof setInterval> | null = null;
    const start = () => {
      if (t) clearInterval(t);
      t = null;
      if (mq.matches) return setPhase(7);
      setPhase(1);
      t = setInterval(() => setPhase((p) => (p >= 10 ? 1 : p + 1)), 1500);
    };
    start();
    mq.addEventListener("change", start);
    return () => {
      if (t) clearInterval(t);
      mq.removeEventListener("change", start);
    };
  }, []);

  const p = Math.min(phase, 7);
  const lines = LINES.slice(0, Math.min(p, 5));
  const booked = p >= 6;
  const pend = "text-[#5E6A80]";

  return (
    <div className="relative" role="img" aria-label="Jobline product interface: an incoming AC repair call handled by AI, qualified and booked as a job">
      <div className="overflow-hidden rounded-xl border border-white/10 bg-ink-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-ok" />
            <span className="font-mono text-xs font-semibold tracking-[0.06em] text-[#C3CCDA]">LIVE CALLS</span>
          </div>
          <span className="font-mono text-[11px] text-[#7F8BA0]">DEMO DATA · TUE 7:42 PM</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-[1.25fr_1fr]">
          <div className="border-white/10 p-[18px] sm:min-h-[372px] sm:border-r md:pb-[84px]">
            <div className="flex items-center gap-3 rounded-lg border border-accent-2/30 bg-accent/10 p-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent">
                <Phone size={18} aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-mono text-[10px] font-semibold tracking-[0.1em] text-accent-2">INCOMING · AFTER HOURS</div>
                <div className="mt-1 text-[15px] font-semibold">Michael R.</div>
                <div className="mt-0.5 text-xs text-[#9AA6B8]">Request: AC stopped cooling</div>
              </div>
              <span className="font-mono text-[10px] font-semibold tracking-[0.06em] text-ok">{booked ? "BOOKED" : "AI HANDLING"}</span>
            </div>
            <div className="mt-4 flex flex-col gap-2.5">
              {lines.map((l, i) => (
                <div key={i} className={`flex animate-rise flex-col ${l.ai ? "items-start" : "items-end"}`}>
                  <span className="mb-1 font-mono text-[9px] font-semibold tracking-[0.1em] text-[#7F8BA0]">{l.who}</span>
                  <div className={`max-w-[88%] rounded-lg px-3 py-2 text-[13px] leading-snug text-[#E6EBF3] ${l.ai ? "bg-white/5" : "bg-accent/30"}`}>{l.text}</div>
                </div>
              ))}
              {p > 0 && p < 5 && (
                <div className="flex gap-1 px-0.5 py-1.5" aria-hidden="true">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="h-1.5 w-1.5 animate-blink rounded-full bg-accent-2" style={{ animationDelay: `${i * 0.2}s` }} />
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-3.5 p-[18px]">
            <div>
              <div className="mb-2.5 font-mono text-[10px] font-semibold tracking-[0.1em] text-[#7F8BA0]">AI QUALIFICATION</div>
              <dl className="flex flex-col gap-1.5 text-[12.5px]">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#8E9AAF]">Service</dt>
                  <dd className={`font-semibold ${p >= 2 ? "text-[#E6EBF3]" : pend}`}>{p >= 2 ? "AC repair" : "Listening…"}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#8E9AAF]">Urgency</dt>
                  <dd className={`font-semibold ${p >= 2 ? "text-warn" : pend}`}>{p >= 2 ? "Same-day request" : "—"}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#8E9AAF]">Location</dt>
                  <dd className={`font-semibold ${p >= 4 ? "text-ok" : pend}`}>{p >= 4 ? "In service area ✓" : "—"}</dd>
                </div>
              </dl>
            </div>
            {booked && (
              <>
                <div className="animate-rise rounded-lg border border-ok/35 bg-ok/[0.08] p-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.08em] text-ok">
                    <Check size={14} strokeWidth={3} aria-hidden="true" />
                    JOB BOOKED
                  </div>
                  <div className="mt-2 text-[13px] font-semibold">Wed · 8:00–10:00 AM</div>
                  <div className="mt-0.5 text-xs text-[#9AA6B8]">AC repair · SMS confirmation sent</div>
                </div>
                <div className="flex animate-rise items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2.5">
                  <span className="text-xs text-[#9AA6B8]">Recovered lead · est. value</span>
                  <span className="font-mono text-[15px] font-bold">$420</span>
                </div>
              </>
            )}
            <div className="mt-auto">
              <div className="mb-2 font-mono text-[10px] font-semibold tracking-[0.1em] text-[#7F8BA0]">DISPATCH · WED</div>
              <div className="grid grid-cols-[34px_repeat(3,minmax(0,1fr))] gap-1 text-[10px] text-[#7F8BA0]">
                <span>8a</span>
                <span className={`rounded p-1 font-semibold text-white ${booked ? "bg-accent" : "bg-white/5"}`}>{booked ? "Michael R." : ""}</span>
                <span className="rounded bg-white/5 p-1">Tune-up</span>
                <span className="rounded bg-white/[0.04]" />
                <span>10a</span>
                <span className="rounded bg-white/5 p-1">Install</span>
                <span className="rounded bg-white/[0.04]" />
                <span className="rounded bg-white/5 p-1">Repair</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-7 -left-9 hidden w-[210px] rounded-[10px] bg-white px-4 py-3.5 text-text shadow-[0_24px_48px_-20px_rgba(0,0,0,0.6)] md:block">
        <div className="font-mono text-[10px] font-semibold tracking-[0.1em] text-muted">RECOVERED THIS WEEK</div>
        <div className="mt-1.5 text-[26px] font-extrabold tracking-[-0.02em]">{booked ? "$6,300" : "$5,880"}</div>
        <div className="mt-0.5 text-xs text-muted">14 jobs from missed calls · demo</div>
      </div>
    </div>
  );
}
