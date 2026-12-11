# 05 — Cannibalization audit

Checked 5 Dec 2026 on the local dev server.

| URL | Target | Relationship |
|---|---|---|
| `/services/robotic-process-automation` (this page) | robotic process automation services, RPA services | The done-for-you service |
| `/services/business-process-automation` | business process automation services | Sibling. Whole processes; RPA is one step. Explained in its own scope table |
| `/services/ai-workflow-automation` | AI workflow automation services | Sibling. Flows between apps with APIs |
| `/services/data-and-integration` | integration | Sibling. The page sends API-capable cases there (6 links) |
| `/products/…/intelligent-process-automation` | intelligent process automation | Product. Already links here 4 times |
| `/products/…/intelligent-document-processing`, `ai-ocr-software` | IDP, OCR | Products. Linked for the "AI reads, bot enters" pattern |
| `/solutions/ai-workflow-automation` | AI workflow automation (bare) | Already links here twice |

There is no `/solutions/robotic-process-automation` page, so this page has the RPA intent on the site to itself.

## Changes made

- **Title** shortened from 68 to 56 characters. Dropped "and Solutions" and "AI". Added "(RPA)" so it also matches "RPA services".
- **Keyword stuffing removed** ("robotic RPA services", "robotics process automation services").
- **Scope stated** ("the last option, not the first"), which separates this page from the integration and workflow pages.

## Remaining risk

Low. One watch item: "RPA as a service" is read by Google as cloud RPA software (UiPath, Automation Anywhere), so the page is unlikely to rank for the bare term. The section is still useful for buyers.

## 11 Dec 2026 revision

- New sections link out rather than repeat: document extraction to the IDP, data extraction and document processing products; AI agents to /services/ai-agent-development; whole processes to business process automation; API flows to AI workflow automation and data and integration.
- Measured overlap after the revision: 10.6% BPA, 10.5% AI workflow automation, 10.3% data and integration, 9.9% AI automation, 8.7–8.8% IPA/IDP products (8-word shingles, mostly shared site chrome).
- "Business process automation" and "enterprise RPA solutions" are deliberately not in the keyword list.
