# 05 — Cannibalization audit

Checked 7 Dec 2026.

| URL | Overlap | Decision |
|---|---|---|
| /services/custom-ai-development (this page) | — | Owns "custom AI development", "AI development services", "AI application development" |
| /custom-ai-development | Redirects here | No action |
| /products/general-ai-automation/custom-ai-automation-software | Old page targeted "custom AI automation development"; product page has its own build-vs-buy table | Product page owns coded automation; this page links to it (×3) and dropped the keyword. The product page already links here as "custom AI development service" |
| /products/general-ai-automation/ai-integration-services | "Integrate" route | Linked as route 3 and a feature card |
| /products/general-ai-automation/ai-powered-business-software | AI features in existing apps | Linked from a feature card |
| /services/ai-agent-development | Agents | Linked; agents excluded from this page's scope |
| /services/ai-knowledge-assistants | Document Q&A / RAG | Linked; not targeted here |
| /services/ai-strategy-advisory | "Before you build" | Linked (hero CTA, not-a-fit, related); strategy page links here |
| /products/ai-document-data-intelligence | Document AI | Linked from a feature card |

## Notes

- `content/solution-index.ts` entry updated (title, meta, keywords, sections, FAQs, summary); category unchanged (`ai-strategy-development`).
- `lib/inline-links-core.ts` maps "custom AI development" and "custom AI" to this URL; unchanged.
