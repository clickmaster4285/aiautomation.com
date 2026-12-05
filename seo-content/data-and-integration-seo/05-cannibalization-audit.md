# 05 — Cannibalization audit

Checked 5 Dec 2026 by grepping `content/`, `app/` and `lib/`, and by listing every sitemap URL containing document, data, integration, invoice, OCR, report or platform names.

## Pages that touch the topic, and what each owns

| Page | Primary keyword it owns | This page's relationship |
|---|---|---|
| `/solutions/document-automation` | document automation | Child. Linked 4 times, exact anchor early (At a glance) |
| `/products/general-ai-automation/ai-integration-services` | AI integration services | Child. Linked 5 times, exact anchor early (At a glance) |
| `/products/ai-document-data-intelligence` | AI document and data intelligence | Card link only; not targeted |
| `/products/ai-document-data-intelligence/intelligent-document-processing` | intelligent document processing (IDP) | Linked from How it works |
| `.../ai-ocr-software`, `.../ai-data-extraction-software`, `.../ai-contract-analysis` | their product names | Related list |
| `/solutions/invoice-automation` | invoice automation | Routing row, working example, card |
| `/products/ai-finance-accounting/ai-invoice-processing-software` | AI invoice processing software | Related list |
| `/solutions/reporting-automation`, `/services/ai-reporting-automation` | reporting automation, AI reporting automation | Routing row, card, "not this" |
| `/services/ai-knowledge-assistants` | AI knowledge assistants | Routing row |
| `/platforms/n8n-…`, `/platforms/make-…`, `/platforms/zapier-…`, `/platforms/airtable-…`, `/platforms/hubspot-…` | the platform service names | In-sentence links; not targeted |
| `/blog/n8n-vs-zapier-vs-make` | n8n vs Zapier vs Make | Linked from Options compared |
| `/services/ai-automation` | AI process automation | Sibling pillar; "not this group" row |
| `/services/ai-agents-and-assistants`, `/services/business-growth-automation` | their pillar keywords | Related |
| `/services/ai-integration-services`, `/services/ai-data-document-automation` | none (404, not routed) | No conflict while unrouted. Do not route them without deciding which page owns what |

**This page must not target:** document automation, AI integration services, intelligent document processing, OCR, data extraction software, invoice automation, reporting automation, or the platform names. It targets "data and integration services" and the hub-level variants in file 03.

## Price and timeline sources

| Figure on page | Source |
|---|---|
| No prices | The site publishes none for these services. Sibling pillars and both child pages say "scoped per project" |
| No durations | Same. "The timeline is set in your proposal" mirrors the AI integration child page and the other pillars |
| Six phases (Discovery, Strategy and mapping, Development, Testing, Deployment, Monitoring and improvement) | The AI integration child page's "Our Integration Process" and the three existing pillars |
| "You pay platform and AI usage costs directly" | The AI integration child page and the document intelligence hub |

## Conflicts found

1. **Two orphaned service files** (`ai-integration-service.ts`, `ai-data-document-automation.ts`) duplicate the child pages' topics. They are not routed today. Recommend deleting them or adding a comment; I did not delete anything.
2. **Document automation page process differs.** `/solutions/document-automation` shows four steps (Audit, Map, Build, Test/Launch/Optimize). The AI integration child and all pillars use six phases. I used the six-phase version and flag the mismatch; the content is compatible, just grouped differently.
3. **Redirect:** bare `/ai-integration-services` and `/automation-by-function/ai-integration-services` 308 to `/solutions`. They could point to `/products/general-ai-automation/ai-integration-services` or this pillar instead. Not changed; your call.
