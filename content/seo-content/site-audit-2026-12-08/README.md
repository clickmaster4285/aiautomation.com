# Whole-site SEO audit (8 December 2026)

Branch: `perf-seo-audit-fixes`. I crawled a local production build (`next build && next start`) starting from `/sitemap.xml` and following every internal link. I crawled the site before the fixes and again after them.

## Result

| Check | Before | After |
|---|---|---|
| Indexable pages (sitemap) | 150, all HTTP 200 | 150, all HTTP 200 |
| Pages linked internally but missing from the sitemap | 0 | 0 |
| Broken internal links | 0 | 0 |
| Images and Open Graph images (724 files) | all 200 | all 200 |
| Titles: missing, duplicate, over 60 characters | 0 / 0 / 1 | 0 / 0 / 1 (set in the CMS, see below) |
| Meta descriptions: missing, duplicate, outside 70–160 characters | 0 / 0 / 0 | 0 / 0 / 0 |
| Canonical tags: missing or pointing elsewhere | 0 | 0 |
| H1 problems (missing, several or duplicated across pages) | 0 | 0 |
| Pages without H2s | 0 | 0 |
| Structured data parse errors | 0 | 0 |
| Pages with visible FAQs but no FAQPage markup | 2 (blog posts) | 0 |
| Title brand suffix not "\| Clickmasters" | 5 | 1 (CMS) |
| Orphan pages (no internal links in) | 0 | 0 |
| noindex pages in the sitemap | 0 | 0 |
| Unapproved claims on indexed pages | 22 pages | 0 |
| Unapproved claims on noindex pages | 182 pages | 0 |

On the crawler's technical checklist, the average is 100.0 for 149 pages. The remaining page, `/services/ai-reporting-automation`, scores 97 because of its title.

These are technical scores from this audit's checklist (scripts in the session scratchpad). They are not Lighthouse scores. The content scores out of 100 for the rewritten pages are in each page's SEO package, file 02 or the README.

Other checks that passed:
- `robots.txt` blocks only `/admin`, `/api` and `/login`.
- Unknown URLs return 404, and trailing slashes redirect with a 308.
- Every page has a viewport tag, an html `lang` attribute, `og:title`, an absolute `og:image` and `twitter:card`.
- No page's HTML is over 500 KB.

## Fixed

1. **Unapproved claims on the 21 indexed with-platform solution pages** (`content/Solutions/*/with-*.ts`):
   - These stats were replaced: "100% Ownership Guaranteed", "30 min Audit Call" and "1st Highest-Return Workflow First".
   - The replacements are the process statements the rewritten pages already make: built in your accounts, one workflow first, staged rollout with human review.
   - The sentence "Most of the rescue projects we take on…" was removed from 20 of these pages.
   - The "30 minutes" call length was removed from the call to action on one page.
2. **The same stats and call length on the 182 noindex for-industry pages** (`content/Solutions/*/for-*.ts`). These pages are hidden from search but still public.
3. **Testimonials on `/platforms`** (`app/platforms/page.tsx`):
   - Removed two unattributed testimonials ("Sarah Johnson, TechFlow Solutions: 20+ hours per week" and "Michael Chen, GrowthStack: 40% less time").
   - Replaced the four "Built for production" cards. They had made unsupported claims ("enterprise-grade security… compliance standards", "version control"). They now state the commitments the platform pages make.
   - "5000+ app integrations" is now "Thousands of app connectors", because sources disagree on the number. Airtable's "Real-time sync" is now "API and sync connections".
4. **FAQ structured data on blog posts** (`app/blog/[slug]/page.tsx`). The FAQs shown on each post are now in the page's structured data, with markdown links reduced to plain text.
5. **Title suffixes changed to "| Clickmasters"** on `/about` (now "About Our AI Automation Agency"), `/free-automation-audit`, `/terms-conditions` and `/services/ai-automation`.

## Not changed: needs you

- **`/services/ai-reporting-automation` title.** The page shows "AI Reporting Automation Services | Automated Business Reports" (61 characters, no brand). The code says "AI Reporting Automation Services | Clickmasters". The shown title comes from a page edit in the CMS/ERP, so it has to be changed there.
- **Content not yet rewritten.** These groups pass every technical check but haven't had the content rewrite and scoring the other groups got:
  - the 11 `/products` parent pages and their 59 child pages
  - the 21 with-platform solution pages (about 1,850 words each, generated from one template)
  - the two blog posts
- **noindex for-industry pages.** The 182 pages are no longer linked from any indexed page and stay noindex, as decided on 7 December.
- **Port 3000.** The local error you saw on port 3000 came from the browser cache. Both this project and `D:\blockchain tech` use port 3000, and the browser mixed up their files. It isn't a site problem.
