# 10 · Quality review

Verified on 8 December 2026 on a local production build: `next build`, then `next start -p 3100`.

| Check | Result |
|---|---|
| Type check (`tsc --noEmit`) | Passes |
| Build | Passes; the only warnings are the known local ERP fetch warnings |
| HTTP status | 200 |
| Title, meta and H1 | As in file 08 |
| JSON-LD | Organization, WebSite, BreadcrumbList, Service and FAQPage (12) |
| OG image | /images/platforms/hubspot-automation-services/og.webp returns 200 |
| Internal hrefs on the rendered page | 74 checked, all return 200 |
| Diagrams | 4 diagrams plus the OG image; every 1920 variant returns 200; heights synced (1269, 1201, 1127, 910) |
| Screenshots | At 1440 and 390 px: no horizontal overflow; grids, diagrams and the FAQ render correctly |
| Other platform pages | /platforms/airtable-automation-services still renders the legacy template (200) |
| Line endings | LF (unchanged) |

The H1 was shortened after the first screenshots, because the original ran to nine lines on mobile. The page was rebuilt and re-verified.

## Content

- **Length:** about 4,081 body words, counting alt text and captions, plus 12 FAQs of about 748 words. Within the 3,500–4,200 target.
- **Links:** 34 in-copy links to 20 destinations.
- **Rules followed:**
  - no links in FAQ answers
  - no prices, testimonials, client names or partner claims
  - allowed icons only (Users, Target, UserCheck, Database, Code, Plug)

## Score (rubric in file 02)

| Criterion | Before | After |
|---|---|---|
| Intent (20) | 12 | 19 |
| Depth (20) | 4 | 19 |
| Specificity and evidence (20) | 3 | 18 |
| Trust (15) | 4 | 14 |
| UX (15) | 6 | 13 |
| Next step (10) | 5 | 9 |
| **Total** | **34** | **92** |

## Re-check dates

- **January 2027:** HubSpot's seats-and-credits model (regions; whether workflow actions draw credits) and Agent Hub status.
- **Every six months:** workflow limits per edition, custom code limits, sequence enrollment tiers.
