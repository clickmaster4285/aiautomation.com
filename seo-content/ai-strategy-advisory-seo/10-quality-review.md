# 10 — Quality review

## Verification (7 Dec 2026, local dev server)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Clean |
| GET /services/ai-strategy-advisory | 200 |
| Title, meta, H1 | Match file 09 |
| Schema | Service, FAQPage (12 Q/A), BreadcrumbList |
| Diagrams | 4 inline figures; heights match (1153, 1321, 1163, 944) |
| Internal hrefs | 73 unique, all 200 |
| Screenshots | 1440 and 390: evidence cards and governance cards render; inline link in a card renders |
| Size | 3,156 body words + 732 FAQ words (was 828 + 151); 29 in-copy links to 17 destinations |
| Line endings | CRLF kept |

## SEO score (/100)

| Criterion (max) | Old | New | Go Fractional (best competitor) |
|---|---|---|---|
| Intent and direct answer (15) | 9 | 14 | 14 |
| Topical depth (15) | 5 | 14 | 13 |
| Accuracy, sourcing, dates (15) | 3 | 14 | 11 |
| Original value (10) | 4 | 9 | 9 |
| On-page SEO (10) | 5 | 9 | 8 |
| Internal links and ownership (10) | 1 | 9 | 8 |
| Trust / E-E-A-T (10) | 2 | 7 | 7 |
| Conversion and pricing (10) | 5 | 6 | 8 |
| Readability (5) | 4 | 5 | 4 |
| **Total** | **38** | **87** | **82** |

Others: Lilach Bullock 80, McKelvey 78, HatchWorks 76, Beezwax 70. Self-assessed.

**Still losing points on:** pricing (three SMB competitors publish a fixed price) and trust (no named author or dated client results).

## Remaining issues

1. Eurostat may publish 2026 figures soon; replace the 2025 bullet when it does.
2. Colorado's effective date depends on a pending court challenge; the page says so.
3. ISO/IEC 42001 is described generically because iso.org blocked the fetch.

## [CONFIRM] items

See file 08: removed 500+/120+ stats, vendor neutrality, five engagements, no retainers, target size, policy and training, illustrative example, price, naming hiring laws.

## Suggested company claims (NOT on the page)

- Number of strategy engagements and the share that led to a build.
- A dated, consented example with a baseline and a measured result.
- A named author or reviewer.
- A starting price, and whether the fee is credited against a build.
