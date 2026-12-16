# 06 Evidence B: Vendor onboarding automation (primary sources)

Collected: 2026-12-16. Method: Microsoft Learn pages were fetched as raw page markdown (WebFetch returned the source text plus its `updated_at` metadata), so those quotes are verbatim. NIST CSF 2.0, NCSC, OWASP, NIST SP 800-53 and Oracle pages were downloaded with curl and text-extracted, so those quotes are verbatim too. Any item marked PARAPHRASE ONLY must not be put in quotation marks.

Product features are edition, version, licence and configuration dependent. Business Central, Dynamics 365 Finance/Supply Chain Management and Oracle Fusion are different products with different workflows. Do not generalise one product's behaviour to "ERPs".

---

## 1. Microsoft Dynamics 365 Business Central

### 1a. Register a new vendor
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/purchasing-how-register-new-vendors
- Updated: 2026-11-16
- Quotes (intro and "Add new vendors"):
  - "Vendors provide the products you sell. Each vendor you purchase from must be registered with a vendor card."
  - "Before you register new vendors, you must set up various purchase codes to select from when you fill in vendor cards."
  - "You can add new vendors manually, by filling out the **Vendor Card** page, or you can use templates that contain predefined information. ... Using templates saves time when adding new vendors, and helps ensure the information is correct each time."
  - "You can also create a vendor from a contact."
  - ("Delete or edit vendor information") "if you posted a transaction for a vendor, you can't delete the card because you might need the ledger entries for auditing."
- Safe to use as: evidence that BC vendor creation is card-based with optional templates, which is a natural point for automation to pre-fill data. Templates "help ensure the information is correct" is Microsoft's wording, not a guarantee of data quality.

### 1b. Blocked field
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/payables-how-block-vendors
- Updated: 2025-08-21
- Quotes:
  - "You can block a vendor, for example because of insolvency, so that people can't select the vendor on purchase documents or post payments to the vendor."
  - Table: "**Blank** | Transactions are allowed for this vendor." / "**Payment** | New payments can't be created for this vendor." / "**All** | No transactions are allowed for this vendor."
- Safe to use as: the exact meaning of the BC Blocked options. A writer may suggest using Blocked = All (or Payment) as a holding state until checks finish, but must say this is a design choice. Microsoft's own example reason is insolvency, not onboarding. I found no BC doc that prescribes "create blocked, then unblock after approval".

### 1c. Approval workflows, Vendor Approval Workflow template, approval users
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-create-workflows-from-workflow-templates (updated 2025-10-31)
  - "To save you time when you create approval workflows, Business Central provides workflow templates. ... The codes for the workflow templates from Microsoft are prefixed with **MS-**."
  - "For example, the **Vendor Approval Workflow** workflow template has a primary when event **Approval of a vendor is requested**. This when event has a **Send approval request for the record and create a notification** then response, which other then responses reference."
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-workflow (updated 2026-11-02)
  - "Requesting and granting approval to create new records are typical workflow steps."
  - "Examples of approval workflow events include the creation of sales or purchase orders/quotes/invoices, price changes, vendor or customer edits, and more."
  - "The trial version of Business Central includes many preconfigured workflows represented by workflow templates you can copy to create new ones."
  - "If a business scenario requires a workflow event or response that is not supported in the default version, sign up for Power Automate."
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-set-up-workflows (updated 2026-06-17)
  - "Before you begin to use approval workflows, you must set up workflow users and approval users, specify how users receive notifications about workflow steps, then create the workflows."
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users (updated 2026-06-17)
  - "Before you can create workflows that involve approval steps, you must set up the users who are involved in approval processes on the **Approval User Setup** page."
  - "When you set up users for approval workflows, it's important that the same user isn't both a requestor and an approver in a workflow user group. When a user is both a requestor and an approver, approvals work for them as follows: - Their requests are always approved automatically."
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows (updated 2026-03-02)
  - "When someone must approve a record, such as a new purchase document or customer, you can send an approval request as part of a workflow."
  - "The status of the record, such as a purchase invoice, is updated from **Open** to **Pending Approval** and remains locked for processing until all approvers approve the record."
  - "Core approval workflows for purchases documents, sales documents, payment journals, customer cards, and item cards are ready to start as guides."
- Safe to use as: BC ships a Vendor Approval Workflow template (MS- prefix). Approval users must be set up first. Strong segregation-of-duties hook: same person as requestor and approver means auto-approval. Note: the "Pending Approval... locked" quote uses a purchase invoice as its example. Do not claim it describes vendor cards specifically. Note also that the "ready to start as guides" list names customer cards but not vendor cards.

### 1d. Duplicate detection and merge (BC)
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/marketing-setup-contacts ("Search for duplicate contacts"; updated 2026-10-26)
  - "When you create a contact, Business Central can automatically search for duplicates."
  - "You can specify the percentage of identical data that two contacts must have to consider them duplicates. You can also just use the default percentage, which is 60. You specify the percentage on the **Marketing Setup** page by entering a percentage value in the **Search Hit %** field on the **Duplicates** FastTab."
  - "For automatic searches, turn on **Autosearch for Duplicates** on the **Marketing Setup** page."
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-merge-duplicate-records (updated 2026-11-16)
  - "Over time, as different people create new customers, vendors, or contacts, or you create new records during data migration, there's a risk that you duplicate records."
  - "Only users with the MERGE DUPLICATES permission set can use this functionality."
  - "Merging records can't be undone. Review the records and the values to keep before you choose **Merge**."
  - "For contacts, you can use functionality to find duplicate contacts before you use the **Merge Duplicate** page."
- Safe to use as: BC's built-in duplicate search is documented for **contacts**, using a hit-percentage threshold (default 60). I found no BC doc describing automatic duplicate search on the vendor card itself. Do not claim BC auto-detects duplicate vendors. Merge is irreversible and permission-gated, which supports "human review before merge".

### 1e. Change log and field monitoring (bank details)
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/across-log-changes (updated 2026-06-17)
  - "The change log lets you track all direct modifications a user makes to data in the database. You specify each table and field that you want the system to log, and then you activate the change log."
  - "Tracking changes can affect performance, which can cost you time, and increase the size of your database, which might cost you money."
  - ("Monitor sensitive fields") "you can monitor important fields and get an email when someone changes a value. For example, you might want to be notified if someone changes your company's IBAN number."
  - Monitored entries contain: "The field where the value changed." / "The original and new values." / "Who made the change, and when they did so."
- Also from 1a page (Tip): "You can change the International Bank Account Number (IBAN) on a vendor bank account without the change affecting your historical credit transfer register entries."
- Safe to use as: BC can log changes and alert on sensitive-field changes, but both must be configured. The change log is off until activated, and you choose tables and fields. Microsoft's IBAN example refers to "your company's IBAN", not vendor bank accounts specifically. A writer may say field monitoring "can be set up on fields such as bank details", but not that BC has a built-in vendor bank account approval workflow. I found no such standard BC feature. AppSource add-ons exist, and they are third-party.

---

## 2. Microsoft Dynamics 365 Finance / Supply Chain Management

### 2a. Onboard vendors (prospective vendor registration)
- URL: https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/vendor-onboarding
- Updated: 2026-09-01
- Quotes (the six steps, verbatim):
  1. "**Data management OData** – Entity import. The initial request is the prospective vendor registration request. Typically, this request comes from a source such as a customer-hosted website that allows anonymous access. ... The requests are imported via the Data management interface."
  2. "**Prospective vendor registration request list page** – Based on the information that is provided in the prospective vendor registration request, a procurement professional decides whether the vendor should be onboarded."
  3. "**User provisioning workflow** – When a procurement professional has verified the information in the incoming request and has decided to continue with the onboarding process, the user request workflow provisions the new user and sends an invitation email to accept the contact person as an authenticated user of Microsoft Dynamics 365."
  4. "**Vendor registration wizard** – The vendor's contact person signs in by using the new user account. They complete a vendor registration wizard to provide information such as addresses, business information, procurement categories, and questionnaire responses."
  5. "**Approval workflow** – A vendor request that includes the registration information is created. This vendor request is submitted to a workflow, and is routed for review and approval."
  6. "**Creation of a vendor master and user role modification** – When the vendor request is approved, a vendor record is created. The user account of the vendor's contact person is either granted permission to vendor collaboration or deactivated."
- More quotes:
  - "The wizard reflects the configuration of the vendor request. The country or region where the vendor does business determines what information is requested in the wizard and what information is mandatory."
  - "To configure the vendor request so that it's submitted automatically to a workflow when the vendor registration wizard is completed, select **Procurement and sourcing parameters** > **Vendor collaboration** and then select **Auto submit prospective vendor registration to workflow**."
  - Status table: "Request pending approval | The vendor request has been routed to the participants for approval, and there's an option to request additional information."
  - "When a vendor request is approved, a vendor account is created, and the status *Approved* appears on both the initial prospective vendor registration request and the vendor request."
  - "For a vendor account to be created when the vendor request is approved, the number sequence for creating vendors from vendor requests must be set to *Auto*."
  - "If a vendor request is rejected, a reason for rejection must be selected in the vendor request."
- Safe to use as: the clearest official end-to-end "request → review → approval → vendor record created" flow. It is a Supply Chain Management (vendor collaboration) feature and depends on configuration: external roles, user request workflow, Entra B2B, and an Auto number sequence.

### 2b. Vendor holds ("On hold")
- URL: https://learn.microsoft.com/en-us/training/modules/configure-accounts-payable-dyn365-finance/8-create-vendors (Microsoft Learn **training** module, not product docs)
- Updated: 2026-12-07
- Quotes ("Vendor holds"):
  - "To apply vendor holds, select the **Vendor** tab, then select the **On hold** button in the **Maintain** group of the Action Pane."
  - "**No** - The vendor has no holds. All types of transactions are permitted."
  - "**Invoice** - No invoices can be created or posted for this vendor."
  - "**All** - All transactions for this vendor are on hold."
  - "**Payment** - No payments can be generated for this vendor. Payments that were generated before the hold was applied can still be posted."
  - "**Requisition** - No requisitions can be generated for this vendor."
  - "**Purchase order** - No purchase orders can be created for this vendor, but you can still process any open invoices or payments for the vendor."
  - "**Never** - Prevents vendors from being put on hold for inactivity."
  - "After selecting a type of vendor hold, select the **Vendor hold release date** and **Reason code** for the vendor hold in the same drop-down menu."
- Safe to use as: hold types in D365 Finance. Cite as Microsoft Learn training content. I found no current product-docs article for the hold options; the other hits were archived AX 2012 pages, which were not used.

### 2c. Vendor change approvals (vendor workflow)
- URL: https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/vendor-workflow
- Updated: 2026-09-01
- Quotes:
  - "When you use the vendor workflow, it sends changes to specific fields to the workflow for approval before adding them to the vendor."
  - "In the list of vendor fields, select the **Enable** checkbox for every field that must be approved before the changes can be made."
  - "**Create change proposals** – All fields are changed except the fields that are enabled for the workflow. The new values for those fields are added to the vendor as proposed changes. The data entity doesn't automatically start the workflow, and you need to submit the proposed changes as required."
  - "After all approvals are completed, the fields are updated with the values that you proposed."
- Safe to use as: change control on existing vendor fields. It must be enabled ("Enable vendor approvals"), and import behaviour depends on the "Data entity behavior" setting.

### 2d. Vendor bank account workflow
- URL: https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/vendor-bank-account-workflow
- Updated: 2026-11-04
- Quotes:
  - "The vendor bank approval workflow ensures that bank data suppliers submit is secure, financially compliant, and protected against fraud. This feature helps reduce the risk of fraud by detecting and preventing unapproved changes."
  - Prerequisite: "Turn on the **Vendor bank account change proposal workflow** feature in feature management."
  - "**Bank account approval (create)** – Set this option to **Yes** to require approval for all new bank account records, regardless of whether the web client is used or records are imported through the data entity."
  - "**Allow changes without approval** – The data entity updates values for all fields without processing the changes through the workflow."
  - "**Create change proposals** – ... The data entity doesn't automatically start the workflow, and you need to submit the proposed changes as required."
  - "On the Action Pane, select **Workflow** > **Submit** to submit the new bank account details for approval. The new bank account record isn't available for use until an approver approves it."
  - "Your changes to protected fields aren't updated until an approver approves them."
  - Review statuses: "**Draft**", "**Approved**", "**Approved, changes not submitted**", "**Approved, pending changes**".
- Safe to use as: strong evidence for "new bank details are unusable until approved", but only when the feature is on and configured. Important caveat for integrations: import behaviour on updates is configurable, and "Allow changes without approval" bypasses the workflow. Version note: I did not see a version number on the live page. A search snippet mentioned 10.0.32 but it was not verified, so do not cite a version.

---

## 3. Oracle Fusion Cloud Procurement (supplier registration → approval → supplier created)

Release used: 26A docs (docs.oracle.com, copyright 2026). Behaviour may differ by release and configuration.

- URL: https://docs.oracle.com/en/cloud/saas/procurement/26a/oaprc/supplier-registration-process.html
  - "Companies and internal users on behalf of companies can use the supplier registration process to submit requests to become suppliers of the buying organization."
  - "Suppliers can be registered with one of the two business relationships, prospective and spend authorized. Prospective suppliers can only participate in negotiation and qualification activities i.e. that do not involve financials, whereas spend authorized suppliers are used for all the transactions including financials."
  - "Regardless of how a supplier is introduced, the buying organization reviews the registration request using a collaborative review process and determines if it wants to consider this company as a new source of supply."
  - "After email verification, you are guided to provide the company information, contacts, addresses, business classifications, bank accounts, products and services categories, and questionnaire responses."
  - "The Approval Management Service facilitates the approval routing of the registration."
- URL: https://docs.oracle.com/en/cloud/saas/procurement/26a/oaprc/supplier-registration-approval-actions.html
  - "Approvers are identified based on the approval rules configured for the registration."
  - "Once all approvals are complete, supplier creation process starts and the requester is notified."
  - "**Reject**: approvers can decide to reject a request if they do not need to onboard the supplier."
- URL: https://docs.oracle.com/en/cloud/saas/procurement/26a/oaprc/supplier-creation-post-registration-request-approval.html
  - "After the registration request is approved and the registration approval notifications are sent, the application automatically creates the supplier in the Supplier Master."
  - "If the newly created supplier has a business relationship of spend authorized, a separate spend authorization approval request is started upon creation of the supplier. This additional approval review ensures the supplier record is ready for transaction processing. Unless the spend authorization request is approved, the supplier's business relationship is maintained as None."
  - "After the spend authorization request is approved, a supplier site is created for each address in the procurement BU for which the registration request was created."
- Safe to use as: a second-vendor example showing that "created" and "usable for spend" are separate states (registration approval, then spend authorization). Note: the extracted text has a stray encoding character in "supplier's". I normalised it to an apostrophe.

---

## 4. API first vs UI automation

- URL: https://learn.microsoft.com/en-us/training/modules/robotic-process-automation/1-introduction (Microsoft Learn training, updated 2026-10-27)
  - "Many legacy applications don't have a method for accessing their data or functionality except through their user interface."
  - "RPA enables the automation of applications that don't have an API that can be used for such automation tasks."
  - "If a connector isn't available, you can create a custom connector if the service has a modern REST API. If an API isn't available, then Power Automate for desktop flows are available."
  - "Desktop flows can also be used for situations where an API is available, but the API doesn't expose all operations that are available in the application's UI."
  - "During design, the solution architect should separate flows into smaller automations so that you don't have a single automation that covers the entire process."
- URL: https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction (updated 2026-08-24)
  - "... or even an employee of a large enterprise who automates data entry on an ERP system, Power Automate is designed for you."
  - "You can interact with the machine by using application UI elements, images, or coordinates."
- Safe to use as: Microsoft's ordering is connector, then custom connector (REST API), then desktop flow when no API exists. It also says UI automation can fill API gaps. NOT found: an official Microsoft or UiPath sentence saying UI automation "breaks when the UI changes". The older desktop-flows/overview page that a search snippet credited with "highly reliable through software UI updates" now redirects to the introduction page, and the phrase could not be verified. The UiPath selectors URL returned 404. Do not quote any brittleness claim. If needed, describe it as the writer's own practical observation.

---

## 5. NIST CSF 2.0, GV.SC (Cybersecurity Supply Chain Risk Management)

- Source: NIST CSWP 29, *The NIST Cybersecurity Framework (CSF) 2.0*, February 26, 2024. https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf (doi 10.6028/NIST.CSWP.29). Text extracted from the official PDF, pp. 17–18.
- Category: "Cybersecurity Supply Chain Risk Management (GV.SC): Cyber supply chain risk management processes are identified, established, managed, monitored, and improved by organizational stakeholders"
- "GV.SC-01: A cybersecurity supply chain risk management program, strategy, objectives, policies, and processes are established and agreed to by organizational stakeholders"
- "GV.SC-02: Cybersecurity roles and responsibilities for suppliers, customers, and partners are established, communicated, and coordinated internally and externally"
- "GV.SC-03: Cybersecurity supply chain risk management is integrated into cybersecurity and enterprise risk management, risk assessment, and improvement processes"
- "GV.SC-04: Suppliers are known and prioritized by criticality"
- "GV.SC-05: Requirements to address cybersecurity risks in supply chains are established, prioritized, and integrated into contracts and other types of agreements with suppliers and other relevant third parties"
- "GV.SC-06: Planning and due diligence are performed to reduce risks before entering into formal supplier or other third-party relationships"
- "GV.SC-07: The risks posed by a supplier, their products and services, and other third parties are understood, recorded, prioritized, assessed, responded to, and monitored over the course of the relationship"
- "GV.SC-08: Relevant suppliers and other third parties are included in incident planning, response, and recovery activities"
- "GV.SC-09: Supply chain security practices are integrated into cybersecurity and enterprise risk management programs, and their performance is monitored throughout the technology product and service life cycle"
- "GV.SC-10: Cybersecurity supply chain risk management plans include provisions for activities that occur after the conclusion of a partnership or service agreement"
- Safe to use as: framework outcomes, which the CSF itself treats as voluntary. GV.SC-04, -06 and -07 map to risk tiering, pre-onboarding due diligence and ongoing monitoring. Do not call them "requirements" or "mandatory". NIST SP 800-161r1 was not fetched, so do not cite it.

---

## 6. UK NCSC supply chain security principles

- Collection: https://www.ncsc.gov.uk/collection/supply-chain-security/principles-supply-chain-security. "a series of 12 principles, designed to help you establish effective control and oversight of your supply chain" (from the fetch summary; reviewed 22 October 2025).
- "I. Understand the risks": https://www.ncsc.gov.uk/collection/supply-chain-security/principles-supply-chain-security/understand-the-risks (Published 14 February 2019; Reviewed 22 October 2025; Version 1.0)
  - "1. Understand what needs to be protected and why"
  - "2. Know who your suppliers are and build an understanding of what their security looks like"
  - "3. Understand the security risk posed by your supply chain"
  - "Until you have a clear picture of your supply chain, it will be very hard to establish any meaningful control over it."
  - "It may be useful to group different lines of work, contracts or suppliers into different risk profiles, based on considerations such as: the impact on your operations of any loss, damage or disruption, the capability of likely threats, the nature of the service they are providing, the type and sensitivity of information they are processing etc."
- "II. Establish control": https://www.ncsc.gov.uk/collection/supply-chain-security/principles-supply-chain-security/ii-establish-control (Published 28 January 2018; Reviewed 22 October 2025; Version 1.0)
  - "5. Set and communicate minimum security requirements for your suppliers"
  - "You should set minimum security requirements for suppliers which are justified, proportionate and achievable."
  - "Consider setting different protection requirements for different types of contracts, based on the risk associated with them - avoid situations where you force all your suppliers to deliver the same set of security requirements when it may not be proportionate or justified to do so."
  - "Require prospective suppliers to provide evidence of their approach to security and their ability to meet the minimum security requirements you have set at different stages of the contract competition."
- Safe to use as: UK government guidance supporting risk-tiered (proportionate) onboarding checks rather than one questionnaire for all suppliers.

---

## 7. Fuzzy / duplicate matching

- Power Query fuzzy merge: https://learn.microsoft.com/en-us/power-query/merge-queries-fuzzy-match (updated 2024-12-18)
  - "**Similarity threshold (optional)**: A value between 0.00 and 1.00 that provides the ability to match records above a given similarity score. A threshold of 1.00 is the same as specifying an exact match criteria. ... By default, this value is set to 0.80."
  - "Note the values you get for the similarity scores of each value. These scores can help you with further transformations if needed to determine if you should lower or raise your similarity threshold."
  - "Power Query uses the Jaccard similarity algorithm to measure the similarity between pairs of instances."
- How fuzzy matching works: https://learn.microsoft.com/en-us/power-query/fuzzy-matching (updated 2025-08-30)
  - "By default, Power Query uses a similarity threshold of 0.8 (or 80%). The minimum value of 0.00 causes all values with any level of similarity to match each other, and the maximum value of 1.00 only allows exact matches."
  - "The threshold defines the lower limit of the similarity score that's acceptable to assign the value to a cluster."
  - NOT FOUND verbatim: the search-snippet line "The lower the threshold, the higher the likelihood of getting unwanted matches." did not appear in either fetched page. Do not quote it.
- Dataverse duplicate detection: https://learn.microsoft.com/en-us/power-platform/admin/detect-duplicate-records (updated 2026-08-14)
  - "Duplicate records can creep into your data when you or others enter data manually or import data in bulk."
  - "The **Matched records** section shows the possible duplicate records."
  - "You have an option to ignore the duplicates and save the new or updated record or merge the duplicate records."
- BC (see 1d): default "Search Hit %" of 60, and "Merging records can't be undone."
- Safe to use as: fuzzy matching produces scored or "possible" matches against a tunable threshold, and the products show possible duplicates for a user to decide on. Supports "flag for review, don't auto-merge".

---

## 8. Idempotency and retries for writes

- Azure Architecture Center, Retry pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/retry (updated 2026-11-24)
  - "Consider whether the operation is idempotent. If so, it's inherently safe to retry. Otherwise, retries could cause the operation to be executed more than once, with unintended side effects. For example, a service might receive the request, process the request successfully, but fail to send a response. At that point, the retry logic might re-send the request, assuming that the first request wasn't received."
  - "Log all connectivity failures that cause a retry so that underlying problems with the application, services, or resources can be identified."
- Stripe API, Idempotent requests: https://docs.stripe.com/api/idempotent_requests (no date shown)
  - "The API supports idempotency for safely retrying requests without accidentally performing the same operation twice. When creating or updating an object, use an idempotency key. Then, if a connection error occurs, you can safely repeat the request without risk of creating a second object or performing the update twice."
  - "Avoid using sensitive data (for example, email addresses or personal identifiers) as idempotency keys."
- Safe to use as: the general principle (non-idempotent create retries can create duplicates; use a unique request key). Stripe is an example of one API's mechanism. Do not imply ERP vendor APIs support idempotency keys. I verified none.

---

## 9. Audit logging

- NIST SP 800-53 Rev. 5 (OSCAL catalog v5.2.0, NIST official repo usnistgov/oscal-content, last-modified 2026-10-22), **AU-3 Content of Audit Records**:
  - "Ensure that audit records contain information that establishes the following: a. What type of event occurred; b. When the event occurred; c. Where the event occurred; d. Source of the event; e. Outcome of the event; and f. Identity of any individuals, subjects, or objects/entities associated with the event."
  - Source file: https://raw.githubusercontent.com/usnistgov/oscal-content/main/nist.gov/SP800-53/rev5/json/NIST_SP-800-53_rev5_catalog.json (human page: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final). The CPRT web catalog would not render for the fetcher.
- OWASP Logging Cheat Sheet (source markdown from the OWASP CheatSheetSeries GitHub master, which is what cheatsheetseries.owasp.org renders; the rendered site page itself fetched only as a summary):
  - "The application logs must record "when, where, who and what" for each event."
  - Under "Where possible, always log": "Use of systems administrative privileges or access by application administrators including all actions by those users" and "Data import and export including screen-based reports"
  - Under "Optionally consider": "Data changes"
  - "There is no one size fits all solution, and a blind checklist approach can lead to unnecessary "alarm fog" that means real problems go undetected."
- Safe to use as: what an onboarding audit trail should capture (who, what, when, where, outcome). Note that OWASP lists "Data changes" as *optional*, not "always log". Don't misstate it.

---

## Strongest quotable claims (top 14)

1. D365 SCM: "When the vendor request is approved, a vendor record is created." (vendor-onboarding, 2026-09-01)
2. D365 SCM: "Based on the information that is provided in the prospective vendor registration request, a procurement professional decides whether the vendor should be onboarded."
3. D365 Finance: "The new bank account record isn't available for use until an approver approves it." (vendor-bank-account-workflow, 2026-11-04; feature must be on)
4. D365 Finance: "This feature helps reduce the risk of fraud by detecting and preventing unapproved changes."
5. D365 Finance: "**Allow changes without approval** – The data entity updates values for all fields without processing the changes through the workflow." (integration bypass caveat)
6. BC: "**Payment** | New payments can't be created for this vendor." / "**All** | No transactions are allowed for this vendor."
7. BC: "the **Vendor Approval Workflow** workflow template has a primary when event **Approval of a vendor is requested**."
8. BC: "When a user is both a requestor and an approver ... Their requests are always approved automatically."
9. BC: "Merging records can't be undone."
10. Oracle Fusion: "Unless the spend authorization request is approved, the supplier's business relationship is maintained as None."
11. Microsoft Learn: "If an API isn't available, then Power Automate for desktop flows are available."
12. NIST CSF 2.0: "GV.SC-06: Planning and due diligence are performed to reduce risks before entering into formal supplier or other third-party relationships"
13. Azure Retry pattern: "Otherwise, retries could cause the operation to be executed more than once, with unintended side effects."
14. NCSC: "You should set minimum security requirements for suppliers which are justified, proportionate and achievable."

## Claims the writer must NOT make

- That every ERP has the same onboarding flow, approval engine, or integration method (BC, D365 F/SCM and Oracle Fusion differ, and each depends on configuration and licensing).
- That BC has a built-in vendor bank account approval workflow (not found; BC offers change log and field monitoring, and AppSource add-ons are third-party).
- That BC automatically detects duplicate vendors on the vendor card (documented automatic duplicate search is for contacts).
- That D365's bank account workflow is on by default or covers imports in all cases (it needs feature management and parameters; the data entity can be set to "Allow changes without approval").
- That fuzzy matching should auto-merge records, or that a similarity score proves two records are the same supplier (scores are thresholds; merges are irreversible in BC).
- That Power Query fuzzy matching or Dataverse duplicate detection is a built-in feature of BC, D365 Finance or Oracle vendor screens.
- That NIST CSF GV.SC outcomes are legal requirements or certifications (CSF is voluntary guidance), or anything sourced from SP 800-161r1 (not fetched).
- Any quoted sentence that UI/RPA automation "breaks" or is "brittle" (no official verbatim source found). Keep it as practical experience, unquoted.
- That ERP vendor-create APIs support idempotency keys (only Stripe's mechanism was verified, as an example).
- That approval workflows alone prevent payment fraud. Microsoft says the bank feature "helps reduce the risk", not that it eliminates it.
- Specific D365 version numbers (for example "10.0.32") for the bank account workflow (not verified on the live page).
- That OWASP says to always log all data changes ("Data changes" is in its optional list).

## Load log

Loaded (verbatim): BC register vendors, block vendors, approval workflows (use/set up/approval users/templates/workflow overview), merge duplicates, set up contacts (duplicate search), auditing changes. D365 SCM vendor onboarding, D365 Finance vendor workflow, vendor bank account workflow, Learn training "Create vendors" (holds), Learn training RPA introduction, Power Automate desktop flows introduction. Power Query fuzzy matching and fuzzy merge, Dataverse duplicate detection, Azure Retry pattern, Stripe idempotent requests. NIST CSWP 29 PDF, NIST 800-53 OSCAL (AU-3), NCSC principles pages I and II (curl), OWASP cheat sheet (GitHub source), Oracle Fusion 26A (3 pages, curl).

Failed or replaced: BC `purchasing-register-new-vendors` (404; replaced by `purchasing-how-register-new-vendors`). D365 `finance/accounts-payable/vendor-onboarding` (404; replaced by the supply-chain path). BC `marketing-search-duplicate-contacts` (404; replaced by marketing-setup-contacts). nist.gov CSF Govern document (404; replaced by CSWP 29 PDF). NCSC `/understand-the-risks` and `/establish-control` short URLs (404; replaced by the full principle paths). CSRC CPRT (JS-only; replaced by OSCAL JSON). OWASP rendered page (summary only; replaced by GitHub markdown). Power Automate desktop-flows/overview (now redirects to the introduction page). UiPath about-selectors (404, no replacement). No current D365 Finance product-docs article on hold types was found (used the Learn training module).
