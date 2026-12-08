# 01 · Page audit: /solutions/lead-generation-automation (before)

Audited 8 December 2026 from `content/Solutions/lead-generation-automation.ts` (LF) and the rendered page.

## Old metadata

| Field | Value |
|---|---|
| Title | Lead Generation Automation Solutions \| Clickmasters |
| Meta | Lead generation automation that captures, qualifies, enriches and routes every lead into your CRM, so sales reaches qualified leads without delay. |
| H1 | Lead Generation Automation That Captures, Qualifies and Routes Leads |
| Template | legacy SolutionPage blocks |
| Schema | Service "Lead Generation Automation", serviceType "Lead Generation Automation Development" |

## Problems

1. **Overlap.** Read as a sales page for the same capture → qualify → route system sold by /services/ai-lead-generation, whose header comment assigns "lead generation automation" to this hub.
2. **Unsourced or unapproved claims.** "Every minute a hot lead waits ... conversion probability drops" (no source); worked example "400 inbound leads per month ... response time drops from hours to minutes, and qualified lead conversion increases substantially"; "visible impact within weeks"; FAQ "1–2 weeks ... 3–6 weeks"; stats "30 min" and "100% Ownership Guaranteed". All removed.
3. **"Outbound" mentioned** as a later expansion, which conflicts with the site-wide inbound-only stance (sales-automation, marketing-automation, service page).
4. **Generic copy:** no examples by lead source or business, no method for finding where leads are lost, no routing options, nothing on sending outcomes back to ad platforms, no rules, 8 FAQs, no diagrams, no in-copy links.

## Kept

- URL; "lead generation automation" as primary keyword.
- Ideas: capture from every channel, enrichment, routing, CRM updates, duplicates, alerts, monitoring; expanded.
- for-<industry> children (noindex) and with-hubspot / with-salesforce children (rendered by ChildPages, the latter now also linked in copy).

## Inbound links to preserve

/services/ai-lead-generation, /services/business-growth-automation, /services/ai-agents-and-assistants, /products/ai-sales-crm/ai-lead-generation-tools, /products/general-ai-automation/ai-automation-solutions, /products/industry-specific-ai-automation/ai-real-estate-automation, the lead-response case study, the other rewritten hubs, solution-index, navConfig, lib/inline-links.ts and lib/internal-links.ts. URL unchanged, so all still resolve.
