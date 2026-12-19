# Jobline website (working name)

Marketing website for a missed-revenue recovery and AI appointment-booking service for home-service contractors (HVAC, plumbing, electrical, roofing, garage doors, pest control, landscaping, restoration).

## Repo layout

| Path | What it is |
| --- | --- |
| `site/` | The production website: Next.js (App Router) + React + TypeScript + Tailwind CSS 4, exported as static HTML. |
| `worker/` | Cloudflare Worker: `POST /api/lead` (validated, rate-limited lead capture forwarded to a webhook) and `GET /api/health`; everything else is served from `site/out`. |
| `wrangler.jsonc` | Cloudflare Workers config. Builds `site/`, serves `site/out`, runs the Worker for `/api/*`. |
| `*.dc.html`, `canvas.json` | The original design, from Claude's Design canvas ([live canvas](https://claude.ai/artifact/Q2gn44HL5Ku4PC6NcGKUJT)). Reference only — these render only inside the canvas. |

## Develop

```bash
cd site
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to site/out
npm run lint       # type-check
npm test           # Worker/API unit tests (Node 22+)
```

Full stack locally (site + API): build, put `LEAD_WEBHOOK_URL=...` in a git-ignored `.dev.vars` at the repo root, then `npx wrangler dev` from the repo root. Under `next dev` alone the forms show their "couldn't send" fallback because `/api/lead` doesn't exist there.

## Deploy (Cloudflare Workers)

```bash
npx wrangler deploy
```

`wrangler.jsonc` runs `npm ci && npm run build` in `site/`, then deploys the Worker and uploads `site/out`. Before the first deploy:

```bash
npx wrangler secret put LEAD_WEBHOOK_URL      # where leads are POSTed as JSON (Zapier/Make/n8n/CRM webhook)
```

```bash
npx wrangler secret put LEAD_WEBHOOK_SECRET   # optional; sent as Authorization: Bearer
```

Without `LEAD_WEBHOOK_URL` the API returns 503 and the forms tell visitors to call instead, so no lead is silently lost. Security headers (CSP, HSTS, etc.) and long-term caching for `/_next/static` come from `site/public/_headers`. Set `NEXT_PUBLIC_SITE_URL` to the production domain at build time so canonical URLs, Open Graph tags, `sitemap.xml` and `robots.txt` point at the right host.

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
- **Forms:** Book a Demo (details + requested time) and the calculator's estimate form post to `/api/lead`; set `LEAD_WEBHOOK_URL` and add the follow-up sequence on the receiving side. Login still has no auth provider (it says so on submit).
- **Calendar:** the demo slot picker is a placeholder. Connect Calendly, Google Calendar or HubSpot Meetings.
- **Integrations:** all are labelled "Planned". Update status only once each is built and verified.
- **Case studies and dashboard:** all figures are sample/demo data. Replace with approved customer evidence.
- **Pricing and promises:** tiers, allowances, overages, 48-hour setup, the example pilot target (10 booked jobs in 30 days), "no charge for calls the AI couldn't handle" and the human-backup add-on are proposed. Confirm each is operationally true.
- **Contact email / team:** set `NEXT_PUBLIC_CONTACT_EMAIL` to show an email in the footer. The About page has no team section until real names and photos exist; case-study cards are labelled typical scenarios until approved customer results are available.
- **Legal:** Privacy, Terms and the FAQ's security answer are drafts for counsel.
