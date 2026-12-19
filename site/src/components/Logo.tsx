import Link from "next/link";

export function Logo({ dark = true }: { dark?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Jobline home"
      className={`flex items-center gap-2.5 no-underline ${dark ? "text-white hover:text-white" : "text-text hover:text-text"}`}
    >
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="7" fill="#3978F6" />
        <path d="M8 15.5l4 4 8-10" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-lg font-extrabold tracking-[-0.02em]">Jobline</span>
    </Link>
  );
}
