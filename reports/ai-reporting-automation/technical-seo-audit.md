# Technical SEO audit: /services/ai-reporting-automation

Date: 17 December 2026.

- **Before:** the live page (identical to the repository at the start).
- **After:** the local production build (`next build`, `next start -p 3456`).

## 1. Metadata

| Item | Before (live) | After |
|---|---|---|
| Title | "AI Reporting Automation Services \| Clickmasters" | "AI Reporting Automation Services \| ClickMasters" (47 characters; the brief's suggestion, with the brand spelling fixed) |
| Meta description | "AI reporting automation services: reports and dashboards built from verified data in your BI tools, sent on schedule, with AI summaries a person approves." | "AI reporting automation services for management, finance and client reports: verified data, checked calculations and AI summaries a person approves." (148 characters) |
| Canonical | https://clickmastersaiautomation.com/services/ai-reporting-automation | Unchanged (correct) |
| Robots | No robots meta (indexable). robots.txt blocks only /admin, /api, /login | Unchanged |
| Sitemap | Listed in `sitemap_services.xml` (also in `llms.txt`) | Unchanged |
| `<html lang>` | en | en |
| Open Graph / Twitter | og.webp 1200 wide; `summary_large_image`; **no `og:image:alt`** | `og:image:alt` added |
| `og:site_name` | "Clickmasters AI Automation" | Unchanged: global setting, reported |

**About the description:** the brief's suggested description said "AI-generated insights". The final wording keeps the page's core promise, that a person approves the AI summary, which the suggestion lacked. It also names the three report types the H1 names.

## 2. Headings

| | Before | After |
|---|---|---|
| H1 | 1: "AI Reporting Automation Services for Management, Finance and Client Reports" | Unchanged |
| H2 | 28 (24 body sections) | 27 (23 body sections; process prose merged into the phase table) |
| H3 | 139 (grid content repeated as tables and as cards) | 95 |
| Duplicate headings | 0 within the page; 1 H2 shared with /solutions/reporting-automation | 0, and the shared H2 is gone |
| Primary keyword in H2s | 1 | 2 ("Ways to Work With Us on AI Reporting Automation Services", "What AI Reporting Automation Services Cost") |
| Numbering | "01 1. Extract…", "01 1. Discovery…" | Template numbering only |

## 3. Structured data (built HTML, parsed)

| Node | Before | After |
|---|---|---|
| BreadcrumbList | 3 items | 3 items |
| Service | name only | `@id` #service, `serviceType` "AI reporting automation", `areaServed` United States / United Kingdom / Pakistan (Country objects), provider |
| WebPage | none | `@id` #webpage, `dateModified` 2026-12-17 |
| FAQPage | 12 questions, all visible | 13 questions, all matching visible text |
| Organization | Emitted site-wide by the layout | Unchanged (no duplicate added) |
| Conflicts | No duplicate `@id`s | No duplicate `@id`s; no ratings, reviews, prices or testimonials |

**FAQ rich results:** Google limits FAQ rich results to well-known government and health sites. The FAQPage markup remains valid and matches visible content, but it is not expected to produce rich results for this site.

## 4. Links and images

- **Internal links:** 32 in `<main>`, 0 broken (checked against the build and the dev server). 24 contents-bar anchors, 0 missing. No links to noindexed pages.
- **External links:** 18, all HTTP 200 on 17 December.
- **Images in `<main>`:**
  - 2 diagrams, each with a short alt text and the full description as visible text, width and height set, srcset, lazy loading, WebP
  - 1 shared mascot image with alt "Clickmasters robot mascot" (shared component; brand spelling reported)
  - the process diagram is no longer used; its file is kept, not deleted

## 5. Rendering and performance

**Rendering checks:**
- 0 console errors at 390, 820 and 1440 px.
- No horizontal overflow except the intended logo marquee.
- Tables render once per breakpoint: cards below xl (2xl for the 4-column table), a table above.

**Lighthouse 12** (lab data):

| Run | Perf | Lab LCP | Observed LCP | TBT | CLS | A11y | BP | SEO | DOM nodes |
|---|---|---|---|---|---|---|---|---|---|
| Live page (before), mobile | 51 | 5.4 s | n/a | 800 ms | 0 | 97 | n/a | 100 | 3,612 |
| Live page (before), desktop | 72 | 2.4 s | n/a | 30 ms | 0 | 93 | n/a | 100 | 3,612 |
| Local build (after), mobile ×2 | 60 / 62 | 5.0 / 4.8 s | 0.88 / 0.89 s | 920 / 900 ms | 0 | 97 | 79 | 100 | 3,185 |
| Local build (after), desktop | 85 | 0.9 s | 0.72 s | 320 ms | 0 | 94 | 78 | 100 | 3,185 |

**How to read this:**
- The live and local runs use different servers and networks, so the performance scores are **not a like-for-like comparison**.
- The like-for-like result is the DOM size: **−12%**, from rendering tables once.
- Simulated mobile LCP is a throttling artifact; observed LCP is under 1 s.
- TBT comes from GTM, Clarity and framework JavaScript, none of which changed.

**Core Web Vitals:**
- **INP** cannot be measured in a lab run.
- **Field data** (PageSpeed Insights or CrUX) was unavailable: the API quota is exhausted.
- **CLS** is 0 in every run.

## 6. Not changed (outside scope)

| Item | Reason |
|---|---|
| Fonts and global scripts (GTM, Clarity) | Global |
| Brand spelling in nav, footer, mascot alt and `og:site_name` | Global |
| Contrast failures | Site-wide: Lighthouse flags 22 mobile and 45 desktop elements (brand red and contents-bar numbers) |
