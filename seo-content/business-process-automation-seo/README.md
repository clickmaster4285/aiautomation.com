# Business Process Automation service page: /services/business-process-automation

**Status:** rewritten and verified on the local dev server, 5 Dec 2026. Not committed or deployed. Third of the 11 service-page rewrites.

| | |
|---|---|
| URL | `/services/business-process-automation` (AI Services menu → AI Automation) |
| Title | Business Process Automation Services \| Clickmasters (51 chars; was 54) |
| Meta | 151 chars |
| H1 | Business Process Automation Services for Processes That Cross Teams and Systems |
| Primary keyword | business process automation services (volume not available). The bare term belongs to `/solutions/business-process-automation` |
| Size | 3,504 body words (was about 2,000); 12 FAQs (was 5 one-liners); 4 diagrams plus OG |
| Links | 51 in-copy links to 30 destinations (was 0); 81 internal hrefs, all 200 |
| SEO score | 44 → 89 (self-assessed). Competitors: 80, 77, 76 |

## What changed

- **Removed** as unapproved: three case studies, five testimonials, three packages, the "real support access" promise and the "Real Results" list (full list in file 01).
- **Replaced** two overlapping process sections with the site's six phases.
- **Moved** from the default template to the pillar template.
- **Added:**
  - the six parts of an automated process;
  - a purchase-to-payment worked example;
  - a rules/AI/people table;
  - a BPA vs workflow vs RPA vs integration table;
  - five readiness questions;
  - sourced controls: segregation of duties, three-way match, GDPR Article 22, e-invoicing dates, payment terms, platform billing;
  - a comparison of in-house vs built-in tools vs us.

## Code touched

- `content/services/business-process-automation.ts` (rewritten; CRLF and BOM kept)
- `components/pillar/PillarCards.tsx` (3 icons added: ShoppingCart, UserCheck, Users)
- `scripts/content-images/pages/business-process-automation.mjs` (new)
- `public/images/services/business-process-automation/*` (new)

## Next steps

1. Approve the [CONFIRM] items in file 08, especially price/timeline and Power Automate.
2. Add inbound links (file 09).
3. Re-check regulatory and platform facts in March 2027 (file 06).
