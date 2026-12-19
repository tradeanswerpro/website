# Jobline website (working name)

Marketing website for a missed-revenue recovery and AI appointment-booking service for home-service contractors (HVAC, plumbing, electrical, roofing, garage doors, pest control, landscaping, restoration).

Live design canvas: https://claude.ai/artifact/Q2gn44HL5Ku4PC6NcGKUJT

## What is in this repo

This repo holds the source of a working, clickable design built in Claude's Design canvas. It is **not yet a deployable Next.js app**.

- Each `*.dc.html` file is one page or one shared component, in the canvas's Design Component format (HTML markup + a small `class Component extends DCLogic` script).
- They load `./support.js`, the canvas runtime, which is not in this repo. They render inside the canvas, or via **Share › Export › HTML** from the canvas.
- `canvas.json` lists every artboard, its canvas page and its position.

Treat these files as the design and copy source of truth for the production build.

### Pages

| File | Page |
| --- | --- |
| `Main.dc.html` | Homepage |
| `HowItWorks.dc.html` | How It Works |
| `LiveDemo.dc.html` | Live AI Demo (simulated) |
| `ROI.dc.html` | ROI Calculator |
| `Pricing.dc.html` | Pricing + pilot terms |
| `BookDemo.dc.html` | Book a Demo (2-step form + slot picker) |
| `CaseStudies.dc.html` | Case Studies (sample layouts) |
| `Integrations.dc.html` | Integrations + field mapping |
| `About.dc.html`, `Resources.dc.html`, `FAQ.dc.html` | Company and content pages |
| `Compare.dc.html` | Comparison template for `/compare/[alternative]` |
| `Login.dc.html`, `Legal.dc.html` | Login placeholder, Privacy & Terms outline |
| `Industries.dc.html` | Industries hub |
| `HVAC`, `Plumbing`, `Electrical`, `Roofing`, `GarageDoors`, `PestControl`, `Landscaping`, `Restoration` `.dc.html` | Trade pages (thin wrappers around `IndustryPage`) |

### Shared components

| File | Purpose |
| --- | --- |
| `Nav.dc.html` | Sticky nav, Industries dropdown, mobile menu, mobile sticky CTA bar |
| `Footer.dc.html` | Footer |
| `RoiCalculator.dc.html` | Missed-call revenue calculator + estimate capture form |
| `DemoSim.dc.html` | Simulated call demo: 8 scenarios, step tracker, scorecard, job-record writeback |
| `Faq.dc.html` | Accessible accordion (default 15 questions, or pass `items`) |
| `IndustryPage.dc.html` | Data-driven trade page: all 8 trades' copy, scenarios, emergency playbooks, FAQs |

## Before launch

- **Brand:** "Jobline" and the logo mark are placeholders.
- **Phone numbers:** (512) 555-0142 (demo line) and (512) 555-0148 (sales) are reserved fictional numbers.
- **Demo:** the call demo is a labelled simulation until a telephony/voice provider is connected.
- **Forms:** the Book a Demo form and the calculator's estimate form validate in the browser only. Connect them to a CRM / email service and add the follow-up sequence.
- **Calendar:** the demo slot picker is a placeholder. Connect Calendly, Google Calendar or HubSpot Meetings.
- **Integrations:** all are labelled "Planned". Update status only once each is built and verified.
- **Case studies and dashboard:** all figures are sample/demo data. Replace with approved customer evidence.
- **Pricing and promises:** tiers, allowances, overages, 48-hour setup, the example pilot target (10 booked jobs in 30 days), "no charge for calls the AI couldn't handle" and the human-backup add-on are proposed. Confirm each is operationally true.
- **Legal:** Privacy, Terms and the FAQ's security answer are drafts for counsel.
- **SEO (production build):** per-page titles and meta descriptions are set in each file's `<head>`. Add canonical URLs, Open Graph tags, `sitemap.xml`, `robots.txt`, and Organization + SoftwareApplication JSON-LD.
