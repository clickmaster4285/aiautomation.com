# 05 — Cannibalization audit

Checked 7 Dec 2026 by grepping `content/` titles, keywords and meta for "knowledge assistant" and "knowledge base". No other page targets these terms; the matches are cards inside other pages.

## Pages and the keyword each owns

| Page | Owns | Treatment here |
|---|---|---|
| /services/ai-agents-and-assistants (pillar) | AI agents and assistants | Parent: hero CTA, at a glance, related. Has an "AI Knowledge Assistants" card linking here |
| /services/ai-chatbots | AI chatbot development services (customer-facing) | At a glance, related, FAQ 12 (difference, no link). Old meta here said "staff and customer questions"; now internal only |
| /services/ai-agent-development | AI agent development | Documents vs live records paragraph, related |
| /services/ai-voice-agents | AI voice agents | Related |
| /products/ai-customer-support/ai-virtual-assistant | AI virtual assistant (has a "Staff Knowledge Assistant" card) | Not linked; no conflict on terms |
| /products/ai-hr-recruitment/ai-hr-automation | AI HR automation | HR card + related |
| /products/ai-customer-support/ai-customer-support-software | AI customer support software | Support card + related |
| /products/ai-sales-crm/ai-sales-assistant | AI sales assistant | Sales card + related |
| /solutions/document-automation | document automation | SOP card + related |
| /products/ai-document-data-intelligence/intelligent-document-processing | intelligent document processing | Documents vs live records paragraph, related |
| /services/data-and-integration | data and integration services | Related |
| /solutions/customer-support-automation | customer support automation (has "Knowledge Base Automation" card) | Related |
| /solutions/*/for-* | noindexed industry duplicates | Not linked |

**This page owns:** AI knowledge assistant development, AI knowledge assistant, internal AI knowledge base, AI assistant for internal documents, permission-aware RAG.

`content/solution-index.ts` has no entry for this page, so nothing was updated there.

## Prices and timelines

| Figure | Source |
|---|---|
| No Clickmasters prices or durations | Site publishes none; drivers only |
| Six phases | Same as the other rewritten service pages and the pillar |
| Microsoft 365 Copilot, Copilot Studio, Google Workspace, Notion prices | Vendors' official pricing pages, 7 Dec 2026 (file 06); third-party, not Clickmasters prices |

## Conflicts

- The pillar's knowledge card describes the service in one line; no wording conflicts.
- The old page meta mentioned customer questions, overlapping /services/ai-chatbots. Removed.
