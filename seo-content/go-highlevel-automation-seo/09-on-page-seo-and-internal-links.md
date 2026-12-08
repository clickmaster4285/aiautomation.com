# 09 · On-page SEO and internal links

## Headings

- **H1:** GoHighLevel Automation Services: GHL Workflows Built and Fixed Properly
- **H2s:** 23 sections plus the FAQ and CTA (see file 07). The primary or a secondary term appears in the H2s on what a consultant does, what we build, how we build, mistakes, cost, ways to work and the FAQ heading.

## Schema (rendered)

- Organization
- WebSite
- BreadcrumbList (Home › Platforms › GoHighLevel Automation Services)
- Service
- FAQPage (12 questions; no links in answers)

## In-copy links (28 links to 16 destinations)

| Destination | Anchor examples |
|---|---|
| /free-automation-audit | free automation audit (several) |
| /platforms/hubspot-automation-services | HubSpot |
| /platforms/zapier-automation-services | Zapier |
| /platforms/make-automation-services | Make |
| /platforms/n8n-automation-services | n8n |
| /platforms/airtable-automation-services | Airtable |
| /solutions/appointment-booking-automation | appointment booking automation; Booking and Reminders card |
| /solutions/lead-generation-automation | lead generation automation; Speed-to-Lead card |
| /solutions/crm-automation | CRM automation; Pipeline Rules card |
| /solutions/marketing-automation | marketing automation |
| /solutions/sales-automation | sales automation |
| /solutions/ai-voice-agents | AI voice agents; Missed-Call Text-Back card |
| /solutions/ai-chatbots | AI chatbots |
| /industries/ai-automation-for-marketing-agencies | marketing agencies; automation for marketing agencies; Snapshots card |
| /case-studies/ai-receptionist-lead-response-automation | AI receptionist and lead response case study |
| /services/data-and-integration | data and integration services; integrations card |

The route also renders "What we build on GoHighLevel" links from `lib/link-graph.ts` under the page.

## Rendered check

Of the hrefs on the rendered page, 69 were checked and all return 200. The first build had one 404 (`/industries/marketing-agencies`), which was fixed to `/industries/ai-automation-for-marketing-agencies`, then the page was rebuilt.
