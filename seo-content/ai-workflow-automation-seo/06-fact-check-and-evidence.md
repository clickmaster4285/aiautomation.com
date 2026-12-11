# 06 — Fact check and evidence

All checked 5 Dec 2026. Only high-confidence facts (primary source read) are on the page.

## Facts on the page

| Claim on page | Source | Published / updated | Verdict |
|---|---|---|---|
| Zapier bills per task: each successful action step counts; triggers, filters, formatting and delays do not | https://help.zapier.com/hc/en-us/articles/8496196837261 | Updated 1 Dec 2026 | Verified. Note: Zapier now has "Classic" and "Next Gen" Zaps; the page avoids per-run rules for Next Gen |
| Polling triggers check every 2 minutes on Pro and every 15 on Free; instant (webhook) triggers do not poll | https://help.zapier.com/hc/en-us/articles/8496244568589 | Updated 1 Dec 2026 | Verified (the help article calls the plan "Professional"; the pricing page calls it Pro) |
| Zapier Autoreplay retries an errored run up to five times over roughly ten and a half hours | https://help.zapier.com/hc/en-us/articles/19220226086797 | Updated 1 Dec 2026 | Verified (5 min, +30 min, +1 h, +3 h, +6 h; Pro and above) |
| Make bills in credits since 27 August 2025; AI modules on your own OpenAI/Claude connection also incur provider token charges | https://help.make.com/coming-soon-credits-as-new-billing-unit-in-make, https://help.make.com/credits | Aug 2025 | Verified; medium confidence on the exact date because Make's pages differ ("as of today" on 5 Aug vs effective 27 Aug). Page uses 27 Aug |
| Make automatically retries runs that hit rate limits, connection errors or timeouts up to eight times | https://help.make.com/automatic-retry-of-incomplete-executions | Apr 2025 | Verified |
| n8n Community edition can be self-hosted free | https://docs.n8n.io/hosting/community-edition-features/ | Current | Verified |
| n8n paid plans bill per workflow execution, however many steps | https://n8n.io/pricing/ | Current | Verified |
| n8n's Sustainable Use License limits reselling n8n itself as a service | https://github.com/n8n-io/n8n/blob/master/LICENSE.md | Current | Verified as worded. Agencies building for clients is a grey area; ask license@n8n.io if offering hosted n8n to clients |
| OpenAI Structured Outputs launched August 2024 | https://openai.com/index/introducing-structured-outputs-in-the-api/ | 6 Aug 2024 | Verified |
| Anthropic structured outputs generally available since 4 February 2026 | https://platform.claude.com/docs/en/build-with-claude/structured-outputs ; https://claude.com/blog/structured-outputs-on-the-claude-developer-platform | Beta 14 Nov 2025, GA 4 Feb 2026 | Verified |
| OWASP Top 10 for LLM Applications 2026 (3 Aug 2026): LLM01 prompt injection, LLM03 excessive agency, LLM10 improper output handling | https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/ | 3 Aug 2026 | Verified |
| GDPR Art. 5(1)(c) data minimisation; Art. 28 processor contract | https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng | 2016 | Verified |

## Researched but not used

| Fact | Why not used |
|---|---|
| Gartner (25 Jun 2025): over 40% of agentic AI projects will be cancelled by end of 2027 | Low confidence: primary page returned 403. Good fit for the "Not a fit" section if someone confirms it in a browser |
| McKinsey State of AI 2026: nearly nine in ten use AI in at least one function | Low confidence: site timed out; snippets only |
| Power Automate Free for work accounts; desktop flows provide RPA; Copilot Studio agent flows | Verified, but Power Automate is not in the site's platform list. Could be added to the platform table if the team builds on it ([CONFIRM]) |
| Zapier MCP tool calls free until 5 Jan 2027, then 1 task each | Verified but too short-lived for the page |
| AI by Zapier on Pro and above; Zapier Agents billed separately | Verified; not needed |

## Company claims

None beyond what the site already publishes (file 05). All stats, case results, testimonials and packages from the old page were removed (file 01).

## Re-verify by

- **January 2027:** Zapier billing (Next Gen Zaps, MCP charges).
- **Every 6 months:** Make and n8n billing and licence pages; Zapier polling intervals.
- **August 2027:** OWASP list.

## Re-verification, 11 Dec 2026 (primary sources, fetched 11 Dec 2026)

| Claim | Result | Source |
|---|---|---|
| Zapier: triggers, Filter/Paths, Formatter and Delay don't use tasks | Verified | help.zapier.com/hc/en-us/articles/8496196837261 |
| Zapier polling: Free 15 min, Professional 2, Team/Enterprise 1 | Verified; page corrected from "Pro" and Team/Enterprise added | help.zapier.com/hc/en-us/articles/8496244568589 |
| Zapier Autoreplay: up to 5 replays, final about 10 h 35 min after the first error | Verified | help.zapier.com/hc/en-us/articles/19220226086797 |
| Make credits "Effective August 27th, 2025"; 1 operation = 1 credit by default; built-in AI can use more; own AI connection = tokens paid to the provider | Verified; page now mentions built-in AI credits. Note: a separate Make post dated 5 Aug 2025 says "as of today" | help.make.com/coming-soon-credits-as-new-billing-unit-in-make, help.make.com/credits, help.make.com/introducing-credits-new-billing-unit-live-in-make |
| Make auto-retries RateLimitError, ConnectionError, ModuleTimeoutError up to 8 times | Verified | help.make.com/automatic-retry-of-incomplete-executions |
| n8n paid plans priced on executions "regardless of complexity"; Community free | Verified | n8n.io/pricing, docs.n8n.io/hosting/community-edition-features |
| n8n Sustainable Use License | Reworded: "only for your own internal business purposes or for non-commercial or personal use" (the licence doesn't use the word "resell") | github.com/n8n-io/n8n/blob/master/LICENSE.md |
| OpenAI Structured Outputs, Aug 2024 | Verified (6 Aug 2024) | openai.com/index/introducing-structured-outputs-in-the-api |
| Anthropic structured outputs GA 4 Feb 2026 | Verified | claude.com/blog/structured-outputs-on-the-claude-developer-platform |
| OWASP LLM Top 10 2026: LLM01 Prompt Injection, LLM03 Excessive Agency, LLM10 Improper Output Handling | Rankings verified. Date conflicts (resource page 3 Aug, GitHub README 4 Aug), so the page now says "August 2026" | genai.owasp.org/resource/owasp-genai-llm-top-10-2026, GenAI-LLM-Top10 README |
| GDPR Art. 5(1)(c), Art. 28 | **Unverifiable this session** (EUR-Lex returned empty bodies). Citations removed from the page; the practical advice is kept without the legal claim | — |

Clickmasters claims: no statistics, client results, testimonials or case studies are on the page. Nothing to verify; nothing added.
