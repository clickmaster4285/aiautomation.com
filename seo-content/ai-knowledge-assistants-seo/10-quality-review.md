# 10 — Quality review

## Verification (7 Dec 2026, local dev server)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Clean |
| GET /services/ai-knowledge-assistants | 200 |
| Title, meta, H1 | Match file 09 |
| Schema | Service, FAQPage (12 Q/A), BreadcrumbList |
| Diagrams | 4 inline figures render; heights match (1117, 1321, 1127, 1011) |
| Internal hrefs | 75 unique, all 200 |
| Screenshots | 1440 and 390: permissions cards, route table, security section and FAQ render correctly |
| Size | 3,594 body words + 746 FAQ words; 23 in-copy links to 17 destinations |
| Line endings | CRLF kept |

## SEO score (/100)

| Criterion (max) | Old | New | LOW/CODE (best competitor) |
|---|---|---|---|
| Intent and direct answer (15) | 9 | 14 | 13 |
| Topical depth (15) | 7 | 14 | 13 |
| Accuracy, sourcing, dates (15) | 5 | 14 | 9 |
| Original value (10) | 3 | 9 | 9 |
| On-page SEO (10) | 6 | 9 | 9 |
| Internal links and ownership (10) | 1 | 9 | 9 |
| Trust / E-E-A-T (10) | 3 | 7 | 8 |
| Conversion and pricing (10) | 5 | 7 | 7 |
| Readability (5) | 4 | 5 | 4 |
| **Total** | **43** | **88** | **81** |

Others: Sphere 77, ITRex 75, Akveo 73, Innowise 72. Self-assessed.

**Still losing points on:** trust (no named author, case results or approved company facts) and pricing (ITRex and Akveo publish pilot prices).

## Remaining issues

1. Product names are changing: Microsoft Learn now says "The Microsoft 365 Copilot app is now called Microsoft Copilot". The page uses "Microsoft 365 Copilot" for the paid licence, matching the pricing page. Re-check before publishing.
2. Copilot Business promo ($18) ends 31 Dec 2026; the page uses the $21 list price.
3. Atlassian Rovo is named without price or plan claims because the Atlassian pages did not render.
4. Slack API terms: whether the third-party restrictions apply to an internal app is our reading; the page says we confirm per project.
5. The ICO AI guidance is under review after the Data (Use and Access) Act; the page states only the general GDPR principle.

## [CONFIRM] items

See file 08: removed claims, sources and channels, "Copilot or platform set-up", scope statements, live-record lookups, illustrative example, price.

## Re-verification dates

- January 2027: Microsoft Copilot naming and Copilot Business price after the promo.
- March 2027: Copilot, Copilot Studio, Google Workspace, Notion and Slack prices; Slack API terms; OpenAI/Anthropic data terms.
- 2027: OWASP edition; ICO guidance update.

## Suggested company claims (NOT on the page)

- Number of knowledge assistants built and sources connected.
- A dated, consented client example (questions answered, tickets avoided, onboarding time).
- A named author or reviewer.
