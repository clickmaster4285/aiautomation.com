# 05 · Cannibalization audit

Decision (user, 7 Dec 2026): solution hubs are rewritten to avoid competing with service and product pages. CRM automation has no service-page twin, so this page owns the head term.

## Site pages touching the topic

| Page | Owns | This page's rule |
|---|---|---|
| /solutions/crm-automation (this) | crm automation, crm automation services, crm workflow automation | Owner |
| /solutions/crm-automation/with-hubspot | hubspot crm automation | Link 3x, don't target |
| /solutions/crm-automation/with-salesforce | salesforce crm automation | Link 2x |
| /solutions/crm-automation/with-airtable | airtable crm automation | Link 2x |
| /solutions/crm-automation/for-* (13) | none (noindex,follow) | Reached through the industry cards only |
| /products/ai-sales-crm/ai-crm-software | ai crm software | Link 4x; the page explains the difference |
| /products/ai-sales-crm/ai-lead-management-software | ai lead management software | Link |
| /products/ai-sales-crm/ai-sales-assistant | ai sales assistant | Link from activity logging card |
| /solutions/sales-automation | sales automation | Link 5x; "CRM sales automation" phrasing removed |
| /solutions/lead-generation-automation | lead generation automation | Link 4x |
| /services/ai-lead-generation | ai lead generation services | Link from not-a-fit |
| /solutions/marketing-automation | marketing automation | Link; FAQ explains difference |
| /platforms/hubspot-automation-services | hubspot automation services | Link 2x |
| /platforms/gohighlevel-automation-services | gohighlevel automation services | Link |
| /platforms/n8n, make, zapier automation services | per platform | Link once each |
| /services/business-growth-automation | business growth automation (parent pillar) | Link 2x |
| /services/ai-workflow-automation | ai workflow automation services | Link |
| /services/data-and-integration | data integration | Link from handover |

## Price and timeline sources

No prices or durations are published on this page, consistent with every rewritten service page (no approved prices exist). Process phases match the six-phase process used on all service pages (discovery, strategy and design, development, testing, deployment, monitoring).

## Conflicts found

- None on prices or timelines.
- The old page used "CRM sales automation", "CRM marketing automation" and "CRM email automation", which overlap /solutions/sales-automation and /solutions/marketing-automation. Removed.
- `lib/link-graph.ts` lists the services related to this topic as ai-workflow-automation and ai-lead-generation; both are linked.
