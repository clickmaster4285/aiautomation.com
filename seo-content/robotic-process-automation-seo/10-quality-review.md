# 10 — Quality review

Verified on the local dev server, 5 Dec 2026.

## Verification

| Check | Result |
|---|---|
| HTTP | 200 |
| Title / meta / H1 | As in file 09; one H1 |
| Schema | BreadcrumbList, Service, FAQPage (13), plus site Organization and WebSite; no duplicates |
| Links | 74 internal hrefs, all 200 |
| Images | 4 diagrams plus OG, all 200; heights synced (1117, 1321, 1127, 1011) |
| TypeScript | `tsc --noEmit` clean |
| Line endings | CRLF and UTF-8 BOM preserved |
| Screenshots | 1440×900 (full page) and 390×844 reviewed |
| Size | 3,803 body words (was about 3,700, much of it repeated keywords); 13 FAQs (815 words) |

## SEO score (/100, same rubric for all)

| Criterion | Max | Before | After | Purrweb | Velvetech | Centric |
|---|---|---|---|---|---|---|
| Intent match and direct answer | 15 | 11 | 14 | 13 | 13 | 12 |
| Depth and buyer questions | 15 | 11 | 14 | 14 | 13 | 12 |
| Accuracy and dated evidence | 15 | 4 | 14 | 10 | 9 | 8 |
| Original value | 10 | 6 | 9 | 8 | 6 | 5 |
| On-page SEO | 10 | 4 | 9 | 8 | 8 | 8 |
| Internal linking and ownership | 10 | 2 | 9 | 5 | 6 | 6 |
| Trust and E-E-A-T | 10 | 2 | 7 | 7 | 8 | 8 |
| Conversion path | 10 | 6 | 8 | 9 | 8 | 7 |
| Readability and structure | 5 | 2 | 5 | 4 | 4 | 4 |
| **Total** | 100 | **48** | **89** | 78 | 75 | 70 |

These scores are self-assessed. The old page had real depth (RPA as a service, implementation, contact centre). It lost points on:
- five testimonials attributed to named people, with no source;
- three unsourced case studies;
- "USA-based support";
- heavy keyword stuffing;
- an over-long title and meta.

Where we still lose points:
- **Trust (7):** there is no named author or reviewer and no real case study.
- **Conversion (8):** no price is published. Purrweb publishes "$25,000–$80,000", and Velvetech publishes "$5,000 and $15,000" for small-scale work.

## Remaining issues

1. **[CONFIRM] RPA as a service:** confirm the offer still stands, including the monthly plan, agreed service level, and hosting or managing machines (file 08).
2. **Image no longer used:** `/images/robotic.png` is no longer used by this page.
3. **Inbound link:** the inbound link from the AI customer support product page has not been added yet (file 09).

## Suggested company claims (not on the page)

- A published starting price for a single-bot pilot, and a monthly range for RPA as a service.
- A named reviewer and a "last reviewed" date.
- One real, permissioned RPA case study.
- Which RPA platforms the team has built on in production (Power Automate, UiPath).
