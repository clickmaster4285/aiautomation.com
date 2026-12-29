# /services/ai-agent-development: SEO improvement, 29 Dec 2026

Status: in the working tree, not committed or deployed. Self-assessed score 65 to about 72 of 100 (on-page and technical 84% to 93%).

## Who owns what
| Page | Purpose | Primary keyword |
|---|---|---|
| /services/ai-agent-development | Hire a company to build an agent; cost levels, estimate | AI agent development services / company / cost |
| /services/ai-agents-and-assistants | What the types are, how they differ, which to start with | AI agents and assistants |
| /products/ai-agents-platforms/ai-agent-development | How agents are scoped, tested and run; running cost per task | AI agent development process |

Measured 8-word overlap of the service page: 6.0% with the pillar (was 9.3%), 3.9% with the product page; mostly shared interface text.

## Lighthouse mobile, same machine, old and new builds alternated, 4 runs each (medians)
| | Old | New |
|---|---|---|
| Score | 93 | 98.5 |
| Total blocking time | 308 ms | 144 ms |
| Main-thread work | 3.3 s | 2.7 s |
| LCP / CLS | 1.4 s / 0 | 1.4 s / 0 |

The live page scored 74 to 77 the same day (blocking time 770 to 1,000 ms). The old build scores far higher locally, so most of the live gap is delivery. See deploy/nginx/README.md for HTTP/2 and the www certificate.

## Rules added
- `--brand-strong` / `text-brand-strong` / `bg-brand-strong`: small red text on light surfaces and red buttons with white labels. `--brand` stays for large headings and on ink.
- `.pl-sec` uses `content-visibility: auto` on every pillar page.
- Sitemap `<lastmod>` comes from `lastReviewed`, else `lastModified` (content/services/*). Never the build time.
- Cost levels are relative by design: no published prices (owner decision).

## Open, not fixable in code
Client-approved agent case study; independent reviews; named technical reviewer; backlinks; www certificate and HTTP/2.

# Second pass, 29 Dec 2026: 73 to about 80 of 100 (own estimate)
| Issue found | Fix |
|---|---|
| No first-hand evidence for the controls described | Built and ran a control-layer test; results on the page, code at /downloads/order-agent-control-test.mjs.txt |
| Cost sat near the end of a long page | Cost, estimate and "do you need one" now come before the engineering detail |
| No concrete cost figure | Model cost per task from the provider's list prices, dated; no Clickmasters prices |
| Opening was one long definition | Shorter opening that says what we do |
| Section of about 20 links | Cut to the most useful guides |
| Sources last checked 12 Dec; OpenAI had reworded its policy | All cited sources and quotes rechecked; quote updated |
| No visible review date | "Page last reviewed" under the hero (any pillar page with lastReviewed) |

If the test file changes, run it again and update the figures in content/services/ai-agent-development.ts.

Needed for 90: approved client result, independent reviews, named technical reviewer who has read the page, links from other sites.

# Third pass, 29 Dec 2026: 80 to 84 of 100 (own estimate)
| Limit found | Fix |
|---|---|
| Our own test results were the 13th section | Now the 2nd section and mentioned in the hero, with the limit stated (invented data, no AI model) |
| Testing, the worked example and some FAQs repeated each other | Testing merged into the process; example steps replaced by a short paragraph; two FAQs replaced |
| Separate list of guide links | Removed; the same links now sit in the text |
| Ways to work and "not a fit" were two sections | Merged |
| Case study did not link to this page | Link added |

Checks: control test rerun 12/12 and 20,000 requests, 0 broke a rule; tsc, eslint and build clean; 38 internal and 8 external links return 200; no overflow at 390 or 1440 px; no console errors; Lighthouse mobile, one local run: 98 / 100 / 100 / 100.
Length: 5,630 to 5,410 words; mobile height 46,483 to 43,349 px (7% shorter, still long).

Needed for 90: deploy, www certificate and HTTP/2; an approved client result; independent reviews; a named technical reviewer who has read the page.
Backlinks matter for ranking but are not part of this score.
