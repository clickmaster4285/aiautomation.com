# 10 · Quality review

Production build of 9 December 2026, branch `seo/internal-external-link-optimization`.

## SEO score: 71 → 97/100 (strict product scorer)

| Check | Before | After |
|---|---|---|
| Title 30–60 (5) | pass (58) | pass (58) |
| Keyword in title (5), brand (2) | pass | pass |
| Meta 120–160 (5), keyword in meta (3) | pass (144) | pass (150) |
| One H1 (3), keyword in H1 (4), keyword early (4) | pass | pass |
| 10+ H2s (3), keyword in 2+ H2s (3) | pass (23, 3) | pass (29, 4) |
| Visible words 3,500+ (5) | **fail (2,663)** | pass (5,163) |
| FAQPage with 8+ questions (4) | **fail (7)** | pass (12) |
| BreadcrumbList (3), page-type schema (2), canonical (3) | pass | pass |
| Open Graph with 1200px image (4) | **fail (stock image)** | pass (og.webp 1200x630) |
| Image alt text (3) | pass | pass |
| 15+ unique in-text links (4) | **fail (8, 4 dead)** | pass (22) |
| All link targets live (4) | **fail (4 noindex targets)** | pass |
| No raw markdown links (2) | pass | pass |
| Readability Flesch 45+ (4) | pass (49.4) | pass (53.9) |
| Keyword density 0.2–2.5% (3) | pass (0.90%) | pass (0.85%) |
| Unique title, meta, H1 (5), indexable (3) | pass | pass |
| Overlap with sibling parents under 25% (6) | pass (2.8%) | pass (1.5%) |
| Keyword words in URL slug (3) | fail | fail (slug lacks "software"; URL change is the user's decision) |
| 70%+ secondary keywords covered (5) | **fail (7/16)** | pass (14/14) |

General site-wide checker (`scripts/seo/score-all-pages.mjs`): **100/100**. The closest page on the site shares under 20% of its text.

## Other checks

- `tsc` clean; production build passes.
- Every in-page link points to a 200, indexable sitemap URL.
- Sources list renders (19 primary sources, opened 9 December 2026).
- Line endings LF (unchanged).

## What the score doesn't measure

Ranking potential (backlinks, search demand), how well the copy persuades, and whether the [CONFIRM] statements in 08 are true of Clickmasters.
