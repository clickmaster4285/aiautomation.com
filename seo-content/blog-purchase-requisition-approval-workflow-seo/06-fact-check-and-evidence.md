# 06 Fact check and evidence: purchase requisition approval workflow

Checked on 2026-12-16. Only primary sources were used: vendor product documentation, GAO and HM Treasury. Every quote below was copied from the page as it was fetched, or from the official PDF after text extraction. Search snippets were used only to find URLs and are not quoted as evidence.

Status key: VERIFIED = opened and quoted. NOT OPENED = could not load. CONTRADICTED = the source disagrees with the claim.

---

## 1. Microsoft Dynamics 365 Business Central: purchase approval workflows

### 1a. Set up approval users
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users
- Updated: 2026-06-17
- Quotes:
  - "Purchase Amount Approval Limit | Specify the maximum purchase amount in LCY that the person identified in the User ID field can approve."
  - "Unlimited Purchase Approval | Specify that the person identified in the User ID field can approve all purchase requests regardless of the amount. If you select this checkbox, you can't fill in the Purchase Amount Approval Limit field."
  - "Substitute | Select the user ID of the person who approves requests made by the person identified in the User ID field if the user in the Approver ID isn't available."
  - "When you set up users for approval workflows, it's important that the same user isn't both a requestor and an approver in a workflow user group." (The page goes on: "Their requests are always approved automatically.")
- Notes: The page also lists "Approver ID", "Salespers./Purch. Code" ("You typically fill in the Salespers./Purch. Code field if the salesperson or purchaser responsible for the customer or vendor is also the person who must approve a sales or purchase request.") and "Approval Administrator". It names the **Workflow User Group** page for multiple approvers: "You can require that multiple approvers react to an approval request by creating a group of approvers on the Workflow User Group page." I did **not** open a page that lists the approver-type options (Approver / Salesperson/Purchaser / Workflow User Group) as an enumeration. Describe them only as the fields and pages quoted here.
- Status: VERIFIED

### 1b. Approve, reject or delegate documents in workflows
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows
- Updated: 2026-03-02
- Quotes:
  - "The status of the record, such as a purchase invoice, is updated from Open to Pending Approval and remains locked for processing until all approvers approve the record."
  - "After all required approvers approve the record, the status changes to Released."
  - "To prevent records from piling up or otherwise blocking the workflow, the approver and the approval administrator can delegate an approval request to a substitute approver. The substitute can either be a designated substitute, the direct approver, or the approval administrator, in that order of priority."
  - "The Send Overdue Approval Notifications action checks for all open approval requests currently overdue."
- Status: VERIFIED

### 1c. Walkthrough: purchase approval workflow
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/walkthrough-setting-up-and-using-a-purchase-approval-workflow
- Updated: 2026-03-17
- Quotes:
  - "Before you create approval workflows, you must set up an approver and substitute approver for each approval user. To define which sales and purchase records they're qualified to approve, you can also set amount limits for approvers."
  - "Notice that the value in the Status field has changed to Pending Approval."
  - "The value in the Status field on Alicia's purchase order changes to Released."
- Notes: Business Central's built-in approval applies to purchase documents such as the purchase order and invoice. The docs opened here do not call these "purchase requisitions".
- Status: VERIFIED

### 1d. Delegate approval requests (separate page)
- URL tried: https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-delegate-approval-requests
- Result: HTTP 404. Not retried. Delegation is covered by 1b instead.
- Status: NOT OPENED

---

## 2. Microsoft Dynamics 365 Supply Chain Management: purchase requisitions

### 2a. Purchase requisition overview
- URL: https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview
- Updated: 2026-09-01
- Quotes:
  - "A purchase requisition is an internal document that authorizes the Purchasing department to buy items or services."
  - "After a purchase requisition is approved, you can use it to generate a purchase order. Purchase orders are the external documents that the Purchasing department submits to vendors."
  - "Use a workflow to move a purchase requisition through the review process, from an initial status of Draft to a final status of Approved."
  - "The process for demand consolidation starts when a purchase requisition is approved in a workflow and, if budget control is configured for your organization, when the budget reservations and pre-encumbrances have been recorded."
- Notes: Lines can be routed individually: "Alternatively, you can route the lines on a purchase requisition individually to the appropriate reviewers." On consumption requisitions: "If Supply Chain Management is set up to automatically generate purchase orders, purchase orders are created after the purchase requisition is approved."
- Status: VERIFIED

### 2b. Purchasing policies overview
- URL: https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-policies
- Updated: 2026-09-01
- Quotes:
  - "A purchasing policy is a collection of rules that control the requisition process."
  - "On the Workflow submission tab, configure the fields that must be entered on the requisition line for the requisition to be submitted for approval." (purchase requisition control rule)
  - "The reapproval rule is an optional rule that defines the criteria for requiring reapproval when a purchase order is changed."
  - "Otherwise, the budget check that runs during requisition release can repeatedly re-trigger the release process, trapping requisition processing in a never-ending loop..." (Important note about budget control combined with automatic PO creation)
- Notes: The Price Tolerance tab can "route approved purchase requisitions back through the review process when the price of a procurement catalog item increases."
- First URL tried, https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchasing-policies, returned 404. The correct URL above was found and opened.
- Status: VERIFIED

---

## 3. Odoo Purchase: Order Approval

- URL opened: https://www.odoo.com/documentation/user/13.0/purchase/purchases/rfq/approvals.html (title: "Request managers approval for expensive orders — Odoo 13.0 documentation")
- Updated: no date shown. **This is the Odoo 13.0 documentation, an old version.**
- Quotes:
  - "activate the Order Approval feature" (path: Purchases ‣ Configuration ‣ Settings)
  - "set the minimum amount required to activate this feature"
  - "If the order is made by a user and not a manager and the amount of the order is above the minimum amount you specified, a new To Approve status will be introduced in the process."
  - "If you are a purchase manager, you can now go to the purchase order and approve the order."
- Also opened:
  - https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/purchase/manage_deals/control_bills.html
  - https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/purchase/manage_deals/rfq.html
  
  Neither 18.0 page mentions Order Approval or a minimum amount. I found no current (17/18) official page that documents this setting. The 18.0 navigation lists Blanket orders, Call for tenders and Purchase templates under purchase agreements. I did not open those pages.
- Notes: Odoo forum posts and apps.odoo.com modules were excluded (not primary docs). Odoo's approval applies to the **purchase order** (RFQ to PO confirmation), not to a separate requisition document. If the blog mentions the setting, say it is documented for Odoo 13.0 and that readers should check the menu in their own version.
- Status: VERIFIED for Odoo 13.0 only. NOT VERIFIED for current versions.

---

## 4. SAP Help Portal: release strategy for purchase requisitions

- URLs tried (one attempt each):
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/af9ef57f504840d2b81be8667206d485/07e3bc53d25ab64ce10000000a174cb4.html
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/b54d76b535b74e4aaa852fe31a7974ee/17c6b65334e6b54ce10000000a174cb4.html ("Release Strategy")
  - https://help.sap.com/erp_hcm_ias2_2014_03/helpdata/en/3b/80b65334e6b54ce10000000a174cb4/content.htm
- Result: The portal renders its content with JavaScript, so the fetch returned only the title "SAP Help Portal | SAP Online Help" or an empty body. No body text could be read.
- Quotes: none
- Notes: Do not quote SAP or state SAP specifics (characteristics, class 032, release codes) as fact unless someone opens these pages in a browser and checks them. Search-result summaries were not used.
- Status: NOT OPENED

---

## 5. US GAO Green Book: Standards for Internal Control in the Federal Government

- URL: https://www.gao.gov/products/gao-25-107721 (product page). PDF: https://www.gao.gov/assets/gao-25-107721.pdf (text extracted from the official PDF)
- Edition: GAO-25-107721, the **2025 revision**, published May 15, 2025. Per the product page it takes effect in fiscal year 2026 and supersedes GAO-14-704G (September 2014).
- Quotes:
  - Principle 10, para. 10.01: "Management should design control activities to mitigate risks to achieving the entity's objectives to acceptable levels."
  - Authorization of transactions (examples of control activities under Principle 10): "Transactions are authorized and executed only by persons acting within the scope of their authority." The same item continues: "Management may require approval from multiple levels or units (multilevel authorization) to authorize unique or recurring transactions that present a greater risk to the entity."
  - Segregation of duties: "Management divides or segregates key duties and responsibilities among different people to reduce the risk of error, misuse, or fraud. This includes separating the responsibilities for authorizing transactions, processing and recording them, reviewing the transactions, and handling any related assets so that no one individual controls all key aspects of a transaction or event."
  - Para. 10.21: "Management considers segregation of duties in designing control activities so that incompatible duties are segregated. Where such segregation is not practical, management designs alternative control activities to mitigate the risk."
- Notes: The Green Book is written for federal entities. In a blog it works as an authoritative control framework, not as a rule that binds private companies.
- Status: VERIFIED

---

## 6. UK HM Treasury: Managing Public Money (delegations and approval limits)

- URL: https://www.gov.uk/government/publications/managing-public-money. PDF: https://assets.publishing.service.gov.uk/media/69e0b17861d2e8e9b9e42e13/Managing_Public_Money_-_April_2026.pdf (text extracted from the official PDF)
- Edition: April 2026. The gov.uk page was last updated 13 August 2026.
- Quotes:
  - 1.5.2: "Within each department, there shall be adequate delegations, controls and reporting arrangements to provide assurance to the board, the Accounting Officer and ultimately ministers about what is being achieved, to what standards and with what effect."
  - 2.3.4: "These are routinely set out in a `delegation letter' which delegates authority to spend, below specific thresholds, to each body. Expenditure outside these delegations must obtain explicit approval from the Treasury."
  - 2.3.4 (continued): "When determining whether an item of expenditure is above or below a delegated limit, the whole-life cost of that project or programme must be used."
  - Annex 2.2: "In general, authority should be delegated to the point where decisions can be taken most efficiently. It is for the Accounting Officer to determine how authority should be delegated to individual managers."
- Notes: 2.3.5 adds: "It is good practice to review delegations from time to time to make sure that they remain up to date and appropriate." This source covers delegation between the Treasury and departments and within departments. It does not define "purchase requisition". No US federal or state page that defines a requisition was opened.
- Status: VERIFIED

---

## 7. Approvals features: reassignment, timeouts and reminders, history (Microsoft Power Automate)

### 7a. Top scenarios with approval flows
- URL: https://learn.microsoft.com/en-us/power-automate/approvals-howto
- Updated: 2026-10-29
- Quotes:
  - "If received an approval request, but you want somebody else to make the approval decision, you can reassign the approval to somebody else" (as written on the page)
  - "On the other hand, if you are the requester, you cannot reassign the approval request. However, you can Cancel the approval request, and then edit the flow to change the Assigned to approver."
  - "For example, an organization may have a sequential approval policy that requires pre-approval for invoices over $1,000.00 before they're approved by the Finance department."
- Status: VERIFIED

### 7b. Get started with approvals (approval types, history)
- URL: https://learn.microsoft.com/en-us/power-automate/get-started-approvals
- Updated: 2026-10-29
- Quotes:
  - "Approve/Reject - First to respond ... Approval or rejection by any approver completes the request."
  - "Sequential approval | Approvals are requested one at a time, in a specific order. Each approver must respond before the request moves to the next approver in the sequence."
  - "Users need this role for their responses to be processed and persisted in their approvals history."
- Status: VERIFIED

### 7c. Flow limits (timeouts)
- URL: https://learn.microsoft.com/en-us/power-automate/limits-and-config
- Updated: 2026-12-16
- Quote: "Run duration | 30 days | Run duration is calculated using a run's start time and includes flows with pending steps like approvals. After 30 days, any pending steps time out."
- Status: VERIFIED

### 7d. Reminders and history in Teams Approvals
- URL: https://support.microsoft.com/en-us/office/what-is-approvals-a9a01c95-e0bf-4d20-9ada-f7be3fc283d3
- Updated: no date shown
- Quotes: "All approvals are stored in Microsoft Dataverse, where only people on the approval and a tenant admin can access them."
- Notes: The page does not describe reminders or reassignment. I found no primary Power Automate page that documents automatic reminders. In Business Central, reminders for overdue items are a manual action (see 1b, "Send Overdue Approval Notifications"). A dedicated approvals-history page (https://learn.microsoft.com/en-us/power-automate/approvals-howto-history) returned 404.
- Status: VERIFIED for the storage quote. Reminders: NOT VERIFIED.

---

## Claims to avoid or qualify
- SAP release strategy details: unverified (item 4).
- Odoo Order Approval: cite as documented for Odoo 13.0 only (item 3).
- "Automatic reminders" in Power Automate: no primary source found. Business Central documents a manual "Send Overdue Approval Notifications" action.
- Business Central approvals apply to purchase documents (quote, order, invoice). The docs opened do not describe a separate "requisition" document. D365 SCM does have one (item 2).
