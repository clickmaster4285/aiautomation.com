# Internal linking audit: custom AI development page

Date: 17 December 2026. Measured on the production build (`.next/server/app/services/custom-ai-development.html`), `<main>` only.

## 1. Role of each related page

The brief asks that each page keeps one job. The page now states these roles in a short routing list under "What it includes" and keeps the rest of its content on custom builds.

| Page | Its job | How this page links to it |
|---|---|---|
| **Custom AI development** (this page) | A bespoke application around the client's data, logic, interface, integrations and tests, when no dedicated service or standard tool fits | — |
| [AI agent development](/services/ai-agent-development) | AI that works through tasks and takes actions across systems | Routing list ("Actions across your systems") and route table |
| [AI knowledge assistants](/services/ai-knowledge-assistants) | People asking questions of documents and a knowledge base | Routing list ("Answers from your documents") and route table |
| [AI document and data intelligence](/products/ai-document-data-intelligence) | Reading, classifying and extracting data from documents at volume | Routing list, "Document AI" card, route table |
| [AI workflow automation](/services/ai-workflow-automation) | Multi-step work between business applications | Routing list and route table |
| [AI integration services](/products/general-ai-automation/ai-integration-services) | Connecting a model to a system the client already runs | Routing list, route table, related rail |

**Overlap after the edit** (8-gram share of this page's text found on the other page):

| Page | Before | After |
|---|---|---|
| AI agent development | 4.4% | 2.7% |
| AI knowledge assistants | 4.2% | 2.7% |
| AI integration services | 0.9% | 0.9% |

No page competes for the same text. The "Model Integrations" and "Agents and Assistants" cards were removed from "What we build", because they described the jobs of those two services.

## 2. Outbound internal links

24 distinct internal URLs in `<main>`, all returning 200 on the production server, none redirected or noindexed.

| Target | Anchor texts used |
|---|---|
| /free-automation-audit | "Book a Free Automation Audit", "free automation audit" (3), "Book a Free Audit" (2), "Book a Call" |
| /services/ai-strategy-advisory | "Start with AI strategy", "AI strategy", "AI strategy consulting" (2) |
| /services/ai-agent-development | "AI agent development" (2) |
| /services/ai-knowledge-assistants | "AI knowledge assistants" (2) |
| /products/ai-document-data-intelligence | "AI document and data intelligence" (2), "Document AI" card |
| /services/ai-workflow-automation | "AI workflow automation" (2) |
| /products/general-ai-automation/ai-integration-services | "AI integration services" (3), rail card |
| /products/general-ai-automation/ai-powered-business-software | "AI Features in Your Software" card, "AI-powered business software", rail card |
| /products/general-ai-automation/custom-ai-automation-software | "custom AI automation software", rail card |
| /products/general-ai-automation/end-to-end-ai-automation, …/intelligent-business-automation | Rail cards |
| /services/ai-agents-and-assistants, ai-chatbots, ai-voice-agents, ai-automation, business-process-automation, data-and-integration | Related section, one each |
| /industries/ai-automation-for-professional-services, …-finance-accounting | Closing line of the worked example |
| /blog/how-to-scope-an-ai-project, ai-implementation-roadmap, ai-agents-vs-workflow-automation | Related section ("Guides") |
| /, /services | Breadcrumb |

**Anchor variety:** descriptive and varied. No "click here". Card anchors include the card title and summary because the whole card is the link; that is the shared component's behaviour and was not changed.

**Change made:** the route table's first row now links to AI-powered business software, which matches "AI features in your software". No other link was added.

**Anchors within the page:** 18 table-of-contents anchors, all with a matching `id`.

## 3. Inbound internal links

41 links in 40 source files point to `/services/custom-ai-development`.

| Source folder | Files |
|---|---|
| content/blog | 10 |
| content/services | 10 |
| content/products (all) | 8 |
| content/Platforms | 3 |
| content/Solutions | 3 |
| components/landingPage | 2 |
| app, app/services, content, lib | 1 each |

| Anchor text | Count |
|---|---|
| "custom AI development" / "Custom AI development" | 38 |
| "how we build custom AI applications" | 1 |
| "custom AI assistant" | 1 |
| "custom AI applications service" | 1 |

Inbound anchors match the topic. The "custom AI assistant" anchor sits closer to the knowledge-assistants page's job, but it was left alone because it is outside this page's file (see recommendations).

**Reciprocal links from routing targets:**

| Page | Links back |
|---|---|
| AI agent development | 1 |
| AI integration services | 2 |
| AI document and data intelligence | 2 |
| AI workflow automation | 1 |
| **AI knowledge assistants** | **0** |

## 4. Recommendations (not applied; outside this page's file)

1. Add one contextual link from `/services/ai-knowledge-assistants` to this page, for example where it discusses requirements beyond a question-and-answer assistant. This is the only routing target without a link back.
2. Review the "custom AI assistant" anchor. If the sentence is about answering from documents, point it to the knowledge-assistants page instead.
3. A few more inbound anchors could use the commercial phrase "custom AI development services" or "custom AI development company", where they read naturally. Do not change them in bulk.
