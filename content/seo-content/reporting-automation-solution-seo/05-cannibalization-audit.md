# 05 · Cannibalization audit

## Pages in the reporting space

| Page | Owns | Angle |
|---|---|---|
| /services/ai-reporting-automation | AI reporting automation (services), automated management / client / board / KPI reporting | The service: report types (management pack, board, finance, agency client, sales, threshold alerts), agency client report example, which parts AI should handle, Sheets vs Data Studio vs Power BI vs PDF, five yes/no questions, accuracy and AI risk, ways to work |
| /products/ai-finance-accounting/ai-financial-automation | automated financial reporting | Software page |
| /services/data-and-integration | data integration, pipelines | Plumbing |
| **/solutions/reporting-automation (this page)** | **reporting automation (bare), examples, how to automate reports, automated reporting tools** | **Examples by department, five layers, five levels, report inventory, metric definitions, eight steps, marketing data caveats, distributor example, tool billing bases, access and controls** |

The service page's header comment: "The bare term 'reporting automation' is declared by /solutions/reporting-automation". This page follows that split.

## How this page differs from the service page

| Element | Service page | This hub |
|---|---|---|
| Examples | Report types | 8 departments, each with sources and what stays with a person |
| Worked example | Marketing agency monthly client report | Wholesale distributor weekly operations report |
| Choosing | Five yes/no questions (decision chain) | Report inventory: six questions incl. usage, overlap, effort |
| Method | Six phases | Five layers + five levels + eight steps + metric definitions |
| Tools | Where the report lives (Sheets, Data Studio, Power BI, PDF) with refresh limits | Billing bases across connectors, stores, BI tools and automation tools |
| Evidence | PHE 2020, Panko, Excel/Sheets limits | Reinhart–Rogoff (2013), Meta/Google API changes, usage metrics |
| Risk | AI accuracy, data protection | Marketing data caveats; access, privacy, finance controls |
| Mistakes | Report nobody uses; AI producing numbers; no checks | Two definitions of one metric; dashboard per request; automating around a manual export |
| AI | Central (summaries) | Peripheral; links to service for AI summaries |

## Overlap risk left

"A report nobody uses" appears on both pages in different forms (service: mistake; hub: inventory question). Acceptable; different context.

## Schema

serviceType changed from "Reporting Automation Development" to "Reporting Automation", so it no longer echoes a "development" service.
