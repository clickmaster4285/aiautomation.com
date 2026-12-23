# 06 Evidence: B2B Credit Hold Management Automation

Article: "B2B Credit Hold Management Automation: From Blocked Sales Order to Controlled Release"
Date checked for every source: 2026-12-23
Fetch method: curl over IPv4 with a browser user agent (sec.gov used the declared agent "SourceCheck research@example.com"), or WebFetch where noted. No personal information was sent.
Quote rule: every quote below is verbatim text read in full in the fetched page. Line breaks in the source HTML were collapsed to single spaces. Nothing was paraphrased inside quotation marks.

---

## A. ERP documentation on sales order credit holds

### A1. Microsoft Dynamics 365 Finance: Credit holds for sales orders

- Publisher: Microsoft (Microsoft Learn)
- URL: https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-sales-order-credit-holds
- HTTP status: 200
- Page metadata: ms.date 2026-04-01; footer "Last updated on 2026-04-01"
- Note: a sibling article already cites this URL. It is the only Microsoft page that documents the hold list, release, rejection, auto-release, approval workflow and forced holds, so it is used again here for those sections. The setup and FAQ pages (A2, A3) are the new Microsoft sources.

What it supports: why orders are held (blocking rules); the central hold list; the blocking reason on each order; release with a release reason and review date; release with posting or without posting; rejection; automatic re-evaluation ("Evaluate for release"); approval workflow for release; forced holds that cannot be auto-released; scope limits.

Quotes:

1. "When a customer initiates a sales transaction, the system reviews the information on the sales order against a set of blocking rules. Those rules guide the decision of whether or not to extend credit to the customer and allow the sale to move forward."
2. "The Credit management hold list displays all sales orders placed on hold and the holds removed when the credit issues have been mitigated."
3. "Sales orders from all legal entities are sent to the same credit management hold list, providing a centralized view of all transactions that require attention. Users see information for the legal entities that they have access to."
4. Hold reasons listed under "You can place a sales order in the hold list for the following reasons:":
   - "The customer has an invoice that is overdue for a specified number of days."
   - "The order has a specific account status."
   - "The order has specific terms of payment."
   - "The customer has an expired credit limit."
   - "The customer has an overdue amount and has used a specified percentage of its credit limit."
   - "The sales order exceeds a certain amount."
   - "The customer exceeds a certain percentage of its credit limit."
   - "The payment terms differ from the default payment terms for the customer."
   - "The settlement discounts differ from the default settlement discount for the customer."
5. "The blocking reason displays for each sales order in the hold list. If there's more than one reason for the hold, the reason displays Multiple."
6. "After you address the reasons for the hold, you can release the sales orders for further processing."
7. "Select a Release reason for the order that you selected for release."
8. "Enter the Review date for each order that you selected for release."
9. "With posting - This option removes the hold and posts the document using the same posting process used when it was placed on hold. For example, if the sales order confirmation was placed on hold, the sales order confirmation would be completed after the release."
10. "Without posting - This option removes the hold without doing any further processing. The sales order can be manually posted."
11. "The order is removed from the hold list, and the sales order header updates to show that the order was rejected."
12. "Some reasons for the holds may changes over time if the sales order remains in the hold list for a period of time. For example, a customer may pay their bill, freeing up their credit limit." (sic: "may changes" is in the source)
13. "Use the Evaluate for release menu to review the sales orders in the hold list and automatically release them if the reason for the hold is resolved."
14. "If all of the blocking reasons are cleared, then Ready to release is added to the list of blocking reasons. The sales order can be automatically released."
15. "Create Credit management workflows to control the release of credit holds. After you set up the workflow by using the Credit management > Setup > Credit management workflows page, the orders marked for release or rejection go to workflow where they must be approved first before they're released or rejected."
16. "If there's a failure in the release process, recall the sales order from workflow, fix the issue that caused the failure, and submit the order to workflow again."
17. "For example, a credit manager may be notified of a non-credit related issue with the customer and decide to manually put orders on hold immediately until the issue is cleared up. You can manually force a sales order to be on hold."
18. "Sales orders that have a forced hold reason can't be released automatically. If the sales order was forced on hold and you use a process that automatically releases sales orders, the sales order shows as Ready to release and remains in the hold list. Use the Release menu to release the order."
19. "You can't process sales orders that are on forced hold by using workflow."
20. "Credit management can only be used currently for sales orders. Free text invoices, point of sales orders and call center orders will use the temporary credit limits and insurance/guarantees that are added to adjust the credit limit. They won't use the blocking rules and they won't be placed in the hold list if there is an issue with the credit limit."
21. "Go to Credit and collections > Setup > Credit management setup > Credit management reasons in each legal entity where the credit hold is released to set up Release reason codes."

Caveats: Dynamics 365 Finance / Supply Chain Management only. Menu paths and behavior are version-dependent (the page cites 10.0.21 and 10.0.35 changes). Do not generalize to Business Central or other ERPs.

### A2. Microsoft Dynamics 365 Finance: Credit management parameters setup

- Publisher: Microsoft (Microsoft Learn)
- URL: https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-credit-mgmt-setup
- HTTP status: 200
- Page metadata: ms.date 2026-04-13; footer "Last updated on 2026-04-15"

What it supports: re-check of blocking rules after release; default release reasons for automatic and modified-order releases; checkpoints (which posting steps run credit rules); grace days; an order released and re-processed can be held again; warehouse load behavior during a hold; manual credit-limit editing control.

Quotes:

1. "Set the Skip credit management blocking rules after order hold is released option to No to require that the posting rules be checked again when sales orders are released from the credit management hold list."
2. "In the Reasons for canceled orders field, select the release reason that the system uses by default when a sales order that was on credit management hold is canceled."
3. "In the Reason for releasing modified orders field, select the release reason that the system uses by default when modified orders are automatically released from credit management hold."
4. "In the Reason to release automatically field, select the release reason that the system uses by default when sales orders are automatically released."
5. "In the Automatically release field, select Without posting to release the hold on an order. You must manually run the process that put the order on hold. Select With posting to post the order by using the same posting process that was run when the sales order was put on hold."
6. "Set the Remove blocked load lines option to No to leave sales order lines on the load when a sales order is on credit hold. The load can't be processed while the sales order is on hold. Set the option to Yes to remove sales order lines from the load when a sales order is on credit hold. The load can then be processed."
7. "The Credit management checkpoint FastTab identifies the document posting processes that include processing of credit management rules."
8. "If you don't specify the number of grace days, the credit rules will be checked at every posting step that is set up to run credit management rules. If you release the sales order without posting and then run the same order processing step again, the credit rules will be checked again. For example, an order is put on hold after a confirmation, and you release it either with or without posting. In this case, the order will be put on hold again if you confirm it again. Use grace days if the order should move on to the next processing step without being held again."
9. "Grace days are applied after the sales order is released from a credit hold. Grace days aren't used when a sales order is initially checked."
10. "Set the Allow manual editing of credit limits option to No to prevent users from editing credit limits on the Customer page. If you set this option to No, you can only change a customer's credit limit by posting credit limit adjustment transactions."

Caveats: Dynamics 365 Finance / SCM only. The page says "As of Microsoft Dynamics 365 Finance 10.0.43, the Credit management feature is a parameter in Accounts receivable parameters". Settings are configuration choices, not defaults to assume.

### A3. Microsoft Dynamics 365 Finance: Credit limit holds FAQ

- Publisher: Microsoft (Microsoft Learn)
- URL: https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/credit-hold-faq
- HTTP status: 200
- Page metadata: ms.date 2026-07-30; footer "Last updated on 2026-08-04"

What it supports: a warning message is not the same as a credit hold; how to confirm an order is actually on hold (verification signal); 0.00 credit limit meaning; intercompany exclusion.

Quotes:

1. "I'm receiving a warning or error message on a sales order. However, the sales order isn't on credit hold, and I don't see it in the Credit management hold list" (FAQ heading)
2. "You can't suppress these warning or error messages because they're the same messages that are used with free text invoices. They appear regardless of whether Credit management is enabled or disabled. However, when Credit management is enabled, you can ignore them."
3. "When you send a sales order to the Credit management hold list, Message details shows the following posting message: Order has been sent to credit management"
4. "The order appears in the Credit management hold list at Credit and collections > Credit management hold list > All credit holds or Open credit holds."
5. "When you enable Credit management, a credit limit of 0.00 indicates that the customer has no credit."
6. "A credit limit of 0.00 indicates unlimited credit only when Credit management is disabled."
7. "If you enable the Intercompany sales order exclusion from credit management feature, the blocking rules for the legal entity of the intercompany sales order are skipped."
8. "Blocking rules and credit management checkpoints are required to check the customer credit limit on a sales order."

Caveats: Dynamics 365 Finance only.

### A4. Microsoft Dynamics 365 Business Central: Register new customers (Manage credit limits)

- Publisher: Microsoft (Microsoft Learn)
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-register-new-customers
- HTTP status: 200
- Page metadata: ms.date 2026-11-16

What it supports: in Business Central the standard credit limit check produces warnings, not a hold; posting is still possible. Useful to show that "credit hold" means different things per ERP.

Quotes:

1. "Credit limits, balance amounts, and payment terms make it possible for Business Central to issue a credit and an overdue balance warning when you enter a sales order."
2. "The Credit Limit field on a customer card specifies the maximum amount you allow the customer to exceed the payment balance before warnings are issued. When you enter information in journals, quotes, orders, and invoices, Business Central tests the header and lines to determine whether the document exceeds the credit limit."
3. "You can post even if the credit limit exceeds. A blank field means there's no credit limit for this customer."
4. Credit Warnings options (Sales & Receivables Setup): "Both Warnings", "Credit Limit", "Overdue Balance", "No Warning". "No Warning" is described as: "No credit warnings are shown regarding the customer's status."

Caveats: standard Business Central behavior only; extensions or partner apps may add hard holds. Do not claim Business Central has a native credit hold list.

### A5. Microsoft Dynamics 365 Business Central: Block customers

- Publisher: Microsoft (Microsoft Learn)
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-how-block-customers
- HTTP status: 200
- Page metadata: ms.date 2026-11-16

What it supports: account-level block (Blocked field) values and their effect on orders, shipments, invoices and payments.

Quotes:

1. "You can block a customer, for example because of insolvency, so that the customer can't be added to sales documents or so that no transactions can be posted for the customer."
2. "Ship" : "New orders and new shipments can't be created for this customer. Existing shipments not yet invoiced can be invoiced."
3. "Invoice" : "New orders, new shipments, and new invoices can't be created for this customer. Existing shipments not yet invoiced can't be invoiced. You can still send reminders and finance charge memos to the customer."
4. "All" : "No transaction is allowed for this customer, including payments."
5. "Blank" : "Transactions are allowed for this customer."

Caveats: this is a customer-level block, not a per-order credit hold.

### A6. Oracle Fusion Cloud Order Management: Release Holds for Order Lines That Fail Credit Check (26A)

- Publisher: Oracle (docs.oracle.com, Using Order Management)
- URL: https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/fauom/release-holds-for-order-lines-that-fail-credit-check.html
- HTTP status: 200

What it supports: hold is placed at line level on credit check failure; release resumes processing; credit check reruns on release and can re-hold.

Quotes:

1. "If an order line fails credit check, then Order Management places the order line on hold. You can release the hold so the sales order can continue processing."
2. "You can also periodically use Release Holds to determine whether the credit that's currently available covers the purchase price of the order lines."
3. "Order Management releases the hold and resumes processing the sales order. It also runs credit check again. If credit check fails, then Order Management places the order on hold again."

Caveats: Oracle Fusion Cloud SCM release 26A. Navigation differs by release. Not Oracle E-Business Suite.

### A7. Oracle Fusion Cloud Order Management: Control Who Can Release Credit Check Hold (26A)

- Publisher: Oracle (docs.oracle.com, Implementing Order Management)
- URL: https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/faiom/control-who-can-release-credit-check-hold.html
- HTTP status: 200

What it supports: release authority must be configured; the predefined behavior lets any user release; restricting release to a role; release is verified by a status change.

Quotes:

1. "Set up a hold code to control who can release a hold on a credit check."
2. "Oracle Order Management comes predefined to allow any user to release a credit check hold in the Order Management work area. In this example, assume you must allow only the Order Manager to release the hold."
3. "Notice that you can set the values and release the hold, and any role can release the hold."
4. "Go to the Setup and Maintenance work area, then go to the Manage Hold Codes task."
5. "Verify that you can't set the Hold Name attribute, and can't release the hold." (test step signed in as Order Entry Specialist)
6. "Notice that Order Management changes the Status attribute on the order line from Not Started to Scheduled. If the status doesn't change, wait a moment, then try again."

Caveats: Oracle Fusion Cloud only. The Order Manager role restriction is Oracle's worked example, not a recommendation for any specific business.

### A8. Oracle Fusion Cloud Order Management: Guidelines for Setting Up Credit Check (25D)

- Publisher: Oracle (docs.oracle.com, Implementing Order Management)
- URL: https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/faiom/guidelines-for-setting-up-credit-check.html
- HTTP status: 200

What it supports: when credit is checked; routing to a credit analyst; the "Credit Review Pending" status; limits on editing held lines; manual release does not consume available credit without case folders; re-check before shipping.

Quotes:

1. "Don't submit the sales order to order fulfillment. Instead, set the status to Credit Review Pending, and route the sales order to a credit analyst to do credit check."
2. "Order Entry Specialist can't modify attributes that affect credit while the order line is on credit check hold."
3. "Order Entry Specialist can only cancel the line."
4. "Save the sales order in Processing status, place a hold on each order line that fails credit check, then send order lines that aren't on hold to fulfillment."
5. "You must release credit check hold so fulfillment can continue, even if you must manually release the hold."
6. "Manually releasing the hold in the Order Management work area doesn't automatically reduce the available credit limit. If you need to reduce the credit limit when you manually release a hold, then you must enable case folders in Credit Management."
7. "Manually release the credit check hold. To make sure you don't ship a line that fails credit check, add another orchestration process step that does credit check. Add it after the scheduling step."
8. "Your fulfillment cycles run for a long time. For example, run credit check immediately before shipping to make sure credit authorization hasn't expired while process the sales order through fulfillment." (sic)

Caveats: release 25D page (latest checked guidance page); Oracle Fusion only.

### A9. Oracle NetSuite: Managing Customer Credit Limits and Holds

- Publisher: Oracle NetSuite (NetSuite Applications Suite online help)
- URL: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N1080144.html
- HTTP status: 200

What it supports: customer-level Hold field (Auto, On, Off); circumstances that create a hold; manual hold must be manually released.

Quotes:

1. "If a customer is delinquent on payments or reaches a pre-set credit limit, NetSuite can restrict the entry of new sales transactions on credit. The customer's restricted on new orders until they pay the invoices due, or you manually release the hold."
2. "Credit limit reached - When the customer's preset credit limit is exceeded, the credit hold is applied automatically. The customer must settle one or more outstanding invoices to reduce the balance due and release the credit hold."
3. "Delinquent payments - A payment is delinquent when a customer's Overdue Balance has exceeded the grace period in the Days Overdue for Warning/Hold accounting preference."
4. "Credit hold applied manually - The Hold field on the customer record is set to On. NetSuite ignores the assigned credit limit. You're restricted from placing an order for the customer even if the credit limit hasn't been reached. You must release a manual credit hold to permit the customer to create orders."
5. "Auto - Credit warnings and blocks are applied according to the customer's credit limit and the Credit Limit Handling accounting preference."
6. "This is the default option for new customer records." (refers to Auto)
7. "On - Puts the customer on hold and stops them from buying on credit regardless of the Credit Limit value and customer balance. This option is sometimes called a manual credit hold."
8. "Off - Disables credit limits and credit holds for the customer. NetSuite ignores the customer's Credit Limit, and the customer can purchase goods of any value on credit."
9. "The credit limit you set for a customer doesn't include any of the customer's subcustomers."

Caveats: NetSuite holds are at the customer level and restrict new transaction entry; this is different from a per-order hold list. Setting Hold to Off disables the control entirely, so an automation must never set it as a "release" shortcut.

### A10. Oracle NetSuite: Credit Limit Preferences

- Publisher: Oracle NetSuite (online help)
- URL: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/bridgehead_4490498729.html
- HTTP status: 200

What it supports: Ignore / Warn Only / Enforce Holds; open orders in exposure; who can change preferences; user override risk; manual removal by a manager.

Quotes:

1. "Ignore - Ignores the credit limit and proceed with the transaction."
2. "Warn Only - Shows a warning when the new sales order or invoice puts the customer at or above their credit limit. The person entering the transaction must choose whether to continue with the transaction or cancel it. Note that the warning is not displayed while the invoice is in the Pending Approval state."
3. "Enforce Holds - Blocks the entry of a sales order or invoice that puts a customer at or above their credit limit."
4. "This preference does not affect the entry of opportunities, estimates, or cash sales."
5. "Check this box to include orders that are entered but not yet billed when you make credit limit calculations. This ensures that customers don't place orders over their credit limit. Unbilled orders are included whether they're approved or not. Closed and cancelled orders aren't included in these calculations." (Customer Credit Limit Includes Orders)
6. "To set accounting preferences, you need a user role with the Accounting Preferences setup permission."
7. "An administrator can allow overrides of the Customer Credit Limit Handling preference."
8. "A credit hold is removed after the customer makes the appropriate payments. However, a manager can remove a credit hold manually on the customer record."

Caveats: if overrides are allowed, individual users can set their own handling preference; flag this as a control consideration, not as a known defect.

### A11. Oracle NetSuite: Defining Conditions for Customer Credit Hold Field (SuiteFlow)

- Publisher: Oracle NetSuite (online help, SuiteFlow reference)
- URL: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_4103800262.html
- HTTP status: 200

What it supports: automation can read hold status; the Hold field is derived from two stored fields (useful for integration design and verification).

Quotes:

1. "You can define a workflow condition based on whether customers have credit holds placed on their accounts. The Hold field on the Financial subtab of a Customer record indicates the hold status."
2. "The Hold field does not directly exist in the NetSuite database. Instead, it is a combination of two fields: creditholdoverride and manualcredithold."
3. Mapping table on the page: Auto = creditholdoverride F, manualcredithold F; On = F, T; Off = T, F.

Caveats: technical; cite lightly in the article.

### A12. SAP S/4HANA Cloud Public Edition: KBA 3743394 (DCD stays blocked after credit data change)

- Publisher: SAP (SAP Knowledge Base Article, marked "Public")
- URL: https://userapps.support.sap.com/sap/support/knowledge/en/3743394
- HTTP status: 200

What it supports: a documented credit decision (DCD) controls approval; master-data changes do not re-evaluate an existing block; release is an explicit action.

Quotes:

1. "“Order blocked for delivery as a result of credit check”" (error text in Symptom)
2. "A Documented Credit Decision (DCD) exists for the sales order and is in Blocked status."
3. "It becomes the controlling object for credit approval"
4. "The system does not automatically re-evaluate or remove the DCD when credit master data changes"
5. "Changes to credit limit, exposure, or credit segment assignment do not retroactively update existing DCDs"
6. "The sales order will be unblocked once the DCD is released."

Caveats: S/4HANA Cloud Public Edition only. A support article describing a symptom and resolution, not a product guide. help.sap.com product documentation was not read (see failures).

### A13. SAP S/4HANA Cloud Public Edition: KBA 3637872 (Recheck in Manage Documented Credit Decisions)

- Publisher: SAP (KBA, "Public")
- URL: https://userapps.support.sap.com/sap/support/knowledge/en/3637872
- HTTP status: 200

Quotes:

1. "The Sales document will not be unlocked automatically: the credit check is triggered only once when creating Sales documents. It does not automatically re-trigger when adjusting the threshold."
2. "This can be achieved by using the \"Recheck\" functionality in the app \"Manage Documented Credit Decisions\" to initiate the credit check again."

Caveats: as A12.

### A14. SAP S/4HANA Cloud Public Edition: KBA 3785271 (No authorization to release DCD)

- Publisher: SAP (KBA, "Public")
- URL: https://userapps.support.sap.com/sap/support/knowledge/en/3785271
- HTTP status: 200

What it supports: release is authorization-controlled; release attempts can fail; the integration/automation must handle refusals rather than assume success.

Quotes:

1. "When attempting to release a blocked sales order in the app Manage Documented Credit Decisions, the following error message appears: \"No authorization to change documented credit decisions.\"."
2. "The user lacks the updated authorization catalog required for managing Documented Credit Decisions (DCDs) under the activated feature set."

Caveats: version-specific (CE2608 app deprecation). Use only to illustrate that release is an authorized action that can be refused.

### A15. SAP S/4HANA Cloud Public Edition: KBA 3734320 ("Object could not be locked" on release)

- Publisher: SAP (KBA, "Public")
- URL: https://userapps.support.sap.com/sap/support/knowledge/en/3734320
- HTTP status: 200

Quotes:

1. "When releasing a sales order via the Manage Documented Credit Decisions app, the system shows the error: \"Object could not be locked\"."

Caveats: supports only "a release attempt can return an error, so confirm the release in the ERP". Cause is role changes after upgrade.

### A16. SAP S/4HANA Cloud Public Edition: KBA 3594344 (Credit Analyst blank in DCD app)

- Publisher: SAP (KBA, "Public")
- URL: https://userapps.support.sap.com/sap/support/knowledge/en/3594344
- HTTP status: 200

Quotes:

1. "After creating a sales order, the \"Manage Documented Credit Decisions\" app shows a blank Credit Analyst, despite having one assigned in the \"Manage Credit Accounts\" app."

Caveats: supports only that DCDs carry an assigned credit analyst who can be missing; minor.

---

## B. Idempotency and retries for API updates

### B1. AWS Builders' Library: Making retries safe with idempotent APIs

- Publisher: Amazon Web Services (Amazon Builders' Library), author Malcolm Featonby
- URL: https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/
- HTTP status: 200

Quotes:

1. "An idempotent operation is one where a request can be retransmitted or retried with no additional side effects, a property that is very beneficial in distributed systems."
2. "At Amazon, our preferred approach is to incorporate a unique caller-provided client request identifier into our API contract. Requests from the same caller with the same client request identifier can be considered duplicate requests and can be dealt with accordingly."
3. "It also has the benefit of making that intent readily auditable because the unique identifier is present in logs like AWS CloudTrail."
4. "Take the situation where we receive a unique client request token that we have seen before, but there is a parameter combination that is different from the earlier request. We find that it is safest to assume that the customer intended a different outcome, and that this might not be the same request."

Caveats: engineering guidance from AWS about AWS APIs; ERP APIs may not support client request identifiers, so the automation layer may need its own deduplication key and a read-back check.

### B2. Microsoft Azure Architecture Center: Retry pattern

- Publisher: Microsoft (Microsoft Learn)
- URL: https://learn.microsoft.com/en-us/azure/architecture/patterns/retry
- HTTP status: 200
- Page metadata: ms.date 2024-07-18

Quotes:

1. "Consider whether the operation is idempotent. If so, it's inherently safe to retry. Otherwise, retries could cause the operation to be executed more than once, with unintended side effects. For example, a service might receive the request, process the request successfully, but fail to send a response. At that point, the retry logic might re-send the request, assuming that the first request wasn't received."
2. "Cancel. If the fault indicates that the failure isn't transient or is unlikely to be successful if repeated, the application should cancel the operation and report an exception."
3. "For handling failures that aren't due to transient faults, such as internal exceptions caused by errors in the business logic of an application." (listed under when the pattern might not be suitable)
4. "When processing commands that change business data, be aware that retries can result in the action being performed twice, which could be problematic if that action is something like charging a customer's credit card."

Caveats: general cloud pattern. Supports: do not blindly retry a release; a refused release (authorization, business rule) is not a transient fault.

### B3. Stripe API reference: Idempotent requests

- Publisher: Stripe
- URL: https://docs.stripe.com/api/idempotent_requests
- HTTP status: 200

Quotes:

1. "The API supports idempotency for safely retrying requests without accidentally performing the same operation twice. When creating or updating an object, use an idempotency key. Then, if a connection error occurs, you can safely repeat the request without risk of creating a second object or performing the update twice."
2. "Avoid using sensitive data (for example, email addresses or personal identifiers) as idempotency keys."

Caveats: Stripe-specific; use as an example of the idempotency-key pattern only.

---

## C. Segregation of duties and authorization (GAO Green Book 2025)

### C1. GAO, Standards for Internal Control in the Federal Government (GAO-25-107721)

- Publisher: U.S. Government Accountability Office
- Product page: https://www.gao.gov/products/gao-25-107721 (curl returned HTTP 403; read via WebFetch; page states "Published May 15, 2025")
- PDF: https://www.gao.gov/assets/gao-25-107721.pdf (curl returned HTTP 403; downloaded via WebFetch, 3.7 MB, text extracted with pdftotext and read in full for the passages below)

Quotes:

1. Principle 10, para 10.01 (page 62 section): "Management should design control activities to mitigate risks to achieving the entity's objectives to acceptable levels."
2. Para 10.21 (page 73): "Management considers segregation of duties in designing control activities so that incompatible duties are segregated. Where such segregation is not practical, management designs alternative control activities to mitigate the risk."
3. Para 10.22 (page 73): "Segregation of duties helps prevent fraud, waste, and abuse in the internal control system. Management considers the need to separate control activities related to authority, custody, and accounting of operations to achieve adequate segregation of duties within the entity's business processes. Segregation of duties can mitigate the risk of management override. Management override circumvents existing control activities and increases risk of fraud, waste, and abuse. Management mitigates this risk through segregation of duties but cannot absolutely prevent it because of the risk of collusion, where two or more employees act together to commit fraud, waste, or abuse."
4. Para 10.23 (page 73): "If segregation of duties is not practical within a business process because of limited personnel or other factors, management designs alternative control activities to mitigate the risk of fraud, waste, or abuse in the business process."
5. Common categories of control activities (following para 10.04 and Table 1, page 66): "Segregation of duties - Management divides or segregates key duties and responsibilities among different people to reduce the risk of error, misuse, or fraud. This includes separating the responsibilities for authorizing transactions, processing and recording them, reviewing the transactions, and handling any related assets so that no one individual controls all key aspects of a transaction or event."
6. Same list (page 65): "Authorization of transactions - Transactions are authorized and executed only by persons acting within the scope of their authority. This is the principal means of assuring that only valid transactions to exchange, transfer, use, or commit resources are initiated or entered into. Management clearly communicates authorizations to personnel, for example, by assigning the capabilities to their credentials in an information technology system, or by signature or other methods of express approval. Management may require approval from multiple levels or units (multilevel authorization) to authorize unique or recurring transactions that present a greater risk to the entity." (footnote marker 78 omitted)
7. Same list (page 66): "Appropriate documentation of transactions and control activities - Management clearly documents the performance of control activities and all transactions and other significant events that occur in a manner that allows the documentation to be readily available for examination."
8. Glossary (page 121): "segregation of duties: The separation of responsibilities for performing control activities related to the authority, custody, and accounting of operations so that incompatible duties are segregated (paragraphs 10.21 and 10.22)"
9. Applicability (page 1): "The Green Book may also be adopted by federal entities outside the executive branch and by nonfederal entities, such as state, local, and quasi-governmental entities and nonprofit organizations, as a framework for an internal control system."

Caveats: the Green Book is a federal standard. Private B2B companies are not required to follow it; cite it as a recognized framework describing segregation of duties and authorization, not as a requirement for the reader. Page numbers are the printed page footers in the PDF. Para 10.01 page number is from the table of contents entry for Principle 10 (page 62).

---

## D. Public company filing (optional)

### D1. Atrion Corporation, Form 10-K for fiscal year ended December 31, 2023 (filed 2024-02-29)

- Publisher: Atrion Corporation via SEC EDGAR
- URL: https://www.sec.gov/Archives/edgar/data/701288/000165495424002411/atri_10k.htm
- HTTP status: 200 (declared agent "SourceCheck research@example.com")
- Found via EDGAR full-text search for "credit holds" in 10-K filings 2021-2026 (24 hits; "orders on credit hold" returned 0 hits)

Quotes (risk factor "We may experience fluctuations in our quarterly operating results."):

1. "We have historically experienced, and may continue to experience, fluctuations in our quarterly operating results. These fluctuations are due to a number of factors, many of which are outside our control"
2. Item in the list of factors that future operating results will depend on: "customer credit holds;"

Caveats: a medical products manufacturer listing credit holds as one risk factor among many. It does not describe a control process, hold volumes, or amounts. Support only: "at least one US public manufacturer lists customer credit holds among factors affecting its operating results." Atrion was subsequently acquired; this is a historical filing.

---

## Claims the article must NOT make (no primary source)

- Any statistic on credit hold volumes, share of orders held, false-positive hold rates, or how many holds are released.
- Any average or typical release time, cycle time, or time saved by automation.
- Any DSO, bad-debt, write-off, or cash-flow improvement from credit hold automation.
- Any revenue lost, orders cancelled, or customer churn attributed to credit holds.
- Any ClickMasters client results, case studies, or percentages.
- Any ERP behavior not quoted above, including: that Business Central has a native credit hold list or release workflow; that NetSuite has a per-order hold list; Oracle E-Business Suite behavior (Credit Check Failure hold, Credit Check Processor, hold sources); SAP on-premise transactions VKM1, VKM3, UKM_CASE or the Fiori app IDs other than as named in the KBAs; Acumatica or Sage behavior.
- That automation or AI can or should release orders on its own authority. Sources support configured auto-release by the ERP (D365 "Evaluate for release", NetSuite payment-driven removal) and human or workflow approval, not autonomous agent release.
- That an order is released before the ERP shows the release (D365 hold list / order header, Oracle line status change, SAP DCD released).
- That the GAO Green Book is legally required for private companies, or any SOX, legal, or audit compliance advice.
- That setting NetSuite Hold to Off, using D365 "Exclude from credit management", or a D365 exclusion rule with "Release sales order" is an acceptable way to release a single order; these change the control for future transactions.

## Sources that failed to load or were not usable

- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-credit-management-hold-list (404)
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-blocking-rules (404)
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-credit-management-parameters (404)
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-setup (404)
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-credit-management-process-overview (404)
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/credit-management-overview (404)
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-manage-credit-hold (404)
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-release-sales-orders (404)
- https://www.gao.gov/products/gao-25-107721 and https://www.gao.gov/assets/gao-25-107721.pdf via curl (403; both read via WebFetch instead)
- EDGAR full-text search with date range and quoted "credit hold" first attempt (HTTP 500; retried successfully)
- Oracle E-Business Suite Order Management user guide: not located on docs.oracle.com in search; My Oracle Support notes require login and were not read
- SAP help.sap.com product documentation for S/4HANA Credit Management: not read
- Acumatica: only community forum threads found; no official help page read; not used
- Sage: not researched
