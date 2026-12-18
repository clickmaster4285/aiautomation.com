# 10 · Quality review

Verified on 8 December 2026 against a local production build (`next build`, then `next start -p 3100`).

- The type check and the build both pass.
- The page returns 200, and the title, meta description and H1 match file 08.
- **Structured data:** Organization, WebSite, BreadcrumbList, Service and FAQPage (12 questions).
- **Links:** 74 hrefs checked, 0 non-200.
- **Images:** the four diagrams and the Open Graph image return 200. Heights are synced (1269, 1269, 1127, 910).
- **Screenshots:** no horizontal overflow at 1440 or 390 px. The H1 runs to five lines on mobile.
- The file keeps LF line endings.
- **All 8 industry pages:** /industries/ai-automation-for-{ecommerce, finance-accounting, healthcare, law-firms, saas, real-estate, professional-services, marketing-agencies} and the /industries index all return 200.
