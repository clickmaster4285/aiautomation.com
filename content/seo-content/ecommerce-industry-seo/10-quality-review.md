# 10 · Quality review

Verified 11 December 2026 on a local production build (`next build` into `.next/score`, `next start -p 3109`).

- Build and type check pass (only the known local IPv6 fetch noise). ESLint on the content file: clean.
- Page returns 200; one H1; title, meta, canonical and Twitter title as in file 08; no robots noindex.
- JSON-LD: Organization, WebSite, BreadcrumbList, Service, FAQPage (13 questions, identical to the visible FAQs). No Product schema, ratings or reviews.
- 88 internal hrefs and image URLs: 0 non-200. 20 section-navigation anchors: all present.
- External source links: commission.europa.eu, europa.eu (Your Europe), eur-lex (GPSR), legislation.gov.uk (3), pcisecuritystandards.org and support.google.com return 200 to curl. ftc.gov (mail order guide, CAN-SPAM guide) and baymard.com reject curl but load in a browser-style fetch. The FTC reviews rule page originally researched was a real 404 and was replaced with the FTC's Q&A page for the rule (200).
- Diagrams unchanged (heights 1269, 1269, 1127, 910); OG image regenerated with the new subtitle.
- Hero form (shared component, unchanged): name, email and phone required, error message with `role="alert"`, sent state. Not submitted.
- Content file keeps CRLF line endings.
- Copy overlap (8-word shingles): 10.6–11.6% against the e-commerce product hub, its order processing, software and inventory children, and the customer support and marketing automation solutions; mostly shared site chrome.

## Scripted SEO score (`seo-score-ind.mjs`)

| | 8 Dec version | 11 Dec revision |
|---|---|---|
| Total | 95/100 | **100/100** |
| Secondary keywords covered | 4/7 (fail) | 8/8 |
| Readability (Flesch) | 50.2 | 52.3 |
| Visible words | 5,543 | 7,330 |
| Unique internal links in copy | 16 | 17 |
| FAQs | 12 | 13 |

## Not done

- No visual check at desktop and mobile widths in this session. The new five-column tables use the existing mobile-card layout; check them at 390 px.
- No Search Console change is claimed; it needs deployment and a recrawl.
