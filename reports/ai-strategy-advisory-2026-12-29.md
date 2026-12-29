# /services/ai-strategy-advisory: SEO improvement, 29 Dec 2026

Status: in the working tree, not committed or deployed. Own estimate: 72 to 83 of 100 (split in service-page-scores-2026-12-29.md).

| Limit found | Fix |
|---|---|
| Promised "twelve ideas scored" but showed five, with no scores | All twelve shown with scores and decisions; free spreadsheet template at /downloads/ai-opportunity-register-template.csv |
| No first-hand evidence | Ranking test on those ideas, code at /downloads/ai-idea-ranking-test.mjs.txt |
| Very long: about 70 phone screens | 59,546 to 41,885 px on mobile (30% shorter); 7,713 to 5,336 words |
| Accounting-firm example told four ways | One short text, the roadmap and the register |
| At a glance, mistakes, not a fit and related links repeated other sections | Merged; links moved into the text |
| Legal section of about 840 words overlapped the governance guide | Cut to the duties that matter, with a link to the guide |
| Figures that could not be re-verified today | Removed: BCG "almost half", Microsoft "78%", the 30% novice figure, Eurostat size bands |
| Nobody named as responsible | Founder and company facts added from lib/company-facts.ts |
| Low-contrast red labels and a 15 px tall tap target | Fixed in components/pillar/PillarVisuals.tsx and shared.tsx (all pillar pages) |

Sources: Eurostat, ONS, Microsoft, RAND, AI Act, GDPR, NYC, Colorado and NIST pages read on 29 Dec. The two journal studies were confirmed through their Crossref abstracts, because the journal sites block scripts. The US Census page loads its data by script and could not be read; that figure was last checked on 17 Dec, and the page says so.

Checks: ranking test figures match the page; tsc, eslint, build clean; 35 internal links return 200; no overflow at 390 or 1440 px; no console errors; script score 100. Lighthouse mobile, local, 3 runs: performance 94 to 97, accessibility 100, SEO 100.

For the owner to confirm: the FAQ "Do you use a fixed formula to rank AI ideas?" says factor weights are agreed with each client and close ideas are settled with a short trial. No Clickmasters weighting is documented, so the test uses equal weights.

If the test changes, run it again and keep the page, the CSV and the script in step.

Needed for 90: deploy, www certificate and HTTP/2; an approved client result; independent reviews; a named technical reviewer.
