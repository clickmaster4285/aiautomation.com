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

**12 Dec 2026, round 2 (15-phase brief):** research in `research-round-2-2026-12-12.md`, fact check (37 rows; 2 required fixes applied) in `fact-check-round-2-2026-12-12.md`. The brief described the pre-5 Dec page: its "2,500+ hours", "99% errors reduced" and "500+ companies" claims were already removed (not in repo or live HTML).
- Kept: URL, title, H1. Meta now adds "verified data" and "BI tools". Positioning line "verified data first, AI-generated narrative second" added to the hero and the new AI-summary section.
- New sections: "Reporting Automation, BI Software, Data Integration and AI Analytics" (6-row comparison); "How AI-Generated Report Summaries Are Written and Checked" (5 steps, illustrative draft, Copilot-in-subscriptions and Tableau Pulse facts); "Connecting Your Data Sources" (5 methods); "How We Prepare and Check Every Figure" (7 steps incl. provenance, data-as-of time, audit trail); "Why Spreadsheet Reports Break" (moved evidence); "Metric Definitions" (6 disputed metrics); "Report Delivery, Alerts and Failure Notifications" (7 rows incl. Slack, Teams via Workflows, role-based distribution); "Security, Access and Data Protection" (with a sources line).
- Changed: five questions now visible text plus a discovery list; tools grid has a Tableau row and says we build in the client's BI tool; phase grid is 4 columns (Phase / Steps / What you receive / Gate); "After Launch" is now "Maintenance, Monitoring and Ownership" with a documentation list; "Three Common Mistakes" removed (folded in; `failure-modes` image now unused); two links to noindexed /for-accounting-firms replaced.
- New supporting post /blog/how-to-automate-business-reporting, linked from the AI-summary section and Guides line.
- Score 100. Owner to confirm: Tableau and Teams delivery, the documentation list, access removal at handover, client separation, log retention, read-only service accounts, the illustrative AI draft, proof, timeline, Kyne URL, /for-* rewrite.
