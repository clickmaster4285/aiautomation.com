# Evidence: /blog/customer-master-data-change-automation (23 Dec 2026)

Rules: every quote below comes from the vendor's, regulator's or standards body's own page. Date checked for all sources: 2026-12-23.

Status key:
- **Fully read** = raw page text retrieved (curl, or WebFetch returned the full page markdown) and the quote was matched against that text.
- **Summarizing fetch** = WebFetch returned only a model summary; quotes from it are not used as verbatim unless re-confirmed.
- **Blocked** = page did not render or returned an error.

---

## 1. Microsoft Dynamics 365 Business Central (learn.microsoft.com)

### 1a. Using approval workflows
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-use-workflows
- Status: fully read (curl, raw text)
- Quotes:
  - "Workflows are usually implemented to integrate business logic into an organization, such as the separation of duties, unifying processes, or to apply best practices."
  - "The workflows can be designed to create requests for approval of a record field change while keeping the old data in case the request isn't approved. The new value won't be implemented until the last request is approved."
  - The business logic could be the approval of: "New master data such as general ledger (G/L) accounts, customers, vendors, or items." and "Changes to fields in existing records containing sensitive information, such as Vendor Bank Account No. or Customer Credit Limit." and "Changes to fields in existing records containing business critical information, such as Item Sales Prices."
  - "A parallel approval means the approval request is sent to all approvers simultaneously. However, the workflow isn't concluded until all requests have been approved"
- Safe claim: Business Central can route a change to a field on an existing customer record for approval, keeping the old value until the last approval is granted; Microsoft lists customer master data and sensitive field changes (for example Customer Credit Limit) as typical approval targets.

### 1b. Create approval workflows (field-change example)
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-create-workflows
- Status: fully read (curl, raw text)
- Quotes:
  - "The following example creates a workflow to approve a change to the name of a vendor"
  - "In the When Event field, specify A vendor record is changed ." ... "the condition reads as Name is Changed ."
  - "choose the Revert the value of the <Field> field on the record and save the change response."
  - "add an entry for the Create an approval request for the record using approver type <%1> and <%2> response."
- Note: Microsoft's worked example is on a vendor record, not a customer record. Do not claim a documented customer field-change template; say the same event/condition/response pattern (record changed, field-is-changed condition, revert, approval request) is how Business Central builds field-change approvals.
- Safe claim: Business Central field-change approvals work by detecting a change to a named field, reverting it to the old value, and creating an approval request; Microsoft's documented example uses a vendor name change.

### 1c. Approve or reject documents in workflows
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows
- Status: fully read (WebFetch returned full page markdown; updated_at 2026-03-02)
- Quotes:
  - "When someone must approve a record, such as a new purchase document or customer, you can send an approval request as part of a workflow."
  - "Core approval workflows for purchases documents, sales documents, payment journals, customer cards, and item cards are ready to start as guides."
  - "To prevent records from piling up or otherwise blocking the workflow, the approver and the approval administrator can delegate an approval request to a substitute approver."
- Safe claim: customer cards are among the core approval workflows Business Central offers as ready-to-start guides; approvals can be delegated to a substitute.

### 1d. Workflow templates
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-create-workflows-from-workflow-templates
- Status: fully read (WebFetch full markdown; updated_at 2025-10-31)
- Quotes:
  - "To save you time when you create approval workflows, Business Central provides workflow templates."
  - "The codes for the workflow templates from Microsoft are prefixed with MS-."
- Note: this page names the "Vendor Approval Workflow" template but does not list a "Customer Approval Workflow" template by name. Do not cite a customer template name from this page.

### 1e. Set up approval users (self-approval)
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users
- Status: fully read (curl, raw text)
- Quotes:
  - "it's important that the same user isn't both a requestor and an approver in a workflow user group."
  - "When a user is both a requestor and an approver, approvals work for them as follows: Their requests are always approved automatically."
- Safe claim: Microsoft warns that if the same user is both requester and approver in a Business Central workflow user group, that user's requests are approved automatically, so approver setup has to keep requesters and approvers separate.

### 1f. Change log and field monitoring
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-log-changes
- Status: fully read (WebFetch full markdown; updated_at 2026-06-17)
- Quotes:
  - "This article describes the capabilities for finding out what changed, who changed it, and when the change was made."
  - "The change log lets you track all direct modifications a user makes to data in the database. You specify each table and field that you want the system to log, and then you activate the change log."
  - Change Log Entries analysis fields: "User ID, Date and Time, Table Caption, Field Caption, Primary Key Value 2, Primary Key Value 3, Type of Change, Old Value, and New Value."
  - "Tracking changes can affect performance, which can cost you time, and increase the size of your database, which might cost you money."
  - "Don't use the All Fields tracking type. Instead, choose Some Fields and track only the most important fields."
  - Field monitoring: "you can monitor important fields and get an email when someone changes a value." Entries contain "The field where the value changed.", "The original and new values.", "Who made the change, and when they did so."
- Safe claim: Business Central's change log records the user, date and time, table, field, type of change, and old and new values for tables and fields you choose to track; Microsoft advises tracking only the most important fields because logging affects performance and database size. Field monitoring can email a named person when a sensitive field changes.

---

## 2. Oracle (docs.oracle.com)

### 2a. NetSuite System Notes
- URL attempted first: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N480011.html — 404
- Alternative URL: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/chapter_158644279544.html (System Notes Overview)
- Status: summarizing fetch, but the tool returned the passage as a direct quote block
- Quotes:
  - "NetSuite uses System Notes to track any changes made to a record. A system note for a change on a record captures the date and time when the change was made, who made the change, the interface from which the change was initiated, the type of change, the field that was changed, and the old and new value in the record."
  - "System Notes can't be edited by any user, script or app."
  - "System notes are logged on both standard and custom records."
- Safe claim: NetSuite System Notes record when a record change was made, who made it, from which interface, the field changed and the old and new values, and they cannot be edited by users, scripts or apps.

### 2b. Oracle Fusion Customer Data Management: duplicate resolution
- URL: https://docs.oracle.com/en/cloud/saas/customer-data-management/faudm/process-duplicate-resolution-requests.html
- Status: summarizing fetch (quotes returned as quoted strings; treat as near-verbatim, keep short)
- Quotes:
  - "Decide the duplicate resolution request type, merge or link, based on whether you want to merge or link the duplicate records."
  - "Merge - to combine duplicate records"; "Link - to join duplicate records with the master record"; "Test Merge - to test the merge request configuration without modifying your application data"
  - "As appropriate, mark a record as nonduplicate, set as master a record other than the default master record, remove records that you don't want to include in the resolution request."
- Safe claim: Oracle Fusion CDM handles duplicates through resolution requests that are reviewed and submitted as merge or link requests, with a test-merge option that does not change application data.
- Not used: the "Process Subject To Approval" profile option and survivorship-rule wording came only from search-result summaries, not from a fetched page.

---

## 3. Salesforce Help: Field History Tracking
- URL: https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history.htm&type=5 — blocked (page did not render: "Sorry to interrupt" / CSS Error)
- Alternative URL: https://help.salesforce.com/s/articleView?id=sf.tracking_field_history.htm&type=5 — blocked (same)
- Status: blocked
- Safe claim: none. Do not state Salesforce field-tracking limits or exact behavior. At most say "CRMs such as Salesforce offer field history tracking" without specifics, or omit.

---

## 4. NIST SP 800-53 Rev. 5, AC-5 Separation of Duties
- URL attempted: https://csrc.nist.gov/projects/cprt/catalog#/cprt/framework/version/SP_800_53_5_1_1/home?element=AC-5 — JS app, control text not rendered
- Source used: NIST's official OSCAL catalog published by NIST (usnistgov): https://raw.githubusercontent.com/usnistgov/oscal-content/main/nist.gov/SP800-53/rev5/json/NIST_SP-800-53_rev5_catalog.json
- Status: fully read (raw JSON, control ac-5)
- Quotes:
  - Title: "Separation of Duties"
  - Control: "a. Identify and document [Assignment: organization-defined duties of individuals requiring separation]; and b. Define system access authorizations to support separation of duties."
  - Discussion: "Separation of duties addresses the potential for abuse of authorized privileges and helps to reduce the risk of malevolent activity without collusion. Separation of duties includes dividing mission or business functions and support functions among different individuals or roles"
- Safe claim: NIST SP 800-53 Rev. 5 control AC-5 describes separation of duties as dividing business functions among different individuals or roles to reduce the risk of abuse of authorized privileges without collusion. (It is a federal information-security control catalog; cite as a reference model, not as a requirement for private businesses.)

---

## 5. Fraud risk: FBI IC3 Business Email Compromise PSA
- URL: https://www.ic3.gov/PSA/2024/PSA240911
- Status: fully read (curl, raw text)
- Title/date: "Business Email Compromise: The $55 Billion Scam", Alert Number I-091124-PSA, September 11, 2024
- Quotes:
  - "Business Email Compromise/Email Account Compromise (BEC) is a sophisticated scam that targets both businesses and individuals who perform legitimate transfer-of-funds requests."
  - "The scam is frequently carried out when an individual compromises legitimate business or personal email accounts through social engineering ... or computer intrusion to conduct unauthorized transfers of funds."
  - Recommended prevention tip: "Use secondary channels and/or two-factor authentication to verify requests for changes in account information."
  - Statistic (Oct 2013 to Dec 2023): "Domestic and international exposed dollar loss: $55,499,915,582" across "305,033" incidents.
- Safe claim: The FBI's IC3 recommends using secondary channels and/or two-factor authentication to verify requests for changes in account information. If the figure is used, attribute it: IC3 reported about $55.5 billion in domestic and international exposed losses from BEC between October 2013 and December 2023.
- Caveat: the PSA's account-change tip is general (it is mainly about payment fraud); do not claim the FBI says customer master changes specifically are a top BEC vector. Phrase as "the same verification principle applies to customer bank, remit-to and contact changes."
- FTC guidance: not researched (optional; skipped).

---

## 6. US sales tax exemption certificates

### 6a. Streamlined Sales Tax Governing Board, Form F0003
- URL: https://www.streamlinedsalestax.org/docs/default-source/forms/exemption-certificateb926a7ab4a0d43e1ad4fe8eb19e79cbb.pdf?sfvrsn=857843d_5
- Status: fully read (PDF downloaded, text extracted with pdftotext)
- Quotes:
  - Form ID: "SSTGB Form F0003 Exemption Certificate (Revised 12/21/2021)"
  - "Do not send this form to the Streamlined Sales Tax Governing Board. Send the completed form to the seller and keep a copy for your records."
  - "The purchaser is liable for any tax and interest, and possible civil and criminal penalties imposed by the state, if the purchaser is not eligible to claim this exemption."
  - "If the box is not checked, this certificate is considered a blanket certificate and remains effective until cancelled by the purchaser if purchases are no more than 12 months apart , unless a longer period is allowed by a state."
  - "The seller is required to maintain proper records of exempt transactions and provide those records to the state when requested in the form in which it is maintained. These certificates may be provided in paper or electronic format."
  - "The seller is not liable for any tax, interest, or penalty if the purchaser improperly claims an exemption or provides incorrect information on the certificate, provided all the following conditions are met: 1. The fully completed exemption certificate is provided to the seller at the time of sale or within 90 days subsequent to the date of sale; 2. The seller did not fraudulently fail to collect the tax due; and 3. The seller did not solicit customers to unlawfully claim an exemption."
  - "The seller is not required to verify the purchaser's ID number or determine the purchaser's registration requirements. (Georgia requires the seller verify the purchaser's ID number.)"
- Also checked: https://www.streamlinedsalestax.org/Shared-Pages/exemptions- (summarizing fetch) — "Purchasers should provide the completed exemption certificate to their supplier and keep a copy for their records."
- First URL tried, https://www.streamlinedsalestax.org/Shared-Pages/exemption-certificates — 404.
- Safe claim: Under the Streamlined form, the seller must keep records of exempt transactions and provide them to the state on request; seller relief depends on a fully completed certificate received at the time of sale or within 90 days, among other conditions; a blanket certificate stays effective while purchases are no more than 12 months apart unless a state allows longer. So a customer tax-exemption change should not be activated in the ERP without the certificate on file.

### 6b. Texas Comptroller: resale certificates FAQ
- URL: https://comptroller.texas.gov/taxes/sales/faq/resale.php
- Status: fully read (curl, raw text)
- Quotes:
  - "The resale certificate is the seller's evidence as to why sales tax was not collected on that transaction and should be retained in the seller's books and records for four years."
  - "the customer's sales tax permit number or a copy of the customer's permit is not a substitute for a resale certificate"
  - "You should not accept the certificate if you know or have reason to believe the property is being purchased for other than resale."
  - "You must retain the resale certificates in your records (for four years) that you accept to substantiate claims that a sale was for resale and therefore exempt from tax."
- Note: this page does not use the phrase "good faith"; good-faith wording appeared only in STAR rulings via search summaries and is not used.
- Safe claim: In Texas, the Comptroller says resale certificates should be kept for four years, and a customer's permit number is not a substitute for the certificate.

---

## 7. USPS address standardization

### 7a. Publication 28, Introduction
- URL: https://pe.usps.com/text/pub28/28c1_001.htm
- Status: fully read (curl, raw text)
- Quote: "standardized address information enhances the processing and delivery of mail, reduces undeliverable-as-addressed mail, and provides mutual cost reduction opportunities through improved efficiency. The standards include the uniform methods for matching addresses with the information in Address Information System (AIS) products and formats for outputting addresses on mailpieces."
- Safe claim: USPS Publication 28 says standardized address information improves mail processing and delivery and reduces undeliverable-as-addressed mail.

### 7b. Publication 28, 314 Purpose of Standardization
- URL: https://pe.usps.com/text/pub28/28c3_004.htm
- Status: fully read (curl, raw text)
- Quote: objectives include "Improve computer matching of business address data in the merge/purge process and enhance the application of Postal Service address improvements."
- Safe claim: USPS standards are designed to improve computer matching of business address data, which supports duplicate detection when an address changes.

### 7c. USPS Addresses API
- URL: https://developers.usps.com/addressesv3
- Status: blocked (JS-rendered developer portal; no content in raw HTML)
- Safe claim: none. Do not describe the API's capabilities.

---

## 8. IRS: Employer Identification Number
- URL: https://www.irs.gov/businesses/small-businesses-self-employed/employer-id-numbers
- Status: summarizing fetch (quote returned as a direct quote)
- Quote: "An EIN is a federal tax ID number for businesses, tax-exempt organizations and other entities."
- Safe claim: The IRS describes an EIN as a federal tax ID number for businesses, tax-exempt organizations and other entities, so it is a useful identifier to hold on a business customer record.
- TIN matching: not researched. IRS TIN Matching is a payer program for information returns (payees), not a customer verification service; do not suggest it for customer records.

---

## 9. AICPA / PCAOB IT general controls
- Skipped (optional).

---

## Deliberately not used / not verified
- Salesforce Field History Tracking specifics (fields per object, retention): page blocked on two help.salesforce.com URLs.
- A Business Central template named "Customer Approval Workflow" or a documented customer field-change template: not found on fetched pages; Microsoft's field-change example is for a vendor name.
- Oracle Fusion CDM "Process Subject To Approval" profile option, data-steward approval and survivorship-rule wording: seen only in search summaries, not on a fetched page.
- Texas "good faith" doctrine and 60/90-day certificate deadlines: only from STAR rulings in search summaries; not used.
- USPS Addresses API capabilities: portal not readable.
- FTC BEC or payment-change guidance: not researched.
- IRS TIN Matching for customers: does not apply (payer/payee program); not used.
- Any statistic about how often customer master changes cause errors, fraud or tax losses: none found on primary sources; do not state one.
- NIST AC-5 is a federal control catalog; it must not be described as a legal requirement for private US businesses.

---

## 10. Microsoft Dynamics 365 Finance: Customer workflow (added 23 Dec, second pass)
- URL: https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/customer-workflow
- Status: fully read (curl, raw text)
- Quotes:
  - "You can change specific fields for a customer and then send those changes for approval by using the workflow before adding them to the customer."
  - Data entity behavior options: "Allow changes without approval – An entity can update the customer record without processing it through the workflow." / "Reject changes – You can't make changes to the customer record." / "Create change proposals – All fields are changed except the fields that are enabled for the workflow. The new values for those fields are added to the customer as proposed changes, and the workflow starts automatically."
  - "The field that you changed reverts to its original value." ... status "Changes pending approval" ... "After all approvals are completed, the fields are updated with the values that you proposed."
- Safe claim: Dynamics 365 Finance can require approval for specific customer fields; imports through data entities can be set to bypass, reject or create change proposals, so integrations need their own control setting.

## SAP
- SAP MDG and FI-AR pages were read by the competitor pass (02 file) but their URLs were not recorded and help.sap.com renders client-side for this tool. SAP is not named or cited in the article; the "one open change request per customer" idea is presented as a generic design rule.
