# /services/ai-reporting-automation: SEO improvement, 30 Dec 2026

Status: in the working tree, not committed or deployed. Own estimate: 69 to 83 of 100 (split in service-page-scores-2026-12-29.md). Source file: content/services/ai-reporting-automation.ts.

| Limit found | Fix |
|---|---|
| Very long: 71,346 px on mobile, about 9,200 words, overlapping sections | 34,768 px (51% shorter), about 4,060 words |
| No first-hand evidence | New section: six report checks against 4,500 broken reports. Script at /downloads/report-check-test.mjs.txt |
| 16 sources in one block, long vendor quotes | Each source linked where used, re-read 30 December |
| Claims that no longer matched their source | Removed or corrected (below) |
| Nobody named as responsible | Founder and company facts from lib/company-facts.ts |

## Test result

Nine faults, 500 simulated months each. About 1,200 made-up orders a month in four regions.

| Check | Wrong reports stopped (of 4,500) | Faults always caught (of 9) | Correct reports stopped (of 500) |
|---|---|---|---|
| Total over 20% away from last month | 1,221 | 1 | 76 |
| Total within 5% of the source | 1,563 | 1 | 0 |
| Same row count as the source | 2,948 | 4 | 0 |
| Same total as the source | 3,500 | 7 | 0 |
| Same rows and total by region | 4,000 | 8 | 0 |
| The same, plus no empty days | 4,500 | 9 | 0 |

Limits: we chose the faults and their sizes, and wrote the last check knowing them. The test shows which kind of check can see which fault, not how often real reports go wrong.

## Claims removed or corrected

- Panko's 86% spreadsheet error figure: the linked page shows only an abstract without it.
- Copilot summaries "enabled by default": not on Microsoft's page now.
- Google Ads and Analytics refresh in Data Studio: every 12 hours, and this cannot be changed (the page said "by default").
- Also dropped to shorten the page: GA4 retention, Slack webhook, Data Studio Pro and Tableau alert details, and the before-and-after visual.

Inbound: the guide on how to automate business reporting now links to the test.

Checks: eslint and build clean; all 39 links return 200; schema parses; no raw markup; no overflow at 390 or 1440 px; no browser errors; script score 100. Lighthouse mobile, local, 3 runs: performance 96 to 99, accessibility 100, SEO 100, no layout shift (run before three links and one word were added). Wording shared with other service and solution pages: 9% (8% before).

Needed for 90: clear the ERP title and description edit; deploy, www certificate and HTTP/2; an approved client result; independent reviews; a named technical reviewer.
