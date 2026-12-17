# Technical claims verification

Date: 17 December 2026.

- **Method:** every claim was checked against official vendor documentation, read on this date.
- **Citations:** all five URLs the page cites return HTTP 200.
- **Licensing:** no legal interpretation of third-party licences is given.

## A. Claims on the page

| # | Page claim | Official source | Verified behaviour | Accurate? | Change made |
|---|---|---|---|---|---|
| 1 | "Zapier bills by task (each successful action)" | https://help.zapier.com/hc/en-us/articles/8496196837261-How-is-task-usage-measured-in-Zapier | "A task is any successful action that runs in Zapier." Triggers, Filter and Paths steps, and built-in utilities (Formatter, Delay, Looping and others) do not use tasks | Yes | None |
| 2 | "Make [bills] by credits (since 27 August 2025)" | https://help.make.com/credits, plus the date from https://help.make.com/coming-soon-credits-as-new-billing-unit-in-make | "Effective August 27th, 2025, we're replacing operations with credits as our billing unit." Most modules use 1 credit per operation; some AI and advanced modules use more | Yes | Citation changed to the current reference page (https://help.make.com/credits). The "coming soon" page is kept as the source of the date |
| 3 | "n8n Cloud [bills] by workflow execution" | https://n8n.io/pricing/ | "Pricing is based on monthly workflow executions, regardless of complexity." | Yes | None |
| 4 | "self-hosted n8n runs under n8n's Sustainable Use License" | https://github.com/n8n-io/n8n/blob/master/LICENSE.md | Most of the source is under the Sustainable Use License. Files marked `.ee` are not; they need an n8n Enterprise License | **Partly**: overstated for the whole product | Reworded to: "n8n publishes most of its code under its Sustainable Use License, and its enterprise features under a separate licence; check which applies to your use." No interpretation of permitted uses is given |
| 5 | Power Automate: Premium $15 per user per month, including attended desktop automation; Process $150 per bot per month for unattended bots; Hosted Process $215 per bot per month on a Microsoft-hosted VM; all paid yearly | https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing | All four figures match the pricing page. Microsoft notes that prices vary by currency, country, region and organization | Yes | None. The page already says prices are list prices, checked on a date |

## B. Claims in the brief that are not on the current page

These were verified for completeness. **None was added to the page:** they are plan-specific details that would date quickly and are not needed for a buyer choosing a BPA provider.

| Topic | Verified fact (17 Dec 2026) | Source |
|---|---|---|
| Zapier polling intervals | Free 15 min; Professional 2 min; Team and Enterprise 1 min. Instant (webhook) triggers also exist | https://help.zapier.com/hc/en-us/articles/8496244568589-How-Zap-triggers-work |
| Zapier Autoreplay | Professional, Team and Enterprise only. Automatically replays errored Classic Zap runs. The current page does not state the retry count or schedule | https://help.zapier.com/hc/en-us/articles/8496241726989 |
| Make incomplete executions | "Incomplete executions are disabled by default." They are turned on in scenario settings | https://help.make.com/incomplete-executions |
| Make automatic retry | Retries incomplete executions caused by rate-limit, connection and module-timeout errors: 8 attempts with backoff (1, 10, 10, 30, 30, 30 min, 3 h, 3 h) | https://help.make.com/automatic-retry-of-incomplete-executions |
| OpenAI Structured Outputs | Constrains completed, non-refusal output to the supplied JSON Schema. JSON mode only guarantees valid JSON. Refusals and truncated output still need handling | https://developers.openai.com/api/docs/guides/structured-outputs |
| Anthropic structured outputs | Called "Structured outputs" (JSON outputs and strict tool use); generally available | https://platform.claude.com/docs/en/build-with-claude/structured-outputs |
| OWASP Top 10 for LLM Applications | 2026 edition; LLM01:2026 is Prompt Injection, as in 2025 | https://genai.owasp.org/top-10-for-llm-applications-2026/ |

## C. Non-vendor technical statements on the page

The reliability section describes general engineering practice and names no vendor behaviour:
- least privilege
- validation
- duplicate prevention with stable IDs
- paced retries
- alerts and exception queues
- audit logs and retention

It needs no vendor citation. It promises no uptime or reliability level.
