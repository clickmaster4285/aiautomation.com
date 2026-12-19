# Final remediation audit: clickmastersaiautomation.com

**Date:** 19 December 2026, fourth pass. This pass responds to the "Remediate the Latest Technical SEO Crawl Findings" brief. The earlier passes are kept unchanged below as "Earlier passes (19 Dec, third pass and before)".

**Scope rules followed:**
- No URLs, redirects, robots rules or canonicals were changed.
- No content was removed and nothing was invented.
- Nothing was committed, pushed or deployed.
- `git status` and `git log` were run read-only, because this brief asked for them. No other Git command was used.

---

## A. Executive summary

**The crawl export was not supplied. The brief gave counts only, so every finding was re-measured.** I crawled all 379 prerendered routes, on the local production build and on the live site. A scratchpad script computed the crawler's checks for each route:
- title width at 20px Arial and description width at 14px Arial, using Chrome's canvas font metrics;
- H1 and H2 lengths, duplicate H2s (the first two H2s per page), and Flesch reading ease on the main content;
- image alt length, image size attributes, image file sizes, external links, JSON-LD and URL length.

**Live and local returned the same values, apart from the two new blog posts, which are not deployed yet.** Several of the reported findings no longer exist on either: H1 over 70 characters (32 reported, 0 found), descriptions over 155 characters (31 reported, 0 found), and titles over 60 characters (6 reported, 0 found on live). They were fixed in earlier passes, so the export predates them.

| Finding (crawler count) | Measured now (before this pass) | Result |
|---|---|---|
| Readability difficult (11) | 6 indexable pages at Flesch 30–49: the four hub pages and the two legal pages | **Fixed** the 4 hub intros (long sentences split). Legal pages **preserved**. |
| Noindex (182) | 188 noindex: 182 `/solutions/*/for-*` and 6 product guides | **All intentional and consistent. Preserved.** Full table in C. |
| H1 over 70 (32) | 0 | Already resolved |
| H2 duplicate (115 pages / 139) | One string, "Get your free automation audit", was the first H2 on 301 pages. There were also 2 cross-page pairs and 2 pages repeating an H2 within the page. | **Fixed at the root** (hero form card) plus 3 content fixes. One pair preserved. |
| H2 multiple (145) | 358 pages have more than one H2 | **Structure is valid. Preserved.** One misleading H2 removed (see D). |
| H2 over 70 (2 occurrences) | One over-70 H2 among the first two on a page. There are 72 across all positions. | **Fixed** the 1. The others were reviewed and **preserved** (see D). |
| Alt over 100 (7) | 11 images | **Fixed** all 11 (0 remain) |
| Missing size attributes (1) | 0 `<img>` without width and height | Not reproducible. Every `<img>` has both. |
| Image over 100 kB (1) | No `<img>` src over 98.5 KB. The case study's og and schema image was the raw 157 KB JPEG. | **Fixed:** recompressed to 85 KB at the same path and size |
| High external outlinks (54) | 73 pages with more than 10 unique external links | **Reviewed. Preserved.** They are primary-source citations. |
| External 4xx (1) / no response (1) | 1,536 unique external URLs checked; 0 are 404 or 410 | **No real breaks.** Failures were bot blocks or local network blocks, confirmed loading from a second network. |
| Description over 155 (31) / over 985 px (13) | 0 over 155. 10 over 985 px: 4 indexable and 6 noindexed for-* pages. | **Fixed** the 4 indexable. The 6 noindexed pages **preserved** (see B). |
| Title over 561 px (4) / over 60 chars (6) | 6 over 561 px. On live, 0 are over 60 characters. | **Fixed** all 6. The ERP-owned reporting title is an **owner item**. |
| Rich result warning (1) | All JSON-LD parses. All 46 schema image URLs return 200. Required and recommended Article, BlogPosting, FAQ and Breadcrumb properties are present. | **Not identifiable without the export.** The likely candidate (the oversized case-study Article image) is fixed. See F. |
| URL over 115 (4) | 4 product URLs (116–122 chars) | **Preserved.** Established indexed URLs; the length comes from the category segment. |

**Totals:**
- Fixed in code: 23 changes across 25 files (listed in B and D).
- Intentionally preserved, with reasons: noindex set, multiple H2s, long descriptive H2s, external citations, long URLs, legal-page readability, noindexed descriptions.
- Needs owner or external action: the ERP title, a fresh crawl after deploy, and the export (to confirm the schema warning).

---

## B. URL-level remediation

| URL | Finding | Original value | New value | File | Reason |
|---|---|---|---|---|---|
| 301 pages (all services except the hub, solutions, products, industries, platforms, about, case studies) | Duplicate H2, H2 structure | H2 "Get your free automation audit" in the hero form card, the first H2 on every page | Same visual, rendered as `<p>`; the mid-page form card keeps its H2 | `components/products/ProductLeadForm.tsx` | A form label, not a content section. It made every page's first H2 identical and pushed the real first section down the outline. |
| /about/why-clickmasters | Duplicate H2 (with /about) | "Built because most automation projects never survive the real world." | "Why we exist: systems that keep working after launch." | `app/about/why-clickmasters/page.tsx` | Different section ("Why We Exist") reused the /about heading. The new heading matches its own paragraphs. |
| /products/general-ai-automation/ai-integration-services | H2 repeated within page | Band and final CTA both "Connect AI to the systems you rely on" | Final CTA: "Plan a Safe AI Integration for One Task" | `content/products/general-ai-automation/ai-integration-services.ts` | Two CTAs with the same text in different capitalization. The other 69 product pages already use distinct pairs. |
| /products/general-ai-automation/intelligent-business-automation | H2 repeated within page | Both "Put judgment where it belongs" | Final CTA: "Map Who Decides What in One Process" | `content/products/general-ai-automation/intelligent-business-automation.ts` | Same as above. Wording taken from the CTA's own description. |
| /blog/duplicate-invoice-detection-automation | H2 over 70 (in first two) | "Why duplicate payments in accounts payable slip past exact-match checks" (71) | "Why duplicate payments in accounts payable slip past exact matches" (66) | `content/blog/duplicate-invoice-detection-automation.ts` | Keeps the secondary keyword "duplicate payments in accounts payable" |
| 8 industry pages (/industries/ai-automation-for-*) | Alt over 100 | 568–670 character diagram alts | 61–79 character alt ("Six signals for choosing what to automate first in …"). The full text is still on the page as "Text version of this diagram". | `lib/figure-alt.ts` (new), `components/pillar/shared.tsx` | Root cause: the alt splitter only split at ": ". It now also splits at the first sentence end. |
| /blog/how-to-scope-an-ai-project | Alt over 100 | 272-character alt with no split point | Alt "The ten sections of a one-page AI project brief" plus a text version | `content/blog/how-to-scope-an-ai-project.ts`; `app/blog/[slug]/page.tsx` now uses the shared splitter | Same rule as other diagrams |
| /case-studies/ai-receptionist-lead-response-automation | Alt over 100 (×2) | 124 and 125 characters | 97 and 99 characters | `content/case-studies/clickmasters-ai-lead-response-case-study.ts` | Same facts, fewer words. "Illustrative mock-up" kept. |
| /case-studies/ai-receptionist-lead-response-automation | Image over 100 kB | `/case-study/ai-reception.jpeg`, 157,218 bytes (og:image, schema image, card image) | 85,053 bytes, 1408×768, progressive mozjpeg q82; same path | `public/case-study/ai-reception.jpeg` | Visually checked. The original is backed up in the session scratchpad. |
| /blog/bpa-vs-rpa-vs-workflow-automation | Title over 561 px | "BPA vs RPA vs Workflow Automation, Explained \| Clickmasters" (562 px) | "BPA vs RPA vs Workflow Automation Explained \| Clickmasters" (556 px) | `content/blog/bpa-vs-rpa-vs-workflow-automation.ts` | Minimal edit |
| /blog/crm-erp-integration | Title over 561 px | "CRM and ERP Integration: How to Connect Them \| Clickmasters" (572) | "CRM and ERP Integration: A Practical Guide \| Clickmasters" (528) | `content/blog/crm-erp-integration.ts` | Keyword first; describes the how-to guide |
| /products/ai-ecommerce-automation/ai-product-recommendation-software | Title over 561 px | "AI Product Recommendation Software for Stores \| Clickmasters" (563) | "AI Product Recommendations for Online Stores \| Clickmasters" (552) | product content file | Keeps the ecommerce distinction |
| /products/ai-hr-recruitment/ai-resume-screening-software | Title over 561 px | "AI Resume Screening Software: A Buyer’s Guide \| Clickmasters" (565) | "AI Resume Screening Software: Buyer’s Guide \| Clickmasters" (547) | product content file | Minimal edit |
| /products/general-ai-automation/ai-powered-business-software | Title over 561 px | "AI-Powered Business Software You Already Own \| Clickmasters" (568) | "AI-Powered Business Software in Your Stack \| Clickmasters" (531) | product content file | Same angle (AI in tools you already have) |
| /solutions/ai-workflow-automation | Title over 561 px | "AI Workflow Automation Examples and Use Cases \| Clickmasters" (580) | "AI Workflow Automation: Examples, Use Cases \| Clickmasters" (552) | `content/Solutions/ai-workflow-automation.ts` | Both intent terms kept |
| /blog/how-to-automate-business-reporting | Description over 985 px | 154 chars, 991 px ("Learn how to automate…") | 148 chars, 953 px ("How to automate…") | blog content file | Dropped the filler verb only |
| /platforms/gohighlevel-automation-services | Description over 985 px | 153 chars, 991 px | 143 chars, 924 px (dropped the repeated "HighLevel") | `content/Platforms/go-highlevel-automation-service.ts` | GHL is already named twice |
| /products/ai-marketing-automation/ai-campaign-management-software | Description over 985 px | 154 chars, 1011 px | 144 chars, 947 px (dropped "explained") | product content file | No meaning lost |
| /services/business-process-automation | Description over 985 px | 155 chars, 1008 px | 147 chars, 959 px ("exception handling" → "exceptions") | `content/services/business-process-automation.ts` | Minimal edit |
| /industries | Readability | Intro: 2 sentences of 18 and 21 words, with long lists | 3 shorter sentences, same lists | `app/industries/page.tsx` | Visible intro only, not metadata |
| /platforms | Readability | 36-word sentence | Split into 3 sentences; "rip-and-replace" jargon removed | `app/platforms/page.tsx` | |
| /products | Readability | 35-word intro with "help your team scale" | 3 sentences in plain words | `app/products/page.tsx` | Visible intro only |
| /solutions | Readability | 49-word hero sentence | 4 shorter sentences, same services listed | `app/solutions/page.tsx` | |

**Preserved, with reasons:**

| URL(s) | Finding | Why unchanged |
|---|---|---|
| 6 noindexed `/solutions/*/for-*` pages (ai-workflow-automation/for-accounting-firms, business-process-automation/for-construction, /for-education, /for-insurance, marketing-automation/for-retail, reporting-automation/for-saas) | Description 987–1004 px | Noindexed, so not shown in results. They are queued for a full rewrite before any re-index (lib/solution-indexing.ts). |
| /contact and /free-automation-audit | Shared H2 "Book a free audit" | The same contact component on two contact pages. The heading is accurate on both. |
| 182 `/solutions/*/for-*` | First H2 "The Problems This Solves for <industry>" shared by 14 services each | The text under it is the same shared industry copy, which is the reason these pages are noindexed. Varying only the heading would hide the duplication, not fix it. |
| /privacy-policy, /terms-conditions | Readability | Legal wording. Simplifying it could change its meaning. Needs owner or legal review if wanted. |
| /services/ai-reporting-automation | Title 61 chars / 575 px locally | The title comes from the ERP SEO fields (`lib/erp-edits.ts`), not the code. The local build used a cached ERP value. Live already serves a title within the limits. Edit it in the ERP if needed. |
| 4 URLs under /products/ai-workflow-business-process-automation/ | URL over 115 | Established, indexed and in the sitemap. The length comes from the category segment. A change would need 4 redirects, link and canonical updates, and would risk existing equity for a cosmetic threshold. |

---

## C. Noindex classification

**Method:**
- Every one of the 379 prerendered routes was fetched from the local production build. The live site returned the same robots values.
- For each route, the robots meta tag and X-Robots-Tag header were read, the canonical was read, sitemap inclusion was checked against all 7 child sitemaps (170 URLs), and inbound internal links were counted.

**Result:** 188 URLs are noindex. All of them are intentional and internally consistent:
- 182 are `/solutions/<service>/for-<industry>` pages (14 services × 13 industries). This is the crawler's 182.
- 6 are product guides in `NOINDEX_PRODUCT_PAGES`.

| Check | Result |
|---|---|
| Directive | `noindex, follow` on all 188, through the robots meta tag. There is no X-Robots-Tag header. |
| Canonical | Self-referencing on all 188. This does not conflict: the page names itself and asks not to be indexed. |
| Sitemap | 0 of 188 included |
| Internal links | 0 links from any crawled page. `isNoindexHref` renders links to these pages as plain text. |
| Indexable pages accidentally noindexed | **None.** Every service, solution hub, industry, platform, blog, case study, contact and parent product page is `index, follow`, self-canonical and in the sitemap. |
| Indexable pages missing from the sitemap | 0 |
| Sitemap URLs that are not indexable or not 200 | 0 |

The 21 `/solutions/*/with-*` URLs are not noindex. They return a permanent 308 to the matching `/platforms/*` page, or to the topic hub for Salesforce (`next.config.ts`, approved 18 Dec 2026), and are not in the sitemap. This was verified and left unchanged.

**Action taken:** none. Each directive has a recorded, defensible reason in `lib/solution-indexing.ts`. To re-index a page, rewrite it first, then add its path to `REINDEXED_FOR_INDUSTRY_PAGES` or remove it from `NOINDEX_PRODUCT_PAGES`.

**Full URL-level table:**

| URL | Current directive | Canonical | In sitemap | Page type | Recommended | Action taken | Reason |
|---|---|---|---|---|---|---|---|
| /products/ai-agents-platforms/ai-agent-platform | noindex, follow | self | No | Product guide (old template) | noindex, follow | None (preserved) | Thin or duplicates a stronger page; NOINDEX_PRODUCT_PAGES (approved 15 Dec 2026) |
| /products/ai-customer-support/ai-virtual-assistant | noindex, follow | self | No | Product guide (old template) | noindex, follow | None (preserved) | Thin or duplicates a stronger page; NOINDEX_PRODUCT_PAGES (approved 15 Dec 2026) |
| /products/ai-document-data-intelligence/ai-contract-analysis | noindex, follow | self | No | Product guide (old template) | noindex, follow | None (preserved) | Thin or duplicates a stronger page; NOINDEX_PRODUCT_PAGES (approved 15 Dec 2026) |
| /products/ai-finance-accounting/ai-expense-management-software | noindex, follow | self | No | Product guide (old template) | noindex, follow | None (preserved) | Thin or duplicates a stronger page; NOINDEX_PRODUCT_PAGES (approved 15 Dec 2026) |
| /products/ai-marketing-automation/ai-seo-automation-tools | noindex, follow | self | No | Product guide (old template) | noindex, follow | None (preserved) | Thin or duplicates a stronger page; NOINDEX_PRODUCT_PAGES (approved 15 Dec 2026) |
| /products/ai-sales-crm/ai-lead-generation-tools | noindex, follow | self | No | Product guide (old template) | noindex, follow | None (preserved) | Thin or duplicates a stronger page; NOINDEX_PRODUCT_PAGES (approved 15 Dec 2026) |
| /solutions/ai-agents/for-accounting-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-agents/for-construction | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-agents/for-ecommerce | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-agents/for-education | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-agents/for-healthcare | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-agents/for-insurance | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-agents/for-law-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-agents/for-logistics | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-agents/for-manufacturing | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-agents/for-real-estate | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-agents/for-restaurants | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-agents/for-retail | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-agents/for-saas | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-chatbots/for-accounting-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-chatbots/for-construction | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-chatbots/for-ecommerce | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-chatbots/for-education | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-chatbots/for-healthcare | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-chatbots/for-insurance | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-chatbots/for-law-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-chatbots/for-logistics | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-chatbots/for-manufacturing | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-chatbots/for-real-estate | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-chatbots/for-restaurants | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-chatbots/for-retail | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-chatbots/for-saas | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-voice-agents/for-accounting-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-voice-agents/for-construction | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-voice-agents/for-ecommerce | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-voice-agents/for-education | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-voice-agents/for-healthcare | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-voice-agents/for-insurance | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-voice-agents/for-law-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-voice-agents/for-logistics | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-voice-agents/for-manufacturing | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-voice-agents/for-real-estate | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-voice-agents/for-restaurants | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-voice-agents/for-retail | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-voice-agents/for-saas | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-workflow-automation/for-accounting-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-workflow-automation/for-construction | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-workflow-automation/for-ecommerce | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-workflow-automation/for-education | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-workflow-automation/for-healthcare | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-workflow-automation/for-insurance | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-workflow-automation/for-law-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-workflow-automation/for-logistics | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-workflow-automation/for-manufacturing | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-workflow-automation/for-real-estate | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-workflow-automation/for-restaurants | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-workflow-automation/for-retail | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/ai-workflow-automation/for-saas | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/appointment-booking-automation/for-accounting-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/appointment-booking-automation/for-construction | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/appointment-booking-automation/for-ecommerce | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/appointment-booking-automation/for-education | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/appointment-booking-automation/for-healthcare | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/appointment-booking-automation/for-insurance | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/appointment-booking-automation/for-law-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/appointment-booking-automation/for-logistics | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/appointment-booking-automation/for-manufacturing | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/appointment-booking-automation/for-real-estate | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/appointment-booking-automation/for-restaurants | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/appointment-booking-automation/for-retail | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/appointment-booking-automation/for-saas | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/business-process-automation/for-accounting-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/business-process-automation/for-construction | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/business-process-automation/for-ecommerce | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/business-process-automation/for-education | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/business-process-automation/for-healthcare | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/business-process-automation/for-insurance | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/business-process-automation/for-law-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/business-process-automation/for-logistics | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/business-process-automation/for-manufacturing | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/business-process-automation/for-real-estate | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/business-process-automation/for-restaurants | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/business-process-automation/for-retail | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/business-process-automation/for-saas | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/crm-automation/for-accounting-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/crm-automation/for-construction | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/crm-automation/for-ecommerce | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/crm-automation/for-education | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/crm-automation/for-healthcare | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/crm-automation/for-insurance | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/crm-automation/for-law-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/crm-automation/for-logistics | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/crm-automation/for-manufacturing | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/crm-automation/for-real-estate | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/crm-automation/for-restaurants | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/crm-automation/for-retail | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/crm-automation/for-saas | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/customer-support-automation/for-accounting-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/customer-support-automation/for-construction | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/customer-support-automation/for-ecommerce | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/customer-support-automation/for-education | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/customer-support-automation/for-healthcare | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/customer-support-automation/for-insurance | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/customer-support-automation/for-law-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/customer-support-automation/for-logistics | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/customer-support-automation/for-manufacturing | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/customer-support-automation/for-real-estate | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/customer-support-automation/for-restaurants | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/customer-support-automation/for-retail | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/customer-support-automation/for-saas | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/document-automation/for-accounting-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/document-automation/for-construction | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/document-automation/for-ecommerce | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/document-automation/for-education | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/document-automation/for-healthcare | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/document-automation/for-insurance | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/document-automation/for-law-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/document-automation/for-logistics | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/document-automation/for-manufacturing | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/document-automation/for-real-estate | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/document-automation/for-restaurants | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/document-automation/for-retail | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/document-automation/for-saas | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/invoice-automation/for-accounting-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/invoice-automation/for-construction | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/invoice-automation/for-ecommerce | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/invoice-automation/for-education | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/invoice-automation/for-healthcare | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/invoice-automation/for-insurance | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/invoice-automation/for-law-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/invoice-automation/for-logistics | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/invoice-automation/for-manufacturing | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/invoice-automation/for-real-estate | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/invoice-automation/for-restaurants | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/invoice-automation/for-retail | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/invoice-automation/for-saas | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/lead-generation-automation/for-accounting-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/lead-generation-automation/for-construction | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/lead-generation-automation/for-ecommerce | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/lead-generation-automation/for-education | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/lead-generation-automation/for-healthcare | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/lead-generation-automation/for-insurance | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/lead-generation-automation/for-law-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/lead-generation-automation/for-logistics | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/lead-generation-automation/for-manufacturing | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/lead-generation-automation/for-real-estate | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/lead-generation-automation/for-restaurants | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/lead-generation-automation/for-retail | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/lead-generation-automation/for-saas | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/marketing-automation/for-accounting-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/marketing-automation/for-construction | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/marketing-automation/for-ecommerce | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/marketing-automation/for-education | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/marketing-automation/for-healthcare | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/marketing-automation/for-insurance | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/marketing-automation/for-law-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/marketing-automation/for-logistics | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/marketing-automation/for-manufacturing | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/marketing-automation/for-real-estate | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/marketing-automation/for-restaurants | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/marketing-automation/for-retail | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/marketing-automation/for-saas | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/reporting-automation/for-accounting-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/reporting-automation/for-construction | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/reporting-automation/for-ecommerce | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/reporting-automation/for-education | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/reporting-automation/for-healthcare | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/reporting-automation/for-insurance | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/reporting-automation/for-law-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/reporting-automation/for-logistics | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/reporting-automation/for-manufacturing | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/reporting-automation/for-real-estate | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/reporting-automation/for-restaurants | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/reporting-automation/for-retail | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/reporting-automation/for-saas | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/sales-automation/for-accounting-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/sales-automation/for-construction | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/sales-automation/for-ecommerce | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/sales-automation/for-education | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/sales-automation/for-healthcare | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/sales-automation/for-insurance | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/sales-automation/for-law-firms | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/sales-automation/for-logistics | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/sales-automation/for-manufacturing | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/sales-automation/for-real-estate | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/sales-automation/for-restaurants | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/sales-automation/for-retail | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |
| /solutions/sales-automation/for-saas | noindex, follow | self | No | Solution × industry variant | noindex, follow | None (preserved) | Shared industry copy (~80% identical across services); REINDEXED_FOR_INDUSTRY_PAGES empty |

The 21 redirected `/solutions/*/with-*` URLs (308, not part of the noindex count):
- ai-chatbots/with-salesforce, ai-chatbots/with-zapier
- ai-workflow-automation/with-hubspot, ai-workflow-automation/with-n8n, ai-workflow-automation/with-salesforce, ai-workflow-automation/with-zapier
- crm-automation/with-airtable, crm-automation/with-hubspot, crm-automation/with-salesforce
- customer-support-automation/with-zapier
- document-automation/with-airtable, document-automation/with-n8n, document-automation/with-salesforce
- lead-generation-automation/with-hubspot, lead-generation-automation/with-salesforce
- marketing-automation/with-hubspot, marketing-automation/with-salesforce
- reporting-automation/with-n8n, reporting-automation/with-salesforce
- sales-automation/with-hubspot, sales-automation/with-salesforce

---

## D. Technical changes

**Metadata**
- Six titles were shortened below 561 px (now 528–556 px).
- Four descriptions were shortened below 985 px at 14px Arial (now 924–959 px).
- Each edit is in the page's own content file. There is no shared metadata template to blame: titles and descriptions are written per page, and the earlier passes already fixed the length rules in `lib/seo.ts`.

**Heading structure**
- `ProductLeadForm` hero card: the H2 became a styled `<p>`, with no visual change (checked in headless Chrome at 1440, 820 and 390 px). This removed the same H2 from the top of 301 pages. The first H2 on each page is now its real first section, for example "AI Process Automation at a Glance".
- Three content headings were changed so they are distinct, and one H2 was shortened. They are listed in B.
- **Multiple H2s were kept.** Long pages use H2 for sections and H3 for sub-sections. The footer's 6 column headings ("Services", "Company", "Platforms", "Industries", "Contact", "Get in Touch") are H2s in a `<footer>` landmark, which is a normal pattern. They were left unchanged because removing them would hurt screen-reader navigation without any SEO benefit.
- **Long H2s were kept.** 71 H2s over 70 characters remain, but only in later positions on the page. They are descriptive section headings, such as "Prior Authorization and Revenue Cycle Automation: Preparing the Work, Not Making the Decision". The brief says not to shorten a heading if that makes the section unclear. Most also sit in content already reviewed in earlier rewrites.

**Images**
- New shared helper `lib/figure-alt.ts` (`splitAlt`). It now splits at ": " or at the first sentence end, within 100 characters. It replaces the two copies that were in `components/pillar/shared.tsx` and `app/blog/[slug]/page.tsx`.
- The full description still renders as a visible "Text version of this diagram", so no information was removed.
- Two case-study alts were shortened, and one blog alt was given a split point.
- `public/case-study/ai-reception.jpeg` was recompressed from 157 KB to 85 KB, at the same path and dimensions.
- `dashboard.jpeg` (207 KB raw) was left alone, because it is only served through `next/image` (q60, under 100 KB as served).
- Loading behavior is unchanged: the hero logo is preloaded, and diagrams lazy-load.

**External links**
- No changes. The 73 pages with more than 10 unique external links are product guides and blog posts. Their links are primary-source citations: vendor documentation, legislation and regulators. The research standard for those pages requires them.
- Repeats on a page are an inline citation plus the same source in the sources list. That is by design.
- No irrelevant or wrong-destination links were found.

**External link status: 1,536 unique URLs checked**
- No URL returned 404 or 410.
- 94 failed for an automated client:
  - 71 returned 403 from sites that block bots: help.shopify.com (50), make.com (4), doi.org (4), w3.org (2), clio.com (2), docs.indeed.com (2), and one each from nacha.org, ico.org.uk, hcrlaw.com, personio.de, calcivilrights.ca.gov, law.stanford.edu and academic.oup.com.
  - 12 were legislation.gov.uk timeouts, plus one 502. All 12 returned 200 when retried one at a time; one of them redirects to its /made version.
  - 1 was an ellucian.com header-size error. It returned 200 on retry.
  - 5 returned Facebook/Meta 400s.
  - 5 did not respond from this machine: otexts.com (2), payablesplace.ardentpartners.com and docs.bromcom.com (2).
- All 8 Meta and non-responding URLs loaded with HTTP 200 and the expected page title from a second network (web fetch).
- The crawler's "4xx" and "no response" URLs are almost certainly among these. Without the export I cannot name them exactly. **No URL was replaced**, because none is broken and inventing replacements is not allowed.

**Structured data**
- No schema changes.
- JSON-LD parses on all 379 routes, and every image URL it references returns 200.
- Present and complete: Organization, WebSite, BreadcrumbList (names and item URLs), FAQPage (each Question has name and acceptedAnswer.text), BlogPosting and Article (headline, image, datePublished, dateModified, author, publisher). Service, AboutPage, ContactPage and CollectionPage are also present; Google has no rich result for these types.
- See F for the unconfirmed warning.

**URLs and redirects:** none changed. No redirects were added.

**Shared components and templates**
- `components/products/ProductLeadForm.tsx`: hero heading element only.
- `components/pillar/shared.tsx` and `app/blog/[slug]/page.tsx`: import of the shared alt splitter.
- `lib/figure-alt.ts`: new file.

---

## E. Validation results

**Re-check, 19 Dec 2026 (later the same day).** The same crawl brief was supplied again with the same counts. The local production build (which also includes the new /blog/ai-security-questionnaire-automation) was re-crawled: 380 routes.

- Every metric matches the post-fix crawl above: H1 over 70 = 0, alt over 100 = 0, images missing size = 0, descriptions over 155 = 0, repeated H2 within a page = 0, JSON-LD parse errors = 0, duplicate title or description tags = 0, noindex = 188 (unchanged and intentional).
- The only differences are 1 new route (the new post) and 74 pages with more than 10 external links instead of 73 (the new post, whose links are primary-source citations).
- The 21 non-200 routes are the intentional 308 redirects of the with-* URLs, the same as before.
- The crawler counts will only fall after these changes are deployed and the site is re-crawled. No new code changes were needed.


All results are from the local production build (`next build`, then `next start`), after the changes.

| Check | Result |
|---|---|
| Lint (`eslint .`) | 0 errors. 161 warnings, all pre-existing (unused imports and similar). |
| Type check (`tsc --noEmit`) | Pass, 0 errors |
| Production build | Pass. 393 static pages generated. The ERP revalidation logged "fetch failed", the known local IPv6 issue, unrelated. |
| Route statuses | 379 routes: 358 return 200, 21 return 308 (the with-* redirects). No status changed versus before. |
| Sitemap | 7 child sitemaps, 170 URLs, all 200 and indexable. 0 noindexed URLs in the sitemap. 0 indexable pages missing. |
| Canonicals | Self-referencing on all 358 pages that return 200. 0 changed versus before. |
| Indexing directives | 0 robots changes. 188 `noindex, follow` (intentional), 170 indexable. |
| Structured data | 0 JSON-LD parse errors on 379 routes. Schema image URLs: 46 of 46 return 200. |
| Redirects | 21 with-* return 308 to their recorded targets. No new redirects, chains or loops. |
| Internal links | 0 internal targets missing from the crawl (project crawler: 0 broken links, 0 duplicate titles, descriptions or H1s) |
| Titles and descriptions | 6 titles and 4 descriptions changed, all within limits. No duplicate title or description tags. |
| H1 | Exactly one on every page. 0 changed. |
| Alt over 100 | 0 (was 11) |
| Duplicate first-two H2s across indexable pages | Only /contact and /free-automation-audit remain ("Book a free audit"), kept on purpose. The 14-way "The Problems This Solves for …" repeats are on noindexed pages only. |
| Representative rendering (headless Chrome at 1440, 820 and 390 px) | /services/ai-automation, /industries/ai-automation-for-saas, /case-studies/ai-receptionist-lead-response-automation: no horizontal overflow, no console errors. Hero form renders and looks identical. The industry diagram shows the short alt and the "Text version" disclosure. |
| Conversion functionality | No change to the lead forms' fields, validation, submit endpoint or analytics events. Only the hero card heading element changed. CTAs, navigation and contact links are untouched. |

**Not performed:** a crawl with the original crawler (no export or tool access); Google Rich Results Test (needs the deployed URL); any production check of these changes (not deployed).

---

## F. Remaining issues

**Fixed in code (needs deployment to take effect)**
- Every item in section B.

**Requires production deployment**
- All changes above, plus the two new blog posts: /blog/shared-inbox-automation and /blog/failed-payment-recovery-automation. Both return 404 on live today, which is expected until deploy.

**Requires a fresh crawl**
- **Re-crawl after deploy.** The export used for this brief predates earlier fixes: it reported 32 long H1s where 0 exist now.
- **The rich-result warning.** Its URL was not supplied. The most likely source is the case-study Article. Its `image` pointed to a 157 KB raw JPEG, which is now 85 KB. Everything required and recommended is otherwise present. If the warning remains after deploy, open that URL in the crawler's structured-data tab, or run it through Google's Rich Results Test, and send me the property name.
- **The 4xx and no-response external URLs.** They are not identifiable without the export, and none of the 1,536 external links is broken. If the re-crawl still flags them, they are bot blocks; they could be excluded in the crawler's settings.

**Requires owner approval or external access**
- **ERP title.** The /services/ai-reporting-automation title ("AI Reporting Automation Services | Automated Business Reports", 61 characters) lives in the ERP's SEO fields. Live currently serves a compliant value; edit the ERP entry if this ever reappears.
- **Legal pages.** Readability of /privacy-policy and /terms-conditions can only be improved with legal review.
- **URL length.** Shortening the 4 long product URLs would need a redirect plan. Not recommended now.
- **Noindexed for-* pages.** Re-indexing any of the 182 needs a page-specific rewrite first. Policy is unchanged.

---

# Earlier passes (19 Dec, third pass and before)

## Third pass report (19 Dec 2026), unchanged

**Date:** 19 December 2026, third pass, in response to the "complete technical SEO and on-page remediation" brief. The earlier passes stay below, unchanged: Appendix B (morning of 19 Dec) and Appendix A (18 Dec).

**Scope rules followed:**
- No git command was run.
- Nothing was deployed or restarted.
- No server, DNS, TLS or caching change was made.
- No business fact was invented.
- No other project was modified. The Blockchain session that briefly took over this repository made no source changes (it confirmed this) and is now read-only here.

**Where each check ran:**
- **Live:** https://clickmastersaiautomation.com, crawled and measured on 19 Dec 2026.
- **Build:** a production build of the current source, served locally on port 3456 and compared with the build made before this pass.

---

## 1. Executive summary

**The crawl in the brief is out of date.**
- It reports 145 pages, 31 meta descriptions over 155 characters, long titles, pages up to 600 KB, 21 pages over 1 s, and a TTI of 8.3 s.
- The live site today has 168 indexable URLs, and none of those metadata problems exist on it. The 18 Dec work is already deployed.
- Every URL in the brief was rechecked one by one (section 4). The brief's figures are therefore treated as history. They were not used as instructions to rewrite good metadata again.

**Already fixed on the live site (verified, no change needed):**
- All 31 descriptions in priority 1 are 133–153 characters.
- All 31 titles in priority 2 are 42–60 characters, and their H1s are 58–70.
- Descriptions, titles and H1s are unique across all 168 pages.
- Each page has exactly one H1.
- Canonical URLs are correct on all 168 pages.
- The flagged image `steps-1920.webp` is now 60.4 KB (re-encoded on 18 Dec).

**Fixed in code this pass (not deployed):**
- `RelatedCards` (the related-pages grid on every hub and blog page) no longer uses framer-motion. Its cards fade in through the site's existing CSS scroll animation (`.reveal`).
- `CtaBand` (the closing call-to-action band) became a server component with a CSS hover effect.
- Both changes reduce hydration and animation work on mobile without changing HTML size.
- Two other changes were tried, measured and reverted because they made pages larger (section 3).

**Unresolved, with reasons:**
- **HTML size:** 44 pages are still over 300 KB. The cause is long, content-rich pages plus the RSC payload that every Next.js App Router page carries. The only way under 300 KB is cutting content, which the brief rules out. Compressed transfer on the largest page is about 81 KB.
- **Response time:** pages are served prerendered from cache, with about 250 ms server time on a reused connection. Readings over 1 s come from connection setup at the measuring location, not from rendering.
- **Owner-side:** one title is set in the ERP, the `www` certificate is a server item, and GA4 tags in GTM need container access (section 6).

## 2. Repository investigation

| Area | Where it lives |
|---|---|
| Framework | Next.js 16.2.9 App Router (Turbopack), React 19, TypeScript, Tailwind v4 |
| Hub templates | `app/services/[serviceSlug]`, `app/solutions/[service]`, `app/industries/[slug]`, `app/platforms/[slug]`, all rendering `components/pillar/PillarPage.tsx` |
| Product pages | `components/products/ProductPage.tsx`, a client component of 728 lines |
| Blog | `app/blog/[slug]/page.tsx`, with content in `content/blog/*.ts` |
| Metadata | `generateMetadata` in each route, then `withEditedPageSeo` (the ERP can override, revalidated every 60 s), then `withSocialDefaults` |
| Structured data | `lib/organization.ts` (Organization, WebSite, Person), `components/seo/HubJsonLd.tsx` (Service, WebPage, BreadcrumbList, FAQPage), `components/seo/PageJsonLd.tsx` |
| Sitemaps | a sitemap index plus 7 child sitemaps (168 URLs) |
| Internal links | `lib/link-graph.ts`, `lib/internal-links.ts`, `components/seo/RelatedLinks.tsx`, `components/seo/RelatedCards.tsx` |
| Images | `next/image` with pre-generated 960, 1920 and 2560 variants in `public/images/blog/*` |
| Analytics | GTM loads on first interaction; a document-level click listener in `lib/analytics.ts` reads `data-cta-position` attributes |

## 3. Root-cause findings

### 3.1 Metadata, titles and H1s (priorities 1 and 2)

**Cause:** the crawl in the brief predates the 18 Dec deploy, which rewrote these fields.

**Current state:**
- Live and build both show 0 descriptions over 155 characters, 0 duplicates, 0 H1s over 70 and 0 pages with an H1 count other than 1.
- The 31 titles and H1s in priority 2 are already distinct by page type:
  - service pages say "Services" or "Development";
  - solution pages say "Examples";
  - industry pages say "AI Automation for [industry]";
  - platform pages name the platform.
- Because of that, closely related topics such as BPA service vs BPA examples vs BPA software do not compete with each other.
- Rewriting these again would only add churn.

**One exception:** `/services/ai-reporting-automation` gets a 61-character title from the ERP override when the build runs. The code title is 47 characters. The owner must shorten it in the ERP (section 6).

### 3.2 HTML size (priority 3)

The largest page is `/services/business-process-automation`, at 449.7 KB. Measured breakdown:

| Part | Size |
|---|---:|
| RSC flight payload (`self.__next_f`) as served | 232 KB (208 KB decoded) |
| Main content markup | 166 KB, of which about 57 KB is visible text |
| Header and mega menu | 29.6 KB |
| Footer | 10.4 KB |
| JSON-LD | 12.3 KB |

**Why it is large:**
- **The RSC payload.** Next.js App Router puts the server component tree into every page so React can hydrate and navigate on the client. That roughly doubles the bytes of any server-rendered content. It can't be switched off in this framework.
- **Long pages.** These pages are long on purpose: 21 sections, 8 tables, 18 FAQs.
- **Classes are not the problem.** They are already short and aliased (`pl-td`, `pl-label`, `pillar-card`). No single repeated pattern costs more than about 5 KB.
- **No hidden or duplicated content.** There is no hidden DOM content, no duplicated section, and no oversized embedded data.
- **Small client props.** The only client components with props on these pages are the hero form, the table of contents, the mobile CTA, `HubJsonLd` and `RelatedCards`, and their props are small.

**Ideas tested and rejected, with measurements:**

| Idea | Result | Decision |
|---|---|---|
| Render the static pillar sections as one HTML string (`dangerouslySetInnerHTML`) to drop React element overhead | Next escapes every `<` and `>` in the inline payload as `\u003c` and `\u003e`. `<main>` as a string would cost about 210 KB in the payload, while the section rows currently cost 98 KB (the whole payload is 238 KB). | Rejected: pages would get larger |
| Make `RelatedCards` a server component | +5 to 9 KB HTML per page (the rendered card tree is larger than the props); 45 pages over 300 KB instead of 44 | Reverted to client; framer-motion removed instead |
| Make `HubJsonLd` a server component | +1.8 KB per hub page (the JSON-LD string serialized a second time) | Reverted to client, with a comment recording why |
| Lazy-render the mega menu | It would cut about 30 KB from every page, but it would also remove the main navigation links from the HTML crawlers see | Not done: the brief says to keep useful internal links |

**Is it an SEO problem?** At this size, no.
- Google reads far more of a page than this, so nothing is cut off.
- The largest page is about 81 KB compressed.
- TTFB and LCP are fine (section 4).
- The 300 KB figure is a crawl-tool threshold, not a ranking factor. Getting under it would mean removing sections, which the brief forbids.

### 3.3 Server response time (priority 4)

Measured live on 19 Dec on 10 of the brief's slow URLs, 3 requests each:

| Measurement | Result |
|---|---|
| Responses | 200, served with `x-nextjs-cache: HIT`, `x-nextjs-prerender: 1`, `Cache-Control: s-maxage=3600, stale-while-revalidate` |
| New connection | about 0.95–1.0 s to first byte, made of DNS + TCP + TLS (about 0.50–0.76 s at about 250 ms round-trip from this machine) plus about 0.45 s |
| Reused connection | 0.248 s to first byte for `/services/business-process-automation` (the brief's 2.6 s page), which is about one network round trip |
| Live crawl this morning (keep-alive) | p50 260 ms, max 963 ms, 0 pages over 1 s |

**Cause of the brief's readings:** connection setup from the crawler's location, plus the occasional request that lands on a cache refresh. Rendering is not slow.
- Pages are prerendered (SSG).
- The ERP metadata fetch runs during revalidation, and stale-while-revalidate serves the cached page in the meantime.
- No route does per-request database work.

There's no code change that would help, and none was made.

### 3.4 JavaScript and mobile (priority 5)

**Live mobile Lighthouse, 19 Dec** (from Appendix B), already much better than the brief's baseline:

| Metric | Brief baseline | Live 19 Dec |
|---|---|---|
| TTI | 8.3 s | 4.1 s (home), 4.4–4.5 s (agent page) |
| Unused JavaScript | 172 KB | 24 KB |
| LCP | | 1.5–1.6 s |
| Redirect cost | 630 ms | none |

**What still costs JavaScript:**
- framer-motion `LazyMotion` animations in client components.
- `ProductPage.tsx`, which is entirely client-side. All 65 product pages ship their whole content as props and hydrate every section.

**Changed this pass:** the two site-wide components that used framer-motion only for decoration:
- `RelatedCards` now uses the CSS `.reveal` scroll-driven animation. Hydration no longer attaches observers or animation state to each card.
- `CtaBand` is a server component, and its hover scale is CSS.

Analytics, consent, forms and the GTM loader were not touched.

### 3.5 Images (priority 6)

- `public/images/blog/how-to-automate-a-business-process/steps-1920.webp` is 60,370 bytes on disk, re-encoded on 18 Dec. The brief's figure predates that.
- The 960 and 2560 variants are 61.9 KB and 81.6 KB.
- The original `steps.webp` (236 KB) is not referenced by any page.
- Across the site, 243 images were checked in Appendix B. All are 100 KB or less, and none is missing alt text.

No change was needed.

### 3.6 Content and intent overlap (priority 7)

- No mass rewrite was done, as the brief asks.
- The related groups (BPA, workflow, RPA, agents, chatbots, support, leads, CRM, marketing, reporting, voice) are already differentiated by page type: services sell the work, solutions show examples, products cover software, industries give sector advice.
- That split is visible in the titles and H1s (section 3.1). Descriptions and H1s are unique across all 168 pages.
- The 182 `for-*` and 21 `with-*` near-duplicates were already noindexed on purpose.
- Nothing was merged, redirected or newly noindexed.

### 3.7 Organization entity (priority 9)

`lib/organization.ts` already follows the brief's rules:
- **The AI practice:** name, URL, logo, a founder (Amjad Khan, `/#founder`), founding year 2022 (owner-confirmed), no street address (none is published), and no `sameAs` until the owner gives profile URLs.
- **The parent, Clickmasters:** `sameAs` and the Islamabad address exactly as clickmasters.pk publishes them, plus `subOrganization` links to the two sister practices (owner decision, 19 Dec).

There are no conflicting entities and no `@id` conflicts on any of the 168 pages. No change was needed.

### 3.8 Conversion paths (priority 11)

The homepage has no form of its own, and that is intentional:
- Every primary CTA on it leads to `/free-automation-audit` or `/contact`, and both pages have a working lead form (verified in the build).
- Hub pages have their own hero form and a sticky mobile CTA.

All CTA positions still carry `data-cta-position`, so the `audit_cta_click` event keeps firing after the changes (verified on 6 page types).

## 4. Implementation log

| # | Component and affected URLs | Root cause | File | Change | Validation |
|---|---|---|---|---|---|
| 1 | `RelatedCards`: the related-pages grid on all service, solution, industry, platform and blog pages, and inside product pages | Each card was a framer-motion element with a `whileInView` observer and staggered delays: client animation work for a decorative fade | `components/seo/RelatedCards.tsx` | Removed the framer-motion import and `fadeUp`. Each card is wrapped in `<div className="reveal">` (the existing CSS scroll animation, `app/globals.css`, which honours reduced motion). It stays a client component because its props are smaller than a server-rendered tree (measured). | Build and lint pass. 9 cards render on BPA and on the CRM–ERP blog post; links and `noindex` handling are unchanged. |
| 2 | `CtaBand`: the closing CTA on hub and blog pages, the homepage, case studies and CMS pages | A client component used only for a hover scale (`motion.a whileHover`) | `components/landingPage/CtaBand.tsx` | Removed `"use client"` and framer-motion. The link is a plain `<a>` with `transition-transform hover:scale-[1.04] active:scale-[0.97] motion-reduce:transform-none`. | `data-cta-position="page-end"` is present; build passes. |
| 3 | `HubJsonLd`: structured data on hubs | Tested as a server component; it made each page about 1.8 KB larger | `components/seo/HubJsonLd.tsx` | Left as a client component, with a comment recording the measurement. Output is unchanged. | Schema check: 0 parse errors |

No other file was changed in this pass. The changes from earlier on 19 Dec (Appendix B, section 5) are still in place and still undeployed.

## 5. Before-and-after evidence

### 5.1 Metadata (all 168 pages)

| Check | Brief's crawl | Live 19 Dec | Build after this pass |
|---|---|---|---|
| Descriptions over 155 characters | 31 flagged | 0 | 0 |
| Titles over 60 characters | many flagged | 0 | 1 (the ERP override, section 3.1) |
| H1s over 70 characters | many flagged | 0 | 0 |
| Pages with an H1 count other than 1 | | 0 | 0 |
| Duplicate titles, descriptions or H1s | 0 | 0 | 0 |
| Canonical mismatches | | 0 | 0 |

### 5.2 HTML size of the brief's 28 URLs (KB, uncompressed)

**Build before** is the build made before this pass (sizes4); **build after** is the final build.

| URL | Brief's crawl | Live 19 Dec | Build before | Build after |
|---|---:|---:|---:|---:|
| `/services/robotic-process-automation` | 600 | 278.5 | 280.1 | 280.4 |
| `/services/ai-reporting-automation` | 560 | 439.2 | 441.1 | 441.3 |
| `/services/business-process-automation` | 546 | 447.8 | 449.7 | 449.8 |
| `/services/ai-knowledge-assistants` | 530 | 415.7 | 417.3 | 417.7 |
| `/industries/ai-automation-for-finance-accounting` | 514 | 425.6 | 427.3 | 427.4 |
| `/services/ai-chatbots` | 499 | 396.2 | 397.9 | 398.0 |
| `/services/ai-agent-development` | 479 | 292.9 | 294.5 | 294.6 |
| `/solutions/appointment-booking-automation` | 464 | 368.0 | 369.7 | 369.8 |
| `/solutions/lead-generation-automation` | 458 | 356.2 | 357.9 | 358.0 |
| `/solutions/marketing-automation` | 453 | 358.7 | 360.4 | 360.5 |
| `/services/ai-lead-generation` | 453 | 370.2 | 371.9 | 372.0 |
| `/solutions/customer-support-automation` | 450 | 357.1 | 358.8 | 358.9 |
| `/platforms/gohighlevel-automation-services` | 449 | 360.6 | 362.3 | 362.5 |
| `/industries/ai-automation-for-ecommerce` | 448 | 351.0 | 352.7 | 352.8 |
| `/solutions/sales-automation` | 446 | 353.0 | 354.7 | 354.8 |
| `/solutions/ai-chatbots` | 446 | 347.6 | 349.3 | 349.4 |
| `/services/ai-voice-agents` | 444 | 366.0 | 367.6 | 367.8 |
| `/services/ai-workflow-automation` | 443 | 394.6 | 396.3 | 396.5 |
| `/solutions/ai-agents` | 441 | 345.3 | 346.9 | 347.0 |
| `/solutions/document-automation` | 440 | 351.5 | 353.1 | 353.1 |
| `/solutions/crm-automation` | 438 | 348.0 | 349.7 | 349.8 |
| `/solutions/invoice-automation` | 435 | 346.6 | 348.3 | 348.4 |
| `/services/data-and-integration` | 431 | 346.5 | 348.1 | 348.3 |
| `/solutions/ai-workflow-automation` | 430 | 343.6 | 345.2 | 345.3 |
| `/solutions/ai-voice-agents` | 428 | 340.8 | 342.4 | 342.6 |
| `/services/ai-agents-and-assistants` | 424 | 341.6 | 343.2 | 343.4 |
| `/solutions/reporting-automation` | 424 | 339.0 | 340.7 | 340.8 |
| `/solutions/business-process-automation` | 423 | 340.1 | 341.7 | 341.9 |

**All 168 pages:**

| Measure | Build before | Build after |
|---|---:|---:|
| Median | 215.9 KB | 215.9 KB |
| Largest | 449.7 KB | 449.8 KB |
| Pages over 300 KB | 44 | 44 |
| Total change | | +16.9 KB (+0.04%) |

**Reading the table:**
- Every page is already 20–55% smaller live than in the brief's crawl, from the 18 Dec work.
- This pass is size-neutral, by design (section 3.2).
- The small increases (100–566 bytes on affected pages) come from `CtaBand`'s server-rendered tree and its CSS hover classes.

### 5.3 Response time

See section 3.3.
- Live crawl this morning: p50 260 ms, 0 pages over 1 s.
- Reused connection on the brief's 2.6 s page: 248 ms.

### 5.4 JavaScript

Lighthouse was not rerun for this pass, for two reasons:
- The changes are not deployed.
- This machine's network inflates Speed Index locally. Before any deploy, the document took 1.3 s to arrive here.

The expected effect is less hydration and animation work in two site-wide components. framer-motion is still loaded by other components, so the bundle stays the same size. **No score improvement is claimed.**

After the next deploy, run PageSpeed Insights (mobile) on `/`, `/services/business-process-automation` and `/blog/crm-erp-integration`, and compare TBT and TTI with Appendix B, section 6.

### 5.5 Images

`steps-1920.webp`: the brief's crawl flagged it as over 100 KB; it is now 60.4 KB. Site-wide: 243 of 243 images are 100 KB or less, and 0 are missing alt text (Appendix B).

### 5.6 Structured data and indexation (build after this pass, all 168 pages)

| Check | Result |
|---|---|
| Sitemap | 168 URLs: 168 return 200 and 168 are indexable. 0 are missing from the sitemap and 0 sitemap entries fail. |
| Links and redirects | 0 broken internal links, 0 redirect chains |
| JSON-LD | 0 parse errors, 0 pages with more than one FAQPage, 0 FAQ questions not visible on the page, 0 `@id` conflicts |
| Organization | `subOrganization` on 168 of 168 pages; Person present on `/about` |
| Blog | 44 of 44 bylines read "Amjad Khan", linked to `/about#founder` |
| Robots | 0 pages accidentally noindexed |

Issues the crawl still reports (unchanged and known):
- thin main content on `/contact` (a contact page; it is not padded on purpose);
- no contextual inbound links to `/privacy-policy` and `/terms-conditions` (footer links only);
- 1 long title (the ERP override).

### 5.7 Build and tests

All passed in this pass:

| Check | Result |
|---|---|
| ESLint on the changed files | passed |
| `tsc --noEmit` | passed |
| Production builds (`next build`) | 3 builds, all exit 0 |
| Local crawl (`scripts/seo-audit-crawl.mjs`) | completed |
| Schema check | completed |
| Functional check on 6 page types | completed: related cards, CTA band, CTA positions, forms and robots meta |

## 6. Owner-dependent tasks

1. **Deploy** this branch. None of the 19 Dec changes is live until then.
2. **ERP:** shorten the SEO title for `/services/ai-reporting-automation` to 60 characters or fewer, or clear it so the code title is used ("AI Reporting Automation Services | Clickmasters", 47 characters).
3. **GTM:** add GA4 event tags for the dataLayer events the site already sends: `generate_lead`, `click_to_call`, `click_to_email`, `whatsapp_click`, `calendar_booking` and `audit_cta_click`. This needs access to the container.
4. **Server:** add `www.clickmastersaiautomation.com` to the TLS certificate. Today it covers the apex domain only.
5. **Entity:** send Amjad Khan's LinkedIn URL and a short bio. Send any official profiles of the AI practice for `sameAs`. Correct the founding year to 2022 on the parent's Clutch and TechBehemoths profiles.
6. Everything else in `reports/owner-and-marketing-pack-ai-automation.md`: case-study evidence, directories, backlink exports and outreach.

## 7. Outstanding issues

| Issue | Why it is unresolved | What is needed | Next action |
|---|---|---|---|
| 44 pages over 300 KB of HTML | It comes from content length plus the payload Next.js adds to every page. Every reduction tested either made pages larger or would remove content or navigation links. | A decision that the threshold is worth cutting content for. There is no SEO evidence that it is. | Keep it as a monitored metric, not a defect. If pages grow much further, split the longest pillar page into a hub and a guide on editorial grounds, not for byte count. |
| Product pages are all client-side (`ProductPage.tsx`, 65 pages) | A 728-line refactor into server sections with small client parts (hero animation, form). It is larger than this pass and needs its own visual QA. | Developer time and a before-and-after Lighthouse run on the live site | Separate ticket. Convert section by section: points, cards and steps to server components with `.reveal`, and keep the form and hero as client components. Measure HTML size too, because server trees can be larger than props (section 3.2). |
| TBT and TTI not re-measured for this pass | The changes are not deployed, and the local network distorts Lighthouse here | A deploy | Run PageSpeed Insights (mobile) on the 3 URLs in 5.4 |
| ERP title, GA4 tags in GTM, `www` certificate | Owner or server access | See section 6 | See section 6 |

---

# Appendix B: earlier 19 December pass (unchanged)

**Date:** 19 December 2026. This is the second pass. The first pass, of 18 Dec, is kept in full as Appendix A.

**Baseline:** the crawl of 16 December 2026, 18:50 Asia/Karachi, and the workbook `ranking-audit-2026-12-16.xlsx`:
- the `AIA` rows of its Checks sheet;
- the 33 AI Automation phrases in its Keyword map;
- the PageSpeed and Ubersuggest sheets;
- the PF tickets.

**Supporting pack:** `reports/owner-and-marketing-pack-ai-automation.md` (7 sections: directories, profile copy, case-study briefs, author request, backlink export request, outreach plan, buyer-search destinations).

**Scope rules followed on 19 Dec:**
- No git command of any kind was run in this repository.
- Nothing was deployed, and no production service was restarted.
- No server, DNS, TLS, nginx, PM2 or caching change was made.
- No account, listing, submission or outreach message was created.
- Nothing was invented: no address, profile URL, client, result, price, review, certification, partner status, author credential or tracking ID.

**Where each check ran:**
- **Live:** https://clickmastersaiautomation.com, checked on 19 Dec 2026. The 18 Dec work is live; the changes in section 4 are not.
- **Build:** a production build of the current source, served locally on port 3456. Section 4 changes are verified there and reach the live site only after a deploy.

---

## 1. Executive summary

- **The crawl health of 16 Dec is preserved, and the 18 Dec fixes are live and holding.** On the live site, 19 Dec:
  - all 168 sitemap URLs return 200, are indexable and self-canonical;
  - 0 broken internal links and 0 orphans;
  - 0 descriptions over 155 characters (baseline 31), 0 H1s over 70 (baseline 32), 0 titles over 60;
  - 19 of 33 curated phrases are on their target pages (baseline 9). Those 19 carry 97.9% of the map's search volume;
  - median TTFB 260 ms, with no page over 1 s (baseline 0.514 s, with 21 pages over 1 s);
  - mobile Lighthouse TTI 4.1–4.5 s (baseline 8.3 s), unused JavaScript 23–24 KB (baseline about 172 KB), and no redirect opportunity (baseline about 630 ms).
- **Done in the build on 19 Dec:**
  - **PF-05, named author.** All 44 posts are bylined to Amjad Khan, Founder and CEO (your decision of 19 Dec). One Person `@id` is used by the Organization's `founder`, by every BlogPosting's `author` and by /about.
  - **PF-02, cross-site entity:**
    - `parentOrganization` now uses clickmasters.pk's own `@id` and lists the Blockchain and UK practices as `subOrganization`;
    - /about and the footer link to both sister sites, each with its own focus;
    - llms.txt states the relationship.
  - **Partner honesty.** The n8n, Make and Zapier pages now say Clickmasters isn't listed in those vendors' partner directories.
  - **Fabricated testimonials.** An unused component holding four invented testimonials was deleted.
  - **External links.** Of the 1,507 unique external links, 3 were genuinely broken. All 3 were replaced with verified sources that support the same sentence. The other 44 failures were bot blocks, rate limits or blocks from this network, and those links were kept.
- **Not published:** no case studies (you confirmed there's no evidence yet), no prices, and no address or profile URLs that don't exist.
- **Still open:**
  - HTML weight (44 of 168 pages over 300 KB). About 52% of each large page is the Next.js RSC payload, and the largest page is 81 KB compressed;
  - the `www` TLS certificate (server work);
  - a GA4 event tag in GTM;
  - all off-site work: directories, reviews, outreach, backlink data.

**Validation on 19 Dec:**
- **Production build:** 3 runs, all passed, including the TypeScript check.
- **ESLint:** passed on every changed file.
- **Crawl:** `scripts/seo-audit-crawl.mjs`, on the live site and on the build.
- **Structured data:** a custom JSON-LD check of 168 pages: parsing, FAQ matched to visible content, `@id` consistency, authors and `subOrganization`.
- **Keywords:** the 33-phrase coverage check, on live and build.
- **External links:** a full check, with failures retested by curl and from a second network.
- **Images:** size and alt check of 243 served images.
- **Mobile performance:** Lighthouse 13, two runs each on the live home and agent-development pages.
- **Not run:** no unit-test suite exists. No PageSpeed Insights run (Google's servers) was done, and no manual device test.

## 2. 16 December audit baseline

| Area | Baseline |
|---|---|
| **Crawl and index** | 324 internal URLs; 145 HTML pages, all indexable; 0 non-200; sitemap 145; 0 orphans; 0 pages with fewer than 3 inlinks; max depth 2; median 22 inlinks; canonicals 145 of 145 |
| **Metadata** | 0 titles over 60; 31 descriptions over 155; 32 H1s over 70; 0 duplicates; 2 pages under 300 words; 0 near-duplicates |
| **Weight and speed** | HTML median 206.9 KB, max 599.8 KB, 43 pages over 300 KB; response median 0.514 s, max 2.626 s, 21 pages over 1 s |
| **Images and links** | 137 images, 1 over 100 KB, 0 missing alt; 3 external URLs failing |
| **Schema and security** | Structured data on 145 of 145 pages; 0 errors or warnings; 6 of 6 security-header categories |
| **PageSpeed, mobile** | LCP 1.8 s, CLS 0, TBT 55 ms, FCP 1.8 s, SI 1.8 s, **TTI 8.3 s**; unused JS about 172 KB; redirects about 630 ms |
| **PageSpeed, desktop** | LCP 503 ms, CLS 0, TBT 186 ms, FCP 483 ms, SI 755 ms, TTI 2.9 s; unused JS about 197 KB; redirects about 161 ms |
| **Ubersuggest (estimates)** | 3 keywords, about 5 visits a month, authority 6 (9 on 3 Dec), 484 backlinks, 437 referring domains, 479 follow and 5 nofollow. Best ranking: "robotic process automation service" at position 67. |
| **AEO** | FAQ on 133 pages, FAQPage on 133, Service on 111, BlogPosting on 25, **Person on 145**, BreadcrumbList on 144 |
| **Entity and authors** | No `sameAs` or address in the Organization node. Generic byline on 24 posts. |
| **CRO** | Homepage: 1,857 words, 172 KB, 3 CTAs, 6 phone links, 1 email, 0 forms, "chat present", GTM present, GA4, Clarity and Hotjar "not detected", "1,000+ projects" claim |

## 3. Findings revalidated (19 Dec)

| Finding | Live, 19 Dec | Verdict and reason |
|---|---|---|
| Crawl, index and sitemap | 168 sitemap URLs, all 200, indexable, self-canonical; 0 found by crawl but missing from the sitemap; 0 broken internal links; robots disallows /admin, /api and /login | **Healthy and preserved.** The count rose from 145 to 168 because real pages were added (posts, guides). |
| Descriptions over 155 / H1s over 70 | 0 / 0 | **Fixed** (18 Dec, now live). Each page has exactly one H1. |
| Titles over 60 | 0 live. The build has 1: /services/ai-reporting-automation, whose ERP edit sets "AI Reporting Automation Services \| Automated Business Reports" (61 characters). The build fetches it, while the live page currently serves the 47-character code title. | **Owner:** shorten it in the ERP. Otherwise the next deploy will probably bring the 61-character title live. The code deliberately does not override ERP edits. |
| Pages under 300 words | 1: /contact (225 words). The second baseline page is no longer under 300. | **Kept as is.** /contact is a utility page: form, three phone numbers, email. Adding text would be filler. It isn't thin content in the search sense, because the page's purpose is complete. |
| HTML weight | 44 of 168 over 300 KB; median 214.3 KB; max 447.8 KB (baseline max 599.8 KB) | **Partly met.** See section 6. |
| Response time | p50 260 ms, p90 289 ms, max 963 ms; 0 over 1 s | **Passing.** Server-side; keep monitoring. |
| Images | 243 served images, all ≤ 100 KB; 0 missing alt | **Passing.** The images were re-encoded on 18 Dec. Alt text was not touched. |
| External links | 1,507 unique; 47 failed an automated fetch | **3 genuinely broken, now fixed** (section 4). The other 44 were kept: 24 bot blocks (403: Shopify Help, Make, DOI, ICO, Clio, Nacha), 5 Facebook and Meta pages returning 400 to bots, 9 legislation.gov.uk throttled responses (timeouts and 5xx; several of the same pages return 200 on a slow retry), and 6 URLs that this machine could not reach but that load normally (Ardent Partners, 2 Bromcom, 2 OTexts, from a second network; Ellucian by curl). |
| Person on all 145 pages | Still on every page | **Correct, not an error.** The site-wide Organization has a `founder` Person (Amjad Khan), so every page carries one nested Person. That Person is the founder relationship, not an author on every page. Since 19 Dec it has a stable `@id`. The only pages that use it as an **author** are the 44 blog posts. |
| FAQ and schema match | FAQPage on 153 build pages, at most 1 per page, every question visible | **Passing.** No hidden FAQ; no FAQ on pages without a visible one. |
| Mobile CWV and TTI | See section 6 | **TTI and unused JavaScript fixed** (GTM deferral, 18 Dec, live) |
| `www` TLS | `https://www.` fails (curl exit 60). The SAN covers the apex only. Valid to 11 Mar 2027. | **Outside scope:** server owner |
| Chat | No chat widget exists in the code | The audit's "chat present" most likely matched chatbot copy. There's nothing to track. |
| GA4 | GA4 G-4YTCQ78SGH and Clarity load inside GTM-5KDWQXP7, on first interaction | The audit's "not detected" is explained by the deferred load. **GTM has no GA4 event tag:** owner. |
| Cross-site links | None of the four sites links to another | This site now links to both sister sites and the parent (build). The other sites must link back. |

## 4. Technical fixes (19 Dec)

1. **Founder Person and author (PF-05):**
   - `founderNode()` (`@id` `/#founder`, url `/about#founder`, image, `worksFor`);
   - `blogAuthorNode()`, used by both the post page and the /blog index;
   - the byline "By Amjad Khan, Founder and CEO", linked to /about#founder;
   - the full Person on /about.

   A post-level `author` still overrides the founder.
2. **Organization entity (PF-02):** `parentOrganization` now has:
   - `@id` `https://clickmasters.pk#Organization`;
   - `founder`;
   - `subOrganization`, listing the Blockchain and UK practices by their own `@id`s.

   There is still one Organization node per page, with no duplicate entity.
3. **Visible cross-site context:** one sentence on /about and one footer line naming both sister practices and what each does, plus "This site covers AI automation only" on /about.
4. **llms.txt:** a parent, author and sister-practices paragraph. All page lists are still generated from the sitemap sources, so there are no removed or noindex URLs.
5. **Partner disclosure:** n8n, Make and Zapier pages.
6. **Broken external citations replaced**, each with a source that says the same thing:
   - **OpenTelemetry:** `gen-ai-agent-spans.md` (404) became its successor, `semantic-conventions-genai/.../invoke-agent.md`. It still shows "Status: Development", which is what the page says.
   - **FourKites:** `docs.fourkites.com/.../webhooks` (the whole site is 404) became the FourKites API Developer Portal plus Hookdeck's FourKites page. Hookdeck states that FourKites' webhooks are "a licensed product that FourKites calls Standard Webhooks", which is the page's claim.
   - **Belgium:** `einvoice.belgium.be/en` (DNS failure from two networks) became the European Commission's "eInvoicing in Belgium" page. It states that B2B eInvoicing became mandatory on 1 January 2026 and that the B2B mandate runs on Peppol.
7. **Removed:** `components/landingPage/TrustedBy.tsx`. It was unused and held four invented testimonials.
8. **Simulated form replaced** (follow-up, 19 Dec). `components/services/Hero.tsx` had a submit that waited 1.2 s, showed "Message Sent" and sent nothing. It also promised a reply "within 24 hours". It now renders the site's working `ProductLeadForm`, which posts to the CRM and fires `generate_lead`. The template is only reachable from the 6 legacy service slugs, which still return 404, so no live visitor was affected. The fix removes the trap before it can matter. A search of every `onSubmit` in the codebase found no other simulated form.

**Investigated, with no code change needed:**
- **JavaScript:**
  - The 113 KB polyfill chunk loads with `noModule`, so modern browsers never fetch it.
  - `three`/`@react-three` are in package.json but never imported, so they aren't in any bundle.
  - The remaining shared JavaScript is the React DOM and Next.js runtime.
- **Images:** all ≤ 100 KB.
- **Canonicals, robots and sitemap:** correct.

## 5. Exact files changed (19 Dec)

These come from the work log; no git command was run.

| File | Change |
|---|---|
| `lib/company-facts.ts` | `parentId`, `sisterPractices`; founder `profilePath`, `image`, `sameAs` |
| `lib/organization.ts` | `FOUNDER_ID`, `founderNode()`, `blogAuthorNode()`; founder `@id`; `parentOrganization` `@id`, `founder`, `subOrganization` |
| `app/blog/[slug]/page.tsx` | Founder byline by default; author from `blogAuthorNode()` |
| `app/blog/page.tsx` | BlogPosting `@id` and author from `blogAuthorNode()` |
| `app/about/page.tsx` | Founder Person in the page JSON-LD |
| `components/seo/PageJsonLd.tsx` | Optional `extraNodes` prop |
| `components/about/pageAbout.tsx` | Sister-practices sentence |
| `components/landingPage/Footer.tsx` | Sister-practices line |
| `app/llms.txt/route.ts` | Parent, author and sister-practices paragraph |
| `content/blog/types.ts`, `content/blog/what-is-an-ai-automation-agency.ts` | Comments brought up to date |
| `content/Platforms/{n8n,make,zapier}-automation-service.ts` | Partner-directory disclosure |
| `content/products/sources.ts` | OpenTelemetry and FourKites citations replaced |
| `content/services/business-process-automation.ts` | Belgium e-invoicing citation replaced |
| `components/landingPage/TrustedBy.tsx` | **Deleted** |
| `components/services/Hero.tsx` | Simulated form replaced with `ProductLeadForm` |
| `reports/owner-and-marketing-pack-ai-automation.md` | **New** |
| `reports/final-remediation-audit-ai-automation.md` | This report. The 18 Dec version is Appendix A. |

## 6. Before-and-after measurements

**Crawl and metadata.**

| Metric | 16 Dec baseline | Live, 19 Dec | Build, 19 Dec |
|---|---|---|---|
| Indexable HTML pages | 145 | 168 | 168 |
| Non-200, broken internal, orphans | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| Descriptions over 155 | 31 | 0 | 0 |
| H1s over 70 | 32 | 0 | 0 |
| Pages under 300 words | 2 | 1 (/contact) | 1 |
| HTML median / max | 206.9 / 599.8 KB | 214.3 / 447.8 KB | 215.9 / 449.5 KB |
| Pages over 300 KB | 43 of 145 | 44 of 168 | 44 of 168 |
| Response median / max / pages over 1 s | 0.514 s / 2.626 s / 21 | 0.260 s / 0.963 s / 0 | Not comparable (local) |
| Images over 100 KB / missing alt | 1 / 0 | 0 / 0 | Not re-run |
| Genuinely broken external links | 3 reported | 3 | 0 (replaced) |
| Curated phrases on target page | 9 of 33 | 19 of 33 | 19 of 33 |

**Mobile Lighthouse, live site, 19 Dec.** These are Lighthouse 13 runs from this machine with simulated mobile throttling, two runs per page. The baseline is PageSpeed Insights, run from Google's servers. **Lab results vary between runs and environments**, so these numbers are indicative.

| Metric | Baseline (home) | Home, run 1 / 2 | /services/ai-agent-development, run 1 / 2 |
|---|---|---|---|
| Performance score | Not recorded | 97 / 84 | 81 / 78 |
| LCP | 1.8 s | 1.5 / 1.6 s | 1.7 / 1.7 s |
| FCP | 1.8 s | 1.5 / 1.6 s | 1.7 / 1.7 s |
| TBT | 55 ms | 80 / 510 ms | 640 / 760 ms |
| TTI | **8.3 s** | **4.1 / 4.1 s** | 4.5 / 4.4 s |
| Speed Index | 1.8 s | 4.2 / 4.3 s | 4.0 / 4.4 s |
| CLS | 0 | 0 / 0 | 0 / 0 |
| Unused JavaScript | about 172 KB | 24 KB | 23 KB |
| Redirect opportunity | about 630 ms | none | none |

**Reading these numbers:**

- **TTI and unused JavaScript.** The gain comes from GTM loading on the first interaction, which has been live since the 18 Dec deploy.
- **Speed Index.** The higher Speed Index is a measurement artefact of this machine. Its network took 1.3 s to receive the HTML document, so the first paint was observed at 2.7 s. The filmstrip shows the complete hero (H1, intro, both CTAs) by 3.2 s, and nothing hides it. PageSpeed Insights run from Google's servers is the comparable test.
- **TBT.** It varies between runs from 80 to 760 ms. The largest single contributor is a 33 KB homepage chunk: 159 ms of script, the rest style and layout from entrance animations. Reducing it would mean removing animations from the design, so that is left for an owner design decision.
- **HTML weight.** On the six largest pages:
  - 51–53% of the bytes are the React Server Components payload (`self.__next_f`), which the App Router always embeds for hydration;
  - 16–18% are `class` attributes;
  - 2–3% is JSON-LD.

  The largest page is 449 KB raw but 81 KB compressed on the wire. A typical post is 48 KB compressed. Getting under 300 KB raw would need shorter pages or moving long sections out of the React tree. That is an owner decision; the options are in Appendix A, section E.

  **Follow-up (19 Dec): what else was tried.** On the largest page (460 KB):
  - the RSC payload is 241 KB and the HTML 219 KB;
  - `class` strings are about 113 KB across both. They were already shortened to `.pl-*` aliases on 18 Dec, so another pass would save at most about 15 KB;
  - the header mega menu is 30 KB of HTML (not duplicated in the payload). Removing its 60 links from the server HTML would cut internal links on every page, so it was not done.

  Even with perfect markup, the 70 KB of visible text plus the payload Next.js must embed puts the largest pages near or above 300 KB. **T7 cannot be met in code without removing content.** It is left as an owner decision. Given 81 KB compressed, it is low priority.

  **TBT follow-up.** The homepage already loads animation features lazily, the hero text doesn't animate, and only a decorative image (hidden on mobile) drifts on scroll. The same code measured 80 ms and 510 ms in two runs, so the spread is lab noise. Going further means removing the section entrance animations, which is a design decision.

## 7. Keyword-to-URL coverage

Each phrase was checked on its target page in the title, H1, meta description, H2/H3 and body. The live and build results are identical. Intent is the workbook's label, confirmed on 18 Dec against search results for the phrases left out.

| # | Phrase | US vol. | Intent (workbook) | Target URL | 16 Dec | Now (live = build) | Action | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | robotic process automation service | 170 | unknown | `/services/robotic-process-automation` | absent | title, H1, description, H2/H3, body | Added in natural wording (18 Dec) | Covered |
| 2 | ai automation agency | 4400 | Navigational/Commercial | `/` | title | title, H1, description, H2/H3, body | Kept; placement strengthened where needed (18 Dec) | Covered |
| 3 | ai agents for business | 3600 | Commercial | `/products/ai-agents-platforms` | title | title, H1, description, H2/H3, body | Kept; placement strengthened where needed (18 Dec) | Covered |
| 4 | ai automation services | 720 | Commercial | `/` | H2 | H2/H3, body | Kept; placement strengthened where needed (18 Dec) | Covered |
| 5 | ai automation agency services | 170 | Navigational/Commercial | `/` | absent | H2/H3, body | Added in natural wording (18 Dec) | Covered |
| 6 | workflow automation services | 170 | Commercial | `/services/ai-workflow-automation` | title | title, H1, description, H2/H3, body | Kept; placement strengthened where needed (18 Dec) | Covered |
| 7 | business process automation services | 170 | Commercial | `/services/business-process-automation` | title | title, H1, description, H2/H3, body | Kept; placement strengthened where needed (18 Dec) | Covered |
| 8 | best ai agents for business automation | 90 | Commercial | `/services/ai-agent-development` | absent | H2/H3, body | Added in natural wording (18 Dec) | Covered |
| 9 | ai agents for business automation | 90 | Commercial | `/services/ai-agent-development` | absent | H2/H3, body | Added in natural wording (18 Dec) | Covered |
| 10 | what is an ai automation agency | 70 | Informational | `/` | body | H2/H3, body | Kept; placement strengthened where needed (18 Dec) | Covered |
| 11 | what is ai automation agency | 50 | Informational | `/` | absent | absent | Not used: ungrammatical variant. /blog/what-is-an-ai-automation-agency answers the question | Deliberately not used |
| 12 | ai automation services for businesses | 40 | Commercial | `/` | absent | body | Added in natural wording (18 Dec) | Covered |
| 13 | ai workflow automation services | 40 | Commercial | `/services/ai-workflow-automation` | title | title, H1, description, H2/H3, body | Kept; placement strengthened where needed (18 Dec) | Covered |
| 14 | ai automation services for small businesses | 40 | Commercial | `/` | body | H2/H3, body | Kept; placement strengthened where needed (18 Dec) | Covered |
| 15 | local business process automation services | 40 | unknown | `/services/business-process-automation` | absent | absent | Not used: SERP shows local IT firms (different intent) | Deliberately not used |
| 16 | ai automation agency pricing | 30 | Commercial | `/services/ai-automation` | absent | H2/H3, body | Added in natural wording (18 Dec) | Covered |
| 17 | top ai automation agency | 30 | Commercial | `/` | body | H2/H3, body | Kept; placement strengthened where needed (18 Dec) | Covered |
| 18 | ai agents for business operations | 30 | Commercial | `/services/ai-agent-development` | absent | H2/H3, body | Added in natural wording (18 Dec) | Covered |
| 19 | ai agents for business applications | 30 | unknown | `/services/ai-agent-development` | absent | H2/H3, body | Added in natural wording (18 Dec) | Covered |
| 20 | ai automation agency in usa | 10 | Commercial/Navigational | `/` | absent | absent | Waiting for owner decision on US positioning | Owner decision |
| 21 | ai automation agency for real estate | 10 | unknown | `/industries/ai-automation-for-real-estate` | absent | body | Added in natural wording (18 Dec) | Covered |
| 22 | ai automation agency usa | 10 | Navigational/Commercial | `/` | absent | absent | Waiting for owner decision on US positioning | Owner decision |
| 23 | what is a ai automation agency | 10 | unknown | `/` | absent | absent | Not used: ungrammatical variant (same guide) | Deliberately not used |
| 24 | ai automation agency chatbot | 10 | unknown | `/services/ai-automation` | absent | absent | Not used: SERP shows gig listings (different intent) | Deliberately not used |
| 25 | ai & automation services | 10 | unknown | `/services/ai-automation` | absent | absent | Not used: forced exact match | Deliberately not used |
| 26 | ai automation agency lead generation | 10 | unknown | `/services/ai-lead-generation` | absent | absent | Not used: forced exact match; /services/ai-lead-generation covers the topic | Deliberately not used |
| 27 | ai automation agency real estate | 10 | unknown | `/industries/ai-automation-for-real-estate` | absent | absent | Not used: page already has "AI automation agency for real estate" | Deliberately not used |
| 28 | ai automation agency make.com | 10 | unknown | `/platforms/make-automation-services` | absent | absent | Not used: forced exact match; the Make page covers the topic | Deliberately not used |
| 29 | ai automation agency what is it | 10 | unknown | `/` | absent | absent | Not used: ungrammatical variant (same guide) | Deliberately not used |
| 30 | ai agents for business development | 10 | unknown | `/services/ai-agent-development` | absent | absent | Not used: forced exact match | Deliberately not used |
| 31 | ai agents for business processes | 10 | unknown | `/services/ai-agent-development` | absent | body | Added in natural wording (18 Dec) | Covered |
| 32 | ai agents for business intelligence | 10 | unknown | `/services/ai-agent-development` | absent | absent | Not used: SERP shows BI vendors (different intent) | Deliberately not used |
| 33 | ai agents for business efficiency | 10 | unknown | `/services/ai-agent-development` | absent | absent | Not used: forced exact match | Deliberately not used |

**Total:** 19 of 33 phrases are on their target page, covering 9910 of 10120 monthly US searches (97.9%). No phrase needed a new URL; each covered intent already had a page.

**Cannibalisation:**
- Each covered phrase is primary on exactly one URL.
- The homepage owns "AI automation agency". /blog/what-is-an-ai-automation-agency is a supporting informational page that links to it.
- "AI agents for business" belongs to the products pillar. The agent-development service targets the business-automation, operations and applications variants.

## 8. Content improvements

| Brief item | Page | Status | Evidence |
|---|---|---|---|
| A. AI Agents pillar | `/products/ai-agents-platforms` | Done 18 Dec, **live** | Direct answer near the top; agent types; use cases; selection criteria; build vs buy; integration; security and oversight; FAQ; links to the agent services. No product rankings. |
| B. AI Agent Development | `/services/ai-agent-development` | Done 18 Dec, **live** | 4 target phrases in H2s and body; delivery, process, testing, monitoring, approval and limitations; links to the pillar |
| C. RPA | `/services/robotic-process-automation` | Done 18 Dec, **live** | "Robotic process automation service" in the title, H1 and description; RPA vs BPA section linking to /blog/bpa-vs-rpa-vs-workflow-automation |
| D. Homepage | `/` | Done 18 Dec, **live** | H2 "AI automation agency services", with "AI automation services for businesses" and "top AI automation agency" in natural copy. The direct answer below the H1 says who, what and for whom. |
| E. Pricing | `/services/ai-automation` | Done 18 Dec, **live**. **Owner decision of 19 Dec: keep quote-based pricing.** | Pricing H2, engagement types, and the cost factors from the brief. The site keeps "We do not publish fixed prices" and offers a written quote after the free audit, which is the approach already in use. No prices were invented. | Decided |
| F. Supporting blog | `/blog/what-is-an-ai-automation-agency` | Created 18 Dec after an inventory and cannibalisation check, **live** | Covers what an agency does, what it doesn't do, stages, evaluation and FAQ. Named author since 19 Dec (build). |
| Trust and honesty | n8n, Make, Zapier pages | **19 Dec (build)** | Partner-directory disclosure |
| Citations | 3 pages | **19 Dec (build)** | 3 dead sources replaced with verified equivalents |

## 9. Structured-data validation

The check ran on all 168 pages of the build.

| Check | Result |
|---|---|
| JSON-LD blocks that fail to parse | 0 |
| Pages with more than one FAQPage | 0 |
| FAQ questions in schema but not visible | 0 (FAQPage on 153 pages) |
| Same `@id` with conflicting `@type`, name, URL or job title | 0 |
| BlogPosting author not the visible author | 0 of 44 |
| Person nodes | One nested founder Person on every page, via Organization, and the same `@id` as author on the 44 posts and the /blog index. It is not attached as an author anywhere else. |
| Types emitted | Organization, WebSite, WebPage, AboutPage, ContactPage, CollectionPage, Service (111), BreadcrumbList (167), FAQPage (153), Blog, BlogPosting, Article (case study), Person, PostalAddress (parent only), ContactPoint |

No Review, AggregateRating or other unsupported type is emitted. The publisher on every article is the Organization `@id`. Every BlogPosting has an image, `datePublished`, `dateModified` and `mainEntityOfPage`.

## 10. Organization entity status

| Property | Status |
|---|---|
| Stable `@id` | `https://clickmastersaiautomation.com/#organization`, one node site-wide |
| Name and alternate names | "Clickmasters"; alternates "Clickmasters AI Automation", "ClickMasters", "Click Masters" |
| Founder | Amjad Khan, Founder and CEO (owner-confirmed), Person `@id` `/#founder` |
| Parent | Clickmasters, `@id` `https://clickmasters.pk#Organization` (its own `@id`), with its own `sameAs` and Islamabad address |
| Sister practices | Blockchain and UK, as `subOrganization` of the parent (owner-confirmed 19 Dec) |
| Own `sameAs` | **Empty by design.** The AI practice has no profiles of its own (owner, 19 Dec). |
| Own address | **Not published.** Owner decision open. |
| "Founded in 2022", "1,000+ projects delivered" | Owner-confirmed 15 Dec and again 19 Dec (2022 is correct), and kept. The site says 2022 everywhere. clickmasters.pk does not state a founding year; LinkedIn says 2022. **The parent's Clutch and TechBehemoths profiles wrongly say 2015** and must be corrected in those accounts. |
| Reciprocal links | None yet from clickmasters.pk, the Blockchain site or the UK site. The Blockchain-site session is waiting for your direct confirmation. |

## 11. Directory research and profile status

The full tables, URLs and copy are in pack sections 1, 2 and 7.

- **Confirmed existing profiles,** for the parent:
  - Clutch: 8 reviews, 5.0, no AI service line, says 2015 and Rawalpindi;
  - LinkedIn: 2022, lists AI automation among its specialties.
- **Unconfirmed:** TechBehemoths.
- **Not found:** GoodFirms (only a same-named US company), DesignRush, and the n8n, Make and Zapier directories. All three vendor programmes are partner-only and need certification or client references; n8n also restricts by region.
- **Buyer-search pages:**
  - **Influencer Marketing Hub:** an editorial list with a marketing-focused submission form. Check eligibility first.
  - **DEV Community:** self-published technical tutorials only, under its anti-promotion rules.
  - **Hackceleration:** an editorial ranking that scores case studies and reviews, so pitch it only once evidence exists.
- **Not done:** no profile was created, edited or submitted.

## 12. Case-study evidence status

There is no client evidence (owner, 19 Dec), so **0 case studies were published.**

- The existing page stays labelled "Reference design", with its disclaimer.
- Pack section 3 has three briefs: AI lead response, a CRM, billing and onboarding workflow, and a knowledge assistant or ticket triage.
- It also has a 5-level evidence-badge scale and a 10-item evidence checklist.

## 13. Named-author status

| Item | Status |
|---|---|
| Named byline on 44 of 44 posts | **Done (build)** |
| BlogPosting author matching the byline | **Done (build)**, 0 mismatches |
| Founder linked to Organization | **Done (build)** |
| Author page | /about#founder serves as the profile. A separate page would add no confirmed facts, so none was created. |
| LinkedIn URL, bio, confirmation of authorship | **Waiting for owner** (pack section 4) |

## 14. Backlink data and outreach plan

**No backlink data was available**, so no link was classified and no disavow file was made.

- The Ubersuggest connector needs signing in again in the claude.ai connector settings.
- No export exists in the repository.
- The fall in the authority metric is not evidence that the new links are spam.
- The exact export request is in pack section 5.

**Outreach plan (pack section 6):** 28 researched opportunities.
- **16 editorial**, 4 of them GitHub resource lists (for example awesome-workflow-automation), plus Reworked, InfoWorld, CPA Practice Advisor, VentureBeat DataDecisionMakers, Unite.AI and Software Testing Weekly.
- **10 community:** n8n, Make, Zapier and Airtable communities, DEV, Hashnode, Hacker News, Hugging Face.
- **2 sponsorship only**, flagged and not recommended for links.

Most editorial targets want new original articles under a named author. **None of them is an acquired link.**

## 15. CRO and analytics

| Item | Status |
|---|---|
| H1, opening answer and CTAs above the fold | Present. The mobile Lighthouse filmstrip shows the H1, the direct answer, "Book a Free Automation Audit" and "See Our Services" in the first viewport. |
| Main CTA | Goes to `/free-automation-audit` (200). That page's form posts to the CRM endpoint and fires `generate_lead`. |
| Forms | /contact, /free-automation-audit, /about and the case study all post to the same CRM endpoint. The audit's "0 forms" counted the homepage only. |
| Contact links | 3 `tel:` links (US, UK, PK) and 1 `mailto:` on the homepage; footer and contact page the same |
| Event tracking | Site-wide delegated listener (`components/analytics/AnalyticsEvents.tsx`, `lib/analytics.ts`): `click_to_call`, `click_to_email`, `whatsapp_click`, `calendar_booking`, `audit_cta_click`; forms send `generate_lead`. |
| GA4 receipt | **Not confirmed.** GTM-5KDWQXP7 has no GA4 event tag (owner). No ID was invented, and GTM is not duplicated. |
| Chat | No chat widget is installed |
| Trust | Only owner-confirmed claims are shown. Reference designs are labelled. Invented testimonials were deleted from the codebase. |
| Favicon, OG, privacy, terms | Present. Privacy and terms are linked from the footer. |

## 16. Owner and marketing dependencies

**Owner:**
1. **Deploy** the 19 Dec source, then re-run the crawl and schema checks live, and run PageSpeed Insights.
2. **Founder:** LinkedIn URL, approved bio and authorship confirmation (pack section 4).
3. **Company facts:** correct the wrong founding year (2015, should be 2022, owner-confirmed 19 Dec), the HQ and the staff count on Clutch, TechBehemoths and LinkedIn. Say whether the UK and US "Clickmasters Digital Marketing Agency" profiles are related.
4. **Reciprocal links:** clickmasters.pk and the sister sites should link to each other and use `parentOrganization` `{"@id": "https://clickmasters.pk#Organization"}`. The Blockchain session needs you to confirm this to it directly.
5. **Evidence:** case-study checklist (pack section 3); reviews or certifications, if any exist.
6. **Decisions:**
   - whether to publish an address;
   - US positioning ("AI automation agency USA");
   - the ERP title on /services/ai-reporting-automation;
   - the /contact reply-time promise;
   - the page-weight approach;
   - whether to keep entrance animations (TBT).

**GTM owner:**
1. **GA4 event tag:** add one for the six events and mark `generate_lead` as a key event. Confirm in DebugView.

**Server owner:**
1. **TLS:** reissue the certificate with `www`, then 301 `https://www` to the apex (`deploy/nginx/`).
2. **Response time:** keep watching TTFB.

**Marketing:**
1. **Directories:** add an AI automation line to the Clutch profile, then DesignRush Basic, a LinkedIn Showcase Page and GoodFirms, using the copy in pack section 2.
2. **Buyer-search pages:** handle these as in pack section 7.
3. **Backlink data:** send the exports (pack section 5).
4. **Outreach:** work through pack section 6.
5. **Partner programmes:** apply to n8n, Make and Zapier only once the requirements are met.

## 17. Remaining issues and priorities

1. **Deploy and verify live.** This finishes PF-05 and this site's half of PF-02, plus the citation fixes.
2. **Correct Clutch and TechBehemoths to "founded 2022"** (confirmed 19 Dec). A 2015 profile next to a 2022 site undermines the entity. Optionally, state the founding year on clickmasters.pk's About page and in its Organization schema (`foundingDate`), so the parent itself confirms it.
3. **Reciprocal links** from clickmasters.pk and the sister sites.
4. **One genuine case study**, with at least a "Documented implementation" badge. It's the biggest trust gap, and Hackceleration-type rankings need it.
5. **A GA4 event tag**, so that leads become measurable.
6. **The `www` certificate.**
7. **Founder LinkedIn URL and bio**, then author outreach on DEV and the editorial targets.
8. **Directory listings.**
9. **TBT and animations, and HTML weight.** These are low-impact lab metrics with design trade-offs. Act only if PageSpeed Insights from Google's servers shows a real problem after deploy.

---

# Appendix A: 18 December 2026 pass (unchanged)

The content below is the 18 Dec report as written. Its statuses describe 18 Dec. Where sections 3 and 6 above give a 19 Dec figure, that figure replaces the one below.

## A. Executive summary

The baseline has **54 checks**. 19 of them had an issue: 13 baseline failures, plus 6 found during this re-check (T8, T10, S7, G8, C4, C9).

| Outcome | Checks with an issue | All 54 checks |
|---|---|---|
| COMPLETE AND VERIFIED (fixed, local build) | 8 | 8 |
| ALREADY PASSING AND REVERIFIED | 1 (T6, passing live today with no code change) | 35 |
| PARTIALLY COMPLETE | 4 | 4 |
| BLOCKED BY OWNER INFORMATION | 3 | 3 |
| OUTSIDE AUTHORISED SCOPE (server or off-site) | 3 | 4 |

**Most important results:**

- **Metadata:**
  - meta descriptions over 155 characters: 35 live, 0 in the build;
  - H1s over 70 characters: 32 live, 0 in the build;
  - titles over 60 characters: 0 live, 1 in the build. That title is set in the ERP, not in the code.
- **Keyword coverage:** 10 of 33 curated phrases are on their target pages live, against 19 of 33 in the build. That passes the 50% bar.
- **Mobile performance, home page:**
  - live today: TTI 10.4 s, LCP 3.1 s;
  - local build: TTI 3.8 s, LCP 1.2 s.

  Most of the TTI gain comes from Google Tag Manager now loading on the first interaction (owner decision of 18 Dec).
- **Structured data:** 0 errors and 0 warnings on all 168 indexable pages, under a check that is stricter than the baseline's.
- **Lost leads:**
  - The case-study hero form did nothing on submit, so every submission was lost. It also promised "We reply in under 24 hours", which nobody had confirmed.
  - It is now the site's working lead form, which sends the lead to the CRM and fires the `generate_lead` event.
- **Page weight (T7): still not met.** In the build, 44 of 168 pages are over 300 KB. The reason is in section E.
- **Still open, outside code or blocked on the owner:**
  - TLS for `www`;
  - `sameAs` and the address;
  - named authors;
  - price ranges;
  - client evidence;
  - third-party brand mentions;
  - a GA4 event tag in GTM.

---

## B. Requirement-by-requirement matrix

### Technical

| ID | Baseline (16 Dec) | Current result (18 Dec) | Action taken | Verification evidence | Remaining work |
|---|---|---|---|---|---|
| T1 | pass: 324 URLs, all 200 | **ALREADY PASSING AND REVERIFIED.** Live: 375 of 375 return 200. Build: 356 return 200, and the 21 retired `with-*` URLs return 308. | The 21 `/solutions/*/with-<platform>` pages now redirect to their `/platforms/*` page (owner decision, 18 Dec) | Full crawl of 377 URLs: 0 errors. No internal link points to a redirected URL (they render as plain text). | Deploy |
| T2 | pass | **ALREADY PASSING AND REVERIFIED** | None | Live and local robots.txt match: `Disallow /admin, /api, /login`, sitemap declared, no AI-crawler blocks | None |
| T3 | pass: 145/145 | **ALREADY PASSING AND REVERIFIED.** Live 166/166. Build 168/168 (the new blog post is added; the redirected pages are out). | None needed | Crawl: 0 indexable pages missing from the sitemap. The sitemap index has 7 child sitemaps. | None |
| T4 | pass: 0 orphans | **ALREADY PASSING AND REVERIFIED** | None | 0 orphans live and in the build | None |
| T5 | pass | **ALREADY PASSING AND REVERIFIED** | None | 166/166 live and 168/168 in the build have a self-referencing canonical | None |
| T6 | FAIL: median 0.514 s, 21 of 145 over 1 s, max 2.626 s | **ALREADY PASSING AND REVERIFIED (live, server-side).** Median 0.275 s, 3 of 166 over 1 s, max 1.032 s. | None. Server response time is infrastructure. A `/services` revalidate change from 60 s to 3,600 s is in the source but not deployed. | Live crawl, 18 Dec. The 3 slow pages are /about, /about/our-approach and /about/our-process, at 1.009–1.032 s. | The server owner should keep watching it. It can change with server load. |
| T7 | FAIL: 43 of 145 over 300 KB; median 206.9 KB, max 599.8 KB | **PARTIALLY COMPLETE.** Live: 47 of 166 over 300 KB, median 210.0 KB, max 571.0 KB. Build: 44 of 168 over 300 KB, median 214.5 KB, max 447.9 KB. | RichText emits bare strings, not one React Fragment per text run. The earlier 18 Dec template work (single-markup tables, CSS class aliases) is also in the build. | The largest page went from 471 KB to 458 KB with RichText. The agent-development page went from 482 KB live to 293 KB in the build, and RPA from 571 KB to 279 KB. | The 90% target needs about 18% less HTML on 28 more pages. That means shorter pages or a different rendering approach; see section E. Owner decision. |
| T8 | pass: mobile LCP 1.8 s (PageSpeed) | **COMPLETE AND VERIFIED (local build).** Live today: 3.1 s on the home page and 3.4 s on the pillar (Lighthouse run from this machine, not PageSpeed). Build: 1.2 s on home, 1.4 s on the pillar, 1.5 s on BPA. | The LCP element is the hero H1 and intro text, with no entrance animation. GTM now loads on first interaction. | Lighthouse JSON reports in the session scratchpad (`final/lh-*.json`). | Deploy, then re-run PageSpeed |
| T9 | pass: CLS 0 | **ALREADY PASSING AND REVERIFIED** | None | CLS 0 on every Lighthouse run, live and local | None |
| T10 | pass: TBT 55 ms (TTI 8.3 s) | **PARTIALLY COMPLETE.** Live today: 630 ms (home) and 710 ms (pillar). Build: home 90 ms, BPA 400 ms; pillar 380, 1,280 and 1,340 ms over three runs. | GTM deferred (earlier on 18 Dec) | The pillar's high runs come from "Other / Unattributable" main-thread time (838 ms against 1,867 ms between runs), not from scripts. Script time was steady at 750–850 ms. The largest script is the React DOM and Next.js runtime chunk (226 KB). | Re-measure with PageSpeed after deploy. This machine's lab numbers vary a lot. |
| T11 | pass | **ALREADY PASSING AND REVERIFIED** | None | All 244 images that indexable pages load are 100 KB or less, at both the phone and desktop sizes from srcset. The large files in `/public` are masters that pages do not load at full size. | None |
| T12 | pass | **ALREADY PASSING AND REVERIFIED** | None | Live headers: HSTS, CSP, X-Frame-Options, X-Content-Type-Options and Referrer-Policy are all present | None |
| T13 | pass: 0 errors | **ALREADY PASSING AND REVERIFIED** | The 7 date warnings found by this pass's stricter check were fixed (see F) | Schema check on 168 pages: 0 errors, 0 warnings | None |
| T14 | pass | **ALREADY PASSING AND REVERIFIED** | None | Noindex links render as plain text (`isNoindexHref`). 0 noindex pages in the navigation. | None |
| T15 | FAIL: www TLS | **OUTSIDE AUTHORISED SCOPE.** Still fails. `https://www.` gives curl exit 60 (HTTP 000). The certificate's subject is CN=clickmastersaiautomation.com, its only SAN is `DNS:clickmastersaiautomation.com`, and it is valid to 11 Mar 2027. `http://www.` returns 301 to `https://www.`, which then fails. | None (server work) | curl and openssl output, 18 Dec | Server owner: reissue the certificate with `www` included, for example `certbot --expand -d clickmastersaiautomation.com -d www.clickmastersaiautomation.com`. Then 301 `https://www` to the apex. A prepared config is in `deploy/nginx/`. |

### SEO

| ID | Baseline (16 Dec) | Current result (18 Dec) | Action taken | Verification evidence | Remaining work |
|---|---|---|---|---|---|
| S1 | pass: 0 over 60 characters. The brief's "41" does not match the workbook. | **ALREADY PASSING AND REVERIFIED.** 0 of 166 live; 1 of 168 in the build. | None in code | The one long title is on `/services/ai-reporting-automation`: "AI Reporting Automation Services \| Automated Business Reports" (61 characters). It is set in the ERP, which overrides the code. | Owner: shorten it in the ERP, for example "AI Reporting Automation Services \| Clickmasters" (47) |
| S2 | FAIL: 31 over 155 characters | **COMPLETE AND VERIFIED (local build).** 35 of 166 live; 0 of 168 in the build. | Descriptions rewritten in earlier 18 Dec stages | Crawl of the build: 0 over 155, 0 duplicated | Deploy |
| S3 | FAIL: 32 over 70 characters | **COMPLETE AND VERIFIED (local build).** 32 of 166 live; 0 of 168 in the build. Every page has exactly one H1. | H1s shortened in earlier 18 Dec stages | Crawl of the build: 0 over 70, 0 duplicated | Deploy |
| S4 | pass | **ALREADY PASSING AND REVERIFIED** | None | Home title "AI Automation Agency for Growing Businesses \| Clickmasters"; H1 "AI Automation Agency for Sales, Support and Operations Teams" | None |
| S5 | pass | **ALREADY PASSING AND REVERIFIED** | None | Build: 0 pages under 200 words; minimum 234, median 5,207 | None |
| S6 | pass | **ALREADY PASSING AND REVERIFIED** | None | 8-word shingle comparison of all 168 pages: the only pair above 0.3 Jaccard is /contact against /free-automation-audit (0.43). Both are utility pages sharing a form. | None |
| S7 | pass: 0 pages under 3 inlinks | **COMPLETE AND VERIFIED (local build).** This crawl found 13 blog posts, live and in the build, with only 1 or 2 internal links. | New "More guides" block on every blog post. Posts in each topic ring link to the post before and the two after. Categories with fewer than four posts share one ring. | Build crawl: 0 pages under 3 inlinks | Deploy |
| S8 | pass | **ALREADY PASSING AND REVERIFIED** | None | Click depth from the home page: at most 2, and none unreached | None |
| S9 | pass | **ALREADY PASSING AND REVERIFIED** | None | All indexable pages cover automation services, products, solutions, platforms, industries or guides | None |
| S10 | pass: 437 referring domains | **OUTSIDE AUTHORISED SCOPE (off-site).** Not re-measured. The Ubersuggest connector needs re-authorisation. | None | None | Owner: re-measure in Ubersuggest or another backlink tool |
| S11 | FAIL: 3 ranking keywords | **OUTSIDE AUTHORISED SCOPE (off-site outcome).** Not re-measured. Rankings follow deploy and authority. | The on-page fixes in this report support it | None | Deploy, then track in GSC for 6–8 weeks |
| S12 | pass | **ALREADY PASSING AND REVERIFIED** | Blog cards now show the publish date (it matches the schema) | Blog posts show their published and updated dates | None |
| S13 | FAIL: no named authors | **BLOCKED BY OWNER INFORMATION** | None. No author was invented. The byline stays "By the Clickmasters automation team", linked to /about. | 44 blog posts carry the team byline. Schema author is the Organization. | Owner: name, role, experience, profile URL and consent for each author |
| S14 | FAIL: 9 of 33 | **COMPLETE AND VERIFIED (local build).** 19 of 33 in the build, against 10 of 33 live. | Earlier 18 Dec: pillar, agent-development, RPA, homepage and pricing changes. This pass: "AI agents for business processes" added to an agent-development subheading. | `final/kw-local.tsv` and `final/kw-live.tsv` in the scratchpad. Detail in section D. | The 14 phrases left out are listed in section D, with reasons. Forcing them would be keyword stuffing or the wrong intent. |

### AEO

| ID | Baseline (16 Dec) | Current result (18 Dec) | Action taken | Verification evidence | Remaining work |
|---|---|---|---|---|---|
| A1 | pass | **ALREADY PASSING AND REVERIFIED** | The homepage pricing FAQ answer was replaced with the shared pricing text | Homepage FAQ answers are in the HTML | None |
| A2 | pass | **ALREADY PASSING AND REVERIFIED** | FAQ answers can now contain links. The schema strips the markup. | Schema check on 168 pages: every FAQPage question and answer is visible on its page. 153 FAQPage nodes. | None |
| A3 | pass | **ALREADY PASSING AND REVERIFIED** | None | 153 pages with FAQPage | None |
| A4 | pass | **ALREADY PASSING AND REVERIFIED** | None | Home intro sits under the H1 (screenshot at 375 px). Pillar answer is 57 words; RPA answer is 58 words. | None |
| A5 | pass | **ALREADY PASSING AND REVERIFIED** | None | Organization on every page; Service on service pages | None |
| A6 | pass | **ALREADY PASSING AND REVERIFIED** | None | BreadcrumbList on inner pages | None |
| A7 | pass | **ALREADY PASSING AND REVERIFIED** | None | 89 Article/BlogPosting nodes. Author is the Organization and an image is present. 0 warnings. | A named Person author waits on S13 |

### GEO

| ID | Baseline (16 Dec) | Current result (18 Dec) | Action taken | Verification evidence | Remaining work |
|---|---|---|---|---|---|
| G1 | pass | **ALREADY PASSING AND REVERIFIED** | None | robots.txt has no AI-crawler blocks | None |
| G2 | pass | **ALREADY PASSING AND REVERIFIED** | None | H1 and intro are in the raw HTML. No opacity-0 entrance on the hero H1, in either the home or the pillar template. | None |
| G3 | FAIL: no `sameAs`, no address | **BLOCKED BY OWNER INFORMATION** | None. `PROFILE_URLS` is still empty. The parent's profiles stay on `parentOrganization` only, as decided on 18 Dec. | One Organization `@id` on all pages | Owner: official profile URLs for Clickmasters AI Automation, and whether a postal address may be published |
| G4 | pass | **ALREADY PASSING AND REVERIFIED** | None | /about names the founder (Amjad Khan) and the Pakistan base, consistent with llms.txt and the schema | Optional: founder background, if the owner supplies it |
| G5 | FAIL: no third-party corroboration | **OUTSIDE AUTHORISED SCOPE (off-site)** | None. No profiles, listings or reviews were created. | Not re-measured. The baseline found brand searches return other "Clickmasters" businesses. | Off-site action list in section G |
| G6 | FAIL: no citable proof | **PARTIALLY COMPLETE** | Illustrative work is now clearly labelled. The homepage card and the case-studies badge say "Reference design", not "Case study". The case-study hero now shows a disclaimer: no client is named, and the figures are targets, estimates or illustrations. | Screenshots at 1440 and 375 px. The "1,000+ projects" and "Founded in 2022" claims were owner-confirmed on 15 Dec. | Owner: verified client work (named client with consent, measured results) to earn the "Case study" label |
| G7 | pass | **ALREADY PASSING AND REVERIFIED** | None | Across all 168 pages: the same 3 phone numbers and 1 email; "1,000+ projects delivered" and "Founded in 2022" everywhere; no other company counters. Other numbers are labelled illustrations, for example "An illustration, not a client case" on /industries/ai-automation-for-marketing-agencies. | None |
| G8 | pass: 200 | **COMPLETE AND VERIFIED (local build).** Live returns 200 (21,580 bytes) but lists no product pages. | `/llms.txt` now has a Products section listing the 11 indexable product category hubs, including the AI agents pillar. Their names and descriptions come from `content/products`. | The local `/llms.txt` shows the section. It is built from the same lists as the sitemap, so it only names indexable pages. | Deploy |

### CRO and UX

| ID | Baseline (16 Dec) | Current result (18 Dec) | Action taken | Verification evidence | Remaining work |
|---|---|---|---|---|---|
| C1 | pass | **ALREADY PASSING AND REVERIFIED** | None | 375×812 screenshot after 1.2 s: H1, intro, both buttons and the trust line are all in the first screen | None |
| C2 | pass | **ALREADY PASSING AND REVERIFIED** | None | No horizontal overflow and no console errors at 375, 390 and 1440 px on the checked pages | None |
| C3 | pass | **ALREADY PASSING AND REVERIFIED** | None | Phone, email, chat and forms all present | None |
| C4 | pass: GTM present | **PARTIALLY COMPLETE.** GA4 (G-4YTCQ78SGH) and Clarity load inside GTM-5KDWQXP7, so GA4 is installed. GTM version 5 has no GA4 event tag, so only `page_view` reaches GA4. | The case-study form now fires `generate_lead`. Earlier, GTM was made to load on first interaction (visits with no interaction are not counted; owner accepted). Consent Mode defaults are set. | Local probe: no tag requests before interaction; `gtm.js` loads after a tap and `click_to_call` is pushed. These dataLayer events exist: `generate_lead`, `click_to_call`, `click_to_email`, `whatsapp_click`, `calendar_booking`, `audit_cta_click`. | Owner, with GTM access: add a GA4 Event tag for these events and mark `generate_lead` as a key event. **None of these events has been confirmed as received in GA4.** |
| C5 | FAIL: no trust evidence | **BLOCKED BY OWNER INFORMATION** | Proof is now labelled honestly (see G6). No logos, reviews or certifications were added. | Homepage shows only owner-confirmed facts | Owner: client names (with consent), reviews, certifications |
| C6 | FAIL: TTI 8.3 s | **COMPLETE AND VERIFIED (local build).** Live today: 10.4 s (home), 10.6 s (pillar). Build: 3.8 s (home), 3.9–4.6 s (pillar), 4.3 s (BPA). Speed Index is 2.1–2.7 s in the build. | GTM loads on first interaction (earlier on 18 Dec) | Lighthouse mobile runs | Deploy, then re-run PageSpeed |
| C7 | pass | **ALREADY PASSING AND REVERIFIED** | None | og:image and favicon on 168 of 168 pages | None |
| C8 | pass | **ALREADY PASSING AND REVERIFIED** | None | Hamburger menu visible at 375 px | None |
| C9 | pass | **COMPLETE AND VERIFIED (local build).** Two issues: a dead form on the case study, and an unconfirmed reply-time promise ("We reply in under 24 hours", "the playbook we used"). | Replaced with the working lead form ("Get your free automation audit"). Its note says only "We use your details only to reply to this request." | Screenshots at 1440 and 375 px. The form posts to the same CRM endpoint as /contact. | The unreachable `components/services/Hero.tsx` form (see the note under C). Owner: confirm "We'll get back to you within a few hours" on /contact and /free-automation-audit (`components/contact/pageContact.tsx`). Those forms work, and the wording predates this pass, so it was kept. Change it if the business cannot keep that promise. |
| C10 | pass | **ALREADY PASSING AND REVERIFIED** | None | /privacy-policy and /terms-conditions linked from 168 of 168 pages | None |

---

## C. Changed files

All changes are uncommitted and undeployed. No git command was run, so this list comes from the work log.

**This remediation pass:**

| File | Change |
|---|---|
| `app/llms.txt/route.ts` | New Products section listing the indexable product category hubs, filtered with `isIndexableProductPath` |
| `components/solutions/sections/variants/RichText.tsx` | Plain text goes in as bare strings. A string with no markup returns the string itself. Removes one Fragment per text run from the inline React payload. The HTML output is unchanged. |
| `app/blog/[slug]/page.tsx` | "More guides / Keep reading" block with three posts from the same topic ring (`moreGuides`) |
| `app/case-studies/[slug]/page.tsx` | The dead hero form is replaced by `ProductLeadForm` on a paper card. A visible "Published October 5, 2026" line is added. |
| `content/case-studies/clickmasters-ai-lead-response-case-study.ts` | Hero disclaimer filled in. It reflects the page's own at-a-glance facts: a reference design, no client, no measured results. |
| `app/case-studies/page.tsx` | Card badge changed from "Case study" to "Reference design" |
| `content/services/homepage.ts` | Proof card label changed to "Reference design" and its description starts "A reference design for…". Earlier on 18 Dec: the shared pricing FAQ answer and a link to the new blog post. |
| `content/services/ai-agent-development.ts` | Subheading now uses "AI agents for business processes". Earlier on 18 Dec: rewritten to about 3,300 words with the keyword-mapped H2s. |
| `app/blog/page.tsx` | Listing cards show the publish date (the schema `datePublished`) |
| `lib/solution-indexing.ts` | Comments point to the deleted reports in git history and record the 21 redirects |
| `reports/final-remediation-audit-ai-automation.md` | This report |

**Earlier on 18 Dec (roadmap and owner-decision passes, all still uncommitted):**

- `content/products/ai-agents-platforms.ts`: pillar. "Best" and "custom AI agents for business", 8 FAQs.
- `content/services/robotic-process-automation.ts`: singular H1, about 3,100 words, RPA vs BPA FAQ link.
- `content/services/ai-automation.ts`: pricing FAQ, links to the new guide.
- `content/services/ai-chatbot-automation.ts`, `ai-voice-agents.ts`, `ai-knowledge-assistants.ts`, `custom-ai-development.ts`: pillar links.
- `content/blog/what-is-an-ai-automation-agency.ts` (new), `content/blog/index.ts`, `content/seo-content/blog.md`: new guide.
- `components/landingPage/FAQ.tsx`: FAQ answers render links.
- `app/layout.tsx`: GTM loads on first interaction.
- `README.md`: analytics notes.
- `next.config.ts`: the 21 `with-*` redirects.
- `reports/final-ai-automation-seo-roadmap-audit.md`: update section.

The technical-stage files from earlier the same day are listed in `reports/seo-implementation-verification-2026-12-18.md`. These include the consent banner, image re-encoding, the revalidate window and the pillar CSS aliases.

**Found and left alone:** `components/services/Hero.tsx` also has a fake submit handler (a timer, then a success message) and says "We will respond within 24 hours".

- It is only used by `ServiceTemplate`, for six service files: ai-customer-support-automation, ai-data-document-automation, ai-integration-service, ai-marketing-automation, ai-sales-automation and ai-workflow-automation-service.
- All six slugs return 404, so no visitor can reach the form.
- If any of those pages is ever enabled, replace its form with `ProductLeadForm` first.

---

## D. Page-by-page results

All numbers below are from the local build. "Live" refers to the live site on 18 Dec, before any of these changes are deployed.

| Page | Target phrases | Title | H1 | Internal links and content | Status |
|---|---|---|---|---|---|
| `/products/ai-agents-platforms` | AI agents for business; best AI agents for business; custom AI agents for business | "AI Agents for Business, Built and Governed \| Clickmasters" (57) | "AI Agents for Business, With Every Agent Accounted For" (54) | 57-word direct answer, a comparison table, custom vs platform agents, how to choose, cost factors (no invented prices), 8 FAQs. Linked from the homepage and 9 of 15 service pages. Listed in llms.txt. | Verified (local); 219 KB |
| `/services/ai-agent-development` | AI agents for business automation, operations and applications; best AI agents for business automation | "AI Agent Development Services for Business \| Clickmasters" (57) | "AI Agent Development Services: Custom Agents With Human Approval" (64) | Down from 5,764 to about 3,300 words. Four mapped H2s. Overlapping FAQs removed. Links to and from the pillar. | Verified (local); 293 KB against 482 KB live |
| `/services/robotic-process-automation` | robotic process automation service(s); RPA vs BPA | "Robotic Process Automation Services \| Clickmasters" (50) | "Robotic Process Automation Service for Legacy Systems and Portals" (65) | Down from 7,388 to about 3,148 words. 58-word direct answer. An RPA/BPA FAQ links to `/blog/bpa-vs-rpa-vs-workflow-automation`. | Verified (local); 279 KB against 571 KB live |
| `/` | AI automation agency services; AI automation services for businesses; top AI automation agency | "AI Automation Agency for Growing Businesses \| Clickmasters" (58) | "AI Automation Agency for Sales, Support and Operations Teams" (60) | H2 "AI automation agency services". Each phrase used once in the body. Shared pricing FAQ. FAQ link to the new guide. Proof card relabelled "Reference design". | Verified (local) |
| `/services/ai-automation` | AI automation agency pricing | "AI Process Automation Services \| Clickmasters" (45) | "AI Process Automation Services: Workflows, Bots, Reports, Custom AI" (67) | Pricing H2 using the phrase, engagement types and cost factors. No prices were invented; ranges are an owner decision. Pricing FAQ is the same as on the homepage. | Verified (local); price ranges BLOCKED |
| `/blog/what-is-an-ai-automation-agency` (new) | what is an AI automation agency (a supporting page; the homepage stays the main target) | "What Is an AI Automation Agency? \| Clickmasters" (47) | "What Is an AI Automation Agency, and What Does It Actually Do?" (62) | 1,537 words. The definition is the first sentence. Comparison table; 5 FAQs. Links to `/services/ai-automation`. Linked from the homepage FAQ, `/services/ai-automation` and 3 "More guides" blocks (6 inlinks). | Verified (local) |
| `/case-studies/ai-receptionist-lead-response-automation` | (none) | "AI Receptionist for Small Business \| Clickmasters Case Study" (60) | "Small Business AI Receptionist: Every Call, Text and Email Answered" (67) | Working lead form, a visible publish date, and the reference-design disclaimer | Verified (local) |
| `/case-studies`, `/blog` | (none) | unchanged | unchanged | Badge reads "Reference design"; cards show the publish date | Verified (local) |
| All 44 blog posts | (none) | unchanged | unchanged | "More guides" block: each post receives 3 links from related posts | Verified (local) |

**Keyword phrases left out on purpose (14 of 33).** Each would be keyword stuffing, the wrong intent, or an owner decision:

- **Ungrammatical variants:** "what is ai automation agency", "what is a ai automation agency", "ai automation agency what is it". The new guide covers this question in natural wording.
- **Wrong intent, according to the 18 Dec search-result checks:**
  - "local business process automation services" (local IT firms rank);
  - "ai agents for business intelligence" (BI vendors rank);
  - "ai automation agency chatbot" (gig listings rank).
- **US positioning not yet decided by the owner:** "ai automation agency usa", "ai automation agency in usa".
- **Awkward exact matches**, where the topic is already covered by a page about it:
  - "ai automation agency lead generation";
  - "ai automation agency real estate" (the real-estate page has "AI automation agency for real estate");
  - "ai automation agency make.com";
  - "ai agents for business development";
  - "ai agents for business efficiency";
  - "ai & automation services".

---

## E. Performance results

**Lighthouse, mobile, run from this machine.** Live is the code currently deployed; local is the production build of the current source.

| Page | Where | Score | LCP | TBT | TTI | Speed Index | CLS |
|---|---|---|---|---|---|---|---|
| Home | Live | 0.71 | 3.1 s | 630 ms | 10.4 s | 4.3 s | 0 |
| Home | Local | 0.99 | 1.2 s | 90 ms | 3.8 s | 2.1 s | 0 |
| AI agents pillar | Live | 0.64 | 3.4 s | 710 ms | 10.6 s | 5.3 s | 0 |
| AI agents pillar | Local, 3 runs | 0.75 / 0.91 / 0.75 | 1.4 s | 1,280 / 380 / 1,340 ms | 4.6 / 4.1 / 3.9 s | 2.7 s | 0 |
| BPA service | Local | 0.90 | 1.5 s | 400 ms | 4.3 s | 2.2 s | 0 |

Two caveats apply:

- The local server has no network distance, so it flatters TTFB. Lighthouse's simulated throttling covers most of that gap, but not all of it.
- The baseline came from PageSpeed Insights, so re-run PageSpeed after deploy for a like-for-like comparison.

**HTML document weight (T7):**

| | Live (18 Dec) | Local build |
|---|---|---|
| Indexable pages | 166 | 168 |
| Over 300 KB | 47 | 44 |
| Median | 210.0 KB | 214.5 KB |
| Largest | 571.0 KB (`/services/robotic-process-automation`) | 447.9 KB (`/services/business-process-automation`) |

**Why the 90% target is not met.** Take the largest page, `/services/business-process-automation`, at 471 KB before the RichText change:

- **React payload:** 250 KB is the inline React Server Components payload (`self.__next_f`). Decoded, it is 222 KB:
  - 47 KB of text;
  - 36 KB of class names;
  - about 140 KB of element structure.

  This payload is the page content serialized a second time. The App Router always sends it. Shrinking the template has removed the cheap savings: single-markup tables, short CSS class aliases, and RichText's 13 KB.
- **Visible HTML:** the rest of the page is the visible HTML. It holds 58 KB of text plus markup.
- **Shared header:** the header is 30 KB on every page. It is mostly menu text, and its classes are already short aliases.

For 90% of pages to be at or under 300 KB, 28 more pages must each lose about 18–20% of their HTML. There are two ways to do that, and both need an owner decision:

1. **Shorten the long pages.** Many are 4,000–6,000 words.
2. **Change how those pages render**, for example by streaming long sections as static HTML without the duplicated payload. That is a large framework change and carries regression risk.

Over the network, gzip brings these pages to about 60–80 KB, and the local Lighthouse results above are good. So the practical cost of staying above 300 KB is small.

**Server response (T6), live.** Median 0.275 s; 3 of 166 pages over 1 s (the three /about pages, 1.009–1.032 s); maximum 1.032 s.

**Images (T11).** All 244 images that indexable pages load are 100 KB or less.

---

## F. Structured-data results

- **Pages checked:** 168 indexable pages in the local build, with the same check run against every page.
- **Types found:**
  - Organization on every page: one `@id`, with `parentOrganization`;
  - WebSite;
  - Service;
  - BreadcrumbList;
  - FAQPage (153 nodes);
  - Article and BlogPosting (89 nodes);
  - ContactPoint;
  - ImageObject;
  - Person (the founder, on `/about`).
- **Errors:** 0.
- **Warnings:** 0. Before this pass, 7 warnings were found, all for a `datePublished` value that did not appear as visible text:
  - **6 on `/blog`.** The cards showed `dateModified`. They now show the publish date.
  - **1 on the case study.** It now shows "Published October 5, 2026".
- **FAQPage:** every question and answer in the schema appears on its page. Markdown links in answers are stripped from the schema text.
- **Unresolved:**
  - `sameAs` and `PostalAddress` on the Organization (G3, owner);
  - Person authors on Article and BlogPosting (S13, owner).

---

## G. Owner action list

**Server, hosting and SSL (outside authorised scope):**

1. Reissue the TLS certificate with `www.clickmastersaiautomation.com` included. Then 301 `https://www` to the apex (T15). A prepared nginx config is in `deploy/nginx/`.
2. Deploy the current source, then re-run this audit and PageSpeed on the live site.
3. Keep watching server response time (T6). The three /about pages were just over 1 s on 18 Dec.

**Verified address and official profiles:**

4. Supply the official social and profile URLs that belong to Clickmasters AI Automation itself, for `sameAs` (G3).
5. Decide whether a postal address may be published for this brand, and supply it if so.

**Authors:**

6. Supply each author's name, role, relevant experience, profile URL and consent to be named (S13, A7). The pillar and the new guide are the first candidates.

**Pricing:**

7. Decide whether to publish price ranges. If yes, give approved "from" prices or ranges for:
   - discovery;
   - a small workflow;
   - multi-system automation;
   - a custom agent;
   - managed support.

   Also give the currency, and say whether platform and AI usage costs are excluded (`/services/ai-automation`).

**Client evidence:**

8. Provide one verified client project: a client name with consent, a scope, and measured results. It can then be published as a true case study and the "Reference design" label removed (G6, C5).
9. Provide reviews or certifications, if any exist, with their sources.

**External brand profiles and third-party corroboration (G5):**

10. Create or claim profiles that describe *this* business consistently, with the same name, URL, phone and description: LinkedIn company page, Google Business Profile if eligible, Clutch, and GoodFirms.
11. Ask the parent site, clickmasters.pk, to link to clickmastersaiautomation.com as its AI automation practice.
12. Correct existing listings that describe a different Clickmasters business, where the owner controls them. Do not buy or fake reviews or listings.

**Analytics:**

13. In GTM-5KDWQXP7, add a GA4 Event tag for the dataLayer events listed under C4, and mark `generate_lead` as a key event in GA4. Then confirm receipt in GA4 DebugView. Until that is done, events are pushed to the dataLayer but **not confirmed as received in GA4**.
14. Hotjar is not installed, and no ID was invented. Add it only if the owner wants it and supplies the site ID.

**Contact promise:**

- Confirm that the business can reply "within a few hours", as /contact and /free-automation-audit promise. If not, change the line in `components/contact/pageContact.tsx`.

**ERP:**

15. Shorten the ERP title on `/services/ai-reporting-automation`, which is 61 characters (S1).

**Decision:**

16. Choose a page-weight approach (T7), from the two options in section E.

---

## H. Build and test results

| Command | Result |
|---|---|
| `npx tsc --noEmit -p .` | Passed, no errors (run after each change set) |
| `npx eslint` on the changed files: `app/blog/[slug]/page.tsx`, `app/case-studies/[slug]/page.tsx`, `app/blog/page.tsx`, `app/llms.txt/route.ts`, `components/solutions/sections/variants/RichText.tsx`, `content/services/homepage.ts`, `content/services/ai-agent-development.ts`, `lib/solution-indexing.ts` | Passed. `app/case-studies/page.tsx` has 5 warnings (unused icon imports), which predate this pass. |
| `NEXT_DIST_DIR=.next/score NODE_OPTIONS=--dns-result-order=ipv4first npx next build` | Exit 0 (4 builds this pass). The "fetch failed" lines are the ERP edits fetch failing from this machine. Pages fall back to the code content, as designed. |
| `NEXT_DIST_DIR=.next/score npx next start -p 3123` | Served for the checks; stopped afterwards |
| Crawl script: local, 377 URLs (168 indexable plus 209 noindex or redirected) | 356 return 200 and 21 return 308. 0 errors, 0 orphans, 0 pages under 3 inlinks. 0 duplicate titles, H1s or descriptions. 1 title over 60 characters (ERP). 0 descriptions over 155. 0 H1s over 70. Sitemap 168 of 168. |
| Crawl script: live, 375 URLs | All 200; 166 indexable; TTFB median 0.275 s. Other figures in section B. |
| Schema check, 168 pages | 0 errors, 0 warnings |
| Served-image check, 168 pages | 244 images, all 100 KB or less |
| Keyword check, 33 phrases | 19 of 33 local; 10 of 33 live |
| Word count, click depth and near-duplicates | Minimum 234 words; depth at most 2; 1 pair above 0.3 Jaccard (utility pages) |
| Consistency check | 3 phone numbers and 1 email everywhere; one project counter; one founding year |
| Lighthouse mobile: 3 pages local, 2 pages live | Section E |
| Headless Chrome screenshots: home at 375×812, case study at 375 and 1440, blog post at 390 and 1440 | No horizontal overflow, no console errors |
| `curl` and `openssl` against `www` | Exit 60; SAN covers the apex only |

No automated test suite exists in the project beyond type checking and linting. None was added.
