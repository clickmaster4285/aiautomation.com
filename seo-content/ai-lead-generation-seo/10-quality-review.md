# 10 — Quality review

## Verification (7 Dec 2026, local dev server)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Clean |
| GET /services/ai-lead-generation | 200 |
| Title, meta, H1 in rendered HTML | Match file 09 |
| Schema | Service, FAQPage (12 Question/Answer), BreadcrumbList |
| OG image | og.webp, 1200×630 |
| Diagrams | 4 inline figures render; heights match the files (1117, 1321, 1127, 1011) |
| Internal hrefs | 77 unique, all 200 |
| Screenshots | 1440 and 390 checked: hero, form, contents box, tables, diagrams, compliance cards and FAQ render correctly |
| Size | 3,791 body words + 757 FAQ words; 34 in-copy links to 20 destinations |
| Line endings | CRLF kept (no BOM, as before) |

## SEO score (/100, rubric from content-generate.md)

| Criterion (max) | Old page | New page | Callbox (best competitor) |
|---|---|---|---|
| Intent match and direct answer (15) | 9 | 14 | 10 |
| Topical depth (15) | 7 | 14 | 12 |
| Accuracy, sourcing, dates (15) | 3 | 13 | 9 |
| Original value (10) | 3 | 9 | 7 |
| On-page SEO (10) | 6 | 9 | 6 |
| Internal linking and ownership (10) | 1 | 9 | 9 |
| Trust / E-E-A-T (10) | 2 | 7 | 8 |
| Conversion path and pricing (10) | 6 | 7 | 5 |
| Readability (5) | 4 | 5 | 4 |
| **Total** | **41** | **87** | **70** |

Other competitors: Zen in Tech 67, WebFX 67, Vention 66, BK Web Designs 63 (file 02). Scores are self-assessed.

**Where points are still lost:** trust (no named author, no approved company facts or reviews), pricing (no published range), and accuracy (California statute read from a mirror; eCFR amendment not yet read).

## Remaining issues

1. eCFR §64.1200: amendment 91 FR 67219 (26 Oct 2026) not read. Re-check the opt-out wording.
2. The HBR article body was not read. Only the abstract is quoted.
3. `content/services/ai-sales-automation.ts` and `ai-marketing-automation.ts` are registered at /services/ai-sales-automation and /services/ai-marketing-automation but are not in the nav, and overlap with the solutions pages. Not linked from this page. Decide whether to redirect them.
4. Solution-index category (`ai-agents-and-assistants`) does not match the nav (Business Growth Automation).

## [CONFIRM] items

See file 08: removed stats, inbound-only statements, CRMs offered, outbound voice, engagement names, illustrative example, price, index category.

## Re-verification dates

- March 2027: FCC revoke-all date (31 Jan 2027), eCFR §64.1200, HubSpot scoring plans.
- August 2027: EU AI Act Art. 50 guidance.

## Suggested company claims (NOT on the page)

These would strengthen trust if the company can approve and evidence them:

- Number of lead systems built, and the CRMs they were built in.
- A before/after response-time figure from a named, consenting client, with dates and method.
- A named author or reviewer for the page (for example the person who leads lead-system builds).
- Whether the AI receptionist build is in production with a client (the case study says it was tested on 40 test leads).
