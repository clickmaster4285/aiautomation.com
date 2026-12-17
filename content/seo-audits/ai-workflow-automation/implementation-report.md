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

---

## Round 2: full re-audit (17 December 2026)

An independent review was run against the page as it stood after round 1. Its full findings are in `evidence/independent-audit-2026-12-17.md`. This round fixed every finding that needed no owner input and no site-wide redesign.

### Changes to this page

| Area | Change |
|---|---|
| Promises that contradicted each other | The FAQ said the free audit ranks all candidates. It now says the audit looks at the workflow you bring, as the rest of the page does. The Follow-ups row now says a person approves each AI draft before it sends. The Reporting row now says the report owner reads the AI summary first, and that figures come from rules, not the model. |
| Five questions | Previously only inside the diagram image. Now a visible numbered list with H3s. |
| Section order | Cost, Ways to work and Why choose now come before Process, so price and fit are read before method. Tones re-balanced. The "Three Common Mistakes" section was removed: its points repeated Reliability & risk and Not a fit. |
| ROI | H2 renamed "How We Estimate the Return Before You Commit". The section now links to the free audit. |
| Sources | A dated sources line (checked 17 December 2026) closes Reliability & risk. It has 11 links to Zapier, Make, n8n, OpenAI, Anthropic and OWASP primary pages. All 11 returned 200. |
| Make | Wording now says "Since August 2025 Make bills in credits". The automatic-retry claim links to Make's own page, which says the retry is off by default. |
| n8n license | Reworded to "running the workflows of your own business on it is internal use". |
| Duplicates | Create steps now look the record up by ID first, so a retry updates the record instead of creating a duplicate. |
| Copy | Hero subheading shortened. Repeated words and absolute claims removed. The cost answer, the markets FAQ and the data-safety FAQ were trimmed. Weak link text replaced ("see our development process"). |
| Related rail | Three related-solution links pointed at noindexed `for-*` pages and were rendered as plain text. In `lib/internal-links.ts`, for this page only, they were replaced with /solutions/business-process-automation, /solutions/document-automation and /solutions/invoice-automation. The product link to ai-employee-management-software was replaced with ai-integration-services. |
| Metadata | Added og:image as a 1200×630 JPEG (`og.jpg`, 36 KB; the WebP was kept) and og:image:alt. |
| Schema | Service node: `@id`, `serviceType` and `areaServed` (United States, United Kingdom, Pakistan as Country). New WebPage node with `dateModified` 2026-12-17, `isPartOf` the website and `mainEntity` the service. All new fields are optional, so other pages are unchanged. |
| Mobile CTA | On mobile the page is about 52,000 px tall, and there was no CTA between about 3,900 px and 36,800 px. `PillarMobileCta` adds a bottom bar below the `lg` breakpoint. It appears after the hero and hides again at the FAQ and closing CTA. The button is white with ink text, because white on brand red would be 4.04:1. |

### Changes outside this page (state these before deploying)

- **`components/pillar/PillarPage.tsx` and `PillarMobileCta.tsx`:** the mobile bar appears on **every pillar service page**, not only this one. It uses each page's own CTA link and falls back to /free-automation-audit.
- **`components/contact/pageContact.tsx`:** this component is shared by /contact and /free-automation-audit. The audit card said "map your processes and tell you the highest-ROI place to start no obligation" (punctuation missing, and broader than what the service page promises). It now says "map one of your workflows and tell you where to start: no obligation, no sales pitch."
- **`content/type.ts`, `lib/hub-seo.ts`, `components/seo/HubJsonLd.tsx`, `app/services/[serviceSlug]/page.tsx`:** new optional fields (`ogImageAlt`, `schema`, `lastReviewed`). Pages that do not set them render as before.

### Review findings declined, and why

| Finding | Reason |
|---|---|
| Schema says "ClickMasters", the page says "Clickmasters" | `brandName` in `lib/company-facts.ts` is deliberate. |
| Card titles render as H3s | Global `PillarProse` design; changing it would affect every pillar page. |
| Each table is in the HTML twice (desktop and mobile) | Global `PillarTable` template. |
| Marquee is aria-hidden | Intended: it is decorative and its content is repeated elsewhere. |
| Related card opacity, nav CTA wording | Global components. |
| Table captions | Would need a change to the shared table component. |
| Hero form copy and the required phone field | Shared form wired to the CRM; not changed under the "do not break forms" rule. |
| Zapier "Professional" plan name | That is Zapier's own name for the plan. |
| `hasOfferCatalog` on the Service | No published prices or packages to describe; adding one would be invented. |

### Tests (round 2)

| Test | Result |
|---|---|
| `tsc --noEmit`, ESLint on all changed files | Pass |
| `next build` | Pass: 387 pages, no errors or warnings; route static |
| Internal links in `<main>` (49 hrefs) | 0 broken, 0 noindex, 0 missing fragments |
| External source links (11) | All 200 |
| Head | Title, meta, canonical, og:image (.jpg 1200×630), og:image:alt, twitter:image correct |
| Schema | 4 nodes with `@id`, 0 duplicates; Service has serviceType and areaServed; WebPage dateModified 2026-12-17; FAQPage has 15 questions, no markdown |
| Headless Chrome at 390, 820 and 1440 px | 0 console errors; no horizontal page scroll (apart from the intended marquee); moved sections checked in screenshots |
| Mobile bar (dev and production) | Hidden at the top, shown mid-page, hidden in the FAQ and CTA zone, never shown at 1440 px; `aria-hidden` and `tabindex=-1` when hidden |
| Lighthouse 12, local production, mobile (2 runs) | Performance 61–64; LCP 4.5–4.8 s; TBT 820–930 ms; CLS 0; accessibility 97; best practices 79; SEO 100 |
| Lighthouse 12, desktop | Performance 85; LCP 0.9 s; TBT 320 ms; CLS 0; accessibility 93; SEO 100 |

Lighthouse is unchanged from round 1 (within run-to-run variation). The remaining accessibility and best-practice failures are all site-wide: brand red contrast, nav chevron target size and Microsoft Clarity cookies.
