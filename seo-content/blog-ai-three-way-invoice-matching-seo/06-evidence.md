# 06 Evidence: AI three-way invoice matching

Collected 2026-12-16. Every quote below was copied from the page text returned by the fetch tool, or from text extracted locally from the official PDF with `pdftotext`. Where the fetch tool only summarized a page, the entry is marked **PARAPHRASE ONLY: do not quote**.

General rule for the article: every ERP behavior below depends on the **product, version, licensed module, and configuration**. Write "in Dynamics 365 Finance, when configured for three-way matching..." and never "ERPs do X".

---

## 1. Microsoft Dynamics 365 Finance (learn.microsoft.com)

### 1a. Accounts payable invoice matching overview
- URL: https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching
- Page updated: 2026-09-01 (updated_at metadata)
- Status: loaded, verbatim

Quotes:
1. (Intro) "Accounts payable invoice matching is the process of matching vendor invoice, purchase order, and product receipt information."
2. (Intro) "When matching documents, differences among these documents are called matching discrepancies. Matching discrepancies are compared with the tolerances that are specified. If a matching discrepancy exceeds the tolerance percentage or amount, match variance icons are displayed on the Vendor invoice page and on the Invoice history and matching details page."
3. (Intro, worked example) "An invoice arrives for 1,000 batteries at a price of 1.10 each. Your legal entity policy allows a 5 percent net unit price tolerance for this category of item. A price of 1.05 would be acceptable, but 1.10 is not."
4. (Types list) "**Three-way matching** – Match the price information on the invoice to the price information on the purchase order. Also match the quantity information on the invoice to the quantity information on the product receipts that are selected for the invoice."
5. (Types list) "**Two-way matching** – Match the price information on the invoice to the price information on the purchase order."
6. (Types list) "**Invoice totals matching** – Match the total amounts on the invoice to the total amounts on the purchase order."
7. (Types list) "**Charges matching** – Match the charges information (amounts) on the invoice to the charges information (amounts) on the purchase order."
8. (Price totals) "When you partially invoice a purchase order line, the validation of price-total matching occurs on the last invoice for that line."
9. (Three-way matching section) "In addition, the quantity on the invoice is matched to product receipt quantities that have been received. If the invoice quantity differs from the matched product receipt quantity, a quantity matching error exists."
10. (Two-way, price totals and net unit price) "For price totals matching, the invoice net amount includes all previously posted invoices in addition to the invoice that you are currently working with."
11. (Charges matching note) "A variance percentage of 99,999,999,999.99% means that the expected amount based on the purchase order is zero and the actual amount on the invoice is a positive value."
12. (Related functionality) "Vendor invoices are often based on product receipts that represent actual shipments, instead of on purchase orders. Sometimes, the invoiced amounts don't match the purchase order amounts, and sometimes the shipped quantities don't match the invoiced quantities."
13. (Related functionality) "If there is a difference, you can save the invoice and later match it to a different product receipt, or change the invoiced quantity to match the received quantity."
14. (Related functionality) "If the vendor invoice line price isn't in the acceptable price tolerance, you can save the invoice until it's approved for posting, or until you receive a correction from the vendor."

Safe to use as: Microsoft's definitions of two-way, three-way, totals and charges matching in D365 Finance; the battery example (5% is that example's own policy, not a default); partial invoicing evaluated across invoices; a mismatch is a discrepancy flag that holds the invoice for resolution. Note: the docs list four matching types; **there is no "four-way matching" policy named on this page.** Note the page's sentence "you can save the invoice until the discrepancy is resolved" (intro) reads oddly; do not quote it.

### 1b. Three-way matching policies (examples)
- URL: https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/three-way-matching-policies
- Page updated: 2026-09-01
- Status: loaded, verbatim

Quotes:
1. (Example 1, summary) "You pay invoices from vendors, but the process doesn't include identifying discrepancies when fewer items are received than were ordered, or when items aren't received at all."
2. (Example 1, goals) "...make sure that invoices are paid only after the invoices are matched with the purchase order and receipts of goods and services, where applicable."
3. (Example 1, result) "Because this line passes the invoice matching process, you can post the invoice."
4. (Example 2, notes) "For the PH2500 – Computer line, the **Product receipt quantity match** column has a warning icon because the invoice line isn't matched to a product receipt."
5. (Example 2, notes) "For the USB Drive line, the **Product receipt quantity match** column is blank because two-way matching doesn't match invoice line and product receipt line quantities."
6. (Closing) "If approval is required for invoices to be posted with invoice matching discrepancies, select the **Approve posting with matching discrepancies** toggle on the **Invoice matching details** page before the invoice can be posted with price matching errors and quantity matching errors. If approval isn't required, invoice processing can continue if there are no other posting errors."

Safe to use as: the "receiving clerk hasn't posted the receipt yet" exception (invoice arrives before goods receipt); matching policy can differ per item, vendor, item-vendor and PO line; posting with discrepancies can require explicit approval, depending on setup.

### 1c. Set up Accounts payable invoice matching validation
- URL: https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/tasks/set-up-accounts-payable-invoice-matching-validation
- Page updated: 2026-09-01
- Status: loaded, verbatim

Quotes:
1. (Determine which validation) "Two-way matching compares the unit price of the invoice to the unit price of the purchase order. Three-way matching additionally compares the invoice quantity to the matched product receipt quantity."
2. (Line matching policy) "**Three-Way Match** - The invoice net unit price is compared to the purchase order's net unit price and the matching product receipt quantity is compared to the invoice quantity."
3. (Line matching policy) "**Not required** - There's no verification of individual invoice line prices to purchase order price or invoice quantities to packing slip quantities required."
4. (Parameters) "If set to **Allow with warning**, visual indication displays when a discrepancy for invoice matching exceeds the tolerance. However, you can post the invoice."
5. (Price tolerances) "The legal entity default price tolerance is set to zero percent for two-way and three-way matching."
6. (Unit price tolerances) "The default legal entity price tolerance is 0 percent, and this price tolerance is applied to all items and all accounts (All, All). You can't delete the record for the default legal entity price tolerance."
7. (Unit price tolerances) "By default, negative price discrepancies are allowed. However, you can't enter a negative number as the price tolerance percentage."
8. (Price totals for line item matching) "This type of matching is useful for companies that typically receive multiple invoices for a single purchase order line."
9. (Matching policy override) "The following hierarchy is used to determine the matching policy that is used: Item and vendor, Item, Vendor, Legal entity" (list items joined with commas; original is a bulleted list)

Safe to use as: default tolerance is 0% (so any tolerance is a company decision); "Allow with warning" means a discrepancy does NOT necessarily block posting; under-billing (negative price variance) is allowed by default; tolerances are layered by item/vendor/group.

---

## 2. Microsoft Dynamics 365 Business Central (learn.microsoft.com)

### 2a. Combine Receipts or PO Lines on a Single Invoice
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/purchasing-how-to-combine-receipts
- Page updated: 2026-11-16
- Status: loaded, verbatim

Quotes:
1. (Intro) "A vendor invoice arrives before you receive the goods they're billing you for." / "A vendor invoice covers multiple receipts or purchase order lines."
2. (Get Receipt Lines) "Before you can create a combined purchase receipt, you must post more than one receipt from the same vendor in the same currency. In other words, you must create two or more purchase orders and post them as received but not invoiced."
3. (Get Receipt Lines) "The **Quantity Invoiced** field on the originating purchase order or blanket purchase order updates based on the invoiced quantity."
4. (Note) "You can't change or cancel the resulting purchase invoice, for example, to correct a mistake. If you want to modify a purchase invoice that you created in this way, you must use a purchase credit memo."
5. (Get Order Lines) "The **Get Order Lines** action on the **Purchase Invoice** page opens a list of order lines that are received but not invoiced, or order lines that aren't received. You can match each invoice line to any number of purchase order lines, regardless of whether receipts exist."
6. (Get Order Lines) "When you turn on **Receipt on Invoice** on eligible order lines, posting the linked invoice first creates receipts for the matched quantity and then invoices it."

Safe to use as: BC invoices from posted receipt lines ("received but not invoiced"); invoices can arrive before goods; Receipt on Invoice exists (and arguably weakens independent receiving evidence; say "consider whether this fits your control design", not that it is wrong).

### 2b. Match Purchase Invoice Drafts to Purchase Orders (Payables Agent)
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/match-purchase-invoice-drafts-to-orders
- Page updated: 2026-11-06
- Status: loaded, verbatim

Quotes:
1. (Intro) "Payables Agent can propose purchase order matches as part of processing an invoice. Review the proposed matches and warnings before you let the agent finalize the draft. Business Central validates compatibility, allocates quantities, and enforces receipt requirements. The agent never posts the invoice."
2. (How BC finds lines) "This order-number lookup is an exact Business Central document-number match. It isn't fuzzy matching or an AI confidence score."
3. (Available lines) "If the draft line has a unit of measure, the order line has the same unit of measure."
4. (Warnings) "These warnings come from deterministic Business Central validations. They don't represent AI confidence and don't start an approval workflow. You don't have to clear every warning before you finalize the draft."
5. (Warnings table) "**Exceeds quantity received** | The invoice quantity is greater than the quantity received but not yet invoiced."
6. (Warnings table) "**Unit of measure information is missing** | Business Central can't determine valid unit-of-measure information for a matched item line. | Add or correct the unit of measure. This warning blocks finalization."
7. (Warnings, price) "Larger differences produce **Price difference** only when the percentage exceeds **E-Document Matching Difference %** on the **Purchases & Payables Setup** page."
8. (Receipts and partial invoices) "Business Central uses receipt quantities that you didn't invoice and can allocate a partial invoice across those receipts."
9. (Finalize) "Other quantity warnings can remain when the draft is finalized, but Business Central requires the full invoice quantity to be allocated to posted receipts before posting."
10. (Finalize) "Don't assume that freight, item charges, or other extra lines are matched automatically."

Safe to use as: the clearest official example of the "AI proposes, deterministic rules validate, human posts" split. Feature is version-dependent (Payables Agent, late 2026 docs); say "in recent Business Central versions with Payables Agent".

### 2c. Release plan: Match purchase invoices to multiple order and receipt lines
- URL: https://learn.microsoft.com/en-us/previous-versions/dynamics365/release-plan/2026wave1/smb/dynamics365-business-central/match-purchase-invoices-multiple-order-receipt-lines
- Page updated: 2026-08-27; archived ("As of October 2026, this content is archived and no longer maintained."); GA listed Apr 1, 2026
- Quote (Feature details): "You gain much more flexibility compared to the existing **Get Receipt Lines** action, which is based on posted receipts and matches line to line."
- Safe to use as: dating context only. Prefer 2a/2b for current behavior.

### 2d. Qty. Rcd. Not Invoiced field (Dynamics NAV 2016, archived)
- URL: https://learn.microsoft.com/en-us/previous-versions/dynamicsnav-2016/hh897614(v=nav.90)
- Page updated: 2021-10-18 (previous-versions; NAV 2016, not current BC)
- Quotes: "Specifies how many units, such as pieces, of the ordered item have been received but not yet invoiced." / "You cannot delete a line that contains a quantity of items that have been received but not invoiced."
- Safe to use as: background only, labelled as the NAV-era field definition. For current BC, use 2b quote 5 ("received but not yet invoiced").

**Native three-way match in BC?** No current BC page found that names a "three-way matching policy" equivalent to D365 Finance. BC's documented controls are receipt-based invoicing (2a) and, in recent versions, draft-matching warnings (2b). Do not claim BC has (or lacks) a "three-way match feature"; describe the documented mechanisms.

### 2e. Set up item units of measure (UoM, topic 9)
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-setup-units-of-measure
- Page updated: 2026-04-09
- Status: loaded, verbatim

Quotes:
1. "The base unit of measure defines how you store it in inventory and is the basis for conversion to alternate units of measure."
2. "Assign alternate units of measure to purchase, production, or sales documents to specify how many units of the base unit of measure you handle at a time in those processes. For example, you might buy the item on pallets and only use single pieces in your production."
3. "When you use alternate units of measure, the value in the **Qty. per Unit of Measure** field helps calculate the quantity in the base unit of measure, which can lead to rounding issues."
4. "That decision would lead to a receipt of 4.99998 pieces, rather than five." (example: box of six, one missing)
5. "In the **Item Units of Measure** page, the base unit of measure must have the value **1** in the **Qty. per Unit of Measure** field."
6. "If you usually buy or sell in units different from the base unit of measure, you can specify separate units of measure for purchases and sales."

Safe to use as: why UoM conversion must happen before quantity comparison (box vs piece); conversion rounding is a real documented source of tiny quantity variances.

---

## 3. SAP S/4HANA Logistics Invoice Verification

### 3a. help.sap.com "Setting Tolerances" (path contains release "1610 002")
- URL: https://help.sap.com/doc/ea71b6531de6b64ce10000000a174cb4/1610%20002/en-US/8770b6531de6b64ce10000000a174cb4.html
- Page date: none shown; URL path indicates release 1610 (older)
- Status: loaded but the tool refused verbatim reproduction. **PARAPHRASE ONLY: do not quote.**
- Paraphrase: invoices with variances inside configured tolerance limits are accepted; tolerance limits also determine when an invoice item is blocked; exceeding a lower limit gives a warning, exceeding an upper limit blocks the invoice for payment when posted; to always block a variance, set the upper limit value and percentage to zero and select "Check limit"; tolerances cover price, quantity (separately before/after goods receipt), order price quantity and schedule variances.

### 3b. SAP Learning: "Entering Invoices with Variances" (Invoice Verification in SAP S/4HANA course)
- URL: https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana/entering-invoices-with-variances-1
- Page date: not shown
- Status: loaded; tool returned short exact quotes (verify on page before publishing)

Quotes:
1. "If the invoice values are within the tolerance limits, the system accepts the invoice without any further queries."
2. "Quantity variances (tolerance key DQ, DW)."
3. "Price variances (tolerance key KW, PP, PS)."
4. "The invoice block applies to all items in an invoice."
5. "However, the invoice is then automatically blocked for payment."
6. "You must release a blocked invoice in a separate step before it can be cleared for payment."
7. "There is a quantity variance if the invoice quantity does not match with the open quantity."

Safe to use as: SAP's own training material on tolerance keys and payment blocks. Attribute as "SAP Learning", not "SAP Help". The tool's claim about GR/IR posting before GR is ambiguous; not used.

### 3c. SAP Knowledge Base Article 3769147 (public)
- URL: https://userapps.support.sap.com/sap/support/knowledge/en/3769147
- Title: "Supplier invoice blocked or in error due to missing goods receipt in 3-way match in SAP S/4 HANA Cloud Public Edition"; product: S/4HANA Cloud Public Edition; date not shown
- Quotes (short, as returned by tool): "Activate the GR-Based Invoice Verification (WEBRE) indicator on the vendor master record or at the Purchase Order item level." / "This ensures that invoice matching is performed against delivered quantities only." / "Invoices received before a GR are placed in a controlled block state"
- Safe to use as: GR-based IV is an indicator that is switched on (vendor or PO item), so it is configuration-dependent. Cloud Public Edition only per the KBA.

Failed/not found: no current (S/4HANA 2023+) help.sap.com page for "Set Tolerance Limits" or "GR-based invoice verification" surfaced via search. Other KBAs seen only in search snippets (2841906, 2540351) were not fetched; do not cite.

---

## 4. Oracle Fusion Payables / Procurement (docs.oracle.com)

Note: release-specific URLs for older releases (24c/25b) redirected to the landing page; 26D URLs loaded.

### 4a. Match Approval Level Options (Implementing Procurement, 26D)
- URL: https://docs.oracle.com/en/cloud/saas/procurement/26d/oapro/match-approval-level-options.html
- Page date: not shown; release 26D
- Status: loaded, verbatim

Quotes:
1. "A transaction status match combination after which the document may be considered approved for payment."
2. "The invoice match option in the purchase order schedule and the match approval level described here are independent options. The invoice match option determines whether Payables performs invoice matching to the purchase order or the receipt."
3. (Two-Way) "Purchase order and invoice quantities must match within tolerance before the corresponding invoice can be paid."
4. (Three-Way) "Purchase order, receipt, and invoice quantities must match within tolerance before the corresponding invoice can be paid."
5. (Four-Way) "Purchase order, receipt, accepted quantities from inspection, and invoice quantities must match within tolerance before the corresponding invoice can be paid."

Safe to use as: authoritative definition of two-, three- and four-way matching (four-way = adds inspection acceptance), in Oracle's terms.

### 4b. Invoice Tolerances (Implementing Payables Invoice to Pay, 26D)
- URL: https://docs.oracle.com/en/cloud/saas/financials/26d/faipp/invoice-tolerances.html
- Release 26D; date not shown
- Status: loaded, verbatim

Quotes:
1. "Invoice tolerances determine whether matching holds are placed on invoices for variances between invoices and the documents you match them to, such as purchase orders."
2. "For example, if the billed amount of an item exceeds a tolerance, a hold is placed on the invoice. You can't pay the invoice until the hold is released."
3. "You can define tolerances based on quantity or amount. For each type of tolerance, you can specify percentages or amounts. Once you define the tolerances, assign them to a supplier site."
4. "If you specify a percentage tolerance of zero, variance isn't allowed. If you want a low tolerance, specify a small percentage. If an active tolerance doesn't have a value, then infinite variance is allowed."
5. (Received Percentage) "The percentage difference more than the received quantity on a purchase order schedule line that you allow suppliers to invoice. Validation checks the billed quantity against the received quantity without considering price."

Safe to use as: tolerances are per supplier site; an empty active tolerance = infinite variance (a striking configuration-risk point).

### 4c. Types of Holds (Using Payables Invoice to Pay, 26D)
- URL: https://docs.oracle.com/en/cloud/saas/financials/26d/fappp/types-of-holds.html
- Status: loaded, verbatim

Quotes:
1. "Holds can prevent invoice payment, and sometimes, creation of accounting entries."
2. "Holds can be applied automatically and manually. You can release some holds manually. Other holds require that you fix the exception condition before the hold can be released."
3. (Matching Holds) "Payables applies matching holds to invoices that violate certain predefined matching criteria."
4. (Qty Rec) "Quantity billed is more than [quantity received (1 plus % tolerance)]" ; removal options include "Enter receipt in Purchasing and resubmit Invoice Validation"
5. (Price) "Weighted average price of all distributions on the matched invoice and all price corrections related to the invoice is more than [purchase order unit price (1 plus % tolerance)]"
6. (Quality) "Quantity billed is more than quantity accepted"
7. (Matching Required) "You've enabled the Hold Unmatched Invoices option in the Supplier Sites window, and the invoice isn't matched to purchase order or receipt"
8. (System Holds note) "You can manually release system holds for matching exceptions"
9. (Installment Holds) "For example, a supplier sends you an invoice for two desks and delivers one desk. You can partially pay the invoice by splitting the installment and placing one installment on hold."

Safe to use as: concrete hold names/formulas; partial-delivery handling example; matching holds can be manually released (so release authority is itself a control point).

### 4d. Invoice Holds and Releases (26D)
- URL: https://docs.oracle.com/en/cloud/saas/financials/26d/fappp/invoice-holds-and-releases.html
- Quote: "You can assign the holds that you define to invoices, and the invoices can't be paid until you release the holds."
- Quote: "The holds resolution workflow routes invoices with manually-releasable holds."
- Safe to use as: hold release and routing workflow.

---

## 5. NetSuite (docs.oracle.com/en/cloud/saas/netsuite)

### 5a. 3 Way Match Vendor Bill Approval Workflow
- URL: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_4096219721.html
- Page date: not shown
- Status: loaded, verbatim

Quotes:
1. "The 3 Way Match Vendor Bill Approval Workflow checks the vendor bill for discrepancies before it is processed for payment. It validates the details of a vendor bill against the details of its corresponding purchase order and item receipt. Bills with identified discrepancies are automatically routed to the assigned supervisor for review and approval."
2. "The 3 Way Match Vendor Bill Approval workflow serves as a template that can be modified based on your specific business needs."
3. "If only the VB-PO Amount Tolerance is applied, the bill is automatically approved because the amount discrepancy doesn't exceed the amount tolerance limit."
4. (Availability) "The 3 Way Match Vendor Bill Approval Workflow is included in the NetSuite Approvals Workflow SuiteApp that must be installed in your account."
5. (Limitations) "Item receipts that have been partially received are not supported."

Safe to use as: in NetSuite this is a SuiteApp workflow that must be installed, not core behavior; partial receipts are a documented limitation; same bill can pass or fail depending on which criteria are enabled.

### 5b. Setting Tolerance and Difference Limits
- URL: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_4168980481.html
- Status: loaded; tool summarized. **PARAPHRASE ONLY: do not quote.**
- Paraphrase: a tolerance limit is a percentage of the evaluated value; a difference limit is an absolute quantity; limits are set on item, vendor (Financial tab) and subsidiary (Vendor Bill Matching tab, OneWorld) records; blank fields mean the related criteria do not run; to use tolerances, disable the overlapping "[SS] VB Qty/Amt Greater/Less Than PO" criteria. Field names: Vendor Bill - Purchase Order Quantity Tolerance / Amount Tolerance / Quantity Difference; Vendor Bill - Item Receipt Quantity Tolerance / Amount Tolerance / Quantity Difference.

### 5c. Best Practices When Using the Tolerance and Difference Limits
- URL: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_4212033610.html
- Status: summarized. **PARAPHRASE ONLY: do not quote.**
- Paraphrase: all validations are enabled by default after installation; example where a 98-unit bill against a 100-unit PO (received 98) still routes for approval because the "VB Qty Less Than PO Qty" exception remains enabled despite a difference limit of 4; recommends copying the workflow before disabling exceptions.

---

## 6. Duplicate payments (public-sector guidance)

### 6a. Washington State Auditor's Office, "Accounts Payable Guide" (Center for Government Innovation)
- URL: https://sao.wa.gov/sites/default/files/2023-05/Accounts-Payable-Guide.pdf
- Date: "First edition, November 2021" (cover). Text extracted locally from the PDF.
- Disclaimer on page 2: "This resource is provided for informational purposes only. It does not represent prescriptive guidance, legal advice, an audit recommendation, or audit assurance."

Quotes:
1. (p. 5) "Standardize invoice number entry - Establish standards for invoice number entry, including how to handle punctuation and capitalization. This is important because the invoice field is often a software control to identify potential duplicate payments."
2. (p. 6) "Three-way match controls - A three-way match means comparing quantities and price on the purchase order, receiving document, and invoice. This is a standard industry best practice."
3. (p. 11) "When in doubt, always look up whether an invoice has already been entered or paid--before you enter it."
4. (p. 14) "Your internal controls should include the three-way match, which involves agreeing the purchase order, receiving document, and the invoice. If quantities and price agree among all three source documents, then the invoice can be processed and paid. This is an industry standard and best practice for ensuring accurate payments, and it should not be eliminated in order to save time."
5. (p. 15) "Duplicate payments are a common problem with accounts payable functions. Avoiding duplicates requires a concentrated multi-pronged approach within your internal control process."
6. (p. 19, Appendix B) "Use software that screens for and flags potential duplicates during the data entry process. Most programs report an exception when the same invoice number and date is entered for a vendor, but this may vary by software program."
7. (p. 19, Appendix B) "A purchase order will close when all items received are invoiced. This will be a red flag for accounts payable if another invoice is received against that purchase order."
8. (p. 20, Appendix B) "Use queries or exception reports to identify potential duplicates that are paid, such as to identify invoice numbers that are similar in nature across multiple vendor numbers. Use broader criteria than what your software uses to red flag potential duplicates."
9. (p. 20) "Look for suspect invoices or charges that might have been paid twice. Use queries to look for potential duplicates, such as payments for the same dollar amount."

Safe to use as: government-auditor guidance on duplicate checks (same vendor + invoice number + date; similar invoice numbers across vendors; same amount) and on three-way match. Attribute as "Washington State Auditor's Office guidance (2021)", informational not prescriptive.

### 6b. Washington SAO blog, "Paying vendors twice is a problem..." (Feb 24, 2022)
- URL: https://sao.wa.gov/the-audit-connection-blog/2022/paying-vendors-twice-problem-sao-offers-tips-prevent-duplicate-payments
- Quotes (short, as returned): "If your vendor master file has duplicate vendor records, you increase the risk of making duplicate payments." / "most software controls will only detect a duplicate invoice number within the same vendor number"
- Safe to use as: why vendor-master duplicates defeat duplicate-invoice checks.

### 6c. Failed
- Ohio OBM SAFE Manual "duplicate payments" (https://finsource.ohio.gov/SAFEManual/duplicate_payments.htm): "Request Rejected". Not retried. Do not cite.

---

## 7. Segregation of duties: GAO Green Book (GAO-25-107721)
- URL: https://www.gao.gov/assets/gao-25-107721.pdf (product page https://www.gao.gov/products/gao-25-107721)
- Published: May 15, 2025 (2025 revision; supersedes GAO-14-704G). Text extracted locally from PDF.

Quotes:
1. (Control activities examples, p. 66, "Segregation of duties" bullet) "Management divides or segregates key duties and responsibilities among different people to reduce the risk of error, misuse, or fraud. This includes separating the responsibilities for authorizing transactions, processing and recording them, reviewing the transactions, and handling any related assets so that no one individual controls all key aspects of a transaction or event."
2. (para. 10.21, p. 73) "Management considers segregation of duties in designing control activities so that incompatible duties are segregated. Where such segregation is not practical, management designs alternative control activities to mitigate the risk."
3. (para. 10.22, p. 73) "Segregation of duties helps prevent fraud, waste, and abuse in the internal control system." ... "Management mitigates this risk through segregation of duties but cannot absolutely prevent it because of the risk of collusion, where two or more employees act together to commit fraud, waste, or abuse."
4. (Glossary, p. 121) "segregation of duties: The separation of responsibilities for performing control activities related to the authority, custody, and accounting of operations so that incompatible duties are segregated"

Safe to use as: federal internal control standard on SoD; applies directly to US federal entities, widely used as a reference elsewhere (say "a widely referenced standard", not "required for your company").

Supporting (WA SAO AP Guide, p. 7): "If you have the ability to fully implement segregation of duties, you can segregate duties between the following roles. Make sure that no one has more than one role in the overall process." and "accounts payable clerks are not allowed to purchase or receive goods, reconcile the bank account, perform or approve the check run, or add or edit vendors in the vendor master file." (the latter is given as an example of a specific policy option).

---

## 8. AI reliability limits

### 8a. NIST AI 600-1, Generative AI Profile (July 2024)
- URL: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- Date: July 2024 (cover). Text extracted locally from PDF.

Quotes:
1. (Sec. 2 risk list, p. 4) "Confabulation: The production of confidently stated but erroneous or false content (known colloquially as "hallucinations" or "fabrications") by which users may be misled or deceived."
2. (Sec. 2.2, p. 6) "Confabulations are a natural result of the way generative models are designed: they generate outputs that approximate the statistical distribution of their training data; for example, LLMs predict the next token or word in a sentence or phrase. While such statistical prediction can produce factually accurate and consistent outputs, it can also produce outputs that are factually inaccurate or internally inconsistent."
3. (Sec. 2.2, p. 6) "Risks of confabulated content may be especially important to monitor when integrating GAI into applications involving consequential decision making."
4. (Sec. 2.2, p. 6) "For instance, LLMs sometimes provide logical steps for how they arrived at an answer even when the answer itself is incorrect."
5. (Sec. 2.7 Human-AI Configuration, p. 9) "This phenomenon is an example of automation bias, or excessive deference to automated systems. Automation bias can exacerbate other risks of GAI, such as risks of confabulation or risks of bias or homogenization."

Safe to use as: authority for "LLM outputs, including computed totals or extracted figures, can be confidently wrong; recompute deterministically and verify." NIST does not specifically mention arithmetic; do not claim it does.

### 8b. OWASP Top 10 for LLM Applications 2025, LLM09:2025 Misinformation
- URL: https://genai.owasp.org/llmrisk/llm092025-misinformation/
- Date: Copyright 2025 (no page date). Tool returned short exact sentences only.

Quotes:
1. "Misinformation occurs when LLMs produce false or misleading information that appears credible."
2. "Overreliance occurs when users place excessive trust in LLM-generated content, failing to verify its accuracy."
3. (Prevention) "Implement human oversight and fact-checking processes, especially for critical or sensitive information."
4. (Prevention) "Encourage users to cross-check LLM outputs with trusted external sources to ensure the accuracy of the information."

Safe to use as: supporting "verify AI outputs against system-of-record data". Re-check wording on the live page before publishing (tool limited quote length).

---

## 9. Units of measure
See 2e (Business Central Item Units of Measure) and 2b quotes 3 and 6 (draft matching requires same UoM; missing UoM blocks finalization). D365 Finance UoM conversion page not fetched (not needed).

---

## Strongest quotable claims (top 14)

1. Oracle: "Purchase order, receipt, and invoice quantities must match within tolerance before the corresponding invoice can be paid." (4a, Three-Way)
2. Oracle: "Purchase order, receipt, accepted quantities from inspection, and invoice quantities must match within tolerance before the corresponding invoice can be paid." (4a, Four-Way)
3. D365 Finance: "Three-way matching additionally compares the invoice quantity to the matched product receipt quantity." (1c)
4. D365 Finance: "The legal entity default price tolerance is set to zero percent for two-way and three-way matching." (1c)
5. D365 Finance: "If set to **Allow with warning**, visual indication displays when a discrepancy for invoice matching exceeds the tolerance. However, you can post the invoice." (1c)
6. Oracle: "If an active tolerance doesn't have a value, then infinite variance is allowed." (4b)
7. Oracle: "if the billed amount of an item exceeds a tolerance, a hold is placed on the invoice. You can't pay the invoice until the hold is released." (4b)
8. SAP Learning: "You must release a blocked invoice in a separate step before it can be cleared for payment." (3b)
9. NetSuite: "Item receipts that have been partially received are not supported." (5a, limitation of the 3 Way Match workflow)
10. Business Central: "These warnings come from deterministic Business Central validations. They don't represent AI confidence and don't start an approval workflow." (2b)
11. Business Central: "The agent never posts the invoice." (2b)
12. WA State Auditor: "Most programs report an exception when the same invoice number and date is entered for a vendor, but this may vary by software program." (6a, p. 19)
13. GAO Green Book: "...so that no one individual controls all key aspects of a transaction or event." (7)
14. NIST AI 600-1: "Confabulation: The production of confidently stated but erroneous or false content..." (8a)
15. Business Central: "the value in the **Qty. per Unit of Measure** field helps calculate the quantity in the base unit of measure, which can lead to rounding issues." (2e)

## Must NOT claim

- Any "standard" or "typical" tolerance percentage (e.g. "most companies use 5%" or "2% / $50"). D365 default is 0%; Oracle zero = no variance, blank = infinite; the 5% and 2%/8%/10%/15% figures in Microsoft docs are worked-example values only.
- That every ERP supports three-way matching natively. NetSuite's is a SuiteApp workflow that must be installed; SAP GR-based IV is an indicator that must be set; D365 requires the line matching policy; BC's documented mechanisms are receipt-based invoicing and draft-matching warnings, not a named "three-way policy".
- That a successful match authorizes or triggers payment. Oracle frames match level as when a document "may be considered approved for payment"; approvals, holds, payment runs and other validations still apply. BC: "The agent never posts the invoice."
- That a failed match always blocks posting/payment. D365 "Allow with warning" permits posting; SAP lower-limit breaches only warn; Oracle matching holds can be manually released.
- That NetSuite's 3-way workflow handles partial receipts (documented limitation).
- That AI/LLMs reliably do arithmetic or totals, or that NIST/OWASP specifically discuss arithmetic. They discuss confabulation and overreliance generally.
- That AI confidence scores drive BC's order-match warnings (Microsoft states they do not).
- Loss statistics or "X% of invoices are duplicates" figures (none collected).
- Quotes from SAP help.sap.com "Setting Tolerances" or NetSuite "Setting Tolerance and Difference Limits"/"Best Practices" pages (paraphrase only).
- That the GAO Green Book is mandatory for private companies.
- That duplicate-check software catches duplicates across different vendor records (WA SAO says most only detect within the same vendor number).
- Anything from the Ohio SAFE Manual (fetch rejected).
