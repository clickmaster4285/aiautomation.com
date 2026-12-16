# Contract Obligation Tracking: Blog SEO Audit

Date: 16 Dec 2026. Branch `seo/internal-external-link-optimization`. All work is local: nothing has been committed, pushed or deployed, and nothing about Google indexing is claimed.

## 1. Article

| Item | Value |
|---|---|
| Title tag | Contract Obligation Tracking: A How-To Guide \| Clickmasters (59 characters) |
| H1 | Contract Obligation Tracking: Deliverables, Deadlines and Renewal Risk (70 characters) |
| URL | https://clickmastersaiautomation.com/blog/contract-obligation-tracking (local build only) |
| Meta description | Contract obligation tracking, step by step: build an obligations register, give each duty an owner, work out notice deadlines and keep proof it was done. (153 characters) |
| Category | Data and Integration |
| Published / modified | 2026-12-16 / 2026-12-16 |
| Read time | 13 min |

**H1 change from the brief.** The brief's title, "Contract Obligation Tracking: How to Monitor Deliverables, Deadlines, and Renewal Risks After Signing", is 101 characters. It was cut to 70 characters to fit the site's H1 limit (70). The primary keyword and the three themes are kept. The title tag uses the "how-to" framing that keyword research found in the results for this query.

## 2. Keywords and intent

- **Primary keyword:** contract obligation tracking.
- **Secondary keywords:**
  - contract obligation management
  - how to track contract obligations
  - obligations register / obligation register template
  - contract notice deadline / notice period tracking
  - contract performance monitoring
  - post-signature contract management
  - contract management RACI
  - contract obligation metrics
- **Intent:** informational with commercial investigation behind it. Vendor guides and glossaries own the head term. Government procurement guides own the "performance monitoring" and "deliverables" queries. Product help pages own the notice-period queries.
- **Coverage:** the scoring script found 10 of the 10 secondary keywords on the rendered page. The primary keyword appears in 4 H2s, at 1.03% density.
- **Method limits:**
  - No keyword tool was available. The Ubersuggest connector is not authorized in this session.
  - The search tool used is not Google.
  - **No search volume, difficulty, CPC or traffic figure is claimed anywhere.**
  - The FAQ questions come from ranking page titles, Q&A pages and help pages, not from confirmed Google "People also ask" boxes.
- **Research file:** `seo-content/blog-contract-obligation-tracking-seo/03-keyword-research.md`, covering 28 queries.

## 3. Competitor findings

Full notes: `seo-content/blog-contract-obligation-tracking-seo/02-competitor-research.md`.

| Page | Status | Main gap |
|---|---|---|
| Docusign, contract compliance | Read | Product-led; no register fields or notice arithmetic |
| SpotDraft, contract management automation | Read | Automation features list; statistics wrongly attributed (a "Goldman Sachs" figure links to a PwC-named file) |
| Thomson Reuters, what is CLM | Read | Lifecycle overview; little on post-signature mechanics |
| PwC, future of CLM | **Not analysed: HTTP 403** | n/a |
| Akino Labs, contract obligation management | **Not analysed: connection reset twice** | n/a |
| Bind, contract management best practices | Read | General best practices; uses an unverified ~9% loss figure |
| iTechGuides, automate contract review and approval | Read | Pre-signature review and approval, a different stage |
| Ironclad, Harvey (top results for the primary keyword) | Read as extra | Ironclad gives about 6 fields; Harvey covers amendments; neither works through a deadline calculation |

**Gaps this article fills:**
- notice-deadline arithmetic, with a dated, worked example;
- a 12-field register with obligation types (one-time, recurring, event-triggered, dependent, counterparty);
- evidence of completion as a field, plus the difference between "done" and "accepted";
- a RACI table;
- metric formulas, not just metric names;
- integration through APIs first, with RPA only for legacy systems;
- human-review boundaries for AI drafting;
- a phased, spreadsheet-first rollout;
- no recycled vendor statistics.

## 4. Sources used (all checked 16 Dec 2026)

| Source | Use | Status |
|---|---|---|
| UK Cabinet Office, Contract Management Playbook (Mar 2026) | "let and forget", obligations matrix, RACI, 10–15 KPIs, service credits, 12–18 months exit, central records | 200; quotes confirmed by the fact check |
| NISTA PFI Centre of Excellence, Contract Management Plan guidance (2026) | Obligations matrix plus contract calendar; "the contract is always authoritative" | 200; described in the article as PFI guidance |
| Australian Government Contract Management Guide (Aug 2025) | Definition, measure/assess/adjust, waiver, options lapse after expiry, handovers | **Live URL not verified from this machine** (finance.gov.au returns 403 or resets the connection). Quotes were checked against the archived August 2025 edition. The article cites the brief's official URL. |
| FAR 17.204 | The contract must state the option period | 200 |
| FAR 52.217-9 | Exercise period and notice of intent left blank; 60-day fallback for the preliminary notice only | 200 |
| HCR Law (19 Nov 2026) | Rollover, strict application, sent vs received, reminders at least a month ahead, more than one owner | 200 |

**Deliberately not used:**
- WorldCC's "almost 9%" value-loss figure. The whitepaper is gated and the landing page gives two different bases for the same figure.
- The WorldCC 11% figure.
- Vendor statistics ("56% missed an auto-renewal", "5–9% of revenue", "92% human error"), none of which could be traced to a primary source.

**Evidence and fact-check files:** `06-evidence.md` and `fact-check-2026-12-16.md` in the same folder.

**Fact check.** An independent fact-check pass found 1 must-fix item, 5 should-fix items and 3 optional ones. All of them were applied:
1. The FAR 52.217-9 description was corrected: two blanks; the 60-day fallback covers the preliminary notice only.
2. The FAQ no longer names "England and Wales".
3. "Starting exit planning" now matches the Playbook's wording, "starting the exit process".
4. The "let and forget" paraphrase is now accurate.
5. "Centralising" became "centralizing", and the claim is now a "related point".
6. The service-credits line is attributed to UK guidance.
7. The waiver line now adds "depending on the contract and the applicable law".
8. "Not to commercial contracts generally" replaced "nothing else".

The worked-example arithmetic and every weekday in it were confirmed correct.

## 5. Overlap and cannibalization

- **Existing coverage.** No blog post targets contract obligation tracking. "Obligation" appears only in passing in 10 posts.
- **Closest page.** `/products/ai-document-data-intelligence/ai-contract-analysis` owns:
  - contract data extraction
  - contract key terms extraction
  - contract register automation
  - AI contract review
  - contract renewal date tracking

  It has been **noindexed since 15 Dec 2026** (lib/solution-indexing.ts, NOINDEX_PRODUCT_PAGES).
  - None of those terms appears in this article's title, H1, H2s or keywords. The article says "obligations register", never "contract register".
  - Extraction is limited to one short section that frames AI as a drafting aid with human review.
  - Notice deadlines are framed as a duty to act (who sends notice, how and by when, with proof), not as date capture.
- **Other owners:**
  - `/solutions/document-automation` owns contract generation and e-signature terms. It is linked once, as the step before signing.
  - `/blog/document-extraction-accuracy` owns accuracy terms. It is linked once.
- **8-word phrase overlap** (local script against all 30 other posts, the 3 service pages, the contract-analysis, document-automation and legal pages):
  - highest is 1.1%, against the SaaS customer health score post;
  - all of it comes from the shared free-audit call-to-action;
  - the scoring script's check against the closest similar pages gave 1.9%.
- **Unique title, meta and H1** site-wide.

## 6. Services supported and why

| Service | Where it is linked | Rationale |
|---|---|---|
| /services/data-and-integration | "Connecting the register to your existing systems" | The register should be fed from ERP, finance, ticketing and e-signature systems through native integrations, APIs or imports |
| /services/robotic-process-automation | Same section, explicitly as the fallback | Only for legacy screens with no API or export; the article says a robot breaks when the screen changes |
| /services/ai-reporting-automation | "Contract obligation tracking metrics and formulas" | Monthly status and metric reporting built from live register data |

Each service is linked once in the body and appears again in the Related list.

## 7. Word count

| Part | Words |
|---|---|
| Prose (intro, takeaways, headings, paragraphs, lists, callouts) | 2,804 |
| Tables | 847 |
| FAQ (9 questions) | 575 |
| Total | 4,226 |

The rendered page has 4,664 visible words, including navigation and chrome. Prose is about 100 words over the brief's 2,200–2,700. That includes headings and key takeaways; body prose alone is within range. I judged the worked example and the RACI section worth keeping intact.

## 8. Metadata and schema (verified on the production build, port 3127)

- **Basics:**
  - one H1;
  - canonical `https://clickmastersaiautomation.com/blog/contract-obligation-tracking`;
  - no `noindex`;
  - `og:type` article, with og:image `og.webp` at 1200×630.
- **Schema:**
  - BlogPosting: headline equals the H1, datePublished 2026-12-16, author Organization, image og.webp;
  - BreadcrumbList: Home > Blog > article;
  - FAQPage with 9 questions.
- **Figure:** `obligation-flow` at 1920×2679, with srcset at 960, 1920 and 2560, and full alt text. 3 images on the page, none missing alt text.

## 9. Technical verification

- `npx tsc --noEmit -p .`: passes.
- `npx eslint` on the article, index.ts, navConfig.ts and the image script: passes.
- `next build` with `NEXT_DIST_DIR=.next/score`: exit 0.
- Rendered page: HTTP 200.
  - All 48 unique internal links return 200.
  - The images return 200 as image/webp.
- Distribution:
  - sitemap_blogs.xml lists the URL once (32 URLs in total);
  - /blog links to it;
  - the site menu (Resources) links to it.
- Screenshots at 1440, 820 and 390 px (top, register, notice and metrics sections): no horizontal page overflow and no console errors, failed requests or HTTP errors. Wide tables scroll inside their own container on mobile, as on the other posts. The CLS reading from this tool is not reliable and is not claimed.
- **Bug found and fixed during the build.** The blog renderer turns links to noindexed product pages into plain text. The original link to `/products/ai-document-data-intelligence/ai-contract-analysis` was therefore silently dropped. It now points to the indexable hub `/products/ai-document-data-intelligence`.
- External links: 5 of 6 return 200. finance.gov.au could not be reached from this machine; see section 4.

## 10. Links

**15 unique contextual internal links:**
- /products/ai-document-data-intelligence
- /blog/document-extraction-accuracy
- /blog/how-to-automate-a-business-process
- /blog/purchase-requisition-approval-workflow
- /services/data-and-integration
- /blog/crm-erp-integration
- /services/robotic-process-automation
- /blog/processes-suitable-for-rpa
- /blog/bpa-vs-rpa-vs-workflow-automation
- /solutions/document-automation
- /services/ai-reporting-automation
- /blog/how-to-automate-business-reporting
- /blog/ai-automation-monitoring
- /blog/ai-governance-framework-growing-businesses
- /free-automation-audit

**Related list:** 3 services plus 2 posts.

**External citations, in body:** UK Playbook, NISTA, Australian guide, FAR 17.204, FAR 52.217-9, HCR Law.

**Inbound links:** this article has none from existing pages yet, apart from the menu, /blog and the sitemap. The brief does not allow rewriting existing articles or service pages.

**Files touched for distribution:**
- content/blog/index.ts (import and array entry)
- components/landingPage/navConfig.ts (Resources entry, FileText icon)
- seo-content/blog.md (URL line)

## 11. Score

The automated on-page script (scratchpad `blog-score.mjs`) gives **100/100**. That script only checks mechanics. My own assessment against the brief's categories:

| Category | Max | Score | Reason |
|---|---|---|---|
| Keyword research and intent | 15 | 12 | Clear single intent and a clean ownership split; no verified volumes, and the research did not use Google |
| Content quality | 20 | 17 | Primary sources, dated worked example, independent fact check applied, all examples labelled illustrative. Minus: the live Australian URL is unverified, and there is no first-hand implementation evidence (none can be claimed) |
| Competitor differentiation | 15 | 12 | Fills the main gaps (arithmetic, register fields, RACI, formulas, integration). Minus: 2 of the 7 assigned competitors could not be analysed |
| Structure and readability | 10 | 9 | Flesch 50.1, scannable tables and lists. Slightly over the length target; wide tables scroll on mobile |
| On-page | 10 | 9 | All checks pass. H1 is at the 70-character limit; the title is functional rather than distinctive |
| Internal linking | 10 | 8 | Exactly at the 15-link threshold, all relevant and returning 200. No inbound contextual links yet |
| Technical | 10 | 9 | Build, schema, sitemap, images and links verified. One external link unverified; CLS not measured reliably |
| UX and conversion | 10 | 8 | Clear call-to-action within the allowed promises, a figure and a table of contents. No downloadable register template |
| **Total** | **100** | **84** | |

## 12. Remaining issues

1. **Australian guide link.** Open https://www.finance.gov.au/sites/default/files/2026-11/australian-contract-management-guide-august-2025.pdf in a normal browser before deploying. If it fails, switch to the `/2025-09/` path, and spot-check the quotes against the live file.
2. **Inbound links.** Consider adding contextual links to this post from `/services/data-and-integration` or `/blog/purchase-requisition-approval-workflow` in a later, approved pass.
3. **Downloadable template.** A downloadable obligations register template (CSV) could target "obligation register template" more directly. It is not built, because it would be a supporting asset outside this brief.
4. **Contract analysis page.** The noindexed `/products/ai-document-data-intelligence/ai-contract-analysis` still owns several contract keywords. If it is rewritten and re-indexed, re-check the boundary with this post.
5. **Git staging.** Some of this post's new files appear as staged in git. That was not done by this task; nothing was committed.

## 13. Unverified metrics (explicitly not claimed)

- Search volume, keyword difficulty, CPC and traffic forecasts for every keyword.
- Google rankings, SERP features and People Also Ask presence.
- Google indexing of this URL. It is not deployed.
- Any industry loss figure (WorldCC or vendor statistics).
- Core Web Vitals and CLS on the live site.
