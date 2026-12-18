# Data & Integration pillar: /services/data-and-integration

**Status:** built and verified on the local dev server, 5 Dec 2026. Not committed or deployed.

| | |
|---|---|
| URL | `/services/data-and-integration`. Linked from the "Data & Integration" heading in the AI Services menu |
| Title | Data and Integration Services \| Clickmasters (44 chars) |
| Meta | 151 chars |
| H1 | Data and Integration Services for Documents, Business Systems and AI |
| Primary keyword | data and integration services (volume not available). Does not target "document automation" or "AI integration services", which the child pages own |
| Children | [Document Automation](/solutions/document-automation), [AI Integration Services](/products/general-ai-automation/ai-integration-services) |
| Size | About 4,100 body words including tables; 12 FAQs (838 words); 5 diagrams plus OG image |
| Links | 63 in-copy links to 31 destinations; 77 internal hrefs on the page, all 200 |
| SEO score | 0 → 89 (self-assessed). Competitors: 79, 76, 75 |

## Files

| File | Contents |
|---|---|
| 01 | Page audit (new page; two orphaned service files found) |
| 02 | SERP make-up for 8 queries, 10 competitors scored |
| 03 | Keywords, buyer questions, exclusions, placement |
| 04 | Audience segments and intent |
| 05 | Cannibalization audit, price/timeline sources, conflicts |
| 06 | Fact check with sources and dates |
| 07 | Positioning and outline |
| 08 | Metadata, [CONFIRM] list, full draft |
| 09 | On-page SEO, link table, inbound links to add |
| 10-images | Diagram files and alt text (generated) |
| 10-quality-review | Verification, score, remaining issues |
| 11 | Page content as rendered |

## Code touched

**New**
- `content/services/data-and-integration.ts`
- `scripts/content-images/pages/data-and-integration.mjs`
- `public/images/services/data-and-integration/*`

**Registration**
- `content/services/index.ts` (route map, plus listed under Core Automation on `/services`)
- `app/sitemap_utils.ts`
- `lib/internal-links.ts`
- `components/landingPage/navConfig.ts` (`href` on the group heading)
- `components/pillar/PillarCards.tsx` (FileText, Plug and Receipt icons)

**Cross-links:** the Related sections of the other three pillars now link here.

## Key decisions

- Three stretches of work (documents into data, systems in step, AI connected to data), with "agree the source of truth first" as the organising idea.
- Facts from the 2026 editions: OWASP LLM Top 10 2026 and IBM Cost of a Data Breach 2026 (USD 4.99M). ViDA's 2030 date is cross-border digital reporting, not general e-invoicing, so it was left off the page.
- No prices or durations, because the site publishes none.

## Next steps

1. Approve the [CONFIRM] items in file 08.
2. Decide what to do with the orphaned `ai-integration-service.ts` and `ai-data-document-automation.ts`, and the `/ai-integration-services` → `/solutions` redirect (file 05).
3. Add links back from the two child pages (file 09).
4. Re-verify the dated facts in January, August and September 2027 (file 06).

## Blog support (11 Dec 2026)

New post /blog/crm-erp-integration (informational how-to) supports this page, which keeps the commercial terms. A Guides link to it was added to the Related section. Research and competitor notes: content/seo-content/blog-crm-erp-integration-seo/README.md.
