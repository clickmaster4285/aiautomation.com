# Keyword ownership: six AI service pages (19 Dec 2026)

Search volumes are not available: the Ubersuggest connector is not authorized, and the web search tool does not show Google ranks. Ownership is based on the page content, the 17 Dec research packages for each page (in reports/<slug>/) and the competitor review in this folder.

Rule: each page owns the **commercial "services" query** for its service. The matching informational or bare term belongs to the /solutions page or the blog, so service pages and solution pages do not compete.

| Page | Primary keyword | Secondary keywords | Long-tail and supporting | Search intent | Not owned here (owner) |
|---|---|---|---|---|---|
| /services/ai-workflow-automation | AI workflow automation services | AI workflow automation agency, AI workflow automation company, human-in-the-loop workflow automation, workflow automation consulting | automate a workflow across apps with AI; Zapier, Make, n8n or custom code for AI workflows; AI step with human approval | Hire someone to build multi-step workflows across existing apps | bare "AI workflow automation" (/solutions/ai-workflow-automation); "n8n vs Zapier vs Make" (blog); whole departmental processes (BPA) |
| /services/business-process-automation | business process automation services | BPA company, BPA consulting, end-to-end process automation, approval workflow automation | purchase-to-payment, order-to-cash and employee onboarding automation; process mapping before automation | Hire someone to redesign and automate a whole cross-team process with approvals | bare "business process automation" (/solutions/business-process-automation); "BPA vs RPA" (blog) |
| /services/robotic-process-automation | robotic process automation services | RPA services, RPA development, RPA consulting, RPA implementation, managed RPA | legacy system automation; bots for portals and desktop ERPs without an API; attended vs unattended RPA | Hire someone to automate repetitive screen work in systems with no API | "processes suitable for RPA" (blog); API integrations (/services/data-and-integration) |
| /services/ai-reporting-automation | AI reporting automation services | automated management reporting, automated client reporting, KPI report automation, AI-generated report summaries | board report automation; checked figures with an AI narrative a person approves | Hire someone to automate recurring reports from collection to an approved summary | department examples (/solutions/reporting-automation); "how to automate business reporting" (blog) |
| /services/custom-ai-development | custom AI development services | AI development company, custom AI solutions, AI application development, custom LLM application development | build vs buy AI; AI tools on your own documents with permissions; testing custom AI on real cases | Hire someone to build an AI application around one business task | coded automation software (/products/general-ai-automation/custom-ai-automation-software); agents (/services/ai-agent-development) |
| /services/ai-strategy-advisory | AI strategy consulting | AI strategy advisory, AI consulting for small business, AI roadmap consulting, AI use policy, AI governance for small business | AI opportunity register; AI readiness assessment; first AI project measured against a baseline | Hire an adviser to decide where AI is worth using and what to do first | "AI implementation roadmap" (blog); building what the strategy recommends (the five build services) |

## Boundaries kept between the six

- **Workflow vs process:**
  - The workflow page is about one chain of steps across apps, triggered by an event.
  - The BPA page is about a whole process across people, with approval limits, owners and an audit trail.
  - "Approval workflow automation" stays on BPA, because approvals belong to the process.
- **RPA vs workflow:** RPA is only for screen work where no API or import exists. Both pages say to check for an API first.
- **Reporting vs custom AI:**
  - Reporting covers recurring reports and an AI narrative.
  - A question-answering tool over report data is routed to custom AI and agent development.
- **Custom AI vs strategy:**
  - Custom AI starts with a defined task.
  - Strategy is for "we don't know which task yet". Each page says so and links to the other.

## Metadata decision

Titles, meta descriptions and H1s were reviewed and kept. They are unique across the six pages (verified on the production build), within length limits, and each starts with its primary keyword.

One exception: the live **AI reporting** title and description come from an edit in the ERP ("AI Reporting Automation Services | Automated Business Reports", 61 characters, and a generic description). That edit overrides the code at runtime; see the implementation report.
