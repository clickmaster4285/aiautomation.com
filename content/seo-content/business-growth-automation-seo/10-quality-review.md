# 10 — Quality review (5 Dec 2026)

## Verification

| Check | Result |
|---|---|
| Dev server | `localhost:3001/services/business-growth-automation` returns 200 |
| Page basics | Title, meta, canonical, one H1, no noindex |
| JSON-LD | Organization, WebSite, BreadcrumbList, Service, FAQPage(12) |
| Links and images | 70 internal hrefs, all 200; 6 images, all 200 |
| Sitemap | Entry present |
| `tsc`, ESLint (components/pillar) | Clean |
| Diagrams | All opened and checked; the decision row height was raised after an overflow check failed |
| Screenshots | 1440×900 and 390×844, on the redesigned template (see below) |

## Template redesign

Done at the user's request in this session. The change applies to all three pillars.

- **Contents bar kept.** It turns dark while a black (ink) section is active, instead of staying white on black.
- **No grey sections.** The page alternates white and ink sections, with hairline dividers between white ones.
- **Section headers** split 7/5: the heading on the left, the subheading on the right, at a smaller display size.
- **Text sections:**
  - a lead paragraph on the left and the body on the right
  - "Term: text" lists become bordered card grids
  - numbered lists become numbered card grids
- **Links** use a quieter underline.
- **Grids go to 2 columns until 2xl,** because the contents bar takes the right gutter from xl.

## SEO score

| Criterion | Max | Before | After |
|---|---|---|---|
| Intent and direct answer | 15 | 0 | 14 |
| Depth | 15 | 0 | 14 |
| Accuracy and dated evidence | 15 | 0 | 14 |
| Original value | 10 | 0 | 10 |
| On-page | 10 | 0 | 9 |
| Internal links and ownership | 10 | 0 | 9 |
| Trust | 10 | 0 | 7 |
| Conversion | 10 | 0 | 9 |
| Readability | 5 | 0 | 4 |
| **Total** | 100 | **0** | **90** |

Competitors: WebFX 74, upGrowth 69, Hack'celeration 64.

**Points lost:**
- no named author
- no approved proof
- volumes unavailable

## Remaining issues

See file 05:
- duplicate sales and marketing pages
- unapproved "1M+ / 3.2x" stats
- the hub's "Eleven focused services" count

## Re-verify by

- **TCPA revocation:** Feb 2027
- **Mailbox rules:** June 2027

## Suggested company claims (not on the page)

- A named author or reviewer.
- An approved case study with a baseline, such as response time before and after.
- Which CRMs the team has shipped builds in.
- Whether the team handles SMS registration (10DLC).
