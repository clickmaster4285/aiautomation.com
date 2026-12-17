# Final audit: /services/robotic-process-automation

Date: 17 December 2026.

- **Branch:** `seo/rpa-audit-2026-12-17`.
- **Status:** not committed, pushed or deployed.
- **Measured:** the local production build (`next build`, `next start -p 3456`), the dev server (port 3001) and the live site (baseline).

## 1. Scores

**Baseline:** the live page at the start of this task, identical to commit 6373bcf.

**Method:** editorial judgement out of 10, backed only by the evidence listed. These are not Google ranking scores. No ranking, traffic or indexing improvement is claimed, because no post-change Search Console data exists.

| Category | Initial | Final | Evidence |
|---|---|---|---|
| Content quality and accuracy | 8.5 | 9.0 | 2016 EY statistic removed. Four platform corrections, all on official sources. All 17 external sources return 200 |
| On-page SEO | 9.5 | 9.5 | Score script 97/100 before and after. Title 50 characters, description 158. Only the slug check fails |
| Search intent | 8.5 | 9.0 | Each use case now states its intended result. The free-audit FAQ says what a buyer gets and does not get. The process table already separates what we do, what you provide and approve, and what you receive |
| Keyword coverage | 8.5 | 9.0 | "RPA service provider", "legacy system automation" and "desktop automation" added once each in natural sentences. Secondary terms 26/28. Primary density 0.30% (no stuffing) |
| Originality | 8.5 | 8.5 | Overlap: BPA 3.5%, AWA 2.3%, solutions BPA 1.2%, guides 0.1% and 0.0%. Competitors publish no licence costs and no "when not to use RPA" advice; this page has both |
| Trust and expertise | 6.0 | 6.5 | Outdated statistic gone; licence wording precise; examples labelled as designs, not results. Still capped by the lack of client evidence and a named reviewer (owner) |
| Internal linking | 8.5 | 8.5 | 36 internal links, 0 broken; 22 anchors, 0 missing. Contact-center links kept after the merge |
| Conversion | 7.0 | 8.0 | One offer name (free automation audit) in every CTA, matching its destination. New FAQ on what the audit covers. Phone field accepts international numbers (form test 14/14) |
| Technical SEO | 9.0 | 9.0 | Metadata, canonical, indexability and schema verified in the built HTML (section 2) |
| Mobile experience | 8.0 | 8.0 | 390, 820, 1440 px: 0 console errors; no overflow except the intended marquee. Lighthouse mobile accessibility 97, CLS 0 |
| **Overall (editorial)** | **8.2** (82.0 / 10) | **8.5** (85.0 / 10) | Mean of the ten categories |

## 2. Technical SEO (built HTML)

| Check | Result |
|---|---|
| Title | "Robotic Process Automation Services \| ClickMasters" (50). Already the brief's suggestion; unchanged |
| Description | 158 characters: legacy systems, ERPs and portals; built, integrated and managed after an API check. Inspected and kept, because it carries the API-first point the brief's suggestion lacks |
| Uniqueness | Title, description and H1 unique across 375 built pages |
| Canonical | https://clickmastersaiautomation.com/services/robotic-process-automation |
| Robots | No robots meta, so indexable; listed in `sitemap_services.xml` |
| OG / Twitter | og.jpg, 1200 wide, with alt. `og:site_name` reads "Clickmasters AI Automation" (global setting; see section 5) |
| JSON-LD | BreadcrumbList (3); Service (`@id` #service, serviceType, areaServed US/UK/PK); WebPage (`dateModified` 2026-12-17); FAQPage 19, all visible on the page. No duplicate ids; no ratings, reviews or prices |
| Headings | 1 H1, 24 H2s (was 25), 0 duplicates, 0 raw markdown |
| Brand spelling in `<main>` | 0 instances of "Clickmasters" |
| Links | 36 internal OK; 17 external all 200 |

## 3. Build and tests (all run in this session)

| Test | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npx eslint` on the changed file | Pass |
| `next build` (final, after the last edit) | Exit 0, 0 warnings |
| Score script (27 checks) | 97/100 |
| Form test (390 and 1440 px, CRM intercepted, no lead sent) | 14/14 |
| Screenshots, live vs final, 390 / 820 / 1440 px | Use cases, attended vs unattended, platforms, comparison and at-a-glance sections. Licence wording and use-case results fit their tables; 0 console errors on either |

**Lighthouse 12** (local production server, lab data)

| Run | Perf | Lab LCP | Observed LCP | TBT | CLS | A11y | BP | SEO |
|---|---|---|---|---|---|---|---|---|
| Morning baseline, mobile | 59–63 | 4.6–4.9 s | 0.78–0.91 s | 800–1,200 ms | 0 | 97 | 79 | 100 |
| Final, mobile ×2 | 66 / 58 | 4.5 / 5.0 s | 0.86 / 0.91 s | 740 / 1,110 ms | 0 | 97 | 79 | 100 |
| Morning baseline, desktop | 79–86 | 0.9–1.2 s | 0.71–0.84 s | 310–400 ms | 0 | 93–94 | 78 | 100 |
| Final, desktop | 83 | 0.9 s | 0.83 s | 370 ms | 0 | 94 | 78 | 100 |

**Performance is unchanged within run-to-run variation.**
- The simulated mobile LCP is a throttling artifact: observed LCP equals FCP, under 1 s.
- TBT comes from GTM, Clarity and framework JavaScript, none of which this pass touched.
- PageSpeed Insights (field data) was not available because the API quota is exhausted.

## 4. Brief findings: status

| Finding | Status |
|---|---|
| 1. Repeated content | Done: contact-center section merged into the use cases. No other duplication found; this morning's pass had already merged the detailed use-case entries and the phases |
| 2. Too many navigation sections | Done: 25 → 24 H2s. The rest each answer a distinct buyer question |
| 3. Platform pricing | Verified and corrected (platform-verification.md) |
| 4. EY 2016 statistic | Removed |
| 5. Customer evidence | **Blocked (owner).** Nothing invented. Worked example kept, labelled as an illustration; use-case results labelled as designs |
| 6. General competitor comparison | Freelancer wording made specific. No competitor named or quoted |
| 7. Consultation messaging | Done: one name everywhere, plus a scope FAQ |
| 8. International phone | Done (shared form, BPA pass); tested here 14/14 |
| 9. Overlap with BPA and AWA | Measured: 3.5% and 2.3%. Intent split documented. **Ranking-level cannibalization unverified (no Search Console)** |
| 10. Technical SEO | Verified (sections 2 and 3) |

## 5. Remaining problems (not fixed)

**Owner decisions or facts needed:**
1. RPA client evidence: a case study, testimonial or anonymised result the client has approved.
2. A named, credentialed reviewer for the page.
3. Which RPA platforms the team actually works on, and any individual certifications.
4. Managed RPA terms: monitoring hours, response times, how screen changes are handled, exit and handover.
5. Any price range for the audit follow-up, a pilot or managed RPA.

**Global or shared items** (outside this page's scope):

6. "Book" buttons lead to a form, not a scheduler.
7. No spam protection on the lead form; the phone field is required.
8. Nav "Get an Automation Consultation" and "Clickmasters" spelling in nav, footer and `og:site_name`.
9. Mobile CTA bar says "audit of one workflow" while pages say "one process".
10. Site-wide colour-contrast failures (brand red, contents-bar numbers): Lighthouse flags 21 mobile and 43 desktop elements.

**Not possible this session:**

11. Search Console page-level and position data.
12. Keyword volumes (Ubersuggest connector needs re-authorising).
13. PageSpeed Insights field data (quota exhausted).

## 6. Recommendations for the next SEO phase

1. **Deploy, then request indexing** for the URL. After 4–6 weeks, export query × page data with positions for RPA terms.
2. **Collect one approved RPA client result.** It is the largest remaining gap: competitors with named, linked cases (Roboyo) look most credible.
3. **Publish the managed RPA service terms** once set. No competitor does, so specifics would stand out.
4. **Fix the global brand spelling and the "consultation" nav label** in one site-wide change.
5. **Build authority:** directory profiles (Clutch, G2) and vendor marketplace listings appear in RPA results; the head terms are held by large integrators.
