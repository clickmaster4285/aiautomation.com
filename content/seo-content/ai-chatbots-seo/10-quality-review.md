# 10 — Quality review

## Verification (7 Dec 2026, local dev server)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Clean |
| GET /services/ai-chatbots | 200 |
| Title, meta, H1 | Match file 09 |
| Schema | Service, FAQPage (12 Q/A), BreadcrumbList |
| Diagrams | 4 inline figures render; heights match (1117, 1321, 1127, 1011) |
| Internal hrefs | 79 unique, all 200 |
| Screenshots | 1440 and 390: hero, form, route table, risk cards and FAQ render correctly |
| Size | 3,550 body words + 728 FAQ words; 29 in-copy links to 21 destinations |
| Line endings | CRLF kept |

## SEO score (/100)

| Criterion (max) | Old | New | ScienceSoft (best competitor) |
|---|---|---|---|
| Intent and direct answer (15) | 10 | 14 | 11 |
| Topical depth (15) | 8 | 14 | 14 |
| Accuracy, sourcing, dates (15) | 5 | 14 | 11 |
| Original value (10) | 4 | 9 | 8 |
| On-page SEO (10) | 6 | 9 | 8 |
| Internal links and ownership (10) | 1 | 9 | 9 |
| Trust / E-E-A-T (10) | 3 | 7 | 9 |
| Conversion and pricing (10) | 6 | 7 | 9 |
| Readability (5) | 4 | 5 | 3 |
| **Total** | **47** | **88** | **82** |

Others: Itransition 64, instinctools 63, SysGears 54, CHI 51. Self-assessed.

**Still losing points on:** trust (no named author, case results or approved company facts) and pricing (ScienceSoft publishes cost tiers).

## Remaining issues

1. AB 1609 details (revenue threshold, live-agent timing) are from a pre-signing summary. The page states only the general effect. Re-check the chaptered text in January 2027.
2. OWASP: the page uses the 2025 edition numbering, while the pillar mentions a 2026 update. Align the two when the 2026 list is confirmed.
3. `/services/ai-customer-support-automation` is registered (content/services/index.ts) but not in the nav, and overlaps /solutions/customer-support-automation. Decide whether to redirect it.
4. The dev server exited at the end of the session (no code error in the log). Restart with `NODE_OPTIONS=--dns-result-order=ipv4first npx next dev` to review.

## [CONFIRM] items

See file 08: removed claims, platforms used, channels, "fix an existing chatbot", scope statements, illustrative example, price.

## Re-verification dates

- January 2027: AB 1609, OWASP edition.
- March 2027: platform prices, WhatsApp pricing and terms, OpenAI/Anthropic data terms.
- August 2027: EU AI Act Art. 50 guidance.

## Suggested company claims (NOT on the page)

- Number of chatbots built, platforms and help desks used.
- A dated, consented client example with before/after handling time or ticket volume.
- A named author or reviewer.
