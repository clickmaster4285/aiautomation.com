# /services/business-growth-automation: SEO improvement, 30 Dec 2026

Status: in the working tree, not committed or deployed. Own estimate: 62 to 83 of 100 (split in service-page-scores-2026-12-29.md). Source file: content/services/business-growth-automation.ts.

| Limit found | Fix |
|---|---|
| The five services were explained in five separate places | One table: where it goes wrong, which service, when to wait |
| Long: 46,546 px on mobile, 5,877 words | 29,810 px (36% shorter), 3,529 words |
| No first-hand evidence | New section: a simulation of 1,000 leads and five stop-rule set-ups. Script at /downloads/stop-rule-test.mjs.txt |
| One source link for a full section of legal claims | Seven official sources linked where used, re-read 30 December |
| No review date, nobody named as responsible | Review date added; founder and company facts from lib/company-facts.ts |
| Wording shared with other pages: 19% of the text (service and solution pages) | 16%; highest with one page 13%, now 11% |

## Test result (490 of 1,000 leads should have stopped getting messages)

| Set-up | People still messaged | Messages | Opted-out people messaged | People, range over 200 random sets |
|---|---|---|---|---|
| No stop rules | 412 | 1,702 | 77 | 356 to 450 |
| Each tool has its own | 392 | 1,319 | 57 | 343 to 427 |
| Shared once a night | 55 | 102 | 14 | 44 to 96 |
| CRM checked before every send | 19 | 65 | 3 | 9 to 34 |
| Same, duplicates merged | 0 | 0 | 0 | 0 |

A control run with no stopping events counted no wrong messages. All inputs (shares, schedule, 8% duplicates) are made up, and the page says so. The zero follows from the design: one record, checked before every send.

Removed because they were not re-verified: Microsoft bulk mail dates, Gmail rejection dates, A2P 10DLC, the CNIL KASPR fine and the FCC November 2026 update.

Inbound link added from the sales vs marketing automation post.

Checks: tsc (in the build), eslint and build clean; all 49 links return 200; schema parses; no raw markup; no overflow at 390 or 1440 px; no browser errors; script score 100. Lighthouse mobile, local, 3 runs: performance 99 to 100, accessibility 97, SEO 100, no layout shift. The accessibility point is a diagram label measured mid fade-in; its final colour has enough contrast.

Needed for 90: deploy, www certificate and HTTP/2; an approved client result; independent reviews; a named technical reviewer.
