# /blog/supplier-performance-scorecard-automation: package README

**Status:** implemented locally 28 Dec 2026. It is uncommitted and not pushed.

## Article

- **URL:** https://clickmastersaiautomation.com/blog/supplier-performance-scorecard-automation
- **Title:** Supplier Performance Management Automation | Clickmasters (57 characters).
- **Meta description:** Supplier performance management automation: pull ERP, quality and AP data, validate it, score suppliers fairly and track improvement plans to results. (150 characters)
- **H1:** Supplier Performance Management: Automated Scorecards to Improvement (68 characters). The brief's H1 is over the 70-character limit.
- **Category:** Business Process Automation.
- **Author:** Amjad Khan (default).
- **Dates:** published and modified 2026-12-28.
- **Structure:**
  - 11 H2 and 14 H3 headings.
  - 9 tables and 1 illustrative-calculation callout.
  - 2 figures plus an OG image.
  - 11 FAQs.
  - 6,981 page words by the scorer.
- **Primary keyword:** supplier performance management, at 0.52% density. Secondary keywords are in 03-keywords.md.
- **Schema (automatic):** BlogPosting, BreadcrumbList, FAQPage (11), Organization and WebSite.

## Inventory and overlap (Phase 1)

- **Live status:** the slug returned 404 live. The live blog sitemap has 93 posts.
- **Related supplier posts (all live):**
  - SCAR
  - PO acknowledgement
  - statement reconciliation
  - quote comparison
  - vendor onboarding
  - CAPA
  - data quality monitoring
- None of them is a recurring scorecard guide.
- **contract-obligation-tracking:** has one H2, "Supplier performance monitoring: track, measure, then decide". It covers contract-standard monitoring and doesn't target supplier scorecard keywords. That is minor overlap, so this post links to it.
- **Services:** the ai-reporting-automation service page lists "department scorecards". The article describes it accurately.

## Internal links in the body (18, all 200)

- **Services:**
  - ai-reporting-automation
  - data-and-integration
  - business-process-automation
- **Blog:**
  - supplier-quality-incident-scar-automation
  - supplier-statement-reconciliation-automation
  - supplier-purchase-order-acknowledgement-automation
  - ai-supplier-quote-comparison-automation
  - vendor-onboarding-automation
  - automated-data-quality-monitoring
  - how-to-automate-business-reporting
  - manufacturing-nonconformance-capa-automation
  - ai-automation-monitoring
  - ai-three-way-invoice-matching
  - ai-agents-vs-workflow-automation
  - data-reconciliation-between-systems
  - how-to-automate-a-business-process
  - contract-obligation-tracking
- **Audit:** /free-automation-audit
- **Related cards:**
  - the 3 services
  - SCAR
  - PO acknowledgement
  - data quality monitoring

**Inbound links:** added 28 Dec on owner approval. All four render, and all five posts score 100.
- supplier-quality-incident-scar-automation: the "No link to supplier performance records" bullet
- contract-obligation-tracking: the end of its supplier performance monitoring H2
- supplier-purchase-order-acknowledgement-automation: after the confirmed-date sentence
- how-to-automate-business-reporting: intro sentence

The SCAR, contract and reporting posts had their dateModified moved to 2026-12-28.

## QA, 28 Dec 2026 (all actually run)

- **TypeScript and lint:** `npx tsc --noEmit` exit 0. ESLint on the article, index.ts and the image script exit 0.
- **Build:** `next build` (ipv4first) exit 0, run twice. The second run followed the alt fix.
- **Page output** (next start on :3123):
  - Route returns 200.
  - Title and self canonical are correct, with no robots noindex.
  - The OG image and OG description are present.
  - One H1 and no duplicate headings.
  - LD types are Organization, WebSite, BlogPosting, BreadcrumbList and FAQPage (11).
- **Listing and sitemap:** /blog lists the post, and sitemap_blogs.xml includes it.
- **Duplicates:** no other blog post shares the title or meta description.
- **Links:** 91 internal links on the page, all 200. 5 external sources, all 200.
- **Images:** both figure alts are short, under 100 characters. The example alt was shortened from 104 characters on the first pass.
- **Layout** (CDP, 1440/820/390): no horizontal scroll, all 9 tables wrapped.
- **Scorer:** `scripts/seo/score-all-pages.mjs` gives 100/100.

## Files

- **New:**
  - content/blog/supplier-performance-scorecard-automation.ts
  - scripts/content-images/pages/blog-supplier-performance-scorecard-automation.mjs
  - public/images/blog/supplier-performance-scorecard-automation/
  - this folder: README, 02, 03, 06, 10-images.md and the TSV
- **Modified (registration only):**
  - content/blog/index.ts
  - content/seo-content/blog.md
