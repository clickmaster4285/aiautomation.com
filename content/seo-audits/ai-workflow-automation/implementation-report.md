# Implementation report: /services/ai-workflow-automation

**Date:** 17 December 2026
**Status:** not committed or deployed. The route stays `/services/ai-workflow-automation`.

**Only one code file changed:** `content/services/ai-workflow-automation.ts`. The BOM and LF line endings are kept. No shared components, global SEO settings, dependencies, forms or tracking were changed.

## Sections

| Section | Change |
|---|---|
| Hero | Subheading tightened: "we design, build and maintain"; adds documentation and post-launch monitoring. The START stat now reads "Free 30-minute audit of one workflow" |
| At a Glance | Added "Problems it solves" and "What you keep". Uses "AI workflow automation company" and "human-in-the-loop" once each |
| What It Delivers | One wording change: "custom AI workflows" |
| Workflows We Build | **Replaced** six one-line cards with an 8-row table (see below) |
| Worked Example (job to invoice) | Unchanged |
| By Industry | **Rewritten.** A new "where the time goes today" column per industry; the workflow column is more specific; industry links moved into the first column |
| Rules, AI or People | Unchanged (tone only) |
| Platforms | Fact fix to the n8n licence wording |
| Integration | **New.** "How AI Workflow Integration Works With Your Existing Systems": connectors, APIs and webhooks, the AI call, writing back, approvals in Slack or Teams |
| Five Questions | ROI text moved out. The diagram now sits directly under the questions |
| ROI | **New section.** Three formulas, one illustration with invented numbers, labelled as such, plus the measured-baseline rule and a link to the ROI guide |
| Process | **Merged.** The separate process text and phase-gate table are now one table with the diagram; staged switch-on moved into phase 5; links to `/about/our-process` |
| Reliability and Risk | Fact fixes to Zapier Autoreplay and Make retries |
| After Launch | Retitled "Monitoring, Support and What We Measure"; the repeated ownership paragraph was replaced with the support options |
| Three Common Mistakes | **Removed.** Each point is covered by the five questions, the Rules/AI table or Reliability |
| Cost | Factors renamed and extended: complexity, integrations, AI model requirements, data volume and processing, security and compliance, exceptions, monitoring and maintenance. Audit sentence now matches the audit page |
| Ways to Work | Audit row matches the audit page (30 minutes, one workflow). Single build is now called a pilot. Advisory row uses "workflow automation consulting" |
| Comparison | **Replaced** by "Why Choose Clickmasters as Your AI Workflow Automation Agency": six criteria compared across DIY, freelancer and Clickmasters, plus owner-confirmed company facts (founded 2022, 1,000+ projects company-wide) |
| Not a Fit | Two bullets removed because they repeated the five questions |
| Related | Added a "Common workflows by topic" line |
| FAQ | Added 3 questions (audit contents, what we need from you, tool updates). Removed 1 that the new tool-update answer covers ("What happens when a workflow fails?"). Updated the cost answer. Now 15 |
| Closing CTA | Lists what the audit covers, consistent with `/free-automation-audit` |

### The 8 workflow examples

| Example | Links to |
|---|---|
| Lead capture and CRM updates | /solutions/crm-automation |
| Automated customer follow-ups | /products/ai-marketing-automation/ai-email-automation |
| Automated invoice processing | /solutions/invoice-automation |
| Document extraction and approval | /solutions/document-automation |
| Employee onboarding | /products/ai-hr-recruitment/ai-hr-automation |
| Customer support triage | /solutions/customer-support-automation |
| Reporting and business intelligence | /services/ai-reporting-automation |
| E-commerce order processing | /products/ai-ecommerce-automation/ai-order-processing-automation |

Every row is labelled as an illustration of a typical build, not a client result.

## Size

| | Before | After |
|---|---|---|
| Words of copy in the source file | ~5,260 | ~6,390 (+22%) |
| H2s in the HTML | 23 | 23 |
| Body sections | 18 | 18 |
| Unique internal links in body | 37 | 48 |
| FAQs | 13 | 15 |

The added words come from the new structured examples, industry problems, integration section, ROI section and three FAQs. Two sections, two bullets and one FAQ were removed to keep the total down.

## Metadata

| Field | Before | After |
|---|---|---|
| Title | AI Workflow Automation Services \| Clickmasters | Unchanged. The suggested "\| ClickMasters" was not used; the site's visible brand is "Clickmasters" |
| Meta description | "…we design, build and run workflows across your apps…" (150 characters) | "AI workflow automation services: we map, build and monitor custom workflows across your apps on Zapier, Make, n8n or code, with AI steps and human approval." (156 characters) |
| Keywords field | Included Zapier/Make/n8n phrases | Primary plus agency, company, business workflow services, human-in-the-loop and consulting. Docs-intent "custom workflow automation" removed |
| Canonical, OG image | Correct | Unchanged |

## Schema

No code change. The FAQPage now has 15 questions, all visible on the page, with no markdown in the answers. Service and BreadcrumbList are unchanged. There are two JSON-LD blocks and no duplicate `@id`s.

## Internal links

All 49 internal links in the body (including the hero CTAs) return 200, are indexable, and any `#fragment` exists on the target.

**Added:**
- /solutions/crm-automation
- /solutions/invoice-automation
- /solutions/marketing-automation
- /products/ai-marketing-automation/ai-email-automation
- /products/ai-hr-recruitment/ai-hr-automation
- /products/ai-ecommerce-automation/ai-order-processing-automation
- /products/ai-sales-crm/ai-crm-software
- /products/ai-finance-accounting
- /products/general-ai-automation/ai-integration-services
- /solutions/ai-agents
- /about/our-process
- /about/why-clickmasters

**Removed with the cards:** /services/ai-lead-generation and /services/data-and-integration as card targets. /services/data-and-integration is still linked under Related.

## Facts re-verified on primary sources

All were re-checked on 17 December 2026; the evidence is in `evidence/fact-check-2026-12-17.md`.

| Claim | Result |
|---|---|
| Zapier task billing; polling intervals (Free 15 min, Professional 2, Team and Enterprise 1) | Correct |
| Zapier Autoreplay: 5 retries over about 10.5 hours | Correct, but it is available only on paid plans and must be switched on. **Wording fixed** |
| Make credits since 27 August 2025; AI module costs | Correct |
| Make automatic retries | **Was wrong.** Retries happen only when storing incomplete executions is switched on, and that is off by default. Covers rate-limit, connection and module-timeout errors, 8 times over about 8 hours. **Fixed** |
| n8n Community free; per-execution billing | Correct |
| n8n Sustainable Use License | Needed "or personal" use. **Fixed** |
| OpenAI Structured Outputs (August 2024); Anthropic structured outputs generally available 4 February 2026 | Correct |
| OWASP Top 10 for LLM Applications 2026: LLM01 prompt injection, LLM03 excessive agency, LLM10 improper output handling | Correct. "August 2026" kept, because OWASP gives 3 and 4 August in different places |
| Integration capability (vendor developer docs) | Confirmed: Gmail, Google Sheets, Slack, Microsoft Teams (Graph), Shopify (webhooks), Airtable (Web API), HubSpot (webhooks) |
| QuickBooks and Xero integration | Intuit's and Xero's developer pages returned no readable text. QuickBooks was confirmed through Make's integration page and Xero through Zapier's app page |

## Unused files

These are the old "mistakes" diagram, no longer referenced in code. They were not deleted; your call:
- `public/images/services/ai-workflow-automation/failure-modes.webp`
- `failure-modes-960.webp`, `failure-modes-1920.webp` and `failure-modes-2560.webp` in the same folder

## Tests

| Test | Result |
|---|---|
| `tsc --noEmit` | Pass |
| ESLint on the content file | Pass |
| `next build` (production) | Pass: 387 pages, no errors or warnings; the route is static (SSG) |
| Render on the dev server | 200; one H1; title and meta correct |
| Internal link check (49 hrefs) | 0 broken, 0 noindex, 0 missing fragments |
| Schema parse and FAQ match | Pass |
| Headless Chrome at 390, 820 and 1440 px | 0 console errors; no horizontal page scroll. Screenshots of the changed sections were checked |
| Lighthouse 12 on the local production build, mobile (2 runs) | Performance 60–62; LCP 4.6–5.0 s; TBT ~900 ms; CLS 0; accessibility 97; best practices 79; SEO 100 |
| Lighthouse 12, desktop (2 runs) | Performance 81–88; LCP 0.9 s; TBT 280–410 ms; CLS 0; accessibility 93; SEO 100 |
| Form submission | Not changed and not submitted. A test send would create a real lead in the CRM |

Performance was **not** improved and no improvement is claimed:
- **Different setup:** the before figures came from the live CDN and the after figures from a local server, so they are not comparable.
- **The page got heavier:** DOM grew from about 3,026 to 3,237 elements, and HTML from 454 KB to 509 KB (76 KB gzipped), because of the added tables.

## Fixes made during verification

- The ROI formula cards showed a stray "=" sign, and an italic label showed literal asterisks, because the renderer does not support single-asterisk italics. Both were reworded.
- The five-questions diagram had ended up below the ROI text. ROI was moved into its own section.
- Two dark sections ended up next to each other. Tones were re-balanced.
