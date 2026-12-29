# /services/ai-chatbots: SEO improvement, 29 Dec 2026

Status: in the working tree, not committed or deployed. Own estimate: 70 to 84 of 100 (split in service-page-scores-2026-12-29.md). Source file: content/services/ai-chatbot-automation.ts.

| Limit found | Fix |
|---|---|
| Very long: about 70 phone screens, 28 sections | 58,849 to 39,028 px on mobile (34% shorter); 7,521 to 4,692 words; 21 sections |
| No first-hand evidence | New section: which page a chatbot's search finds, 80 questions on 40 made-up help passages. Script at /downloads/chatbot-search-test.mjs.txt |
| About 900 words of risk and legal text, 14 sources in one block | Cut to what a buyer needs, each source linked where it is used |
| No review date on the page | Added; the old lastModified date was removed because the review date replaces it |
| Nobody named as responsible | Founder and company facts added from lib/company-facts.ts |
| 41 inbound pages | 42: direct link to the test from the RAG evaluation post |

## Test result

| Search | Right passage first (60) | In top 3 | Everyday questions first (50) | Product codes first (10) |
|---|---|---|---|---|
| By words | 17 | 31 | 9 | 8 |
| By meaning | 40 | 53 | 33 | 7 |
| Both | 31 | 42 | 22 | 9 |
| Both, filler words ignored | 35 | 49 | 25 | 10 |

The last line was added after the first run, to check that filler words were not the only reason combining did worse. The conclusion did not change. For 20 questions the pages do not answer, search returned something every time; a score cut-off of 0.4 refused 14 of them but also 24 of 60 good questions. With ten old pages left online, the old version ranked first for 10 of 20 questions.

Limits, also stated on the page: we wrote the passages and questions (before seeing results), used one small open model, and tested the search, not written replies.

Removed because their pages no longer show it: Zendesk's $1.50 price for extra resolutions, and the Voiceflow pricing line.

## Site-wide defect found and fixed

A scan of all 441 built pages found raw markup showing as text on 17 blog posts and one industry page, for example "**Governance**" in tables and "[Business process automation](/services/...)" in lists, so 13 posts were missing real links to service pages. Fixed in app/blog/[slug]/page.tsx (first table column) and components/solutions/sections/variants/RichText.tsx (links inside bold), plus four lines in content/industries/finance-accounting.ts. The scan now finds none, and no page's script score dropped.

Checks: two identical test runs; tsc, eslint and build clean; 34 internal links return 200; no overflow at 390 or 1440 px; no console errors; script score 100. Lighthouse mobile, local, 4 runs: performance 96 to 99, accessibility 100, SEO 100. VentureBeat and the California Governor's site refuse some scripts but opened with a browser user agent. WCAG 2.2 (w3.org) refused every script today, so that line stands from the 12 December check.

Needed for 90: deploy, www certificate and HTTP/2; an approved client result; independent reviews; a named technical reviewer.
