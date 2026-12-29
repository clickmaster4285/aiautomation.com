# /services/custom-ai-development: SEO improvement, 29 Dec 2026

Status: in the working tree, not committed or deployed. Own estimate: 72 to 84 of 100 (split in service-page-scores-2026-12-29.md).

| Limit found | Fix |
|---|---|
| No first-hand evidence; "a test set of twenty bids" with no word on what twenty proves | New section on how much an AI test proves, with a free calculator at /downloads/ai-test-set-size.mjs.txt. The example now uses 60 cases |
| Very long: about 68 phone screens | 57,612 to 39,949 px on mobile (31% shorter); 7,437 to 4,963 words |
| Proposal example told four ways | One short text and the review screen |
| At a glance, measuring, not a fit and related links repeated other sections | Merged; links moved into the text |
| About 900 words of security and legal text, sources in one block at the end | Cut to what a buyer needs, each source linked where it is used |
| Prices named Claude Sonnet 5.5 | Now Sonnet 5.6 and Haiku 5.5, with a worked cost per draft (provider list prices, dated) |
| Nobody named as responsible | Founder and company facts added from lib/company-facts.ts |
| 45 inbound pages | 47: links added from the agent evaluation checklist and AI data extraction pages |

All cited sources were read on 29 Dec, including the quoted line in the Copyright Office PDF.

Checks: calculator matches 200,000 simulated tests and the page; tsc, eslint, build clean; 32 internal links return 200; no overflow at 390 or 1440 px; no console errors; script score 100. Lighthouse mobile, local, 3 runs: performance 97 to 98, accessibility 100, SEO 100. Menlo and Stanford return 403 to some scripts but open normally.

For the owner to confirm: the new FAQ says you would aim for about 60 test cases before launch and several hundred before reducing human review.

Needed for 90: deploy, www certificate and HTTP/2; an approved client result; independent reviews; a named technical reviewer.
