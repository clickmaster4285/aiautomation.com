# 10 — Quality review

Verified on the local dev server, 5 Dec 2026.

## Verification

| Check | Result |
|---|---|
| HTTP | 200 at `/services/data-and-integration` |
| Title / meta / H1 | As in file 09. One H1 |
| Schema | BreadcrumbList, Service, FAQPage (12 questions), plus site Organization and WebSite. No duplicates |
| Links | 77 internal hrefs, all 200 |
| Images | 5 diagrams plus OG, all 200; text checked at 1920px for clipping |
| TypeScript | `tsc --noEmit` clean |
| Screenshots | 1440×900 and 390×844 reviewed. Contents bar visible from 1024px and dark over black sections |
| Size | About 4,100 body words including table cells (slightly over the 4,000 guide because of six tables); 12 FAQs, 838 words |

## SEO score (/100, same rubric for all)

| Criterion | Max | This page | Saigon Tech | ScalaCode | ScienceSoft |
|---|---|---|---|---|---|
| Intent match and direct answer | 15 | 14 | 12 | 11 | 11 |
| Depth and buyer questions | 15 | 14 | 13 | 12 | 12 |
| Accuracy and dated evidence | 15 | 14 | 9 | 8 | 9 |
| Original value | 10 | 9 | 8 | 8 | 7 |
| On-page SEO | 10 | 9 | 8 | 9 | 8 |
| Internal linking and ownership | 10 | 9 | 9 | 8 | 9 |
| Trust and E-E-A-T | 10 | 7 | 7 | 6 | 7 |
| Conversion path | 10 | 8 | 9 | 10 | 9 |
| Readability and structure | 5 | 5 | 4 | 4 | 3 |
| **Total** | 100 | **89** | 79 | 76 | 75 |

Before: 0 (no page). Self-assessed; competitor scores from file 02.

Where we lose points:
- **Trust (7):** no named author or reviewer, no case studies. Both need approved company facts.
- **Conversion (8):** no prices or durations, by design, because the site publishes none.

## Remaining issues

1. Inbound links from the two child pages are not added yet (file 09).
2. The document automation page shows a four-step process; this pillar uses the site's six phases (file 05).
3. Two orphaned service files duplicate the child topics (file 05). Not deleted.
4. Keyword volumes not available until a keyword tool is connected.

## [CONFIRM] items

See file 08.

## Suggested company claims (not on the page)

These would strengthen trust if true and approved:
- A named reviewer for the page (for example the person who leads integration work), with role.
- Systems the team has integrated in production (specific ERPs or accounting tools).
- An anonymised example with a real before/after, dated.
- Whether a self-hosted n8n option is offered as standard.

## Re-verification dates

See file 06: January, August and September 2027.
