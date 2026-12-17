# Competitor analysis: AI reporting automation services

Date: 17 December 2026.

**Method:**
- US-index web searches for the brief's 11 keywords, and direct reads of each competitor page listed below.
- **No search volumes, difficulty scores or ranking positions** are given: no keyword tool or Search Console data was available, and none were estimated.
- Figures attributed to competitors are their own claims, unsourced unless stated.
- Nothing was copied; short quotes are used only as evidence.

## 1. Competitors read

| | Rogue Logic (UK) | RaftLabs | PathToProject | ScienceSoft | AgencyAnalytics (tool) | Whatagraph (tool) | Analytical Models (AU) |
|---|---|---|---|---|---|---|---|
| Page | /services/ai-and-automation/reporting-automation | /services/reporting-automation | /services/ai-reporting-and-insight-automation | /analytics/automated-reporting | client-reporting guide, ch. 8 | /ai-agents-for-marketing/automated-client-reporting | reporting automation page |
| Positioning | Senior-led data engineering; "assembles the numbers" | Starts from one known-good report and one delivery path | Governed insight layer on top of existing BI | Guide-style page leading to BI consulting | Marketing-agency SaaS | Marketing-agency SaaS with named AI agents | Custom Excel and Sheets builds |
| Deliverables | Pipelines, reconciled source, dashboards, checks and alerts, reviewed commentary | Source map, calculation rulebook, reconciliation, validation gates, distribution, monitoring | Architecture, insight workflows, integrations, governance | Consulting and implementation, QA, support | Templates, scheduling, AI summary | Agents, approvals, audit log | Reports; client owns the code |
| Integrations | Marketing sources named; "most mainstream CRMs" | Categories only | Categories (OpenAI named) | Power BI, Tableau, Qlik, Redshift, Salesforce | "More than 90" marketing integrations | Marketing sources | Excel, Sheets |
| Metric definitions / validation | Fixed definitions; freshness, null and threshold checks | Rulebook; freshness, completeness and schema checks; parallel run | Definitions stage; missing and stale checks | None described | None | Snapshots | Comparison with history |
| AI and human review | AI "never writes the verdict"; a senior person approves | No AI narrative claimed | "Controlled prompts"; review "where required" | Forecasts and natural-language query only | Approval setting; AI summary | Approval before sending; flags uncertainty; no training on customer data | No AI |
| Security | Not covered | Penetration test, no production data in development, NDA; "practices we can show you, not certifications" | Separate permissions, audit trail | ISO 9001/27001 and other controls | Not covered | Audit log | Not covered |
| Pricing | From £1,500 + VAT a month | Starts at $15K | None | From $80,000 for a BI solution | $20 per client per month (annual) | Demo only | None |
| Evidence | Industry statistics, not linked | Case study from a related kind of project, labelled as such | Not about reporting | Unsourced "up to 90%" | Named case study; unsourced user count | Named, linked case | None |

**Not covered:**
- **Kyne:** no reporting-automation provider by this name could be found. kyne.com failed with a certificate error, kyne.co.uk and kyne.io are domains for sale, and kyne.ai returned an empty page. The nearest match, Kyan (London), has no reporting page. **Please confirm the intended URL if Kyne should be covered.**
- **Rogue Logic:** a second, unrelated US firm of that name (roguelogicllc.com) was not read.

## 2. Patterns

1. **Few true provider pages rank.** Results for the AI terms are mostly tool lists and vendor blogs; custom-build agencies are nearly absent (see keyword-research.md).
2. **Human review is now expected.** Rogue Logic, Whatagraph, PathToProject and Kyan all claim it. Few say who reviews, what they check, or how approval is recorded.
3. **Nobody explains how AI text is tied to the figures.** Apart from Rogue Logic's "never writes the verdict", no page describes checking each number in the narrative against the dataset, or separating possible explanations from facts.
4. **Reconciliation is rarely concrete.** RaftLabs is strongest (parallel run, known-good periods). No page says what happens when a check fails.
5. **Agency pages lean on marketing data.** Finance, ERP and operations sources are rare. Financial and management reporting results are held by software vendors.
6. **Security is skipped by small agencies.** ScienceSoft is the only one listing certifications.
7. **Two agencies publish starting prices:** Rogue Logic and RaftLabs.

## 3. Where the ClickMasters page already leads

- **A named rule:** "verified data first, AI-generated narrative second". Formulas calculate, AI only writes, and every number in the draft is checked against the table.
- **Concrete checks:** seven preparation steps with what each catches. Failed checks hold the report and alert its owner.
- **Metric-definition table:** shows where teams disagree and what is agreed in writing.
- **Finance, operations and CRM sources,** not only marketing data.
- **Plain-language security section** without claimed certifications.
- **Built in the client's own tools,** with no per-client tool fee and ownership kept.

## 4. Opportunities used in this pass

| Opportunity | Action |
|---|---|
| Show how AI text is controlled | AI section rebuilt around seven labelled layers: source values, formula results, variances, flagged anomalies, AI narrative, possible explanations, approved recommendations |
| Tool vs custom build for research-stage searchers | Comparison turned into "which option you need": the reporting features in your existing tools, a reporting app, a custom pipeline, multi-source reporting, AI commentary, a managed service |
| Make the reviewer and the approval record concrete | Worked example now shows the approval step and the log; the AI section states what the reviewer checks |
| One defined first step | Free audit made consistent: a 30-minute call about one report. New FAQ on what it covers |
| Plain deliverables | A "what you receive" list added to the at-a-glance section |

## 5. Not used (needs the owner)

- **Starting prices:** competitors publish "from" prices. No price is invented here.
- **A named reporting case study with measured results.** None exists, so none was added.
- **Practices that would need owner confirmation:** a named reviewer role and turnaround, a warranty period, and a sample approval record.
