# 10 · Quality review

Verified on 8 December 2026 against a local production build (`next build`, then `next start -p 3100`).

- The type check and the build both pass, with only the known local fetch warnings.
- The page returns 200, and the title, meta description and H1 match file 08.
- **Structured data:** Organization, WebSite, BreadcrumbList, Service and FAQPage (12 questions) are all present.
- **Links:** 75 hrefs checked, 0 non-200.
- **Images:** the four diagrams and the Open Graph image all return 200. Heights are synced (1269, 1235, 1127, 910).
- **Screenshots:** at 1440 and 390 px there is no horizontal overflow. The H1 runs to five lines on mobile.
- The file keeps its CRLF line endings.
- /industries/ai-automation-for-marketing-agencies still renders the legacy layout and returns 200.
- **Known quirk (not changed):** the "Solutions for this industry" cards that the route adds below the page come from the law firms and accounting firms segments in lib/link-graph.ts (for example "AI Chatbots for Law Firms"). See file 05.
