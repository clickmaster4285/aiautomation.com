# 10 · Quality review

Verified on 8 December 2026 on a local production build (`next build`, then `next start -p 3100`).

| Check | Result |
|---|---|
| Type check (`tsc --noEmit`) | Passes |
| Build | Passes; /platforms/zapier-automation-services prerendered (SSG) |
| HTTP status | 200 |
| Title / meta / H1 | As in file 08 |
| JSON-LD | Organization, WebSite, BreadcrumbList, Service, FAQPage (12) |
| OG image | og:image points to /images/platforms/zapier-automation-services/og.webp (200) |
| Internal hrefs on the rendered page | 71 checked, all 200 |
| Diagrams | 4 rendered plus the OG image; every 1920 variant returns 200 |
| Screenshots | 1440 and 390 px; no horizontal overflow; tables and cards render |
| Other platform pages | /platforms/make-automation-services still renders the legacy template (200) |
| Line endings | LF (unchanged) |

## Content

- About 3,706 body words, plus 12 FAQs (about 808 words).
- 33 in-copy links.
- No links in FAQ answers.
- No prices, testimonials, client names or partner claims.

## Score (rubric in file 02)

| Criterion | Before | After |
|---|---|---|
| Intent /20 | 12 | 19 |
| Depth /20 | 5 | 19 |
| Specificity and evidence /20 | 3 | 18 |
| Trust /15 | 3 | 14 |
| UX /15 | 6 | 13 |
| Next step /10 | 4 | 9 |
| **Total** | **33** | **92** |

Best competitors (estimated, see file 02): Zapier's partner directory scores about 66, and a typical partner agency page about 60.

## Re-check dates

March 2027: re-check all of the following.

- Task rules (search, Delay)
- AI by Zapier tiers
- Polling intervals
- Code runtimes
- Autoreplay behaviour
- History retention
- Status of the Agents and Next Gen Zaps betas
- MCP billing after the free period ends on 5 January 2027
- SOC 2 report and DPA
