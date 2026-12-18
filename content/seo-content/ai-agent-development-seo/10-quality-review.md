# 10 — Quality review

## Verification (7 Dec 2026, local dev server)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Clean |
| GET /services/ai-agent-development | 200 |
| Title, meta, H1 | Match file 09 |
| Schema | Service, FAQPage (12 Q/A), BreadcrumbList |
| Diagrams | 4 inline figures render; heights match (1153, 1321, 1163, 977) |
| Internal hrefs | 78 unique, all 200 |
| Screenshots | 1440 and 390: permissions cards, route table (links inside cells render), risk section |
| Size | 3,099 body words + 752 FAQ words; 41 in-copy links to 27 destinations |
| Line endings | CRLF kept |
| Icons | `Mail` and `Landmark` are not in the pillar card icon set; used `MessageSquare` and `Receipt` |

## SEO score (/100)

| Criterion (max) | Old | New | ScienceSoft (best competitor) |
|---|---|---|---|
| Intent and direct answer (15) | 10 | 14 | 13 |
| Topical depth (15) | 8 | 14 | 14 |
| Accuracy, sourcing, dates (15) | 3 | 14 | 10 |
| Original value (10) | 3 | 9 | 8 |
| On-page SEO (10) | 6 | 9 | 8 |
| Internal links and ownership (10) | 1 | 9 | 8 |
| Trust / E-E-A-T (10) | 2 | 7 | 7 |
| Conversion and pricing (10) | 5 | 7 | 9 |
| Readability (5) | 3 | 5 | 4 |
| **Total** | **41** | **88** | **81** |

Others: Netguru 77, Cleveroad 71, PixelPlex 70. Self-assessed. Old trust score is low because of unattributed testimonials and case studies.

**Still losing points on:** pricing (ScienceSoft and WebFX publish tiers) and trust (no named author or approved, dated client results).

## Remaining issues

1. **Cannibalization:** /products/ai-agents-platforms/ai-agent-development lists "AI agent development services" as a keyword (file 05). Needs your decision.
2. Gartner wording rests on search snippets (gartner.com blocks fetching). Check the press release in a browser.
3. EU AI Act high-risk dates after Regulation (EU) 2026/1744 are not stated; add them once confirmed from EUR-Lex.
4. Colorado SB 26-189: reported litigation and an enforcement pause are unverified; the page states only the law and its start date.
5. "AI agent development company" is held by Clutch listings; a Clutch profile is the realistic route for that query.

## [CONFIRM] items

See file 08: removed testimonials and cases, product-page keyword overlap, models and platforms, scope statements, ownership, illustrative example, price.

## Re-verification dates

- January 2027: Colorado SB 26-189 status; EU high-risk dates.
- March 2027: Copilot Studio, Agentforce, Zapier, Make, n8n prices; OpenAI/Anthropic data terms; OpenAI deprecations.
- 2027: OWASP LLM and Agentic Top 10 editions.

## Suggested company claims (NOT on the page)

- Number of agents built and systems connected.
- A dated, consented client example with before/after handling time or error rate.
- A named author or reviewer.
