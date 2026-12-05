# AI Reporting Automation service page: /services/ai-reporting-automation

**Status:** rewritten and verified on the local dev server, 5 Dec 2026. Not committed or deployed. Second of the 11 service-page rewrites.

| | |
|---|---|
| URL | `/services/ai-reporting-automation` (AI Services menu → AI Automation) |
| Title | AI Reporting Automation Services \| Clickmasters (47 chars; was 56) |
| Meta | 154 chars (was 162) |
| H1 | AI Reporting Automation Services for Management, Finance and Client Reports |
| Primary keyword | AI reporting automation services (volume not available). The bare term belongs to `/solutions/reporting-automation` |
| Size | 3,493 body words (was about 1,100); 12 FAQs (was 7 short answers); 4 diagrams plus OG |
| Links | 41 in-copy links to 24 destinations (was 0); 77 internal hrefs, all 200 |
| SEO score | 43 → 89 (self-assessed). Competitors: 85, 74, 73 |

## What changed

- **Removed** as unapproved: "2,500+ hours saved", "99% errors reduced", "built once and running forever", and "current numbers, always" (full list in file 01).
- **Replaced** the four-step delivery with the site's six phases.
- **Moved** from the default template to the pillar template.
- **Added:**
  - the "formulas calculate, AI writes, a person approves" design;
  - a rules/AI/people table;
  - a reporting-tools table with dated limits;
  - a "worth automating?" decision chain;
  - a sourced accuracy and risk section;
  - after-launch measures;
  - a tool vs app vs agency comparison.
- **Corrected during the fact check:**
  - Looker Studio has been called **Data Studio** since April 2026.
  - Google Sheets allows 20 million cells, not 10 million.
  - Data Studio refresh defaults vary by connector.

## Code touched

- `content/services/ai-reporting-automation.ts` (rewritten; LF kept)
- `content/solution-index.ts` (title, meta and keywords for this entry)
- `scripts/content-images/pages/ai-reporting-automation.mjs` (new)
- `public/images/services/ai-reporting-automation/*` (new)

## Next steps

1. Approve the [CONFIRM] items in file 08, especially the price and timeline decision.
2. Decide on the head-term overlap with `/solutions/reporting-automation` (file 05).
3. Add inbound links (file 09).
4. Re-check Data Studio, Power BI and Copilot facts in March 2027 (file 06).
