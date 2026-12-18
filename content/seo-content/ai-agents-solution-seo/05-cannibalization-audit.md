# 05 · Cannibalization audit

Checked 8 December 2026 by grepping `content/` and `lib/` for "ai agent".

| Page | Owns | Treatment here |
|---|---|---|
| /solutions/ai-agents (this page) | ai agents (bare), examples, use cases, by department and industry, agent vs workflow/chatbot, agent washing | Target |
| /services/ai-agent-development | AI agent development services/company, custom, agentic AI development | Hero CTA, at a glance, security pointer, cost, related. Its header comment assigns the bare term to this hub |
| /products/ai-agents-platforms | AI agents for business | Related link only |
| /products/ai-agents-platforms/* | platform, autonomous, enterprise, multi-agent, development process | Related links; "two kinds" points to the platform page |
| /services/ai-agents-and-assistants | AI agents and assistants (pillar) | Related link |
| /solutions/ai-workflow-automation | workflow examples | How they work, not a fit, related, card |
| /solutions/ai-chatbots, /solutions/ai-voice-agents | chat, phone | Comparison grid, not a fit, related, card |
| /solutions/ai-agents/for-* | noindexed duplicates | Not linked in copy (rendered by ChildPages) |

## How the hub differs from the service page

| Service page | This hub |
|---|---|
| "AI agents we build most often" (6 cards) | Examples by department (8 rows) and by industry (7 rows), each with what stays with a person |
| Wholesale distributor order-intake example | Online retailer late-delivery example (draft mode, refunds approved) |
| "Do you need an AI agent? Five questions" | Six signs a task suits an agent + preparation list |
| Workflow tool vs Copilot Studio vs Agentforce vs custom, with prices | Billing basis by platform, no prices; general-purpose vs built-in agents |
| Permissions, lethal trifecta, OWASP LLM03, τ-bench testing | Agent washing, research on reliability (METR, TheAgentCompany, Project Vend, McKinsey, Gartner) |
| Risk/compliance (OWASP agentic, Gartner, GDPR, AI Act, Colorado, model training) | Laws, standards and protocols (Moffatt, GDPR/DUAA, AI Act Arts 4/50/14, NIST, ISO 42001, MCP/A2A); security detail left to service |
| Mistakes: too much access, agent where workflow would do, testing only the demo | Mistakes: buying the label, nobody owns its decisions, counting activity |

No ways-to-work or build-vs-buy section (service page). Schema name changed from "AI Agent Development" to "AI Agents".
