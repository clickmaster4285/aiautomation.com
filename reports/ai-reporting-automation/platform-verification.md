# Platform and claim verification: AI reporting automation page

Date: 17 December 2026. All sources were official vendor, government or author sources. All 18 external links on the final page return HTTP 200.

## 1. The naming question: Looker Studio or Data Studio

**The brief asked to "use the correct current name, Looker Studio" and remove "Google Data Studio". The official sources show the opposite, so the page keeps "Data Studio".**

- Google Cloud blog, **11 April 2026**, "Looker Studio is Data Studio" (https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio): "reintroducing a beloved and familiar name, Data Studio (formerly Looker Studio)."
- The paid tier is **Data Studio Pro** (https://docs.cloud.google.com/data-studio/about-pro: "the paid version of Data Studio"). "Looker Studio Pro" is no longer the name.
- Google's help pages now redirect to docs.cloud.google.com and use "Data Studio".

**Decision:**
- The page keeps "Data Studio (formerly Looker Studio)" on first mention and in the tools row, so searchers who know the old name still recognise it.
- "Looker Studio" now appears 4 times, each as the former name or in a source title.
- **Recommendation:** the site-wide memory note already lists one leftover "Looker Studio" reference in `content/Industries/marketing-agencies.ts`, outside this page's scope.

## 2. Claims checked

| # | Claim on the page (before) | Source | Verdict | Action |
|---|---|---|---|---|
| 1 | Data Studio freshness: "Google Analytics every 12 hours by default, Google Ads fixed at 12 hours, Google Sheets every 15 minutes" | docs.cloud.google.com/looker/docs/studio/manage-data-freshness | Sheets and Ads correct. Google's page is inconsistent for Analytics (a table offers 1, 4 or 12 hours; a note says Google marketing products refresh every 12 hours) | **Revised:** "Google Ads and Google Analytics about every 12 hours by default, Google Sheets every 15 minutes" |
| 2 | "The AI features need Data Studio Pro" | about-pro; gemini-overview | Correct. The Gemini features are in Preview and English only | **Revised:** "Gemini features need Data Studio Pro, and some are in preview" |
| 3 | Google Sheets "up to 20 million cells" | support.google.com/docs/answer/37603: "Up to 20 million cells or 100MB" | Correct, incomplete | **Revised:** "(or 100 MB)" added |
| 4 | Excel 1,048,576 rows; old .xls 65,536 | Microsoft Excel specifications and limits | Correct | Excel kept in the tools row. The .xls figure was removed: it repeated the row limit and sat next to the PHE example, implying a cause the government source does not state |
| 5 | Power BI: shared capacity 8 refreshes a day, Premium or Fabric up to 48 | learn.microsoft.com/…/refresh-data | Correct. The limit applies to the semantic model's capacity, not the licence | **Revised:** "A semantic model on shared capacity (for example with Pro licences)… Premium, PPU or Fabric capacity up to 48" |
| 6 | "Copilot summaries need paid Fabric capacity" | learn.microsoft.com/…/copilot-enable-power-bi: "Premium Power BI (P1 and above) or paid Fabric (F2 and above) capacity"; "isn't supported on trial SKUs" | Incomplete | **Revised:** "paid Fabric (F2 or higher) or Premium (P1 or higher) capacity, not a trial". Source added |
| 7 | Copilot summaries in subscriptions: preview, "enabled by default", "All email subscription recipients receive the Copilot summary", "doesn't support user-defined prompts" | learn.microsoft.com/…/copilot-summaries-in-subscriptions (updated 20 Nov 2026) | Correct. Standard subscriptions only | **Revised:** "standard email subscriptions" |
| 8 | RLS "only restricts data access for users with Viewer permissions" | learn.microsoft.com/fabric/security/service-admin-row-level-security | Correct | Kept |
| 9 | Subscription image shows data as the subscription owner sees it | learn.microsoft.com/…/end-user-subscribe | Correct | Kept |
| 10 | Power BI data alerts work on dashboard tiles | learn.microsoft.com/…/service-set-data-alerts: "only on gauges, KPIs, and cards" | Correct, incomplete | **Revised:** "(gauges, KPIs and cards)" |
| 11 | Power BI emails refresh failures to the semantic model owner by default | refresh-data doc | Correct | Kept |
| 12 | Tableau subscriptions send a PNG or PDF snapshot | docs.salesforce.com/…/subscribe_user.md | Correct | Kept |
| 13 | Tableau data-driven alerts need a continuous numeric axis | help.tableau.com …/data_alerts.htm (linked on the page; returns 200). The wording was confirmed only from search-result snippets of that page; the Salesforce docs copy returned 404 | Likely correct | Kept. **Re-check the page itself before relying on it** |
| 14 | Tableau Pulse: the model "doesn't analyze your data"; "pre-calculated insights" | docs.salesforce.com/…/pulse_intro.md (2 July 2026 entry) | Correct | Kept. Tableau Cloud, Server and Pulse are current names; Tableau Next is a separate product |
| 15 | Teams: Workflows app "replaced Office 365 connectors in May 2026" | Teams docs: "Office 365 Connectors in Teams… were retired in May 2026"; Microsoft 365 dev blog: disabling from 18 May, completed 22 May 2026 | Correct | **Revised:** "replaced Office 365 connectors when they were retired in May 2026" |
| 16 | Workflows tied to their owner; orphaned without a co-owner | Same Teams doc | Correct | Kept. "So we add one" is a practice (owner to confirm, as on 12 Dec) |
| 17 | Slack webhook URL "contains a secret" | docs.slack.dev/…/sending-messages-using-incoming-webhooks | Correct | Kept |
| 18 | GA4 user-level data kept 2 or 14 months for explorations | support.google.com/analytics/answer/7667196 | Correct; the setting affects explorations and funnel reports only | Kept (the page already says "for explorations"). Source added |
| 19 | PHE, October 2020: 15,841 cases (25 Sep–2 Oct) left out because files "exceeded the maximum file size" | gov.uk PHE statement, 4 October 2020 | Correct. The statement does not name Excel or .xls | **Revised:** the quote is now used directly; nothing implies an Excel cause. Source added |
| 20 | "Field audits… found errors in most of the ones examined (Panko, 2000 and 2015)" | arxiv.org/abs/0802.3457 (EuSpRIG 2000); the 2015 paper is a review | Overstated. The 2000 paper: early audits found errors in 24% of 367 spreadsheets, but "the most recent field audits… found errors in at least 86%" | **Revised:** "the more rigorous recent audits found errors in at least 86% of the spreadsheets examined". 2015 citation dropped. Source added |
| 21 | Anthropic: models "can sometimes generate text that is factually incorrect"; OpenAI: hallucinations "a fundamental challenge for all large language models" (Sept 2025) | Anthropic docs (reduce hallucinations); openai.com/index/why-language-models-hallucinate (5 Sep 2025) | Correct | Kept |
| 22 | "We use AI providers whose business terms say your data is not used for training" | OpenAI API data guide and enterprise privacy page; Anthropic API data retention; Gemini API terms; Azure OpenAI data privacy | True only for business and paid API tiers. Retention differs: OpenAI abuse logs up to 30 days, with zero retention by approval; the Anthropic API retains no content by default except some models (30 days); Gemini paid tier logs "for a limited period", while the free tier may be used for improvement; Azure OpenAI is not available to OpenAI and not used for training | **Revised** (section 3) |
| 23 | GDPR Art 5(1)(c) data minimisation; Art 28 processor contracts | legislation.gov.uk/eur/2016/679 (same text as EUR-Lex; EUR-Lex returned an empty page to the checker) | Correct | Kept |

## 3. Privacy wording: before and after

**Before:**
- Security section: "We use AI providers whose business terms say your data is not used for training."
- FAQ: training "depends on the provider and your settings".

The two contradicted each other.

**After (security section):** "How an AI provider handles your data depends on the service, the account type, the contract and its settings. We use business or paid API services whose terms say your data is not used to train models by default, such as the OpenAI API and the Anthropic API; free and consumer tiers can have different terms. Providers may keep prompts for a limited period, often up to 30 days, for abuse monitoring, and zero-retention options are only for approved accounts. We confirm the provider, its terms and its retention for your reports in discovery."

**After (FAQ):** the same position in short form, plus "We do not claim compliance on your behalf."

## 4. Not verifiable here (owner to confirm)

- Which BI tools, delivery channels (Tableau, Teams) and AI providers ClickMasters actually uses on reporting projects. These were flagged on 12 December and are still open.
- Security practices stated as promises:
  - a co-owner on Teams workflows
  - credentials never in spreadsheets
  - access removed at handover
  - log retention period
  - client separation
