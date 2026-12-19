"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { FAQ_GENERAL } from "@/lib/faq";

export type QA = { q: string; a: string };

export function Faq({ items = FAQ_GENERAL, startClosed = false }: { items?: readonly QA[]; startClosed?: boolean }) {
  const id = useId();
  const [open, setOpen] = useState(startClosed ? -1 : 0);
  return (
    <div className="border-t border-line">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <div key={it.q} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`${id}-b${i}`}
                aria-expanded={on}
                aria-controls={`${id}-p${i}`}
                onClick={() => setOpen(on ? -1 : i)}
                className="flex min-h-16 w-full items-center justify-between gap-5 px-1 py-[22px] text-left text-[17px] leading-snug font-semibold text-text"
              >
                <span>{it.q}</span>
                <span aria-hidden="true" className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line text-cta transition-transform ${on ? "rotate-45" : ""}`}>
                  <Plus size={16} />
                </span>
              </button>
            </h3>
            <div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`} hidden={!on} className="pr-12 pb-6 pl-1 text-base leading-relaxed text-[#475467]">
              {it.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
