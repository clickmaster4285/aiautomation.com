# /services/ai-workflow-automation: SEO improvement, 29 Dec 2026

Status: in the working tree, not committed or deployed. Own estimate: 72 to 83 of 100 (split in service-page-scores-2026-12-29.md).

| Limit found | Fix |
|---|---|
| No first-hand evidence | Built and ran a failure test of the page's own worked example; results are the 2nd content section, code at /downloads/job-to-invoice-workflow-test.mjs.txt |
| Very long: about 75 phone screens | 63,522 to 48,378 px on mobile (24% shorter); 8,688 to 6,450 words |
| Worked example told four times | One short text and one run log |
| At a glance, ROI, not a fit and a list of links repeated other sections | Merged; links moved into the text |
| Nothing competitors do not also say | Usage of one workflow counted on Zapier, Make and n8n from their own billing rules (units, no prices) |
| Zapier facts out of date | Limited to Classic Zaps, as its page (updated 22 Dec 2026) now does; added that no error email is sent until the last Autoreplay try fails |
| Nobody named as responsible | Founder and company facts added from lib/company-facts.ts |
| Links in table row titles were 22 px tall | Tap area enlarged in app/globals.css (.pl-title a), all pillar pages |

Checks: test 12/12 cases, 20,000 jobs, 0 handled wrongly, page figures match; tsc, eslint, build clean; 57 internal and 13 external links return 200; no overflow at 390 or 1440 px; no console errors; script score 100; highest wording overlap 6.5% (/services/ai-automation).
Lighthouse mobile, local, 3 runs: performance 97 to 99, accessibility 97, SEO 100. Earlier runs the same day ranged from 80 to 98, so treat single runs with care. The remaining contrast warning is a false positive: the tool pairs caption text on a light section with a table row in the next section.

Dropped on purpose: the /case-studies link. It came from the example card's stock text, "Published client work is on our case studies page", but that page holds only a reference design. Other pages with an example card still show that text.

If the test file changes, run it again and update content/services/ai-workflow-automation.ts. Recheck platform billing facts in January 2027.

Needed for 90: deploy, www certificate and HTTP/2; an approved client result; independent reviews; a named technical reviewer.
