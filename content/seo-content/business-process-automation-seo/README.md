# Business Process Automation service page: /services/business-process-automation

**Status:** rewritten and verified on the local dev server, 5 Dec 2026. Not committed or deployed. Third of the 11 service-page rewrites.

| | |
|---|---|
| URL | `/services/business-process-automation` (AI Services menu → AI Automation) |
| Title | Business Process Automation Services \| Clickmasters (51 chars; was 54) |
| Meta | 151 chars |
| H1 | Business Process Automation Services for Processes That Cross Teams and Systems |
| Primary keyword | business process automation services (volume not available). The bare term belongs to `/solutions/business-process-automation` |
| Size | 3,504 body words (was about 2,000); 12 FAQs (was 5 one-liners); 4 diagrams plus OG |
| Links | 51 in-copy links to 30 destinations (was 0); 81 internal hrefs, all 200 |
| SEO score | 44 → 89 (self-assessed). Competitors: 80, 77, 76 |

## What changed

- **Removed** as unapproved: three case studies, five testimonials, three packages, the "real support access" promise and the "Real Results" list (full list in file 01).
- **Replaced** two overlapping process sections with the site's six phases.
- **Moved** from the default template to the pillar template.
- **Added:**
  - the six parts of an automated process;
  - a purchase-to-payment worked example;
  - a rules/AI/people table;
  - a BPA vs workflow vs RPA vs integration table;
  - five readiness questions;
  - sourced controls: segregation of duties, three-way match, GDPR Article 22, e-invoicing dates, payment terms, platform billing;
  - a comparison of in-house vs built-in tools vs us.

## Code touched

- `content/services/business-process-automation.ts` (rewritten; CRLF and BOM kept)
- `components/pillar/PillarCards.tsx` (3 icons added: ShoppingCart, UserCheck, Users)
- `scripts/content-images/pages/business-process-automation.mjs` (new)
- `public/images/services/business-process-automation/*` (new)

## Next steps

1. Approve the [CONFIRM] items in file 08, especially price/timeline and Power Automate.
2. Add inbound links (file 09).
3. Re-check regulatory and platform facts in March 2027 (file 06).

## Revision, 12 Dec 2026 (round 2)

The brief for this round described the page as it was before the 5 Dec rewrite (a "500+ companies" claim, packages, testimonials, two process sections). None of that was on the live page or in the code. This round revised the current page.

- **Research:** `research-round-2-2026-12-12.md` covers 8 SERPs and 8 competitors, including the 3 the user named, plus a gap list and keyword clusters. No search volumes are available, and the user-supplied figures are unverified.
- **Fact-check:** `fact-check-round-2-2026-12-12.md` re-checked 20 third-party claims, and none was wrong:
  - The Power Automate wording was corrected.
  - The UK date "from 5 February 2026" was added.
  - Two claims were removed because their source could not be opened today: Germany's 1 Jan 2025 receiving duty (bundesfinanzministerium.de returned 503) and the UK payment-terms bill (bills.parliament.uk returned 403).
- **Added to the page:**
  - "What Our Business Process Automation Services Include" (7 cards).
  - "Business Processes We Automate, Step by Step", a table of 8 processes by department, with systems, automated steps and human decisions. It replaces the 6 one-line cards.
  - An AI-assisted automation and agents row in the comparison table, linking `/services/ai-agent-development`.
  - "Business Systems and Platforms We Integrate". Its named systems are examples already used on other Clickmasters pages, never partnerships.
  - "Reliability, Security and Human Oversight".
  - "How We Measure Business Process Automation ROI", with an illustrative calculation.
  - FAQs on BPA vs RPA, ERP/CRM/legacy systems, whether AI is required, and security (14 FAQs).
  - A dated source list with external links.
- **Changed:**
  - The phase table now shows what you provide or approve and what you receive at each phase, and testing is now called the "testing and pilot" phase.
  - "business process automation company" and "business process automation consulting" now appear in visible copy.
  - The closing CTA now matches the /free-automation-audit page.
  - Two phrases that implied existing clients were softened.
- **Kept:** the H1. The suggested "…for End-to-End Business Operations" nearly matches Makeitfuture's H1.
- **Inbound anchors:** 21 links on 13 pages used the bare anchor "business process automation" (owned by `/solutions/business-process-automation`) to point here. They now read "business process automation services".
- **Checks:** build OK, SEO score 97 → 100, no broken or redirect links, valid JSON-LD (Service, BreadcrumbList, FAQPage with 14 questions), and no overflow or console errors at 1440/820/390.
- **[CONFIRM] for the owner:**
  - Named example systems: HubSpot, Salesforce, Pipedrive, Zoho, GoHighLevel, Xero, QuickBooks Online, NetSuite, Business Central, BambooHR, Personio, Zendesk, Freshdesk, Intercom, Shopify, Google Workspace, Microsoft 365, SharePoint, Slack, Teams.
  - "A runbook for common failures" as a deliverable.
  - Real case studies, reviews or partner status, which 7–8 of 8 competitors show.
  - Timeline ranges.
