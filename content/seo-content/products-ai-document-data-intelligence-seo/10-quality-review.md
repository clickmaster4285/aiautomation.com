# 10 · Quality review

Checked 9 December 2026.

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Clean |
| `next build` | **Pending**: run once for all five parents rewritten in this batch |
| Title / OG image in prerendered HTML | Pending with the build |
| Raw `[text](/path)` in plain-text fields | 0 (script check over all plain fields and FAQs) |
| Internal links | 20 contextual, all 20 targets present in the previous production build; 5 more in the related grid |
| Words | About 4,670 body + 591 in 12 FAQs (old: 2,815 + 537 in 11) |
| Line endings | LF, as before |
| Claims about Clickmasters | Process statements only; new ones listed as [CONFIRM] in 08 |
| Third-party facts | Each dated or attributed in the copy and listed in 06 |

## Build check (9 December 2026, combined build)

`npx tsc --noEmit` clean. `next build` (with `--dns-result-order=ipv4first`) passed; only the known local ERP revalidation fetch messages. In the prerendered HTML: title and H1 as in 09, og:image is /images/products/ai-document-data-intelligence/og.webp, every `internalLinks` target is prerendered and linked from the page, and there are 0 raw `[text](/path)` links in visible text.

## SEO score (9 December 2026, after full fact re-verification): 100/100

Scored from the production build by the on-page scorer described in content/seo-content/product-parents-seo-scores-2026-12-09.md. Build and typecheck passed.

```
PASS   5/5  Title length 30–60 chars  [58]
PASS   5/5  Primary keyword in title  [AI document and data intelligence]
PASS   2/2  Brand in title
PASS   5/5  Meta description 120–160 chars  [149]
PASS   3/3  Primary keyword in meta
PASS   3/3  Exactly one H1  [1]
PASS   4/4  Primary keyword in H1
PASS   4/4  Primary keyword early (hero + intro start)
PASS   3/3  At least 10 H2 sections  [31]
PASS   3/3  Primary keyword in 2+ H2s  [2]
PASS   5/5  Visible words ≥ 3,500  [5646]
PASS   4/4  FAQPage schema with 8+ questions  [12]
PASS   3/3  BreadcrumbList schema
PASS   2/2  Page-type schema (Service/Product/WebPage)
PASS   3/3  Canonical points to this URL  [/products/ai-document-data-intelligence]
PASS   4/4  Open Graph title, description, 1200px image  [/images/products/ai-document-data-intelligence/og.webp]
PASS   3/3  All images have alt text  [4 imgs, 0 missing]
PASS   4/4  15+ unique contextual internal links  [20]
PASS   4/4  All link targets built and linked
PASS   2/2  No raw markdown links visible  [0]
PASS   4/4  Readability (Flesch ≥ 45)  [51.9]
PASS   3/3  Primary keyword density 0.2–2.5%  [0.44% (5x)]
PASS   5/5  Unique title, meta and H1 site-wide  [t0 m0 h0]
PASS   3/3  Indexable (no noindex)
PASS   6/6  Copy overlap with sibling parents < 25%  [2.5% vs ai-finance-accounting.html]
PASS   3/3  Primary keyword words in URL slug  [ai-document-data-intelligence]
PASS   5/5  70%+ of secondary keywords covered  [9/9; missing: ]
```
