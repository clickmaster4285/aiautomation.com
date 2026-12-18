# 05 — Cannibalization audit

Checked 7 Dec 2026 by grepping `content/` for "chatbot".

## Pages and the keyword each owns

| Page | Owns | Treatment here |
|---|---|---|
| /services/ai-agents-and-assistants (pillar) | AI agents and assistants | Parent: hero CTA, at a glance, related |
| /solutions/ai-chatbots | AI chatbots (bare term) | Linked twice ("AI chatbots"); not targeted |
| /products/ai-customer-support/ai-chatbot-software | AI chatbot software | Linked twice |
| /products/ai-customer-support/ai-customer-service-automation | AI customer service automation | Card + related |
| /products/ai-customer-support/ai-virtual-assistant | AI virtual assistant | Related |
| /products/ai-ecommerce-automation/ai-shopping-assistant | AI shopping assistant | Card + related |
| /solutions/customer-support-automation | customer support automation | Card + related |
| /services/ai-knowledge-assistants | internal knowledge assistants | What it includes + related; Slack/Teams left to it |
| /services/ai-voice-agents | AI voice agents | What it includes + related |
| /services/ai-agent-development | AI agent development | Readiness section + related; agent vs chatbot FAQ (no link in FAQ) |
| /services/ai-lead-generation | AI lead generation services | Card + related |
| /services/custom-ai-development | custom AI development | "Which route" table |
| /solutions/ai-chatbots/for-* | noindexed industry duplicates | Not linked |
| /services/ai-customer-support-automation (registered, not in nav) | overlaps customer support | Not linked; flagged in file 10 |

**This page owns:** AI chatbot development services, custom AI chatbot development, AI chatbot development company, RAG chatbot development.

## Prices and timelines

| Figure | Source |
|---|---|
| No Clickmasters prices or durations | Site publishes none; other service pages give drivers only |
| Six phases | Same as the other rewritten service pages and the pillar |
| Platform prices (Intercom Fin, Zendesk, Botpress, Voiceflow) | Vendors' official pricing pages, 7 Dec 2026 (file 06); third-party, not Clickmasters prices |

## Conflicts

- The pillar's risk section cites OWASP "2026 update, published in August 2026". This page cites the 2025 edition numbering, which the fact-check confirmed. Both statements can be true; re-check in file 06's schedule.
- The content file's `slug` field said `ai-chatbot-automation` while the route key is `ai-chatbots`. Changed to `ai-chatbots`. Routing uses the map key, so URLs are unaffected (checked: page 200).
