# Content and search-intent audit: AI reporting automation

Date: 17 December 2026.

## 1. Purpose of each page

| Page | Intent | What it should own | State after this pass |
|---|---|---|---|
| /services/ai-reporting-automation | Commercial: hire a provider | Building, checking, delivering and maintaining recurring reports; AI commentary with controls; deliverables; ways to buy | Sharpened: "what you receive", "what you approve", "which option you need", one audit offer |
| /solutions/reporting-automation | Informational: understand and evaluate | Examples by department, levels of maturity, how to choose the first report, tools and how each bills | Unchanged (outside scope). The service page now links to it as "reporting automation examples by department" |
| /services/ai-workflow-automation | Commercial: AI steps inside workflows | Workflows triggered by data, approvals, AI classification | Linked from threshold alerts and the "Should you automate?" section |
| /services/business-process-automation | Commercial: whole processes | Process redesign across tools (for example month-end close) | Linked where a report feeds a wider process |

**Overlap** (8-word sequences of visible text, final build):

| Page | Overlap |
|---|---|
| /solutions/reporting-automation | 2.1% |
| /services/ai-workflow-automation | 3.5% |
| /services/business-process-automation | 4.7% |
| /services/robotic-process-automation | 2.1% (before) |
| /services/data-and-integration | 5.8% (before) |

**No cannibalization was found in the content.** It cannot be confirmed in rankings without Search Console query × page data, which was not available. Neither page was removed or redirected.

**One shared heading.** Before this pass, both this page and the solutions page had an H2 "What Each Phase Delivers for Your Reports". This page now uses "Our AI Reporting Automation Process: Six Phases, Each With a Gate", so the duplicate H2 no longer exists across the two pages.

## 2. Section-by-section review

| Section | Finding | Action |
|---|---|---|
| Hero | Primary keyword not in the opening sentence; offer vague ("Free audit before anything is built") | Opening now "Our AI reporting automation services…"; stat "A free 30-minute audit of one report before anything is built" |
| At a glance | No single deliverables list; no statement of what the client approves | Added "What you receive" and "What you approve" bullets |
| What it is | Strong (five parts, pipeline diagram) | Kept |
| Where it fits | Strong (vs BI, integration, pipelines, AI analytics) | Kept |
| Reports we automate | Good | Two descriptions now name "management reporting" and "automated client reporting", the exact work described |
| Worked example | Not labelled illustrative; no comparison or anomaly step; AI "likely reasons" presented without a caveat | Labelled; 8 steps: collect, check sources, calculate, compare, flag anomalies, draft commentary (possible explanations marked), approve, deliver and log |
| Rules, AI or people | Distinct from the AI section (who does what vs how AI text is controlled) | Kept |
| AI summaries | Good method, but layers not separated | Rebuilt around seven labelled layers; six steps including error logging; an honest limit ("cannot prove an explanation is right"); illustrative draft now shows a labelled possible explanation |
| Where reports live (tools) | Facts needed updating | Corrected (platform-verification.md) |
| Five questions | Distinct decision aid | Kept |
| Data sources, preparation and checks | Strong. Titles had duplicate numbers ("01 1.") | Numbers removed from titles |
| Why checks matter | Panko overstated; Excel row limit repeated from the tools table | Panko corrected to the 86% finding; PHE quoted exactly; repeated row-limit sentence removed |
| Metric definitions | Strong; unique | Kept |
| Our process + phase gates | Prose and diagram repeated the table that followed | Merged into one section: the prose became the subheading. Columns renamed "What we do / What you receive / What you approve before the next phase". The diagram was dropped (it repeated the table; the image file is kept) |
| Delivery and alerts | Facts needed updating | Teams and Power BI alert wording corrected |
| Security | Privacy contradiction with the FAQ; "read-only" absolute | Provider terms explained per service, account, contract and settings; read-only "wherever the system offers it"; sources re-dated to 17 December |
| Maintenance | Good | Kept |
| Cost | Offer description differed from the audit page | Now a 30-minute call about one report, with a proposal if there is a fit |
| Ways to work | No managed option | "Ongoing maintenance" row added (the maintenance section already offers it) |
| Not a fit | Good | Kept |
| Comparison | Three routes, with ClickMasters as one row | "Which option you need": your own tools, a reporting app, a custom pipeline, multi-source, AI commentary, a managed workflow. States plainly that not every business needs custom development |
| Related | Plain-text leftover "reporting automation with Salesforce" | Removed. Anchor to the solutions page now matches its informational intent |
| FAQ | No audit FAQ; data answer contradicted the security section | Added "What happens in the free automation audit?" (13 FAQs); data answer aligned; AI-accuracy answer mentions possible explanations |
| Closing CTA | Promised a review of all reports | Aligned with the 30-minute, one-report audit |

## 3. Duplication

The brief's main complaint was "tables followed by individual cards that explain the same information". Inspection showed this is the template rendering each grid twice: a table for desktop and cards for mobile, one hidden by CSS. On screen each grid appeared once (checked at 390 and 1440 px), but crawlers, text tools and screen readers received both.

The page now uses the template's existing `singleTables` option:
- one markup per grid
- cards below the breakpoint, a table above it
- ARIA table roles kept

H3s fell from 139 to 95 and the DOM from 3,612 to 3,185 nodes, with no visible content lost.

## 4. Content kept and changed

- **Kept:** 79.4% of the original 8-word sequences in the source text are unchanged. Words grew from 6,454 to 7,323 (source text).
- **Removed:**
  - the process diagram (its content is in the phase table)
  - the duplicated Excel and .xls sentence
  - the inaccurate Panko generalisation
  - a dangling non-link
- **Moved:** the process prose, into the phase table subheading.
- **Rewritten:** the comparison (from three routes to six options).
- **Nothing useful was deleted.**
