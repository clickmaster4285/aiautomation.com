# 05 · Cannibalization audit

Checked on 8 December 2026 by searching `content/`, `app/` and `lib/` for "airtable".

## Pages that mention Airtable

| Page | How it uses Airtable | Decision |
|---|---|---|
| /solutions/crm-automation/with-airtable | Primary keyword "airtable CRM automation" | Keeps the job term. This page links to it from the hero CTA, What we do, What we build and Related |
| /solutions/document-automation/with-airtable | Primary keyword "airtable document automation" | Keeps the job term. Linked from What we do, the documents card and Related |
| /solutions/crm-automation, document-automation, reporting-automation, business-process-automation, ai-workflow-automation | Airtable named as a tool | Keep the generic terms. Linked as "the work Airtable supports" |
| /products/* (document, e-commerce, finance, HR pages) | Airtable listed among supported tools | No conflict: passing mentions only |
| /services/ai-reporting-automation | Airtable as a data source | No conflict |
| Zapier, Make, n8n, HubSpot and GoHighLevel platform pages | Link here from Related | Sibling pages, each owning its own platform's hiring terms |
| lib/link-graph.ts | `airtable: { page: 'airtable-automation-services' }`, used for "What we build on Airtable" links | Unchanged |

## Ownership

This page owns the Airtable hiring terms: services, consultant, experts, developer, agency, audit, base design. No other page targets them.
