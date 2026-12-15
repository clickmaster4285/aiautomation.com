# Structural Change Log

**Site:** https://clickmastersaiautomation.com/ · **Branch:** `seo/internal-external-link-optimization` · **Opened:** 15 December 2026

This log records every structural change (URL, redirect, robots, sitemap, navigation, internal-link rule) proposed by the keyword ownership and URL architecture work, its approval status, and how it was validated.

**Current state (15 Dec 2026, after owner approval):** B2, E, part of D and F1–F13 are applied on the branch and build-validated; see "Applied changes". A is waiting for deploy. B1 is waiting for the GSC export. G is not applied. The paragraph below describes the state before approval.

**State before approval: nothing structural had been applied.** The only files created for this brief are the five deliverables:
- `KEYWORD_OWNERSHIP_MAP.csv`
- `URL_ARCHITECTURE_REPORT.md`
- `CANNIBALIZATION_RESOLUTION_REPORT.md`
- `INTERNAL_LINKING_PLAN.md`
- this log

No source file, URL, redirect, robots directive, sitemap or link was changed. Nothing was committed, pushed or deployed.

Status values: `PROPOSED – awaiting approval` → `APPROVED` → `APPLIED (branch)` → `VALIDATED (build)` → `DEPLOYED` → `VERIFIED (production)`.

---

## Group A: deploy the with-* noindex (21 URLs)

| Field | Value |
|---|---|
| Status | **PROPOSED – awaiting deploy approval** |
| Code | None needed. `lib/solution-indexing.ts` (commit ce58bca, already pushed) sets the 21 pages to `noindex, follow`, removes them from `sitemap_solutions.xml`, and renders links to them as plain text |
| Build check already done | All 21 render `<meta name="robots" content="noindex, follow">` with 0 contextual in-links (build of 15 Dec) |
| Production today | 21 indexable, listed in the live sitemap (live crawl 15 Dec) |
| Deploy note | The branch also carries the uncommitted 15 Dec content edits and the Retell fix; commit them first, or deploy only committed work. That is the owner's choice |
| Production verification | `curl -s <url> \| grep robots` on all 21 → `noindex, follow`; `sitemap_solutions.xml` has 14 `<loc>` entries; GSC URL Inspection on 3 samples |
| Rollback | Add paths to `REINDEXED_WITH_PLATFORM_PAGES` and redeploy |

## Group B1: consolidate 11 old-template product guides (301)

| Field | Value |
|---|---|
| Status | **PROPOSED – awaiting approval** (URL change) |
| Precondition | Owner exports the GSC Pages report (16 months) for the 11 source URLs. Any URL with clicks, or impressions for queries the target does not cover, moves to content differentiation instead |
| Order (one pair at a time, build and verify after each) | B1-4 IDP → processing software; B1-11 IPA → intelligent business automation; B1-10 workflow software → tools for business; B1-6 invoice processing → /solutions/invoice-automation; B1-7 CRM software → /products/ai-sales-crm; B1-8 lead management → /solutions/crm-automation; B1-9 sales automation software → /solutions/sales-automation; B1-5 financial automation → /products/ai-finance-accounting; B1-2 enterprise agents → enterprise automation solutions; B1-1 autonomous agents → /products/ai-agents-platforms; B1-3 multi-agent systems → /products/ai-agents-platforms (and the nav item) |
| Files per pair | Target content file (move the unique section named in the cannibalization report §4.1); `next.config.ts` `redirects()` (one permanent entry); product registry and route list under `content/products/` (remove the source so it is not built or listed in `sitemap_products.xml`); category hub card; `lib/inline-links-core.ts` `PAGE_PHRASES`; `lib/link-graph.ts` / `lib/internal-links.ts` if listed; `components/landingPage/navConfig.ts:231` for B1-3 |
| Validation per pair | `npx tsc --noEmit`; `npx eslint` on changed files; `next build`; source URL returns 308/301 to the target under `next start`; 0 contextual in-links to the source; target has 1 H1, unchanged title, canonical and robots; `sitemap_products.xml` count falls by 1 |
| Production verification | `curl -sI` each source → 301/308 with `Location` = target; target 200; live `sitemap_products.xml` excludes sources |
| Rollback | Remove the redirect entry and restore the registry entry (git revert of the pair's commit). Search engines may take weeks to re-index |

## Group B2: noindex 6 old-template product guides

| Field | Value |
|---|---|
| Status | **PROPOSED – awaiting approval** (robots change) |
| URLs | ai-agent-platform; ai-virtual-assistant; ai-contract-analysis; ai-expense-management-software; ai-seo-automation-tools; ai-lead-generation-tools |
| Files | New `lib/product-indexing.ts` (a set of paths plus `isIndexableProductPath`), mirroring `lib/solution-indexing.ts`; `app/products/[service]/[slug]/page.tsx` `generateMetadata` sets `robots: { index: false, follow: true }` for listed paths; `app/sitemap_products.xml` route excludes them; `isNoindexHref` (or a product twin) used by RichText and hub cards; remove their `PAGE_PHRASES` entries |
| Validation | Build: the 6 pages show `noindex, follow`; `sitemap_products.xml` falls from 71 to 54 `<loc>` entries after B1 + B2 (71 − 11 − 6); 0 contextual links to the 6; every other product page keeps `index, follow` |
| Production verification | `curl` robots meta on the 6; live sitemap excludes them |
| Rollback | Remove paths from the set and redeploy |

## Group D: industry differentiation (copy only)

| Field | Value |
|---|---|
| Status | **PROPOSED – awaiting approval** |
| Changes | `/industries/ai-automation-for-finance-accounting`: H1 and opening drop "and Finance Teams". `/products/ai-ecommerce-automation/ai-ecommerce-automation-software`: opening leads with choosing tools. `/products/industry-specific-ai-automation`: title/H1 "Industry-Specific AI Solutions", opening states it covers five narrow guides and points to /industries |
| Validation | 1 H1; title length ≤ 60; no fact added without a source; build passes |
| Rollback | git revert |

## Group E: definition-first openings and meta keyword clean-up (copy only)

| Field | Value |
|---|---|
| Status | **PROPOSED – awaiting approval** |
| Changes | /solutions/crm-automation, sales-automation, customer-support-automation, invoice-automation: a two-sentence plain definition and examples before the offer. /solutions/appointment-booking-automation: name the scheduling tools it connects in the opening. /services/ai-automation: remove "ai automation services" from meta keywords. /services/custom-ai-development: remove RAG keywords |
| Validation | Titles and URLs unchanged; build passes |
| Rollback | git revert |

## Group F: internal links (F1–F15 in INTERNAL_LINKING_PLAN.md)

| Field | Value |
|---|---|
| Status | **PROPOSED – awaiting approval** |
| Changes | 13 contextual links added in existing sentences; 2 linker-rule fixes (bare "AI workflow automation" → /solutions/ai-workflow-automation; "document automation" and "CRM automation" → their solution owners) |
| Validation | Link counter: each F link present once; the anchor-conflict table shows only the accepted "reporting automation" row |
| Rollback | git revert |

## Group G (optional): "Products" nav label

| Field | Value |
|---|---|
| Status | **PROPOSED – optional, awaiting owner decision** |
| Change | Nav label only (for example "Guides"); every URL unchanged |
| Validation | Nav renders on desktop and at 375 px; no URL changes |

## Group H: unrouted /services entries

| Field | Value |
|---|---|
| Status | **No change proposed** (retain) |
| Reason | 404 + noindex in production, 0 internal links. Deleting them is optional housekeeping and would need approval because it deletes files |

---

## Applied changes

| Date | Group | Change | Files | Build validation | Deployed | Production verified |
|---|---|---|---|---|---|---|
| 15 Dec 2026 | B2 | 6 old-template product guides set to noindex, follow; removed from sitemap_products.xml (71 → 65 entries) and from the /products grid; links to them render as plain text (isNoindexHref); their linker phrases removed; contract card link on /solutions/document-automation removed | lib/solution-indexing.ts (NOINDEX_PRODUCT_PAGES, isIndexableProductPath), lib/product-metadata.ts, app/sitemap_utils.ts, app/products/page.tsx, lib/inline-links-core.ts, content/Solutions/document-automation.ts | tsc, eslint (0 errors), next build: 6 × noindex, control page index; 0 &lt;a&gt; links to the 6 across all built pages | No | — |
| 15 Dec 2026 | D | D2 and D3 already met (e-commerce software page opens on choosing tools; industry product hub titled "Industry-Specific AI Solutions" and names its five guides). D1 (finance H1) NOT applied: the page is built for both audiences with about 15 sections labelled "Finance teams", so dropping it from the H1 alone would contradict the page. Needs a page re-scope | — | — | — | — |
| 15 Dec 2026 | E | Four solution pages already open definition-first. Appointment booking opening now names Calendly, Cal.com, Microsoft Bookings, Google Calendar and Outlook (all already named in its body). Removed "ai automation services overview" (ai-automation) and "rag development" (custom-ai-development) from meta keywords | content/Solutions/appointment-booking-automation.ts, content/services/ai-automation.ts, content/services/custom-ai-development.ts | build | No | — |
| 15 Dec 2026 | F | F1, F2, F4–F13 added (one contextual link each, verified in built HTML). F3 not applied: homepage case-study link is gated by signOff.caseStudyReady (owner flag). F14 not applied: the 48 bare-phrase links are hand-written in 40 content files, mostly in service lists where the service is the right target, not a linker rule. F15 not applied: every page with the conflicting anchors is a noindexed for-*/with-* page | content/Solutions/ai-voice-agents.ts, content/services/ai-strategy-advisory.ts, app/industries/page.tsx, content/Industries/{ecommerce,healthcare,law-firms,marketing-agencies,real-estate,saas}.ts | build; link counts checked | No | — |
| 15 Dec 2026 | Blog owner decisions | Hub dropped keyword "document AI accuracy" and links its accuracy section to /blog/document-extraction-accuracy; the post is also linked from ai-data-extraction-software, ai-document-processing-software, /services/data-and-integration and the roadmap post. /blog/ai-implementation-roadmap linked from the strategy, data-and-integration, custom AI and workflow services. Strategy keyword "ai roadmap" → "ai roadmap consulting" | content/products/ai-document-data-intelligence.ts (+2 children, internalLinks updated), content/services/{ai-strategy-advisory,data-and-integration,custom-ai-development,ai-workflow-automation}.ts, content/blog/ai-implementation-roadmap.ts | build; one in-text link each | No | — |

## Measurement after deploy

No ranking or impression change will be claimed from these changes without GSC evidence.

**Baseline:** the 10-query GSC export of 13 Sep – 12 Dec 2026 (1,735 US impressions, 1 click).

**Comparison:**
- A fresh export 8–12 weeks after each deploy: Queries + Pages, same country filter.
- The GSC Indexing report for the with-* and product URLs ("Excluded by noindex", "Page with redirect").
