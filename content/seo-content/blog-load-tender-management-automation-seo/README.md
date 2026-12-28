# /blog/load-tender-management-automation: package README

**Status:** implemented locally 28 Dec 2026. It is uncommitted and not pushed.

**Keyword round 2 (28 Dec):** new long-tail sections added from own autocomplete research. See 03-keywords.md, Round 2. The page now has 14 FAQs, 14 tables and 23 H3s, still scores 100 and has a density of 0.43%. tsc, ESLint, build, links and layout were re-run and all pass.

## Article

- **URL:** https://clickmastersaiautomation.com/blog/load-tender-management-automation
- **Title:** Load Tender Management Automation | Clickmasters (48 characters)
- **Meta description:** Load tender management automation: check shipments, apply your routing guide, send EDI 204 tenders, track 990 replies and timeouts, confirm the carrier. (152 characters)
- **H1:** Load Tender Management Automation: From Release to Carrier Acceptance (69 characters). The brief's suggested H1 is 86 characters, which is over the 70-character limit.
- **Category:** AI Workflow Automation.
- **Author:** Amjad Khan (default).
- **Dates:** published and modified 2026-12-28.
- **Structure:**
  - 12 H2 and 12 H3 headings.
  - 11 tables.
  - 2 figures plus an OG image.
  - 11 FAQs.
  - About 6,200 article words (8,190 page words by the scorer).
- **Primary keyword:** load tender management automation. Secondary keywords are listed in 03-keywords.md.
- **Schema (automatic):** BlogPosting, BreadcrumbList, FAQPage (11 questions), Organization and WebSite.

## Inventory and overlap (Phase 1)

- **Live status:** the slug returned 404 live. The live blog sitemap had 93 posts, and none covers tendering, routing guides or EDI 204/990.
- **Local nearby posts:** supplier quote comparison and quote approval cover supplier quotes, not carrier tenders. Freight invoice audit, shipment exceptions, proof of delivery and freight claims are downstream of tendering.
- **AI logistics product page:** names X12 204/990/214/210 in one paragraph and says people choose carriers. The article is consistent with it.
- **Conclusion:** there is no cannibalization, so the topic was kept.

## Internal links in the body (20, all 200)

- **Services:**
  - /services/ai-workflow-automation
  - /services/data-and-integration
  - /services/business-process-automation
- **Blog:**
  - vendor-onboarding-automation
  - shipment-exception-management-automation
  - automated-data-quality-monitoring
  - supplier-purchase-order-acknowledgement-automation
  - ai-automation-monitoring
  - freight-invoice-audit-automation
  - sales-order-change-management-automation
  - document-extraction-accuracy
  - ai-agents-vs-workflow-automation
  - data-reconciliation-between-systems
  - how-to-automate-business-reporting
  - how-to-automate-a-business-process
  - workflow-automation-roi
  - proof-of-delivery-automation
  - freight-claims-management-automation
- **Product:** /products/industry-specific-ai-automation/ai-logistics-automation
- **Audit:** /free-automation-audit
- **Related cards:**
  - the 3 services
  - freight-invoice-audit
  - shipment-exception
  - freight-claims

**Not linked:** ai-supplier-quote-comparison-automation. It covers supplier purchasing quotes, not carrier spot quotes, so a link would have been forced.

**Inbound links:** three were added on 28 Dec after the owner asked to "resolve all":
- **freight-invoice-audit-automation:** in the shipment-record paragraph, anchor "load tender management automation". dateModified moved to 2026-12-28.
- **supplier-purchase-order-acknowledgement-automation:** after the 997 vs 855 rule, anchor "automating load tenders from release to carrier acceptance".
- **freight-claims-management-automation:** in the systems section intro, anchor "load tender workflow".

Shipment-exception-management-automation was skipped. It covers parcel exceptions after dispatch, so a link there would be forced. All four posts score 100 after a rebuild.

## QA, 28 Dec 2026 (all actually run)

- **TypeScript and lint:** `npx tsc --noEmit` exit 0. ESLint on the article, index.ts and the image script exit 0.
- **Build:** `next build` (ipv4first) exit 0. The only noise was the known erp-edited-paths fetch warning.
- **Page output** (next start on :3123):
  - Route returns 200.
  - Title and self canonical are correct, with no robots noindex.
  - The OG image URL resolves.
  - One H1 and no duplicate headings.
  - LD types are Organization, WebSite, BlogPosting, BreadcrumbList and FAQPage (11).
- **Listing and sitemap:** /blog lists the post, and sitemap_blogs.xml includes it (95 locs locally).
- **Duplicates:** no other blog post shares the title or meta description.
- **Links:** 93 internal links on the page, all 200. 7 external sources, all 200.
- **Layout** (CDP, 1440/820/390): no horizontal scroll, all 11 tables wrapped, and both figures load with short alts.
- **Scorer:** `scripts/seo/score-all-pages.mjs` gives the page **100/100**.
  - The first run scored 85. The H1 lacked the keyword, the opening text lacked the keyword and density was 0.15%.
  - The second run scored 97 because there were no inline external citations.
  - Both were fixed. Density is now 0.49%.
  - The neighbouring freight posts still score 100.

## Files

- **New:**
  - content/blog/load-tender-management-automation.ts
  - scripts/content-images/pages/blog-load-tender-management-automation.mjs
  - public/images/blog/load-tender-management-automation/ (workflow, example and og webp sets)
  - this folder: README, 02, 03, 06, 10-images.md (generated) and autocomplete-expansion-2026-12-28.tsv
- **Modified (inbound links, 28 Dec):** freight-invoice-audit-automation.ts, supplier-purchase-order-acknowledgement-automation.ts, freight-claims-management-automation.ts
- **Modified (registration only):**
  - content/blog/index.ts (import and array entry)
  - content/seo-content/blog.md (URL appended)
