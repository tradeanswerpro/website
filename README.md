# Jobline website (working name)

Marketing website for a missed-revenue recovery and AI appointment-booking service for home-service contractors (HVAC, plumbing, electrical, roofing, garage doors, pest control, landscaping, restoration).

## Repo layout

| Path | What it is |
| --- | --- |
| `site/` | The production website: Next.js (App Router) + React + TypeScript + Tailwind CSS 4, exported as static HTML. |
| `wrangler.jsonc` | Cloudflare Workers config. Builds `site/` and publishes `site/out` as static assets. |
| `*.dc.html`, `canvas.json` | The original design, from Claude's Design canvas ([live canvas](https://claude.ai/artifact/Q2gn44HL5Ku4PC6NcGKUJT)). Reference only — these render only inside the canvas. |

## Develop

```bash
cd site
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to site/out
npm run lint       # type-check
```

## Deploy (Cloudflare Workers)

```bash
npx wrangler deploy
```

`wrangler.jsonc` runs `npm ci && npm run build` in `site/`, then uploads `site/out` (which contains `index.html` and `404.html`). Set `NEXT_PUBLIC_SITE_URL` to the production domain at build time so canonical URLs, Open Graph tags, `sitemap.xml` and `robots.txt` point at the right host.

## Routes

`/`, `/how-it-works`, `/live-demo`, `/roi-calculator`, `/pricing`, `/book-a-demo`, `/case-studies`, `/integrations`, `/about`, `/resources`, `/faq`, `/compare`, `/login`, `/legal`, `/industries`, and `/industries/{hvac, plumbing, electrical, roofing, garage-doors, pest-control, landscaping, restoration}`.

## Where things live in `site/src`

- `lib/site.ts` — brand name, site URL, phone numbers, trade navigation.
- `lib/industries.ts` — all copy for the 8 trade pages (headlines, scenarios, emergency playbooks, ROI defaults, FAQs).
- `lib/demo.ts` — the 8 simulated demo calls, outcomes and job-record writebacks.
- `lib/faq.ts` — the 15 general FAQs.
- `components/` — `Nav`, `Footer`, `RoiCalculator`, `DemoSim`, `Faq`, `HeroConsole`, `Dashboard`, `CallFlow`, `PricingTools`, `BookDemoForm`, and others.

## Before launch

- **Brand:** "Jobline" and the logo mark are placeholders.
- **Site URL:** set `NEXT_PUBLIC_SITE_URL` (defaults to `https://example.com`).
- **Phone numbers:** (512) 555-0142 (demo line) and (512) 555-0148 (sales) are reserved fictional numbers — `lib/site.ts`.
- **Demo:** the call demo is a labelled simulation until a telephony/voice provider is connected.
- **Forms:** Book a Demo, the calculator's estimate form and Login validate in the browser only. Connect them to a CRM / email / auth provider (a Cloudflare Worker route or a form service), and add the follow-up sequence.
- **Calendar:** the demo slot picker is a placeholder. Connect Calendly, Google Calendar or HubSpot Meetings.
- **Integrations:** all are labelled "Planned". Update status only once each is built and verified.
- **Case studies and dashboard:** all figures are sample/demo data. Replace with approved customer evidence.
- **Pricing and promises:** tiers, allowances, overages, 48-hour setup, the example pilot target (10 booked jobs in 30 days), "no charge for calls the AI couldn't handle" and the human-backup add-on are proposed. Confirm each is operationally true.
- **Legal:** Privacy, Terms and the FAQ's security answer are drafts for counsel.
