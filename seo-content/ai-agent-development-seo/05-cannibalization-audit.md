# 05 — Cannibalization audit

Checked 7 Dec 2026 by grepping `content/` titles, keywords and meta for "agent".

## Pages and the keyword each owns

| Page | Owns | Treatment here |
|---|---|---|
| /services/ai-agents-and-assistants (pillar) | AI agents and assistants | Parent: hero CTA, at a glance, related |
| /solutions/ai-agents | AI agents (bare term; `primaryKeyword: 'ai agents'`) | Related ("AI agents"); not targeted |
| **/products/ai-agents-platforms/ai-agent-development** | Title "AI Agent Development Process and Deliverables"; its keyword list includes "AI agent development" and "AI agent development services" | **Overlap.** Linked from the process section as "AI agent development process". Recommended: the product page keeps "process and deliverables" and drops "AI agent development services" from its keyword list. Not changed without approval ([CONFIRM] in file 08) |
| /products/ai-agents-platforms/ai-agent-platform | AI agent platform / stack | What it includes ("AI agent platform") |
| /products/ai-agents-platforms/autonomous-ai-agents | autonomous AI agents | Related |
| /products/ai-agents-platforms/enterprise-ai-agents | enterprise AI agents | Not a fit |
| /products/ai-agents-platforms/multi-agent-systems | multi-agent systems | Not a fit |
| /products/ai-agents-platforms (hub) | AI agents for business | Related |
| /services/ai-workflow-automation | AI workflow automation | At a glance, what it includes, five questions, related |
| /services/ai-chatbots, /services/ai-knowledge-assistants, /services/ai-voice-agents, /services/ai-lead-generation | their own terms | What it includes, cards, related |
| /blog/ai-agents-vs-workflow-automation | AI agents vs workflow automation | Linked twice; FAQ 3 answers briefly without a link |
| /solutions/ai-agents/for-* | noindexed industry duplicates | Not linked |

**This page owns:** AI agent development services, custom AI agent development, agentic AI development services, AI agent developers.

`content/solution-index.ts` has no entry for this page (the AI agent text there belongs to custom AI development), so nothing was updated there.

## Prices and timelines

| Figure | Source |
|---|---|
| No Clickmasters prices or durations | Site publishes none; drivers only |
| Six phases | Same as the other rewritten service pages and the pillar |
| Platform prices in the "Which route" table | Vendors' official pricing pages (file 06); third-party, not Clickmasters prices |

## Conflicts

- The product page's comment says "Do NOT reuse the testimonials, case results or 'leading company' claims on /services/ai-agent-development". This rewrite removes them, so the conflict is gone.
- Old redirect `/ai-agent-development` → this page (next.config.ts) is unchanged.
