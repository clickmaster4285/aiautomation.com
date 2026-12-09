# 06 · Fact check and evidence

Re-verified from scratch on 9 December 2026. Every row was checked on the primary page named, opened directly: no search snippets, nothing carried from other packages. Rows that could not be checked on a primary page were removed from the copy. Re-verify vendor rows before **1 March 2027**.

| # | Claim on the page | Primary source opened | Source date | Verdict |
|---|---|---|---|---|
| 1 | Anthropic: workflows are "orchestrated through predefined code paths"; agents "dynamically direct their own processes and tool usage" | anthropic.com/engineering/building-effective-agents | 19 Dec 2024 | Confirmed |
| 2 | OWASP LLM06:2025 Excessive Agency: minimum functions and permissions, human approval for high-impact actions, authorization enforced downstream | genai.owasp.org/llmrisk/llm062025-excessive-agency | 2025 list | Confirmed |
| 3 | Work Trend Index 2024: 78% of AI users bring their own AI tools to work | microsoft.com/worklab/work-trend-index/ai-at-work-is-here-now-comes-the-hard-part | 8 May 2024 | Confirmed |
| 4 | OpenAI launched ChatGPT agent in July 2025; browses, uses files, asks permission before actions of consequence | openai.com/index/introducing-chatgpt-agent | 17 Jul 2025 | Confirmed |
| 5 | OpenAI, Dec 2025: prompt injection, like scams and social engineering, "unlikely to ever be fully solved" | openai.com/index/hardening-atlas-against-prompt-injection | 22 Dec 2025 | Confirmed |
| 6 | HubSpot: all AI agents use HubSpot Credits since 23 July 2026; Customer Agent per resolved conversation; Prospecting Agent per lead it writes outreach for; can send without review; monthly run cap per agent | knowledge.hubspot.com/ai/test-and-control-agent-credit-usage (updated 21 Oct 2026); hubspot.com company news (13 Apr 2026); knowledge.hubspot.com/prospecting/use-the-prospecting-agent (16 Nov 2026) | 2026 | **Corrected.** Old copy said "per lead it recommends" and "added per-agent run limits in September 2026"; the KB bills per lead it generates outreach for, and gives no date for the caps |
| 7 | Salesforce Agentforce: per conversation, Flex Credits per action, or per-user licences | salesforce.com/agentforce/pricing | current | **Corrected.** Per-user licences added |
| 8 | Copilot Studio agents billed in Copilot Credits; employee-facing use by a Microsoft 365 Copilot-licensed user under their own identity included; autonomous runs billed | learn.microsoft.com/microsoft-copilot-studio/billing-licensing (17 Nov 2026); requirements-messages-management (4 Dec 2026) | 2026 | **Corrected.** Old copy said Copilot users "build internal agents at no additional cost", which is too broad |
| 9 | Gemini Enterprise licensed mainly per user, with pay-as-you-go above pooled quotas | docs.cloud.google.com/gemini/enterprise/docs/manage-costs-overview ("Billed ... per license") | current | **Corrected.** Old copy said "per seat rather than per action" |
| 10 | OpenAI shut down the Assistants API on 26 Aug 2026 | developers.openai.com/api/docs/deprecations | announced 26 Aug 2025 | Confirmed |
| 11 | Microsoft Agent 365 GA 1 May 2026; per user; control plane to observe, govern and secure agents; discovery of shadow agents in preview | microsoft.com security blog, 2026/05/01 | 1 May 2026 | Confirmed |

## Company claims

Process statements already on the site (free audit, gates, client's environment, client pays usage, handover with documentation, approval before important actions, logs, model-agnostic). New in this rewrite, listed as [CONFIRM] in 08: agent register as a deliverable, staff AI policy as part of the audit, review kept on for customer-facing built-in agents, swappable model layer with re-run test cases, cost-per-task estimate before building, n8n listed for agents.

## Claims deliberately not used

| Claim | Reason |
|---|---|
| Gartner, Aug 2025: up to 40% of enterprise apps with task-specific agents by end of 2026 | Removed 9 Dec 2026: gartner.com blocks automated access, so only search snippets were seen. Re-add only after a person checks the release in a browser |
| Gartner, Jun 2025: over 40% of agentic AI projects cancelled by end of 2027 | Removed 9 Dec 2026 for the same reason |
| ChatGPT Atlas by name | A TechSpot report says it was being withdrawn; status unclear, so "browser agents from several vendors" instead |
| Agent 365 and Microsoft 365 E7 prices | Prices not stated, per rule |
| HubSpot credit rates (50 per resolution, 100 per lead) | Basis only |
| Entra Agent ID GA date (April 2026) | Secondary source only |
| Vendor case figures in the SERP (Microsoft 60% and 80%) | Vendor-published, not independent |
| Gartner 2028 stages (agentic front ends) | Not needed |
