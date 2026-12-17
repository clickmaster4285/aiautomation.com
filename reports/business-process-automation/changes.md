# Changes: /services/business-process-automation

Date: 17 December 2026.

- **Branch:** `seo/bpa-audit-2026-12-17` (from 6373bcf).
- **Status:** not committed, pushed or deployed.
- **Retained content:** about 98% of the visible text is unchanged (`<main>` text 50,687 → 51,818 characters).
- **Removed:** no section was removed.

## Files changed

| File | Type | Why |
|---|---|---|
| `content/services/business-process-automation.ts` | Page content (page-specific) | Audit-offer consistency, deliverables, keyword wording, regulatory and platform corrections |
| `components/products/ProductLeadForm.tsx` | **Shared component** | Phone field (international hint and format check) and the hero offer line. See below for which pages are affected |
| `reports/business-process-automation/*.md` (7 files) | Reports | Required by the brief |

### Shared component impact: `ProductLeadForm.tsx`

**Used by:**
- pillar service heroes (this page and every other `/services/*` pillar page)
- product pages (hero and mid-page)
- industry, platform and solution heroes
- /about and the about sub-pages
- the /industries, /platforms and /products hubs

**What changes on all of them:**
1. **Phone label:** "Phone" → "Phone, with country code". The placeholder "+1 555 000 0000" → "+1, +44 or +92 and your number".
2. **New format check before sending.** It accepts an optional "+", digits, spaces, dots, dashes and brackets, with 7–15 digits (the E.164 maximum). Otherwise it shows: "Please check your phone number and include the country code, such as +1, +44 or +92." Local formats without a country code (for example 0300-1234567) are still accepted.
3. **Hero card line:** "No pitch. We reply with the steps worth automating first." → "No pitch. We contact you to arrange a free 30-minute call about one process." This matches /free-automation-audit and the hero heading "Get your free automation audit".

**Unchanged:** endpoint, payload fields, phone value sent (trimmed, as before), success and error states, the `generate_lead` analytics event, required fields.

**Tested** on this page and on a product page, with the CRM request intercepted (nothing sent to production): 14 of 14 cases passed on each page, at 390 and 1440 px.

## Section-by-section changes

| Section | Before | After | Why |
|---|---|---|---|
| Hero stat "START" | "Free audit before anything is built" | "A free 30-minute audit of one process" | One consistent offer (I1) |
| At a glance | "These are process automation services built in your own tools…" | "These are business automation services built in your own tools…" | Uses a phrase with 90 GSC impressions and 0 uses on the site; "process automation services" still appears 15 times |
| What the service includes | 7 cards; "Seven pieces of work… usually needs all seven" | 8 cards, adding **Testing, Documentation and Handover**. Subheading: "The final scope depends on your process and is agreed in the proposal…" | The brief asks for testing, documentation and handover, and says not to imply every project includes everything (I4). The new card states only what the page already promises elsewhere (tested on real past cases, process map, rules, run guide, training, handover) |
| Includes card title | "AI Document Reading and AI Steps" | "AI Document Processing and AI Steps" | Use-case term (I5) |
| Process table, lead-to-client row | anchor "client onboarding automation" | "customer onboarding automation" | Matches the linked guide (I5) |
| Controls: GDPR Art 22 | "…with safeguards that include human intervention" | States the Art 22(2) exceptions, and that safeguards then include human intervention, expressing a view and contesting | Regulatory verification #3: too broad |
| Controls: e-invoicing | Belgium "structured B2B e-invoices"; Poland "receiving mandatory from 1 Feb 2026"; France "all businesses" | Belgium "over the Peppol network… between Belgian VAT-registered businesses"; Poland adds "issuing phased in from February 2026 to January 2027 by company size"; France "all VAT-registered businesses… domestic B2B… (plateforme agréée)" | Regulatory verification #5–7: scope |
| Controls: EU late payment | "stalled in the Council, and in November 2026… listed it for withdrawal" | "stalled amid opposition from a sizeable number of Member States, and on 4 November 2026… listed it for withdrawal in its 2027 work programme" | Regulatory verification #9: wording now follows the official reason |
| Controls: sources line | KSeF launch page only | Adds the KSeF implementation stages page | Source for the phasing |
| Cost: platform paragraph | "self-hosted n8n runs under n8n's Sustainable Use License" | "n8n publishes most of its code under its Sustainable Use License and its enterprise features under a separate licence, so check which applies to your use" | Technical verification #4: `.ee` files are licensed separately; no legal interpretation given |
| Cost: sources line | Make → "coming soon" help page | Make → https://help.make.com/credits, plus the switch page for the date | Technical verification #2: current page |
| FAQ: "What happens in the free automation audit?" | Did not say what is excluded | Adds: "The call is advice, not a technical audit of your systems: we do not need system access, and nothing is built or changed." | Says what is excluded from the offer (I2) |

## Not changed (verified as correct, or a deliberate decision)

**Kept unchanged**
- **H1:** "Business Process Automation Services for Processes That Cross Teams and Systems" already leads with the primary keyword and states the scope.
- **Title:** already the suggested title.
- **Meta description:** kept. It contains the primary keyword; the suggested alternative did not.
- **The six-phase process with gates:** already one section, with what we do, what you approve and what you receive per phase.
- **Process examples:** already cover the problem, trigger, systems, automation, human decision, exceptions and result, with a statement that results are not client outcomes.
- **ROI worked example:** arithmetic re-checked; all consistent (initial-audit §8).
- **Comparison section:** already balanced and evidence-neutral, with "Best when" and ClickMasters' own trade-offs.
- **Schema:** BreadcrumbList, Service (`@id`, serviceType, areaServed), WebPage (`dateModified`) and FAQPage. Valid structure, FAQ matches visible text, no ratings or prices.

**Not added**
- **Plan-specific platform details** the brief lists (Zapier polling and Autoreplay, Make retries, OpenAI and Anthropic structured outputs, OWASP). They were verified in `technical-claims-verification.md` but are not needed on a service page and would date quickly.
- **ERP-native automation as a seventh row in the approaches table.** It is already covered as a route in "Do It In-House, Use Built-In Tools, or Hire…".
