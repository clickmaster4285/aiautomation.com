# 10 — Quality review

Verified on the local dev server, 5 Dec 2026.

## Verification

| Check | Result |
|---|---|
| HTTP | 200 |
| Title / meta / H1 | As in file 09; one H1 |
| Schema | BreadcrumbList, Service, FAQPage (12), plus site Organization and WebSite; no duplicates |
| Links | 81 internal hrefs, all 200 |
| Images | 4 diagrams plus OG, all 200; heights synced (1117, 1321, 1127, 977) |
| TypeScript | `tsc --noEmit` clean |
| Line endings | CRLF and UTF-8 BOM preserved, as in the original file |
| Screenshots | 1440×900 (full page) and 390×844 reviewed |
| Size | 3,504 body words (was about 2,000); 12 FAQs (786 words) |

## SEO score (/100, same rubric for all)

| Criterion | Max | Before | After | Innowise | N-iX | Hackceleration |
|---|---|---|---|---|---|---|
| Intent match and direct answer | 15 | 10 | 14 | 13 | 12 | 12 |
| Depth and buyer questions | 15 | 7 | 14 | 13 | 11 | 12 |
| Accuracy and dated evidence | 15 | 3 | 14 | 9 | 10 | 9 |
| Original value | 10 | 4 | 9 | 7 | 6 | 9 |
| On-page SEO | 10 | 7 | 9 | 9 | 9 | 7 |
| Internal linking and ownership | 10 | 3 | 9 | 9 | 9 | 8 |
| Trust and E-E-A-T | 10 | 2 | 7 | 9 | 9 | 6 |
| Conversion path | 10 | 6 | 8 | 8 | 8 | 9 |
| Readability and structure | 5 | 2 | 5 | 3 | 3 | 4 |
| **Total** | 100 | **44** | **89** | 80 | 77 | 76 |

Self-assessed. "Before" is the old page on the same rubric. Three unsourced case studies, five testimonials, unpriced packages and two duplicate process sections cost it most points.

Where we still lose points:
- **Trust (7):** no named author or reviewer, no real case study, no "last reviewed" date. Innowise and N-iX show bylines, logos and ISO certificates.
- **Conversion (8):** no published price or timeline. Hackceleration publishes "from $2,000".

## Remaining issues

1. Inbound links from the invoice automation and HR automation pages (file 09).
2. `/images/business.png` is no longer used by this page. Check other uses before any clean-up.
3. The template's automatic "Related solutions" block lists noindexed `/solutions/business-process-automation/for-*` pages. This is site-wide behaviour, not specific to this page.
4. `components/pillar/PillarCards.tsx` gained three icons (ShoppingCart, UserCheck, Users).

## Suggested company claims (not on the page)

These would close the gap with Innowise, if true and approved:
- **A published starting price and first-process timeline.** This is the biggest single improvement.
- A named reviewer and a visible "last reviewed" date.
- One real, permissioned case study, for example purchase approvals or onboarding, with a dated before/after.
- Whether the team builds on Microsoft Power Automate. The page mentions its prices but does not claim we build on it.
