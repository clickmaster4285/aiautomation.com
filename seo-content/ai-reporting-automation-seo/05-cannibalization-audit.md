# 05 — Cannibalization audit

Checked 5 Dec 2026 on the local dev server.

| URL | Title | Target | Relationship |
|---|---|---|---|
| `/services/ai-reporting-automation` (this page) | AI Reporting Automation Services \| Clickmasters | AI reporting automation **services** | The done-for-you service |
| `/solutions/reporting-automation` | Reporting Automation Solutions \| Clickmasters | reporting automation (bare term) | Solution overview. Linked 4 times from this page |
| `/solutions/reporting-automation/for-accounting-firms`, `/with-n8n`, `/with-salesforce` | Reporting Automation for … | long-tail variants | Children of the solution. The for-industry page is **noindexed** (see `lib/solution-indexing.ts`) |
| `/products/ai-finance-accounting/ai-financial-automation` | AI Financial Automation for Finance Teams \| Clickmasters | automated financial reporting, AI financial automation | Product page. It already links here with "AI reporting automation service" |
| `/services/ai-workflow-automation` | AI Workflow Automation Services \| Clickmasters | workflow automation | Sibling. Threshold alerts link there |

## Changes made

- **Title.** Dropped "for Finance Teams", which collided with the financial automation product title, and added "Services".
- **`content/solution-index.ts`.** Title and meta updated to match the page. primaryKeyword changed from "reporting automation…" to "AI reporting automation services", and the note says the bare term belongs to the solution page. Keywords: "ai reporting automation services", "ai reporting automation", "automated management reporting".

## Remaining risk

`/solutions/reporting-automation` and this page both describe recurring reports with AI summaries. Google may swap them for "AI reporting automation". **Recommendation (needs your go-ahead):**
- On the solution page, add one sentence linking here with the anchor "AI reporting automation services".
- Keep the solution page's title on the bare term.
