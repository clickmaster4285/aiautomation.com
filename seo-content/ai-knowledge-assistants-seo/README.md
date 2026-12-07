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
