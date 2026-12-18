# 10 — Quality review

Verified on the local dev server, 5 Dec 2026.

## Verification

| Check | Result |
|---|---|
| HTTP | 200 |
| Title / meta / H1 | As in file 09; one H1 |
| Schema | BreadcrumbList, Service, FAQPage (12), plus site Organization and WebSite; no duplicates |
| Links | 77 internal hrefs, all 200 |
| Images | 4 diagrams plus OG, all 200; heights synced to the generated files (1117, 1321, 1127, 1011) |
| TypeScript | `tsc --noEmit` clean |
| Line endings | LF and no BOM, as in the original file |
| Screenshots | 1440×900 (full page) and 390×844 reviewed |
| Size | 3,493 body words (was about 1,100); 12 FAQs (792 words) |

## SEO score (/100, same rubric for all)

| Criterion | Max | Before | After | RaftLabs | Whatagraph | LowCode |
|---|---|---|---|---|---|---|
| Intent match and direct answer | 15 | 10 | 14 | 13 | 12 | 10 |
| Depth and buyer questions | 15 | 6 | 14 | 14 | 12 | 13 |
| Accuracy and dated evidence | 15 | 4 | 14 | 12 | 10 | 10 |
| Original value | 10 | 4 | 9 | 9 | 7 | 8 |
| On-page SEO | 10 | 6 | 9 | 8 | 9 | 8 |
| Internal linking and ownership | 10 | 2 | 9 | 8 | 7 | 8 |
| Trust and E-E-A-T | 10 | 2 | 7 | 9 | 7 | 7 |
| Conversion path | 10 | 6 | 8 | 9 | 6 | 5 |
| Readability and structure | 5 | 3 | 5 | 3 | 4 | 4 |
| **Total** | 100 | **43** | **89** | 85 | 74 | 73 |

These scores are self-assessed. "Before" is the old page on the same rubric. Unsourced stats ("2,500+ hours", "99%") and "running forever" claims cost it accuracy and trust.

Where we still lose points:
- **Trust (7):** no named author or reviewer, no real case study, no "last reviewed" date on the page. RaftLabs wins here with a warranty and an honest "adjacent proof" case.
- **Conversion (8):** no published price or timeline. RaftLabs publishes "from $15K, six to ten weeks".

## Remaining issues

1. Head-term overlap with `/solutions/reporting-automation` (file 05).
2. Inbound links not yet added (file 09).
3. `/images/ai-reporting.webp` is no longer used by this page. Check whether anything else uses it before any clean-up.
4. Two in-copy links point to a noindexed solution child page (file 09). This is acceptable, but noted.

## Suggested company claims (not on the page)

These would close the gap with RaftLabs, if they are true and approved:
- **A published starting price and first-report timeline.** This is the biggest single improvement available.
- A named reviewer (for example a reporting or finance automation lead) and a visible "last reviewed" date.
- One real, permissioned case study, for example an agency's client reporting, with a dated before/after.
- A post-launch support period, if one is offered as standard.
