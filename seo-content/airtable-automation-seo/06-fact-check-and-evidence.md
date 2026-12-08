# 06 · Fact check and evidence

All facts were checked on 8 December 2026 against Airtable's help centre (support.airtable.com), its developer docs (airtable.com/developers), its trust and data residency pages, and its partner directory. Only high-confidence claims are used on the page, and Airtable is named as the source wherever the page states a limit.

## Claims used

| # | Claim on the page | Source | Confidence |
|---|---|---|---|
| 1 | Records per base: Free 1,000; Team 50,000; Business 125,000; Enterprise Scale up to 500,000. The limit counts all tables together | "Airtable plans overview"; "Airtable workspace settings overview"; "Linking records in Airtable" | High. The workspace page says "500K+" and the linking page says "up to 500,000", so the page uses "Up to 500,000" |
| 2 | Automation runs per workspace each month: Free 100; Team 25,000; Business 100,000; Enterprise Scale 500,000 | "Airtable plans overview"; "Getting started with Airtable automations" | High. Older 50,000 "Pro" figures are legacy and not used |
| 3 | A run is counted each time a trigger fires, whether it succeeds, fails or does nothing. Actions don't add to the count, and a repeating group counts as one run. Allowances reset on the first day of the calendar month, don't carry over, and turning automations off doesn't restore runs | "Getting started with Airtable automations"; "Repeating groups of Airtable automation actions" | High |
| 4 | Each base has a cap on automations, which depends on plan, and turned-off automations count toward it | "Getting started with Airtable automations" | High for the rule. Numbers aren't given because sources conflict (50 vs 75/100/150/200 by plan) |
| 5 | "Run a script" isn't available on Free. It allows 512 MB of memory, 50 fetch requests, 30 selectRecords queries, and 15 mutations a second of up to 50 records each, with a run-time cap Airtable has been adjusting | "Airtable automation action: Run a script" | High. No timeout figure is given because the article mentions both 30 s and a temporary 120 s |
| 6 | Web API: 5 requests per second per base, a further cap per token (50/s), and a 30-second wait after a 429 | "Rate limits – Airtable Web API"; "Managing API call limits in Airtable" | High. The per-token figure isn't stated on the page |
| 7 | Monthly API allowance on Free and Team (Free 1,000; Team 100,000, after which calls slow to 2 a second). Business and Enterprise have no monthly cap | "Managing API call limits in Airtable" | High. The page names only the Team slow-down |
| 8 | Legacy API keys stopped working on 1 February 2024; use personal access tokens or OAuth | "Getting started with Airtable's Web API"; developer docs | High |
| 9 | Webhooks API: payloads retained for 7 days; webhooks created with tokens or OAuth expire after 7 days unless refreshed | "Webhooks API" developer guide | High |
| 10 | Sync integrations are one way. Premium sources (Salesforce, Jira Cloud, Zendesk and others) need Business or above, and so does two-way sync between bases | "Airtable sync integrations overview"; "Two-way syncing in Airtable"; "Airtable Sync integration: Salesforce" | High |
| 11 | Attachment download links stay valid for at least two hours | "Airtable attachment URL behavior" | High. The community claim about fresh URLs on each read was removed |
| 12 | Lookups, rollups and formulas that reference linked records recalculate as records change; inbound syncs, API writes and pastes must propagate through them; prefer TODAY() to NOW() | "Troubleshooting Airtable base performance" | High |
| 13 | Interface-only collaborators need a paid plan. Interface and view filters aren't access control. Field editing permissions carry through to interfaces | "How Airtable collaborators impact billing"; "Interface Designer permissions"; "Airtable field and table editing permissions" | High |
| 14 | Interface-only viewers aren't billable; editors are, and commenters are on some plans | "How Airtable collaborators impact billing" | High |
| 15 | AI credits: a monthly allowance by plan, pooled, expiring each period. Field agents, AI automations and deep research use credits, with cost depending on input, model and output. Building with Omni is free; using its AI features isn't | "Airtable AI billing" | High. No credit counts or prices are given |
| 16 | Field agents run when triggered unless set to run automatically | "Using Airtable AI in fields" | High |
| 17 | SOC 2 Type II audit completed, with the report available from the account team. Privacy programme designed for the EU and UK GDPR, with SCCs in the DPA | airtable.com/company/trust-and-security; "GDPR at Airtable"; MSA | High |
| 18 | EU data residency: base content (records, attachments, history) is stored in the EU, while user, authentication and metadata stay in the US. The help centre has tied it to enterprise plans | airtable.com/company/data-residency-faqs; older help article (Enterprise Scale, Frankfurt and Dublin) | Medium. Worded as "has tied", with "check availability". Locations aren't stated |
| 19 | Airtable lists services partners in its own directory | ecosystem.airtable.com/consultants; airtable.com/partners | High |

## Left out

- **Prices:** all dollar prices, including AI credit packs.
- **Run a script timeout:** 30 s vs 120 s, which conflict.
- **Automations-per-base numbers and actions per automation (25):** the first conflict between sources, and the 25 comes only from an older article.
- **HyperDB "100M records":** marketing only.
- **EU data residency hosting locations:** the source article is over a year old.
- **The worked example's numbers (28 automations, 11 off):** these are illustrative, and the example is labelled.

Re-check plans, run allowances and AI credits in January 2027.
