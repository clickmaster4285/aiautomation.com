# Site audit, 11 Dec 2026: keyword and competitor verification

**This is a read-only audit. No page content was changed.** Every recommendation waits for approval.

## Scope

**Pages audited in full (97).** These are all the indexable pages rewritten in the SEO programme from 5 to 11 Dec 2026, each with a package in `content/seo-content/`:
- 15 service pages
- 14 solution hubs
- 8 industry pages
- 6 platform pages
- 11 product hubs
- 42 product child pages
- /about

**How they were identified.** Git history of each package, cross-checked against the current production build. See `01-inventory.md`.

**Pages covered by automated checks only.** These were not rewritten in the programme and have no package, so they got the keyword, duplication and cannibalization checks but not competitor verification:
- 17 older product child pages
- 21 /solutions/*/with-* pages
- 2 blog posts
- hub and utility pages

The record does not show whether their content was AI-generated in an earlier session.

**Pages excluded.** The 182 noindexed /solutions/*/for-* pages, because they cannot rank.

## Method

1. Built the site (346 routes) and parsed every rendered HTML page. For each page I extracted:
   - title, meta description and keywords
   - H1, H2 and H3 headings
   - body text and FAQ schema
   - image and share-image alt text
   - internal links
2. Checked the primary keyword's placement and the use of each declared secondary keyword with exact-phrase matching.
3. Measured keyword density, repeated phrases, identical paragraphs, duplicate FAQs and text overlap between pages (8-word shingles).
4. Competitor verification. 80 pages were checked fresh by search plus fetching competitor pages. The other 17 were re-researched the same day during their rewrites.
5. Judged cannibalization by hand from keyword, title and H1 collisions.

**Honesty notes**
- The search tool gives US results and is not Google rank.
- **No search volumes, rankings or difficulty exist in this audit.** Ubersuggest needs sign-in at claude.ai → Settings → Connectors.
- Some competitor sites blocked fetching, and those judgements are marked as weaker evidence.
- Nothing here assumes earlier SEO work succeeded. Without Search Console data, we cannot tell whether any page ranks today.

## Files

| File | Content |
|---|---|
| 01-inventory.md | Every page, its package, commit dates and uncommitted status |
| 02-keyword-verification.md | Keyword placement table (title, meta, H1, H2, intro, FAQs, alt, density) |
| 03-missing-keywords.md | Declared-but-unused keywords and terms seen in competitor results |
| 04-competitor-comparison.md | Cross-site competitor findings and method |
| 05-cannibalization.md | Overlapping pages, risk level and fix |
| 06-content-quality-and-duplication.md | Structure, repetition, duplicate paragraphs and FAQs, overlap |
| 07-page-reports.md | The 14-field report for each of the 97 pages |
| 08-priority-and-content-gaps.md | High, Medium and Low priority list with the main gap |
| competitor-verification/ | Raw competitor notes for 80 pages |

## Key findings

1. **Cannibalization: two real collisions, both fixed on 11 Dec 2026.** The first draft listed four high-risk pairs. A search check on each pair showed:
   - **Finance: real, fixed.** The industry page and the product hub returned the same results. The industry page now targets "AI automation for accounting firms".
   - **Ecommerce: real, fixed.** The industry page and the product hub returned the same results. The hub now targets "AI product data and catalog automation".
   - **Agent development: not a collision.** The service page and the product page get different results (agency pages vs how-to guides).
   - **IDP vs document processing: not a collision.** Definitions vs tool lists.

   Seven medium clusters remain: workflow, customer support, voice, agents, marketing, reporting and healthcare.
2. **Many head terms are informational or listicle SERPs.** Our pages are deep, but they often lack the sections searchers expect:
   - "what is / how it works"
   - "types of"
   - "benefits"
   - "AI vs traditional"
   - "how to choose / tools"
3. **About 30% of declared secondary keywords are not used on the page** (292 of 982), mostly "agency", "company" and "hire" variants. Either work them in or drop them from the list.
4. **No keyword stuffing by density.** Three pages repeat a stock phrase 14–20 times:
   - GoHighLevel and HubSpot: "what to watch for"
   - shopping assistant: "an ai shopping assistant"
5. **The 21 with-* solution pages are near-duplicates of each other** (69–74% overlap) and were never rewritten. Recommend noindexing them until rewritten.
6. **Proof is missing site-wide.** Case studies, results, prices and timelines need owner-confirmed facts. We cannot write these.

## Priority counts

High 8 · Medium 46 · Low 43 (after the two fixes and the two corrections above). See `08-priority-and-content-gaps.md`.
