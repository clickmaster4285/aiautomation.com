# 06 · Fact check and evidence

All checks were made on 8 December 2026 with web search restricted to HubSpot domains (knowledge.hubspot.com, developers.hubspot.com, legal.hubspot.com, hubspot.com, ir.hubspot.com, and HubSpot staff posts on community.hubspot.com). HubSpot changes tiers, limits and pricing often. **Re-check before relying on any of these.**

## Used on the page

| Claim | Source | Confidence | Verdict |
|---|---|---|---|
| Workflow limits: up to 300 on Marketing, Sales or Service Hub Professional, 1,000 on Enterprise; Data Hub 400 / 1,100; the highest subscription's limit applies | knowledge.hubspot.com/workflows/workflows-faq; legal.hubspot.com product catalog (technical limits) | High | Used |
| Starter has simple automation only, not the full workflow builder | HubSpot product catalog (Sales/Service Starter "limited functionality"; Marketing Starter simple workflows) | High | Used, stated generally |
| Custom code action: Data Hub Professional and Enterprise only; JavaScript, Python in beta | knowledge.hubspot.com/workflows/choose-your-workflow-actions | High | Used |
| Custom code: 20 seconds and 128 MB per run; secrets combined length limit | developers.hubspot.com custom code actions | High | Used (20 s, 128 MB) |
| Send a webhook action: Data Hub Professional and Enterprise; usable in all workflow types; auth by request signature or stored secret | knowledge.hubspot.com webhooks article and workflow types article | High | Used |
| Re-enrollment off by default; a record cannot re-enter while enrolled; manual unenrollment does not block re-entry; suppression lists and unenrollment triggers prevent it | knowledge.hubspot.com re-enrollment, enrollment settings, manual unenrollment articles | High | Used |
| Lifecycle stage: workflows can only set a later stage unless the property is cleared first; forms cannot move it backward | knowledge.hubspot.com lifecycle stages, bulk update, troubleshoot workflow errors | High | Used |
| Legacy score properties stopped updating on 31 August 2025 and froze; new Lead Scoring tool; no automatic migration | HubSpot staff posts and AMA on community.hubspot.com (2025) | Medium-high | Used, attributed to HubSpot staff |
| Seats model from 5 March 2024: Core, Sales/Service, free unlimited view-only seats | hubspot.com company news (30 Jan 2024); knowledge.hubspot.com manage seats | High | Used |
| HubSpot Credits: Customer Agent billed per resolved conversation; Prospecting agent per lead; custom agents per run; unused credits do not roll over; standard workflows do not use credits | hubspot.com/products/artificial-intelligence/credits; HubSpot company news on per-resolution pricing; knowledge base agent builder | High | Used (billing basis only, no rates) |
| Flexible seats-and-credits model for new customers in EMEA, under which workflow actions draw credits on a sliding scale | hubspot.com/flexible-seats-and-credits-pricing-supplement; HubSpot earnings call transcripts (ir.hubspot.com) | Medium-high | Used, stated generally (no tiers, no dates) |
| Sequences on Sales/Service Hub Professional+; "Enroll in a sequence" workflow action Enterprise only; enrolling users need a Sales or Service seat | knowledge.hubspot.com sequences articles | High | Used |
| Workflow property changes can be restored from the last 14 days | knowledge.hubspot.com/workflows/restore-workflow-crm-property-changes | High | Used |
| Action logs kept for a limited time | knowledge.hubspot.com (90 days on workflow pages; 180 days on the export page) | Conflicting | Used as "a limited time" only |
| Agent Hub workflows: public beta, scheduled and on-demand runs, AI actions/agents; HubSpot advises starting with human approval on | knowledge.hubspot.com Agent Hub articles; November 2026 product updates | Medium-high | Used, stated as "public beta in late 2026" |
| API limits per app per 10 seconds and per account per day, rising by edition; 429 when exceeded | developers.hubspot.com usage guidelines | High | Used without figures (the add-on figure differs between pages) |
| Data hosting regions: US, Canada, Australia, Germany (EU accounts in Germany); DPA covers EU-US DPF and SCCs | knowledge.hubspot.com cloud infrastructure FAQ; legal.hubspot.com DPA and sub-processors | High | Used |
| HubSpot Solutions Directory lists partner agencies | ecosystem.hubspot.com | High | Used ("HubSpot also lists partner agencies") |
| Operations Hub is now called Data Hub | HubSpot blog | High (date unclear) | Used the current name only, no date |

## Not used

| Claim | Why |
|---|---|
| Dollar prices for credits, seats, editions and add-ons | No prices by policy; sources also conflict |
| Exact credit rates per workflow action in the seats-and-credits model | Third-party guides conflict on whether US rate sheets charge workflow actions |
| API figures (100/190 per 10 s, 250k/625k/1M per day, add-on 200 vs 250) | Add-on figure conflicts between pages; general wording is enough |
| Exact action-log retention (90 vs 180 days) | Conflicting HubSpot pages |
| Legacy API key sunset date | Not confirmed in this session |
| Partner agencies' volume claims ("500+ implementations") | Third-party marketing |
| Clickmasters partner tier or certification | Not confirmed; see [CONFIRM] |

## Re-check dates

- **January 2027:** the seats-and-credits model (regions, whether workflow actions draw credits), Agent Hub status (beta or GA).
- **Every six months:** workflow limits, custom code limits, sequence enrollment tiers.
