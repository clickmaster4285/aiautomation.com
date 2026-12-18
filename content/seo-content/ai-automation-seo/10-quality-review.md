# 10 — Quality review

## Verification summary (local dev server, 5 Dec 2026)

- `/services/ai-automation` returns 200. Title, meta, canonical and OG image are correct. There is one H1 and no `noindex`.
- JSON-LD: Organization, WebSite, BreadcrumbList, Service, FAQPage. All parse and none are duplicated.
- All 70 internal hrefs on the rendered page return 200. All 5 diagrams are served.
- The page is in `sitemap_services.xml`. The nav heading link renders.
- `tsc --noEmit` passes.
- Desktop screenshot checked at 1440 px.
- The 390 px mobile capture is clipped on the right. The same clipping appears on the existing RPA page, so it comes from the headless browser's minimum window width. Check on a real phone before launch.

## SEO score (rubric /100)

The rubric weights are: intent 15, depth 15, accuracy 15, original 10, on-page 10, links 10, trust 10, conversion 10, readability 5.

| Page | Intent | Depth | Accuracy | Original | On-page | Links | Trust | Conversion | Read | **Total** |
|---|---|---|---|---|---|---|---|---|---|---|
| **Before** (no page) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | **0** |
| **After** (self-assessed) | 14 | 14 | 13 | 10 | 9 | 9 | 7 | 8 | 4 | **88** |
| Deviniti | 10 | 11 | 8 | 6 | 7 | 8 | 9 | 8 | 4 | 71 |
| Appinventiv | 9 | 12 | 6 | 6 | 8 | 7 | 9 | 9 | 3 | 69 |
| Toptal | 9 | 10 | 6 | 3 | 8 | 8 | 8 | 9 | 4 | 65 |
| Innowise | 9 | 12 | 5 | 3 | 8 | 9 | 8 | 8 | 3 | 65 |

**Why it lost points:**
- **Accuracy:** one fact depends on a page we could not fetch (the Omnibus OJ text). There are no third-party statistics, by rule.
- **Trust:** no named author, no case study, no reviews.
- **Conversion:** no prices, unlike two competitors.
- **Readability:** the existing TextSec centres long paragraphs, which is harder to read than left-aligned text.
- **On-page:** the primary keyword has no volume data.

## Remaining issues

1. **FAQ answers are only in the DOM when expanded.** `components/services/FAQSec.tsx` uses AnimatePresence, and this affects every service page. The FAQPage JSON-LD carries the answers, but making the answers render collapsed rather than unmounted would be better.
2. **Centred long-form text** in `components/services/TextSec.tsx` is a site-wide design choice and was left unchanged.
3. **Keyword volumes** are not verified.

## [CONFIRM] items for the company

See file 08. In short: the primary keyword, the engagement-option names, and the "vendor-neutral" wording.

## Re-verify by

| Fact | Re-check |
|---|---|
| EU AI Act dates (Omnibus Reg. 2026/1744) | Against the OJ text now. Then before 2 Dec 2027. |
| OWASP LLM Top 10 ranking | On the next edition (expected 2027) |
| NIST AI RMF (revision under way) | Quarterly |

## Suggested company claims (NOT on the page; would strengthen it if approved)

- A named author or reviewer with their role, for E-E-A-T.
- One anonymised, approved case example with a measured before/after.
- Typical timeline bands per engagement type, if the team is willing to publish them.
- A published starting price or price band. Two of nine competitors publish one.
- The number of processes or automations maintained, if verified.
