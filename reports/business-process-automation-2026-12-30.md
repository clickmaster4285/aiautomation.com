# /services/business-process-automation: SEO improvement, 30 Dec 2026

Status: in the working tree, not committed or deployed. Own estimate: 70 to 83 of 100 (split in service-page-scores-2026-12-29.md). Source file: content/services/business-process-automation.ts.

| Limit found | Fix |
|---|---|
| Very long: 72,245 px on mobile, overlapping sections | 31,745 px (56% shorter), about 3,900 words |
| No first-hand evidence | New section: five changes to an approval process, simulated. Script at /downloads/approval-delay-test.mjs.txt |
| Two blocks holding about 20 sources, much of it legal and price detail | Seven sources kept, linked where used and re-read 30 December |
| Five-column process table, hard to read | Three columns: process, automatic part, human part |
| Nobody named as responsible | Founder and company facts from lib/company-facts.ts |

## Test result

1,000 invented companies, 1,000 requests each, three approvals. Working days in the middle company.

| Change | Typical | Slowest 1 in 10 | Over 5 days | Best single change, typical | Best single change, slowest |
|---|---|---|---|---|---|
| None | 4.6 | 10.3 | 45% | | |
| Order typed in automatically | 3.6 | 9.1 | 34% | 275 | 16 |
| Form that insists on every detail | 4.3 | 9.9 | 41% | 0 | 0 |
| Reminder after 1 day | 4.1 | 9.2 | 37% | 0 | 0 |
| Deputy asked after 1 day | 3.6 | 6.1 | 22% | 49 | 983 |
| Repeated approval removed | 3.2 | 7.9 | 28% | 676 | 1 |
| All five | 1.6 | 3.0 | 1% | | |

People were working on a request for 1.5% of its total time in the middle company (0.4% to 4.5% across all).

Limits: every setting (reply times, absence, errors) is a range we chose before seeing results. The ranking held across those ranges, but real companies may fall outside them. It is not client data.

## Removed

- GAO Green Book reference: gao.gov refused the re-check.
- Power Automate prices, late-payment rules, UK Data Act, French e-invoicing and GDPR detail beyond Article 22: too much for a service page.
- The ROI calculation: the ROI blog post covers it.
- 17 internal links, mostly industry pages repeated in the old related-links section.

Inbound: the purchase requisition post now links to the test.

Checks: eslint and build clean; all 57 links return 200; schema parses; no raw markup; no overflow at 390 or 1440 px; no browser errors; script score 100. Lighthouse mobile, local, 3 runs: performance 98 to 99, accessibility 97, SEO 100, no layout shift. The one accessibility warning (contrast of a table link) is a false alarm: in the browser the link is white on near-black.

Watch: wording shared with other service and solution pages is 11% (8% before; most with one page: about 8%, AI Workflow Automation).

Needed for 90: deploy, www certificate and HTTP/2; an approved client result; independent reviews; a named technical reviewer.
