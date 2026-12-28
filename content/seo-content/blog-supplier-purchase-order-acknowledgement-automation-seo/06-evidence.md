# 06 Evidence: Supplier Purchase Order Acknowledgement Automation

Article: "Supplier Purchase Order Acknowledgement Automation: How to Validate Confirmations Before They Disrupt Procurement"
Date checked for every source: 2026-12-23
Fetch method: curl over IPv4 with a browser user agent (sec.gov used the declared agent "SourceCheck research@example.com"). The GAO pages returned 403 to curl, so the GAO summary page and PDF were read through WebFetch and the PDF text was extracted locally with pdftotext. No personal information was sent.
Quote rule: every quote below is verbatim text from the fetched page. Line breaks and inline link markup in the source HTML were collapsed to single spaces. Nothing was paraphrased inside quotation marks. Text outside quotation marks is our own note.

---

## A. X12 / EDI transaction sets and acknowledgment codes

### A1. X12: X12 Transaction Sets (official)

- Publisher: X12 Incorporated (the ANSI-accredited standards body that owns the X12 standard)
- URL: https://x12.org/products/transaction-sets
- HTTP status: 200
- What it supports: official one-paragraph purpose statements for 850, 855, 856, 860, 865, 997 and 999. Key point: 997 and 999 report syntactical (and for 999, relational) analysis only and do not cover the semantic (business) meaning of the document. 855 is the seller's business acknowledgment of the buyer's PO. 865 is how the seller accepts, rejects or modifies a PO or initiates a change. 860 is buyer-initiated and is also how a buyer confirms acceptance of a seller-initiated change.

Quotes:

1. 850 Purchase Order: "The transaction set can be used to provide for customary and established business and industry practice relative to the placement of purchase orders for goods and services. This transaction set should not be used to convey purchase order changes or purchase order acknowledgment information."
2. 855 Purchase Order Acknowledgment: "The transaction set can be used to provide for customary and established business and industry practice relative to a seller's acknowledgment of a buyer's purchase order. This transaction set can also be used as notification of a vendor generated order. This usage advises a buyer that a vendor has or will ship merchandise as prearranged in their partnership."
3. 856 Ship Notice/Manifest: "The transaction set can be used to list the contents of a shipment of goods as well as additional information relating to the shipment, such as order information, product description, physical characteristics, type of packaging, marking, carrier information, and configuration of goods within the transportation equipment."
4. 860 Purchase Order Change Request - Buyer Initiated: "This transaction can be used: (1) by a buyer to request a change to a previously submitted purchase order or (2) by a buyer to confirm acceptance of a purchase order change initiated by the seller or by mutual agreement of the two parties."
5. 865 Purchase Order Change Acknowledgment/Request - Seller Initiated: "The transaction set can be used by the seller to convey acceptance or rejection of changes to a previously submitted purchase order from the buyer. The transaction set is used by the seller to accept, reject, or modify a purchase order. Also, the transaction set can be seller-initiated to change a purchase order."
6. 997 Functional Acknowledgment: "The transaction set can be used to define the control structures for a set of acknowledgments to indicate the results of the syntactical analysis of the electronically encoded documents." ... "This standard does not cover the semantic meaning of the information encoded in the transaction sets."
7. 999 Implementation Acknowledgment: "The transaction set can be used to define the control structures for a set of acknowledgments to indicate the results of the syntactical and relational analysis of the electronically encoded documents, based upon a full or implemented subset of X12 transaction sets." ... "This standard does not cover the semantic meaning of the information encoded in the transaction sets."

Caveats: X12 holds copyright on the standard ("All X12 work products are copyrighted."). Quote short purpose statements only; do not reproduce segment tables. The page lists transaction sets only; TA1 is not a transaction set and is not on this page (see A4). The page has no visible revision date.

### A2. Stedi EDI Reference: X12 004010 element 668 (Line Item Status Code, used in ACK01) and element 587 (Acknowledgment Type, used in BAK02)

- Publisher: Stedi, Inc. (EDI platform vendor; free X12 reference)
- URLs:
  - https://www.stedi.com/edi/x12-004010/element/668 (HTTP 200)
  - https://www.stedi.com/edi/x12-004010/element/587 (HTTP 200)
  - Context page read: https://www.stedi.com/edi/x12-004010/segment/ACK (HTTP 200); https://www.stedi.com/edi/x12-004010/855 (HTTP 200)
- What it supports: the exact X12 004010 code values a supplier can send at line level (ACK01) and header level (BAK02) in an 855. Shows that an 855 can carry "accepted" lines that nonetheless change price, quantity or date, and header types that are acceptances "With Detail and Change" or rejections "With Counter Offer". This is the core reason an automated 855 cannot be treated as plain acceptance.

Quotes (element 668 definition): "Code specifying the action taken by the seller on a line item requested by the buyer"

Selected element 668 codes, verbatim (code then description):
- "IA" "Item Accepted"
- "IC" "Item Accepted - Changes Made"
- "IP" "Item Accepted - Price Changed"
- "IQ" "Item Accepted - Quantity Changed"
- "DR" "Item Accepted - Date Rescheduled"
- "IS" "Item Accepted - Substitution Made"
- "IE" "Item Accepted, Price Pending"
- "SP" "Item Accepted - Schedule Date Pending"
- "BP" "Item Accepted - Partial Shipment, Balance Backordered"
- "IB" "Item Backordered"
- "IR" "Item Rejected"
- "R1" "Item Rejected, Not a Contract Item"
- "R2" "Item Rejected, Invalid Item Product Number"
- "R3" "Item Rejected, Invalid Unit of Issue"
- "R4" "Item Rejected, Contract Item not Available"
- "ID" "Item Deleted"
- "IH" "Item on Hold"
- "AR" "Item Accepted and Released for Shipment"

Element 587 definition: "Code specifying the type of acknowledgment"

Selected element 587 codes, verbatim:
- "AC" "Acknowledge - With Detail and Change"
- "AD" "Acknowledge - With Detail, No Change"
- "AE" "Acknowledge - With Exception Detail Only"
- "AK" "Acknowledge - No Detail or Change"
- "RD" "Reject with Detail"
- "RJ" "Rejected - No Detail"
- "RO" "Rejected With Counter Offer"

Caveats: Stedi is a secondary reproduction of X12 code lists, not X12 itself; X12's own code lists are licensed products. Stedi's footer says: "Stedi, Inc. and its products and services are not endorsed by, sponsored by, or affiliated with these third parties." Codes are for version 004010; other versions may differ. Trading partners use subsets (see A3). Attribute in the article as "X12 004010 code list, as published in Stedi's EDI reference".

### A3. Walmart Developer Portal: 855 Purchase Order Acknowledgement (supplier/DSV guide)

- Publisher: Walmart Inc. (developer.walmart.com, supplier docs)
- URL: https://developer.walmart.com/suppliers/docs/855-purchase-order-acknowledgement
- HTTP status: 200
- What it supports: a real large-retailer implementation using a subset of ACK01 codes at line level, tied to the original 850 line number and quantity. Shows trading-partner-specific rules sit on top of the X12 standard.

Quotes:

1. "ACK: Line item acknowledgement" / "Acknowledges the ordered quantities and specify the ready date for a specific line item."
2. "P107: Original Purchase Order Line Number – PO101 from the 850 PO."
3. "ACK01: can accept a number of codes for various value names:" followed by "IA: Item Accepted (Acknowledged)", "ID: Item Deleted (Canceled)", "R1: Item Rejected, Not a Contract Item (Discontinued)", "R2: Item Rejected, Invalid Item Product Number (UnRecognized)", "R4: Item Rejected, Contract Item Not Available (Backordered)", "AR: Item Accepted and Released for Shipment (Waved)"
4. "EDI 855 Release for shipment status (AR) is a second status after the initial mandatory line acceptance IA status. Both statuses IA and AR can be sent in the same file, however IA status must precede the AR."

Caveats: this guide sits in Walmart's drop ship vendor (DSV) / supplier API documentation, so Walmart is the buyer and the rules are Walmart-specific. It does not use IC, IP, IQ or DR. Use only as an example that each buyer defines its own 855 subset; do not present it as a general standard.

### A4. Microsoft Learn (BizTalk Server): X12 TA1 Acknowledgment

- Publisher: Microsoft
- URL: https://learn.microsoft.com/en-us/biztalk/core/x12-ta1-acknowledgment
- HTTP status: 200
- Page metadata: ms.date 2017-06-08
- What it supports: TA1 is an envelope-level technical acknowledgment, positive regardless of the business content.

Quote: "The X12 TA1 technical acknowledgment reports the status of the processing of an interchange header and trailer by the address receiver. When the ISA and IEA of the X12-encoded message are valid, a positive TA1 ACK is sent, whatever the status of the other content is. If not, TA1 ACK with an error code is sent."

Caveats: product documentation for BizTalk Server (older page), not X12 itself. The TA1 is defined in X12's licensed interchange control standard, which was not read. No x12.org page describing TA1 was found.

---

## B. ERP and procurement platform documentation

### B1. SAP Learning: Purchasing in SAP S/4HANA, lesson "Monitoring Purchase Orders"

- Publisher: SAP SE (learning.sap.com, official SAP training)
- URL: https://learning.sap.com/courses/purchasing-in-sap-s-4hana/monitoring-purchase-orders
- HTTP status: 200
- What it supports: order acknowledgment required indicator; confirmation control key determining expected confirmations and their MRP / GR relevance; confirmed dates and quantities visible in MRP only when recorded as confirmation types; monitoring period and reminders; electronic rejection sets indicators on the PO item.

Quotes:

1. "You work only with order confirmations." / "In this case, the confirmation has only general character. You cannot separately record the confirmed dates and quantities. In MRP, it is not obvious in the Stock/Requirements List, whether or not the vendor has confirmed the purchase order."
2. "You work with several confirmation types, such as order confirmation, loading confirmation, or shipping notification." / "In this case, you can record the confirmed dates and quantities in the system. In MRP, you can see in the Stock/Requirements List which quantities were confirmed for which dates."
3. "When you are creating the purchasing document, select the Acknowl.Reqd (Order Acknowledgment Required) checkbox if you are working only with an order confirmation. This enables order confirmation monitoring and allows reminders to be sent."
4. "When creating the purchasing document, you have to enter a confirmation control key in the item detail. The key determines the confirmations that you expect from suppliers and the sequence. The key also controls, which confirmation types are relevant for MRP and goods receipt."
5. "You have the confirmation transmitted electronically by the supplier. If the supplier rejects the purchase order, the rejection indicator and the deletion indicator are set in the purchase order item."
6. "As part of monitoring, the system checks whether you have confirmed the entire ordered quantity. If you have not yet confirmed or only partially confirmed the quantity, you can generate an order acknowledgment reminder."
7. MRP-Relevant indicator: "After you enter the appropriate confirmation, the purchase order is displayed in the stock/requirements list with a different MRP element (ShpgNt) to the unconfirmed purchase order (POitem). Alternative confirmations are considered by the planning run."
8. GR Assignment indicator: "The system suggests only the confirmed quantity when you post a goods receipt. You cannot post a goods receipt without a prior confirmation."
9. Monitoring period: "This controls up to what point you expect a confirmation. You can define this period with reference to the order date or the delivery date. If you do not record any confirmation within this period, an expediter can be issued automatically provided the Sbj. to Rem. indicator has been set."
10. "On the SAP Fiori launchpad, you can find the according app Monitor Supplier Confirmations in the Purchase Order Processing tile group."

Caveats: training content, not configuration reference; behavior depends on release and Customizing. The lesson does not say SAP requires buyer approval of supplier changes, so the article must not claim that for SAP. help.sap.com pages were not retrieved (not surfaced by search; JS-rendered). SAP KBA 2868471 (https://userapps.support.sap.com/sap/support/knowledge/en/2868471, HTTP 200) was read but is a login-gated preview about scheduling agreements and is not cited.

### B2. Oracle Fusion Cloud Procurement: Supplier Acknowledgment of Purchasing Documents (Using Procurement, 25C)

- Publisher: Oracle
- URL: https://docs.oracle.com/en/cloud/saas/procurement/25c/oaprc/supplier-acknowledgment-of-purchasing-documents.html
- HTTP status: 200
- What it supports: supplier accept / partial accept / reject; proposed changes (price, quantity, dates, splits) are submitted as a change order that the buying organization must approve before they merge into the PO; rejected changes return the PO to pending acknowledgment.

Quotes:

1. "As a supplier user, you can acknowledge and respond to purchasing documents using the Supplier Portal work area. This includes purchase agreements and purchase orders, and their change orders."
2. "You can use the Manage Agreements or Manage Orders tasks to search for purchasing documents having the status Pending Supplier Acknowledgment."
3. "Accept the order. The application moves the order to Open status, ready for implementation."
4. "Partially accept an order requiring acknowledgment at the document and schedule level. You can accept some schedules, reject the remaining schedules, and accept the document at the header level. The application puts the document in Open status, ready for implementation with the accepted schedules. Rejected schedules are canceled."
5. "Reject the order. The application moves the order to Rejected status."
6. "During acknowledgment you can also propose changes to the order. You can do this only for orders and their change orders pending acknowledgment at the document and schedule level. To do this, use the Edit button to submit a change order. The types of changes you can propose are the same as for any change order. For example, you can propose changes to the price, quantity, delivery dates, and to split schedules."
7. "Once you submit a change order, the status of the base document changes to Pending Change Approval. The change order is subject to the review and approval of the buying organization. The buyer can either:" / "Approve the changes. This merges the change order into the base document and opens the base document for implementation." / "Reject the changes. This sets the status of the base document to Pending Supplier Acknowledgment."
8. "You can repeat the process until the document is accepted and approved by both parties."

Caveats: 25C edition (the 25A, 25B and 24D editions found by search now redirect to the 26D index, see failures). Written from the supplier's point of view.

### B3. Oracle Fusion Cloud Procurement REST API: Record acknowledgment for the purchase order (26A)

- Publisher: Oracle
- URL: https://docs.oracle.com/en/cloud/saas/procurement/26a/fapra/op-purchaseorderacknowledgments-poheaderid-patch.html
- HTTP status: 200
- What it supports: acknowledgment due date, acknowledge-within-days window, required acknowledgment level, ACCEPT / REJECT values and a note required on rejection.

Quotes:

1. AcknowledgmentDueDate: "Date on which the application requests the supplier to acknowledge the purchase order."
2. AcknowledgmentWithinDays ("Acknowledge Within Days"): "Number of days the supplier can decide to accept or reject the purchase order."
3. RequiredAcknowledgment: "The application requires an acknowledgment from the supplier. Possible values include Document and Schedule: The supplier must acknowledge both the header and schedule of the purchase order. Document: Supplier must acknowledge the header of the purchase order. None: Purchase order doesn't require acknowledgment."
4. AcknowledgmentResponse: "Acknowledgment response for the purchase order. Values are ACCEPT when the order is accepted or REJECT when the order is rejected."
5. AcknowledgmentNote: "Note with details regarding the acknowledgment, required if the order is being rejected."
6. Schedule level: "Acknowledgment response for the schedule. Values include ACCEPT when the schedule is accepted or REJECT when the schedule is rejected."

Caveats: API reference; field descriptions only. It does not say what happens when the window lapses (that is in a login-gated My Oracle Support note, not read).

### B4. Oracle Fusion Cloud Procurement What's New 25C: Redwood: Acknowledge Purchase Orders and Change Orders

- Publisher: Oracle
- URL: https://docs.oracle.com/en/cloud/saas/readiness/scm/25c/proc25c/25C-procurement-wn-f38250.htm
- HTTP status: 200
- What it supports: buyers can record acknowledgment on the supplier's behalf; acknowledgment is a privilege; a pending supplier change order blocks acknowledgment.

Quotes:

1. "Acknowledge purchase orders and purchase order change orders using a Redwood page as a supplier or buyer."
2. "If your purchase order requires document and schedule acknowledgment and you reject all the schedules, the application will record a rejection acknowledgment response for the document."
3. "If the supplier creates a supplier change order on a purchase order or change order that is pending acknowledgment, you won't be able to acknowledge the document. You can delete the supplier change order to record an acknowledgment."
4. "Users who are assigned a configured job role that contains this existing privilege can acknowledge a purchase order:" / "Acknowledge Purchase Order (PO_ACKNOWLEDGE_PURCHASE_ORDER_PRIV)"

Caveats: release-readiness note for update 25C.

### B5. Microsoft Dynamics 365 Supply Chain Management: Vendor collaboration with external vendors (buyer side)

- Publisher: Microsoft (Microsoft Learn)
- URL: https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/vendor-collaboration-work-external-vendors
- HTTP status: 200
- Page metadata: ms.date 2025-07-21
- What it supports: vendor accept / reject / accept with changes; auto-confirm only applies to acceptance without changes; accepted-with-changes stays In external review until the buyer processes it; vendor cannot change price; Process PO update only auto-applies header, date and quantity changes; confirmed receipt date per accepted line.

Quotes:

1. "The Vendor collaboration module is targeted at vendors who don't have electronic data interchange (EDI) integration with Microsoft Dynamics 365 Supply Chain Management."
2. "When a PO has a status of Approved, you send it to the vendor by selecting Send for confirmation on the Purchase order page. The PO status is then changed to In external review." ... "The vendor can then accept the PO, reject it, or suggest changes to it."
3. "Active (PO is auto-confirmed) – POs are automatically confirmed if the vendor accepts them without changes."
4. "Active (PO is not auto-confirmed) – Your organization must manually confirm POs after the vendor has accepted them."
5. "The vendor response is recorded as Rejected, and the status of the PO remains In external review. The rejection is received together with the vendor's note."
6. "The vendor accepts the order with changes. Changes are suggested at the line level. The vendor can accept or reject individual lines."
7. "The vendor can't change price information and charges. However, the vendor can suggest these changes by using notes."
8. "The vendor response is recorded as Accepted with changes, and the status of the PO remains In external review."
9. "If a vendor has responded to a PO and suggested changes, the next step is to process the response."
10. "On the response, the line statuses tell you the types of changes that the vendor made. Additionally, all fields that were changed appear bold to help you identify the changes."
11. "Not all suggested changes can be updated on a PO. Only updates on the header, and updates of dates and quantities on lines, can be automatically updated on the PO. For other changes, you must manually update the PO."
12. "Every line that has a status of Accepted will have a confirmed receipt date. When you run the Process PO update action, this date is updated on the PO. Notes and attachments aren't automatically transferred to the current PO. Additionally, trade agreements aren't reassessed on the PO lines when you update the current PO via the Process PO update action."
13. "To change a PO that a vendor has already responded to, you must send the vendor a new version of the PO." ... "The previously confirmed version of a PO remains in the list of confirmed POs until the new PO has been confirmed."

Caveats: describes the vendor collaboration portal (non-EDI vendors). Behavior is product-specific.

### B6. Microsoft Dynamics 365 Supply Chain Management: Vendor collaboration with customers (vendor side)

- Publisher: Microsoft (Microsoft Learn)
- URL: https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/vendor-collaboration-work-customers-dynamics-365-operations
- HTTP status: 200
- Page metadata: ms.date 2025-06-17

Quotes:

1. "After you open a PO, you can accept it, reject it, or accept it with changes."
2. "If you reject a PO or accept it with changes, you can monitor it here until the customer sends a new version."
3. "You can't change pricing information or charges, but you can use notes to make suggestions for these changes."

### B7. Microsoft Dynamics 365 Supply Chain Management: Review and accept changes to confirmed purchase orders

- Publisher: Microsoft (Microsoft Learn)
- URL: https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-order-changes-after-confirmation
- HTTP status: 200
- Page metadata: ms.date 2026-06-16
- What it supports: changes to confirmed POs affect downstream production / service / sales demand; changed POs go back to Approved and must be reconfirmed; triage by downstream impact.

Quotes:

1. "During procurement planning, changes to confirmed purchase orders can significantly affect downstream processes such as planned production, service work, or sales orders."
2. "When a purchase order that was previously confirmed is changed, it's moved back to the Approved state."
3. "Low impact changes – This tile highlights changes to purchase orders that have no known impact on downstream demand."
4. "High impact changes – This tile highlights purchase orders that have known downstream impacts on demand."
5. "After the selected purchase orders are reconfirmed, they're moved back to the Confirmed state."

Caveats: the workspace's AI / Copilot features are separately enabled ("its AI-powered and Copilot functionality must be enabled separately"). Do not describe Copilot results.

### B8. Microsoft Dynamics 365 Supply Chain Management: Calculate requested ship dates for purchase orders

- Publisher: Microsoft (Microsoft Learn)
- URL: https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/supplier-requested-confirmed-dates
- HTTP status: 200
- What it supports: confirmed ship and confirmed receipt dates are linked fields.

Quotes:

1. "If the Confirmed ship date value is changed, the Confirmed receipt date value is recalculated."
2. "If the Confirmed receipt date value is changed, the Confirmed ship date value is recalculated."

Caveats: feature requires version 10.0.40 or later and Planning Optimization, per the page.

### B9. SAP Business Network (Ariba) Supplier support: How do I create an order confirmation?

- Publisher: SAP (support.ariba.com)
- URL: https://support.ariba.com/item/view/174466_en
- HTTP status: 200
- What it supports: supplier-side line confirmations with confirm / backorder / reject quantities and rejection reasons; options depend on buyer configuration.

Quotes:

1. "If an order contains line items or services that are temporarily unavailable or no longer offered, you can confirm the parts of the order than you can fulfill, back-order other line items, or reject line items." (sic: "than")
2. "For material items, enter numeric values in one or more of the Confirm, Backorder, and Reject fields"
3. "For rejected quantities, choose a Rejection Reason."
4. "You can confirm partial orders or update advanced pricing details only if your customers have configured their accounts to allow you to confirm orders or update advanced pricing details at the line level."
5. "You can partially or fully reject line items only if your customers allow it."

### B10. Coupa: View and Manage POs in the CSP

- Publisher: Coupa Software
- URL requested: https://compass.coupa.com/en-us/products/product-documentation/supplier-resources/for-suppliers/coupa-supplier-portal/set-up-the-csp/purchase-orders/view-and-manage-pos
- Final URL after redirect: https://docs.coupa.com/en/supplier-documentation/coupa-for-suppliers/the-coupa-supplier-portal-or-csp/features-and-processes-in-the-coupa-supplier-portal/purchase-orders/view-and-manage-pos-in-the-csp
- HTTP status: 200 (after redirect)
- What it supports: in Coupa's supplier portal, "acknowledged" is a receipt flag with a date, not a line-level commercial acceptance. Useful contrast with 855 line codes.

Quotes:

1. "Select the Acknowledged checkmark to let your buyer now you have reviewed the PO." (sic: "now")
2. "You can choose to let your customer know that you received their PO by selecting the Acknowledged At checkbox on the PO. When you select the checkbox, the current date appears in the Acknowledged At column."
3. "This checkbox is a toggle button, so you can also un-acknowledge an invoice by deselecting the checkbox. If you re-acknowledge at a later time, the new date appears." (sic: "invoice" in source)

### B11. Oracle NetSuite: Receiving Documents from Trading Partners (SuiteProcurement)

- Publisher: Oracle NetSuite
- URL: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0930111909.html
- HTTP status: 200
- What it supports (narrow): within the SuiteProcurement SuiteApp, trading partners return PO acknowledgment details.

Quote: "PO Acknowledgment Details - It contains order confirmation details like quantity acknowledged, quantity accepted, item order status, rate, expenses, and others."

Caveats: SuiteProcurement SuiteApp only (curated trading partners). No core NetSuite PO acknowledgment / supplier-change-approval feature was found in official docs. Do not claim NetSuite natively validates supplier acknowledgments.

### Business Central

No current official Business Central page quoting a vendor acknowledgment or "Promised Receipt Date" behavior was confirmed. https://learn.microsoft.com/en-us/dynamics365/business-central/purchasing-date-calculation-for-purchases (HTTP 200) was read; the extracted text did not contain "promised". Not cited.

---

## C. Idempotency and retries

### C1. Amazon Builders' Library: Making retries safe with idempotent APIs (Malcolm Featonby)

- Publisher: Amazon Web Services
- URL: https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/
- HTTP status: 200
- What it supports: why reprocessing the same supplier message (or retrying an ERP update) must not create duplicate effects; unique request identifier; same identifier with different parameters should be rejected.

Quotes:

1. "An idempotent operation is one where a request can be retransmitted or retried with no additional side effects, a property that is very beneficial in distributed systems."
2. "At Amazon, our preferred approach is to incorporate a unique caller-provided client request identifier into our API contract. Requests from the same caller with the same client request identifier can be considered duplicate requests and can be dealt with accordingly."
3. "Take the situation where we receive a unique client request token that we have seen before, but there is a parameter combination that is different from the earlier request. We find that it is safest to assume that the customer intended a different outcome, and that this might not be the same request. In response to this situation, we return a validation error indicating a parameter mismatch between idempotent requests."

Caveats: general distributed-systems guidance, not procurement-specific. Analogy (e.g. a resent 855 with the same control number but different content) is our own and must be framed as such.

### C2. Microsoft Azure Architecture Center: Retry pattern

- Publisher: Microsoft (Microsoft Learn)
- URL: https://learn.microsoft.com/en-us/azure/architecture/patterns/retry
- HTTP status: 200
- Page metadata: ms.date 2024-07-18

Quotes:

1. "Consider whether the operation is idempotent. If so, it's inherently safe to retry. Otherwise, retries could cause the operation to be executed more than once, with unintended side effects."
2. "For example, a service might receive the request, process the request successfully, but fail to send a response. At that point, the retry logic might re-send the request, assuming that the first request wasn't received."
3. "When processing commands that change business data, be aware that retries can result in the action being performed twice, which could be problematic if that action is something like charging a customer's credit card."
4. "Log all connectivity failures that cause a retry so that underlying problems with the application, services, or resources can be identified."

---

## D. Uniform Commercial Code (general background only)

### D1. Cornell LII: UCC § 2-206. Offer and Acceptance in Formation of Contract

- Publisher: Legal Information Institute, Cornell Law School
- URL: https://www.law.cornell.edu/ucc/2/2-206
- HTTP status: 200

Quote: "(b) an order or other offer to buy goods for prompt or current shipment shall be construed as inviting acceptance either by a prompt promise to ship or by the prompt or current shipment of conforming or non-conforming goods, but such a shipment of non-conforming goods does not constitute an acceptance if the seller seasonably notifies the buyer that the shipment is offered only as an accommodation to the buyer."

### D2. Cornell LII: UCC § 2-207. Additional Terms in Acceptance or Confirmation

- Publisher: Legal Information Institute, Cornell Law School
- URL: https://www.law.cornell.edu/ucc/2/2-207
- HTTP status: 200
- What it supports: a written confirmation can operate as acceptance even with different or additional terms; between merchants additional terms can become part of the contract unless objected to within a reasonable time. Supports the practical point that unanswered acknowledgment differences can matter, so they should be reviewed and answered promptly (with counsel defining the policy).

Quotes:

1. "(1) A definite and seasonable expression of acceptance or a written confirmation which is sent within a reasonable time operates as an acceptance even though it states terms additional to or different from those offered or agreed upon, unless acceptance is expressly made conditional on assent to the additional or different terms."
2. "(2) The additional terms are to be construed as proposals for addition to the contract. Between merchants such terms become part of the contract unless: (a) the offer expressly limits acceptance to the terms of the offer; (b) they materially alter it; or (c) notification of objection to them has already been given or is given within a reasonable time after notice of them is received."
3. "(3) Conduct by both parties which recognizes the existence of a contract is sufficient to establish a contract for sale although the writings of the parties do not otherwise establish a contract."

Caveats: LII reproduces the model (uniform) UCC text. Each state enacts its own version (not verified here state by state), and the article must not describe how courts apply 2-207. Contract terms, master agreements and EDI trading partner agreements may govern. The article must say this is general background, not legal advice, and must not state what a given acknowledgment legally means.

---

## E. Internal control: authorization and segregation of duties

### E1. GAO: Standards for Internal Control in the Federal Government (Green Book), GAO-25-107721

- Publisher: U.S. Government Accountability Office
- URLs: https://www.gao.gov/products/gao-25-107721 (curl 403; read via WebFetch); PDF https://www.gao.gov/assets/gao-25-107721.pdf (curl 403; retrieved via WebFetch, text extracted locally)
- Date: May 2025 (product page: published May 15, 2025). The PDF says the 2025 revision "is effective beginning with fiscal year 2026" and supersedes GAO-14-704G.
- What it supports: only authorized people commit resources; approval can be multilevel for higher-risk transactions; authorization, processing/recording and review should be separated; documentation should be available for examination. Supports "the person or bot that parses the acknowledgment should not also approve the commercial change" and "keep an audit trail".

Quotes (Principle 10, list of common control activity categories following para. 10.04, PDF pages 64-66):

1. "Authorization of transactions - Transactions are authorized and executed only by persons acting within the scope of their authority. This is the principal means of assuring that only valid transactions to exchange, transfer, use, or commit resources are initiated or entered into."
2. "Management may require approval from multiple levels or units (multilevel authorization) to authorize unique or recurring transactions that present a greater risk to the entity."
3. "Appropriate documentation of transactions and control activities - Management clearly documents the performance of control activities and all transactions and other significant events that occur in a manner that allows the documentation to be readily available for examination."
4. "Segregation of duties - Management divides or segregates key duties and responsibilities among different people to reduce the risk of error, misuse, or fraud. This includes separating the responsibilities for authorizing transactions, processing and recording them, reviewing the transactions, and handling any related assets so that no one individual controls all key aspects of a transaction or event."
5. Para. 10.23: "If segregation of duties is not practical within a business process because of limited personnel or other factors, management designs alternative control activities to mitigate the risk of fraud, waste, or abuse in the business process."

Caveats: written for U.S. federal entities; private companies may use it as a reference framework only. Do not say it is required for private businesses.

---

## F. SEC filing (optional, weak relevance)

### F1. Innovative Solutions & Support, Inc. Form 10-K for fiscal year ended September 30, 2025 (filed 2025-12-23)

- Publisher: U.S. SEC EDGAR (filer: Innovative Solutions & Support, Inc., CIK 0000836690)
- URL: https://www.sec.gov/Archives/edgar/data/836690/000110465925123847/issc-20250930x10k.htm
- HTTP status: 200 (found via EDGAR full-text search https://efts.sec.gov/LATEST/search-index, HTTP 200)
- What it supports: a public company names supplier interruptions as a risk to on-time delivery.

Quote: "The Company relies on third-party suppliers for components of its products, including several sole source suppliers, and any interruption in the supply of these components could hinder its ability to deliver products on a timely basis."

Caveats: a single issuer's risk-factor summary; it does not mention PO acknowledgments or confirmations. Use only if a general "supplier delays are a disclosed business risk" line is needed; do not generalize to all manufacturers. Recommended: optional, can be omitted.

---

## Claims the article must NOT make

- Any statistic on supplier acknowledgment rates, on-time acknowledgment, discrepancy rates, percentage of 855s with changes, expediting time, time saved, cost saved, error reduction or ROI. No such figure was verified.
- Any client result or case study from ClickMasters (none verified).
- That a 997, 999 or TA1 means the supplier accepted the order, price, quantity or date. X12 says 997/999 do not cover semantic meaning; TA1 is envelope-level.
- That an 855 with "IA" or a header "Accepted" always means no changes; X12 004010 includes accepted codes that carry changes (IC, IP, IQ, DR, IS, IE, SP, BP) and header types such as "AC" and "RO".
- That every trading partner uses all ACK01 codes; partners use subsets (Walmart example).
- That SAP requires buyer approval of supplier changes, or any SAP behavior not quoted in B1 (e.g., specific transaction codes beyond ME2A / ME38 quoted, Customizing values, S/4HANA Cloud specifics).
- That NetSuite or Business Central natively capture and validate supplier acknowledgments or supplier-proposed changes.
- That Oracle Fusion auto-accepts or escalates after "Acknowledge Within Days" lapses (not verified).
- That D365 auto-confirms acceptances with changes (it auto-confirms only acceptances without changes, per B5), or that vendors can change price in vendor collaboration (they cannot; they can only suggest via notes).
- That Coupa's "Acknowledged" checkbox is a commercial acceptance of terms.
- Any legal conclusion: that an acknowledgment forms or does not form a contract, which terms govern, or that silence equals acceptance. UCC text is general background, varies by state adoption, and is not legal advice.
- That the GAO Green Book is mandatory for private companies.
- That AI or automation can approve price, quantity or date changes without a human with authority, or that the ERP should be updated with unapproved commercial changes.
- Any market size, adoption or "most companies" claim about EDI or acknowledgments.

---

## Sources that failed

- https://www.gao.gov/products/gao-25-107721: curl -4 returned 403; read via WebFetch instead (succeeded).
- https://www.gao.gov/assets/gao-25-107721.pdf: curl -4 returned 403; WebFetch downloaded the PDF and text was extracted locally (succeeded).
- https://multimedia.3m.com/mws/media/2434402O (3M 855 guide found by search): HTTP 403. Not used.
- https://www.dla.mil/Portals/104/Documents/TroopSupport/ConstructionandEquipment/EDI/TVR_KOP_Guides/855_v4010.pdf (DLA 855 v4010 guide): HTTP 403. Not used.
- https://docs.oracle.com/en/cloud/saas/procurement/25a/oaprc/how-you-manage-purchasing-documents-requiring-supplier.html: HTTP 200 but redirected to the generic 26D index (https://docs.oracle.com/en/cloud/saas/procurement/26d/index.html); target content not available. Same for the 24D version of that page.
- https://docs.oracle.com/en/cloud/saas/procurement/25b/oaprc/how-you-allow-delivery-on-purchase-orders-that-are-pending-supplier-acknowledgment.html: redirected to the 26D index; not read.
- https://docs.oracle.com/en/cloud/saas/procurement/25b/oaprc/options-to-generate-purchasing-documents.html: redirected to the 26D index; not read.
- My Oracle Support Doc ID 2696302.1 ("Acknowledge Within Days Functionality For PO Acknowledgement"): login-gated; not attempted beyond search listing.
- help.sap.com pages on confirmation control: not surfaced by search; not retrieved. SAP Learning (B1) used instead.
- SAP KBA 2868471: HTTP 200 but preview only (login required for full text); not cited.
- x12.org page describing TA1: none found; TA1 sourced from Microsoft BizTalk docs (A4) instead.
- Business Central official page on promised receipt dates / vendor confirmation: not confirmed; not cited.
