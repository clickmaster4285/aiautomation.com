# 10 · Quality review

Checked on a local production build (`next build && next start -p 3100`) on 8 December 2026.

| Check | Result |
|---|---|
| TypeScript (`tsc --noEmit`) | Pass |
| `next build` | Pass (only the known local ERP fetch warnings) |
| Page status | 200 |
| Title, meta description, H1 | As in file 08 |
| Structured data | Organization, WebSite, BreadcrumbList, Service, FAQPage (12 questions) |
| Links | 76 checked, 0 non-200 |
| Open Graph image | `og:image` points to /images/products/ai-customer-support/og.webp; the file returns 200 |
| Screenshots | 1440 px and 390 px; no horizontal overflow |
| H1 on mobile | First version took six lines at 390 px; shortened to four lines and rebuilt |
| Line endings | CRLF kept |
| Words | About 4,430 in the body (a little over the 4,200 target) plus 688 in 12 FAQs; old page about 2,075 plus 476 |
| FAQ answers | No links |

## Template finding

The finding is the same as on /products/ai-sales-crm. The product template has no figures inside sections and does not render `hero.image`. The hero image is used only for Open Graph and Twitter. So this page has an Open Graph image and no diagrams. Adding optional figures to `extras`, `spotlight` or `explainer` would be a shared template change for all 11 product pages.
