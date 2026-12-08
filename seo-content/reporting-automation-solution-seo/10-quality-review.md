# 10 · Quality review

Verified 8 December 2026 on a local production build (`next build`, `next start -p 3100`).

| Check | Result |
|---|---|
| `tsc --noEmit` | Pass |
| `next build` | Pass (only the known local ERP fetch warnings) |
| HTTP status | 200 |
| Title / meta / H1 | As in file 08 |
| JSON-LD | Organization, WebSite, Service, FAQPage (12), BreadcrumbList |
| Internal hrefs on the rendered page | 72 checked, all 200 |
| Diagrams | 4 rendered + OG; all 1920 variants and OG return 200 |
| Screenshots | 1440 and 390 px; no horizontal overflow |
| Line endings | LF (unchanged) |

## Content

~4,395 body words (incl. alt text and captions) + 12 FAQs (~737). 30 in-copy links to 18 destinations. No prices, durations, Clickmasters statistics, client names, testimonials or guarantees.

## Score (rubric in file 02)

| Criterion | Before | After |
|---|---|---|
| Intent /20 | 10 | 19 |
| Depth /20 | 6 | 19 |
| Specificity and evidence /20 | 3 | 18 |
| Trust /15 | 5 | 14 |
| UX /15 | 6 | 13 |
| Next step /10 | 4 | 9 |
| **Total** | **34** | **92** |

Best competitors (estimated, see file 02): Supermetrics ~65, Coupler.io ~64.

## Re-check dates

March 2027: Data Studio naming and Pro billing · Power BI licensing and Fabric capacity · Meta Ads Insights API changes · Google Ads API sunset schedule · GA4 thresholds and consent modelling eligibility · BigQuery export limits · Fivetran and Supermetrics billing.
