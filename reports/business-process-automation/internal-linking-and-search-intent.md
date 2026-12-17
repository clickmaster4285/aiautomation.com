# Internal linking and search intent

Date: 17 December 2026.

## 1. Intended owner pages

| URL | Target intent | Primary query family | Notes |
|---|---|---|---|
| /services/business-process-automation | Commercial: hire a provider to analyse, design, build and maintain whole cross-team processes | business process automation services, company, consulting, consultant, agency | This page |
| /services/ai-workflow-automation | Commercial: multi-step AI-assisted workflows between apps | AI workflow automation services | Overlap with this page: 5.0% |
| /services/robotic-process-automation | Commercial: screen-level bots for legacy systems and portals | robotic process automation services, RPA services | Overlap: 3.4% |
| /solutions/business-process-automation | Informational: examples and explanation | business process automation (examples), BPA solutions | Overlap: 2.4%. Owns "business process automation solutions", so this page does not use that phrase |
| /products/ai-workflow-business-process-automation/business-process-automation-software | Software buyers (BPM-style tools) | BPA software | Linked from "What it is" |
| /services/data-and-integration | Commercial: integrations | data integration services | Linked from the approaches table and the includes card |

The overlap figures are shared word-sequence overlap of visible text, from the scoring script. All are far below the 25% threshold.

## 2. Links on the page

- **45 internal hrefs** in `<main>` (44 unique), checked against the running site: all return 200.
- **No links to noindexed pages.** The related rail no longer points to the noindexed `for-*` pages (fixed in commit 6373bcf).
- **19 external sources:** all return 200 except gao.gov, which blocks scripts (403). The PDF was read through a browser fetch.

**Anchor text changes in this task**

| Before | After | Why |
|---|---|---|
| "client onboarding automation" → /blog/customer-onboarding-automation | "customer onboarding automation" | Matches the destination guide's topic and the brief's use-case term |
| (none) | "how we work on every project" → /about/our-process, in the new "Testing, Documentation and Handover" card | The card describes handover; the about page describes the delivery process. A plain text link, not a card link labelled "Explore service" |
| [Make: billing in credits] → help.make.com "coming soon" page | [Make: credits] → https://help.make.com/credits, plus the "switch from operations" page for the date | Current official page |
| (none) | "implementation stages" → KSeF stages page | Source for the new phasing detail |

**Kept as they are:** the existing anchors are descriptive and not repeated as exact-match keywords. Examples:
- "purchase-to-payment" → /solutions/invoice-automation
- "three-way matching" → blog guide
- "robotic process automation" → RPA service

No links were added just to raise the count.

## 3. Cannibalization

**GSC data available:** only the user-supplied export summarised in `GSC_RPA_BPA_INVESTIGATION_2026-12-15.md` (13 Sep – 12 Dec 2026, US). BPA services, consultant and consulting queries: 368 impressions, 0 clicks. That export has:
- no average positions
- no query × page split
- no dates after the December rewrites

**Finding:** cannibalization is **unverified**.
- The data cannot show which URL received the impressions. It could be this page, the solutions hub, or one of the 13 `for-*` pages that were indexable until 26 Nov.
- Two pages mentioning similar phrases is not evidence of cannibalization, and the measured text overlap is low (2.4–5.0%).

**Needed to verify:** a GSC Performance export filtered to queries containing "business process automation", with the Pages dimension, positions, and dates from 12 Dec 2026.

## 4. Keyword decisions

| Keyword | Intent | Coverage after | Decision |
|---|---|---|---|
| business process automation services | Commercial | Title, H1, intro, 5 H2s; 13 uses | Primary; no change |
| … company / consultant / consulting / agency | Commercial | 1 natural use each | Enough; "consultant" has marketplace intent |
| … implementation | Commercial | 1 (process H2) | Enough |
| … solutions | Informational / software | 0 | Left to /solutions/business-process-automation |
| business automation services | Commercial, broad | 0 → 1 (at a glance) | Added once; 90 GSC impressions in the 15 Dec export |
| process automation services | Commercial | 16 | No change |
| end-to-end / enterprise / business workflow automation | Mixed | 3 / 2 / 1 | Natural phrases; enterprise queries are dominated by global integrators |
| purchase-to-payment, invoice processing, accounts payable, employee onboarding, approval workflow, ERP, CRM | Use case | 8 / 4 / 2 / 4 / 1 / 14 / 18 | Covered in the process table and worked example |
| customer onboarding | Use case | 0 → 1 | Anchor aligned with the existing guide |
| document processing | Use case | 0 → 1 | Card renamed "AI Document Processing and AI Steps" |
| business operations automation | Broad | 0 | Not added; no natural place, and it would be filler |
