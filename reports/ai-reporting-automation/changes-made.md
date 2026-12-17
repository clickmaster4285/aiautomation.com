# Changes made: /services/ai-reporting-automation

Date: 17 December 2026.

- **Branch:** `improve/ai-reporting-automation-seo`.
- **Status:** not committed, pushed or deployed.

## 1. Files

| File | Change |
|---|---|
| `content/services/ai-reporting-automation.ts` | Edited: 125 insertions, 95 deletions (`git diff --stat`). The only source file changed in this task |
| `reports/ai-reporting-automation/*.md` | New: nine reports |

**Not changed:** shared components, other pages, global settings and dependencies.

The branch was created on top of uncommitted work from earlier passes, which it still carries:
- the BPA and RPA content files
- the shared `ProductLeadForm.tsx` with the international phone check
- the BPA and RPA reports

**Git note:** during the session the RPA and reporting content files appeared as staged in Git. I did not stage them. Nothing was committed.

## 2. Changes by issue (issue numbers from initial-audit.md)

| # | Change |
|---|---|
| A1 | `singleTables: true`. Each of the 10 grids renders once (cards below the breakpoint, a table above), using the template's existing option already used on the BPA, RPA and AWA pages |
| A2 | Manual numbers removed from the 7 preparation-step titles and 6 phase titles |
| A3 | "Clickmasters" → "ClickMasters" in the title and hero. The comparison heading and row that carried the brand were rewritten |
| A4 | One audit offer everywhere, matching the audit page and the hero form: <br>• hero stat "A free 30-minute audit of one report before anything is built" <br>• at-a-glance line <br>• cost <br>• ways to work <br>• new FAQ "What happens in the free automation audit?" (what to bring, what you get, what happens after the form, not a technical audit, no access, no obligation) <br>• closing CTA |
| A5 | Privacy made consistent: provider terms "depend on the service, the account type, the contract and its settings"; business or paid API services that exclude training by default; free and consumer tiers differ; abuse-monitoring retention "often up to 30 days"; zero retention only for approved accounts. FAQ aligned and adds "We do not claim compliance on your behalf" |
| A6 | AI section rebuilt around seven labelled kinds of content: source values, formula results, variances and comparisons, flagged anomalies, AI narrative, possible explanations, approved recommendations. <br>Six steps, adding "Errors are logged and investigated". <br>Honest limit: the number check "cannot prove an explanation is right". <br>"These controls reduce the risk… they do not remove it." <br>Illustrative draft shows a labelled possible explanation. <br>The FAQ on AI accuracy mentions possible explanations |
| A7 | Worked example labelled "an illustration, not a client case, and its figures are invented for the example". Eight steps: collect, check sources, calculate, compare with previous periods, flag anomalies, draft commentary, approve, deliver and log (with source totals, checks passed and approver) |
| A8 | "What you receive" and "What you approve" bullets added to the at-a-glance section. <br>Phase table columns renamed "What we do / What you receive / What you approve before the next phase". <br>Comparison rewritten as "Which option you need", with six rows: your own tools, a reporting app, a custom pipeline, multi-source, AI commentary, a managed workflow. Its subheading says not every business needs custom development. <br>"Ongoing maintenance" added to the ways to work |
| A9 | "Our process" prose merged into the phase-table subheading; the phase diagram dropped (it repeated the table; the image file is kept). Repeated Excel and .xls sentence removed |
| A10 | Platform facts corrected (details in platform-verification.md): <br>• Data Studio freshness and Gemini/Pro <br>• Sheets 100 MB <br>• Power BI capacity wording and Copilot F2/P1 <br>• standard subscriptions <br>• alert tile types <br>• Teams retirement wording <br>• Panko 86% <br>• PHE quote <br>Sources re-dated to 17 December; 6 sources added to the sources line, plus links to the OpenAI and Anthropic API data pages in the privacy text |
| A11 | Primary keyword in the hero opening, one more H2 (ways to work) and the cost FAQ question. "Business reports", "management reporting" and "automated client reporting" used once each where they describe the content |
| A12 | `ogImageAlt`, `schema { serviceType, areaServed }`, `lastReviewed: '2026-12-17'`. Meta description revised |
| A13 | Dangling "reporting automation with Salesforce" removed; solutions-page anchor now "reporting automation examples by department" |
| A14 | "Read-only access" now "read-only wherever the system offers it" (page and FAQ). Other practice promises left as written, for the owner to confirm |
| — | Section tones reassigned in order after the merge, so backgrounds still alternate |
| — | File header comment records this pass |

## 3. Kept unchanged

- H1, URL, canonical
- The "verified data first, AI-generated narrative second" positioning
- "What it is", "Where it fits", "Rules, AI or people", the five questions, data sources, preparation steps, metric definitions, delivery, maintenance, "Not a fit"
- All diagrams except the process diagram
- All existing internal links except the plain-text leftover
- The lead form, CTAs and tracking

## 4. Content retention

- **Kept:** 79.4% of the original source text's 8-word sequences.
- **Words:** 6,454 → 7,323.
- **Where the rest went:** most of the change is edited sentences (each small edit breaks the sequences around it) and the rewritten comparison.
