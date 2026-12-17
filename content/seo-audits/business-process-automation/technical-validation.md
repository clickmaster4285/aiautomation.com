# Technical validation: /services/business-process-automation

Date: 17 December 2026.

- **Baseline:** the live page (https://clickmastersaiautomation.com/services/business-process-automation) and a local production build of the original code. Both gave identical `<main>` text (54,762 characters).
- **After:** a local production build (`next build` + `next start -p 3456`), plus the dev server on port 3001 for screenshots and link checks.

## Build and code checks

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npx eslint` on the changed files | Pass |
| `next build` (Next.js 16.2.9) | Exit 0, 387 pages, no warnings. Run twice: after the main edits and after the final keyword edit |
| Other pages using `PillarTable` | Unchanged. Only this page and /services/ai-workflow-automation set `singleTables`. /services/robotic-process-automation still renders its original markup (8 table elements = 4 tables × 2 layouts) |

## HTML and structure (built HTML)

| Measure | Before | After |
|---|---|---|
| HTML document | 562 KB | 535 KB |
| Inline RSC payload | 304 KB | 283 KB |
| `<main>` | 211 KB | 206 KB |
| DOM elements (Lighthouse) | 3,483 | 3,155 |
| H1 | 1 | 1 |
| H2 in `<main>` | 26 | 25 |
| H3 in `<main>` | 135 | 105 |
| Duplicate headings | 0 | 0 |
| Tables | 8, each rendered twice (42 rows ×2) | 8, each rendered once, with ARIA table roles |
| Images in `<main>` | 5 (4 diagrams + CTA mascot) | 3 (anatomy and decision diagrams + CTA mascot), all with alt; the diagrams keep a text version |
| Raw markdown visible | 1 (RPA FAQ) | 0 |

## Metadata and structured data (built HTML)

| Check | Result |
|---|---|
| `<title>` | Business Process Automation Services \| ClickMasters (51) |
| Meta description | 155 characters |
| Canonical | https://clickmastersaiautomation.com/services/business-process-automation (unchanged) |
| Robots | No robots meta, so indexable by default (same as other service pages) |
| og:image / twitter:image | `/images/services/business-process-automation/og.jpg`, 1200 wide, with `og:image:alt` |
| JSON-LD | 2 blocks: BreadcrumbList (3 items), Service (`@id` #service, serviceType, areaServed: 3 Country objects), WebPage (`@id` #webpage, dateModified 2026-12-17), FAQPage |
| Duplicate `@id`s | None |
| FAQPage | 16 questions. Every question and answer matches the visible FAQ text |
| Title, description and H1 unique across the site | Yes (375 built pages, 0 duplicates) |

### Schema validator

- The live URL is not deployed with the new graph yet, so validator.schema.org could only check the old schema there.
- The new graph is built by the same `HubJsonLd` path, with the same node types and properties, as /services/ai-workflow-automation. That page's live URL validated with 0 errors and 0 warnings.
- **After deployment, run validator.schema.org and Google's Rich Results Test on the live URL to confirm.**

## Links

| Check | Result |
|---|---|
| Internal links in `<main>` | 45 hrefs (44 unique), all return 200 on the dev server, every target built. No links to noindexed pages |
| External links | 17. All return 200 except gao.gov (403). GAO blocks every scripted request, including its home page. The fact-check agent read the cited Green Book PDF (¶10.21) in a browser fetch, so the citation is correct |
| Transient error | legislation.gov.uk (Late Payment, Art 4) returned 500 once, then 200 on retry |

## Visual and responsive checks (dev server, Chrome via puppeteer)

| Width | Result |
|---|---|
| 390 | No horizontal overflow (except the intended logo marquee). The 5-column process table and the cost list render as cards. 0 console errors |
| 1024 | Tables render as cards and are readable. 0 console errors |
| 1440 | 3-column tables render as tables; 4- and 5-column tables as cards. 0 console errors |
| 1600 | The 4-column phase table renders as a table with room for each column. 0 console errors |

The mobile CTA bar at 390 behaves as intended: hidden at the top, visible mid-page, and hidden in the FAQ/closing-CTA zone.

## Lighthouse 12 (local production server)

| Run | Perf | LCP (lab) | Observed LCP | TBT | CLS | A11y | BP | SEO |
|---|---|---|---|---|---|---|---|---|
| Before, mobile 1 | 61 | 3.8 s | 1.35 s (= FCP) | 1,610 ms | 0 | 97 | 79 | 100 |
| Before, mobile 2 | 58 | 4.9 s | 0.90 s | 1,160 ms | 0 | 97 | 79 | 100 |
| Before, desktop | 86 | 0.9 s | — | 310 ms | 0 | 93 | 78 | 100 |
| After, mobile 1 | 62 | 4.7 s | 0.79 s (= FCP) | 930 ms | 0 | 97 | 79 | 100 |
| After, mobile 2 | 59 | 4.9 s | 0.88 s | 1,120 ms | 0 | 97 | 79 | 100 |
| After, desktop 1 | 80 | 0.9 s | — | 410 ms | 0 | 94 | 78 | 100 |
| After, desktop 2 | 86 | 0.9 s | — | 310 ms | 0 | 94 | 78 | 100 |

How to read these numbers:

- **Mobile lab LCP is a simulation artifact.** Lighthouse's throttling model predicts 4–5 s, but in the trace the LCP element paints at FCP, under 1 s.
- **TBT comes mostly from GTM, Clarity and framework JavaScript** shared by every page. Run-to-run variance (930–1,610 ms) is larger than any change made here.
- **This is lab data on a local machine.** It is not field data. PageSpeed Insights could not be run (API quota exhausted), and there is no CrUX or Search Console data in this session.

Remaining Lighthouse failures are all site-wide, not specific to this page:

| Audit | Count (after) | Source |
|---|---|---|
| Color contrast | 21 mobile / 43 desktop (was 22 / 45) | Brand red `text-brand` on white (4.04:1), the contents bar's dark-mode numbers `text-white/40` (3.78:1), the FAQ question colour (3.77:1). Shared components |
| Target size | 7 | Shared navigation and footer links |
| Third-party cookies | 8 | Microsoft Clarity |
| Inspector issues | 1 | Third-party script |

## Forms, analytics and tracking

- No change to the form component, the contact API, GTM, Clarity or any tracking attribute.
- The form renders in the hero and the closing band, as before.
- The form was **not** submitted in testing, because a submission creates a real CRM lead.

## Not verified

- Field Core Web Vitals (no CrUX or PSI available).
- The live schema with the new graph (needs deployment).
- Search Console indexing, impressions or positions (no GSC access).
- Search volumes and difficulty (no keyword tool connected).
