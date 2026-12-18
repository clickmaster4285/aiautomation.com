# 10 · Quality review

Checked 9 December 2026.

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Clean |
| `next build` (with `--dns-result-order=ipv4first`) | Passed; only the known local ERP revalidation fetch messages |
| Title / OG image in prerendered HTML | Title as in 09; og:image is /images/products/ai-finance-accounting/og.webp |
| Raw `[text](/path)` in visible HTML | 0 (links only in rich fields) |
| Internal links | 20 contextual, all 20 targets prerendered; 5 more in the related grid |
| Words | About 4,730 body + 579 in 12 FAQs (old: 2,750 + 470 in 10) |
| Line endings | LF, as before |
| Placeholders | None |
| Claims about Clickmasters | Process statements only; new ones listed as [CONFIRM] in 08 |
| Third-party facts | Each dated in the copy and listed in 06 |

## SEO score (9 December 2026, after full fact re-verification): 97/100

Scored from the production build by the on-page scorer described in content/seo-content/product-parents-seo-scores-2026-12-09.md. Build and typecheck passed.

```
PASS   5/5  Title length 30–60 chars  [51]
PASS   5/5  Primary keyword in title  [AI finance and accounting automation]
PASS   2/2  Brand in title
PASS   5/5  Meta description 120–160 chars  [152]
PASS   3/3  Primary keyword in meta
PASS   3/3  Exactly one H1  [1]
PASS   4/4  Primary keyword in H1
PASS   4/4  Primary keyword early (hero + intro start)
PASS   3/3  At least 10 H2 sections  [30]
PASS   3/3  Primary keyword in 2+ H2s  [2]
PASS   5/5  Visible words ≥ 3,500  [5628]
PASS   4/4  FAQPage schema with 8+ questions  [12]
PASS   3/3  BreadcrumbList schema
PASS   2/2  Page-type schema (Service/Product/WebPage)
PASS   3/3  Canonical points to this URL  [/products/ai-finance-accounting]
PASS   4/4  Open Graph title, description, 1200px image  [/images/products/ai-finance-accounting/og.webp]
PASS   3/3  All images have alt text  [4 imgs, 0 missing]
PASS   4/4  15+ unique contextual internal links  [20]
PASS   4/4  All link targets built and linked
PASS   2/2  No raw markdown links visible  [0]
PASS   4/4  Readability (Flesch ≥ 45)  [52.2]
PASS   3/3  Primary keyword density 0.2–2.5%  [0.44% (5x)]
PASS   5/5  Unique title, meta and H1 site-wide  [t0 m0 h0]
PASS   3/3  Indexable (no noindex)
PASS   6/6  Copy overlap with sibling parents < 25%  [4.0% vs ai-ecommerce-automation.html]
FAIL   0/3  Primary keyword words in URL slug  [ai-finance-accounting]
PASS   5/5  70%+ of secondary keywords covered  [8/9; missing: types of accounting automation software]
```
