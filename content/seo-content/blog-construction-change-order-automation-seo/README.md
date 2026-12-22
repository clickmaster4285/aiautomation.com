# /blog/construction-change-order-automation: report

Built 22 December 2026. Local only: this session did not commit, push or deploy it.

## Page

- **URL:** https://clickmastersaiautomation.com/blog/construction-change-order-automation (the brief's slug; live returns 404 until deployed).
- **Title (51):** Construction Change Order Automation | Clickmasters
- **H1 (69):** Construction Change Order Automation: Site Request to Approved Update. The brief's H1 is 82 characters, over the 70-character limit in content/blog/types.ts, so "From" and "Project" were dropped.
- **Meta (152):** Construction change order automation for US contractors: log site requests, attach evidence, route cost and schedule review, update records on approval.
- **Category and author:** Business Process Automation. Author: Amjad Khan (site default). Published and modified 2026-12-22.
- **Content:**
  - about 7,500 words of main content (page text, template included);
  - 13 H2s plus the FAQ;
  - 11 H3 stages, each with trigger, required data, automated action, human responsibility, exceptions and output;
  - 7 tables, including brief tables A–D;
  - 1 diagram;
  - 8 FAQs, with no links in answers;
  - a labeled hypothetical example (Denver office renovation, 11 steps).
- **Files created:**
  - content/blog/construction-change-order-automation.ts;
  - scripts/content-images/pages/blog-construction-change-order-automation.mjs;
  - public/images/blog/construction-change-order-automation/: workflow at 960, 1920 (1920 x 2898) and 2560, workflow.webp, og.webp at 1200 x 630;
  - this folder: README, 02, 03, 06, 10, autocomplete-2026-12-22.txt.
- **Files modified:**
  - content/blog/index.ts: import and registration;
  - content/seo-content/blog.md: URL appended.
  - After the user approved it ("yes addd", 22 Dec), one sentence with an inbound link was added to three posts (see Closed).

## Keywords

See 03-keywords.md.
- **Primary:** construction change order automation.
- **Secondary:** change order workflow, change order management workflow, change order process in construction, construction change order management, construction change order approval process, change order vs change request.
- **Supporting:** construction change order tracking, subcontractor change order approval, change order documentation, potential change order.
- **Metrics:** no volume, KD, CPC or Trends data could be verified. Trends returned HTTP 429 all session, and Ubersuggest needs a sign-in. The choice rests on Google and DuckDuckGo autocomplete and live SERPs. Nothing is estimated.

## Links

Services, with exact anchor text:
- "business process automation services" → /services/business-process-automation (in "What is construction change order automation?")
- "AI workflow automation services" → /services/ai-workflow-automation (in "Rules vs AI vs human approval")
- "data and integration services" → /services/data-and-integration (in "Integrating change order automation with construction systems")

Posts, with exact anchor text:
- "checking document extraction accuracy" → document-extraction-accuracy (stage 4)
- "building a purchase approval matrix" → purchase-requisition-approval-workflow (stage 7)
- "connecting CRM and ERP systems without duplicate records" → crm-erp-integration
- "working back from contract notice dates" → contract-obligation-tracking
- "monitoring automations after launch" → ai-automation-monitoring
- "how service companies automate work orders" → field-service-work-order-automation (marks the boundary)
- "automating a business process step by step" → how-to-automate-a-business-process
- "automated data quality checks" → automated-data-quality-monitoring

CTA: "free automation audit" → /free-automation-audit, plus the template CTA.

External sources (12): FAR 2.101, FAR Part 43, FAR 52.243-4, Oregon DAS, Caltrans 5-3, WisDOT, Washington CPARB, Procore Support, two Procore API pages, Autodesk APS, Sage Intacct. Every quote is in 06-evidence.md.

## Verification (22 Dec 2026)

- **Type-check and lint:** tsc passes; ESLint reports 0 problems on the new and changed files.
- **Build:** next build (ipv4first) exits 0, run twice (before and after the overlap and keyword edits).
- **Score:** 100/100 (scripts/seo/score-all-pages.mjs; target "construction change order automation").
- **Rendered page (local production server):**
  - title, description, self canonical and og:image (1200 x 630) are correct;
  - there is no robots noindex;
  - one H1, H2 then H3 order, no skipped levels;
  - JSON-LD: BlogPosting (Amjad Khan, 2026-12-22, og image), BreadcrumbList (Home > Blog > post) and FAQPage (8).
- **Links:** 12 internal links and 12 external links in the body, all 200. Images serve as image/webp.
- **Listing and sitemap:** the post appears on /blog and in /sitemap_blogs.xml.
- **Layout:** headless Chrome at 390, 820 and 1440 px shows no horizontal overflow, 7 of 7 tables wrapped and 0 console errors.
- **Overlap:** at most 2.7% shared 8-word phrases with any post. What remains is template text (breadcrumb, byline, related cards) and the brief-required Table A column names. Eleven sentences that repeated other posts were reworded.
- **Duplication:** no other post mentions "change order". The live sitemap and blog listing have no change order page.

## Closed (22 Dec 2026)

- **Keyword data:** settled on autocomplete and SERP evidence. Trends is rate-limited for this machine, and the browser route was refused, so no Trends numbers are recorded. This is the final record, not a pending item.
- **Unreadable sources** (ABA 403, TxDOT connection failure, Procore webhooks page): replaced by sources that loaded (Oregon DAS, Caltrans, WisDOT), or the claim was left out. Nothing is quoted from a page that was not read.
- **Washington CPARB PDF:** the September 2025 file still carries a "DRAFT 06.13.25" page header. The post calls it a workgroup guideline, never adopted rules.
- **Inbound links (user-approved 22 Dec):** one sentence each, dateModified set to 2026-12-22, all three still score 100:
  - /blog/field-service-work-order-automation, end of the extra-work paragraph, anchor "construction change order automation";
  - /blog/contract-obligation-tracking, end of the extension-options paragraph in "Notice periods…", anchor "tracking construction change orders" (the FAR 52.243-4 20-day rule is stated as in 06-evidence.md);
  - /blog/purchase-requisition-approval-workflow, end of the matrix-ownership paragraph, anchor "approvals for construction change orders".

## Needs you

- **Absolute volume, KD and CPC:** need a keyword tool sign-in (Ubersuggest in claude.ai connector settings, or a Google Ads account for Keyword Planner).
- **Commit and deploy,** together with the expense, access review, insurance and CAPA posts.
