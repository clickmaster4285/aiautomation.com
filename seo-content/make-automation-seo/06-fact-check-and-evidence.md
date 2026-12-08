# 06 · Fact check and evidence

Checked on 8 December 2026 against Make's own help centre, pricing page and announcements. Make changes its plans, credit rates and AI features often, so **re-check the starred items before relying on them**. Confidence levels: High means confirmed on an official Make page. Medium means it is on an official page that may be out of date, or confirmed only by Make staff posts.

## Used on the page

| # | Claim on the page | Source | Confidence |
|---|---|---|---|
| 1 | Make replaced operations with credits as its billing unit on 27 Aug 2025. Balances were converted 1:1, and most modules still use 1 credit per run. | help.make.com/introducing-credits-new-billing-unit-live-in-make; help.make.com/credits | High |
| 2 | A trigger uses 1 credit per run even when it returns no data. A search uses 1 per run whatever the number of results. An action uses 1 per bundle processed. | help.make.com/how-features-use-credits | High |
| 3 | Routers, filters and error handlers use no credits. | help.make.com/how-features-use-credits | High |
| 4 | Iterators and aggregators use 1 credit each time they run. | help.make.com/aggregator; Make Academy "Credit consumption in Make" | High |
| 5 | Make Code uses 2 credits per second of run time. | help.make.com/how-features-use-credits; the-make-code-app-is-available | High |
| 6* | Make AI provider modules are billed partly on tokens and depend on the model. With your own provider key, Make charges per operation and the provider bills tokens. | help.make.com/credit-usage-for-ai-agents; help.make.com/credits | High |
| 7* | A change to AI credit usage was announced for 10 Dec 2026. | help.make.com/credits (notice) | High; re-check after 10 Dec |
| 8* | The shortest schedule interval is 15 minutes on Free and 1 minute on paid plans. | make.com pricing table; Make Academy | Medium-high |
| 9 | Error handlers are Retry (formerly Break), Skip (formerly Ignore), Resume, Commit and Rollback. Rollback is the default when no handler is set and incomplete executions are off. | help.make.com/Overview-of-error-handling; community.make.com "Error handlers Update" (Make staff) | High. The date of the rename isn't confirmed, so the page gives none |
| 10 | With incomplete executions on, a failed run is stored, and ConnectionError and RateLimitError are retried automatically. The setting is off by default, and stored runs count against storage. | help.make.com/incomplete-executions | High |
| 11* | Execution logs are kept for 30 days on Core, Pro and Teams and 60 days on Enterprise (7 on Free). | make.com pricing table; Make Community answers | Medium. The page attributes it to the pricing page |
| 12 | Webhook logs are kept for 3 days, or 30 days on Enterprise. | help.make.com/webhooks | High |
| 13 | A run stops with a warning after 45 minutes, or 10 minutes on Free. | help.make.com/fix-errors-and-warnings (ExecutionInterruptedError) | High. The older pricing table says 40 and 5 minutes, so the page uses the help centre |
| 14 | The webhook queue is limited by plan, and Make rejects data once the queue is full. | help.make.com/webhooks | High. The page gives no numbers |
| 15 | Each organization has a US or EU data zone that can't be changed after creation. | help.make.com/ai-providers-and-data-zones-in-make; help.make.com/organizations | High |
| 16* | An EU zone doesn't guarantee that AI requests are processed in the EU. Some AI features always go to the US, and with your own provider the routing depends on that provider. | help.make.com/ai-providers-and-data-zones-in-make | High |
| 17 | Make states it holds a SOC 2 Type II report (shared on request) and ISO 27001, encrypts data at rest and in transit, and describes itself as GDPR compliant. | make.com/en/security | High that Make says this; presented as Make's own statement |
| 18 | The MCP server lets clients such as Claude or ChatGPT run scenarios. Scenarios must be active with on-demand scheduling, and access is controlled by scopes and toolboxes. | help.make.com/make-mcp-server; help.make.com/mcp-toolboxes | High |
| 19 | Make Grid maps scenarios, webhooks and apps, is on paid plans, and shows each user only the scenarios they can view. | help.make.com/introduction-to-make-grid | High |
| 20 | Data stores take their storage from the plan. | help.make.com/data-stores | High |
| 21 | Integromat was renamed Make in 2022 (launched 22 Feb 2022). | make.com/integromat-evolves-to-make; Make 2022 year in review | High |
| 22 | Make's partner directory shows partner tiers. | make.com/partners-directory | High |

## Worked example arithmetic

For an 8-line order: trigger (1) + search (1) + iterator (1) + 8 data store lookups (8) + aggregator (1) + 3 final actions (3) = 15 credits, with the filter and router using 0. At 400 orders a month that is 6,000 credits. This is labelled as an illustration and uses only the counting rules in rows 2 to 4.

## Not used

- **Dollar prices, credit pack sizes and overage rates:** they change often and the rules forbid them.
- **Pricing-page run limits of 40 and 5 minutes:** they conflict with the help centre, which gives 45 and 10.
- **Webhook rate limits:** two help pages disagree (300 per 10 seconds vs 30 per second).
- **Plan availability of the on-premise agent:** the only source is a 2023 community post.
- **Whether your own AI provider key is on all paid plans or only Pro and above:** two Make pages disagree.
- **Make "success story" percentages,** such as CMCC's "cuts workflow mapping 50%": vendor claims.
- **Partner claims seen in the search results:** they can't be verified.
