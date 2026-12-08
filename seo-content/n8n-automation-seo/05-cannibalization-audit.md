# 05 · Cannibalization audit

Checked on 8 December 2026 by searching `content/` for "n8n".

| Page | Its focus | Overlap risk | Decision |
|---|---|---|---|
| /platforms/n8n-automation-services (this page) | Hiring n8n help: services, experts, developers, consultant, agency, self-hosted setup, audit | — | Owns the hiring terms |
| /solutions/ai-workflow-automation/with-n8n | AI workflows built on n8n (title "n8n Workflow Automation with AI") | Medium: shares "n8n workflow" | Keeps the job-specific term; this page links to it and avoids "n8n workflow automation with AI" in headings |
| /solutions/document-automation/with-n8n | Document automation on n8n | Low | Linked from this page |
| /solutions/reporting-automation/with-n8n | Reporting on n8n | Low | Linked from this page |
| /blog/n8n-vs-zapier-vs-make | Comparing the three tools | Medium | Keeps the comparison; this page has a short "when n8n fits" grid and links to the post |
| /platforms/zapier-automation-services, /platforms/make-automation-services | Sibling platforms | Low | Each links to the others; angles differ (tasks, credits, self-hosting) |
| /services/ai-agent-development | AI agents on any platform | Low | Linked; this page only covers agents as n8n nodes |
| Products and services that mention n8n in passing | Tool lists | None | No action |

The three /solutions/*/with-n8n pages stay indexed (`lib/solution-indexing.ts` only noindexes for-<industry> pages). They were not changed. If they start ranking for "n8n automation services", retitle them around their job rather than the platform.
