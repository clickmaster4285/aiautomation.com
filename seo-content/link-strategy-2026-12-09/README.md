# Internal and external link audit (9 December 2026)

Branch: `seo/internal-external-link-optimization`. I crawled a local production build (`next build`, then `next start -p 3100`) twice: once before any change and once after. Each crawl starts from `/sitemap.xml` and follows every internal link.

Scripts:
- `scripts/seo/crawl-links.mjs`: crawls the build.
- `scripts/seo/link-report.mjs`: computes the counts.
- `scripts/seo/cluster-links.mjs`: checks the topic clusters.

The raw results are in `data/`.

Re-run with:

```
node scripts/seo/crawl-links.mjs http://127.0.0.1:3100 crawl.json
node scripts/seo/link-report.mjs crawl.json out
node scripts/seo/cluster-links.mjs crawl.json clusters.json
```

## How links are counted

The crawler records three kinds of internal link:
- **All:** every internal link, including the header and footer.
- **Body:** inside `<main>`. Header and footer links are excluded.
- **Contextual:** inside a paragraph, list item or table cell in the body. List items that hold only a short link, such as breadcrumbs or nav lists, don't count.

## Results

| Check | Before | After |
|---|---|---|
| Pages crawled (all in the sitemap, all HTTP 200, all indexable) | 150 | 150 |
| Internal link instances: all / body / contextual | 22,078 / 4,078 / 2,145 | 22,193 / 4,193 / 2,148 |
| Unique internal page-to-page links | 10,527 | 10,537 |
| Orphan pages (no internal links in) | 0 | 0 |
| Pages with no body links in | 3 (`/products`, `/privacy-policy`, `/terms-conditions`) | 2 (`/privacy-policy`, `/terms-conditions`) |
| Broken internal links / redirecting internal links | 0 / 0 | 0 / 0 |
| Internal links with nofollow | 0 | 0 |
| Indexed pages linking to noindex pages | 0 | 0 |
| Canonical tags missing or pointing elsewhere | 0 | 0 |
| Sitemap URLs not returning 200, or noindex | 0 | 0 |
| Deepest page (clicks from the home page) | 2 | 2 |
| Cluster links missing: supporting page → pillar | 21 of 113 | 6 of 113 |
| Cluster links missing: pillar → supporting page | 15 of 113 | 13 of 113 |
| Unique external links | 14 | 59 |
| SEO score of the six re-verified product parents | 97, 100, 100, 97, 97, 97 | unchanged |

The link counts rose only slightly on purpose. The site was already densely linked: every page is within 2 clicks of the home page, and none are orphans. The work went into links that were missing between pages on the same topic, not into raising totals.

## What changed

1. **Product child pages link up to their solution topic.**
   - `PRODUCT_SOLUTION_HUB` in `lib/link-graph.ts` maps 36 product pages to the `/solutions/<topic>` page that already lists them, so each link now runs both ways.
   - The cards appear next to the existing service cards. The heading is "The Service and Solution Behind It", or "The Solution Behind It" when there's no service card.
   - These gaps are now fixed:
     - the five marketing products → `/solutions/marketing-automation`;
     - the five document products → `/solutions/document-automation`;
     - customer service automation → `/solutions/customer-support-automation`;
     - AI sales assistant → `/solutions/sales-automation`.
   - Contract analysis was added to the document automation topic, because contract analysis is document AI work.
   - Products with no matching solution topic (most HR, expense and general pages) get no card rather than a forced one.
2. **"Products" added to every product breadcrumb.**
   - The trail was "Home / AI Sales CRM / AI CRM Software", which skipped a level of the URL. It's now "Home / Products / AI Sales CRM / AI CRM Software".
   - The BreadcrumbList structured data matches.
   - `/products` went from 0 body links to 70.
   - The change is made once in `components/products/ProductPage.tsx`, not in 70 files.
3. **The case study links to the services it used.**
   - Its closing line "AI voice agents · AI lead generation · AI chatbots" was plain text. Those three are now links to their service pages.
   - "AI voice agents for construction and trades" stays plain text: its only page is a noindex for-industry page (decision of 7 December).
4. **`/services/ai-automation` and the two closest general product pages link both ways.** These are "AI automation solutions" and "enterprise AI automation solutions", added in `SERVICE_PRODUCT_LINKS`.
5. **Source lists on the six re-verified product parent pages.**
   - 48 links to primary sources (45 unique URLs), in `content/products/sources.ts`, shown as a numbered "Sources" list after the FAQ.
   - Each backs a fact the page states, and each was opened today to confirm it loads and shows that fact.
   - They open in a new tab with `rel="noopener noreferrer"`, as the blog's citations already do. They stay followed, because they are editorial citations, not paid or user-submitted links.

## External links audit

| Link | Where | Finding |
|---|---|---|
| 13 links to Zapier, Make and n8n docs and pricing | `/blog/n8n-vs-zapier-vs-make` | All have `noopener noreferrer`; all point to official documentation. Kept. |
| `https://clickmasters.pk/` | Footer, every page | Sitewide followed link to the parent agency site. Links between sites with the same owner are normal. Kept. If you ever want to limit sitewide links between the two sites, this one could move to `/about`. |
| 45 new source URLs | Six product parent pages | All loaded and showed the cited fact (two web-fetch checks, 9 December 2026). |

**Not added, because the site blocks automated checks.** Please open these by hand. Any that work can be added to `content/products/sources.ts`.

| Source | URL | Fetch result |
|---|---|---|
| EU AI Act, Regulation (EU) 2024/1689 | https://eur-lex.europa.eu/eli/reg/2024/1689/oj | HTTP 202, empty (bot challenge) |
| Regulation (EU) 2026/1744 | https://eur-lex.europa.eu/eli/reg/2026/1744/oj | HTTP 202, empty |
| GDPR, Regulation (EU) 2016/679 | https://eur-lex.europa.eu/eli/reg/2016/679/oj | HTTP 202, empty |
| Directive (EU) 2024/825 | https://eur-lex.europa.eu/eli/dir/2024/825/oj | HTTP 202, empty |
| GPSR, Regulation (EU) 2023/988 | https://eur-lex.europa.eu/eli/reg/2023/988/oj | HTTP 202, empty |
| 45 CFR 164.502 | https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.502 | Redirected to an unblock page |
| Gartner, 18 Nov 2025 (finance AI adoption) | https://www.gartner.com/en/newsroom/press-releases/2025-11-18-gartner-survey-shows-finance-ai-adoption-remains-steady-in-2025 | HTTP 403 |

The two DOI links (NEJM AI and the Journal of Empirical Legal Studies) were used. doi.org redirected correctly to the right article pages; only the publishers block automated readers. The figures were checked earlier on PubMed and Crossref.

## Not changed, and why

- **No body links added to `/contact`, `/blog` or `/case-studies`.** Every page links to them from the nav and footer. The blog posts and the case study themselves have 10–30 body links each. Adding text links just to raise counts would be the link inflation this task rules out.
- **Remaining cluster gaps are acceptable:**
  - Four general product pages (`ai-automation-tools-for-businesses`, `ai-powered-business-software`, `intelligent-business-automation`, `ai-integration-services`) don't link to `/services/ai-automation`. They link to a closer service instead: strategy and advisory, custom AI development, or data and integration.
  - Service pages don't link to every with-platform page. Their solution hub already does.
  - `/services/ai-workflow-automation` and `/services/business-process-automation` don't link to the `/products/ai-workflow-business-process-automation` parent. They link to all its child pages, and those now link up to `/products` and the parent through the breadcrumb.
- **No source links on the other 64 product pages, or on service, solution, industry or platform pages.** Their facts haven't been re-checked on primary sources yet. Some cite Gartner figures that couldn't be opened: the workflow product parent, `ai-sales-crm`, `ai-customer-support` and several `/solutions` pages. Add sources to each page when it is rewritten and its 06 file exists.
- **No URL changes.**

## Next steps

1. Open the 7 blocked sources above by hand, and add any that work.
2. Give every rewritten page a source list from its 06 file. The child product rewrites are next.
3. Change the `/services/ai-reporting-automation` title in the CMS (see the 8 December audit).
4. Backlinks: see `backlink-plan.md`.
