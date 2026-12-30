# /services/ai-knowledge-assistants: SEO improvement, 30 Dec 2026

Status: in the working tree, not committed or deployed. Own estimate: 70 to 84 of 100 (split in service-page-scores-2026-12-29.md). Source file: content/services/ai-knowledge-assistants.ts.

| Limit found | Fix |
|---|---|
| Very long: 60,958 px on mobile, about 8,080 words | 32,651 px (46% shorter), 3,975 words |
| No first-hand evidence | New section: five ways of applying permissions, 48 questions on 48 made-up passages. Script at /downloads/permission-search-test.mjs.txt |
| 13 sources in one block, long vendor and security quotes | Each source linked where used, re-read 30 December; quotes cut to what a buyer needs |
| A statistic whose source now refuses access (Stanford, 17%) | Removed |
| No review date, nobody named as responsible | Review date added; founder and company facts from lib/company-facts.ts |

## Test result

| How permissions were applied | Restricted text reached the AI (48 questions) | Everyday questions (32) | Questions about restricted matters (16) |
|---|---|---|---|
| No check | 30 | 14 | 16 |
| Links hidden in the answer | 30 | 14 | 16 |
| Checked by file | 25 | 10 | 15 |
| Removed after the search | 0 | 0 | 0 |
| Checked by passage, before the search | 0 | 0 | 0 |

The right open passage was supplied for all 32 everyday questions in every set-up. Removing after the search left 3 questions with nothing to read, all about restricted matters, so in this test it did as well as checking first; the page says so. Control: with full access, the matching restricted passage was in the top three for 16 of 16.

Limits, also on the page: we wrote the documents and questions (before seeing results), used one small open search model, and tested what the AI is given, not its replies. The test was run once.

Also removed: Copilot Studio credits, Glean, Restricted Content Discovery, Slack plan and API-term detail, the Gemini plan claim (replaced by a link to the plan page).

Inbound: the RAG evaluation post now links to the test. The two blog links added earlier on 30 December now go straight to their test sections.

Checks: eslint and build clean; all 40 links return 200; schema parses; no raw markup; no overflow at 390 or 1440 px; no browser errors; script score 100. Lighthouse mobile, local, 3 runs: performance 98 to 99, accessibility 100, SEO 100, no layout shift.

Watch: wording shared with other service and solution pages rose from 7% to 12% (most with one page: 9%, AI Chatbots), because the rewritten pages use the same section pattern.

Needed for 90: deploy, www certificate and HTTP/2; an approved client result; independent reviews; a named technical reviewer.
