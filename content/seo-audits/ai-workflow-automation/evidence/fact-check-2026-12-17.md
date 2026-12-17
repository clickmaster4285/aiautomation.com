# Fact-check: content/services/ai-workflow-automation.ts

Checked: 17 Dec 2026. Every source below was opened again on 17 Dec 2026. Nothing was carried over from the 11 Dec fact-check without being re-read. Quotes are verbatim from the fetched pages.

## Verdict summary

| # | Claim | Verdict |
|---|---|---|
| 1 | Zapier task billing | Correct |
| 2 | Zapier polling 15 / 2 / 1 / 1 min; plan names | Correct |
| 3 | Zapier Autoreplay: 5 retries over about 10.5 h | Correct, but add a qualifier (paid plans, must be enabled) |
| 4 | Make credits since 27 Aug 2025, AI modules | Correct |
| 5 | Make auto-retry up to 8 times | Needs change (only if "Store incomplete executions" is on, which is off by default; error types are narrower) |
| 6 | n8n Community free, per-execution billing, SUL | Correct, with a small wording fix to the licence (add "or personal") |
| 7 | OpenAI Structured Outputs, August 2024 | Correct |
| 8 | Anthropic structured outputs GA 4 Feb 2026 | Correct |
| 9 | OWASP LLM Top 10 2026, Aug 2026, #1 / #3 / #10 | Correct |
| 10 | Other third-party statements | No other issues found |

---

## 1. Zapier task billing: CORRECT

Page text: "Billing is per task: each successful action step counts, while triggers, filters, formatting and delays do not."

- https://help.zapier.com/hc/en-us/articles/8496196837261 ("How is task usage measured in Zapier?")
  - "A task is any successful action that runs in Zapier."
  - "Zap triggers never use tasks."
  - Listed as not counting: "Any Filter or Paths step." Steps for the Zapier apps Formatter, Delay, Looping, Sub-Zap, Digest and others are also excluded.
- https://zapier.com/pricing: "A task is counted whenever Zapier successfully completes a unit of work for you."
- Optional nuance: AI by Zapier steps can cost more than one task. The help page says the cost "Depends on the model tier you select." The page does not need to change, but you could add "most actions use one task" if you want to be precise.

## 2. Zapier polling intervals and plan names: CORRECT

- https://help.zapier.com/hc/en-us/articles/8496244568589 ("How Classic Zap triggers work"): the table gives Free "15 minutes", Professional "2 minutes", Team "1 minute", Enterprise "1 minute".
- https://zapier.com/pricing: "Polling time: How often Zapier checks for new data to start your Zap." It lists Free "15 min", Professional "2 min", Team "1 min" and Enterprise "1 min", the same for Next Gen and Classic Zaps.
- Current plan names: Free, Professional (also shown as "Pro"), Team, Enterprise.

## 3. Zapier Autoreplay: CORRECT, add a qualifier

- https://help.zapier.com/hc/en-us/articles/19220226086797 ("What is replay?")
  - "Zapier will attempt to replay the step up to 5 times."
  - "The final replay will occur about 10 hours, 35 minutes after the first error."
  - "You can enable autoreplay account-wide for all Classic Zaps in your account, or on a per-Zap basis."
  - Available on Professional, Team and Enterprise, not on Free. "Autoreplay will not replay Classic Zap runs with an on hold status."
- Suggested wording: "Zapier's Autoreplay, available on paid plans once switched on, retries an errored run up to five times over roughly ten and a half hours"

## 4. Make credits: CORRECT

- https://help.make.com/coming-soon-credits-as-new-billing-unit-in-make
  - "Effective August 27th, 2025, we're replacing operations with credits as our billing unit."
  - "Certain features, including some AI modules, will consume credits differently based on usage-based factors."
- https://help.make.com/credits
  - Non-AI apps use 1 credit per operation. Some Make AI Content Extractor modules use 2 or 10 credits per operation.
  - Make's AI Provider uses credits "based on tokens and operations."
  - With your own connection (OpenAI, Anthropic Claude and similar), you pay Make credits based on operations and pay the AI provider directly for tokens. Custom AI provider connections require a paid plan.
- Optional: add "(on paid plans)" after "your own OpenAI or Claude connection".

## 5. Make automatic retry: NEEDS CHANGE

Page text: "Make automatically retries runs that hit rate limits, connection errors or timeouts up to eight times."

- https://help.make.com/automatic-retry-of-incomplete-executions
  - "Make automatically retries incomplete executions that have been created because of:" RateLimitError, ConnectionError and ModuleTimeoutError, with 8 scheduled retries. The last one comes 7 hours 51 minutes after the original run.
  - "Make doesn't retry these error types automatically by default." This refers to the other error types.
  - "In addition, the retry doesn't start when the original scenario is running already."
  - Incomplete executions from the Retry error handler are retried only "with the automatic run completion enabled." The default for that handler is 3 attempts.
- https://help.make.com/incomplete-executions
  - "Incomplete executions are disabled by default." The setting is **Store incomplete executions** in Scenario settings.
- The auto-retry works on stored incomplete executions, so it only happens when that setting is switched on. "Timeouts" means module timeouts specifically.
- Suggested wording: "and, when storing incomplete executions is switched on (it is off by default), Make automatically retries runs that hit rate-limit, connection or module-timeout errors up to eight times over about eight hours."
- Design note: the "we match records by ID" point still applies.

## 6. n8n: CORRECT, small licence wording fix

- https://docs.n8n.io/hosting/community-edition-features/
  - "**Community edition**: the free edition. This is what n8n runs without a license key."
  - "Use the **Community edition** to self-host n8n for free with almost the complete feature set."
- https://n8n.io/pricing/
  - Pricing is "based on monthly workflow executions, regardless of complexity." It "doesn't matter how many steps are in the workflow or how much data it processes."
  - Plans: Starter, Pro, Business, Enterprise.
- https://github.com/n8n-io/n8n/blob/master/LICENSE.md (Sustainable Use License, Limitations)
  - "You may use or modify the software only for your own internal business purposes or for non-commercial or personal use."
- Suggested wording: "Its Sustainable Use License allows use only for your own internal business purposes or for non-commercial or personal use."

## 7. OpenAI Structured Outputs, August 2024: CORRECT

- https://openai.com/index/introducing-structured-outputs-in-the-api/ (published August 6, 2024)
  - "We are introducing Structured Outputs in the API—model outputs now reliably adhere to developer-supplied JSON Schemas."

## 8. Anthropic structured outputs GA 4 Feb 2026: CORRECT

- https://claude.com/blog/structured-outputs-on-the-claude-developer-platform (originally published November 14, 2025, with an update dated "Feb 4, 2026")
  - "Now generally available (GA) natively on the Claude Developer Platform and in Amazon Bedrock"
- https://platform.claude.com/docs/en/build-with-claude/structured-outputs: the feature is marked stable on every listed platform, and the page has no beta header. Only the Go struct-schema helper is noted as beta.

## 9. OWASP Top 10 for LLM Applications 2026: CORRECT

- https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/: dated August 3, 2026 under the heading "OWASP GenAI LLM Top 10 2026".
- https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/blob/main/2026/README.md: release date August 4, 2026, status "Published".
  - LLM01:2026 Prompt Injection
  - LLM02:2026 Sensitive Information Disclosure
  - LLM03:2026 Excessive Agency
  - LLM04:2026 Supply Chain
  - LLM05:2026 Data and Model Poisoning
  - LLM06:2026 Unbounded Consumption
  - LLM07:2026 Misinformation
  - LLM08:2026 Hidden Context Exposure
  - LLM09:2026 Vector and Embedding Weaknesses
  - LLM10:2026 Improper Output Handling
- https://genai.owasp.org/2026/09/01/owasp-genai-security-project-unveils-2026-top-10-for-llm-applications-new-agent-control-standard-and-sponsors-as-community-tops-30000-members/: "Excessive Agency, now number three."
- "Published in August 2026" holds. The two OWASP sources differ by one day (3 vs 4 Aug), so keep the month only. The 1–2 Sep press release is a later announcement, not the publication.

## 10. Other third-party statements in the file

- Line ~587: "n8n can be self-hosted when data must stay on your infrastructure." Supported by the n8n docs under #6.
- Line ~629: Zapier and Make are described as visual platforms. This is descriptive and needs no source.
- Line ~145 (worked example): it names OpenAI, Anthropic and Google models and QuickBooks or Xero as accounting systems. This is illustrative, and the capabilities are supported by the integration sources below.
- Line ~394: "Platform details above are correct as of December 2026". Still true once the fix in #5 is applied.
- No other third-party facts were found.

---

## Integration capability sources (checked 17 Dec 2026)

| App | Primary URL | Verbatim quote |
|---|---|---|
| Gmail (Google Workspace) | https://developers.google.com/workspace/gmail/api/guides | "The Gmail API is a RESTful API that lets you access Gmail mailboxes and send mail." |
| Google Sheets (Google Workspace) | https://developers.google.com/workspace/sheets/api/guides/concepts | "The Google Sheets API is a RESTful interface that lets you read and modify a spreadsheet's data." |
| Slack | https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks/ | "Incoming webhooks are a way to post messages from apps into Slack." |
| Microsoft Teams | https://learn.microsoft.com/en-us/graph/api/chatmessage-post | "Send a new chatMessage in the specified channel or a chat." (Microsoft Graph v1.0) |
| QuickBooks Online | https://www.make.com/en/integrations/quickbooks | "Reconcile your company's books by connecting QuickBooks to instantly organize invoices, track bills, and monitor expenses." The page lists the modules Create a Bill, Watch Payments and Create a Customer. |
| Xero | https://zapier.com/apps/xero/integrations | "Zapier connects to Xero via oauth." The page lists the trigger New Bill and the action Create Sales Invoice. |
| Shopify | https://shopify.dev/docs/apps/build/webhooks | "Shopify webhooks are useful for keeping your app in sync with Shopify data." |
| Airtable | https://airtable.com/developers/web/api/introduction | "The Airtable API can be used to integrate your data in Airtable with any external system." |
| HubSpot | https://developers.hubspot.com/docs/api/webhooks | "The webhooks journal API enables third-party integrators to subscribe to real-time events" |

Notes on the integration sources:
- **QuickBooks:** Intuit's own developer page (developer.intuit.com/.../webhooks) rendered with no body text, and an Intuit support URL returned 404. Zapier's QuickBooks app pages returned HTTP 500. Make's page is the primary source used. It says "QuickBooks", not explicitly "QuickBooks Online". Re-check Intuit's page in a browser if a QuickBooks Online-specific source is required.
- **Xero:** Xero's developer pages (Accounting API overview and webhooks) rendered with no body text, so the Zapier app page is used instead.
- **HubSpot:** the api-reference overview page has no capability sentence, so the webhooks page is used.
