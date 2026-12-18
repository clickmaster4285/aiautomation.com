# 01 — Page audit: /services/ai-automation

**Status before this work: gap (no page).** Checked 5 Dec 2026.

- The "AI Automation" group heading in the AI Services menu (`components/landingPage/navConfig.ts`) was plain text with no link. No route existed at `/services/ai-automation`.
- The six child links in that group were all live (HTTP 200): `/services/ai-workflow-automation`, `/services/business-process-automation`, `/services/robotic-process-automation`, `/services/ai-reporting-automation`, `/services/custom-ai-development`, `/services/ai-strategy-advisory`.
- Nothing on the site explained how the six services relate or helped a buyer pick between them. Each child page sells itself in isolation.

## Nearest existing pages (not this URL)

| Page | Role | Relevance |
|---|---|---|
| `/services` | Hub of all 17 services ("AI Automation Services for Operating Teams") | Owns "AI automation services". It is a card grid with no decision help. |
| `/products/general-ai-automation` | Product category parent | Owns "AI automation for business" and is product-led, not service-led. |
| `/products/ai-workflow-business-process-automation/intelligent-process-automation` | Product page | Owns "intelligent process automation". |

## Claims on the old page

None, because the page did not exist.

## Outdated items found on child pages (not fixed, flagged)

These sit on other pages and are outside this page's scope. See `10-quality-review.md`.

- `/services/ai-strategy-advisory` has a stats section with "500+ Projects Delivered". It is not on the approved-claims list in `content/seo-content/00-strategy/content-rules-and-facts.md`.
- `/services/robotic-process-automation` offers "Hosted, monitored bots on a monthly plan" (RPA as a service). The content rules say "no ongoing-support promises". This needs a business decision.
