# Competitor and SERP research: insurance claims intake / FNOL

Research date: 22 December 2026. US web search for "insurance claims intake automation", "FNOL automation first notice of loss workflow", "insurance claim intake process steps" and "automated FNOL processing claims management system integration API". A fetch agent read 7 of 9 selected pages. Guidewire's blog returned 429 and Snapsheet's /claims/ page returned 404.

## Who ranks

Almost all results are vendors:
- Salesforce: product guide and Trailhead training.
- ServiceNow: product documentation.
- Guidewire: blog and Cloud API docs.
- Verisk, Snapsheet, Cognizant, Adeptia, Tray.ai, Process Street, Zapier templates, Lorikeet, Pipefy, Moxo, Kestra, Box, LlamaIndex, Skyvern, Cassidy.

Consumer pages from State Farm and AAA appear for "intake process". Duck Creek, Majesco and Origami Risk did not appear in these results and were not researched further. ACORD's own forms page returned 404. The ACORD form numbers were confirmed through the Applied Epic help instead.

## Pages read

| Page | Audience | Covers well | Missing |
|---|---|---|---|
| Salesforce, Guide to Insurance Claims Automation | Carriers (vendor) | FNOL definition, features | No matching or duplicates. Describes the system determining validity and calculating payout ("claim decisioning"). |
| Lorikeet, claims intake automation guide 2026 | Carriers (vendor) | Channels, lifecycle, NAIC AI bulletin, human role | No state deadline values. Idempotent creation stated as a rule without a mechanism. |
| Pipefy, FNOL automation | Enterprise ops | Routing, sample scenario (labeled hypothetical) | Unsourced percentages; KPIs without formulas |
| Moxo, FNOL workflow | Carriers, brokers, TPAs | Channels, evidence, status, adjuster approval | Duplicate check named, no method |
| Kestra, FNOL | Carrier IT | Event-driven orchestration example | Validation is required-fields only; no idempotency on create; hard-coded severity cutoff |
| Box, document problem in claims | Carrier IT and ops | Extraction, low-confidence review | ROI arithmetic from an unpublished "Box analysis" |
| Salesforce Trailhead, Dig into FNOL | Implementers | FNOL steps | A "verify coverage" step automatically allows or blocks the claimant |

## Gaps this post fills

1. **Incomplete vs invalid.** No page defines the difference or what happens next. The post has a callout and a rule: no rejection for missing items.
2. **Duplicate FNOLs.** No page explains how to link the same loss reported through two channels. The post shows matching outcomes, linking with both originals kept, and the earliest receipt time.
3. **Agent notice and regulatory clocks.** No page gives state acknowledgement deadlines. The post quotes NAIC Model 902, 10 CCR 2695.5 and Tex. Ins. Code 542.055 as examples, with jurisdiction caveats.
4. **Create-once and failed sync.** No page covers retries or partial writes. The post covers the Guidewire two-call FNOL, the GW-DBTransaction-ID behavior, lookup by intake reference, and a reconciliation link.
5. **Data quality.** No page gives field-level thresholds or correction logging. The post uses the Textract confidence guidance and a correction-rate metric.
6. **Non-response.** Reminders are mentioned elsewhere, but no page says what to do when the claimant does not reply. The post escalates to the adjuster and never closes automatically.
7. **Human decisions.** Two vendors describe automated coverage or validity decisions. The post separates retrieval from interpretation in every section and in a responsibility table.
8. **Metrics.** Only Box gives a formula. The post gives 11 metrics with formulas.

## Not copied

No headings, examples or statistics were taken from these pages. Vendor statistics, such as fraud rates, cycle-time cuts and hours saved, were not used.
