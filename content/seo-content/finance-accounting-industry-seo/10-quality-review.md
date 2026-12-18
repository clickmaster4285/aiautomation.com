# 10 · Quality review

Verified 11 December 2026 on a local production build (`next build` into `.next/score`, then `next start -p 3107`).

## Build and checks

- Type check and production build pass. The only errors in the log are the known local IPv6 "fetch failed" lines from the ERP fetch.
- ESLint on the content file: clean. On the image script: one existing warning (anonymous default export, the same pattern as every image script).
- Page returns 200. Title, meta description and H1 as in file 08. Canonical is /industries/ai-automation-for-finance-accounting; no robots noindex.
- JSON-LD: Organization, WebSite, BreadcrumbList, Service, FAQPage (16 questions). No Product schema.
- 93 unique hrefs and image URLs on the rendered page requested: 0 non-200.
- Five diagrams and the Open Graph image regenerated; fig heights synced (1269, 1269, 1167, 1127, 910).
- The hero audit form renders (1 form, privacy policy link present). Not submitted, so no test enquiry was sent.
- Content file keeps CRLF line endings (668 lines).
- Copy overlap (8-word shingles): 8.6–13.6% against the finance product pages, invoice automation, law firms and professional services (file 05).

## Scripted SEO score (`seo-score-ind.mjs`, strict)

| Check | Before (8 Dec) | After (11 Dec) |
|---|---|---|
| Total | 93/100 | **100/100** |
| Readability (Flesch ≥ 45) | 44.6 (fail) | 47.6 |
| Primary keyword words in URL slug | fail ("accounting firms") | pass ("finance and accounting") |
| Secondary keywords covered | pass | 12/12 |
| Visible words | 5,747 | 8,926 |
| Unique internal links in copy | 23 | 24 |
| FAQs in schema | 12 | 16 |

Readability fix: table cells now end with full stops, so each cell is read as its own sentence, and the longest close-and-reporting sentences were split.

## Not done

- No visual check in a browser at desktop or mobile widths (no browser tool used this session). The two tables are wide (five and four columns) and rely on the existing horizontal scroll wrapper; check them at 390 px.
- No change in Search Console is claimed. Impressions and clicks can only be judged after Google recrawls the page; request indexing in Search Console after deploy.
