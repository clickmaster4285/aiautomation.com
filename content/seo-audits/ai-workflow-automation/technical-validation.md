# Technical validation: /services/ai-workflow-automation

**Date:** 17 December 2026
**Build tested:** the local production build (`next build` + `next start`) of the second-pass changes.
**Live:** the live site still serves the round-2 version until these changes are deployed.

## Build and code checks

| Check | Result |
|---|---|
| `tsc --noEmit` | Pass |
| ESLint (changed files) | Pass |
| `next build` | Pass: 387 pages, no errors or warnings. The route is static (SSG, revalidate 1 minute) |
| Other pillar routes | Unchanged markup (opt-in flag off): BPA service, SaaS industry, n8n platform |

## Metadata (rendered HTML)

| Tag | Value | Status |
|---|---|---|
| `<title>` | AI Workflow Automation Services \| ClickMasters | OK, 46 characters |
| Meta description | AI workflow automation services from ClickMasters: custom workflows across your apps on Zapier, Make, n8n or code, with AI steps and human approval. | OK, 148 characters |
| Canonical | https://clickmastersaiautomation.com/services/ai-workflow-automation | OK, self |
| Robots | No robots meta and no `X-Robots-Tag`, so the page is indexable | OK |
| og:title, og:description, og:url, og:type | Match the page | OK |
| og:image | /images/services/ai-workflow-automation/og.jpg, 1200×630, returns 200 | OK |
| og:image:alt, twitter:card, twitter:image | Present; summary_large_image | OK |
| og:site_name | Clickmasters AI Automation | Global setting, not changed (brand spelling) |
| H1 | One: "AI Workflow Automation Services for Multi-Step Work Across Your Apps" | OK |
| H2 / H3 | 23 H2s, 89 H3s in `<main>`; no skipped levels; no duplicate headings | OK |
| Images | All have alt text. Diagrams use a short alt plus a visible text version. Width and height are set; below-the-fold images load lazily | OK |

## Structured data

**Nodes in the graph:**
- Organization
- WebSite
- BreadcrumbList (Home › Services › AI Workflow Automation)
- Service
- WebPage
- FAQPage

**Results:**

| Check | Result |
|---|---|
| Duplicate `@id`s | 0 |
| Service | `@id #service`, provider → `#organization`, serviceType "AI workflow automation", areaServed as 3 Country objects |
| WebPage | `dateModified` 2026-12-17, `isPartOf` → website, `mainEntity` → service |
| FAQPage | 15 questions; every answer appears in the visible FAQ; no markdown |
| Schema.org validator (validator.schema.org, live URL, same graph structure) | 0 errors, 0 warnings |

**Not used:** Google's Rich Results Test (no API access in this session). Since 2023, Google shows FAQ rich results mainly for government and health sites, so the FAQPage markup is valid but unlikely to show as a rich result.

## Links

| Check | Result |
|---|---|
| Internal links in `<main>` | 50 unique. All return 200 with no redirects, none is noindexed, no missing `#fragment` |
| New link to /blog/bpa-vs-rpa-vs-workflow-automation | 200, indexable |
| External sources (11) | All returned 200 on 17 December 2026 |

## Rendering and responsiveness (headless Chrome, reduced motion)

| Width | Console errors | Horizontal scroll | Tables |
|---|---|---|---|
| 390 | 0 | None | Cards with column labels |
| 820 | 0 | None | Cards |
| 1024 | 0 | None | Cards |
| 1280 | 0 | None | 3-column tables shown as tables; 4-column tables as cards |
| 1440 | 0 | None | Same as 1280 |
| 1600 | 0 | None | All tables shown as tables |

**Horizontal overflow:** the only wide element is the decorative marquee, which is clipped and intended.

**Mobile CTA bar (390 px):**
- Hidden at the top
- Shown mid-page
- Hidden in the FAQ and CTA zone
- `aria-hidden` and `tabindex=-1` while hidden
- Never shown at 1440 px

## CTAs and form

All CTAs lead to /free-automation-audit:
- hero button
- hero audit form
- contents-bar button
- mobile bar
- FAQ CTA
- closing CTA band

**The form was not submitted:** it is the shared form connected to the CRM, and a test submission would create a real lead. Its markup is unchanged in this pass.

## Lighthouse 12 (lab data, local production build)

| Run | Performance | Simulated LCP | Observed LCP | FCP | TBT | CLS | Accessibility | Best practices | SEO | DOM |
|---|---|---|---|---|---|---|---|---|---|---|
| Mobile 1 | 62 | 4.5 s | 0.77 s | 1.5 s | 990 ms | 0 | 97 | 79 | 100 | 2,913 |
| Mobile 2 | 57 | 4.9 s | 0.88 s | 1.5 s | 1,240 ms | 0 | 97 | 79 | 100 | 2,913 |
| Desktop 1 | 78 | 0.9 s | 1.07 s | 0.4 s | 480 ms | 0 | 94 | 78 | 100 | 2,913 |
| Desktop 2 | 88 | 0.9 s | 0.83 s | 0.4 s | 280 ms | 0 | 94 | 78 | 100 | 2,913 |

**Before this pass (same setup):**
- Mobile performance 61–64, TBT 820–930 ms, DOM 3,290
- Desktop 85, accessibility 93

**How to read these numbers:**
- **Simulated vs observed LCP:** Lighthouse's mobile LCP is a simulation. In every trace, the observed LCP equals the observed FCP: the hero paragraph paints at first paint. A separate Chrome run with 4× CPU throttling confirmed this.
- **TBT:** it varies by ±300 ms between runs. Most of it comes from Google Tag Manager, Clarity and framework scripts. These are site-wide and part of the analytics that must be preserved.
- **Accessibility and best practices:** the remaining failures are all site-wide:

| Failure | Source | Scope |
|---|---|---|
| Colour contrast (19 items) | Brand red #ee343b, at 4.04:1 against white | Brand decision |
| Target size (desktop) | Nav menu chevrons, 16×24 px | Shared nav |
| Third-party cookies | Microsoft Clarity | Analytics |
| DevTools issues | Same third-party sources | Analytics |

The table change added no new accessibility failures.

**INP:** not measurable in a lab run without user interaction. TBT is the lab proxy.

**Field data:** not available. The PageSpeed Insights quota was exhausted and there is no CrUX or GSC access in this session. No field Core Web Vitals are claimed.

## Scripted on-page rubric (27 checks)

**97/100**, unchanged from round 2.

**The only failed check:** the slug lacks "services". The URL must not change.

| Measure | Value |
|---|---|
| Readability (Flesch) | 55.7 |
| Primary keyword density | 0.31% (6 uses) |
| Unique internal links | 49 (rubric count) |
| Secondary keywords covered | 11/13 |
| Copy overlap: /solutions/ai-workflow-automation | 2.3% |
| Copy overlap: /services/business-process-automation | 4.6% |
| Copy overlap: /services/ai-automation | 4.9% |
| Title, meta and H1 unique across 375 built pages | Pass |
