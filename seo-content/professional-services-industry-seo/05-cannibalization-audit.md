# 05 · Cannibalization audit

Checked 8 December 2026 with a grep for "professional services", "professional-services", "consult", "recruit" and "PSA" across content/ and lib/.

| Page | Covers | Decision |
|---|---|---|
| /industries/ai-automation-for-professional-services (this page) | Services firms as an industry | Owns "AI automation for professional services (firms)", professional services automation, consultancy, engineering/architecture, MSP and recruitment agency automation. |
| /industries/ai-automation-for-finance-accounting | Accounting firms | Keeps accounting firm terms. This page links there. |
| /industries/ai-automation-for-law-firms | Law firms | Keeps law firm terms. This page links there. |
| /industries/ai-automation-for-marketing-agencies | Marketing agencies (to be rewritten next) | Keeps agency terms. The old version of this page mentioned "agencies" in its audience; that wording is gone. |
| /products/ai-hr-recruitment/* | Recruitment and HR software | Keeps the recruitment software terms. This page covers agency admin only and links to them. |
| /solutions/document-automation | Document generation, including proposals and engagement letters | Keeps document automation. Its worked example is a 20-person firm's proposals and engagement letters; this page's worked example is a consultancy's starts and billing, so the two don't repeat each other. |
| /solutions/invoice-automation, /solutions/business-process-automation, /solutions/reporting-automation | Generic hubs | Keep their terms. This page links to each. |
| /products/industry-specific-ai-automation | Sector product hub | Mentions professional services only in passing. There's no professional services product child and no PSA product page. |
| /solutions/*/for-* pages | Segments | There is no for-professional-services segment. The noindexed for-accounting-firms and for-law-firms pages list this page as a related industry. |

## lib/link-graph.ts

This page appears in two SEGMENTS: 'accounting-firms' and 'law-firms', as a second industry after the sector page. **No change was made.** The entries only add this page as a related industry for those segments' solution pages, and they don't compete for terms.

A separate 'professional-services' segment would have no /solutions/*/for-professional-services pages behind it. Adding one would also change the "Solutions for this industry" cards. Those cards currently show the law and accounting for-pages, such as "AI Chatbots for Law Firms". That's acceptable but not ideal; review it if for-professional-services pages are ever created.
