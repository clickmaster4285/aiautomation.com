# Content Improvement Roadmap

**Based on:** SEO_CONTENT_ROOT_CAUSE_AUDIT.md and its companion files (15 Dec 2026).

**Ordering:** work is ordered by evidence strength, then by risk, then by effort.

**Approval needed before:** any change to indexation, URLs, the sitemap, redirects or business claims.

**Measurement:** every outcome is measured in Google Search Console over weeks. Nothing here is expected to show an immediate change in impressions or rankings.

## Phase 0: Deploy what the repo already fixes (owner approval; not a content edit)

| Item | Effect |
|---|---|
| 21 /solutions/*/with-* pages noindexed | Removes 21 thin duplicates from the index |
| Company facts (founded 2022, 1,000+ projects) on the homepage FAQ, /about and the case study | Replaces the false "13-year-old" claim |
| /platforms n8n licence wording | Removes a factual error |
| 5 new blog posts (7315d2b) and the Retell price fix | Adds cluster support |

## Phase 1: Correct false or contradictory content (Critical; content-only edits)

| # | URL | Change | Evidence |
|---|---|---|---|
| 1.1 | /industries | Rewrite the healthcare and legal cards so they match the child pages: no "HIPAA-compliant" promise, no "legal research workflows". Remove hype lines | The hub contradicts /industries/ai-automation-for-healthcare and -law-firms |
| 1.2 | /services | Correct "Eleven focused services" | 15 services are listed |
| 1.3 | /platforms | Remove "Thousands of app connectors" and other claims with no source behind them | No source |
| 1.4 | /solutions/ai-workflow-automation + /platforms/zapier-automation-services | Align the Zapier AI-step default tier after checking Zapier's help centre | The two pages contradict each other |
| 1.5 | 5 solution hubs | Change H1 "Real Examples" to wording that matches the labelled illustrations | Every example says "an illustration, not a client case" |
| 1.6 | /case-studies | Remove "Fully Documented" and "Every build we ship is written up the same way"; describe it honestly as a reference build | One design, no results |
| 1.7 | /case-studies/ai-receptionist-… | Remove the internal rows from the published document map ("Upwork brief", "SEO pack", "Website page — Draft") | Internal working documents are published |
| 1.8 | /products/general-ai-automation/custom-ai-automation-software | Remove the meta keyword "open-source workflow automation" | n8n's licence is not open source |

## Phase 2: Remove keyword stuffing and fix intent signals (High; content-only)

| # | URL | Change |
|---|---|---|
| 2.1 | / | Remove forced "AI automation agency" insertions (e.g. "Our AI automation agency chatbot builds…") while keeping the term in the title and H1 |
| 2.2 | /blog/ai-agents-vs-workflow-automation | Remove the rotated keyword variants; add primary sources and a labelled worked example |
| 2.3 | /blog/n8n-vs-zapier-vs-make | Remove the rotated variants; add a dated price table with official pricing links (verified on primary sources), or remove the promise of links |
| 2.4 | /solutions/reporting-automation | Change the H1 away from "How to Automate Your First Report"; link to the how-to post |
| 2.5 | /services/business-process-automation, /services/robotic-process-automation | Cut the full BPA/RPA comparison sections to a short summary with a link to /blog/bpa-vs-rpa-vs-workflow-automation |
| 2.6 | /services/ai-workflow-automation and /services/ai-lead-generation | Replace the shared "commercial cleaning company" example on one page; label both |
| 2.7 | US-market wording | Fix "postcode", "enquiry", "programme" and similar on the highest-traffic service pages |

## Phase 3: Structural decisions (owner approval required)

| # | Decision | Recommendation |
|---|---|---|
| 3.1 | 17 old-template product pages | Noindex or consolidate (list in PAGE_BY_PAGE_CONTENT_AUDIT.md §7) |
| 3.2 | /products/industry-specific-ai-automation hub | 301 to /industries, or noindex |
| 3.3 | Document cluster | Merge ai-document-processing-software into intelligent-document-processing |
| 3.4 | intelligent-process-automation | Consolidate into intelligent-business-automation |
| 3.5 | "Products" section label | Rename it to something true for an agency |
| 3.6 | Unrouted /services content files (ai-integration-service, ai-sales-automation, ai-marketing-automation, ai-customer-support-automation, ai-data-document-automation, ai-workflow-automation-service) | Remove them from the content map, or leave them; they are 404 + noindex live |

## Phase 4: Differentiate the competing pages (High/Medium; content-only, one URL at a time)

Ownership is defined in KEYWORD_TO_URL_MAPPING.csv.

- Shorten the four group-hub service pages into routers:
  - ai-automation
  - ai-agents-and-assistants
  - business-growth-automation
  - data-and-integration
- Move the commercial answer up on the service pages: scope, how pricing is set, and the not-a-fit list.
- Re-angle the product industry pages:
  - healthcare: front desk
  - legal: intake and conflict checks
  - real estate: Follow Up Boss
- Re-angle the strong product guides to the narrower queries they can win, adding neutral comparison tables.
- Cut UK/EU-first material on the US pages: the BPA e-invoicing block, UK content in the bookkeeping and finance pages.

## Phase 5: Proof and authority (needs real owner inputs; nothing invented)

1. Publish the AI receptionist test results against its pre-set thresholds, if and when the test is run.
2. Write 1–3 permissioned client case studies with baseline and method.
3. Add named authors and reviewers.
4. Add owner-confirmed price ranges per engagement type.
5. Create real directory and partner listings (Clutch, Zapier, Make, n8n, HubSpot) only where eligible.

## Phase 6: New content for the gaps (after Phases 1–4)

1. IDP vs OCR.
2. How to extract data from invoices automatically.
3. How to choose an AI automation agency.
4. Microsoft 365 Copilot vs a custom knowledge assistant.
5. API, MCP or an integration platform.
6. Missed-call text-back with US rules.

## Measurement plan (GSC, after each deploy)

| Track | Report |
|---|---|
| Impressions per URL, before vs 4 and 8 weeks after | Pages |
| Query → page pairs for each owner keyword | Confirms whether cannibalisation resolves |
| Index coverage per family | Pages report |

Results should not be judged before 4–8 weeks of data.
