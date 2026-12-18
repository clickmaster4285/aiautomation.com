# SEO package: /platforms/zapier-automation-services

**Status:** rewritten 8 December 2026 and verified on a local production build. The user committed the page, images and script in f903e7f, and the route change in 13b9c19. This is the first of the /platforms page rewrites.

| File | Contents |
|---|---|
| 01-page-audit.md | Old page: metadata, problems, inbound links |
| 02-competitor-research.md | SERP, competitor scores (estimated), gaps |
| 03-keyword-research.md | Keywords, long-tail, exclusions |
| 04-audience-and-search-intent.md | Segments and where each is answered |
| 05-cannibalization-audit.md | Keyword ownership against the with-zapier solutions, the blog and the services; route wiring |
| 06-fact-check-and-evidence.md | Claims, sources, verdicts; claims not used |
| 07-content-strategy.md | Positioning and outline |
| 08-recommended-page-draft.md | Metadata and [CONFIRM] list |
| 09-on-page-seo-and-internal-links.md | Headings, schema, links |
| 10-images.md | Diagrams and alt text (generated) |
| 10-quality-review.md | Verification, score, re-check dates |
| 11-page-content.md | Body as markdown (generated) |

Diagram script: `scripts/content-images/pages/zapier-automation.mjs`. Images are in `public/images/platforms/zapier-automation-services/`.

## Metadata

- **Title:** Zapier Automation Services & Zapier Experts | Clickmasters
- **Meta:** Zapier automation services: Zapier experts who build, fix and look after your Zaps, with error alerts, sensible task use and AI steps only where they help.
- **H1:** Zapier Automation Services: Zaps Built, Fixed and Looked After by Zapier Experts

## Key decisions

- **Route wiring:** `app/platforms/[slug]/page.tsx` renders `template: 'pillar'` content with PillarPage (badge "Platforms") and HubJsonLd (BreadcrumbList, Service and FAQPage). It sets the OG image from `content.ogImage`. Legacy platform pages are unchanged.
- **Keyword focus:** the page owns the hiring terms (services, experts, consultant, agency, audit). Workflow examples stay on the with-zapier solution pages.
- **What sets it apart:** how tasks are counted, account audits, reliability and security, and honest platform choice.
- **Claims:** no partner tier or certification claims.

## Numbers

- SEO score **33 → 92**. The best competitor scores about 66 (estimated).
- About 3,706 body words, plus 12 FAQs (about 808 words).
- 33 in-copy links.
- 4 diagrams, plus the OG image.

## Next steps

Answer the [CONFIRM] items in file 08.
