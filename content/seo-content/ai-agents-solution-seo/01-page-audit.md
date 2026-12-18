# 01 · Page audit: /solutions/ai-agents (before)

Audited 8 December 2026 from `content/Solutions/ai-agents.ts` (LF) and the rendered page.

## Old metadata

| Field | Value |
|---|---|
| Title | AI Agents for Multi-Step Business Workflows \| Clickmasters |
| Meta | AI agents that read context, run multi-step tasks across your systems within set guardrails and report back, while people approve key decisions. |
| H1 | AI Agents That Execute Multi-Step Business Workflows End to End |
| Template | legacy SolutionPage blocks |
| Schema name | "AI Agent Development" (clashed with the service page) |

## Problems

1. **Overlap.** Read as a sales page for building agents, the job of /services/ai-agent-development, whose header comment assigns the bare term "AI agents" to this hub. The schema name even said "AI Agent Development".
2. **Unsourced numbers.** Hero mock-up "1,200 business tasks executed end-to-end this week", "80% less manual coordination"; worked example "~20 minutes per lead to under a minute"; "visible time savings in weeks"; stats "100% Ownership Guaranteed". All removed.
3. **"Workflows" in the title** pulled the page towards /solutions/ai-workflow-automation's term.
4. **Generic copy:** no definition beyond a sentence, no examples by department or industry, no way to tell a real agent from a relabelled one, no method for choosing a task, no evidence on reliability, no rules, thin FAQ (6), no diagrams, no in-copy links.

## Kept

- URL; "ai agents" (bare) as primary keyword, now angled on examples and use cases.
- Ideas: unstructured inputs, multi-step tasks across systems, guardrails, escalation with context, monitoring; expanded.
- for-<industry> children (noindex), rendered by ChildPages.

## Inbound links to preserve

/services/ai-agent-development, /services/ai-agents-and-assistants, /products/ai-agents-platforms/ai-agent-development, /products/ai-agents-platforms/autonomous-ai-agents, /products/ai-customer-support/ai-virtual-assistant, /products/ai-sales-crm/ai-sales-assistant, /blog/ai-agents-vs-workflow-automation, the other rewritten hubs, navConfig, lib/inline-links.ts and lib/internal-links.ts.
