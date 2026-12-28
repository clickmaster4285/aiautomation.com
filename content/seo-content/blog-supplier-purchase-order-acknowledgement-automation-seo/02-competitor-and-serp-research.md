# 02 - Competitor and SERP research

Article: Supplier Purchase Order Acknowledgement Automation: How to Validate Confirmations Before They Disrupt Procurement
Collected: 2026-12-23. Market: United States.
Method: WebSearch (US-only) for SERPs, WebFetch for page reads, Google autocomplete (`suggestqueries.google.com`, `client=firefox&gl=us&hl=en`) via curl -4. No personal data sent.
No keyword volumes or difficulty scores are given here. None were available, and none are invented.

Caveats:
- The WebSearch tool returns a ranked link list, not a rendered Google SERP. "SERP composition" below is that list. Its order is close to Google's but not guaranteed to match it. No People Also Ask box was visible, so the questions come from autocomplete only.
- WebFetch returns a model summary of each page, not the raw HTML. Short quotes marked **[verbatim]** appeared as quoted text in that output. Check them against the live page before reusing any of them.

---

## 1. Fetch log (honest status)

| # | URL | Status | Notes |
|---|-----|--------|-------|
| A1 | https://www.doxis.com/en/solutions/order-confirmation-automation | Loaded | Vendor solution page |
| A2 | https://www.doxis.com/en/sap/order-confirmation | Loaded | Vendor SAP page |
| A3 | https://learn.microsoft.com/power-platform/architecture/reference-architectures/order-acknowledgment-validation | Loaded (full text) | Microsoft reference architecture, updated 2026-09-03 |
| A4 | https://www.cleo.com/blog/edi-procure-to-pay-automation | Loaded | Cleo guide, updated 2026-09-23 |
| A5 | https://www.nextprocess.com/procurement-po/streamline-procurement-with-an-innovative-new-feature-for-processing-purchase-order-acknowledgements/ | Loaded | Vendor feature announcement, 2026-08-19 |
| A6 | https://www.cassidyai.com/automations/industrials/supplier-po-follow-up | Loaded | Vendor automation page |
| A7 | https://docwizz.ai/blog/what-is-edi-855-order-acknowledgment/ | Loaded | Educational blog, updated Dec 2026 |
| B1 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-order-approval-confirmation | Loaded (full text) | D365 SCM docs, updated 2026-11-05 |
| B2 | https://doc.workday.com/admin-guide/en-us/spend-management/procurement/purchase-order-acknowledgments/bpy1486573463897.html | Loaded | Workday admin guide |
| B3 | https://docs.oracle.com/en/applications/jd-edwards/supply-chain-manufacturing/9.2/eoadi/understanding-inbound-po-acknowledgments-855-ordrsp.html | Loaded | JD Edwards 9.2 docs |
| B4 | https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/facmm/accept-a-purchase-order.html | Loaded | Oracle Fusion cXML ConfirmationRequest docs |
| B5 | https://help.sap.com/saphelp_46C/helpdata/EN/75/ee13f555c811d189900000e8322d00/content.htm | Loaded | SAP "Procurement Using Vendor Confirmations" (4.6C, old release) |
| B6 | https://parseur.com/use-case/po-acknowledgment-automation | Loaded | Vendor use-case page, 2026-11-30 |
| B7 | https://www.spendflo.com/agents/ai-purchase-order-acknowledgment-agent | Loaded | Vendor AI agent page |
| B8 | https://racklify.com/encyclopedia/how-retailers-should-handle-unconfirmed-purchase-orders-process-escalation-and-best-practices/ | Loaded | Retail encyclopedia entry, updated 2026-11-04 |
| B9 | https://help.truecommerce.com/en/articles/2622911-... (997 vs 855) | Loaded | Short help article |
| B10 | https://www.spscommerce.com/community/articles/purchase-order-acknowledgement-poa-spsa | Loaded | SPS article, last updated 2021-01-20 (old) |
| F1 | https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/24c/facmm/acknowledge-a-purchase-order-with-changes.html | **FAILED** | Redirected to the Oracle SCM 26D "Get Started" landing page. No content on acknowledging with changes was retrieved. The fetch tool offered "general knowledge" in its place. That was discarded and is not used here. |
| F2 | https://help.sap.com/doc/63dec353b677b44ce10000000a174cb4/2.6/en-US/58dec353b677b44ce10000000a174cb4.html | Loaded, **off-topic** | Covers only order confirmation for part exchange (supersession, IDoc PURCHG). It says nothing on confirmation control keys, tolerances or deviations. |

SAP confirmation control keys, confirmation categories AB/LA and tolerance settings are **not verified** from any primary page in this pass. If the article mentions them, they need a separate primary-source check.

---

## 2. SERP composition (US)

Type key: ERP-doc = vendor product documentation, Vendor = product or solution marketing page, Edu = educational blog or glossary, EDI = EDI provider explainer or spec, Gov = government or public-sector document, Forum = community Q&A.

### "purchase order acknowledgment automation"
| Title | Domain | Type |
|---|---|---|
| PO acknowledgments (Workday admin guide, several URLs) | doc.workday.com | ERP-doc |
| Acknowledging Purchase Orders Online (PeopleSoft) | docs.oracle.com | ERP-doc |
| PO Acknowledgment Automation - Backorders Out of the Inbox | parseur.com | Vendor |
| Process Purchase Order Acknowledge (JDE) | docs.oracle.com | ERP-doc |
| Using PO Acknowledgement Alert Workflow Notifications (PeopleSoft) | docs.oracle.com | ERP-doc |
| Understanding PO Acknowledgement and Change Approvals (JDE) | docs.oracle.com | ERP-doc |
| AI Purchase Order Acknowledgment Agent | spendflo.com | Vendor |
| How Purchase Order Acknowledgements Can Transform Your Supply Chain | spscommerce.com | EDI |
| Understanding Inbound PO Acknowledgments (855/ORDRSP) | docs.oracle.com | ERP-doc |
| Purchase order acknowledgement solution | tradecentric.com | Vendor |
| How to Never Miss Retailer P.O. Acknowledgement Expectations | spscommerce.com | EDI (supplier-side) |

Read: ERP documentation dominates the results, with a few vendor pages. No vendor-neutral buyer-side process guide appears. Doxis, Cleo and Microsoft Learn (Power Platform) do not appear for this exact query.

### "purchase order acknowledgement"
| Title | Domain | Type |
|---|---|---|
| Workday POA admin guide | doc.workday.com | ERP-doc |
| Using Purchase Order Acknowledgements (PeopleSoft) | docs.oracle.com | ERP-doc |
| Understanding Purchase Order Acknowledgment (JDE) | docs.oracle.com | ERP-doc |
| Submit order acknowledgement (Amazon SP-API) | developer-docs.amazon.com | Developer doc (supplier-side) |
| Purchase order acknowledgments (Infor) | docs.infor.com | ERP-doc |
| Acknowledge PO in supplier portal | jacksonville.gov | Gov (supplier instructions) |
| Purchase order PO acknowledgement | cleartax.in | Edu (India-focused) |
| Purchase Order Acknowledgement (POA) | spscommerce.com (AU) | EDI |
| Purchase order acknowledgement solution | tradecentric.com | Vendor |
| 855 - X12 Purchase order acknowledgment | ibm.com | EDI spec |

Read: this is a definitional and how-to query. The results mix ERP docs with supplier-side "how to acknowledge" pages.

### "supplier order confirmation automation"
| Title | Domain | Type |
|---|---|---|
| Automate your incoming supplier confirmations (TheValueChain GoBeyond, SAP partner) | sap.com | Vendor (SAP Store) |
| SAP Knowledge Base Article 3550030 | userapps.support.sap.com | ERP-doc |
| How to automate purchase orders | learn.g2.com | Edu |
| Flag supplier delays before stockouts | make.com | Workflow template |
| Order Confirmation (SAP help) | help.sap.com | ERP-doc |
| Create PO in Acumatica and notify suppliers | workato.com | Workflow template |
| Order confirmation automation | help.onventis.com / onventis.com PDF | Vendor |

Read: vendor pages and iPaaS templates (Make, Workato) rank here. That makes this the most commercial query of the set.

### "purchase order confirmation processing"
| Title | Domain | Type |
|---|---|---|
| Approve and confirm purchase orders (D365) | learn.microsoft.com | ERP-doc |
| Purchase order confirmation workspace (D365 training) | docs.microsoft.com | ERP-doc |
| Report Confirmation of PO (Infor M3) | docs.infor.com | ERP-doc |
| Accept a Purchase Order (Oracle Fusion, 24c/25b/26a) | docs.oracle.com | ERP-doc |
| Purchase Order Processing Part 2 (Dynamics GP) | learn.microsoft.com | ERP-doc |
| Order Confirmation (SAP) | help.sap.com | ERP-doc |
| Acknowledge a Purchase Order with Changes (Oracle Fusion) | docs.oracle.com | ERP-doc |
| Handle Electronic Purchase Order Confirmation (IFS) | docs.ifs.com | ERP-doc |
| Common Use Cases to Acknowledge a PO using the Confirmation Message (Oracle) | docs.oracle.com | ERP-doc |

Read: almost all results are ERP documentation. Searchers want to know how a confirmation is processed inside a system.

### "EDI 855"
| Title | Domain | Type |
|---|---|---|
| 855 - X12 Purchase order acknowledgment | ibm.com | EDI spec |
| GOVPUB / NIST SP 881 series PDFs | govinfo.gov, nvlpubs.nist.gov | Gov |
| 855 v4010 implementation guide | dla.mil | Gov (trading partner guide) |
| 855 Purchase Order Acknowledgement | developer.walmart.com | Trading partner guide |
| EDI 855 Outbound 4010 | partners.adobe.com | Trading partner guide |
| 3M 855 guide | multimedia.3m.com | Trading partner guide |
| EDI 855 - Purchase Order Acknowledgment | spscommerce.com | EDI |
| EDI 855 (versions 003010, 002002, 004010) | stedi.com | EDI spec |

Read: specifications and trading-partner implementation guides. The intent here is technical and reference.

### "EDI 855 vs 997"
| Title | Domain | Type |
|---|---|---|
| What's the difference between a 997 and an 855 | help.truecommerce.com | EDI help |
| (Astera EDI article) | astera.com | EDI |
| EDI 855 | orderful.com | EDI |
| php-edi package | packagist.org | Developer |
| EDI 855 | files.com | EDI |
| EDI transaction codes 855 | truecommerce.com | EDI |
| NetSuite EDI control matrix reconciliation (PDF) | houseblend.io | Consultant |
| Following EDI standards (Infor Lawson) | docs.infor.com | ERP-doc |
| ANSI X12 EDI standards guide; EDI 855 | cleo.com | EDI |
| Implementation pricing docs (997) | fulfil.io | Vendor |
| 9 Most Common EDI Codes | infopluscommerce.com | Edu |

Read: EDI provider explainers. Every result agrees that a 997 is a technical receipt and not business acceptance. None takes the next step and explains what a buyer's automation should do with that distinction.

### "supplier confirmation matching"
| Title | Domain | Type |
|---|---|---|
| Confirm suppliers (Kofax/Tungsten Invoice Portal) | docshield.tungstenautomation.com / kofax.com | ERP-doc (unrelated sense) |
| SAP CRM help | help.sap.com | ERP-doc |
| Automate your incoming supplier confirmations | sap.com | Vendor |
| Workday matching (P2P course manual) | doc.workday.com | ERP-doc (invoice matching) |
| Review the Match Report (Oracle DataFox) | docs.oracle.com | Unrelated |
| Managing confirmations | silkline.gitbook.io | Vendor doc |
| Infor M3 process flow | docs.infor.com | ERP-doc |
| 3-Way Matching Explained | tipalti.com | Edu (invoice matching) |
| Match exception process | busfin.osu.edu | University AP |
| IFS Loops Digital Worker - Supplier Order Manager real-world scenarios | kb.theloops.io | Vendor doc |

Read: mixed intent. Results drift toward invoice matching and supplier master-data matching. This is a weak primary target, but it is usable as body language.

### "purchase order discrepancy"
Results: D365 PO line data discrepancies (learn.microsoft.com), ServiceTitan receiving discrepancies, NetSuite PO History Report, Oracle SO/PO discrepancy report, CommerceIQ, IBM receiving discrepancies, WA DES, University of Kentucky price discrepancies PDF, QuickBooks community, Semine, UAB form, AroFlo, Maropost, Logistimo.
Read: the intent is receiving and invoice discrepancies. Confirmation-stage discrepancies barely appear. Do not target this query as the primary keyword.

### "unconfirmed purchase orders"
Results: Infor SE Unconfirmed PO Report (docs.infor.com), Racklify "What is an unconfirmed purchase order" (Edu), IBM PO statuses, D365 approve and confirm, Business Central report 709, Oracle Retail docs, Shopify Stocky POs, Computer Insights, JTL, Sage 200, University of Toronto, Amazon vendor FAQ, mSupply.
Read: a definitional query answered by ERP reports. Racklify is the only educational page.

### "how to track unconfirmed purchase orders"
Results: Precoro help, NetSuite community ("how to create a PO confirmation list"), Racklify unconfirmed-PO process, Amazon Business blog (PO tracking), D365 approve and confirm, Shopify, NetSuite community best practices, BC report 709, NetSuite Professionals Q&A on acknowledgements, TechNet, D365 PO versions training, Sage 200.
Read: forum and help-center intent. There is a clear gap for a vendor-neutral method covering line-level confirm flags, ack-due dates, aging and escalation.

### "supplier delivery date confirmation"
Results: LANL supplier guide PDF (Gov), SAP KBAs, D365 "Calculate requested ship dates / supplier requested and confirmed dates", Infor M3, iFactory supplier portal tool, D365 delivery due date notification workflow (archive blog), D365 lead-time release notes, Odoo forum (expected arrival date not affecting planning), SAP help, SAP Answers Q&A.
Read: ERP documentation again. The Odoo forum result shows a real pain point: updating a date on the PO does not always flow into planning. That supports the article's planning-sync section.

### SERP-level conclusions
1. Across every query, ERP and EDI documentation outranks marketing pages. Google is serving process and reference intent.
2. No result is a vendor-neutral, buyer-side operating guide covering every channel and every control. Vendor pages describe their own product, and ERP docs describe a single system.
3. The non-EDI channels (email, PDF, spreadsheet) are covered mainly by IDP and AI vendors (Parseur, DocWizz, Spendflo, Doxis, Cassidy).

---

## 3. Page-by-page analysis

Columns: how acks are explained / formats / header vs line / matching / qty-price-date detection / rejected-partial / supplier follow-up / ERP update / uncertain extraction / missing controls.

### A1 Doxis - Purchase order confirmation automation (vendor)
- H1 "Purchase order confirmation automation". Three steps: "Capture and extract", "Match and flag discrepancies", "Post and archive".
- Formats: paper, PDF, EDI, email, post, "in any layout".
- Header vs line: not distinguished. Matching is "line by line".
- Detection: quantity, price and date at line level **[verbatim]** "Quantity, price and date discrepancies flagged at line-item level".
- Rejected or partial: not covered.
- Follow-up: the FAQ says follow-up workflows are triggered automatically. No mechanism is described.
- ERP update: **[verbatim]** "Direct posting into your ERP system, no manual rekeying". SAP and Dynamics are named.
- Uncertain extraction: not described.
- Missing controls: no approval gate between a flagged discrepancy and posting, no PO-version check, no 997/855 distinction, no read-back.

### A2 Doxis - Order confirmation automation in SAP (vendor)
- Checks "quantities, prices, delivery dates, contracts, and purchasing data". Also discounts, surcharges and delivery terms.
- **[verbatim]** "approve confirmations automatically when no exceptions exist".
- **[verbatim]** "Doxis flags POs where a supplier hasn't sent a confirmation". There is no chase mechanism.
- Exceptions are routed to a user or team and resolved in SAP or Fiori.
- No mention of confirmation control keys, tolerances, partial or rejected acceptance, or low-confidence extraction.

### A3 Microsoft Learn - Order acknowledgment matching with Copilot Studio and SAP (reference architecture)
- The strongest process source. Nine steps: intake (shared mailbox or EDI feed) → store in Dataverse → trigger → extraction agent normalizes PO number, lines, quantities, prices, UOM and confirmed dates into one schema → retrieve the PO from SAP by PO number → line-by-line matching with exact-match or tolerance rules → auto-confirm and write back to SAP within tolerance → escalate exceptions to Teams with the ack, the PO and the differences → log every outcome.
- Good controls it includes: idempotent processing using the PO number plus the ack identifier to skip duplicates, error isolation, a fallback human queue, least-privilege write access, and change management for the matching rules.
- **[verbatim]** "keep a human in the loop to review anomalies and exceptions before they affect the ERP system".
- Missing: no handling of the latest PO revision (it retrieves "the purchase order of record" but has no step for a PO changed after the ack was sent), no 855 vs 997 distinction, no revised or superseding acks, no missing-ack follow-up, no read-back after write, no planning-sync step, no explicit low-confidence field handling, and no treatment of partial or rejected lines.

### A4 Cleo - EDI solutions for procure-to-pay automation (EDI vendor guide)
- The 855 appears only as a row in a transaction table and in the workflow ("accepts, rejects, or proposes changes"). It has no section of its own.
- Strong on 997/999: **[verbatim]** "does not prove the business event completed".
- Covers 860/865: **[verbatim]** "Keeps versions aligned and reduces disputes caused by stale order information."
- Lists exceptions: missing acknowledgment, changed delivery date, substituted item, partial receipt.
- Most of the matching discussion is about the three-way invoice match. That is out of scope for us.
- No statistics.
- Missing: no step-by-step ack validation, no approval gate, no ERP write rules for acknowledgements.

### A5 NextProcess - New feature for processing PO acknowledgements (vendor announcement)
- Frames the feature as "invert the invoice process": check the ack against the PO the way an invoice is checked.
- Email only. Compares product, quantity, price and promise date. A match is logged with no human review. A variance notifies the procurement team.
- The feature is "in development". No ERP update, approval or follow-up is described.
- Thin. Useful only as evidence that buyers ask for this.

### A6 Cassidy - PO acknowledgement and supplier follow-up (vendor)
- The best vendor treatment of follow-up and approval. Channels: email, PDF, portal, EDI 855, call notes.
- Line status: confirmed, changed, split or rejected, with the supplier's wording shown alongside.
- Ambiguity example: whether a date is the ship date or the dock date. This is a good concept, and we should express it in our own words.
- One chase per supplier covering all open lines, sent on the buyer's cadence, with escalation to the purchasing manager.
- **[verbatim]** "writes it only after the buyer approves". Pushouts that miss the MRP need date go to the planner.
- Missing: no explicit duplicate-chase suppression, no PO-version check, no 855 vs 997 distinction, no read-back verification.
- Statistics on the page (OneDigital) are about company-wide adoption, not PO follow-up.

### A7 DocWizz - EDI 855 explained (educational blog)
- The best educational competitor on the 855. It covers the BAK header (BAK02 type, BAK03 PO number), PO1 baseline lines, ACK line status, BAK02 codes (AC, AD, AK, RD, RJ) and ACK01 codes (IA, IB, IC, ID, IP, IQ, IR, IS, DR). It notes that code support depends on the X12 version and the partner's implementation guide.
- 855 vs 997: **[verbatim]** "does not tell the buyer whether the supplier can fulfill the purchase order".
- Proposed vs approved: **[verbatim]** "should not automatically be treated as an approved change".
- Covers 860/865 and non-EDI formats (PDF, scans, spreadsheets, email).
- Worked example with four products (A accepted, B reduced 60 to 45, C backordered, D rejected). **Do not copy.**
- Missing: no ERP update procedure, no version control of revised acks, no tolerance design, no missing-ack follow-up, no planning sync.

### B1 Microsoft Learn - D365 Approve and confirm purchase orders (ERP doc)
- Approval statuses: Draft, In review, Rejected, Approved, Confirmed, Finalized. **[verbatim]** "A PO can't be confirmed until it has been approved."
- Vendor collaboration: the PO sits *In external review*. A vendor confirmation can auto-confirm the PO through the "Confirm accepted purchase orders from vendor collaboration" batch job. If the vendor rejects, the PO stays *In external review*, and the rejection arrives with a reason and suggested changes.
- Confirming creates a journal holding **[verbatim]** "an exact copy of what was confirmed". Later re-confirmations create more journals, so the history of confirmed versions is kept. This is a primary-source anchor for version control.
- Changes after approval go through "Request change" and back to Draft, with reapproval rules configurable.
- A useful source for: confirmed status must follow approval, and confirmation journals act as version history.

### B2 Workday - Purchase Order Acknowledgments (ERP doc)
- POA line statuses: Accepted, Accepted with Changes, Rejected, Unacknowledged, Full or Partial Quantity Backordered.
- Header status is derived from the lines: Accepted (all lines accepted), Acknowledged (at least one line responded), Rejected, Unacknowledged. The header becomes **Invalid** once a change order for the PO is approved. Primary-source evidence that an ack goes stale against a newer PO version.
- The EDI 855 inbound integration fills line status from ACK01 and the expected ship date from ACK05.
- There is an option to "Disable Multiple Purchase Order Acknowledgements", which implies multiple acks per PO are possible by default.
- No tolerance settings are on this page.

### B3 Oracle JD Edwards - Inbound PO Acknowledgments (855/ORDRSP) (ERP doc)
- R47021 changes PO status according to processing options and generates a discrepancy report listing orders where the ack **[verbatim]** "does not match the original order".
- **[verbatim]** "does not change or update any other purchase order fields". Primary-source evidence that a discrepancy is reported, not auto-applied.

### B4 Oracle Fusion - Accept a Purchase Order (cXML ConfirmationRequest) (ERP doc)
- Header confirmation type must be in the orderAccept list. Lines must be in lineAccept or lineReject. Rejected lines carry a RejectionReason. Lines are identified by line and schedule (shipment) number.
- Partial acceptance (some lines accepted, others rejected) is supported.
- Without the "Allow Delivery on Purchase Orders that are Pending Supplier Acknowledgment" feature, all PO lines must be included.
- This page covers confirmation without changes only. The "with changes" page failed to load (F1).

### B5 SAP - Procurement Using Vendor Confirmations (4.6C help, old)
- Confirmations make MRP rely on vendor dates and quantities rather than PO dates. Confirmation categories are MRP-relevant or GR-relevant. You can **[verbatim, summarised context]** monitor confirmations and send expediting messages for overdue order acknowledgments.
- Only order acknowledgments and shipping notifications can be received automatically via EDI.
- Old release. Cite carefully, or confirm the concept on a current S/4HANA page.

### B6 Parseur - PO acknowledgment automation (vendor, IDP)
- The best vendor coverage of field-level extraction. Header fields: PO number, supplier name, supplier confirmation number, confirmation date. Line fields: line number, supplier part number, ordered and confirmed quantity, unit price, confirmed ship date, expected delivery date, backorder quantity and date, substitution notes, line status.
- Matching: by PO number, then by line number, with supplier part numbers mapped through an ERP cross-reference.
- Documents missing a PO number are flagged, not exported. Price changes, cancellations and undated backorders can be routed to a buyer before the ERP changes.
- Honest limit: it processes only replies that arrive. Silent suppliers are chased from the ERP, for example with a NetSuite saved search.
- The partial-shipment example (100 confirmed, 60 now, 40 backordered) and the line **[verbatim]** "Shipping 60 units now and 40 later does not mean the supplier cut the order to 60." **Do not copy.**
- Its benchmarks cover invoices and bills of lading, not confirmations.

### B7 Spendflo - AI purchase order acknowledgment agent (vendor)
- Section header "Silence is read as yes" **[verbatim]**.
- Its decision table covers match, date differs, price differs, no reply, rejection, wrong order referenced. The buyer decides in every case.
- Edge cases: silent acceptance, partial acknowledgment, new terms added (routed to legal).
- Acknowledgment rate formula. **[verbatim]** "Set your own baseline first." No statistics.
- No ERP update or integration is described. No 855 handling.

### B8 Racklify - Handling unconfirmed purchase orders (retail encyclopedia)
- SLA timers by class (24h critical, 3 business days standard, 5 days low priority, all given as examples). Three-tier escalation (buyer → procurement manager → director or finance). A 72-hour critical-PO playbook. Metrics: confirmation rate, time-to-confirm, impact incidents.
- Advises blocking allocation and promotion planning against unconfirmed POs.
- Retail framing. Its structure and timeframes are **not to be copied**.

### B9 TrueCommerce help - 997 vs 855
- The 997 is an "electronic receipt" that can acknowledge any transaction. The 855 is **[verbatim]** "only used to acknowledge the Purchase Order" and requires accepting or rejecting each item. Options vary by partner.

### B10 SPS Commerce - How POAs can transform your supply chain (2021)
- Lists five POA functions. Its example is a retailer ordering 5,000 units against 2,500 available. Notifications fire when a POA arrives or fails to arrive.
- Old (2021) and EDI-only. Its one quantified claim is vague ("multi-million-dollar impact").

---

## 4. Statistics competitors cite (ALL UNVERIFIED - do not reuse)

| Claim | Source page | Origin stated | Status |
|---|---|---|---|
| "90% faster document processing" / 90% time savings | Doxis A1, A2 | SEW-Eurodrive, Forrester TEI study (commissioned) | Unverified. Vendor-commissioned. Do not reuse. |
| 336% ROI | Doxis A1, A2 | Same Forrester TEI | Unverified. Do not reuse. |
| Payback "<6 months" | Doxis A1, A2 | Same | Unverified. Do not reuse. |
| "Over 70% of all our customers use Doxis and SAP." | Doxis A2 | Vendor | Unverified. Do not reuse. |
| Invoices tied to POs "typically processed within 12 hours" | NextProcess A5 | Vendor | Unverified, and about invoices. Do not reuse. |
| 6,000 employees onboarded, 80%+ adoption in six months, 84% | Cassidy A6 | OneDigital case study | Unverified, and not about PO acks. Do not reuse. |
| 200 of 200 fields extracted; 47 container numbers and 105 cargo lines; 100M+ documents; 99.9%+ uptime | Parseur B6 | Vendor benchmark (invoices and bills of lading) | Unverified, and not about confirmations. Do not reuse. |
| "Total Home Distributors cut order entry from 10 minutes to 2" | DocWizz A7 (promo) | Vendor customer story | Unverified. Do not reuse. |
| 855 commonly required "within 24–48 hours" | DocWizz A7, also an SPS/vendor guide in the EDI 855 SERP | Trading-partner practice, explicitly "no universal deadline" | Unverified as a norm. Say only that turnaround is set by each trading partner agreement. |
| SLA examples 24h / 3 business days / 5 days; 0–24, 24–48, 48–72 h playbook | Racklify B8 | Illustrative examples | Not data. Do not reuse. |
| "multi-million-dollar impact" | SPS B10 | Vendor | Vague and unverified. Do not reuse. |
| PO acknowledgement non-compliance is "one of the most common reasons" for chargebacks | SPS (search snippet only, page not read) | Vendor, and supplier-side | Not read in full. Unverified. Do not reuse. |

Cleo (A4), Spendflo (B7), Racklify (B8, beyond its examples), DocWizz (A7, article body) and Microsoft (A3) cite no statistics.

---

## 5. Questions people ask (US autocomplete, 2026-12-23)

No People Also Ask box was available to the search tool. All suggestions below come from Google autocomplete with `gl=us&hl=en`.

Definitional:
- what is a purchase order acknowledgement
- purchase order acknowledgement meaning / po acknowledgement meaning
- what is a purchase order confirmation
- what is an order acknowledgement
- supplier confirmation meaning / po confirmation meaning

Comparisons (strong signals for an H2 or the FAQ):
- order acknowledgement vs purchase order / order confirmation vs purchase order / difference between order confirmation and purchase order
- order acknowledgement vs order confirmation
- order acknowledgement vs invoice
- edi 855 vs 856, edi 855 and 997, edi 855 vs 850, edi 855 vs 865, edi 855 vs 860, edi 870 vs 855

EDI technical:
- edi 855 ack codes / po acknowledgement edi code
- edi 855 definition / document / specification / sample file
- edi 855 in sap / purchase order acknowledgement edi

ERP-specific (US searchers on SAP, D365 or Oracle):
- po acknowledgement in sap, po confirmation in sap, purchase order confirmation table in sap, po confirmation control key table in sap
- purchase order confirmation d365, purchase order confirmation batch job d365
- purchase order acknowledgement oracle fusion, supplier acknowledgement in oracle fusion, pending supplier acknowledgement in oracle fusion

Template or email intent (low fit, mostly suppliers writing replies):
- purchase order acknowledgement email / email reply sample / template / letter / form
- purchase order confirmation letter to supplier, supplier confirmation letter

Other:
- supplier confirmation number, supplier confirmation portal, supplier confirmation api
- "unconfirmed purchase order", "po acknowledgement automation" and "how to follow up with supplier on purchase order" returned **no suggestions**, which points to low query volume. "order confirmation automation" returned only itself plus generic variants.

Questions to answer in the article (derived from the above):
1. What is a purchase order acknowledgement, and is it the same as an order confirmation?
2. What is the difference between an EDI 997 and an EDI 855?
3. How do the 855, 860 and 865 relate when a supplier proposes changes?
4. What do 855 line codes (for example accepted, accepted with changes, rejected, backordered) mean for the buyer's next step?
5. Does a supplier acknowledgement change the PO automatically? It should not, unless the change is approved.
6. How do you track POs that have no acknowledgement?
7. How is this handled in SAP, D365 and Oracle at concept level only, with no configuration tutorial?

---

## 6. Content gaps (operational controls missing from competitor content)

1. **855 vs 997 as an automation rule, not a definition.** Competitors define the difference (Cleo, DocWizz, TrueCommerce). None then says the workflow must never set a PO to "confirmed" on a 997/999 or on a portal "viewed" event, and must wait for a business acknowledgement.
2. **Proposed change vs approved PO amendment.** DocWizz states the principle. Cassidy enforces buyer approval. No one sets out the full chain: supplier proposes, buyer decides, PO change order or revision is issued and approved under the existing PO change policy, and only then is the confirmed status set.
3. **Latest-PO-version check before comparing.** Microsoft retrieves "the purchase order of record". Workday marks a POA "Invalid" after a change order. No competitor explains how to detect an ack that answers a superseded PO revision, or what to do with it.
4. **Version control of revised or superseding acknowledgements.** No competitor covers a supplier sending a second or third ack. Which one wins, how to link them to the PO revision, and how to keep the history are all unaddressed. D365 journals are the only primary hint.
5. **Idempotency and duplicate acks.** Only Microsoft mentions skipping duplicates by PO number plus ack ID. No one covers a single confirmation arriving twice by different channels, for example an email PDF plus a portal entry.
6. **Tolerance design by field and by commodity.** Microsoft and Cassidy mention "tolerances". No one says which fields should have zero tolerance (item, UOM, ship-to, Incoterms and payment terms) and which may carry bounded tolerance (date windows, price rounding). No one separates tolerance from approval authority.
7. **UOM and pack-size normalization.** Microsoft extracts UOM. No one explains that "10 boxes" vs "120 EA" must be converted before comparison, or that a mismatched conversion is an exception and not a match.
8. **Ship date vs delivery date vs dock date.** Cassidy hints at it and Parseur uses an instruction for it. No one sets out a rule for mapping supplier dates onto the buyer's date field (D365 renamed "confirmed delivery date" to "confirmed receipt date", per a search snippet; check this before citing).
9. **Header-only acks ("PO received, will ship as ordered").** No one covers acks that contain no line detail (BAK02 AK-type, or a one-line email). The control question is whether a header-only ack counts as confirmation of every line.
10. **Partial, split and backordered lines.** Parseur and DocWizz show examples. No one defines how a split confirmation (two dates for one line) is recorded as schedule lines rather than overwriting the original line.
11. **Low-confidence extraction handling.** DocWizz mentions flagging it, and Parseur flags a missing PO number. No one gives a rule: a field below threshold must never auto-match and is shown to a human with the source snippet.
12. **Approval gate before ERP write, with authority limits.** No one maps who may approve what: buyer for dates within the need date, category manager for price, and planner input for dates past the need date.
13. **Read-back verification after the ERP update.** No competitor verifies that the ERP actually holds the approved values after the write, for example by re-reading the PO line, comparing it, and logging the result.
14. **Missing-ack follow-up without duplicate messages.** Cassidy bundles chases per supplier, and Spendflo drafts reminders. No one covers suppressing a reminder when an ack is already in the queue, in extraction, or under review, or stopping chases after a reply arrives through a different channel.
15. **Acknowledgement-due date per PO and aging.** Racklify gives retail SLAs, and PeopleSoft has alert rules (snippet). No vendor-neutral guidance exists on deriving the due date from supplier, category and criticality, or on keeping it as a field on the PO.
16. **Planning sync.** SAP (old docs) and Cassidy touch on it, and an Odoo forum thread shows the pain. No one explains that a confirmed date should feed MRP and expected receipts only after approval, or that a pushout past the need date triggers a planner task.
17. **Terms and conditions changes buried in the ack.** Spendflo mentions "new terms added" going to legal. No one covers Incoterms, freight, payment terms or supplier boilerplate that conflicts with the PO terms, or says these need contract or legal review rather than tolerance logic. Keep this informational, not legal advice.
18. **Ack linked to the wrong PO, or carrying a supplier sales-order number only.** Spendflo flags a wrong order. No one covers resolving by the supplier's own SO number or cross-reference when the PO number is missing.
19. **Audit trail fields.** Microsoft logs outcomes. No one lists what to keep: source document, channel, received timestamp, PO revision compared, field-level diff, decision, approver, ERP write result and read-back result.
20. **Measurement without invented benchmarks.** Spendflo's "set your own baseline" is the only honest approach. We can propose metrics (ack rate within due window, time to confirm, share of acks with changes, exceptions by reason, chases per PO) with no target numbers.

---

## 7. Do not copy

Headings and structures to avoid:
- Doxis: "Step 1: Capture and extract / Step 2: Match and flag discrepancies / Step 3: Post and archive", "Why manual order confirmation processing holds procurement back", "Keep production running smoothly with an efficient procurement workflow", "Order confirmation is one part of the full P2P process".
- Microsoft A3: the nine-step numbered workflow (intake → storage → trigger → extraction → retrieval → matching → automatic confirmation → escalation → logging) and the Well-Architected pillar structure (Reliability / Security / Operational Excellence / Performance Efficiency / Experience Optimization). Use the concepts, but write our own sequence and headings.
- Cleo: "Complete automation depends on the spaces between systems", "Automation succeeds when exceptions are designed into the process", "Do you need a P2P suite, an EDI platform, or both?", the checklist and rollout sequence format.
- Cassidy: "Updates, views, review, output", "Sample open-PO desk", "A different model for each step".
- Spendflo: "Silence is read as yes", "Where it breaks", "The path", "Under the hood", "What stays with people, and mistakes to avoid", and its six-row condition / agent action / decider table.
- DocWizz: "EDI 855 Explained: What a Purchase Order Acknowledgment Actually Tells You". Do not reproduce its full BAK02/ACK01 code tables in the same order with the same descriptions. If codes are mentioned, cite the X12 standard or a trading-partner guide and keep it brief.
- Parseur: "Backorders Out of the Inbox", "Why Supplier Confirmations Still Get Retyped", "Can You Trust Extracted Confirmation Data?", its header (4) and line (10) field lists in the same form.
- Racklify: the three-tier escalation ladder and the 0–24 / 24–48 / 48–72 hour playbook, and the SLA examples 24h / 3 days / 5 days.
- NextProcess: the framing "invert the invoice process".

Examples to avoid:
- DocWizz's four-product example (A 100/100, B 60→45, C backordered, D rejected).
- Parseur's 100-unit partial shipment (60 on Oct 30, 40 on Nov 18) and its sample email "Confirming PO 45001234, item ABC-100...".
- SPS's 5,000 ordered vs 2,500 available retailer example.
- Cassidy's ship-date vs dock-date question as worded. We can cover date-type ambiguity in our own example.
- The SEW-Eurodrive case.

Claims to avoid:
- Any percentage, ROI, payback or time-saved figure from section 4.
- "Without anyone touching a document manually", "no manual rekeying" or similar zero-touch promises. Our position is that exceptions and commercial changes stay with people.
- "Approve confirmations automatically when no exceptions exist" phrased as a recommendation. If we discuss auto-confirmation, limit it to exact or within-tolerance matches against the current PO revision, with logging and read-back.
- Any claim that an 855 is universally required, or required within a fixed time.
- Any claim that an acknowledgement is legally binding (a search snippet from cleartax.in, India-focused). Contract effect depends on terms and jurisdiction. Leave it out, or state only that it is a legal question.
- SAP confirmation control key, confirmation category or tolerance specifics, unless they are re-verified on a current primary SAP page (not verified in this pass).
- Oracle Fusion "acknowledge with changes" or supplier-initiated change-order mechanics (page F1 failed to load; not verified).

---

## 8. Primary-source facts usable in the article (verified in this pass, cite the page)

- D365: a PO can't be confirmed until approved. Confirmation creates a journal holding an exact copy of what was confirmed, and later confirmations add journals that keep version history. A vendor rejection leaves the PO *In external review*. Auto-confirmation from vendor collaboration needs the batch job. (B1)
- Workday: line statuses Accepted, Accepted with Changes, Rejected, Unacknowledged and Backordered (full or partial). The POA header becomes Invalid when a change order is approved. The EDI 855 inbound integration maps ACK01 to line status and ACK05 to the expected ship date. (B2)
- JD Edwards: inbound 855 processing reports discrepancies and "does not change or update any other purchase order fields". (B3)
- Oracle Fusion: header and line confirmation types. Partial acceptance (accept some lines, reject others) with a rejection reason. All lines are required unless a specific feature is enabled. (B4)
- SAP (4.6C): confirmations can be MRP-relevant and feed planning. Overdue order acknowledgments can be expedited. Only order acks and shipping notifications are received automatically via EDI. (B5, old, so restate carefully or find a current equivalent.)
- Microsoft Power Platform reference architecture: normalize to one schema, retrieve the PO by number, line-level match with exact or tolerance rules, escalate with the ack, the PO and the differences, idempotency by PO plus ack ID, and human in the loop before exceptions affect the ERP. (A3)
- 997 is a functional or technical acknowledgment, and the 855 is the business response, sent in addition to the 997. (B9, A4, A7)
