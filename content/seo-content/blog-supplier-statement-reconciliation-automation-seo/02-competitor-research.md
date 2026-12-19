# 02 — Competitor and SERP research: supplier statement reconciliation automation

Research date: 2026-12-19. Method: WebSearch (standard mode, US results) plus WebFetch of the full ranking pages. These are US web search results, not Google rank positions. No sentences are copied from competitors; notes below are paraphrased summaries for gap analysis only.

## 1. SERP snapshot (8 core queries)

Result-type codes: G = definition/how-to guide (vendor blog), P = software product page, E = ERP or app help doc, T = template, F = forum/community, X = exam/education body.

| Query | Top ~10 result types (in order seen) | Dominant intent |
|---|---|---|
| supplier statement reconciliation | X ACCA (several country copies), E Dynamics NAV, G Spendesk, G Corpay, P SAP partner (Statement-Matching.com), G Kognitos, G Basware blog, P Basware, X OpenTuition, G Zycus glossary, G Solvexia, G Xelix, F IOFM ask-the-expert, G Deskera | Informational (definition + process), UK/ACCA flavored |
| vendor statement reconciliation | G Corpay, G Chron, E Toast xtraCHEF, G Bill.com, G Ramp, E Dynamics NAV, E ServiceTitan, G Stampli, F Acumatica community, P MarginEdge, G Spendesk, G Trintech, G InvoiceDataExtraction | Informational, US flavored (vendor, check, ACH) |
| how to reconcile supplier statements | G Spendesk, E Dynamics NAV, X ACCA (x7 country copies), G Chron, G Corpay, G Kognitos, E Dext help | How-to |
| supplier statement reconciliation automation | P SAP partner, P Basware (x3), F AccountingWEB community post (Receipt Bot), P G2 StatementSYNC, G Kognitos, P Dext, F Xero product-ideas, P Xelix (x3), G Parsio | Commercial investigation |
| vendor statement reconciliation software | P Oversight via SoftwareOne, P GoodFirms Statement Matching, P G2 StatementSYNC, E Toast, P SAP partner, P SourceForge listings, G Trintech, P Dext, G Bill.com, F Acumatica, P ExFlow, P MarginEdge, P Basware | Commercial / vendor shortlist |
| accounts payable statement reconciliation | G Sage, G Bill.com, G AccountingTools, G Corpay (AP reconciliation), G Amex, G Ramp, E ServiceTitan, G Brex | Mixed: AP subledger-to-GL tie-out and vendor statements |
| vendor reconciliation process | G Bill.com, G Ramp, G Corpay, G Razorpay, G Spendflo, G Cleartax (India), G Chron, G Nanonets, G Sage, G CloudBlue glossary, G Solvexia, G Trintech, P EXL, G Enkash, G Xflow | Mixed: includes India GST/payment reconciliation meaning |
| supplier reconciliation template | T Template.net (x2), T Qoyod, G Cleartax (India), G Spendesk, E Sage Intacct report, T Vorp Labs, T Business Accounting Basics (UK), T Process Street, T Vyapar (India), F Scribe | Transactional (download a spreadsheet) |

Observations:

- "Supplier" phrasing pulls UK/ACCA and AP-automation product pages; "vendor" phrasing pulls US fintech blogs (Ramp, Bill, Stampli, Corpay US, Chron) and ERP/restaurant help docs.
- Automation queries are dominated by product pages (Basware, Xelix, Medius, Yooz, Dext, SAP partner, HighRadius, Oversight, Kognitos). There is no neutral, implementation-focused explainer of how the automation actually works between extraction and exception handling.
- "Vendor reconciliation" without "statement" is ambiguous: Indian results (Cleartax, Razorpay, Enkash, Vyapar, Busy) mean GST purchase-register reconciliation or payment matching.
- Template queries are owned by template sites; a blog article will not rank for them and should not chase them.

## 2. Pages read in full (12)

| # | URL | Type | Explains well | Misses |
|---|---|---|---|---|
| 1 | https://www.spendesk.com/blog/supplier-statement-reconciliation-month-end/ (Maxime Reding, updated 3 Nov 2026) | Vendor blog, UK/EU | Five-stage method (date-align, match, list, classify, correct); detailed cut-off handling; GBP worked example with VAT split; risk-based supplier rota; contrasts with bank rec and three-way matching | No tolerances, no fraud/bank-detail angle, no AI discussion, no metrics, no invoice-number normalization; GBP/VAT, not US |
| 2 | https://www.corpay.com/en-GB/resources/blog/vendor-statement-reconciliation (David Luther, updated 16 Sep 2026) | Vendor blog | Strongest framing: statements are the only control that finds invoices you never received; timing vs real differences; "difference sheet" with evidence per category; four-factor supplier ranking; never pay from a statement; upstream intake fixes | No tolerances; owners named in principle but not assigned; no AI vs rules; heavy on third-party payment statistics unrelated to the method |
| 3 | https://www.kognitos.com/blog/supplier-statement-reconciliation/ (Kognitos, 29 Jul 2026) | Vendor blog | AI vs rules is the most developed of any page (rules for repetitive matching, AI for unstructured statements and classification); insists matches be explainable and traceable for audit | No matching logic, tolerances, ownership, fraud, metrics or numeric example |
| 4 | https://blog.basware.com/en/what-is-supplier-statement-reconciliation-and-how-can-the-process-be-improved (Leigh Celones, undated) | Vendor blog | Clean four-stage sequence starting with opening-balance agreement | Thin; product pitch; no timing, payments in transit, tolerances, fraud, metrics, example |
| 5 | https://xelix.com/supplier-reconciliations (Alisa McPhail, Oct 2025) | Vendor blog, UK | Explains why many teams only reconcile their top 10–20 suppliers and argues for broader coverage; balance-sheet impact | No operational detail on matching or exceptions; unverified customer anecdotes and speed claims |
| 6 | https://www.solvexia.com/blog/supplier-statement-reconciliation (20 Oct 2025, no author) | Vendor blog | Seven-step process; supplier AR contact step; documentation and audit trail; small USD example (invoice, credit note, payment) and a transposition example; frequency by share of spend | No tolerances, intake formats, fraud; unsourced vendor performance claims |
| 7 | https://www.stampli.com/resources/vendor-statement-reconciliation/ (undated) | Vendor Q&A guide, US | Practical Q&A: statement vs three-way match, invoices never received, "we show paid," credit hold, unclaimed credits, unrecorded liabilities before year-end, don't book a credit from a statement alone, preserve original references when normalizing | No numeric example, no tolerances, no ownership model, no fraud, no metrics |
| 8 | https://www.trintech.com/blog/controllers-guide-vendor-statement-reconciliation/ (Ashton Mathai, Apr 2021) | Vendor blog, dated | Contrasts manual entry, OCR and spreadsheets | Almost no reconciliation method; spreadsheet-error statistics of uncertain provenance |
| 9 | https://www.accaglobal.com/us/en/student/exam-support-resources/foundation-level-study-resources/fa1/technical-articles/supplier-statement-reconciliations.html | Professional body (exam article) | Authoritative list of reconciling-item categories (timing, wrong supplier, unprocessed credit/debit notes, discounts, transpositions) and a worked reconciliation with sales tax | Exam-level; no automation, frequency, intake, fraud, or controls |
| 10 | https://invoicedataextraction.com/blog/vendor-statement-reconciliation-guide (David Harding, updated 26 Oct 2026) | Vendor long-form guide (30 min read) | Most complete method page: intake formats (PDF, email body, portal CSV, scans), full USD worked example opening-to-closing with $0 unexplained, Excel MATCH/XLOOKUP with a helper column stripping prefixes and leading zeros, prioritization tiers, when to automate | No fraud/bank-detail angle; tolerances mentioned but no values; ownership vague; extraction-tool sales angle |
| 11 | https://ramp.com/blog/vendor-reconciliation (Michael Peck, updated 13 Oct 2026) | Vendor blog, US | Distinguishes vendor reconciliation from AP-to-GL and bank reconciliation; reconciliation log with owner column; USD example traced to a duplicate invoice | No intake formats, payments in transit, tolerances, bank-detail fraud, KPIs |
| 12 | https://beancount.io/blog/2026/09/12/vendor-statement-reconciliation-duplicate-payments-unapplied-credits-fraud-guide (undated in page, no author) | Software blog | Strong on duplicates and unapplied credits; tiered frequency; segregation of duties; short metric list | No intake, no AI, no tolerances; fraud is generic; cites leakage figures with weak sourcing |

Failed to load: https://www.corpay.com/en-SG/resources/blog/vendor-statement-reconciliation returned HTTP 404 (the en-GB copy of the same article loaded and was used).

Supporting (not competitors, useful as references): Aberdeenshire Council bank mandate fraud guidance (https://aberdeenshire.gov.uk/media/23011/bank-mandate-fraud-july-2018f.pdf) notes fraudsters may send convincing supplier statements claiming non-payment alongside a bank-detail change request; Dext help (https://help.dext.com/en/articles/183198-supplier-statements) documents matching on amount, invoice date and supplier name, and flags invoices dated after the statement date as Missing; Dynamics NAV "Reconcile Supplier Statements" doc (https://learn.microsoft.com/en-us/previous-versions/dynamicsnav-2016/hh168339(v=nav.90)).

## 3. Coverage matrix (12 pages)

"Substantive" = detailed or moderate coverage. "Brief" = a sentence or a list item.

| Topic | Substantive | Brief | None | Pages with substantive coverage |
|---|---|---|---|---|
| Cut-off / timing differences | 3 | 6 | 3 | Spendesk, Corpay, InvoiceDataExtraction |
| Unapplied credits | 3 | 7 | 2 | Solvexia, InvoiceDataExtraction, Beancount |
| Payments in transit | 1 | 6 | 5 | InvoiceDataExtraction |
| Duplicate detection (method, not just "watch for duplicates") | 1 | 8 | 3 | Beancount (and it only uses exact number/date/amount) |
| Line matching logic incl. invoice-number normalization | 1 | 5 (matching) | 6 | InvoiceDataExtraction (helper column); Stampli mentions preserving originals |
| Tolerances (amount/date thresholds) | 0 | 1 | 11 | — |
| Exception ownership by category | 0 | 6 | 6 | — |
| Supplier query workflow end to end | 0 (2 moderate partials) | 8 | 2 | Solvexia, InvoiceDataExtraction (partial) |
| Frequency / supplier prioritization | 6 | 5 | 1 | Spendesk, Corpay, Solvexia, Stampli, InvoiceDataExtraction, Beancount |
| Statement intake formats (PDF, email body, portal, EDI) | 1 | 6 | 5 | InvoiceDataExtraction |
| Fraud risk: bank-detail change / fake statements | 0 | 2 | 10 | — |
| AI vs deterministic rules | 2 | 6 | 4 | Kognitos, InvoiceDataExtraction |
| Audit evidence | 3 | 8 | 1 | Kognitos, Solvexia, InvoiceDataExtraction |
| Metrics / KPIs | 0 | 6 | 6 | — |
| Worked numeric example (any) | 6 | 1 | 5 | Spendesk (GBP), Corpay, Solvexia, ACCA, InvoiceDataExtraction, Ramp |
| Full USD example, opening balance to agreed balance, with several reconciling categories | 1 | — | 11 | InvoiceDataExtraction |
| Statement arithmetic check (opening + invoices − credits − payments = closing) before matching | 2 | 2 | 8 | Basware (opening balance stage), InvoiceDataExtraction |
| Statement reconciliation vs three-way matching (complementary controls) | 2 | 1 | 9 | Spendesk, Stampli |
| "Never pay from a statement" control | 1 | 1 | 10 | Corpay (Stampli implies it for credits) |

## 4. Content gaps, ranked

1. **Tolerances: 0/12** give amount or date tolerances, or explain why statement matching should be exact on amount but tolerant on dates and references. Only 1 even says thresholds should be documented.
2. **Bank-detail and fake-statement fraud: 0/12** cover it substantively; 10/12 ignore it. No page connects a supplier statement claiming "unpaid" invoices with a bank-change request, which public-sector fraud guidance flags.
3. **Exception ownership: 0/12** map each difference category to a named role (AP clerk, buyer/requester, treasury, controller) with a time limit.
4. **Metrics: 0/12** define a KPI set (e.g. statements received vs requested, auto-match rate, unexplained difference at close, aged open items, credits recovered, exceptions reopened next period).
5. **Supplier query workflow: 0/12** describe it end to end (draft query with evidence, hold affected invoices, chase cadence, closure, re-test on next statement).
6. **Invoice-number normalization and matching passes: 1/12** gives a usable method; none describes a layered pass sequence (exact reference + amount, normalized reference, amount + date window, many-to-one payments).
7. **Payments in transit: 1/12** treats them in any depth (how to prove with remittance, ACH trace or cleared check, and when "in transit" becomes a real difference).
8. **Duplicate detection logic: 1/12**, and even that relies on exact matches; none covers near-duplicates (reformatted invoice numbers, re-sent invoices with new dates, statement listing the same invoice twice).
9. **Intake formats: 1/12** discusses PDFs vs email-body statements vs portal exports vs EDI, and none discusses the problem of suppliers who never send statements and must be asked.
10. **AI vs deterministic rules: 2/12** separate what AI should do (read varied layouts, extract lines, suggest a category) from what rules must do (matching, arithmetic, posting). No page frames it as "AI reads, rules decide, people approve."
11. **Full US worked example: 1/12** walks a USD statement from opening balance to an agreed balance with timing, missing invoice, unapplied credit and duplicate together.
12. **Relationship to three-way matching: 2/12** explain that three-way matching only checks invoices you received, while statements find the ones you did not. Useful for internal linking to the site's three-way matching and invoice content.

Well-covered areas (do not over-invest): frequency/prioritization (6/12 substantive), basic definition, and the list of common discrepancy types.

## 5. Implications for our article

- Lead with what the control finds that other AP controls cannot, then go straight to a USD worked example.
- Own the gaps above: a tolerance table, a matching-pass table, an exception ownership table, a supplier query workflow, a fraud section (statement plus bank-change request), a KPI table, and a clear AI-extraction vs rule-based matching split.
- Treat vendor automation claims (Basware "up to 90%", Xelix "80%+ of spend", Solvexia "100x faster") as marketing; do not repeat them as facts.
- Use ACCA for reconciling-item categories and Aberdeenshire or similar public guidance for the fraud point; avoid vendor statistics.
