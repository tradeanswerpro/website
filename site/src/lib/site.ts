export const SITE = {
  name: "Jobline",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  description:
    "Missed-revenue recovery for home-service contractors. Jobline answers, qualifies and books your calls 24/7 — turning missed calls into booked jobs.",
  // Reserved fictional numbers (555-01xx). Replace before launch.
  demoPhone: "(512) 555-0142",
  demoTel: "+15125550142",
  // White-labeled HighLevel app where customers sign in (e.g. https://app.yourdomain.com).
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "",
  // HighLevel booking calendar widget URL for demo scheduling
  // (e.g. https://api.leadconnectorhq.com/widget/booking/XXXX). Its host must be
  // allowed in frame-src in public/_headers.
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
  // Set NEXT_PUBLIC_DEMO_LINE_LIVE=true once the demo number reaches the live AI.
  demoLineLive: process.env.NEXT_PUBLIC_DEMO_LINE_LIVE === "true",
  salesPhone: "(512) 555-0148",
  salesTel: "+15125550148",
  // Public contact email; shown in the footer only when set at build time.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
};

export type TradeKey =
  | "hvac"
  | "plumbing"
  | "electrical"
  | "roofing"
  | "garage"
  | "pest"
  | "landscaping"
  | "restoration";

export const TRADE_NAV: { key: TradeKey; slug: string; name: string; sub: string }[] = [
  { key: "hvac", slug: "hvac", name: "HVAC", sub: "Peak-season overflow" },
  { key: "plumbing", slug: "plumbing", name: "Plumbing", sub: "Emergency triage" },
  { key: "electrical", slug: "electrical", name: "Electrical", sub: "Safety-first routing" },
  { key: "roofing", slug: "roofing", name: "Roofing", sub: "Storm-surge capture" },
  { key: "garage", slug: "garage-doors", name: "Garage Doors", sub: "Same-day repairs" },
  { key: "pest", slug: "pest-control", name: "Pest Control", sub: "Recurring plans" },
  { key: "landscaping", slug: "landscaping", name: "Landscaping", sub: "Quotes & contracts" },
  { key: "restoration", slug: "restoration", name: "Restoration", sub: "24/7 loss intake" },
];

export const tradeHref = (slug: string) => `/industries/${slug}`;
