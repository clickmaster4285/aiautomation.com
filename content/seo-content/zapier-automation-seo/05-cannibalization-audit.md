# 05 · Cannibalization audit

## Pages that mention Zapier

| Page | Owns | Relationship to this page |
|---|---|---|
| /platforms/zapier-automation-services (this page) | zapier automation services, zapier experts, zapier consultant, zapier agency, zapier audit | The only page about hiring help with Zapier itself |
| /solutions/ai-workflow-automation/with-zapier | zapier workflow automation | Workflow examples on Zapier; linked from "What we do" and Related |
| /solutions/customer-support-automation/with-zapier | zapier support automation | Linked from "What we build" and Related |
| /solutions/ai-chatbots/with-zapier | zapier chatbot | Linked from Related |
| /blog/n8n-vs-zapier-vs-make | Platform comparison | Linked from hero CTA, tasks section and Related; the page only summarises the comparison |
| /services/ai-workflow-automation | AI workflow automation services (platform-neutral) | Mentions Zapier in its platform grid and links here; this page goes deeper on Zapier only |
| Product pages (many) | Their own software terms | Mention Zapier as an integration only |

## How this page avoids overlap

- **Topic:** it covers the Zapier platform and the service around it: tasks, features, audits, reliability and security. The workflow examples stay on the with-zapier solution pages.
- **Platform comparison:** the "choosing the platform" table is short, with one row per option, and sends readers to the blog and the sibling platform pages for detail.
- **H2s and worked example:** both differ from /services/ai-workflow-automation. That page uses an enquiry-to-quote example; this one uses course payment to enrolment, with a task count.
- **Mistakes:** login-bound connections, create without lookup, and nobody watching errors. These differ from the service page's mistakes, which are a process nobody agrees on, AI where a rule would do, and no owner.

## Route

`app/platforms/[slug]/page.tsx` now renders `template: 'pillar'` pages with `PillarPage` (badge "Platforms"). It emits HubJsonLd with BreadcrumbList, Service and FAQPage, because the platforms layout emits no BreadcrumbList. It still shows the "What we build on Zapier" related links (the three with-zapier pages plus the blog). The automatic inline linker isn't used on pillar pages. The other five platform pages render as before.
