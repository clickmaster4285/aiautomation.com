# /services/robotic-process-automation: SEO improvement, 29 Dec 2026

Status: in the working tree, not committed or deployed. Own estimate: 72 to 84 of 100 (split in service-page-scores-2026-12-29.md).

| Limit found | Fix |
|---|---|
| No first-hand evidence; the page said good bots check their work but did not show why it matters | New section: three bots type 20 orders into a small order screen in Chrome, then the screen changes in 12 ways. Script at /downloads/rpa-screen-change-test.mjs.txt |
| Very long: about 55 phone screens | 46,403 to 37,682 px on mobile (19% shorter); 5,779 to 4,732 words |
| Order-entry example told four ways | One short text and the bot run log |
| At a glance, not a fit and related links repeated other sections | Merged; links moved into the text |
| Sources in two blocks at the end of sections | Each source linked where it is used; prices re-read on 29 Dec |
| Nobody named as responsible | Founder and company facts added from lib/company-facts.ts |
| 53 inbound pages | 54, plus a direct link to the test from the "processes suitable for RPA" post |

## Test result (240 orders per bot, after the changes)

| Bot | Right | Saved wrongly | Lost, reported as done | Stopped |
|---|---|---|---|---|
| Replays recorded clicks | 75 | 65 | 100 | 0 |
| Finds fields, no checks | 115 | 55 | 40 | 30 |
| Checks its work | 135 | 20 | 0 | 85 |

Limits, also stated on the page or in the script: we chose the screen, bots and changes, so these are not real-world failure rates; a web page stands in for a desktop application. The checking bot missed a currency change every time and stopped 20 orders over a harmless label change.

Removed: "machine registered by a Premium user" (not re-confirmed) and a quoted SAP sentence whose wording had changed at the source.

Checks: two identical test runs; tsc, eslint and build clean; 37 internal links return 200; no overflow at 390 or 1440 px; no console errors; script score 95 (the H1 wording above). Lighthouse mobile, local, 3 runs: performance 98 to 99, accessibility 100, SEO 100. The Microsoft pricing page refuses some scripts but opened with a browser user agent.

Needed for 90: deploy, www certificate and HTTP/2; an approved client result; independent reviews; a named technical reviewer.
