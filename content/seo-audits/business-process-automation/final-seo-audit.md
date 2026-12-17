# Final SEO audit: /services/business-process-automation

Date: 17 December 2026. The state below is the local production build on branch `seo/internal-external-link-optimization`. Not committed, not deployed.

Related reports in this folder:
- `initial-audit.md` (issues D1–V2)
- `competitor-analysis.md`
- `content-changes.md`
- `technical-validation.md` (all measurements)

## Scores

The scores are judgements out of 10. Each is backed only by the checks listed next to it. Where a check could not be run (field data, rankings, search volumes), the score does not assume a result.

| Category | Initial | Final | Evidence |
|---|---|---|---|
| Content quality | 7.0 | 8.5 | All four duplications fixed (D1–D4). The ROI contradiction is corrected and the arithmetic re-checked (C2). The five questions are now visible text (C1). 14 claims checked on primary sources: 13 correct, 1 corrected. Still long: 25 H2s, about 8,300 words |
| On-page SEO | 8.0 | 9.5 | Score script 95 → 97/100. Title 51 characters and description 155 characters, both with keyword and brand. One H1. The primary keyword in 5 H2s. The only failed check is the slug, which keeps the brief's fixed URL |
| Search intent | 7.5 | 8.5 | Commercial service intent: each process row now shows problem, trigger and result; there is a cost-type list, five ways to work, and a balanced comparison with "best when". It matches the competitor pattern (see competitor-analysis.md) without copying it |
| Keyword coverage | 7.0 | 8.5 | Secondary terms 15/17 → 17/17 (script). Supporting terms added once each in context. Primary density 0.51% → 0.43%. Five brief terms are covered in substance but not as exact phrases, on purpose (content-changes.md). No volume data to weight them |
| Originality | 8.0 | 8.5 | Text overlap with sibling pages: solutions BPA 2.4%, AWA 5.1%, RPA 2.3%. Unique title, description and H1 across 375 pages. Original sections (five questions, phase gates, ROI method, "not a fit") have no close match among the 9 competitors reviewed |
| Trust & expertise | 5.0 | 6.0 | Approved company facts added. Regulatory sources verified and dated. Illustrations labelled as such. Capped by the lack of client evidence, a named author or reviewer, and published price ranges (owner-dependent, below) |
| Internal linking | 7.0 | 8.5 | 44 unique internal links, 0 broken. Rail no longer links to noindexed `for-*` pages or recruitment products. Four process guides linked in context |
| Conversion | 6.5 | 7.5 | The audit is described the same way everywhere (30 minutes, one process). The closing CTA says what to send and what happens next. Two FAQs answer pre-contact questions. Capped by "Book" with no scheduler and the required phone field (owner items) |
| Technical SEO | 7.5 | 9.0 | Duplicate tables removed (H3s 135 → 105, DOM 3,483 → 3,155). Service and WebPage schema completed. FAQ schema matches visible text. JPEG og image with alt. Build clean. RSC payload is still large (283 KB, site-wide framework behaviour) |
| Mobile experience | 7.5 | 8.0 | Screenshots at 390 and 1024: no overflow, tables as cards, 0 console errors. Mobile bar behaves correctly. Lighthouse mobile accessibility 97, CLS 0. Observed LCP under 1 s (lab). Site-wide contrast and target-size failures remain. No field data |

The original page was already strong: accurate, specific and not thin. Most of the gain comes from removing duplication, fixing one wrong figure and filling the commercial gaps (problem/result, costs, audit clarity). It does not come from adding length.

## Fixed issues

| ID | Status |
|---|---|
| D1–D4 | Fixed |
| C1–C8 | Fixed |
| T1 | Fixed |
| T3 | Fixed |
| S1–S6 | Fixed |
| Fact-check corrections (Green Book wording, DUAA commencement, 4 citation URLs) | Fixed |
| Raw markdown link visible in a FAQ | Fixed |

The full list of what changed is in content-changes.md.

## Remaining issues: need the owner

None of these can be fixed honestly without information only the owner has.

1. **No client evidence for this service (T2).** There are no testimonials, named projects or measured results, and the only case study is a reference design (`caseStudyReady: false`). One real, permission-cleared BPA project, even anonymised with real numbers, would raise trust more than any copy change.
2. **No named author or reviewer.** A visible "reviewed by" with a real person and their role would support expertise. Not added, because no person or role was confirmed.
3. **No price ranges.** The cost section explains what drives cost and what you pay for, but gives no numbers, because inventing them is prohibited. Typical ranges, if the owner confirms them, would help both buyers and conversion.
4. **"Book" with no scheduler.** CTAs say "book", but the form leads to a callback. Either add a scheduler (Calendly, HubSpot or similar) or change the verb site-wide.
5. **The phone field is required** on the shared form. This is likely to reduce submissions. Changing it affects every page and the CRM mapping.
6. **Sign-offs S-7 (ownership terms) and S-9 (support after launch) are false** in `signOff`. The page therefore avoids promising ownership terms or a support window.
7. **Unused images.** `process-phases-1920.webp` and `failure-modes-1920.webp` (and their size variants) are no longer referenced by this page. Delete them, or keep them for other use.

## Remaining issues: site-wide (not changed: outside this page's scope)

1. **Brand spelling:** "Clickmasters" appears about 1,850 times across the site, including `og:site_name`, the shared CTA mascot alt text and other pages. Only the AWA and BPA page copy now say "ClickMasters". Decide on one spelling and change it site-wide in one pass.
2. **Colour contrast:**
   - brand red on white is 4.04:1 (needs 4.5:1 for small text)
   - the contents bar's dark-mode numbers are 3.78:1
   - the FAQ question colour is 3.77:1
   These cause 43 desktop failures on this page alone.
3. **Target size:** 7 shared navigation and footer links are below 24×24 px.
4. **Microsoft Clarity third-party cookies** lower the best-practices score to 78–79.
5. **The contents bar renders its list twice** (desktop and mobile). This is a smaller version of the table duplication fixed here.
6. **Noindexed /solutions/*/for-\* pages** contain unsupported percentage claims (T4). They should be rewritten before anyone re-indexes them.
7. **The AWA cost paragraph** lists "the audit" among paid items, the same wording problem that was fixed on this page. It needs a one-line fix on /services/ai-workflow-automation.

## Unverified

- **Rankings, impressions, CTR:** no Google Search Console access in this session.
- **Search volume and difficulty:** no keyword tool connected (the Ubersuggest connector needs re-authorising), so no volumes or difficulty were used or invented.
- **Competitor research tool:** the competitor set came from web search results, which may not match Google's live results for the user's location.
- **Field Core Web Vitals:** no CrUX data, and PageSpeed Insights quota exhausted. Lighthouse numbers are local lab data.
- **Live schema validation:** needs deployment. The same graph type validated with 0 errors on the AWA page.
- **Form submission:** not tested end to end, to avoid creating a CRM lead.
- **gao.gov:** blocks scripted link checks (403). The citation was confirmed by reading the source.

## Recommendations (in priority order)

1. **Deploy, then validate:** run validator.schema.org and Rich Results Test on the live URL, then request indexing in Search Console.
2. **Watch Search Console for 4–8 weeks:** queries, position and CTR for "business process automation services" and the secondary terms. Use real query data to decide whether any exact-match terms deserve more coverage.
3. **Add one real piece of client proof** for this service (point 1 above), with the client's permission.
4. **Make the owner decisions above:** scheduler or verb, phone field, price ranges, named reviewer.
5. **Fix brand contrast site-wide** (darker brand red for small text). This is the largest remaining accessibility and Lighthouse item.
6. **Choose one brand spelling** and apply it site-wide.
7. **Review the page every 6 months.** The regulatory facts (DUAA, KSeF, the EU late-payment proposal) are date-sensitive. `lastReviewed` drives `dateModified`, so update it only when the content is actually re-checked.
