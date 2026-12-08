# 10 · Quality review

Verified on 8 December 2026 on a local production build (`next build`, then `next start -p 3100`).

| Check | Result |
|---|---|
| Type check (`tsc --noEmit`) | Passes |
| Build | Passes (only the known local ERP fetch warnings) |
| Status | 200 |
| Title, meta and H1 | As in file 08 |
| Schema | Organization, WebSite, BreadcrumbList, Service, FAQPage. 12 FAQ items |
| Internal links | 71 unique hrefs, all 200 |
| Images | 4 diagrams and the OG image return 200. og:image is set |
| Layout | No horizontal overflow at 1440 or 390 px. Screenshots reviewed |
| Line endings | LF (unchanged) |
| Other platform pages | /platforms/make-automation-services still returns 200 |
| Words | About 4,265 in the body (including alt text and captions) and 712 in the FAQs. 24 in-copy links |

## Diagram heights (synced with `fig()`)

| Diagram | Height (px) |
|---|---|
| base-anatomy | 1269 |
| audit-checks | 1269 |
| process-phases | 1127 |
| failure-modes | 910 |

The process title was shortened to avoid a one-word second line.

## Rules check

- No prices, durations, Clickmasters statistics, client names, testimonials or partner claims.
- No links in FAQ answers.
- Only allowed icons.
- Every grid's columns include the title column.
- Every Airtable limit is attributed to Airtable and dated in file 06.

## Known follow-ups

- **H1 length:** six lines at 390 px. It could be shortened if the user prefers.
- **Re-check in January 2027:** plans, run allowances, AI credits, the script timeout and EU data residency availability.

## SEO score

33 → 92 (see file 02).
