# /services/ai-automation: SEO improvement, 30 Dec 2026

Status: in the working tree, not committed or deployed. Own estimate: 64 to 83 of 100 (split in service-page-scores-2026-12-29.md). Source file: content/services/ai-automation.ts.

| Limit found | Fix |
|---|---|
| The six services were explained four times | One table: your problem, the service, and when to wait |
| Long: 46,541 px on mobile, 5,978 words | 29,146 px (37% shorter), about 3,580 words |
| No first-hand evidence | New section: six ways to choose which AI results a person checks. Script at /downloads/ai-review-test.mjs.txt |
| One linked source; GDPR, OWASP and NIST claims had no link | Three sources linked where used and read on 30 December; claims not needed on an overview page removed |
| No review date, service schema, or page-specific form text | Added |
| Nobody named as responsible | Founder and company facts from lib/company-facts.ts |

## Test result

1,000 invented companies, 2,000 invoices each. Every method checks 200. The person spots 9 in 10 mistakes they look at.

| What the person checks | Mistakes caught | Wrong money caught | Most mistakes in | Most money in |
|---|---|---|---|---|
| Random | 9% | 9% | 0 | 0 |
| Largest amounts | 9% | 43% | 0 | 24 |
| AI is least sure | 41% | 40% | 10 | 30 |
| Breaks a rule, then random | 56% | 56% | 43 | 39 |
| Breaks a rule, then least sure | 66% | 66% | 897 | 588 |
| Breaks a rule, then half unsure, half large | 63% | 68% | 50 | 319 |

Limits: we chose the ranges before seeing results: 1 to 8% of invoices misread, rules that catch 40 to 80% of mistakes, and how far the AI's confidence drops when it is wrong. Weaker rules or less honest confidence would give lower figures.

Removed: EU AI Act dates, NIST and OWASP ranking detail.

Kept on purpose: the pricing heading "AI Automation Agency Pricing: What Does It Cost?", which this page owns.

Inbound: the AI automation monitoring post now links to the test.

Checks: type-check, eslint and build clean; all 48 links return 200; schema parses; no raw markup; no overflow at 390 or 1440 px; no browser errors; script score 100. Lighthouse mobile, local, 3 runs: performance 97 to 99, accessibility 100, SEO 100, no layout shift.

Wording shared with other service and solution pages: 17% (21% before). Nearly all of it is shared site blocks: the lead form, the concept projects, related cards and the founder line.

Needed for 90: deploy, www certificate and HTTP/2; an approved client result; independent reviews; a named technical reviewer.
