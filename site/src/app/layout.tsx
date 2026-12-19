import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Jobline — Missed-Call Recovery & AI Booking for Home-Service Contractors",
    template: "%s | Jobline",
  },
  description: SITE.description,
  openGraph: { type: "website", siteName: "Jobline", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#080D18" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: "Jobline", url: SITE.url, description: SITE.description },
    {
      "@type": "SoftwareApplication",
      name: "Jobline",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "AI call answering, missed-call recovery and appointment booking for HVAC, plumbing, electrical, roofing and other home-service contractors.",
      offers: { "@type": "AggregateOffer", lowPrice: "199", priceCurrency: "USD" },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
