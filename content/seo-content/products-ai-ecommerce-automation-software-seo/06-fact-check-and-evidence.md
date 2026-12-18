# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (45 entries).

## Notes

- Every vendor and rule page was fetched with curl, so the quotes are verbatim. help.shopify.com and shopify.dev show no page dates ("fetched 10 Dec 2026").
- Names as of December 2026: "Shopify Magic" help now redirects to "AI-powered tools"; Pulse is "Sidekick suggestions"; Shopify's marketing agent is "Campaign Autopilot"; Klaviyo's AI marketing agent is "Composer"; Zapier help says "Classic Zap"; Shopify's mid plan is "Grow".
- Flow is a free app on Basic, Grow, Advanced and Plus (Help Center). The dev-store page says Plus "Includes ... Shopify Flow"; the page follows the Help Center. The "Plus only" claim in some search results is out of date.
- PECR fines: DUAA 2025 s.115 and Sch 13 apply DPA 2018 s.157 to PECR from 5 Feb 2026 (S.I. 2026/82); the higher maximum is £17.5m or 4% of worldwide turnover, whichever is higher.
- TCPA: 47 CFR 64.1200(a)(10) rewritten effective 25 Nov 2026 (91 FR 67214); exclusive opt-out methods allowed if disclosed; 10 business days still applies. Further NPRM, reply comments due 28 Dec 2026.
- eCFR pages (16 CFR 316.3, 465; 47 CFR 64.1200) were read through the eCFR API, not opened by hand (sources.ts header rule). Open them by hand before publishing.
- GDPR Art 28 and the ePrivacy text came from publications.europa.eu because EUR-Lex blocked automated requests.

## Deliberately not used

Zapier, Make and n8n billing units (not re-verified); EU AI Act Art 50 timing (possible Digital Omnibus change unchecked); the FTC CAN-SPAM guide (page not found); theme-code leftovers as a vendor fact (written as advice); every price and statistic in 02.

---

# Appendix A · Vendor research notes

Fetched 10 Dec 2026 with curl (no WebFetch used, so every quote below is verbatim from the fetched HTML, whitespace normalised). Raw text: C:/Users/pc/AppData/Local/Temp/claude/s/451142287310/scratchpad/ecom/raw/<name>.txt
Date column: the page's own date where it shows one; otherwise "no page date (fetched 10 Dec 2026)". help.shopify.com and shopify.dev pages show no visible date.

## 1. Shopify Flow

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Shopify | What Flow is | "Shopify Flow is an ecommerce automation platform that you can use to automate tasks and processes within your store and across your apps ... by creating workflows using triggers, conditions, and actions." | https://help.shopify.com/en/manual/shopify-flow | no page date (fetched 10 Dec 2026) |
| Shopify | Plans | "Shopify Flow is a free app available on the Basic, Grow, Advanced, and Plus plans." | same | same |
| Shopify | HTTP request by plan | "Stores on the Grow, Advanced, and Plus plans can use the Send HTTP Request action." / "Stores on the Plus plan can use tasks created by custom partner apps." | same | same |
| Shopify | Usage limits | "Stores are given different usage limits in Shopify Flow according to the API limits governed by their plan." | same | same |
| Shopify | HTTP action (plan + timeout) | "This action is only available to the Shopify Plus, Advanced, or Grow plans." / "After Flow sends your HTTP request, it waits for a maximum of 30 seconds for an HTTP response code ... Later, it retries the request." | https://help.shopify.com/en/manual/shopify-flow/reference/actions/send-http-request | no page date |
| Shopify | HTTP 4XX handling | "Retry - Retry for up to 24 hours until receiving a different response code or timing out." / "Fail - Fail the workflow run." | same | same |
| Shopify | Triggers / conditions / actions / connectors | "A trigger is an event that starts a workflow ... A condition determines whether an action is taken, based on criteria that you set." / "Actions can add order tags, remove customer tags, or hold fulfillment orders. Actions can also send emails or send HTTP requests to external services." / "Connectors are actions provided by Flow that support features from third-party services, such as Slack or Google Sheets." | https://help.shopify.com/en/manual/shopify-flow/reference/limitations (canonical: Shopify Flow reference) | no page date |
| Shopify | Connectors to apps | "Connectors let you use specific apps to create triggers based on information from the app, or to create an action that uses an app." | https://help.shopify.com/en/manual/shopify-flow/reference/connectors | no page date |
| Shopify | Generate text connector (AI) | "The Generate text action sends a prompt to OpenAI and returns the generated text." / "Shopify Flow calls the legacy OpenAI completions API to generate text." / Model "Defaults to `gpt-3.5-turbo-instruct`." | https://help.shopify.com/en/manual/shopify-flow/reference/connectors/generate-text | no page date |
| Shopify | Run logs and retention | "After a workflow executes, Flow provides a log of what happened, called a workflow run" / "Workflow runs are stored for 14 days after a run has completed. After 14 days, the run is removed from the system and is no longer available." | https://help.shopify.com/en/manual/shopify-flow/manage/monitor | no page date |
| Shopify | Manual retry | "A manual retry can help you troubleshoot your workflow and fix issues on past runs" / "Manually retrying will use the same trigger data as the original run" | https://help.shopify.com/en/manual/shopify-flow/manage/manual-retry | no page date |
| Shopify | Testing workflows | "A workflow test doesn't take actions such as sending notifications, updating orders or products, or making any changes to your live store data." (3 ways: recording events, creating events, Sidekick-generated events) | https://help.shopify.com/en/manual/shopify-flow/manage/test-workflow | no page date |
| Shopify | Apps extend Flow | "As a developer, you can integrate your app with the Flow platform through custom tasks, such as triggers and actions." / "As a developer you cannot create a condition task." | https://shopify.dev/docs/apps/build/flow | no page date |

## 2. Sidekick and "Shopify Magic" (renamed)

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Shopify | RENAME: the old Shopify Magic URL now redirects to "AI-powered tools"; the words "Shopify Magic" do not appear on it | Canonical of /productivity-tools/shopify-magic = https://help.shopify.com/en/manual/ai-powered-tools ; page title "AI-powered tools" | https://help.shopify.com/en/manual/ai-powered-tools | no page date |
| Shopify | Sidekick definition + approval | "Sidekick works with your store's data and presents changes for your review before applying them." | https://help.shopify.com/en/manual/ai-powered-tools/sidekick | no page date |
| Shopify | Builds Flow automations | "Automate tasks : Sidekick can build Shopify Flow workflows that do repeated work for you." | same | same |
| Shopify | Other capabilities | "Calculate with code : Sidekick can write and run its own code to forecast, compare, or summarize your store data." / "Search the web : ... it cites the sources that it uses." / "You can ask Sidekick to handle tasks , such as editing orders, and to create content , such as product descriptions and images. Sidekick can also generate custom apps ." | same | same |
| Shopify | Pulse renamed | "Sidekick can also display Sidekick suggestions , formerly known as Pulse, on Shopify Home." | same | same |
| Shopify | Approval rule + usage limit | "Sidekick can't change your live store without your approval." / "Sidekick has a daily usage limit for each store, based on your Shopify plan. Everyone who works in your store shares the limit. If your store reaches the limit, then Sidekick chat and some other AI-powered features, such as generating product descriptions, are unavailable until the limit resets." | https://help.shopify.com/en/manual/ai-powered-tools/sidekick/set-up | no page date |
| Shopify | Flow building, user turns it on | "Build a Shopify Flow workflow that cancels or refunds orders that meet the conditions that you describe. You review the workflow and turn it on." | https://help.shopify.com/en/manual/ai-powered-tools/sidekick/help-and-guidance | no page date |
| Shopify | Reports | "Generate custom ShopifyQL queries in the ShopifyQL query editor that help you create new data explorations or customize existing reports." | same | same |
| Shopify | Staff permissions | "Sidekick uses your staff permissions." (stated in Shopify Payments context) | same | same |
| Shopify | Order editing | "Edit existing orders to add products, adjust item quantities, or manage line item discounts." | same | same |
| Shopify | Product descriptions (replaces "Magic" description generator) | "Sidekick can write and edit text for your store, such as product descriptions, blog posts, and email copy." / "Fields that Sidekick fills in are highlighted in purple, so you can review the changes before you accept them ." | https://help.shopify.com/en/manual/ai-powered-tools/sidekick/generate-content | no page date |
| Shopify | In-editor writing | "Sidekick also works inside the pages that you edit. When you click the icon, Sidekick writes text for the following: Blog posts / Online store pages / Product descriptions / Shopify Messaging emails / Content in the theme editor" | https://help.shopify.com/en/manual/ai-powered-tools | no page date |
| Shopify | Availability caveat | "Many of these features are available at no additional cost, but availability can vary by plan, device, and language." / "AI outputs can contain errors, so review anything a tool creates or changes." | same | same |
| Shopify | Marketing agent | "Campaign Autopilot is the marketing agent in your Shopify admin that creates and runs marketing campaigns across your connected channels." | https://help.shopify.com/en/manual/ai-powered-tools/sidekick/generate-content | no page date |
| Shopify | Third-party AI tools | "You can connect your store to third-party AI tools , such as ChatGPT, Claude, Gemini, Grok, Muse, Perplexity, and Microsoft Copilot." / "You control what data is shared and what access each tool has." | https://help.shopify.com/en/manual/ai-powered-tools | no page date |

## 3. Shopify webhooks (delivery guarantees)

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Shopify | Retries + removal | "Shopify retries failed webhook calls up to eight times in a four-hour period , but if failures persist, the subscription is removed." / "After 8 failed delivery attempts, Shopify stops attempting delivery." / "Each time a delivery fails, the interval before the next retry increases." | https://shopify.dev/docs/apps/build/webhooks/troubleshooting-webhooks | no page date |
| Shopify | Retries + deletion detail | "If Shopify receives no response or an error, it retries 8 times over the next 4 hours. After 8 consecutive failures, the subscription is automatically deleted if it was configured using the Admin API. Warning emails are sent to the app's emergency developer email address." | https://shopify.dev/docs/apps/build/webhooks/ignore-duplicates | no page date |
| Shopify | Duplicates | "Shopify minimizes duplicate deliveries, but your app might receive the same webhook more than once, for example after a network timeout or a retry." / "use the X-Shopify-Webhook-Id header to detect and skip duplicates" | same | same |
| Shopify | 5-second response | "...for ensuring you respond within five seconds." | same | same |
| Shopify | Ordering | "As with other webhook systems, Shopify doesn't guarantee ordering within a topic, or across different topics for the same resource. For example, it's possible that a products/update webhook might be delivered before a products/create webhook." | https://shopify.dev/docs/apps/build/webhooks/best-practices | no page date |
| Shopify | Reconcile | "Your app shouldn't rely on receiving data from Shopify webhooks. Webhook delivery isn't always guaranteed, and your app can miss or mishandle events for other reasons, such as handler failures or downtime. For redundancy, use reconciliation jobs to periodically fetch data from Shopify so that your app stays consistent with Shopify's data." | same | same |

## 4. Admin API rate limits

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Shopify | Basis | "Calls to the GraphQL Admin API are limited based on calculated query cost, which means you should consider the cost of requests over time rather than the number of requests." / "GraphQL Admin API rate limits are based on the combination of the app and store." | https://shopify.dev/docs/apps/build/apis/graphql-admin/rate-limits | no page date |
| Shopify | By plan (restore rate / bucket) | Table: "Standard 100 points/second 2,000 points; Advanced 200 points/second 4,000 points; Shopify Plus 1,000 points/second 20,000 points; Shopify for enterprise (Commerce Components) 2,000 points/second 40,000 points" | same | same |
| Shopify | Algorithm | "Limits are enforced with a leaky bucket : your quota refills continuously, so short bursts are fine as long as your average cost stays under the restore rate." | same | same |
| Shopify | Single query cap | "A single query may not exceed a cost of 1,000 points, regardless of plan limits." | same | same |
| Shopify | Variant throttle | "The variant creation throttle doesn't apply to stores on the Shopify Plus plan." | https://shopify.dev/docs/api/usage/limits | no page date |
Note: the old shopify.dev/docs/api/usage/limits page no longer lists the figures; it points to the GraphQL Admin API rate limits page above. The table's plan label is "Standard" (the page does not define which plans it covers).

## 5. Access scopes, protected customer data, compliance webhooks

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Shopify | Least privilege | "Request only the data your app needs to function. Any scope that writes a resource also grants read access to it, so request the write scope only when your app needs both. Shopify restricts access to scopes for apps that don't have a legitimate use for the associated data." | https://shopify.dev/docs/api/usage/access-scopes | no page date |
| Shopify | 60-day order window | "By default, read_orders provides read access and write_orders provides read and write access to orders created within the last 60 days." | same | same |
| Shopify | Which level | "If you're using only protected customer data, then you must meet the level 1 requirements." / "If you're using protected customer data including name, address, phone, or email fields, then you must meet all of the level 1 and 2 requirements." | https://shopify.dev/docs/apps/launch/protected-customer-data | no page date |
| Shopify | Level 1 (selection) | "Process only the minimum personal data required to provide app functionality to merchants." / "Apply retention periods to make sure that personal data isn't kept for longer than needed." / "Encrypt data at rest and in transit." / "If you use personal data for automated decision-making and those decisions might have legal or significant effects, then you must allow customers to opt out." | same | same |
| Shopify | Level 2 | "Encrypt your data backups." / "Keep test and production data separate." / "Have a data loss prevention strategy." / "Limit staff access to protected customer data." / "Require strong passwords for staff accounts." / "Keep an access log to protected customer data." | same | same |
| Shopify | Review | "Public apps need a review to access level 1 and level 2 protected customer data. For custom apps, you request both levels in the Dev Dashboard, and Shopify grants them right away ." | same | same |
| Shopify | Compliance webhooks | "Every app that's distributed through the Shopify App Store must subscribe to the following compliance webhook topics: customers/data_request customers/redact shop/redact" | https://shopify.dev/docs/apps/build/compliance/privacy-law-compliance | no page date |
| Shopify | 30-day action | "Complete the action within 30 days of receiving the request." | same | same |
| Shopify | shop/redact timing | "48 hours after a store owner uninstalls your app, Shopify sends a payload on the shop/redact topic with the store's shop_id and shop_domain ." ... "delete all data that your app stores for that store (Merchant Data) within 30 days of uninstall" | same | same |

## 6. WooCommerce

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| WooCommerce | Auto-disable | "WooCommerce automatically disables a webhook after more than five consecutive delivery failures. A failure is any response that is not a 2xx , 301 , or 302 HTTP status code." / "To increase or decrease the failure threshold, you can use the woocommerce_max_webhook_delivery_failures filter." | https://woocommerce.com/document/webhooks/ | modified 19 May 2026 |
| WooCommerce | Logs | "WooCommerce saves logs of all events that trigger a webhook." | same | same |
| WooCommerce | Action Scheduler | "Action Scheduler is a scalable, traceable job queue for handling large sets of tasks within WordPress. It's widely used to manage millions of WooCommerce Subscriptions payments, WooCommerce webhooks, and events or emails for other extensions/plugins." | https://woocommerce.com/document/understanding-the-woocommerce-system-status-report/scheduled-actions/ | modified 29 Sep 2025 |
| WooCommerce | WP-Cron dependency | "By default, it relies on WP-Cron, which means it is also dependent on site traffic. You can also set up custom server-side cron jobs to run WP-Cron independently" | same | same |
| WooCommerce | WooCommerce AI (new) | "WooCommerce AI adds an assistant to your WordPress admin so you can ask questions about your store, work on unpublished product drafts, and review supported changes before applying them." | https://woocommerce.com/document/woocommerce-ai/ | published 23 Oct 2026 |
| WooCommerce | Requirements | "WooCommerce AI 0.8.0 requires WordPress 7.1 or later, WooCommerce 11.0 or later, and PHP 7.4 or later." / "Your store and your user account must both be connected to WordPress.com." | https://woocommerce.com/document/woocommerce-ai/install-and-connect/ ; https://woocommerce.com/document/woocommerce-ai/assistant-chat/ | published 23 Oct 2026 |
| WooCommerce | Review/undo caveat | "When you ask the assistant to create or edit a draft product or coupon, it may save the change immediately without a review card." / "Undo is available for supported operations, but it cannot reverse every action or side effect." / "Use a test store when learning the workflow." | https://woocommerce.com/document/woocommerce-ai/review-and-undo/ | modified 10 Nov 2026 |

## 7. BigCommerce

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| BigCommerce | Webhook duplicates + retries | "Duplication of webhook callbacks may occasionally occur due to various factors such as network issues, retries, or other anomalies." / "If at any point in the two minute window the success/failure ratio dips below 90% , the destination URI's domain will be blocklisted for three minutes ." / retries listed at 60, 180, 300, 600, 900, 1800, 3600 seconds (list continues on page) | https://developer.bigcommerce.com/docs/integrations/webhooks | no page date |
| BigCommerce | Inactivity | "A webhook subscription becomes deactivated after 90 days of inactivity." | same | same |

## 8. Klaviyo

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Klaviyo | Flows | "A flow is a sequence of automated actions (e.g., sending messages) triggered by a behavior or event." / "you can choose from the following triggers: list, segment, metric, date property, price drop, or low inventory." | https://help.klaviyo.com/hc/en-us/articles/115002774932 | Updated 3 Nov 2026 |
| Klaviyo | Abandoned cart trigger | "Most pre-built abandoned cart flows trigger based on the Started Checkout metric, which triggers when someone enters their information at checkout and moves to the next step of the process, but some ecommerce integrations track the Added to Cart metric" | https://help.klaviyo.com/hc/en-us/articles/115002779411 | Updated 24 Oct 2026 |
| Klaviyo | Sync caveat | "If you're using an integration besides Shopify or Bigcommerce, we may not sync Started Checkout data immediately." | same | same |
| Klaviyo | Composer (AI marketing agent) | "Composer is Klaviyo's AI marketing agent." / "Composer does not send or publish campaigns, flows, or messages without your sign-off." | https://help.klaviyo.com/hc/en-us/articles/52230280693403 | updated 3 Nov 2026 |
| Klaviyo | Customer Agent | "Customer Agent is Klaviyo's AI agent that resolves shopper inquiries on your behalf — on every channel your shoppers use to reach you: web chat, email, SMS, and WhatsApp." / "It can track orders, answer product and brand questions, recommend products, process returns and exchanges, manage subscriptions, and hand off ..." | https://help.klaviyo.com/hc/en-us/articles/37659268052635 | updated 27 Jan 2026 |
| Klaviyo | Tool permissions | "Customer Agent includes five profile tools. Review their permissions before use: tools can be available directly, only through skills, or blocked." | https://help.klaviyo.com/hc/en-us/articles/50972391959835 | updated 12 Nov 2026 |

## 9. Gorgias

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Gorgias | Rules | "Rules let you automatically perform actions on tickets based on custom triggers and conditions." / "You can create up to 70 rules, and when active, they apply across all stores and channels in your helpdesk." | https://docs.gorgias.com/en-US/create-rules-to-take-automatic-actions-on-tickets-81746 | "Updated 5 months ago" (approx. Jul 2026) |
| Gorgias | AI Agent Shopify actions | "AI Agent can fully resolve requests from shoppers who want to make changes to their orders, including cancelling an order, changing their shipping address, removing items, and more." | https://docs.gorgias.com/en-US/ai-agent-actions-make-changes-to-shopify-orders-757792 | "Updated 14 days ago" (approx. 26 Nov 2026) |
| Gorgias | Cancel guard | "When the shopper requests an order cancellation, AI Agent checks if the order is unfulfilled . If yes, the order is cancelled and the product(s) is restocked in Shopify." | same | same |
| Gorgias | Address guard | "When the shopper asks to update their address, AI Agent checks if the order is unfulfilled ." / "AI Agent asks the shopper to confirm their updated shipping address." | same | same |
| Gorgias | Action logs | "Each log provides a record of when the Action was used, the result of the Action (whether it succeeded or failed), and any errors that occurred." | https://docs.gorgias.com/en-US/view-event-logs-for-ai-agent-actions-1059784 | "Updated 5 months ago" |

## 10. Zapier, Make, n8n

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Zapier | Two trigger types (note "Classic Zap" naming) | "There are two types of triggers in Zapier: polling or instant." | https://help.zapier.com/hc/en-us/articles/8496244568589-Types-of-triggers-in-Zaps | Updated 8 Dec 2026 |
| Zapier | Polling + dedupe | "Zapier then uses a process called deduplication to check if any of that data is new or updated. The Classic Zap will check if there's new data by comparing each piece of data's unique ID to IDs the Classic Zap has received before." | same | same |
| Zapier | Interval by plan | "Free 15 minutes / Professional 2 minutes / Team 1 minute / Enterprise 1 minute" | same | same |
| Zapier | Instant | "With instant triggers, apps automatically send new data as each trigger event occurs, using webhooks ." | same | same |
| Zapier | Shopify triggers (examples) | "New Abandoned Cart — Triggers whenever a cart is "abandoned" (only open carts)"; "New Cancelled Order"; "New Fraudulent Order — Triggers when an order risk level is medium, high or both." | https://zapier.com/apps/shopify/integrations (zapier.com, not help.zapier.com) | no page date |
| Make | Shopify triggers | Triggers: "Watch products / Watch orders / Watch events / Watch events (advanced)"; "If you add a module with an instant tag, click Create a webhook , then Create a connection ." | https://apps.make.com/shopify | Updated 9 Dec 2026 |
| n8n | Shopify Trigger node exists; credentials | "Access token (recommended): For private apps/single store use." / "To use all functionality in the Shopify node, add the read_orders, write_orders, read_products, and write_products scopes." | https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.shopifytrigger/ ; https://docs.n8n.io/integrations/builtin/credentials/shopify.md | "Last updated 1 month ago" |

## 11. Dev stores / testing

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Shopify | Dev stores | "Dev stores are testing environments that you own and control. They let you build and test your apps in a realistic Shopify environment without affecting any live store." | https://shopify.dev/docs/apps/build/dev-dashboard/development-stores | no page date |
| Shopify | Limits | "Dev stores are for development and testing only. They can't be used in production or process real transactions." / "Dev stores can't be transferred to a client." | same | same |
| Shopify | Plan choice incl. Flow | "The Shopify plan to use: basic , grow , advanced , or plus ." / "Plus : Includes enterprise-level features like Shopify Flow, LaunchPad, and dedicated support." (note: conflicts in tone with the Help Center, which says Flow is on Basic/Grow/Advanced/Plus) | same | same |
| Shopify | Flow test mode | see section 1 (test-workflow page) | | |

## Renames / retirements as of Dec 2026
- "Shopify Magic" help page now redirects to "AI-powered tools"; product-description generation is documented under Sidekick. The brand "Shopify Magic" not found on current pages.
- "Pulse" renamed "Sidekick suggestions".
- Shopify plan named "Grow" appears in Flow plan list (Basic, Grow, Advanced, Plus); the former "Shopify" plan name is not used on these pages.
- Shopify app tooling: "Dev Dashboard" / "Dev stores" terminology on shopify.dev.
- Zapier help now says "Classic Zap".
- Klaviyo's AI marketing agent is called "Composer"; "Marketing Agent" as a product name not found.
- WooCommerce AI: new plugin (docs published 23 Oct 2026, v0.8.0).
- Flow "Generate text" connector still uses legacy OpenAI completions API (default gpt-3.5-turbo-instruct).

## NOT VERIFIED
- Sidekick supported languages and per-plan availability (only "daily usage limit ... based on your Shopify plan" confirmed).
- Exact Flow numeric limits (beyond 14-day run retention, 30 s HTTP timeout, 24 h 4XX retry).
- WooCommerce AI specifically generating product descriptions (page says "work on unpublished product drafts"); WooCommerce's older AI product description feature status.
- developer.woocommerce.com Action Scheduler doc page (404 at tried URLs); used woocommerce.com scheduled-actions doc instead.
- BigCommerce built-in AI product description feature (support URLs tried returned 404).
- Klaviyo "Marketing Agent" name; Customer Agent beta/GA status and plan.
- Zapier: which Shopify triggers are instant vs polling; any Shopify-specific duplicate/missed-event note (help.zapier.com Shopify article URL 404).
- Make: which Shopify Watch modules are instant vs polling (page only says modules may carry an "instant" tag).
- n8n Shopify Trigger event list (current docs page no longer lists events).
- Gorgias exact plan required for AI Agent Actions.

---

# Appendix B · Rules research notes

Checked 10 Dec 2026. All via curl (no WebFetch). Raw text in `ecom/raw/*.txt` / `*.html`.
"Date" = version or effective date shown by the primary source.

## 1. UK PECR reg 22 (email marketing, soft opt-in) + Data (Use and Access) Act 2025

| Topic | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| PECR 22(2) consent | Marketing email to individual subscribers needs prior consent unless (3) or (3A) applies | "Except in the circumstances referred to in paragraph (3) [or (3A)], a person shall neither transmit, nor instigate the transmission of, unsolicited communications for the purposes of direct marketing by means of electronic mail unless the recipient of the electronic mail has previously notified the sender that he consents for the time being to such communications being sent by, or at the instigation of, the sender." | https://www.legislation.gov.uk/uksi/2003/2426/regulation/22 | Latest version 05/02/2026; "no known outstanding effects" |
| PECR 22(3) soft opt-in | 3 conditions: details got during a sale or negotiation; own similar products; simple free refusal at collection and in every message | "(a) that person has obtained the contact details of the recipient of that electronic mail in the course of the sale or negotiations for the sale of a product or service to that recipient; (b) the direct marketing is in respect of that person's similar products and services only; and (c) the recipient has been given a simple means of refusing (free of charge except for the costs of the transmission of the refusal) the use of his contact details for the purposes of such direct marketing, at the time that the details were initially collected, and, where he did not initially refuse the use of the details, at the time of each subsequent communication." | same | same |
| PECR 22(3A) charity soft opt-in (DUAA) | New charity soft opt-in (not relevant to stores, but it's new) | "A charity may send or instigate the sending of electronic mail for the purposes of direct marketing where— (a) the sole purpose of the direct marketing is to further one or more of the charity's charitable purposes; ..." Note on page: "Reg. 22(3A) inserted (5.2.2026) by Data (Use and Access) Act 2025 (c. 18), ss. 114(3), 142(1); S.I. 2026/82, reg. 2(x)" | same | In force 5 Feb 2026 |
| PECR fines raised (DUAA s.115 + Sch 13) | PECR Schedule 1 replaced; DPA 2018 s.157 now applies to PECR. For reg 22 (and 5-8, 14, 19-24) the cap is the "higher maximum amount" | Sch 13 para 18: s.157(2) has effect as if "for 'Part 3 of this Act' there were substituted 'the PEC Regulations'" and "in paragraph (a) ... there were substituted 'regulation 5, 6, 7, 8, 14, 19, 20, 21, 21A, 21B, 22, 23 or 24'". Commencement: "Sch. 13 in force at 5.2.2026 by S.I. 2026/82, reg. 2(z14)"; "S. 115 in force at 5.2.2026 in so far as not already in force by S.I. 2026/82, reg. 2(y)" | https://www.legislation.gov.uk/ukpga/2025/18/schedule/13 ; https://www.legislation.gov.uk/ukpga/2025/18/section/115 | In force 5 Feb 2026 |
| Amount of higher maximum | £17.5m or 4% of worldwide turnover | DPA 2018 s.157(5): "(a) in the case of an undertaking, £17,500,000 or 4% of the undertaking's total annual worldwide turnover in the preceding financial year, whichever is higher, or (b) in any other case, £17,500,000." | https://www.legislation.gov.uk/ukpga/2018/12/section/157 | Fetched 10 Dec 2026 |

Wording tip: "PECR fines now match UK GDPR levels (up to £17.5m or 4% of global turnover) since 5 Feb 2026" is supported. The old £500,000 cap is no longer current.

## 2. US CAN-SPAM

| Topic | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| 7704(a)(3) opt-out mechanism | Working return address or online opt-out, live for 30 days after sending | "...a functioning return electronic mail address or other Internet-based mechanism, clearly and conspicuously displayed, that— (i) a recipient may use to submit ... requesting not to receive future commercial electronic mail messages from that sender ...; and (ii) remains capable of receiving such messages or communications for no less than 30 days after the transmission of the original message." | https://www.law.cornell.edu/uscode/text/15/7704 | Fetched 10 Dec 2026 |
| 7704(a)(3)(B) preference menu | A menu is allowed if it has an "all" option | "...if the list or menu includes an option under which the recipient may choose not to receive any commercial electronic mail messages from the sender." | same | same |
| 7704(a)(4) 10 business days | Stop sending within 10 business days; no selling or passing on the address | "(i) for the sender to initiate the transmission to the recipient, more than 10 business days after the receipt of such request, of a commercial electronic mail message that falls within the scope of the request;" ... "(iv) for the sender ... to sell, lease, exchange, or otherwise transfer or release the electronic mail address of the recipient ... for any purpose other than compliance with this chapter or other provision of law." | same | same |
| 7704(a)(5) ad label, opt-out notice, address | 3 required items | "(i) clear and conspicuous identification that the message is an advertisement or solicitation; (ii) clear and conspicuous notice of the opportunity under paragraph (3) to decline to receive further commercial electronic mail messages from the sender; and (iii) a valid physical postal address of the sender." (5)(B): (i) does not apply where the recipient gave prior affirmative consent. | same | same |
| 16 CFR 316.3(b)-(c) transactional | A message made up only of transactional or relationship content is not "commercial"; order and delivery content counts | "(b) ... the 'primary purpose' of an electronic mail message shall be deemed to be transactional or relationship if the electronic mail message consists exclusively of transactional or relationship content..." "(c)(1) To facilitate, complete, or confirm a commercial transaction that the recipient has previously agreed to enter into with the sender;" "(5) To deliver goods or services, including product updates or upgrades, that the recipient is entitled to receive under the terms of a transaction that the recipient has previously agreed to enter into with the sender." | https://www.ecfr.gov/current/title-16/part-316/section-316.3 (fetched via ecfr versioner API, 2026-12-08) | eCFR current at 8 Dec 2026 |
| 316.3(a)(2) mixed messages | A shipping email with promos is commercial if the subject line reads as an ad, or if the transactional content is not at the start | "(i) A recipient reasonably interpreting the subject line ... would likely conclude that the message contains the commercial advertisement or promotion...; or (ii) The electronic mail message's transactional or relationship content ... does not appear, in whole or in substantial part, at the beginning of the body of the message." | same | same |

## 3. US TCPA / FCC (texts)

| Topic | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| 64.1200(a)(2) | Marketing calls/texts by autodialer or prerecorded voice to mobiles need prior express written consent | "Initiate, or cause to be initiated, any telephone call that includes or introduces an advertisement or constitutes telemarketing, using an automatic telephone dialing system or an artificial or prerecorded voice, to any of the lines or telephone numbers described in paragraphs (a)(1)(i) through (iii) of this section, other than a call made with the prior express written consent of the called party..." | https://www.ecfr.gov/current/title-47/part-64/section-64.1200 | eCFR current (last amended 25 Nov 2026) |
| 64.1200(f)(9) PEWC definition | Signed written agreement; must say consent is not a condition of purchase | "an agreement, in writing, bearing the signature of the person called that clearly authorizes the seller to deliver ... advertisements or telemarketing messages using an automatic telephone dialing system or an artificial or prerecorded voice, and the telephone number..." ... "(B) The person is not required to sign the agreement (directly or indirectly), or agree to enter into such an agreement as a condition of purchasing any property, goods, or services." "(ii) The term 'signature' shall include an electronic or digital form of signature..." | same | same |
| 2024 revocation rule (original) | 89 FR 15756 (5 Mar 2024): revoke "in any reasonable manner", honor within 10 business days. (a)(10)-(11) were delayed, then took effect 11 Apr 2025 | FR dates (89 FR 82518): "The effective date for the amendments to 47 CFR 64.1200(a)(9)(i)(F) and (d)(3) and the addition of 47 CFR 64.1200(a)(10) and (11), published March 5, 2024, at 89 FR 15756 is April 11, 2025." | https://www.federalregister.gov/documents/2024/10/11/2024-23605/strengthening-the-ability-of-consumers-to-stop-robocalls | 11 Apr 2025 |
| **NEW: Nov 2026 rewrite of (a)(10)** | FCC order 91 FR 67214 (pub. 26 Oct 2026, effective 25 Nov 2026). Callers may now designate exclusive opt-out methods. Revoking an informational text may apply only to that category. A marketing STOP still ends all marketing. 10 business days still applies | FR abstract: "allow callers to interpret a revocation request as applying only to the specific category of informational robocalls to which the revocation was directed, allow callers to designate an exclusive means to revoke consent". Dates: "Effective November 25, 2026." Current (a)(10): "Callers may designate any of the following methods as the exclusive means to revoke consent: ... (ii) replying to an incoming text message with any one of the following standardized words: 'stop,' 'quit,' 'end,' 'revoke,' 'opt out,' 'cancel,' or 'unsubscribe'; ..." "Revocation requests made in response to calls or text messages that contain an advertisement or constitute telemarketing revoke consent to all future calls or text messages containing an advertisement or constitute telemarketing from that caller." "All requests to revoke ... must be honored within a reasonable time not to exceed ten business days from receipt of such request." | https://www.federalregister.gov/documents/2026/10/26/2026-21821/enhancing-the-ability-of-consumers-to-control-the-robocalls ; eCFR as above | Effective 25 Nov 2026 |
| 64.1200(a)(11) | If no exclusive means is designated, any reasonable means works | "Callers that do not designate an exclusive means to revoke consent pursuant to paragraph (a)(10) of this section must process revocation requests made by any reasonable means." ... "must be honored within a reasonable time not to exceed ten business days" | eCFR | current |
| 64.1200(a)(12) | One confirmation text allowed (no marketing; within 5 min presumed OK) | "...as long as the confirmation text merely confirms the text recipient's revocation request and does not include any marketing or promotional information. If the confirmation text is sent within five minutes of receipt, it will be presumed to fall within the consumer's prior express consent." | eCFR | current |
| Pending | FCC NPRM 2026-21820 "Modernizing the Ability of Consumers To Control Robocalls", 91 FR 67239. Reply comments due 28 Dec 2026, so more changes may come | FR dates: "Comments are due on or before November 25, 2026, and reply comments are due on or before December 28, 2026." | federalregister.gov API | 26 Oct 2026 |

Wording tip: "revoke by any reasonable means" is no longer the whole rule. Since 25 Nov 2026, senders can name exclusive opt-out methods (such as STOP-word replies) if each text discloses them clearly.

## 4. EU GDPR Art 28 (OJ L 119, 4.5.2016)

| Topic | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Art 28(1) | Use only processors with sufficient guarantees | "Where processing is to be carried out on behalf of a controller, the controller shall use only processors providing sufficient guarantees to implement appropriate technical and organisational measures in such a manner that processing will meet the requirements of this Regulation and ensure the protection of the rights of the data subject." | https://publications.europa.eu/resource/celex/32016R0679 (eur-lex.europa.eu blocked by WAF challenge) | OJ 4.5.2016 |
| Art 28(2) sub-processors | Prior written authorisation needed | "The processor shall not engage another processor without prior specific or general written authorisation of the controller." | same | same |
| Art 28(3) contract | Binding contract with required contents | "Processing by a processor shall be governed by a contract or other legal act under Union or Member State law, that is binding on the processor with regard to the controller and that sets out the subject-matter and duration of the processing, the nature and purpose of the processing, the type of personal data and categories of data subjects and the obligations and rights of the controller." (a): "processes the personal data only on documented instructions from the controller, including with regard to transfers of personal data to a third country..." | same | same |

## 5. ePrivacy Directive 2002/58/EC Art 13(2)

| Topic | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Art 13(2) existing-customer exception | Own similar products; chance to object at collection and in each message | "Notwithstanding paragraph 1, where a natural or legal person obtains from its customers their electronic contact details for electronic mail, in the context of the sale of a product or a service, in accordance with Directive 95/46/EC, the same natural or legal person may use these electronic contact details for direct marketing of its own similar products or services provided that customers clearly and distinctly are given the opportunity to object, free of charge and in an easy manner, to such use of electronic contact details when they are collected and on the occasion of each message in case the customer has not initially refused such use." | https://publications.europa.eu/resource/celex/32002L0058 | Original OJ text, 12 Jul 2002 (see caveat) |

Caveat: this is the original 2002 text. Directive 2009/136/EC replaced Art 13, and the consolidated wording was not fetched (EUR-Lex blocked). Art 13(2) is understood to be substantively unchanged, but that is NOT VERIFIED. The rule is enforced through national law, so it varies by member state.

## 6. FTC Consumer Reviews and Testimonials Rule, 16 CFR 465

| Topic | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| 465.4 incentives tied to sentiment | No incentives conditioned on positive or negative reviews | "It is an unfair or deceptive act or practice and a violation of this part for a business to provide compensation or other incentives in exchange for, or conditioned expressly or by implication on, the writing or creation of consumer reviews expressing a particular sentiment, whether positive or negative, regarding the product, service, or business that is the subject of the review." | https://www.ecfr.gov/current/title-16/part-465 | Effective 21 Oct 2024 |
| 465.7(b) review suppression | You can't imply your displayed reviews are all or most reviews while hiding them by rating or negative sentiment | "For a business to materially misrepresent, expressly or by implication, that the consumer reviews ... displayed in a portion of its website or platform dedicated in whole or in part to receiving and displaying consumer reviews represent most or all the reviews submitted to the website or platform when reviews are being suppressed (i.e., not displayable) based upon their ratings or their negative sentiment." | same | same |
| 465.7(a) threats | No groundless legal threats, intimidation or false accusations to stop or remove reviews | "For anyone to use an unfounded or groundless legal threat, a physical threat, intimidation, or a public false accusation in response to a consumer review ... in an attempt to: (1) Prevent a review ... or (2) Cause a review ... to be removed" | same | same |
| Effective date | | FR: "This rule is effective October 21, 2024." (89 FR 68034, 22 Aug 2024; eCFR source line cites 89 FR 68077) | https://www.federalregister.gov/documents/2024/08/22/2024-18519/trade-regulation-rule-on-the-use-of-consumer-reviews-and-testimonials | 21 Oct 2024 |

## 7. FTC Mail, Internet, or Telephone Order Merchandise Rule, 16 CFR 435.2

| Topic | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| 435.2(a)(1) ship-by time | Need a reasonable basis to ship within the stated time, or 30 days if none is stated (50 days if the seller gives credit) | "...the seller has a reasonable basis to expect that it will be able to ship any ordered merchandise to the buyer: (i) Within that time clearly and conspicuously stated in any such solicitation; or (ii) If no time is clearly and conspicuously stated, within thirty (30) days after receipt of a properly completed order from the buyer." | https://www.ecfr.gov/current/title-16/part-435/section-435.2 | eCFR at 8 Dec 2026 |
| 435.2(b)(1) delay option | If delayed, offer the buyer a choice to accept the delay or cancel for a prompt refund, before the deadline | "Where a seller is unable to ship merchandise within the applicable time ..., to fail to offer to the buyer, clearly and conspicuously and without prior demand, an option either to consent to a delay in shipping or to cancel the buyer's order and receive a prompt refund. Said offer shall be made within a reasonable time after the seller first becomes aware of its inability to ship within the applicable time ..., but in no event later than said applicable time." | same | same |
| 435.2(b)(1)(i) notice content | Notice must state the right to cancel and give a definite revised date, or say no date can be given | "Any offer to the buyer of such an option shall fully inform the buyer regarding the buyer's right to cancel the order and to obtain a prompt refund and shall provide a definite revised shipping date, but where the seller lacks a reasonable basis for providing a definite revised shipping date the notice shall inform the buyer that the seller is unable to make any representation regarding the length of the delay." | same | same |

## 8. UK Consumer Contracts Regulations 2013 (SI 2013/3134)

| Topic | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Reg 29(1) right to cancel | | "The consumer may cancel a distance or off-premises contract at any time in the cancellation period without giving any reason..." | https://www.legislation.gov.uk/uksi/2013/3134/regulation/29 | Latest revised version |
| Reg 30(3) 14 days, goods | | "...the cancellation period ends at the end of 14 days after the day on which the goods come into the physical possession of— (a) the consumer, or (b) a person, other than the carrier, identified by the consumer to take possession of them." | https://www.legislation.gov.uk/uksi/2013/3134/regulation/30 | Version 13/06/2014 |
| Reg 34(4)-(5) refund 14 days | Refund is reg 34 (not 30) | "(4) Reimbursement must be without undue delay, and in any event not later than the time specified in paragraph (5) or (6). (5) If the contract is a sales contract and the trader has not offered to collect the goods, the time is the end of 14 days after— (a) the day on which the trader receives the goods back, or (b) if earlier, the day on which the consumer supplies evidence of having sent the goods back." | https://www.legislation.gov.uk/uksi/2013/3134/regulation/34 | Version 01/10/2015 |

Correction to the brief: the refund deadline is in **reg 34**, not reg 30. Reg 30 sets the length of the cancellation period. (Reg 31 extends it, up to 12 months, if cancellation information was not given. That was not fetched and is NOT VERIFIED.)

## 9. EU AI Act, Regulation (EU) 2024/1689

| Topic | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Art 50(1) | Providers must design AI systems that interact with people so those people are told it is AI, unless that is obvious | "Providers shall ensure that AI systems intended to interact directly with natural persons are designed and developed in such a way that the natural persons concerned are informed that they are interacting with an AI system, unless this is obvious from the point of view of a natural person who is reasonably well-informed, observant and circumspect, taking into account the circumstances and the context of use." | https://publications.europa.eu/resource/celex/32024R1689 | OJ 12.7.2024 |
| Application date (Art 113) | Art 50 has no carve-out, so it applies from 2 Aug 2026 | "It shall apply from 2 August 2026." Exceptions listed: Ch I-II 2 Feb 2025; Ch III s4, V, VII, XII and Art 78 2 Aug 2025; Art 6(1) 2 Aug 2027. | same | Applies from 2 Aug 2026 |

Caveat: this is the OJ text as published in 2024. Whether the "Digital Omnibus" amendments to the AI Act (proposed Nov 2025) were adopted and changed any Art 50 timing was not checked. NOT VERIFIED.

## NOT VERIFIED
- FTC "CAN-SPAM Act: A Compliance Guide for Business" statement on transactional messages. Both ftc.gov URLs tried returned "Page Not Found". Use 16 CFR 316.3 (above) instead.
- ICO guidance (ico.org.uk). Not attempted, because the statute text covered the points.
- Consolidated ePrivacy Art 13(2) after Directive 2009/136/EC (EUR-Lex blocked).
- Any 2025-2026 EU amendment (Digital Omnibus) affecting AI Act Art 50 or GDPR Art 28.
- UK CCR reg 31 (12-month extension).
- Interim FCC delay orders (2025) on the "revoke all" part of (a)(10). These were not found in the Federal Register search and are now moot because (a)(10) was rewritten effective 25 Nov 2026.
