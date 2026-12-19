import type { MetadataRoute } from "next";
import { SITE, TRADE_NAV, tradeHref } from "@/lib/site";

export const dynamic = "force-static";

const PAGES = ["", "/how-it-works", "/live-demo", "/roi-calculator", "/pricing", "/book-a-demo", "/case-studies", "/integrations", "/about", "/resources", "/faq", "/compare", "/industries", "/legal"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...TRADE_NAV.map((t) => tradeHref(t.slug))].map((p) => ({
    url: `${SITE.url}${p || "/"}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p.startsWith("/industries/") ? 0.8 : 0.6,
  }));
}
