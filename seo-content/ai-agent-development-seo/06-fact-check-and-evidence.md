# 06 — Fact-check and evidence

All checked 7 Dec 2026. H = high (primary source opened), M = medium.

## Facts used on the page

| Claim | Source | Published | Conf. |
|---|---|---|---|
| "finding the simplest solution possible, and only increasing complexity when needed" | Anthropic, "Building effective agents", anthropic.com/engineering/building-effective-agents | 19 Dec 2024 | H |
| "a deterministic solution may suffice" | OpenAI, "A practical guide to building agents" (PDF), cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf | 2025 (PDF undated; widely reported Apr 2025) | H text / M date. Page says "(2025)" |
| OWASP LLM06:2025 Excessive Agency: definition, "excessive functionality; excessive permissions; excessive autonomy", mitigations "to only the minimum necessary", "require a human to approve high-impact actions", "implement authorization in downstream systems rather than relying on an LLM…" | genai.owasp.org/llmrisk/llm062025-excessive-agency/ | 2025 list | H |
| Lethal trifecta: "access to your private data", "exposure to untrusted content", "the ability to externally communicate" | simonwillison.net/2025/Jun/16/the-lethal-trifecta/ | 16 Jun 2025 | H (page lower-cases the first word of each quote) |
| GitHub MCP prompt injection: malicious public issue → private repo data leaked into a public PR; does not require tools to be compromised | invariantlabs.ai/blog/mcp-github-vulnerability | 26 May 2025 | H |
| MCP spec: hosts "must obtain explicit user consent before invoking any tool"; "MCP itself cannot enforce these security principles at the protocol level" | modelcontextprotocol.io/specification/latest (version 2026-07-28) | 2026 | H |
| τ-bench: agents "succeed on <50% of the tasks, and are quite inconsistent (pass^8 <25% in retail)" | Yao et al. (Sierra), arxiv.org/abs/2406.12045 | 17 Jun 2024 | H (page dates it and says models have improved) |
| OWASP Top 10 for Agentic Applications published Dec 2025; ASI01 Agent Goal Hijack, ASI02 Tool Misuse, ASI03 Identity & Privilege Abuse | genai.owasp.org/2025/12/09/… | 9 Dec 2025 | H |
| Gartner: over 40% of agentic AI projects will be cancelled by end of 2027, due to escalating costs, unclear business value or inadequate risk controls | gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027 | 25 Jun 2025 | M-H: headline and date certain (URL); reasons from snippets consistent across Reuters and others. gartner.com blocked fetching — check in a browser |
| GDPR Art. 22(1) "based solely on automated processing…"; Art. 22(3) right to obtain human intervention | Regulation (EU) 2016/679 (gdpr-info.eu mirror) | 2016 | H |
| EU AI Act Art. 14 human oversight for high-risk systems, incl. ability to interrupt via a "stop" button (14(4)(e)) | Regulation (EU) 2024/1689 | 2024 | H |
| Regulation (EU) 2026/1744 postponed high-risk obligations | Digital Omnibus on AI, OJ 24 Jul 2026 | 2026 | H that it postponed (also checked for the chatbot page); exact new dates M (law-firm summaries: Annex III 2 Dec 2027, Annex I 2 Aug 2028), so **not stated on the page** |
| Art. 50 applies from 2 Aug 2026 | Reg. 2024/1689 Art. 113; unchanged by 2026/1744 (checked for /services/ai-chatbots) | 2024 | H |
| Colorado SB 26-189 "Automated Decision-Making Technology", signed 14 May 2026, core obligations from 1 Jan 2027, repealing SB 24-205 | leg.colorado.gov/bills/SB26-189 | 14 May 2026 | H. Reported litigation pause (M) not stated |
| OpenAI API data "isn't used for training our models, unless you have explicitly opted in"; up to 30 days retention for abuse | openai.com/enterprise-privacy/ | updated 8 Jan 2026 | H |
| Anthropic: commercial inputs/outputs not used for training by default; deleted within 30 days, with exceptions | privacy.claude.com articles 7996868, 7996866 | Aug / Jul 2026 | H |
| OpenAI Assistants API shut down 26 Aug 2026; Agent Builder shut down 30 Nov 2026 | developers.openai.com/api/docs/deprecations | notices 26 Aug 2025, 3 Jun 2026 | H |
| Copilot Studio: $200/pack/month for 25,000 Copilot Credits; pay-as-you-go; Azure subscription required; M365 Copilot users build internal agents at no additional cost | microsoft.com/…/pricing/copilot-studio | read 7 Dec 2026 | H |
| Agentforce: $2 per conversation; Flex Credits $500 per 100k, actions 20 credits; add-ons per user; models cannot be mixed in one org | salesforce.com/agentforce/pricing/ | read 7 Dec 2026 | H |
| Zapier Agents included on all plans; Free 400 activities/month | zapier.com/pricing; Zapier help article (updated 1 Oct 2026) | read 7 Dec 2026 | H (Pro price not shown on page; not used) |
| Make AI Agents "Available on all plans"; credits are the billing unit | make.com/en/pricing; make.com/en/ai-agents | read 7 Dec 2026 | H (plan prices not rendered; not used) |
| n8n Cloud Starter 20€/mo billed annually; Community edition free (self-hosted) | n8n.io/pricing; docs.n8n.io | read 7 Dec 2026 | H |

## Deliberately not used

| Claim | Reason |
|---|---|
| Replit agent deleted SaaStr's production database (Jul 2025) | Secondary reporting of social posts (M); record counts conflict; rollback worked |
| Amazon Q Developer extension malicious prompt (CVE-2025-8217) | Bulletin not opened (M); payload did not execute |
| Salesforce "ForcedLeak", M365 Copilot "EchoLeak" | Secondary only (M) |
| Gartner "agent washing", "about 130 real vendors"; May 2026 "40% will demote or decommission" | Snippets only (M) |
| EU high-risk new dates (2 Dec 2027 / 2 Aug 2028) | Law-firm summaries only (M); page says "postponed" |
| MCP donated to the Agentic AI Foundation (9 Dec 2025) | Press release not opened (M); not needed |
| Gemini Enterprise prices | Page did not render |
| "OWASP least agency principle" | Not on OWASP's page |
| Market-size, "cut costs 30–50%", "MIT: 95% of AI pilots fail" | Unverifiable or off-topic |
| Old page testimonials and case studies | Unattributed; removed (file 01) |
