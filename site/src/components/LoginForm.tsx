"use client";

import Link from "next/link";
import { useState } from "react";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <div className="rounded-[14px] bg-white p-9 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
      <h1 className="text-[26px] font-extrabold tracking-[-0.02em]">Sign in to Jobline</h1>
      <p className="mt-2 mb-6 text-[15px] text-muted">Review calls, bookings and recovered revenue.</p>
      {!sent ? (
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) setErr("Enter a valid email address.");
            else setSent(true);
          }}
          className="flex flex-col gap-3.5"
        >
          <div>
            <label htmlFor="lg-email" className="mb-1.5 block text-sm font-semibold">
              Work email
            </label>
            <input
              id="lg-email"
              type="email"
              autoComplete="email"
              value={email}
              aria-invalid={!!err}
              aria-describedby="lg-e"
              onChange={(e) => {
                setEmail(e.target.value);
                setErr("");
              }}
              className={`field ${err ? "border-[#D92D20]" : "border-[#CFD7E3]"}`}
            />
            <div id="lg-e" className="mt-1 text-[13px] text-[#B42318]">
              {err}
            </div>
          </div>
          <button type="submit" className="min-h-[50px] rounded-lg bg-cta text-sm font-bold text-white hover:bg-cta-hover">
            Email me a sign-in link
          </button>
        </form>
      ) : (
        <div role="status" className="rounded-[10px] border border-[#F8D9A0] bg-[#FFF8EB] p-4 text-sm leading-relaxed text-[#7A3E00]">
          <strong>Customer portal not connected yet.</strong> In production, a sign-in link would be sent to {email}. Connect your auth provider to enable this.
        </div>
      )}
      <p className="mt-[22px] text-sm text-muted">
        Not a customer yet? <Link href="/book-a-demo">Book a demo</Link>
      </p>
    </div>
  );
}
