# Performance and SEO audit fixes (7 December 2026)

Branch: `perf-seo-audit-fixes`. Each finding from the external audit was re-checked before any change. The table says what was found, what changed and what was measured.

| Audit finding | Still present? | Change | Measured result |
|---|---|---|---|
| Homepage blank on mobile for 6–10 s | Yes, as a flash: the hero was painted, then hidden again | Hero entrance moved from GSAP to CSS, movement only | Hero never hidden after first paint (0 of 49 samples, all runs) |
| LCP about 9.5 s | Not reproduced locally (2.5 s); 3.9 s on the live site in one throttled run | GSAP removed from the homepage bundle | LCP within noise; not claimed as faster |
| `/solutions` 954 KB | Yes: 977,683 bytes of uncompressed HTML | Icons drawn once as an SVG sprite; unused props no longer serialized | 762,075 bytes (−22%) |
| 182 noindex pages | Yes, all intentional | None. Report below; every page decided A | Unchanged: 182 noindex, 0 in sitemap |
| 1,271 links to noindex pages | 1,273 found | None. Every link retained | Unchanged, verified by re-crawl |

## How it was measured

- **Pages and links:** a crawl of a local production build (`next build && next start`) from the sitemap and every internal link, before and after the changes: 332 pages, all HTTP 200.
- **Speed:** Chrome DevTools Protocol with Lighthouse's default mobile settings applied as real throttling.
  - Device: 412×823 viewport at DPR 2.625.
  - CPU: 4× slower.
  - Network: 150 ms RTT, 1.6 Mbps down, 750 kbps up, cache disabled, fresh profile.
  - Runs: medians of 3 or 5 runs.
  - The *h1 re-hidden* metric samples the heading every 250 ms for 12 s and counts samples where it is not visible after it first was.
- **Limits:** Lighthouse and PageSpeed Insights were not run, so these numbers are not Lighthouse scores. Local timings exclude live server and CDN latency.

## 1. Homepage blank on mobile

**Root cause.** `components/landingPage/Hero.tsx` ran `gsap.from(..., { opacity: 0 })` on the heading, text and buttons in a `useEffect`. The server sends the hero fully visible, and the browser paints it. Once JavaScript loads and React hydrates, GSAP sets those elements to `opacity: 0` and fades them back in.

On a throttled phone, hydration happens seconds after first paint, so visitors saw the hero, then a blank area, then the hero again. The live site showed the h1 below 0.5 opacity at about 6 s. The loader was not the cause. `ErpPageEdits` hides `<main>` only on client-side navigations to edited paths, for at most 1.5 s, so it was not the cause either.

**Fix.**
- The entrance animation is now CSS (`.hero-title` and `.hero-meta` in `app/globals.css`). It starts with the first paint and only moves the content up into place. It never changes opacity, so the content is readable at every moment, with or without JavaScript.
- Timings and easing match the old animation. The animation is turned off for `prefers-reduced-motion`.
- The `gsap` import is gone from the hero. GSAP was used nowhere else on the homepage, so its 83 KB chunk (32 KB transferred) is no longer downloaded. The package is still installed.

**Result** (homepage, local production build, 3 runs):

| | Before | After |
|---|---|---|
| h1 hidden again after first paint | 1–3 of 49 samples | 0 of 49 in every run |
| FCP = LCP (median) | 2,548 ms | 2,436 ms |
| JS requests | 17 | 16 |
| JS transferred | 623.3 KB | 595.2 KB |
| JS decoded | 1,870.7 KB | 1,801.7 KB |

## 2. LCP

- **The LCP element:** on mobile it is the hero subheading `<p class="hero-meta">`, i.e. text, because the hero image is `hidden md:flex` on phones. On desktop the image keeps `priority` and `fetchPriority="high"` and is not lazy-loaded.
- **Measurements:** FCP and LCP happen in the same frame (2.4–2.5 s locally, 3.9 s live in one run). Nothing paints late; the whole first paint waits on the HTML and the render-blocking CSS.
- **Not claimed as faster:** the 112 ms difference is within run-to-run noise.
- **Not reproduced:** the audit's 9.5 s figure; it was probably measured with simulated throttling or under different server conditions.
- **Left unchanged:** analytics (GTM, gtag and Clarity, about 1 MB of the 1.8 MB of homepage JS, all `afterInteractive`), because they do not block first paint.

## 3. `/solutions` size

**What the 954 KB is:** the HTML document, uncompressed. The live page and the local build were both 977,683 bytes; the page transfers 56 KB with compression. The size came from two places:

1. **Icons.** The hub shows over 200 cards, each with a full inline Lucide SVG for its icon and another for its arrow. That added up to 274,743 bytes of SVG markup.
2. **Serialized data.** `app/solutions/layout.tsx` passed the full solution link index (206 entries) as a prop to the client component `SolutionContextLinks`, which never used it. Client props are serialized into the page payload, so every `/solutions` page carried it.

**Fix.**
- `app/solutions/page.tsx` defines each icon once as an SVG `<symbol>`, and each card draws it with `<use>`. The shape, size and colour are unchanged, including the hover colour; the sprite icons were compared against the live site at 1440 px and 390 px wide.
- `SolutionContextLinks` now takes no props.
- No content, cards or links were removed.

| `/solutions` | Before | After |
|---|---|---|
| HTML, uncompressed | 977,683 B | 762,075 B (−22%) |
| HTML, transferred | 56.2 KB | 53.4 KB |
| Inline SVG | 274,743 B | 107,802 B |
| RSC payload | 430,741 B | 380,621 B |
| FCP, median | 3,048 ms (3 runs) | 3,356 ms (5 runs: 2,996–3,956) |

The FCP difference is within noise; the measured improvement is in bytes. Every other `/solutions/*` page is about 31 KB smaller because the unused index is gone; for example, `/solutions/crm-automation` went from 238,100 to 206,831 bytes.

A further option was not applied. Moving the cards' repeated utility classes into a component class would save more bytes, but it changes the CSS cascade (`eyebrow` and `text-brand` sizes and colours), so it needs a visual review first.

## 4. The 182 noindex pages

Full list: [noindex-pages.csv](noindex-pages.csv), one row per page with URL, type, robots, canonical, sitemap status, inbound links, title, H1, word count, purpose, uniqueness, decision and rationale.

- **What they are:** all 182 are `/solutions/<service>/for-<industry>` pages, covering 14 services and 13 industries.
- **Technical state:** every page has robots `noindex, follow`, a self-referencing canonical, HTTP 200, and is excluded from the sitemap (`app/sitemap_utils.ts`).
- **Why they are noindex:** this is the existing policy in `lib/solution-indexing.ts`. Pages for the same industry share about 80% of their text (measured 2026-11-26).

**Decision for all 182: A, remain noindex, follow.**
- They are live and deliberately linked, so they are not C (consolidate) or D (redirect or remove).
- Each becomes **B** (indexable) once it is rewritten for its own service and industry. After that, add its path to `REINDEXED_FOR_INDUSTRY_PAGES`, and the sitemap picks it up automatically.

Suggested rewrite order, by industries with the most links from indexable pages (the CSV's `rewrite_priority_rank_of_industry` column):

| Rank | Industry | Links from indexable pages |
|---|---|---|
| 1 | ecommerce | 51 |
| 2 | accounting firms | 46 |
| 3 | law firms | 45 |
| 4 | healthcare | 44 |
| 5 | real estate | 40 |
| 6 | logistics | 36 |
| 7 | saas | 35 |
| 8 | construction | 34 |
| 9 | education | 34 |
| 10 | insurance | 31 |
| 11 | manufacturing | 30 |
| 12 | restaurants | 28 |
| 13 | retail | 28 |

No page was indexed or removed.

## 5. Internal links to noindex pages

Full list: [links-to-noindex-pages.csv](links-to-noindex-pages.csv), with source, source type, destination, anchor, location, section heading, occurrences and purpose.

There are 1,273 occurrences (the audit counted 1,271) across 1,238 unique source-to-destination pairs. All are in `<main>`, none are in the navigation or footer, and none point to a broken page. Each page receives at least 2 inbound links, with a median of 4 and a maximum of 21.

| Source | Links | Purpose |
|---|---|---|
| Other for-industry pages | 791 | Same industry, other service |
| Service hubs `/solutions/<service>` | 203 | "By industry" cards |
| `/solutions` hub | 182 | Directory card for each page |
| `/products/*` | 35 | Contextual links in copy |
| `/industries/*` | 35 | "Solutions for this industry" cards |
| `/services/*` | 24 | Related-solution cards |
| with-platform pages | 3 | Contextual links |

Of these, 482 come from indexable pages.

**Links updated: 0. Removed: 0. Retained: 1,273.**
- Every link is relevant and helps visitors reach the page for their industry.
- `noindex, follow` lets search engines follow the links, so they waste no link equity.
- Redirecting them all to one generic page would hurt visitors.

When a page is rewritten and re-indexed, these links begin to count towards it with no change needed.

## Validation

- **Build:** `next build` passed (exit 0), and so did `tsc --noEmit`. ESLint passed on the changed files.
- **Re-crawl:** comparing before and after across all 332 pages showed **0 differences** in status, robots, canonical, title, H1, sitemap membership, or link targets and anchors.
- **Homepage:** title, canonical (`https://clickmastersaiautomation.com`), Organization and WebSite JSON-LD, and a single H1 are unchanged. FAQ schema (FAQPage) lives on the service and solution pages, for example 12 questions on `/services/ai-chatbots`, and was not touched.

## Remaining issues (not changed)

1. **Third-party JS:** GTM, gtag and Clarity are about 1 MB of decoded JS on every page. Review the GTM tags before changing anything.
2. **Live server response:** measured live FCP is about 1.3 s slower than the local build. Check server and CDN caching for HTML.
3. **framer-motion:** used in 54 files. Moving to `LazyMotion` with `m` components would shrink shared JS but touches many files.
4. **`/solutions` class extraction:** see section 3; it needs a visual review.
5. **Unused file:** `lib/solution-link-index.ts` is no longer imported and can be deleted after a check.
6. **Favicon:** the favicon is the 65 KB `logo.png`. A small `.ico` or `.png` would be lighter.
7. **The for-industry pages:** these 182 pages need rewriting before re-indexing (section 4).
