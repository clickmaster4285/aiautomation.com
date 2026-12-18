# 10 · Quality review

Verified on 8 December 2026 on a local production build: `next build`, then `next start -p 3100`.

| Check | Result |
|---|---|
| Type check (`tsc --noEmit`) | Passes |
| Build | Passes; the only warnings are the known local ERP fetch warnings |
| HTTP status | 200 |
| Title, meta and H1 | As in file 08 |
| JSON-LD | Organization, WebSite, BreadcrumbList, Service and FAQPage (12) |
| OG image | og:image points to /images/platforms/make-automation-services/og.webp, which returns 200 |
| Internal hrefs on the rendered page | 69 checked, all return 200 |
| Diagrams | 4 diagrams plus the OG image; every 1920 variant returns 200 |
| Screenshots | At 1440 and 390 px: no horizontal overflow, and tables, cards and the FAQ render correctly |
| Other platform pages | /platforms/n8n-automation-services still renders the legacy template (200) |
| Line endings | LF (unchanged); the file's leading blank line was dropped |

## Content

- **Length:** about 4,409 body words, counting alt text and captions, plus 12 FAQs of about 789 words. That is above the 4,200 target, in line with the recent hubs.
- **Links:** 31 in-copy links, to 20 destinations.
- **Rules followed:**
  - no links in FAQ answers
  - no prices, testimonials, client names or partner claims
  - allowed icons only

## Score (rubric in file 02)

| Criterion | Before | After |
|---|---|---|
| Intent /20 | 12 | 19 |
| Depth /20 | 5 | 19 |
| Specificity and evidence /20 | 3 | 18 |
| Trust /15 | 3 | 14 |
| UX /15 | 7 | 13 |
| Next step /10 | 4 | 9 |
| **Total** | **34** | **92** |

The best competitors are estimated in file 02: Make's partner directory scores about 64, and a typical partner agency page scores about 58.

## Re-check dates

| When | What |
|---|---|
| After 10 Dec 2026 | Make's AI credit usage change: the credits section still describes the basis only |
| Every quarter | Plan limits: schedule interval, log retention, run limits |
| Every quarter | The error-handler names and the list of AI features processed in the US |
| Yearly | The SOC 2 and ISO 27001 statements on make.com/security |
