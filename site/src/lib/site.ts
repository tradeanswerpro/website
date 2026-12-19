export const SITE = {
  name: "Jobline",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  description:
    "Missed-revenue recovery for home-service contractors. Jobline answers, qualifies and books your calls 24/7 — turning missed calls into booked jobs.",
  // Reserved fictional numbers (555-01xx). Replace before launch.
  demoPhone: "(512) 555-0142",
  salesPhone: "(512) 555-0148",
  salesTel: "+15125550148",
  email: "hello@[yourdomain].com",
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
