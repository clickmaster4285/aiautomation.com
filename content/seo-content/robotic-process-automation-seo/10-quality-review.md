# 10 · Quality review

Verified 11 December 2026 on a local production build (`next build` into `.next/score`, `next start -p 3108`).

## Checks

- Production build and type check pass (only the known local IPv6 fetch noise in the log).
- ESLint: content file clean; image script has one existing warning shared by all image scripts.
- Page returns 200. One H1. Title, meta, canonical, Open Graph and Twitter title as in file 08; no robots noindex.
- JSON-LD: Organization, WebSite, BreadcrumbList, Service, FAQPage (15 questions, identical to the visible FAQs). No Product schema, ratings, reviews or offers. Google has shown no FAQ rich results for any site since 7 May 2026, so the markup has no rich-result effect.
- 88 unique internal hrefs and image URLs on the rendered page: 0 non-200.
- Images: alt text on all; diagrams unchanged (heights 1117, 1321, 1127, 1011); OG image regenerated.
- Hero form (shared `ProductLeadForm`, unchanged): name, email and phone `required`, error shown with `role="alert"`, sending and sent states. **Not submitted**, to avoid sending a real enquiry.
- Copy overlap (8-word shingles): 10.6% business process automation, 10.5% AI workflow automation, 10.3% data and integration, 9.9% AI automation, 8.7–8.8% IPA and IDP products; mostly shared navigation and footer.
- File keeps BOM and LF line endings.

## Scripted SEO score (`seo-score-svc.mjs`)

| | 5 Dec version | 11 Dec revision |
|---|---|---|
| Total | 87/100 | **97/100** |
| Primary keyword in title | fail | pass |
| Secondary keywords covered | 4/9 | 10/10 |
| Readability (Flesch) | 57.6 | 59.6 |
| Primary keyword words in URL slug | fail | fail (URL must not change) |

## Not done

- No visual check at 1440 and 390 px in this session. The new five-column tables use the existing mobile-card layout, so no horizontal overflow is expected, but they are long on phones.
- Carousel: the only animated element is the marquee strip, which was not changed.
- No Search Console change is claimed; it needs deployment and a recrawl.
