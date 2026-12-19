# /blog/supplier-statement-reconciliation-automation: implementation report (19 Dec 2026)

## Uniqueness gate: the requested topic failed

The brief asked for "Three-Way Matching Automation" (`three-way-matching-automation`). That topic is already covered:

- **The live post /blog/ai-three-way-invoice-matching** (published 16 Dec 2026, HTTP 200) already has nearly every section the brief asked for:
  - definition and the three records
  - two-way vs three-way vs four-way matching
  - workflow and line-level matching
  - price, quantity and invoice tolerances
  - partial deliveries and multiple receipts
  - an exception table and where AI helps
  - rules vs AI vs people, and non-PO invoices
  - duplicate and fraud controls
  - a 100-unit, two-delivery worked example
  - metrics, a phased rollout and common mistakes
- **Keyword ownership:** that post's notes reserve the phrase "three-way matching automation" for the AI invoice processing product page, pending a merge. A second article would compete with both pages.

As the brief allows, I chose a different topic and ran the gate again. The new topic is **supplier statement reconciliation**: comparing the supplier's statement with your own vendor ledger. It is the AP control after posting and payment; three-way matching is the one before payment.

What already existed on the site:
- One card on /solutions/ai-agents.
- One FAQ sentence on the AI invoice processing product page ("statements can be logged for reconciliation rather than entered as new bills").
- One table cell in the duplicate-invoice post.
- /blog/data-reconciliation-between-systems is about drift between business systems (CRM vs billing) and excludes account reconciliation.
- The finance industry page covers bank reconciliation, not supplier statements.

Result: **passed.**

## Summary

| Item | Value |
|---|---|
| Title | Supplier Statement Reconciliation Automation \| Clickmasters (59 characters) |
| H1 | Supplier Statement Reconciliation Automation: Explain Every Difference (70) |
| URL | /blog/supplier-statement-reconciliation-automation |
| Meta description | 151 characters |
| Category | Business Process Automation |
| Primary keyword | supplier statement reconciliation automation |
| Secondary | supplier statement reconciliation, vendor statement reconciliation (intro, one H2, one FAQ), reconcile supplier statements, supplier statement matching, AP ledger / vendor subledger, unapplied credits, timing differences, payments in transit |
| Avoided | bank reconciliation, bare "vendor reconciliation" (mixed results: GST in India, payment matching), AP-to-GL reconciliation as a primary, three-way matching, templates |
| Intent | Informational and how-to, with commercial follow-on (the automation and software searches are dominated by product pages) |
| Search volumes | Not available: no keyword tool is authorized. SERP notes are from US web search, not Google rank. |

## Why it differs from competitors

The 12 competitor pages were read in full (02-competitor-research.md). This article covers what they leave out:
- tolerances: 0/12 cover them
- fraud from bank-detail changes on statements: 0/12
- an owner for each type of difference: 0/12
- metrics with formulas: 0/12
- the full supplier-query workflow: 0/12
- matching steps in order: 1/12
- proving payments in transit and when they stop counting as timing: 1/12
- the "never pay from a statement" control: 1/12

It also adds a US-dollar worked example whose two balances reconcile to $0 unexplained: $12,315 + 3,200 + 90 + 1,840 − 1,120 + 2,415 = $18,740.

## Sources

10 sources, each quote checked word for word against the live page on 19 Dec 2026 (13 of 13 OK; scratchpad qcheck):
- Business Central: applying vendor entries; Vendor - Balance to Date report
- Dynamics 365 Finance: account reconciliation
- SAP: balance confirmation
- ISA (NZ) 505
- ICAEW
- CISA 2015 alert
- IC3 2023 PSA
- UK NCSC
- Azure Document Intelligence: confidence scores

Not used: vendor automation percentages; Scamwatch, ACSC and fbi.gov (all 403); the Oracle trial balance page (redirected). See 06-evidence.md.

## Internal links in the article body

Body links (11):
- /blog/ai-three-way-invoice-matching
- /blog/duplicate-invoice-detection-automation
- /services/data-and-integration
- /blog/data-reconciliation-between-systems
- /services/ai-workflow-automation
- /blog/document-extraction-accuracy
- /blog/vendor-onboarding-automation
- /services/business-process-automation (twice, including the CTA)
- /industries/ai-automation-for-finance-accounting
- /free-automation-audit

The related rail has six links. **The purchase requisition post is not linked**, because it is about authorization before buying and has no natural place in an article about statements. No existing article was edited, so the new post has no inbound links yet.

## Files

- **New:**
  - content/blog/supplier-statement-reconciliation-automation.ts
  - scripts/content-images/pages/blog-supplier-statement-reconciliation-automation.mjs
  - public/images/blog/supplier-statement-reconciliation-automation/ (workflow 960/1920/2560/3840, og.webp)
  - this folder: 02, 03, 06, 10-images, README
- **Modified:**
  - content/blog/index.ts (import and array entry)
  - content/seo-content/blog.md (URL line)

## Verification on the local production build

- tsc and eslint pass; next build exit 0.
- **Route and metadata:** 200; title, description, canonical (self), no robots tag, og:title/image/url.
- **Headings:** 1 H1 and a logical H2 order.
- **Structured data:** BlogPosting (author Amjad Khan, og image, dates 2026-12-19), BreadcrumbList Home > Blog > H1, FAQPage with 5 questions.
- **Links:** 78 internal links on the page, 0 non-200; 13 external links.
- **Image:** 200, with alt text and a text version.
- **Listing:** in the sitemap and on /blog under its category.
- **Browser (headless Chrome):** at 1440, 820 and 390 there is no overflow and there are 0 console errors. Tables scroll inside their box on phones, as on other posts.
- **Words:** prose 2,391 (target 2,000–2,700), tables 1,035, FAQ 206, takeaways 102.
- **Scripted score: 97/100.** The only miss is "keyword in an H2": no H2 contains the full exact phrase. Left as is, because the brief forbids headings made only to insert keywords.
- **Overlap** with the closest page (the three-way matching post): passes the under-20% check.

## Limitations

- The topic differs from the brief's because of the uniqueness gate.
- There are no inbound links from existing articles (editing them was out of scope). Good places to add one later: the three-way matching post (after matching comes reconciliation), the duplicate-invoice post's metrics row on supplier statements, and the finance industry page.
- No official Xero or QuickBooks help page on supplier statements was found, so neither product's behavior is described.
- The ISA 505 definition is quoted from New Zealand's adoption of the standard (the same wording as the IAASB text), because no IAASB-hosted text was readable.
- The CISA alert is from 2015 and is dated in the text. Newer guidance (IC3 2023, NCSC) supports the same point.
- Nothing is committed or deployed.
