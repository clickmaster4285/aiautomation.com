# 06 Evidence: Unapplied Cash Management Automation

Primary-source evidence for the planned article "Unapplied Cash Management Automation: How to Identify, Investigate and Clear Unmatched Customer Payments".

- Date checked for every source: 2026-12-23
- Fetch method: curl over IPv4 with a browser user agent (sec.gov with a generic declared UA), text extracted locally. Where a source blocked curl, WebFetch was used and this is stated in the caveat.
- Quotes are verbatim from text that was read in full. Quotes marked "(via WebFetch)" came through WebFetch's extraction, not the raw page. Re-check them against the live page before you publish them as direct quotes.
- None of these sources was cited in the cash application article: no Nacha file-format page beyond the ACH Developer Guide record layout, no Stripe, no Business Central payment tolerance, no NetSuite bank matching rules, and no QuickBooks bank-feed match window.

---

## 1. ERP and accounting system documentation

### 1.1 Oracle E-Business Suite Receivables User Guide (Release 12.2), "Receipts" chapter

- Publisher: Oracle
- URL: https://docs.oracle.com/cd/E26401_01/doc.122/f10570/T355475T382159.htm
- HTTP status: 200
- Supports: receipt states (Applied, Unapplied, Unidentified); what unidentified means; on-account versus unapplied; partial and multiple-invoice application; related and unrelated customers; claims for unexplained short or over payments; write-off of unapplied balances within approval limits; receipt reversal.
- Quotes:
  - "If you do not specify a customer for a receipt, the receipt is unidentified. In this case, the receipt amount appears in the Unidentified field in the Receipts window (Balances region). You cannot apply an unidentified receipt."
  - "Save your work. If you entered a customer, the receipt amount appears in the Unapplied field in the Balances region. Otherwise, the entire receipt amount appears in the Unidentified field."
  - "State: (Receipts Summary window) Possible receipt states are Applied, Unapplied, Unidentified, Non-Sufficient Funds, Stopped Payment, and Reversal-User Error. You cannot apply receipts with a state of Non-Sufficient Funds, Stopped Payment, or Reversal-User Error."
  - "Note: A receipt's state is different from its status."
  - "Unapplied: The amount of this receipt in your functional currency that has not been applied to a transaction."
  - "Unidentified Count/Amount: The total number and amount of unidentified receipts in this batch. Unidentified receipts are those for which you have not entered a customer."
  - "You can apply all or part of a receipt or on-account credit to a single debit item or to several debit items. For example, your customer may send a single check to pay all of one invoice and part of another invoice."
  - "You can apply a receipt to an unrelated customer's debit items if the system option Allow Payment of Unrelated Invoices is set to Yes. You can apply a receipt to a related customer's debit items if the Related Customers check box is checked. You cannot apply an unidentified receipt; you must specify the customer who remitted the receipt before you can apply it to a transaction."
  - "Note: On-account credits (credit memos) are different from on-account cash on a receipt."
  - "Receivables marks any portion of this receipt that you do not apply or place on-account as 'Unapplied'."
  - "If you select the Post Partial Amount as Unapplied box as one of your AutoLockbox options, then AutoLockbox can import a receipt into QuickCash with an unapplied amount even if any of the receipt's matching numbers are invalid. Receivables stores the invalid matching numbers in the Application Notes field."
  - "If your customer deducts $1,000 from the receipt for an unknown reason, then you should enter the claim amount as <$1,000>, because an unresolved deduction represents an increase in the unapplied amount of the receipt."
  - "If your customer over pays $1,000 on the receipt for an unknown reason, then you should enter the claim amount as $1,000, because an unresolved over payment represents a reduction in the unapplied amount of the receipt."
  - "When you apply a receipt to debit items, a small unapplied amount may remain on the receipt. Receivables lets you write off unapplied receipt balances during or after receipt application."
  - "You can enter multiple write-offs in the Applications window, provided that the total write-off amount does not fall outside the range of both your Receipt Write-off approval limits and system level write-off approval limits."
  - "Receivables lets you reverse a receipt when your customer stops payment on a receipt or if a receipt comes from an account with insufficient funds. You can also reverse a receipt if you want to re-enter and reapply it in Receivables."
  - Receipt status list: "Cleared: The payment of this receipt was transferred to your bank account and the bank statement has been reconciled within Receivables."
- Caveats: This is EBS (on-premises) documentation, not Fusion Cloud. The page header shows "10/24". The $1,000 figures are Oracle's own illustration, not data. Use this source to explain the concepts, not to describe how every ERP behaves.

### 1.2 Oracle Fusion Cloud Financials (26D), "Guidelines for Applying Receipts and On-Account Credit Memos"

- Publisher: Oracle
- URL: https://docs.oracle.com/en/cloud/saas/financials/26d/faofc/guidelines-for-applying-receipts-and-on-account-credit-memos.html
- HTTP status: 200. The 24a and 24d URLs now redirect to the 26D index, so cite 26D.
- Supports: definition of an unidentified receipt in the current cloud product; parent and subsidiary paying relationships (Pay Any, Pay Below); applying one check to several invoices; separate GL accounts for unapplied, unidentified and on-account receipts.
- Quotes:
  - "An unidentified receipt is a receipt without customer information. The Add Application and Unapply Application buttons in the Application section of the Edit Receipt page are disabled for unidentified receipts until customer information is provided. In some cases, you can derive customer information for an unidentified receipt by entering and applying a specific transaction number using the Add Open Receivables window in the Edit Receipt page."
  - "For example, a customer may send a single check to pay all of one invoice and part of another invoice. The customer may also have an on-account credit memo to use with the check to close an open debit item."
  - "You can apply a receipt to the open debit items of unrelated customers if the Allow Payment of Unrelated Transactions system option is set to Yes."
  - "If a customer paying relationship assignment exists, then customers can pay for transactions of related customers in the same hierarchy according to the paying relationship."
  - "Pay Any: Any customer within the relationship can pay for the accounts of any other customer within the relationship."
  - "Pay Below: Each customer can pay for its own transactions, and the transactions of all customers that are lower in the hierarchy (children, grandchildren, and so on)."
  - GL account fields listed on the remittance bank account: "Unapplied Receipts", "Unidentified Receipts", "On-Account Receipts".
- Caveats: Text on whitespace-split lines was rejoined. The GL account list sits inside a cash budget funding passage, so cite it only as evidence that the product has separate account fields.

### 1.3 Oracle Fusion Cloud (26D), "Overview of the Unapplied Receipts Register"

- Publisher: Oracle
- URL: https://docs.oracle.com/en/cloud/saas/financials/26d/ocuar/overview-of-the-unapplied-receipts-register.html
- HTTP status: 200
- Supports: a standard period-close report that separates unidentified, on-account and unapplied amounts; it is used for receivables reconciliation.
- Quotes:
  - "The Unapplied Receipts Register lets you review detailed information about customer unidentified, on-account and unapplied payments. This information more accurately indicates how much a customer actually owes you."
  - "The report groups receipts by receipt batch and customer, and provides separate totals by business unit for on-account, unapplied, and unidentified receipts in the ledger currency, and a grand total for the report."
  - "Who uses this report?" / "Financial Manager during period close processing."
  - "When do I use this report?" / "When you need a listing of your customer unapplied receipts." / "To assist the receivables reconciliation process."
- Caveats: none significant.

### 1.4 Oracle NetSuite Help, "Applying a Payment on the Customer Payment Page"

- Publisher: Oracle NetSuite
- URL: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N1288824.html
- HTTP status: 200
- Supports: an overpayment creates a customer deposit; unapplied payments can later be applied as credits; a payment can be left unapplied deliberately; shared customers in OneWorld subsidiaries.
- Quotes:
  - "If you make payment for a customer for an amount that is larger than the amount owed, a customer deposit is created for the remaining payment amount."
  - "Enter the received amount in the Payment Amount and clear all boxes next to invoices if you do not want to apply this payment to any open invoices."
  - "You can apply open credit memos, unapplied payments, and prepayments to invoices on the customer payment page."
  - "The unapplied part of customer deposit created from sales order can be used as a credit on a customer payment only when sales order status is billed, canceled, or closed."
  - "If you use NetSuite OneWorld and the selected customer is shared with multiple subsidiaries, you can choose any subsidiary assigned to the selected customer."
- Caveats: The page shows no revision date.

### 1.5 Oracle NetSuite Help, "Applying a Customer Credit Memo"

- Publisher: Oracle NetSuite
- URL: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N1312521.html
- HTTP status: 200
- Supports: auto-apply goes to the oldest invoices (a risk when the payer meant specific invoices); a net payment of invoices minus credits.
- Quotes:
  - "On the Items subtab, check the Auto Apply box next to the Unapplied field if you want NetSuite to apply the credit amount to the oldest invoices or cash sales due."
  - "This is useful when a customer remits a payment amount that is based on both invoices and credits to their account."
  - "For example, your customer ACME Inc. makes a monthly payment based on their statement. This month, their statement shows invoice #888 for $100 and credit memo #999 issued for $25. ACME Inc. remits a $75 payment. You can create one transaction that applies both the $25 credit memo and the $75 payment to invoice #888."
  - "If you check the Auto Apply box, NetSuite applies this credit amount to the oldest outstanding invoices, but does not auto-apply existing credits or deposits."
- Caveats: The ACME example is Oracle's illustration.

### 1.6 Microsoft Learn, Business Central, "Reconcile payments that can't be applied automatically"

- Publisher: Microsoft
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-how-reconcile-payments-cannot-apply-auto
- HTTP status: 200 (page shows "Last updated on 2026-11-16")
- Supports: why payments go unapplied (no document, or an amount difference); the Difference field; full versus partial non-application; how an excess or refund is handled.
- Quotes:
  - "You might sometimes have to handle payments to your bank account that can't be applied to a related open customer, vendor, or bank account ledger entry. Reasons might be that no document exists in Business Central that the payment can be applied to, or the related document in Business Central has a different amount than the transaction amount, for example, because of currency exchange."
  - "On the Payment Reconciliation Journal page, all transaction amounts for payments that aren't yet applied appear in the Difference field, including amounts that can't be applied because of reasons such as the above."
  - "Transfer an excess amount to a journal line to create and post the required entry, such as a refund of an overpayment."
  - "The value in the Difference field is equal to the value in the Transaction Amount field, which indicates that no part of the payment can be applied to a related open customer, vendor, or bank account ledger entry."
  - "The value in the Difference field is lower than the value in the Transaction Amount field, which indicates that a part of the payment can be applied to a related open customer, vendor, or bank account ledger entry. The remaining part of the payment can't be applied and must be reconciled manually or by posting it directly to an account."
- Caveats: This page is not the payment tolerance page and not the cash application page used in the other article.

### 1.7 Microsoft Learn, Business Central, "Review and apply payments manually after automatic application"

- Publisher: Microsoft
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-how-review-apply-payments-auto-application
- HTTP status: 200 (page shows "Last updated on 2026-11-16")
- Supports: a single payment cannot be split across customer accounts in one application, which is the multi-account payment problem; correcting automatic applications that went to the wrong entry; a human review step.
- Quotes:
  - "You can apply or reapply payments that were applied automatically to the wrong entry."
  - "You can only apply a payment to one account. If you want to split the application on multiple open entries, for example to apply a lump-sum payment, then the open entries must be for the same account."
  - "Business Central doesn't automatically handle gains-and-loss adjustments that are required due to currency conversions."
  - "If the payment was made with a discount after its due date, or the full amount was paid but a discount was granted, the amount won't be matched."
  - "The Payment Application page closes, and on the Payment Reconciliation Journal page, the value in the Match Confidence field is Accepted. Accepted indicates that you have reviewed or manually applied the payment."
- Caveats: The rule is specific to Business Central's Payment Reconciliation Journal.

### 1.8 Microsoft Learn, Business Central, "Apply payments automatically and reconciling bank accounts" (overview)

- Publisher: Microsoft
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-apply-payments-auto-reconcile-bank-accounts
- HTTP status: 200
- Quotes:
  - "Payments are applied to open customer or vendor ledger entries based on matches between payment text and entry information. You can review and change automatic applications before you post the journal."
  - "Resolve payments that can't be applied automatically to their related open ledger entries. For example because the amounts differ, or because a related ledger entry doesn't exist."
- Caveats: This is an overview page. Use it only for a supporting link.

### 1.9 Intuit QuickBooks Online Help, "Handle a customer credit or overpayment in QuickBooks Online"

- Publisher: Intuit
- URL: https://quickbooks.intuit.com/learn-support/en-us/help-article/customer-refunds-credits/handle-customer-credit-overpayment-quickbooks/L1Z4OZkKB_US_en_US
- HTTP status: curl failed to connect; read via WebFetch (succeeded)
- Supports: the options for an overpayment in a small-business ledger (apply, refund).
- Quotes (via WebFetch):
  - "If a customer overpays, you can apply the credit to an invoice, give a refund, or enter the extra payment as a tip."
  - "If a credit balance remains from the overpayment, you can apply it toward another open invoice by selecting it."
  - "If your customer overpaid you on accident, you can give them a refund."
  - Page stamp: "Updated 10/21/2026 05:02"
- Caveats: The text came through WebFetch, not the raw page. The "tip" option suits restaurants and services, not B2B, so leave it out of the article. This is not the bank-feed match window page.

### 1.10 SAP and Xero: not collected

- SAP was not attempted, for time. Do not describe SAP behavior in the article.
- Xero ("Record a customer overpayment", https://central.xero.com/s/article/Record-a-customer-overpayment) returned HTTP 200, but the page is rendered with JavaScript and had no readable content through curl or WebFetch. Do not cite it.

---

## 2. US unclaimed property treatment of credit balances and unidentified remittances

### 2.1 Revised Uniform Unclaimed Property Act (2016), with Prefatory Note and Comments

- Publisher: National Conference of Commissioners on Uniform State Laws (Uniform Law Commission). Copy hosted by the Maine Legislature.
- URL: https://legislature.maine.gov/doc/1519 (PDF, 121 pages; cover dated "December 5, 2016")
- HTTP status: 200
- Official ULC URL: https://www.uniformlaws.org/viewdocument/final-act-with-comments-147 redirects to a ULC login page (B2C sign-in), so it could not be read. The Maine copy is the full final text, with ULC copyright on the cover.
- Supports: the model definition of "property" includes credit balances, customer overpayments, credit memoranda and unidentified remittances; the Act did not adopt a business-to-business (B2B) exemption; 15 states had some form of statutory B2B exemption (as of 2016); model dormancy periods.
- Quotes:
  - Section 102(24): "(24) "Property" means tangible property described in Section 205 or a fixed and certain interest in intangible property held, issued, or owed in the course of a holder's business or by a government, governmental subdivision, agency, or instrumentality. The term: (A) includes all income from or increments to the property; (B) includes property referred to as or evidenced by: ... (ii) a credit balance, customer's overpayment, stored-value card, security deposit, refund, credit memorandum, unpaid wage, unused ticket for which the issuer has an obligation to provide a refund, mineral proceeds, or unidentified remittance;"
  - Prefatory Note: "The other context in which the issue arises is the "business to business" or "B2B" exemption, which excludes from property subject to the unclaimed property rules, credit balances, debts and other transactions of record between two businesses. Fifteen states have adopted some form of a statutory B2B exemption from their unclaimed property laws ..."
  - Prefatory Note: "A particular concern of businesses is the practice of examiners who use a statistical sample of a company's commercial accounts for a specified period of time to identify outstanding credit balances, then extrapolate the results back to a point in time ..."
  - Prefatory Note: "On the other side, administrators say that in their experience it is not that clear that businesses, even large businesses with sophisticated accounting systems, are always careful to keep track of credit balances and other obligations owed to them by businesses they regularly do business with."
  - Prefatory Note: "B2B provisions have not been incorporated into this act. However, states that have a B2B exemption will be able to keep it if they want to, and those who do not have or want a B2B exemption, will be free to leave it out without offending the goal of achieving substantial uniformity."
  - Legislative Note to Section 102: "Business-to-business: Fifteen states have some form of statutory exemption from "property" a right arising from transactions taking place in the course of a business-to-business relationship."
  - Section 201: "(13) property not specified in this section or Section 202 through [207][208], the earlier of three years after the owner first has a right to demand the property or the obligation to pay or distribute the property arises."
  - Section 201: "(6) money or a credit owed to a customer as a result of a retail business transaction,[other than in-store credit for returned merchandise,] three years after the obligation arose;"
- Caveats: This is a model act. It is not law in any state until enacted, and states change its text when they enact it. Do not present the model's three-year periods as binding. The "fifteen states" figure dates from 2016, so do not present it as a current count.

### 2.2 Delaware Code, Title 12, Chapter 11, Subchapter II (Delaware Unclaimed Property Law), §§ 1130 and 1133

- Publisher: State of Delaware, Delaware Code Online
- URL: https://delcode.delaware.gov/title12/c011/sc02/index.html
- HTTP status: 200
- Supports: Delaware's statutory definition of property expressly includes credit balances, customer overpayments, credit memoranda and unidentified remittances; Delaware states there is no B2B exemption; Delaware's dormancy period for unlisted property.
- Quotes:
  - § 1130(21): ""Property" means tangible property described in § 1134 of this title or a fixed and certain interest in intangible property held, issued, or owed in the course of a holder's business or by a government, governmental subdivision, agency, or instrumentality."
  - § 1130(21)b.2.: "A credit balance, customer's overpayment, gift card, stored-value card, security deposit, refund, credit memorandum, unpaid wage, unused ticket for which the issuer has an obligation to provide a refund, pari-mutuel ticket, mineral proceeds, or unidentified remittance."
  - § 1130(21)c.1.: ""Uninvoiced payables," as defined in this section. Nothing in this section shall be construed to create a business-to-business exemption of any kind regardless of whether a current business relationship exists between the holder and the owner."
  - § 1133 lead-in: "Subject to § 1136 of this title, property is presumed abandoned if it is unclaimed by the owner at the time specified for the following property:"
  - § 1133(6): "Money or credits owed to a customer as a result of a retail business transaction, 5 years after the obligation arose."
  - § 1133(17): "All other property not specified in this section or § 1134 of this title, the earlier of 5 years after the owner first has a right to demand the property or the obligation to pay or distribute the property arises."
- Caveats: The c.1 text excludes uninvoiced payables from "property"; the no-B2B-exemption sentence is attached to it. The code online carries a note referencing 84 Del. Laws, c. 368, so confirm the current text at publication. Which state's law applies depends on priority rules (owner's last known address, holder's state of incorporation, and so on). That is legal territory, so the article should say "consult counsel".

### 2.3 Delaware Department of State, Regulation 301, Abandoned or Unclaimed Property Voluntary Disclosure Agreement Program Regulations Relating to Estimation (archived)

- Publisher: State of Delaware (Administrative Code archive)
- URL: https://archive.regulations.delaware.gov/AdminCode/title12/300/301.shtml
- HTTP status: 200
- Supports: Delaware expects holders in its voluntary disclosure program to review aged A/R credit balances and to trace credits written or adjusted off customer accounts.
- Quote:
  - "2.3.4.2 As part of the Holder's self-review, it is expected that Holders will perform the following analysis of its Accounts Receivable a) an analysis of aged credit balances remaining on the company's books and records and b) an analysis to determine whether accounts receivable credits have been written off. For the former, Holders may review recent year end Accounts Receivable aging reports for Accounts Receivable credits aged 90 days or greater. For the latter, the Holder should conduct a credit tracing analysis of Accounts Receivable credit balances to test for any Accounts Receivable credits that may have been adjusted off of a customer's account."
- Caveats: This is an archived page; the header lists officials from around 2009 to 2010. It may be superseded (VDA administration later moved within Delaware), so present it only as a historical illustration of what examiners review. It does not set a current rule. The "90 days" is a review threshold in that program, not a dormancy period.

### 2.4 California State Controller's Office, "About Unclaimed Property"

- Publisher: California State Controller's Office
- URL: https://www.sco.ca.gov/upd_about_unclaimed_property.html
- HTTP status: 200
- Quotes:
  - "Unclaimed property is generally defined as any financial asset left inactive by its owner for a period of time, typically three years. California unclaimed property law does not include real estate."
  - "California law requires corporations, businesses, associations, financial institutions, and insurance companies (referred to as "holders") to annually report and deliver property to the State Controller's Office if there has been no activity on the account or contact with the owner for a specified period of time (generally three years)."
  - "California law requires all holders (corporations, businesses, associations, financial institutions, and insurance companies) of unclaimed property to attempt to contact owners before reporting their property to the State Controller's Office."
- Caveats: "Generally" and "typically" are the SCO's words, and this is a state agency summary, not the statute. California Code of Civil Procedure § 1513 could not be read (leginfo.legislature.ca.gov and Justia returned 403).

### 2.5 California State Controller's Office, "How to Reduce Your Unclaimed Property Liability" (PDF)

- Publisher: California State Controller's Office, Unclaimed Property Division
- URL: https://www.sco.ca.gov/Files-UPD/upd_reduce_UCP_liability.pdf
- HTTP status: 200
- Quotes:
  - "Nearly all businesses have unclaimed property such as uncashed payroll checks, vendor payments, overpayments, refunds, or inactive accounts."
  - "Maintain or reestablish contact with customers, vendors, and employees to avoid properties from becoming dormant."
  - "Send due diligence notices prior to the property exceeding the dormancy period and becoming reportable, as required by the Unclaimed Property Law (UPL)."
  - "Establish written procedures for managing unclaimed property and responding to owners of dormant accounts."
  - "Identify responsible personnel and plan for employee turnover."
- Caveats: The text was extracted from a two-column PDF; the quotes above are each from a single column and were reassembled in reading order.

### 2.6 Texas Property Code § 72.101 (secondary mirror only)

- Publisher of the mirror: texas.public.law. This is not the state site.
- URL: https://texas.public.law/statutes/tex._prop._code_section_72.101 (read via WebFetch)
- HTTP status: success via WebFetch. The official site, statutes.capitol.texas.gov (and the tcss.legis.texas.gov mirror), timed out.
- Short verbatim fragments (via WebFetch): "personal property is presumed abandoned if, for longer than three years:" and "the location of the owner of the property is unknown to the holder of the property."
- Caveats: Not a primary source, and the primary source was not reached. If Texas is mentioned, mark it "verify", or leave it out. Whether Texas defers reporting of balances owed to current customers was not verified; only a secondary BDO article covered it, and that article was not read.

### 2.7 New York: not verified

- The NY Office of the State Comptroller pages (general-corporations.pdf, handbook.pdf, /unclaimed-funds/reporters) returned 403 to both curl and WebFetch.
- The NY Senate page for APL § 1315 returned content via WebFetch, but subdivision 1 covers gift certificates; the subdivision that covers credit balances was not read.
- Do not state New York's credit-balance dormancy period or its B2B position in the article.

---

## 3. Remittance standards: why remittance goes missing or arrives separately

### 3.1 X12, "Transaction Sets" (820, 823, 824, 827)

- Publisher: X12 (ASC X12)
- URL: https://x12.org/products/transaction-sets
- HTTP status: 200
- Quotes:
  - "820 Payment Order/Remittance Advice" / "The transaction set can be used to make a payment, send a remittance advice, or make a payment and send a remittance advice."
  - "This transaction set can be an order to a financial institution to make a payment to a payee. It can also be a remittance advice identifying the detail needed to perform cash application to the payee's accounts receivable system. The remittance advice can go directly from payer to payee, through a financial institution, or through a third party agent."
  - "823 Lockbox" / "The transaction set can be used to transmit lockbox (incoming payments) information and totals from a bank or any other lockbox service provider to a company."
- Caveats: The key point for the article is that remittance can travel separately from the payment ("directly from payer to payee"), which is one reason a deposit can arrive with no remittance.

### 3.2 Nacha, ACH Guide for Developers, "ACH File Details"

- Publisher: Nacha (Payments Innovation Alliance site)
- URL: https://achdevguide.nacha.org/ach-file-details
- HTTP status: 200
- Quotes:
  - CCD: "A CCD entry can contain a single addenda record to relay payment-related information."
  - CTX: "A single or a recurring ACH credit or debit originated to a corporate account that supports up to 9,999 addenda records. They are commonly used in trading partner relationships because a full ANSI ASC X12 message or payment-related UN/EDIFACT information can be sent with the CTX entry."
  - Addenda field 3, "Payment Related Information", positions 04-83, length 80: "This is an optional freeform text field that will travel with the payment instruction to the RDFI. Please note that this information may or may not be displayed to the recipient, based on the bank's capabilities, and method of access (i.e., online banking, statement, etc.)"
- Caveats: This is a developer guide, not the Nacha Operating Rules. The "may or may not be displayed" sentence is the strongest primary support for "remittance sent but not seen by AR". This page covers SEC codes and addenda, not the general file-format page used in the other article; if that article cites this exact URL, choose one of the two.

### 3.3 Federal Reserve Financial Services, "Benefits of ISO 20022 — Explore now" (Fedwire Funds Service ISO 20022 Implementation Center)

- Publisher: Federal Reserve Financial Services (frbservices.org)
- URL: https://www.frbservices.org/resources/financial-services/wires/fedwire-funds-service-iso-20022-implementation-center/benefits-iso-20022-explore-now/
- HTTP status: 200
- Quotes:
  - "Supports a structured format for extended remittance information, which can improve straight-through processing for corporate business-to-business payments"
  - "Increases accuracy and straight-through processing and reduces operating costs for customers by helping ensure information can be carried from end to end of a funds transfer"
  - Listed example: "Improving extended remittance information capabilities"
- Caveats: Use "can improve", not "will". The page also links "Fedwire Funds Service Completes ISO 20022 Migration", but that article was not opened, so do not state a migration date from this evidence.

---

## 4. Internal control, segregation of duties and refund fraud

### 4.1 GAO, Standards for Internal Control in the Federal Government (GAO-25-107721, the "Green Book", 2025 revision)

- Publisher: U.S. Government Accountability Office
- Product page: https://www.gao.gov/products/gao-25-107721 (via WebFetch: published May 15, 2025; it supersedes GAO-14-704G and is effective beginning fiscal year 2026)
- PDF: https://www.gao.gov/assets/gao-25-107721.pdf. curl returned 403; the PDF was retrieved through WebFetch and its text extracted locally with pdftotext.
- Quotes:
  - p. 72, examples of control activities: "Segregation of duties - Management divides or segregates key duties and responsibilities among different people to reduce the risk of error, misuse, or fraud. This includes separating the responsibilities for authorizing transactions, processing and recording them, reviewing the transactions, and handling any related assets so that no one individual controls all key aspects of a transaction or event."
  - 10.21: "Management considers segregation of duties in designing control activities so that incompatible duties are segregated. Where such segregation is not practical, management designs alternative control activities to mitigate the risk."
  - 10.22: "Segregation of duties helps prevent fraud, waste, and abuse in the internal control system. Management considers the need to separate control activities related to authority, custody, and accounting of operations to achieve adequate segregation of duties within the entity's business processes."
  - 10.23: "If segregation of duties is not practical within a business process because of limited personnel or other factors, management designs alternative control activities to mitigate the risk of fraud, waste, or abuse in the business process."
  - Appendix II (p. 101): "For example, personnel may perform a control activity to reconcile inventory, which identifies, investigates, and resolves individual discrepancies."
  - OV4.20: "The Green Book may be applied as a framework for an internal control system by federal entities outside the executive branch and by nonfederal entities, such as state, local, and quasi-governmental entities and nonprofit organizations."
- Caveats: The Green Book is written for federal entities. For private companies, cite it as an authoritative public statement of the principle, not as a requirement. COSO was not checked (its full framework is not freely readable).

### 4.2 FBI IC3 Public Service Announcement I-091124-PSA, "Business Email Compromise: The $55 Billion Scam" (September 11, 2024)

- Publisher: FBI Internet Crime Complaint Center
- URL: https://www.ic3.gov/PSA/2024/PSA240911
- HTTP status: 200
- Quotes:
  - "Business Email Compromise/Email Account Compromise (BEC) is a sophisticated scam that targets both businesses and individuals who perform legitimate transfer-of-funds requests."
  - "Use secondary channels and/or two-factor authentication to verify requests for changes in account information."
  - "If you discover a fraudulent transfer, time is of the essence. Immediately contact your financial institution and request a recall of the funds along with any necessary indemnification documents."
  - Statistic, which may be quoted only with exact attribution: "Domestic and international exposed dollar loss: $55,499,915,582" (October 2013 to December 2023, per IC3).
- Caveats: The PSA is about BEC in general. It does not say anything specific about refunds of customer overpayments. The article can apply its verify-account-changes guidance to refund requests, but must not claim IC3 says overpayment refunds are a known BEC vector.

### 4.3 FTC Consumer Alert, "Fake check scams and your small business"

- Publisher: Federal Trade Commission
- URL: https://consumer.ftc.gov/consumer-alerts/2020/09/fake-check-scams-your-small-business
- HTTP status: 404 to curl (blocked as a bot); read via WebFetch
- Quote (via WebFetch): "But what if you're a small business owner and someone "overpays" you and asks you to refund the balance?" The article says this is a fake check scam.
- Metadata (via WebFetch): author Traci Armani, FTC Division of Consumer & Business Education; page dated July 6, 2022.
- Caveats: Only one sentence was quoted verbatim, through WebFetch extraction. Before publishing, verify it in a browser, or paraphrase and link.

---

## 5. Public-company filings (SEC EDGAR)

EDGAR full-text search for "unapplied cash" in 10-K forms (2020 to 2026) returned 64 hits (https://efts.sec.gov/LATEST/search-index?q=%22unapplied%20cash%22&forms=10-K&dateRange=custom&startdt=2020-01-01&enddt=2026-12-23). Many of the hits are credit-agreement exhibits.

### 5.1 OrthoPediatrics Corp., Form 10-K for FY2025 (filed 2026-03-04)

- URL: https://www.sec.gov/Archives/edgar/data/1425450/000142545026000013/kids-20251231.htm
- HTTP status: 200
- Quotes:
  - "Payments of accounts receivable are applied to the specific invoices identified on the customer's remittance advice or, if unspecified, to the customer's account as an unapplied credit."
  - "For O&P clinic goods and services, accounts receivables are adjusted for unapplied cash and estimated allowances for implicit price concessions (like disallowed revenue and patient non-payments)."
- Caveats: These are one company's accounting policy, used here to show real-world policy language. They are not a norm.

### 5.2 Hanger, Inc., Form 10-K for FY2021 (filed 2022-02-28)

- URL: https://www.sec.gov/Archives/edgar/data/722723/000072272322000006/hngr-20211231.htm
- HTTP status: 200
- Quote: "The Patient Care segment's accounts receivables are recorded net of unapplied cash and estimated implicit price concessions, such as payor disallowances and patient non-payments, as described in the revenue recognition accounting policy above."
- Caveats: Healthcare segment. Hanger has since been taken private.

### 5.3 Hayward Holdings, Inc., Exhibit 10.9 to the 10-K filed 2023-02-28, Amendment No. 3 to ABL Credit Agreement (dated October 7, 2022)

- URL: https://www.sec.gov/Archives/edgar/data/1834622/000183462223000017/exhibit109-ablcreditxagree.htm
- HTTP status: 200
- Quote: "In determining the amount to be included, North American Eligible Accounts shall be calculated net of customer deposits and unapplied cash and shall be reduced by, without duplication, the amount of all discounts, claims, credits or credits pending, ..."
- Caveats: This shows that at least one asset-based lending agreement nets unapplied cash out of eligible receivables. Say "some lenders" or "for example", and do not generalize to all borrowing-base agreements.

### 5.4 BlackLine, Inc., Form 10-K for FY2025 (filed 2026-02-26): vendor claim, do not use as evidence

- URL: https://www.sec.gov/Archives/edgar/data/1666134/000162828026011915/bl-20251231.htm (HTTP 200)
- Text: "Cash Application transforms the order-to-cash process by significantly reducing the time it takes to apply cash receipts to open invoices, resulting in significant reductions in unapplied cash."
- Caveat: This is a vendor's description of its own product. It is not independent evidence and gives no figure. Do not cite it as proof that automation reduces unapplied cash.

---

## Claims the article must NOT make (no primary source)

- Any statistic on how much unapplied cash companies carry: share of receivables, dollar amounts, "X% of payments arrive without remittance", and similar.
- Any statistic on resolution time, days to clear, match rates, auto-match percentages, straight-through processing rates, cost per exception, FTE savings or DSO impact.
- That automation "eliminates", or reduces by any amount, unapplied cash. The BlackLine 10-K text is a vendor self-description, not evidence.
- Any specific dormancy period, except Delaware's statute as quoted (5 years for "all other property" and for retail customer credits) or the RUUPA model text, labelled as a model act and not law. Do not state California's period beyond the SCO's own "generally three years" wording, attributed to the SCO. Do not state any New York or Texas period as fact.
- That B2B credit balances are exempt, or not exempt, in any state other than Delaware (quoted). Do not give a current count of states with B2B exemptions; the "fifteen states" figure is from the 2016 ULC text.
- Which state a holder must report to (priority rules), how to run a voluntary disclosure agreement, or whether a given balance is reportable. These are legal advice; tell readers to consult unclaimed property counsel or their state administrator.
- That writing a credit balance off to income ends the obligation. The Delaware regulation shows examiners trace credits adjusted off customer accounts, so say only that write-offs may be reviewed.
- That the GAO Green Book or COSO legally binds private companies.
- That IC3 or the FTC specifically identifies refunds of B2B customer overpayments as a common fraud pattern. IC3 covers BEC and account-change verification in general; the FTC covers small-business "overpayment, refund the balance" fake check scams.
- How SAP, Xero, Sage or any other ERP not quoted above behaves.
- Any claim that remittance information is "always" or "usually" missing. Sources only say that remittance can travel separately (X12 820) and that ACH addenda "may or may not be displayed" (Nacha).
- Any statement that an AI or automation tool should post, apply, write off or refund without human approval. The sources support approval limits (Oracle write-off approval limits) and segregation of duties (GAO).

## Sources that failed to load (content not described)

- https://www.gao.gov/assets/gao-14-704g.pdf: 403 to curl (superseded 2014 edition; the 2025 edition was used instead)
- https://www.uniformlaws.org/viewdocument/final-act-with-comments-147: redirects to the ULC sign-in page
- https://dspace.njstatelib.org/bitstreams/ee6c9832-6a4f-4ee2-ab77-59bb22d8aee1/download: CrowdSec bot challenge
- https://law.justia.com/codes/illinois/2017/chapter-765/act-765-ilcs-1026/article-1/: 403
- https://le.utah.gov/xcode/Title67/Chapter4A/C67-4a-P1_2017050920170509.pdf and https://le.utah.gov/xcode/Title67/Chapter4A/67-4a-S102.html: connection failed
- https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CCP&sectionNum=1513: 403
- https://law.justia.com/codes/california/code-ccp/part-3/title-10/chapter-7/article-2/section-1513/: 403
- https://www.osc.ny.gov/files/unclaimed-funds/reporters/pdf/general-corporations.pdf: 403 (curl and WebFetch)
- https://www.osc.ny.gov/files/unclaimed-funds/reporters/pdf/handbook.pdf: 403
- https://www.osc.ny.gov/unclaimed-funds/reporters: 403
- https://statutes.capitol.texas.gov/Docs/PR/htm/PR.72.htm and https://tcss.legis.texas.gov/resources/PR/htm/PR.72.htm: timed out
- https://comptroller.texas.gov/programs/unclaimed/glossary.php: 404
- https://consumer.ftc.gov/articles/refund-and-recovery-scams: 404 to curl (not retried)
- https://app.frbservices.org/assets/financial-services/ach/fedpayments-reporter-fundamentals.pdf: 404
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/settle-partial-payment-multiple-invoices: 404 (guessed URL)
- https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N1094011.html: 404 (guessed URL)
- https://central.xero.com/s/article/Record-a-customer-overpayment: 200, but rendered with JavaScript and no readable content
- https://www.nysenate.gov/legislation/laws/ABP/1315: loaded via WebFetch, but the relevant subdivision was not read, so it is not used
