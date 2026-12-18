# 01 · Page audit: /platforms/hubspot-automation-services (before)

Audited on 8 December 2026. The old file was `content/Platforms/hubspot-automation-service.ts` (legacy section template, LF).

## Old metadata

| Field | Value |
|---|---|
| Title | HubSpot Automation Services & Consultants \| Clickmasters (kept) |
| Meta | HubSpot automation services from Clickmasters: HubSpot consultants who automate CRM, marketing, sales, lead routing and follow-up. Book a free audit. |
| H1 | HubSpot Automation Services That Help Your Team Grow Faster |
| Keywords | hubspot automation services, consultant, experts, agency, workflow setup, CRM automation services, "hubspot automation USA" |

## Old content

About 650 words. Sections: hero, a short text block with a stock robot image, six strategy cards, a bulleted "results" list, a four-step delivery list, "Why choose us", "Industries we serve", three "case studies", five reviews, seven FAQs and a CTA.

## Problems

1. **Unverifiable claims:** five unattributed reviews and three "case studies" with no client, date or evidence.
2. **Thin and generic:** nothing specific to HubSpot editions, workflow limits, lifecycle stages, re-enrollment, custom code or integrations. The copy would fit any CRM.
3. **"USA-Focused Service" and a USA FAQ:** a geographic claim that the rest of the site does not make.
4. **Icons outside the allowed set** (Map, Filter, Shield, BarChart, Search).
5. **Irrelevant images:** `/images/rob.png` and the old hero image.
6. **Cannibalization risk:** "hubspot CRM automation services" in keywords overlapped `/solutions/crm-automation/with-hubspot`.
7. **No FAQ schema, no OG image, no diagrams, almost no internal links.**

## Inbound links

- `/solutions/crm-automation` hub (tools section) links here twice.
- Header and footer navigation (Platforms menu).
- Other rewritten platform pages (Zapier, Make, n8n) link here in their Related sections.
- `PLATFORMS` in `lib/link-graph.ts` drives the "What we build on HubSpot" related links under the page.
