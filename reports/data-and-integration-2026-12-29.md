# /services/data-and-integration: SEO improvement, 29 Dec 2026

Status: in the working tree, not committed or deployed. Own estimate: 71 to 84 of 100 (split in service-page-scores-2026-12-29.md).

| Limit found | Fix |
|---|---|
| Longest service page so far: about 74 phone screens, 29 sections | 62,764 to 40,345 px on mobile (36% shorter); 8,184 to 5,069 words; 22 sections |
| No first-hand evidence | New section: a CRM and an ERP kept in step for 30 simulated days, four one-way designs and two two-way rules. Script at /downloads/two-system-sync-test.mjs.txt |
| Said webhooks can arrive twice or out of order, with no source | HubSpot, Stripe and Shopify documentation linked |
| At a glance, which service, process gates, outcomes, risk, not a fit and related links repeated other sections | Merged; every internal link kept |
| Nobody named as responsible | Founder and company facts added from lib/company-facts.ts |
| 143 inbound pages, already strong | Direct link to the test added in the CRM and ERP integration post |

## Test result (average of 200 simulated months, problems more than a day old)

| One-way design | Out of date | Missing | Duplicate | Usual wait |
|---|---|---|---|---|
| Real-time, trusts each notice | 11.4 | 1.4 | 6.0 | seconds |
| Real-time, checks the record | 4.0 | 1.4 | 0 | seconds |
| Nightly comparison | 0 | 0 | 0 | 13 hours |
| Real-time with checks, plus nightly | 0 | 0 | 0 | seconds |

Two-way, no faults: newest record wins lost 494.7 of 8,550 edits when synced nightly and 17.3 every 15 minutes; one owner per field lost none.

Limits, also stated on the page: this is a simulation with invented data, and the fault rates are our assumptions, because the vendors do not publish theirs. A first version of the script had a bug that overstated the first design's errors; the no-fault control run showed it, and it was fixed before anything was published on the page. Results then matched hand calculations (missing 1.45, duplicates 5.97, lost edits 494).

Checks: tsc, eslint and build clean; 46 internal and 11 external links return 200; no overflow at 390 or 1440 px; no console errors; script score 100. Lighthouse mobile, local, 3 runs: performance 98 to 99, accessibility 100, SEO 100.

Needed for 90: deploy, www certificate and HTTP/2; an approved client result; independent reviews; a named technical reviewer.
