# /blog/freight-invoice-audit-automation: report (23 Dec 2026)

Status: built and verified on the local production build. Not committed or deployed.

## Page

| | |
|---|---|
| Title | Freight Invoice Audit Automation \| Clickmasters (47 characters) |
| H1 | Freight Invoice Audit Automation: Catch Overcharges Before Payment (66; the brief's title is 82, over the 70 limit) |
| Meta | 152 characters |
| Primary keyword | freight invoice audit. Decision in 03-keywords.md |
| Category | Business Process Automation (ring neighbors: three-way matching, duplicate detection) |
| Dates | Published and modified 2026-12-23 |
| Author | Amjad Khan (site default) |

## Inventory and cannibalization (checked before drafting)

- Live: the slug returned 404. No blog sitemap URL covers freight, carrier billing or accessorials.
- Repo: no freight audit post.
  - /solutions/invoice-automation/for-logistics is a generic template and is noindexed (live robots "noindex, follow").
  - /products/industry-specific-ai-automation/ai-logistics-automation mentions the EDI 210. It now links here.
  - proof-of-delivery mentions accessorials once, in a FAQ.
- Boundaries, linked and not repeated:
  - three-way matching: PO, receipt, supplier invoice.
  - duplicate-invoice-detection: general method.
  - supplier statement reconciliation: statement vs ledger.
  - POD: delivery evidence.
  - shipment exceptions: in-transit failures.
- Body overlap: 0.0% with all five neighbors; 0.8% with the backorder post (shared closing boilerplate).

## Structure

- Definitions:
  - What a freight invoice audit is, against three-way matching and statement reconciliation.
  - Why discrepancies occur.
  - The 7 types of billing difference (incl. "valid additional charge"); "overcharge" used in its business sense (statutory meaning is tariff-based).
- The six required tables:
  - A: charge types × check × evidence (13 rows, incl. demurrage).
  - B: contracted vs billed, worked LTL example.
  - C: discrepancies × evidence × resolution.
  - D: auto-approve vs manual review.
  - E: workflow stages.
  - F: KPIs with formulas.
- Workflow and rates:
  - 16-step workflow (diagram, 5 H3 groups, an H3 on preventing double approval).
  - Shipment matching order.
  - Rate version control and the EIA fuel index timing.
- Worked example:
  - 4,200 lb, class 70: 42 cwt × $38.50 = $1,617.00, less 70% = $485.10; fuel 30% = $145.53; liftgate $85.00. Expected $715.63, billed $865.63.
  - Detention $150 unsupported: the driver arrived 40 minutes late. A contrast case shows the same $150 valid on an on-time arrival.
  - Example diagram with the timeline.
- Accessorial H3s: liftgate, residential, detention, reweigh/reclass, redelivery, inside delivery and additional handling.
- Duplicates (49 CFR 378.2 definition, rebills, balance-due bills).
- Dispute lifecycle:
  - Payment treatment caveat: XPO's tariff forbids withholding.
  - 13710's 180 days, 14705's 18 months, the 14101 waiver, Part 378's 30/60 days.
- Operations:
  - 11-exception table (detection, owner, action, escalation, closure).
  - AI / rules / people table (18 rows).
  - 10-system integration table plus 8 rules.
  - Rollout and CTA.
- 11 FAQs, no links in answers. 10 tables, 2 diagrams, OG image.

## Links

- Services:
  - BPA: tolerance section.
  - AI workflow automation: AI section.
  - Data and integration: integration section.
  - All three are also in the related list and named in the CTA.
- Posts:
  - three-way matching and supplier statement reconciliation (definition).
  - document-extraction-accuracy.
  - proof of delivery.
  - shipment exceptions.
  - duplicate detection.
- Other: the AI logistics product page and the free audit.
- Inbound added (all still score 100):
  - ai-three-way-invoice-matching: worked example wrap-up; dateModified 2026-12-23.
  - duplicate-invoice-detection-automation: false-positive section; dateModified 2026-12-23.
  - ai-logistics-automation product page: the EDI 210 sentence.

## Sources (06-evidence.md)

- 10 cited: Cornell LII (49 U.S.C. 13710, 14705, 14101, 14704; 49 CFR 378, 378.2), EIA release schedule, X12 210, XPO rules tariff CNWY 199-AK.2, NMFTA NMFC.
- Status:
  - Nine return 200.
  - EIA returns 403 to curl but loads in headless Chrome ("Holiday Release Schedule"), so the 403 is bot filtering.
- Corrections to the brief:
  - EIA publishes Monday's price on Tuesday, not Monday.
  - 49 CFR 370 is loss and damage only; overcharge and duplicate claims are Part 378.
- Not used:
  - UPS, FedEx and Old Dominion (unreadable).
  - YRC's claim page (carrier ceased operations).
  - All competitor statistics.

## Verification

- tsc and ESLint clean; next build exit 0, re-run after the final copy edit.
- Title, meta, self-canonical, og:image; one H1; no raw markdown.
- Schema: BlogPosting, BreadcrumbList, FAQPage (11 questions).
- Listed on /blog and once in sitemap_blogs.xml; 13 internal links, all resolve.
- Scorer 100 on the first pass.
- Headless Chrome at 1440, 820 and 390: no overflow, 10/10 tables wrapped, both diagrams load, no console errors.
- HTML 336 KB (10 tables; above the 300 KB guide, content-driven).

## Copy edits during verification

- "Many carriers require" the PRO on invoices → XPO named as the example.
- "Many agreements reference EIA" → conditional.
- "two or three accessorials" on a typical invoice → "one or more".

## Needs you

- Approval to commit and deploy, together with the uncommitted backorder article.
