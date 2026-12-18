# 05 — Cannibalization audit

Checked 5 Dec 2026 on the local dev server.

| URL | Title | Target | Relationship |
|---|---|---|---|
| `/services/business-process-automation` (this page) | Business Process Automation Services \| Clickmasters | business process automation **services** | The done-for-you service |
| `/solutions/business-process-automation` | Business Process Automation Solutions \| Clickmasters | business process automation (bare term) | Solution overview. Already links here twice; this page links back 2 times |
| `/solutions/business-process-automation/for-*` (13 pages) | BPA for [industry] | long-tail | Noindexed for-industry pages (`lib/solution-indexing.ts`). Not linked from this page |
| `/products/…/business-process-automation-software` | Business Process Automation Software \| Clickmasters | BPA software | Product page. Already links here 3 times; this page links back 2 times |
| `/products/…/intelligent-process-automation` | Intelligent Process Automation (IPA) \| Clickmasters | IPA | Linked from Related |
| `/services/ai-workflow-automation` | AI Workflow Automation Services \| Clickmasters | workflow automation | Sibling. The page explains the difference (table and FAQ 2) |
| `/services/robotic-process-automation` | (next rewrite) | RPA | Sibling. Explained in the table |

## Changes made

- **Title.** Changed from "| Clickmasters AI" to "| Clickmasters", for consistency with the other rewritten pages. The keyword is unchanged.
- The page states its scope (whole processes across teams), so it does not compete with workflow automation (single flows) or RPA (screen bots).
- `content/solution-index.ts` has no entry for this page, so there was nothing to update.

## Remaining risk

- **Low.** "Services" (this page), "solutions" and "software" each have their own page with matching titles, and they link to each other.
- **Watch item:** "business process automation company" could rank either this page or the solution page. Re-check in Search Console after publishing.
