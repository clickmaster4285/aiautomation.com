# 01 — Page audit

**URL:** `/services/data-and-integration` (new page). Checked 5 Dec 2026.

## Before

There was no page here. `/services/data-and-integration` returned 404, and the "Data & Integration" heading in the AI Services menu had no link. The group held only two child links:

| Menu link | URL | Status |
|---|---|---|
| Document Automation | `/solutions/document-automation` | 200 |
| AI Integration Services | `/products/general-ai-automation/ai-integration-services` | 200 |

Two older service content files exist but are **not routed** (both URLs return 404 because they are not in `serviceCategories`):

| File | Would-be URL | Status | Note |
|---|---|---|---|
| `content/services/ai-integration-service.ts` | `/services/ai-integration-services` | 404 | Orphan. Bare `/ai-integration-services` redirects to `/solutions` in `next.config.ts` |
| `content/services/ai-data-document-automation.ts` | `/services/ai-data-document-automation` | 404 | Orphan. Bare URL redirects to `/solutions/document-automation` |

Neither is live, so neither competes. I left both files untouched (deleting needs your approval).

## Gap the page fills

- No hub explains how documents, app-to-app sync and AI connections fit together, or which page to read next.
- No page on the site targets "data and integration services" or "data integration services" (grep of `content/`, `app/`, `lib/`: no matches before this page).
- The app-to-app integration work (Zapier, Make, n8n) had platform pages but no service-level explanation of source of truth, sync direction and failure handling.

## Existing claims touched

None. The page is new and reuses only statements already published on the site: the six-phase process, "you pay platform and AI usage costs directly", "integrations where the system offers an API, confirmed in discovery", "formal compliance is a shared responsibility".
