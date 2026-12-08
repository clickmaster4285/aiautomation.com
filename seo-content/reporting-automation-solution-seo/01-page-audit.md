# 01 · Page audit: /solutions/reporting-automation (before)

Audited 8 December 2026 from `content/Solutions/reporting-automation.ts` (LF) and the rendered page.

## Old metadata

| Field | Value |
|---|---|
| Title | Reporting Automation Solutions \| Clickmasters |
| Meta | Reporting automation that collects data, builds and sends reports and keeps dashboards current, so teams act on the numbers instead of compiling them. |
| H1 | Reporting Automation for Faster, More Reliable Business Reporting |
| Template | legacy SolutionPage blocks |
| Schema | Service "Reporting Automation", serviceType "Reporting Automation Development" |

## Problems

1. **Overlap.** Read as a sales page for the same service sold by /services/ai-reporting-automation, whose header comment assigns the bare term "reporting automation" to this hub.
2. **Unsourced or unapproved claims.** Hero mockup "1000 reports generated automatically each month" and "40% increase in reporting productivity"; worked example "took a team 6 hours"; "Teams typically recover hours of manual reporting time each week"; FAQ "1–2 weeks ... 3–6 weeks"; stats "30 min" and "100% Ownership Guaranteed". All removed.
3. **Generic copy:** no examples by department, no method for choosing which report to automate, nothing on metric definitions, checks, access or why marketing figures differ, 6 FAQs, no diagrams, no in-copy links.
4. **relatedSolutions** pointed at three noindexed for-<industry> pages.

## Kept

- URL; "reporting automation" as primary keyword.
- Ideas: start with the most-built recurring report, single source of truth, scheduled delivery, exception alerts, "not a replacement for your BI tool"; expanded.
- for-<industry> children (noindex) and with-n8n / with-salesforce children (rendered by ChildPages; the latter now also linked in copy).

## Inbound links to preserve

/services/ai-reporting-automation, /services/data-and-integration, the finance and marketing product pages (ai-finance-accounting, ai-expense-management-software, ai-campaign-management-software, ai-marketing-automation-software, ai-seo-automation-tools, ai-social-media-automation, ai-task-automation), the other rewritten hubs, solution-index, navConfig and lib/internal-links.ts. URL unchanged, so all still resolve.
