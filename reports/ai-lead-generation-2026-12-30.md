# /services/ai-lead-generation: SEO improvement, 30 Dec 2026

Status: in the working tree, not committed or deployed. Own estimate: 68 to 83 of 100 (split in service-page-scores-2026-12-29.md). Source file: content/services/ai-lead-generation.ts.

| Limit found | Fix |
|---|---|
| Very long: 58,266 px on mobile, overlapping sections | 30,242 px (48% shorter), about 3,670 words |
| No first-hand evidence | New section: rules against learned lead scores, simulated. Script at /downloads/lead-score-test.mjs.txt |
| 13 sources in one block | Six kept, linked where used and re-read 30 December |
| No review date, service schema, or page-specific form and button text | Added |
| Nobody named as responsible | Founder and company facts from lib/company-facts.ts |

## Test result

500 invented companies, 2,000 new leads each, about 1 in 5 buys. Share of real buyers among the 1 in 5 leads called first. No score: 20.0%. Rules only: 37.5%. Perfect knowledge: 47.3%.

| Past leads | Past leads only | Beats rules in | Rules + past leads | Beats rules in |
|---|---|---|---|---|
| 25 | 33.2% | 31% | 40.2% | 73% |
| 50 | 37.9% | 55% | 41.7% | 79% |
| 100 | 41.6% | 73% | 42.9% | 84% |
| 200 | 44.3% | 86% | 43.8% | 85% |
| 500 | 46.2% | 95% | 44.4% | 83% |
| 1,000 | 46.9% | 96% | 44.6% | 82% |
| 2,000 | 47.1% | 97% | 44.7% | 82% |

Limits: we chose how many facts matter (4 of 10), how well a sales lead spots them (3 in 4) and how strongly the rules hold the combined score, all before seeing results. The turning point near 200 leads depends on those choices. It uses a standard statistical score, not HubSpot's or a language model.

## Removed

- FTC CAN-SPAM and California 17941 claims: neither page could be read on 30 December (404 and 403). ftc.gov returns 404 to scripts even for its homepage, so FTC links elsewhere on the site are probably fine; confirm one in a browser.
- The Harvard Business Review quote: not found in the readable part of the page.
- FCC 26-67 opt-out detail, OWASP and HubSpot API limits: too much for a service page.

Inbound: the lead qualification questions post now links to the test.

Checks: type-check, eslint and build clean; all 34 links return 200; schema parses; no raw markup; no overflow at 390 or 1440 px; no browser errors; script score 100. Lighthouse mobile, local, 3 runs: performance 98 to 99, accessibility 100, SEO 100, no layout shift.

Watch: wording shared with other service and solution pages is 12% (11% before; most with one page: 8%, Business Growth Automation).

Needed for 90: deploy, www certificate and HTTP/2; an approved client result; independent reviews; a named technical reviewer.
