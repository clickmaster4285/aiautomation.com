# 10 · Quality review

Checked 9 December 2026.

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Clean |
| `next build` | **Pending** (run once for all five parent rewrites) |
| Title / OG image in prerendered HTML | Pending build |
| Links in plain-text fields or FAQs | 0 (checked by importing the content file) |
| Internal links | 21 contextual, every href listed in `internalLinks` and every listed href used; targets exist in content/Industries, content/Solutions, content/services and the product registry; prerender check pending build |
| Words | About 4,400 body + 552 in 12 FAQs (old: 2,070 + 321 in 6) |
| Line endings | LF, as before |
| Claims about Clickmasters | Process statements only; new ones listed as [CONFIRM] in 08 |
| Third-party facts | Each dated in the copy and listed in 06 |

## Build check (9 December 2026, combined build)

`npx tsc --noEmit` clean. `next build` (with `--dns-result-order=ipv4first`) passed; only the known local ERP revalidation fetch messages. In the prerendered HTML: title and H1 as in 09, og:image is /images/products/industry-specific-ai-automation/og.webp, every `internalLinks` target is prerendered and linked from the page, and there are 0 raw `[text](/path)` links in visible text.

## SEO score (9 December 2026, after full fact re-verification): 97/100

Scored from the production build by the on-page scorer described in content/seo-content/product-parents-seo-scores-2026-12-09.md. Build and typecheck passed.

```
PASS   5/5  Title length 30–60 chars  [60]
PASS   5/5  Primary keyword in title  [industry-specific AI solutions]
PASS   2/2  Brand in title
PASS   5/5  Meta description 120–160 chars  [146]
PASS   3/3  Primary keyword in meta
PASS   3/3  Exactly one H1  [1]
PASS   4/4  Primary keyword in H1
PASS   4/4  Primary keyword early (hero + intro start)
PASS   3/3  At least 10 H2 sections  [30]
PASS   3/3  Primary keyword in 2+ H2s  [3]
PASS   5/5  Visible words ≥ 3,500  [5382]
PASS   4/4  FAQPage schema with 8+ questions  [12]
PASS   3/3  BreadcrumbList schema
PASS   2/2  Page-type schema (Service/Product/WebPage)
PASS   3/3  Canonical points to this URL  [/products/industry-specific-ai-automation]
PASS   4/4  Open Graph title, description, 1200px image  [/images/products/industry-specific-ai-automation/og.webp]
PASS   3/3  All images have alt text  [4 imgs, 0 missing]
PASS   4/4  15+ unique contextual internal links  [21]
PASS   4/4  All link targets built and linked
PASS   2/2  No raw markdown links visible  [0]
PASS   4/4  Readability (Flesch ≥ 45)  [49.7]
PASS   3/3  Primary keyword density 0.2–2.5%  [0.45% (6x)]
PASS   5/5  Unique title, meta and H1 site-wide  [t0 m0 h0]
PASS   3/3  Indexable (no noindex)
PASS   6/6  Copy overlap with sibling parents < 25%  [2.1% vs general-ai-automation.html]
FAIL   0/3  Primary keyword words in URL slug  [industry-specific-ai-automation]
PASS   5/5  70%+ of secondary keywords covered  [8/8; missing: ]
```
