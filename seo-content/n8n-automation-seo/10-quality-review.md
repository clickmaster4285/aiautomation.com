# 10 · Quality review

Verified on 8 December 2026 on a local production build: `next build`, then `next start -p 3100`.

| Check | Result |
|---|---|
| Type check (`tsc --noEmit`) | Passes |
| Build | Passes; the only warnings are the known local ERP fetch warnings |
| HTTP status | 200 |
| Title, meta and H1 | As in file 08 |
| JSON-LD | Organization, WebSite, BreadcrumbList, Service and FAQPage (12) |
| OG image | /images/platforms/n8n-automation-services/og.webp returns 200 |
| Internal hrefs on the rendered page | 72 checked, all return 200 |
| Diagrams | 4 diagrams plus the OG image; every 1920 variant returns 200. The AI Agent box text was shortened so its tag no longer touches the text |
| Screenshots | At 1440 and 390 px: no horizontal overflow; grids, diagrams and the FAQ render correctly |
| Other platform pages | /platforms/hubspot-automation-services still renders the legacy template (200) |
| Line endings | LF (unchanged) |

## Content

- **Length:** about 4,697 body words, counting alt text and captions, plus 12 FAQs of about 812 words. That is above the 4,200 target, in line with the Make page and recent hubs.
- **Links:** 33 in-copy links, to 19 destinations.
- **Rules followed:**
  - no links in FAQ answers
  - no prices, testimonials, client names or partner claims
  - allowed icons only (Bot, Database, GitBranch, FileText, BarChart3, Layers)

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

The best competitors are estimated in file 02 at about 60–62.

## Re-check dates

| When | What |
|---|---|
| After 31 Jan 2027 | 1.x end of support has passed; update the upgrades section and FAQ wording |
| Every month | n8n's GitHub security advisories; the security section describes the pattern, not a list |
| Every quarter | Pricing basis, plan features (SSO, environments, log streaming, external secrets), Cloud hosting location |
| Every quarter | Execution pruning defaults, retry limits, task runner defaults (n8n 3.0 changed some timeouts) |
| Before 1 Dec 2027 | 2.x security-fix end date |
