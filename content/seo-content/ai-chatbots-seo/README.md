# AI Chatbots service page: /services/ai-chatbots

**Status:** rewritten and verified on the local dev server, 7 Dec 2026. Not committed or deployed. Sixth of the 11 service-page rewrites.

| | |
|---|---|
| URL | `/services/ai-chatbots` (AI Services menu → AI Agents & Assistants) |
| Title | Custom AI Chatbot Development Services \| Clickmasters (53 chars; was 51) |
| Meta | 151 chars |
| H1 | AI Chatbot Development Services: Custom Chatbots That Answer From Your Own Content |
| Primary keyword | AI chatbot development services (volume not available) |
| Size | 3,550 body words (was about 1,030); 12 FAQs; 4 diagrams plus OG |
| Links | 29 in-copy links to 21 destinations (was 0); 79 internal hrefs, all 200 |
| SEO score | 47 → 88 (self-assessed). Competitors: 82, 64, 63 |

## What changed

- **Removed:** "scales effortlessly from hundreds to millions of conversations" and the "30 minutes" audit length.
- **Added:**
  - a six-part definition and a "grounded chatbot" diagram;
  - a worked example;
  - five accuracy controls, including a test set re-run after every change;
  - a help desk AI / builder / custom / no-chatbot table with dated prices (Intercom Fin, Zendesk, Botpress, Voiceflow);
  - five readiness questions and six phases with gates;
  - a dated risk section: Air Canada, MyCity, Cursor, the $1 SUV, the EU AI Act, California and Maine bot laws, AB 1609, OWASP, WhatsApp terms, model-training policies, WCAG 2.2 and the European Accessibility Act;
  - failure modes, cost drivers, "not a fit" and a comparison.
- The `slug` field now matches the URL (`ai-chatbots`). Routing uses the map key, so nothing else changed.

## Code touched

- `content/services/ai-chatbot-automation.ts` (rewritten; CRLF kept)
- `scripts/content-images/pages/ai-chatbots.mjs` (new)
- `public/images/services/ai-chatbots/*` (new)

## Next steps

1. Approve the [CONFIRM] items in file 08, especially platforms and the "fix an existing chatbot" offer.
2. Decide on published prices.
3. Re-check AB 1609 and OWASP in January 2027, and platform prices in March 2027.

## Round 2 (12 December 2026)

- Research: research-round-2-2026-12-12.md. Fact-check: fact-check-round-2-2026-12-12.md (nothing wrong; Anthropic retention source and WhatsApp wording tightened).
- Added: types grid, RAG pipeline, integrations grid, action safeguards and capacity, security controls and handover, deliverables and ownership, running costs, 2 FAQs. H1 shortened to 64 characters.
- Removed: Moffatt quote (CanLII 403), California B&P 17941, European Accessibility Act, "No sale took place".
- Supporting post: /blog/ai-chatbot-testing (content/seo-content/blog-chatbot-evaluation-seo).
- Owner to confirm: integrations and stack, deliverables list, ownership wording against contracts. AB 1609 effective date not confirmed on a primary source; re-check January 2027.
