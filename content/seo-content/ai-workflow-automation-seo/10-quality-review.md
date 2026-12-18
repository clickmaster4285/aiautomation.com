# 10 — Quality review

Verified on the local dev server, 5 Dec 2026.

## Verification

| Check | Result |
|---|---|
| HTTP | 200 |
| Title / meta / H1 | As in file 09; one H1 |
| Schema | BreadcrumbList, Service, FAQPage (12), plus site Organization and WebSite; no duplicates |
| Links | 78 internal hrefs, all 200 |
| Images | 4 diagrams plus OG, all 200; text checked at 1920px |
| TypeScript | `tsc --noEmit` clean |
| Line endings | CRLF and UTF-8 BOM preserved, as in the original file |
| Screenshots | 1440×900 and 390×844 reviewed |
| Size | 3,547 body words; 12 FAQs (850 words) |

## SEO score (/100, same rubric for all)

| Criterion | Max | Before | After | PixelCrayons | AY Automate | Hackceleration |
|---|---|---|---|---|---|---|
| Intent match and direct answer | 15 | 10 | 14 | 13 | 14 | 13 |
| Depth and buyer questions | 15 | 7 | 14 | 14 | 14 | 13 |
| Accuracy and dated evidence | 15 | 3 | 14 | 12 | 7 | 8 |
| Original value | 10 | 4 | 9 | 9 | 8 | 8 |
| On-page SEO | 10 | 7 | 9 | 8 | 9 | 8 |
| Internal linking and ownership | 10 | 3 | 9 | 9 | 9 | 9 |
| Trust and E-E-A-T | 10 | 2 | 7 | 8 | 6 | 7 |
| Conversion path | 10 | 6 | 8 | 10 | 9 | 8 |
| Readability and structure | 5 | 3 | 5 | 3 | 4 | 4 |
| **Total** | 100 | **45** | **89** | 86 | 80 | 78 |

Self-assessed. "Before" is the old page on the same rubric: unsourced stats, case results and testimonials cost it most of the accuracy and trust points.

Where we still lose points:
- **Trust (7):** no named author or reviewer, no real case study, no "last reviewed" date shown on the page.
- **Conversion (8):** no published price ranges. PixelCrayons and AY Automate publish them, and that is their main advantage.

## Remaining issues

1. Head-term overlap with `/solutions/ai-workflow-automation` (file 05).
2. Inbound links not yet added (file 09).
3. `/images/aiworkflow.webp` is no longer used by this page; check whether anything else uses it before any clean-up.

## Suggested company claims (not on the page)

These would close the gap with the top competitor, if true and approved:
- **Published price ranges** for a single workflow build and for monitoring. This is the biggest single improvement available.
- A named reviewer (for example the automation lead) and a visible "last reviewed" date.
- One real, permissioned case study with a dated before/after.
- Platform partner status (for example Zapier or Make partner), if held.
- Whether Power Automate is a platform the team builds on.
