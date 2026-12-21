# Blog: feature request management automation (21 Dec 2026)

Status: implemented locally, not deployed, not live. The article, index, blog.md, images and diagram script were committed outside this session in fc62f22 (21 Dec, mid-session); this research folder (except 10-images.md) is uncommitted.

- URL: /blog/feature-request-management-automation (the brief proposed product-feedback-analysis-automation; renamed before publication with the owner's go-ahead, no redirect needed)
- File: content/blog/feature-request-management-automation.ts (export `featureRequestManagementAutomation`)
- Registered in content/blog/index.ts and content/seo-content/blog.md
- Diagram: scripts/content-images/pages/blog-feature-request-management-automation.mjs. Output in public/images/blog/feature-request-management-automation/ (workflow 1920x2631, plus og)
- Services supported: /services/data-and-integration, /services/custom-ai-development, /services/ai-reporting-automation
- Category: Data and Integration

## Metadata
- Title: "Feature Request Management Automation | Clickmasters" (52)
- H1: "Feature Request Management Automation: From Feedback to Roadmap" (63). The brief's H1 is 82 characters, over the 70 limit, and leads with the sentiment-intent phrase (see 03).
- Meta description: 140 characters. 9 FAQs.

## Checks (21 Dec 2026)
- tsc and eslint clean; next build (ipv4first) exit 0
- SEO score (scripts/seo/score-all-pages.mjs): 100. Neighbours unchanged: health score and triage posts 100, custom AI and AI reporting services 100, data and integration 97 (as before)
- Flesch 53.6 (article element); overlap with closest posts 0.2% at most
- 17 contextual internal links to 14 unique pages, plus related cards; every href on the page returned 200 locally; all targets are live pages
- 11 inline external sources, quotes rechecked with curl
- Self canonical, OG image, BlogPosting (author Amjad Khan), BreadcrumbList, FAQPage; one H1; in sitemap_blogs.xml; listed on /blog
- Headless Chrome over CDP at 390/820/1440: no horizontal overflow, 12/12 tables in scroll containers, diagram loads, 0 console errors

## Inbound links
None added (brief: do not modify service pages or other articles). Candidates: support-ticket-triage-automation (Feature request row), saas-customer-health-score, /industries/ai-automation-for-saas (product data section), the three service pages.

## Open
- Not deployed; the live route is not verified. No indexing is claimed.
- Keyword metrics unavailable (Ubersuggest not connected).
- The slug was renamed after fc62f22. The old file paths in that commit are now moved files in the working tree.
- FAQPage schema follows the site convention; Google shows FAQ rich results only for authoritative government and health sites, so expect no FAQ rich result.
