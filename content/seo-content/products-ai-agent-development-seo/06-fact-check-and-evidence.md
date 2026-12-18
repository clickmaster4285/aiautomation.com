# 06 · Fact check and evidence

All pages opened on 9 December 2026 by research agents that returned verbatim quotes (session scratchpad reports agentdev/engineering.md, agentdev/security.md, agentdev/serp.md; OpenAI Agent Builder from tools/vendors.md the same day). Every source is also listed in content/products/sources.ts.

| # | Claim on the page | Source |
|---|---|---|
| 1 | Agents "independently accomplish tasks on your behalf"; model, tools, instructions | OpenAI, A practical guide to building agents (PDF) |
| 2 | Workflows vs agents; "finding the simplest solution possible…"; single calls often enough | Anthropic, Building effective agents (19 Dec 2024) |
| 3 | Agentic systems trade latency and cost for task performance | same |
| 4 | Two human-intervention triggers; examples (cancel orders, large refunds, payments); oversight until confidence grows | OpenAI practical guide |
| 5 | Guardrails as "a layered defense mechanism", coupled with authentication, access controls, standard security | OpenAI practical guide |
| 6 | Prototype with the most capable model, then swap in smaller ones | OpenAI practical guide |
| 7 | Evals are "structured tests…"; "Evaluate early and often"; log as you develop to mine eval cases | OpenAI evaluation best practices |
| 8 | Success criteria specific, measurable, achievable, relevant; task-specific test sets; code / LLM / human grading trade-offs | Claude Docs define-success, develop-tests |
| 9 | ADK evaluates trajectory and final response; pass/fail assertions often unsuitable | adk.dev/evaluate |
| 10 | τ-bench pass^k; leading agents <50% of tasks, inconsistent (2024) | arXiv 2406.12045 |
| 11 | Tool advice: more tools not always better, avoid merely wrapping endpoints, namespacing, high-signal responses, pagination/truncation, new-hire descriptions, poka-yoke arguments | Anthropic, Writing effective tools for agents (11 Sep 2025); Building effective agents |
| 12 | MCP: tools represent arbitrary code execution; human in the loop able to deny tool invocations | MCP spec 2026-07-28 (tools, overview) |
| 13 | Indirect prompt injection definition; no fool-proof prevention | OWASP LLM01:2025 |
| 14 | Prompt injection may never be totally mitigated like SQL injection (Dec 2025) | NCSC blog 8 Dec 2025 |
| 15 | Excessive agency mitigations: minimise extensions, functionality, permissions; human approval for high-impact actions | OWASP LLM06:2025 |
| 16 | OWASP Top 10 for Agentic Applications (Dec 2025): agent goal hijack, tool misuse, identity and privilege abuse | genai.owasp.org resource and 9 Dec 2025 post |
| 17 | NIST: repeated attack attempts give a truer picture of risk (no figures quoted) | NIST CAISI technical blog (17 Jan 2025, updated 19 Dec 2025) |
| 18 | Agents SDK tracing enabled by default; records generations, tool calls, handoffs, guardrails | openai.github.io tracing |
| 19 | OpenTelemetry GenAI agent and tool spans at "Development" status | open-telemetry/semantic-conventions-genai |
| 20 | Prompt caching reduces cost and processing time for repeated prefixes | OpenAI and Claude prompt caching docs |
| 21 | MCP latest revision dated 28 July 2026 | modelcontextprotocol.io/specification/latest |
| 22 | Microsoft Agent Framework "the direct successor" to Semantic Kernel and AutoGen | Microsoft Learn (updated 28 Oct 2026) |
| 23 | OpenAI Agent Builder no longer available from 30 Nov 2026 | openai.com introducing-agentkit (June 2026 update) |
| 24 | GDPR Art 22(1) right not to be subject to solely automated decisions | legislation.gov.uk GDPR Art 22 (adopted) |
| 25 | UK Arts 22A–22D, in full from 5 Feb 2026; "no meaningful human involvement" | DUAA 2025 s.80; UK GDPR Art 22 note F1 |
| 26 | GDPR Art 25 data protection by design and by default | legislation.gov.uk GDPR Art 25 (adopted) |
| 27 | AI Act Art 14 override/reverse output and stop; Art 50 from 2 Aug 2026; high-risk (Annex III) from 2 Dec 2027 | AI Act Service Desk Art 14, 50, 113 |

## Not used

- Moffatt v Air Canada (2024 BCCRT 149): both tribunal and CanLII returned 403.
- Gartner agentic AI cancellation prediction: 403 earlier today.
- NIST CAISI percentage findings (11%→81%, 57%→80%): returned paraphrased by the fetch tool.
- Every agency cost range, maintenance percentage, monthly running cost and week range in the search results; the "agents use 4x/15x tokens" claim (secondary source only).
- Microsoft Agent Framework "generally available" (no explicit statement found).
