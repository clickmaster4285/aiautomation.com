# 01 · Page audit (before the rewrite)

Checked 11 December 2026. Strict score **82/100**. Failed: title length (63), OG image (shared /images/datas.png, not 1200×630), 15+ internal links (5, "EXACTLY FIVE" rule), secondary keywords (5/12).

Search Console (from the brief, not accessed directly): 78 impressions, 0 clicks.

Implementation (unchanged): content file → registry → app/products/[service]/[slug]/page.tsx (static, dynamicParams false) → client ProductPage, prerendered so all copy is in the server HTML. Metadata from lib/product-metadata.ts: canonical, index/follow, OG and Twitter from hero.image. JSON-LD (components/seo/HubJsonLd.tsx): BreadcrumbList, Service (provider = Organization), FAQPage. In sitemap_products.xml. Lead form: ProductLeadForm in the hero; CTA to /free-automation-audit.

Content problems: a sound but thin page. No sections by document type, no worked output, no OCR/template/LLM/document-AI comparisons, no sources, vague integration and security claims, no named validation checks, FAQ answers short. The brief also asked for a JSON example and comparison tables, which the template could not render.
