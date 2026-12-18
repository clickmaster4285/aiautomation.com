# 05 — Cannibalization audit

Sources: `content/seo-content/00-strategy/keyword-map.md`, live titles from the content files, and a grep of `content/` for "ai process automation" (5 Dec 2026).

## Pages touching the topic and the keyword each owns

| Page | Owns | This page must not target |
|---|---|---|
| `/` | AI automation agency | "AI automation agency" |
| `/services` | AI automation services | "AI automation services" as primary. We use "AI process automation services", and `/services` is linked twice. |
| `/services/ai-workflow-automation` | AI workflow automation | The exact phrase is linked, not targeted |
| `/services/business-process-automation` | business process automation services | Same as above |
| `/services/robotic-process-automation` | RPA services | Same as above |
| `/services/ai-reporting-automation` | AI reporting automation | Same as above |
| `/services/custom-ai-development` | custom AI development | Same as above |
| `/services/ai-strategy-advisory` | AI strategy consulting | Same as above |
| `/products/general-ai-automation` | AI automation for business | Linked once as "AI automation for business" |
| `/products/…/intelligent-process-automation` | intelligent process automation | Defined in one bullet and linked, not targeted |
| `/products/general-ai-automation/ai-process-optimization` | AI process optimization | Linked from the failure-modes table |
| `/blog/ai-agents-vs-workflow-automation` | AI agents vs workflow automation | Linked. The pillar has only a short decision section. |

**Residual risk:**
- "AI process automation services" and "AI automation services" (`/services`) are close variants.
- How the two are separated:
  - `/services` is a directory of all 17 services.
  - This page covers only the AI Automation group, and adds the decision and process content.
- Watch Search Console for the two URLs swapping on the same queries. If they do, retitle `/services` to "All AI Services".

## Price and timeline source table

| Figure on the page | Source on the site |
|---|---|
| No prices | No page publishes prices. `/services/ai-strategy-advisory` ("What It Costs") says that fees are tied to deliverables. This page follows that. |
| No phase durations | The published 6-step process (homepage / content rules) has no durations. The page says that timelines are set in the proposal. |
| 6 phases and their names | `content/seo-content/00-strategy/content-rules-and-facts.md`, published process |
| "Free audit, no obligation" | `/free-automation-audit`, content rules |
| "Client owns accounts and pays usage directly" | Content rules, item 8 |
| "Vendor-neutral, we don't resell tools" | `/services/ai-strategy-advisory` |

## Conflicts found between existing pages

1. **"A few weeks" vs no timelines.** `ai-integration-service.ts`, `ai-sales-automation.ts` and `ai-marketing-automation.ts` say "live in weeks" or "within the first few weeks". The published process gives no durations.
   - The pillar uses neither. It gives no duration at all.
2. **RPA "monthly plan" vs content rules.** `/services/robotic-process-automation` offers "hosted, monitored bots on a monthly plan". The content rules ban ongoing-support promises.
   - The pillar uses the approved phrasing: "scope and terms are agreed per project".
3. **"500+ Projects Delivered".** This appears on `/services/ai-strategy-advisory` and is not on the approved-claims list.
   - It is not used on the pillar.
