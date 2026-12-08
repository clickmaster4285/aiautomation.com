# 10 · Quality review

Verified 8 December 2026 on a local production build (`next build`, `next start -p 3100`).

- Type check and build pass (only the known local fetch warnings).
- Page returns 200; title, meta and H1 as in file 08.
- JSON-LD: Organization, WebSite, BreadcrumbList, Service, FAQPage (12 questions).
- 75 hrefs checked, 0 non-200.
- Four diagrams and the Open Graph image return 200; heights synced (1269, 1167, 1127, 910).
- Screenshots at 1440 and 390 px: no horizontal overflow. H1 runs to six lines on mobile.
- File keeps CRLF line endings. /industries/ai-automation-for-professional-services still renders the legacy layout.
