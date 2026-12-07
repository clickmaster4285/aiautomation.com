# 10 — Quality review

## Verification (7 Dec 2026, local dev server)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Clean |
| GET /services/custom-ai-development | 200 |
| Title, meta, H1 | Match file 09 |
| Schema | Service, FAQPage (12 Q/A), BreadcrumbList |
| Diagrams | 4 inline figures; heights match (1117, 1321, 1127, 910) |
| Internal hrefs | 74 unique, all 200 |
| Screenshots | 1440: route table (link in cell renders), ownership and running-cost cards, security section; 390: route table stacks correctly |
| Size | 3,585 body words + 664 FAQ words (was 961 + 201); 25 in-copy links to 17 destinations |
| Line endings | LF kept (original was LF) |

## SEO score (/100)

| Criterion (max) | Old | New | ScienceSoft (best competitor) |
|---|---|---|---|
| Intent and direct answer (15) | 9 | 14 | 12 |
| Topical depth (15) | 7 | 14 | 13 |
| Accuracy, sourcing, dates (15) | 3 | 14 | 11 |
| Original value (10) | 5 | 9 | 7 |
| On-page SEO (10) | 6 | 9 | 8 |
| Internal links and ownership (10) | 2 | 9 | 9 |
| Trust / E-E-A-T (10) | 2 | 7 | 10 |
| Conversion and pricing (10) | 4 | 6 | 9 |
| Readability (5) | 4 | 5 | 3 |
| **Total** | **42** | **87** | **82** |

Others: RaftLabs 78, INSIDEA 75, Infinum 68. Self-assessed. (The competitor agent scored the live old page 53 on content as rendered; 42 here reflects the unapproved stats and keyword overlap.)

**Still losing points on:** pricing (RaftLabs, INSIDEA and ScienceSoft publish figures) and trust (no certifications, named engineers or dated results).

## Remaining issues

1. OWASP reference updated to the 2026 edition (published 3 Aug 2026) on 7 Dec 2026.
2. Token prices are dated 7 Dec 2026; re-check quarterly.
3. GDPR and EU AI Act wording rests on secondary copies this time (EUR-Lex blocked); the Reg. 2026/1744 dates were confirmed on EUR-Lex in the AI strategy page check.

## [CONFIRM] items

See file 08: removed stats, page scope vs product page, models, four engagements, scope statements, target size, illustrative example, price, unused hero image.

## Suggested company claims (NOT on the page)

- Number of custom AI applications built and in use.
- A dated, consented example with the measure before and after.
- Named engineers or reviewer; security certifications if any.
- A starting price and a post-launch support period.
