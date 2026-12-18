# SEO package: /solutions/crm-automation

**Status:** rewritten 7 December 2026, verified on a local production build, **not committed or deployed**. First of the 14 /solutions hub rewrites.

| File | Contents |
|---|---|
| 01-page-audit.md | Old page: metadata, headings, claims, keep/fix/remove |
| 02-competitor-research.md | SERP make-up, 14 competitors scored, gaps, keywords (research notes appended) |
| 03-keyword-research.md | Primary, secondary, long-tail, buyer questions, exclusions |
| 04-audience-and-search-intent.md | Segments and where each is answered |
| 05-cannibalization-audit.md | Keyword ownership across the site |
| 06-fact-check-and-evidence.md | Every claim → source → date → verdict; claims not used |
| 06b-fact-research-notes.md | Raw fact research table |
| 07-content-strategy.md | Positioning, outline, purpose of each section |
| 08-recommended-page-draft.md | Metadata, [CONFIRM] list, full body |
| 09-on-page-seo-and-internal-links.md | Metadata, heading tree, link table, schema, checklist |
| 10-images.md | Diagram files and alt text (generated) |
| 10-quality-review.md | Verification, SEO score, remaining issues |
| 11-page-content.md | Page body as markdown (generated from the content file) |

## Metadata

- **Title:** CRM Automation Services & Workflows | Clickmasters
- **Meta:** CRM automation services that capture, clean, route and follow up every record in the CRM you already use: HubSpot, Salesforce, Zoho or GoHighLevel.
- **H1:** CRM Automation Services That Keep Records, Routing and Follow-Ups Running

## Key decisions

- Solution hubs can now use the pillar template: `SolutionPageContent.pillar` (content/type.ts), rendered by app/solutions/[service]/page.tsx with the industry/platform cards and related products kept below.
- Owns "CRM automation", "CRM automation services", "CRM workflow automation"; links to AI CRM software, sales automation, lead generation and the platform pages instead of targeting them.
- Native CRM workflows first; n8n, Make, Zapier only where needed. No prices, no statistics about Clickmasters.

## Numbers

- SEO score **51 → 88** (best competitor 78).
- 3,938 body words + 12 FAQs (744 words).
- 55 in-copy links to 32 destinations, all 200.
- 4 diagrams + OG image (`scripts/content-images/pages/crm-automation.mjs`).

## Next steps

1. Answer the [CONFIRM] items in file 08.
2. Add inbound links listed in file 09.
3. Re-verify dated facts on the dates in file 10.
