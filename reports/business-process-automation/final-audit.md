# Final audit: /services/business-process-automation

Date: 17 December 2026.

- **Branch:** `seo/bpa-audit-2026-12-17`.
- **Status:** not committed, pushed or deployed.
- **Measured:** the local production build (`next build`, `next start -p 3456`) and the dev server (port 3001).

## 1. Scores

**Baseline:** the live page at the start of this task, identical to commit 6373bcf.

**Method:** editorial judgement out of 10, backed only by the checks listed. These are not Google ranking scores. Nothing here claims ranking, traffic or indexing changes, because no post-change Search Console data exists.

| Category | Initial | Final | Evidence |
|---|---|---|---|
| Content quality and accuracy | 8.5 | 9.0 | 10 regulatory claims re-verified on primary sources: 1 too broad (GDPR Art 22), now corrected; 4 tightened in scope. 5 platform claims re-verified: n8n licence wording corrected, Make citation updated. ROI arithmetic re-computed, all consistent |
| On-page SEO | 9.5 | 9.5 | Score script 97/100 before and after. Title 51 characters, description 155. The only failed check is the slug, which the brief fixes |
| Search intent | 8.5 | 8.5 | Already commercial ("hire a provider"). No change needed; deliverables made more explicit |
| Keyword coverage | 8.5 | 9.0 | 17/17 secondary terms (script). Added once each: "business automation services" (GSC 90 impressions), "customer onboarding", "document processing". Primary density 0.42% |
| Originality | 8.5 | 8.5 | Overlap with siblings: solutions BPA 2.4%, AWA 5.0%, RPA 3.4% |
| Trust and expertise | 6.0 | 6.5 | Regulatory scope precise and sourced. The audit offer says what it does and does not include. Still capped by the lack of client evidence and a named reviewer (owner) |
| Internal linking | 8.5 | 8.5 | 45 internal hrefs, 0 broken, none to noindexed pages. One anchor aligned with its destination |
| Conversion | 7.5 | 8.0 | One consistent offer (30 minutes, one process) in the hero stat, hero form, cost, ways to work, FAQ and CTA. Phone field asks for a country code and rejects junk while accepting US, UK and Pakistan formats |
| Technical SEO | 9.0 | 9.0 | Metadata, canonical, robots, language, OG/Twitter and schema all verified in the built HTML; 0 duplicate headings; no nested links |
| Mobile experience | 8.0 | 8.0 | 390, 820 and 1440 px: 0 console errors, no overflow except the intended marquee. Mobile CTA bar correct. Lighthouse mobile accessibility 97, CLS 0 |
| **Overall (editorial)** | **8.3** (82.5 / 10) | **8.5** (84.5 / 10) | Mean of the ten categories |

## 2. Technical SEO findings (built HTML)

| Check | Result |
|---|---|
| HTTP | 200 live; route builds as static HTML |
| Title, meta description | Unique across 375 built pages |
| Canonical, og:url | https://clickmastersaiautomation.com/services/business-process-automation |
| Robots | No robots meta and no X-Robots-Tag, so indexable. robots.txt blocks only /admin, /api, /login. Listed in `sitemap_services.xml` |
| `<html lang>` | en |
| OG / Twitter | Title, description, og.jpg 1200 wide with alt, `summary_large_image` |
| JSON-LD | 2 blocks: BreadcrumbList (3), Service (`@id`, serviceType, areaServed US/UK/PK, which is visible on the page), WebPage (`dateModified` 2026-12-17), FAQPage (16, all matching visible text). No duplicate `@id`s, no ratings, reviews or prices |
| Headings | 1 H1, 25 H2s, 106 H3s, 0 duplicates |
| Tables | 8, each rendered once (single render per breakpoint, ARIA table roles) |
| Images | 3 in `<main>`, all with alt. Diagrams have width and height, srcset, lazy loading and a text version |
| Links | 45 internal hrefs OK. 19 external: 18 return 200; gao.gov returns 403 to scripts (PDF read in a browser fetch); a transient legislation.gov.uk 500 was 200 on retry |

## 3. Build and tests

| Test | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npx eslint` (both changed source files) | Pass |
| `next build` | Exit 0, 387 pages, 0 warnings (run twice; the final run was after the last edit) |
| Score script (27 checks) | 97/100 |
| Form test, this page (390 and 1440 px, CRM intercepted) | 14/14: <br>• blocks "abc", "12345" and 16-digit numbers <br>• sends +44, +1 and +92 numbers and a local 0300-… number with an unchanged payload <br>• `generate_lead` fires |
| Form test, product page (shared component) | 14/14 |
| Other routes that share the form | product, industry, platform and solution pages return 200 |
| Hydration and console | 0 console errors at all widths (production server) |

**Lighthouse 12** (local production server, lab data)

| Run | Perf | Lab LCP | Observed LCP | TBT | CLS | A11y | BP | SEO |
|---|---|---|---|---|---|---|---|---|
| Mobile 1 | 58 | 4.6 s | 0.79 s | 1,360 ms | 0 | 97 | 79 | 100 |
| Mobile 2 | 60 | 4.7 s | 0.77 s | 1,040 ms | 0 | 97 | 79 | 100 |
| Desktop | 84 | 0.9 s | 0.74 s | 350 ms | 0 | 94 | 78 | 100 |

- **Comparison:** this matches this morning's measurements of the same page (mobile 59–62, desktop 80–86).
- **Mobile lab LCP** is a throttling simulation; the observed LCP equals FCP, under 0.8 s.
- **TBT** comes from GTM, Clarity and framework JavaScript, and varies run to run.
- **Not measured:** INP needs field data, and PageSpeed Insights and CrUX were unavailable.
- **Remaining failures are site-wide:** colour contrast (brand red, contents bar), nav target size, Clarity cookies.

## 4. Visual check

Before (live) and after (local production) screenshots were taken at 390, 820 and 1440 px for the processes, process phases, ways to work, includes, controls and FAQ sections:
- the layout is unchanged
- the new eighth card fills the previously uneven card grid
- no overlap, clipping or hidden CTAs

## 5. Remaining issues

**Blocked by missing information (owner)**
1. Client proof for BPA (case study, testimonial, measured result). None exists, so none was added.
2. A named author or technical reviewer.
3. Price or timeline ranges, if they are to be published.
4. A scheduler, or different wording for "Book" (the form leads to a callback).
5. Whether the phone field should stay required. It is shared by every lead form.

**Blocked by access**
- GSC: positions and a query × page split are needed to confirm or rule out cannibalization.
- Field Core Web Vitals and INP.
- Keyword volumes: the Ubersuggest connector needs re-authorising in the claude.ai connector settings.
- validator.schema.org and Rich Results Test on the deployed URL.

**Outside this page (reported, not changed)**
- Brand spelling "Clickmasters" in the global navigation and `og:site_name`.
- Site-wide contrast and target-size failures.
- The contents bar renders its list twice.
- The lead form has no spam protection; this needs a decision with the CRM owner.

## 6. Recommendations

1. **Review, deploy, validate:** review the diff (two source files) and deploy. Then run validator.schema.org and Rich Results Test on the live URL and request indexing.
2. **Export GSC data** about four weeks after deployment: Performance, queries containing "business process automation", Pages dimension, positions. That settles cannibalization and shows whether the December versions moved positions.
3. **Add one real, permission-cleared BPA project write-up** and a named reviewer. These are the largest remaining trust gaps.
4. **Re-check the regulatory dates by June 2027:** KSeF small firms, French SMEs, the EU withdrawal and the UK Commercial Payments Bill (see regulatory-verification.md).
5. **Fix site-wide items in one pass:** brand spelling and brand-red contrast.
