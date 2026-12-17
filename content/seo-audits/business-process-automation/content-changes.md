# Content changes: /services/business-process-automation

Date: 17 December 2026. Branch `seo/internal-external-link-optimization`. Not committed, not deployed.

## Files changed

| File | Change | Why |
|---|---|---|
| `content/services/business-process-automation.ts` | Page content, metadata, schema fields | The target page |
| `lib/internal-links.ts` | This page's two rail entries only | S4: links to noindexed and off-topic pages |
| `public/images/services/business-process-automation/og.jpg` | New 1200×630 JPEG (41 KB), made from the existing og.webp | S1: WebP social previews are unreliable |
| `components/pillar/PillarTable.tsx` | Tables with 5+ columns stay cards at every width when `singleTables` is on | The new 5-column process table cannot fit as a table at 1440 px. Only pages that set `singleTables` are affected (this page and /services/ai-workflow-automation) |

There is no new page, no new dependency, no design change, and nothing changed in the form, analytics or Tag Manager. No other service page's content changed.

A backup of the original content file is at `C:\Users\pc\AppData\Local\Temp\claude\s\135392128581\scratchpad\bpa\bpa-before.ts`.

## Metadata and schema

| Item | Before | After |
|---|---|---|
| Title | Business Process Automation Services \| Clickmasters | Business Process Automation Services \| ClickMasters (51 chars) |
| Description | No brand | "Business process automation services from ClickMasters: we map, fix and automate processes across teams and systems, with approvals and exception handling." (155 chars) |
| Canonical | /services/business-process-automation | Unchanged |
| og:image | og.webp, no alt | og.jpg, with `og:image:alt` |
| Service schema | name and description only | adds `@id`, `serviceType` "Business process automation", `areaServed` US, UK and Pakistan (stated visibly in "Ways to work") |
| WebPage node | none | `dateModified` 2026-12-17 (from `lastReviewed`) |
| FAQPage | 14 questions | 16 questions, all matching visible text |

I used the brief's suggested description as a starting point, then rewrote it. The suggested version promised to "improve cross-team workflows", an outcome the page does not prove. The final version says what the service actually does: map, fix, automate, approvals and exceptions.

## Sections preserved

These sections had accurate, specific content and were kept with only brand spelling or link changes:

- the hero, at a glance, what it is and what's included
- the worked example
- the rules/AI decision section
- systems
- after launch
- mistakes (the table)
- not a fit
- related

## Sections improved

| Section | Change | Audit issue |
|---|---|---|
| At a glance | Opens with "end-to-end process automation" in a sentence that defines it | S6 |
| Processes table | New columns: "The problem today" and "Trigger and systems". Each row ends with a "Result:" that describes what the process does, not a measured outcome. 8 rows. Four rows link to the matching indexable guide | C3, S5 |
| Worked example | "An illustration" now comes first | C6 |
| Approaches table | 6 rows: BPA, workflow automation, RPA, system integration, AI-assisted automation and AI agents. A subheading explains how they combine, with rules as the default | C8 |
| Systems | Defines business process integration and gives the order of preference for connections (native connector, API/webhooks, scheduled export, custom integration, RPA last) | S6 |
| Five questions | A visible numbered list. Before, the questions were only in an image | C1 |
| ROI | The formula is written out. The illustration's 63% is now consistent with it: ($19,500 net benefit − $12,000 build) ÷ $12,000. Payback is about 7.4 months. All figures are labelled as assumptions | C2 |
| Controls | Facts corrected after a primary-source check: the Green Book wording; the UK DUAA "fully in force from 5 February 2026". Citation URLs fixed for GDPR, KSeF, the Late Payment Directive and Make | fact-check |
| Cost | New list "What you pay for, and to whom": implementation fee, platform subscriptions, AI usage, monitoring (optional), maintenance (optional) and additional development. Platform pricing and its sources moved here from Controls. No prices are invented | C4, D4 |
| Ways to work | Adds "Review and fix existing automations". The audit is described the same way everywhere: 30 minutes, one process, a plain fix/automate/leave answer. The consulting row says what a BPA consultant engagement delivers | C5, S6 |
| Comparison | Moved before "Not a fit". Columns are now Strengths / Trade-offs / Best when, with even-handed trade-offs, ClickMasters' own trade-offs included. Adds the approved company facts line | C7, T1 |
| Closing CTA | Says what to send, that we contact you to arrange the call, one process, a scoped proposal only if there is a fit, and no obligation | V1, C5 |

## Sections consolidated or removed

| Removed | Where the content went |
|---|---|
| Process prose section and the `process-phases` figure | Merged into one "Our process" section built on the six-phase table. The table already holds each phase and gate |
| `failure-modes` figure in Mistakes | The table beside it holds the same three mistakes as text |
| Duplicate AI-safeguard bullet in Controls | Merged into one bullet in Reliability, which now also covers prompt injection |
| Raw markdown link in the RPA FAQ | The FAQ component does not render links, so readers saw `[text](/path)`. Now plain text |
| Second (mobile) copy of every table | `singleTables: true`: each of the 8 tables renders once |

The two figure images are no longer used by this page. I left the files in place; the owner can decide whether to delete them.

## Added

- Two FAQs: "Is business process automation worth it for a small business?" and "What happens in the free automation audit?"
- The cost-type list, the review-and-fix engagement row and the five-questions list.
- The company facts line, the service area line, and a sources line for platform pricing.

## Keywords

Exact-phrase counts in visible `<main>` text (live page → final build):

| Term | Before | After |
|---|---|---|
| business process automation services (primary) | 12 | 13 (density 0.43%) |
| business process automation company | 1 | 1 |
| business process automation consultant | 0 | 1 |
| business process automation consulting | 2 | 1 |
| business process automation agency | 0 | 1 |
| business workflow automation | 0 | 1 |
| end-to-end process automation | 0 | 1 |
| process improvement | 0 | 1 |
| invoice approval | 0 | 1 |
| approval workflow | 0 | 1 |
| business process integration | 0 | 1 |
| purchase-to-payment / order-to-cash / employee onboarding | 9 / 5 / 5 | 8 / 4 / 4 |

Not used as exact phrases, on purpose:

- "business process automation solutions" (the topic of /solutions/business-process-automation)
- "enterprise process automation"
- "business process optimization"
- "finance process automation"
- "HR process automation"

The page covers each of these in substance: finance and HR rows in the processes table, the process-improvement step and the multi-process program. Adding the exact phrases would only be stuffing.

## Internal links

- **Added in context:**
  - /blog/ai-three-way-invoice-matching
  - /blog/customer-onboarding-automation
  - /blog/employee-lifecycle-automation
  - /blog/purchase-requisition-approval-workflow
  - /services/data-and-integration
  - /about/our-process
- **Solutions rail:** the three noindexed `for-*` pages were replaced with /solutions/invoice-automation, /solutions/document-automation and /solutions/crm-automation.
- **Products rail:** the two recruitment products were replaced with the AI invoice processing software and AI process optimization products.
- **Result:** 44 unique internal links in the page, every target built, 0 broken.

## Trust and claims

- **No fabricated content:** no client names, testimonials, results, certifications, partnerships, prices or response-time guarantees were added.
- **Company facts:** the only company facts used are the two approved ones (founded 2022; 1,000+ projects delivered company-wide).
- **Fact-check:** 14 regulatory and platform claims were checked on primary sources. 13 were correct; the Green Book claim was partly correct and is now corrected.
- **Brand spelling:** "ClickMasters" 7 times in the page copy. One shared component, the CTA mascot alt text, still says "Clickmasters". That is site-wide and was not changed.
