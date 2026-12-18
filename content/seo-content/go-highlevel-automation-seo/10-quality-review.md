# 10 · Quality review

Verified on 8 December 2026 on a local production build: `next build`, then `next start -p 3100`.

| Check | Result |
|---|---|
| Type check (`tsc --noEmit`) | Passes |
| Build | Passes |
| HTTP status | 200 |
| Title, meta and H1 | As in file 08 |
| JSON-LD | Organization, WebSite, BreadcrumbList, Service and FAQPage (12) |
| OG image | /images/platforms/gohighlevel-automation-services/og.webp returns 200 |
| Internal hrefs on the rendered page | 69 checked, all 200 (after fixing one industry link) |
| Diagrams | 4 diagrams plus the OG image. Every 1920 variant returns 200, and heights are synced (1269, 1235, 1127, 910) |
| Screenshots | No horizontal overflow at 1440 or 390 px. The H1 is five lines on mobile |
| Other platform pages | /platforms/airtable-automation-services still renders the legacy template (200) |
| Line endings | LF (unchanged) |

## Content

- **Length:** about 4,583 body words, counting alt text and captions, plus 12 FAQs of about 743 words. That's above the 4,200 target, as on the Make and n8n pages.
- **Links:** 28 in-copy links to 16 destinations.
- **Rules followed:**
  - no links in FAQ answers
  - no prices, testimonials, client names or partner claims
  - allowed icons only: TrendingUp, CalendarCheck, Target, PhoneCall, Layers, Plug

## Score (rubric in file 02)

| Criterion | Before | After |
|---|---|---|
| Intent (20) | 12 | 19 |
| Depth (20) | 4 | 19 |
| Specificity and evidence (20) | 3 | 18 |
| Trust (15) | 4 | 14 |
| UX (15) | 6 | 13 |
| Next step (10) | 4 | 9 |
| **Total** | **33** | **92** |

## Re-check dates

- **January 2027:** HighLevel plan names and what each includes, AI Employee plans and billing, the premium action categories, and how HIPAA is enabled.
- **Every six months:** A2P 10DLC requirements, WhatsApp pricing changes, execution log retention, and the FCC opt-out rulemaking that's still open.
