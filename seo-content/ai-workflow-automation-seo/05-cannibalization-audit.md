# 05 — Cannibalization audit

Checked 5 Dec 2026 (grep of `content/`, `lib/`, `components/landingPage/navConfig.ts`, sitemap).

## Pages on the topic and the keyword each owns

| Page | Title tag | Owns | Relationship |
|---|---|---|---|
| **This page** `/services/ai-workflow-automation` | AI Workflow Automation Services \| Clickmasters | **AI workflow automation services** (agency/done-for-you) | In the AI Services menu |
| `/solutions/ai-workflow-automation` | AI Workflow Automation Solutions \| Clickmasters | "ai workflow automation" (declared `primaryKeyword`) | Linked from What it delivers and Related |
| `/products/ai-workflow-business-process-automation/ai-workflow-automation-software` | AI Workflow Automation Software Across Apps | AI workflow automation software | Linked from What it delivers |
| `/products/ai-workflow-business-process-automation/ai-task-automation`, `/enterprise-workflow-automation` | their names | product terms | Related |
| `/services/ai-automation` | AI Process Automation Services | AI process automation (pillar) | Parent. Linked 4 times |
| `/services/business-process-automation`, `/services/robotic-process-automation` | their names | BPA, RPA | Siblings, linked in copy and Related |
| `/platforms/zapier-…`, `/make-…`, `/n8n-…`, `/hubspot-…`, `/gohighlevel-…` | platform service names | platform terms | Linked in the Platforms table |
| `/blog/n8n-vs-zapier-vs-make`, `/blog/ai-agents-vs-workflow-automation` | guide titles | comparison terms | Linked |
| `content/services/ai-workflow-automation-service.ts` | — | none (not routed; `/ai-workflow-automation-service` redirects here) | No conflict |

## Conflict to decide (not changed)

**Head-term overlap.** `/solutions/ai-workflow-automation` declares "ai workflow automation" and its title starts "AI Workflow Automation Solutions"; this page's title starts "AI Workflow Automation Services". The modifiers separate commercial intent, but both pages will compete for the bare term. Options:

1. Keep the split (this page = services, solutions page = what AI workflow automation is). Recommended for now.
2. Later, retitle the solutions page toward a use-case angle (for example "AI Workflow Automation Examples and Use Cases") so it stops competing for the head term.

The solutions page also contains an unsourced worked example ("400 inquiries per week … about 6 hours per week"). Flag for its own rewrite.

## Price and timeline sources

| Figure on page | Source |
|---|---|
| No prices or durations | The site publishes none for this service; all pillars and child pages say "scoped per project" / "set in your proposal" |
| Six phases with gates | Same process as the AI Automation pillar and the AI integration page |
| "You pay platform and AI usage costs directly" | Pillars and AI integration page |
| Platform billing facts (tasks, credits, executions, polling, licence) | Vendor documentation, dated in file 06; not company claims |

## Conflicts found

1. The old page showed a 4-step delivery process (Audit, Build & Integrate, Test & Handoff, Optimise); the rest of the site uses six phases. Resolved by using the six phases.
2. The old page's "Packages" (Starter/Growth/Enterprise, "30 days of optimisation") appear nowhere else on the site. Removed.
