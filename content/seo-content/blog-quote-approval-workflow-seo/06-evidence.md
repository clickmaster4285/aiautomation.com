# Quote approval evidence (primary sources). Date checked: 2026-12-21

Method: each page fetched with WebFetch. HTML is converted to text and a small model pulls out the quotes, so wording can drift slightly. learn.microsoft.com pages came back as full markdown, so those quotes are word for word from the page. Do a final spot-check of HubSpot/Zoho wording before publishing.

## 1. HubSpot quote approvals

URL: https://knowledge.hubspot.com/quotes/set-up-quote-approvals. Opened: yes. Title: "Set up quote approvals"
- "Turn on approvals for quotes to enroll them in an approval process."
- "…and is available with a Revenue Hub Professional or Enterprise account."
- "A Revenue Hub Enterprise subscription is required to use advanced approvals."
- "Require approval on quotes above a certain discount amount."
- "Require approval on quotes where a specific line item is above a certain discount amount."
- (advanced) "Trigger approvals based on quote and line item properties such as quote amount, discount level, SKU" (rest of the sentence not captured; the summary also lists billing frequency, net terms, user attributes and related deals)
- "You can't turn on both standard and advanced approvals simultaneously."
- "You can add up to five sequences, and ten approvers per sequence."
- "If you can't see a user in the list of approvers, make sure they have Approve quotes permissions."
- "If a designated approver creates a quote, and they're the only approver, the quote won't require approval."
- "Under Approver requirements, select All approvers required or At least one approver required."
- "if a quote approval step hasn't been added above this action, quotes will be auto-approved." (advanced workflow)
- Summary (not quoted): Super Admin permissions are needed to turn on approvals.

URL: https://knowledge.hubspot.com/quotes/create-and-send-quotes. Opened: yes. Title: "Create and send quotes"
- "To submit the quote for approval, click Request approval in the top right."
- "The quote will move to Pending approval. Approvers can then approve the quote."
- "In the upper right of the quote, click Edit quote to edit the quote and re-submit for approval."
- "every approver will need to approve the quote again when the quote is re-submitted." (applies when there are several approvers and one requests changes)

URL: https://knowledge.hubspot.com/quotes/manage-quote-approvals. Opened: yes. Title: "Manage quote approvals"
- "Approvers can't approve their own quotes."
- "The quote creator can then edit the quote and resubmit for approval."
- "The quote creator will receive a notification that the quote has been approved."

URL: https://knowledge.hubspot.com/quotes/understand-how-quotes-work-in-hubspot. Opened: yes
- "Pending approval: a quote awaiting approval"
- "Changes requested: a quote that requires approval and has outstanding requested changes."

URL: https://knowledge.hubspot.com/quotes/approve-quotes. Opened: yes (now titled "Set up legacy quotes", so this is legacy only)
- "If the When quotes require approval workflow is turned off, users will be able to publish quotes without approval."
- "A Sales Hub Enterprise subscription is required to turn on legacy quote approvals."

Edit after approval (current quotes): NOT VERIFIED. None of the four pages above says whether editing an already approved quote sends it back for approval. A search summary said legacy quotes "can't edit the quote unless it is rejected" (create-legacy-quotes page). I did not open that page, so this is NOT VERIFIED.
Publish/send before approval (current quotes): NOT VERIFIED as an explicit rule. Only the legacy page above covers it.

## 2. Dynamics 365 Sales quote lifecycle

URL: https://learn.microsoft.com/en-us/dynamics365/sales/sales-transactions. Opened: yes (updated 2026-07-31). Title: "Manage quote, order, and invoice"
- "When you create a new quote, it is automatically set to Draft, and the revision ID is set to 0."
- "Before you send a quote to a customer, set it to Active. Activating a quote makes it read-only so your version matches the customer's version. If you revise it, the revision ID increases by one."
- "When you close a quote, you have three choices: Lost, Canceled, or Revised. If you revise it, a new quote is created, set to Draft status, and you can start over. If you do not revise it, the quote is closed."

URL: https://learn.microsoft.com/en-us/dynamics365/sales/create-edit-quote-sales. Opened: yes (updated 2026-03-13)
- "Initially, you create a draft, and then you need to activate it when it's ready to go to a customer. When the customer accepts the quote, you create an order. Otherwise, you close the quote as revised, canceled, or lost."
- "Active state: The active quote state has the same price as the draft state. However, the overall amount is locked and can't be modified after it's published."

URL: https://learn.microsoft.com/en-us/dynamics365/developer/reference/mcp-tools/revise_quote. Opened: yes (updated 2026-09-03)
- "The assistant revises the selected quote into a new editable draft revision, mirroring the Dynamics 365 Sales Revise command. An active quote is closed as Revised first and then revised; a closed quote is revised directly."
- "A draft (never-activated) quote can't be revised—activate it first."

Tried https://learn.microsoft.com/en-us/dynamics365/sales/developer/quote-entities: 404.
"Won" state: NOT VERIFIED word for word. The pages above say an accepted quote becomes an order.

## 3. Business Central approvals

URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users. Opened: yes (updated 2026-06-17)
- "Sales Amount Approval Limit: Specify the maximum sales amount in local currency (LCY) that the person selected in the User ID field can approve."
- "Unlimited Sales Approval: Specify that the person identified in the User ID field can approve all sales requests regardless of the amount."
- "Substitute: Select the user ID of the person who approves requests made by the person identified in the User ID field if the user in the Approver ID isn't available."
- "Approval Administrator: Specify the user who has permission to unblock approval workflow. For example, by delegating approval requests to new substitute approvers or deleting overdue approval requests."
- "When you set up users for approval workflows, it's important that the same user isn't both a requestor and an approver in a workflow user group." / "Their requests are always approved automatically."

URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows. Opened: yes (updated 2026-03-02). Title: "Approve or reject documents in workflows"
- "The status of the record, such as a purchase invoice, is updated from Open to Pending Approval and remains locked for processing until all approvers approve the record."
- "After all required approvers approve the record, the status changes to Released."
- "A customer might want to change an order after it's submitted for approval. In this case, you can cancel the approval process, make the necessary changes to the order, and request approval again."
- "To prevent records from piling up or otherwise blocking the workflow, the approver and the approval administrator can delegate an approval request to a substitute approver."
- "You typically use this feature if an approver is unavailable or unable to approve requests before the due date."
- "The Send Overdue Approval Notifications action checks for all open approval requests currently overdue."
- "Core approval workflows for purchases documents, sales documents, payment journals, customer cards, and item cards are ready to start as guides."

URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-create-workflows-from-workflow-templates. Opened: yes
- "To save you time when you create approval workflows, Business Central provides workflow templates." / "The codes for the workflow templates from Microsoft are prefixed with MS-."
- The template name "Sales Quote Approval Workflow": NOT VERIFIED. It does not appear on the pages I opened.

## 4. Salesforce

URL: https://trailhead.salesforce.com/content/learn/modules/business_process_automation/approvals. Opened: yes (full text)
- "An approval process automates how Salesforce records are approved in your org."
- "The default initial submission action locks the record."
- "This action ensures that other users (except for approvers and admins) can't change the record while it's pending approval."
- "Final approval actions occur only when a record is approved and there are no further approval steps."
- Delegated approver: NOT VERIFIED (not on this page).

## 5. Zoho CRM

URL: https://help.zoho.com/portal/en/kb/crm/faqs/approval-process/articles/faqs-on-approval-process. Opened: yes (Zoho CRM)
- "The Convert, Delete, and Edit options will be disabled."
- "Also, the records will have a lock icon next to it which means the records is submitted for approval."
- "A user with administrator profile can approve the records in "My Jobs" even if it has not been assigned to him."
- "A rejected record can be resubmitted for approval within 180 days of rejection."

URL: https://help.zoho.com/portal/en/kb/crm/process-management/approval-process/articles/add-approval-process. Opened: yes. Title: "Adding Approval Process | Online Help - Zoho CRM"
- "Any user or multiple users from your organization can approve records in an approval process."
- "When you choose levels, the approving authority is applied for the record based on its owner's level in the hierarchy."
- "the Respond option lets the approver approve, delegate, or reject the record from its details page."
- That the Quotes module is supported: NOT VERIFIED (the page does not list modules).
- Note: https://help.zoho.com/portal/en/kb/crm/automate-business-processes/approval-process/articles/approval-process opened, but it is a Zoho Recruit page. Do not use it.

## 6. Idempotency (not Stripe)

URL: https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/. Opened: yes. Malcolm Featonby, Amazon Builders' Library
- "An idempotent operation is one where a request can be retransmitted or retried with no additional side effects"
- "Requests from the same caller with the same client request identifier can be considered duplicate requests"
- Also (Microsoft revise_quote page): idempotentHint false: "Repeating the call creates another revision."

## 7. Quote expiration

URL: https://knowledge.hubspot.com/quotes/set-up-quotes. Opened: yes. Title: "Set up the quotes tool"
- "If a buyer hasn't accepted or signed a quote by the expiration date, it'll expire."
- "Any new quotes created after the setting is turned on will automatically use the configured expiration date."
- "the quote won't expire if the buyer has e-signed the quote before the expiration date." (fragment)
- "Super Admin permissions are required to set up quotes."
URL: https://knowledge.hubspot.com/quotes/create-and-send-quotes
- "A default expiration period can be configured in settings."
- "When using a past date, the Expiration date will be treated as the buyer's sign-by deadline."
URL: https://knowledge.hubspot.com/quotes/understand-how-quotes-work-in-hubspot
- "Expired: an expired quote. Expiration dates are set when creating a quote."
- The 1–365 day default range: from a search summary only. NOT VERIFIED.

## 8. Customer acceptance/e-signature separate from internal approval

URL: https://knowledge.hubspot.com/quotes/use-e-signatures-with-quotes. Opened: yes
- "Use e-signatures to gain acceptance of a quote or legacy quote from a buyer."
- "The customer will receive a copy of the document they signed once all required signatures and countersignatures are completed."
- "A Revenue Hub subscription is required to enable e-signatures on a quote."
URL: https://knowledge.hubspot.com/quotes/understand-how-quotes-work-in-hubspot
- "Signing statuses track e-signature progress separately from quote statuses."
- "Quote statuses indicate where a quote is in its lifecycle, from drafting through acceptance, expiration, or archival."
Microsoft (create-edit-quote-sales): "When the customer accepts the quote, you create an order."

## Re-check with curl (21 Dec 2026, raw HTML, `&nbsp;` and curly apostrophes normalised)
Confirmed verbatim: HubSpot "Require approval on quotes above a certain discount amount", "Revenue Hub Professional or Enterprise", "and they're the only approver, the quote won't require approval", "Approve quotes permissions", "every approver will need to approve the quote again when the quote is re-submitted", "Approvers can't approve their own quotes", "Signing statuses track e-signature progress separately from quote statuses", "If a buyer hasn't accepted or signed a quote by the expiration date, it'll expire"; Trailhead "The default initial submission action locks the record", "can't change the record while it's pending approval"; AWS "retransmitted or retried with no additional side effects"; Microsoft Dynamics 365 Sales and Business Central quotes as above.

## Deliberately not used
- Zoho CRM FAQ wording ("The Convert, Delete, and Edit options will be disabled"): not present in the HTML served to curl.
- ServiceNow smart re-approval and SAP ByDesign reapproval behaviour: from the SERP agent only, not re-verified.
- Business Central "Sales Quote Approval Workflow" template name, Dynamics "Won" state, Salesforce delegated approver, HubSpot 1–365 day expiry range: not verified.
- All vendor statistics and discount tiers listed in 02 section 6.
