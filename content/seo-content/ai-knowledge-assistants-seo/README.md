# AI Knowledge Assistants service page: /services/ai-knowledge-assistants

**Status:** rewritten and verified on the local dev server, 7 Dec 2026. Not committed or deployed. Seventh of the 11 service-page rewrites.

| | |
|---|---|
| URL | `/services/ai-knowledge-assistants` (AI Services menu → AI Agents & Assistants) |
| Title | AI Knowledge Assistant Development Services \| Clickmasters (58 chars; was 57) |
| Meta | 150 chars |
| H1 | AI Knowledge Assistant Development: Answers From Your Company's Own Documents |
| Primary keyword | AI knowledge assistant development (volume not available) |
| Size | 3,594 body words (was about 1,018); 12 FAQs; 4 diagrams plus OG |
| Links | 23 in-copy links to 17 destinations (was 0); 75 internal hrefs, all 200 |
| SEO score | 43 → 88 (self-assessed). Competitors: 81, 77, 75 |

## What changed

- **Removed:** "save valuable working time every day", "it is not guessing or generalizing", "no knowledge silo is left untouched", and "customer questions" from the meta (that is the chatbot page's job).
- **Added:**
  - a six-part definition, a permission-aware anatomy diagram and a documents-vs-live-records boundary;
  - use cases by internal team and a worked example;
  - a permissions section with Microsoft's own oversharing guidance and OWASP LLM08;
  - accuracy limits (Stanford/JELS 2025, 17–33%) and five controls;
  - a Copilot / Gemini / wiki AI / enterprise search / custom table with dated prices;
  - five readiness questions and six phases with gates;
  - a dated security section: OWASP LLM01/02, GDPR, Purview retention, model training terms, Slack API terms;
  - failure modes, cost drivers, "not a fit" and a comparison.

## Code touched

- `content/services/ai-knowledge-assistants.ts` (rewritten; CRLF kept)
- `scripts/content-images/pages/ai-knowledge-assistants.mjs` (new)
- `public/images/services/ai-knowledge-assistants/*` (new)
- `content/solution-index.ts`: no entry for this page, not changed

## Next steps

1. Approve the [CONFIRM] items in file 08, especially the "Copilot or platform set-up" engagement and live-record lookups.
2. Decide on published prices.
3. Re-check Microsoft naming and Copilot Business pricing in January 2027.

## Round 2, 12 Dec 2026 (code ready, not live until deployed)

Research: `research-round-2-2026-12-12.md`. The changed text was fact-checked on primary sources after editing, and the fixes are applied.

- **Old snippet (90+ projects, 40+ clients, Trusted by 500+):**
  - Not in the page code or the live HTML; it is a stale search index entry.
  - Nothing was restored.
  - `content/services/ai-workflow-automation-service.ts` still shows a 500+ hero stat, on another page.
- **Corrected:**
  - Stanford study: now the published wording ("more than 17%"); the 17–33% figure was from the 2024 preprint.
  - OWASP quotes: labelled by edition, using 2026 wording for LLM09 and LLM02; the publication day was removed.
  - Copilot privacy page: dated December 2026.
  - Copilot Business: the promotion is noted.
  - Notion: wording changed to "monthly AI credits".
- **Added:**
  - "How a RAG Knowledge Assistant Works" (five stages; ready-made connectors kept distinct from custom integration; the SharePoint sharing types Azure AI Search does not support);
  - a use-case grid with 7 rows;
  - in the permissions section: four enforcement points, a measured revocation delay, fail-closed filtering, per-person caches, separate indexes and retrieval logs;
  - a testing grid (search, answers, access and security, operations);
  - "Keeping Answers Current";
  - "Where Your Data Goes", a deployment grid saying that a third-party model API receives the question and the retrieved passages;
  - 5 FAQs;
  - a sources line with 13 links;
  - a CTA that tells enterprise buyers what to include in their message.
- **Meta:** now leads with "AI knowledge assistant development". The title is unchanged.
- **Links:** the page links twice to /blog/rag-evaluation.
- **Score:** 98. The only check below target is keyword density at 0.18%, left as is rather than stuffed.
- **Owner to confirm:** which hosting and model options Clickmasters sets up and maintains. The deployment grid and the hosting FAQ say these options are agreed in the proposal.
- **Not changed (recommended):** the shared enquiry form in `components/contact/pageContact.tsx`.
  - It posts to an external CRM API whose validation is unknown.
  - It validates with `alert()`.
  - Optional qualification fields (users, sources, identity system, deployment) need the CRM API owner first.
