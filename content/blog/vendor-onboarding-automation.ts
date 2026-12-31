// content/blog/vendor-onboarding-automation.ts
// Research, keyword ownership and sources: VENDOR_ONBOARDING_AUTOMATION_SEO_AUDIT.md (repo root, 16 Dec 2026) and
// content/seo-content/blog-vendor-onboarding-automation-seo/ (02 competitors, 03 keywords, 06 evidence A and B, fact check, 10 images).
// Primary keyword: "vendor onboarding automation" (secondary: "supplier onboarding automation"). Angle: a controlled
// workflow from internal request to an active supplier record. Submitted is not verified; verified is not approved;
// approved is not active. Covers classification, risk-based requirements, data validation vs evidence verification,
// approvals, exceptions, duplicate review, ERP write-back with controlled release, bank-detail changes and metrics.
// Supports three services: /services/business-process-automation (stages, owners, approval paths, exceptions),
// /services/robotic-process-automation (legacy systems without a usable API only), /services/data-and-integration
// (identity matching, field mapping, source of truth, sync, error logging).
// Keyword boundaries (owned elsewhere: anchor text or body only, never in title, H1, H2s or keywords):
//   "approval workflow automation", "purchase to payment automation" (BPA service); "customer onboarding automation",
//   "client onboarding automation", "employee onboarding automation"; "CRM and ERP integration"; "document extraction
//   accuracy"; "processes suitable for RPA"; invoice approval (/solutions/invoice-automation); requisition approval.
// Evidence rules: ERP behavior described as that product's documented, configuration-dependent behavior; no claim that
// every ERP works the same way; no loss statistics (the finance hub uses them); no legal or tax advice beyond what the
// IRS, OFAC and GAO pages say; TIN matching, sanctions searches, certificates of insurance and OCR never presented as
// proof of legitimacy. No Clickmasters clients, results or prices. Examples illustrative. No links in FAQs.
// 28 Dec 2026: "supplier onboarding automation" worked in (about 8); periodic reviews and vendor offboarding section plus two FAQs added. No new third-party facts.
// 30 Dec 2026: Search Console queries worked in: "automated supplier onboarding", software and feature questions (new H2, criteria
// only, no products named), and contractor onboarding (FAQ). "Customer/employee onboarding" stays owned elsewhere.
import type { BlogArticle } from './types';

const IMG = '/images/blog/vendor-onboarding-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

const IRS_W9 = 'https://www.irs.gov/forms-pubs/about-form-w-9';
const IRS_W9_REQUESTER = 'https://www.irs.gov/instructions/iw9';
const IRS_BACKUP = 'https://www.irs.gov/businesses/small-businesses-self-employed/backup-withholding';
const IRS_TIN_MATCHING = 'https://www.irs.gov/tax-professionals/taxpayer-identification-number-tin-matching';
const IRS_W8BENE = 'https://www.irs.gov/forms-pubs/about-form-w-8-ben-e';
const OFAC_FAQ = 'https://ofac.treasury.gov/faqs/topic/1501';
const OFAC_SEARCH = 'https://sanctionssearch.ofac.treas.gov/';
const OFAC_FRAMEWORK = 'https://ofac.treasury.gov/media/16331/download';
const IC3_PSA = 'https://www.ic3.gov/PSA/2020/PSA200406';
const NCSC_BOARD =
  'https://www.ncsc.gov.uk/collection/board-toolkit/principle-e-assurance-and-oversight/implementing-effective-cyber-security-measures';
const NCSC_CONTROL =
  'https://www.ncsc.gov.uk/collection/supply-chain-security/principles-supply-chain-security/ii-establish-control';
const PAYUK_COP = 'https://www.wearepay.uk/what-we-do/overlay-services/confirmation-of-payee/faqs/';
const EU_VIES = 'https://europa.eu/youreurope/business/taxation/vat/check-vat-number-vies/index_en.htm';
const UCB_COI = 'https://live-magnes-wp.pantheon.berkeley.edu/wp-content/uploads/2021/08/05_UCB_Certificate_Insurance_info.pdf';
const GAO_GREEN_BOOK = 'https://www.gao.gov/assets/gao-25-107721.pdf';
const NIST_CSF = 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf';
const BC_BLOCK = 'https://learn.microsoft.com/en-us/dynamics365/business-central/payables-how-block-vendors';
const BC_TEMPLATES = 'https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-create-workflows-from-workflow-templates';
const BC_APPROVERS = 'https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users';
const BC_MERGE = 'https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-merge-duplicate-records';
const BC_CHANGE_LOG = 'https://learn.microsoft.com/en-us/dynamics365/business-central/across-log-changes';
const D365_ONBOARDING = 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/vendor-onboarding';
const D365_BANK = 'https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/vendor-bank-account-workflow';
const ORACLE_CREATION =
  'https://docs.oracle.com/en/cloud/saas/procurement/26a/oaprc/supplier-creation-post-registration-request-approval.html';
const MS_RPA = 'https://learn.microsoft.com/en-us/training/modules/robotic-process-automation/1-introduction';
const DATAVERSE_DUPES = 'https://learn.microsoft.com/en-us/power-platform/admin/detect-duplicate-records';
const AZURE_RETRY = 'https://learn.microsoft.com/en-us/azure/architecture/patterns/retry';

export const vendorOnboardingAutomation: BlogArticle = {
  slug: 'vendor-onboarding-automation',
  title: 'Vendor Onboarding Automation: A Guide | Clickmasters',
  metaDescription:
    'Vendor onboarding automation, step by step: classify suppliers by risk, verify evidence, route approvals, stop duplicates and release the ERP record last.',
  keywords:
    'vendor onboarding automation, supplier onboarding automation, vendor onboarding process steps, vendor onboarding workflow, supplier onboarding checklist, vendor approval workflow, supplier document verification, supplier data validation, duplicate vendor records, vendor bank account change verification, vendor master data, automated supplier onboarding, vendor onboarding software, contractor onboarding',
  h1: 'Vendor Onboarding Automation: From Supplier Request to Approved Vendor',
  excerpt:
    'How to move a new supplier from an internal request to an approved, usable supplier record: risk-based requirements, data validation versus evidence verification, approvals, exceptions, duplicate checks, bank-detail controls and controlled release in the ERP.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Process Automation',
  datePublished: '2026-12-16',
  dateModified: '2026-12-30',
  readMinutes: 17,
  intro: [
    'A department needs a new supplier by Friday. Someone emails the supplier for “your details”. A tax form and a bank letter come back as attachments. Accounts payable keys them into the ERP, and the first purchase order goes out. Nobody can say later who approved the supplier, which checks were done, or why there are now two records for the same company.',
    'Vendor onboarding automation replaces that chain of emails with a controlled workflow. It collects what the supplier type needs, checks it and routes it for approval. It creates the supplier record only when every gate has passed. Procurement teams often call it supplier onboarding automation; this guide uses both words.',
    'The central rule is simple. **A supplier submitting a form does not mean the supplier has been verified, and a verified document does not mean the supplier has been approved.** Automation can coordinate collection, validation, routing, reminders and record creation. It should never turn a submission into an approval.',
  ],
  keyTakeaways: [
    'Classify the supplier first: a one-off office supplier and a contractor with system access need different checks.',
    'Data validation checks fields; evidence verification checks documents. AI extraction helps with the first, not the second.',
    'Approval authority comes from your written policy. Create the ERP record only after approval, or create it blocked, and release it last.',
    'Possible duplicates go to a person. Confirm bank changes through contact details you already hold.',
  ],
  sections: [
    {
      heading: 'What is vendor onboarding automation?',
      blocks: [
        {
          type: 'p',
          text: '**Vendor onboarding automation uses workflow, integration and, where useful, AI tools to move a new supplier from an internal request to an approved, active supplier record.** Each check, approval and record update happens in a set order and is logged. It sits between choosing a supplier and paying one. Many teams call the same thing supplier onboarding automation; this guide treats the two terms as one process.',
        },
        {
          type: 'p',
          text: 'Three terms are often mixed up. **Supplier discovery** is finding and comparing possible suppliers. **Supplier qualification** is deciding whether a supplier meets your requirements for a type of work. **Supplier activation** is making the supplier usable in your systems, so purchase orders can be raised and invoices paid. Onboarding connects qualification to activation, and a supplier can be qualified for one activity without being active for any.',
        },
        {
          type: 'p',
          text: 'Some ERPs make this distinction explicit. In Oracle Fusion Procurement, a supplier registered as spend authorized needs a separate spend authorization approval after it is created. Only then can it be used for transactions. [Until it is approved](' +
            ORACLE_CREATION +
            ') “the supplier’s business relationship is maintained as None.”',
        },
        {
          type: 'p',
          text: 'It is also a different process from [customer onboarding automation](/blog/customer-onboarding-automation), which starts with a signed deal. Vendor onboarding starts with an internal need. It ends with a supplier you are allowed to buy from and pay, and it involves different people, evidence and risks.',
        },
      ],
    },
    {
      heading: 'Why manual supplier onboarding breaks down',
      blocks: [
        {
          type: 'p',
          text: 'Manual onboarding rarely fails in one step. It fails through small gaps that add up, and each one is a gap supplier onboarding automation is meant to close:',
        },
        {
          type: 'list',
          items: [
            'Supplier information arrives by email, in different formats, from different people.',
            'Each department uses its own registration form, so the same supplier is asked for the same details twice.',
            'Documents are missing, unsigned or out of date, and nobody notices until an audit.',
            'Checks are done by whoever has time, with no record of what was checked.',
            'Nobody is sure who must approve a new supplier, so requests wait in inboxes.',
            'A supplier already in the system is added again under a trading name.',
            'Bank details are copied by hand from a PDF, and a later “change of account” email is accepted without a call.',
            'The supplier is made active in the ERP before all checks are finished, because a purchase order is urgent.',
          ],
        },
        {
          type: 'p',
          text: 'The results are practical: delayed purchases, duplicate payments and payments to the wrong account. Audit findings are hard to answer because the evidence lives in personal mailboxes. The fix is not just a better form. It is a process with defined stages, owners and exit conditions, which is the core of [business process automation](/services/business-process-automation).',
        },
      ],
    },
    {
      heading: 'The complete vendor onboarding automation workflow',
      blocks: [
        {
          type: 'p',
          text: 'The workflow below is the core of supplier onboarding automation: six gates, each with an exit path, so every case either moves forward or stops with a clear reason and an owner.',
        },
        {
          type: 'figure',
          src: `${IMG}/vendor-onboarding-flow-1920.webp`,
          srcSet: srcSet('vendor-onboarding-flow'),
          alt: 'Vendor onboarding workflow: six gates from an internal supplier request to a released supplier record, each with its exit path: a possible existing supplier is matched for review instead of duplicated, an unclear risk tier is decided by procurement first, missing, expired or unreadable documents pause the case with one specific request, conflicting values are held for a named reviewer, rejected or conditional approvals are recorded with reasons, and a failed ERP write is retried safely and logged.',
          width: 1920,
          height: 2679,
        },
        {
          type: 'p',
          text: 'The figure groups the workflow into six gates. The list below breaks them into the 12 vendor onboarding process steps, in order. Each step has a condition that must be true before the supplier moves on.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Internal request.** A named requester asks for a new supplier through one intake form, not email. Exit: the request is complete.',
            '**Business justification.** The requester states what will be bought, expected spend and the budget owner. Exit: the budget owner confirms the need.',
            '**Duplicate check.** The workflow searches existing supplier records before contacting anyone. Exit: no match, or a person has decided the match is a different supplier.',
            '**Supplier classification.** Procurement sets a category and risk tier. Exit: a tier is recorded, which decides what comes next.',
            '**Information collection.** The supplier completes a registration form built for its tier. Exit: every required field is filled in.',
            '**Document collection.** The supplier uploads the documents its tier needs. Exit: every required document is present.',
            '**Validation and verification.** Fields are checked by rules; documents are checked as evidence. Exit: every check has passed or has a recorded exception.',
            '**Risk reviews.** Applicable reviews (finance, legal, security, compliance) are completed. Exit: each required review has an outcome.',
            '**Internal approval.** The approvers your policy names for this tier sign off. Exit: all required approvals recorded.',
            '**Exception resolution.** Open conditions and exceptions are closed or formally accepted by someone with authority. Exit: none left open.',
            '**Supplier record creation.** The approved data is written to the ERP and other systems, blocked from use. Exit: the write succeeded and was checked.',
            '**Authorized status.** The record is released for the activities it was approved for, and the supplier and requester are told. Exit: the supplier is active, with its evidence kept.',
          ],
        },
        {
          type: 'p',
          text: 'Independent steps can run in parallel: legal can review terms while finance checks tax details. But no exit condition should be skippable, and nothing after step 9 happens without the approvals before it.',
        },
      ],
    },
    {
      heading: 'Supplier classification and risk-based requirements',
      blocks: [
        {
          type: 'p',
          text: 'Giving every supplier the same checklist wastes effort on low-risk suppliers and under-checks the risky ones. Classify first, then set requirements by class. The UK National Cyber Security Centre makes the same point for security, warning against [forcing all suppliers](' +
            NCSC_CONTROL +
            ') to meet “the same set of security requirements when it may not be proportionate or justified to do so.” NIST’s Cybersecurity Framework 2.0, which most private organizations adopt voluntarily, lists among its outcomes that [“suppliers are known and prioritized by criticality”](' +
            NIST_CSF +
            ') and that due diligence is done before formal supplier relationships begin.',
        },
        {
          type: 'p',
          text: 'Useful factors include what is supplied, how critical it is and how much money is at stake. Add access to your systems or sensitive data, location, industry rules, how much operations depend on the supplier, and whether it uses subcontractors. There is no universal scoring standard; the table below is an illustration of how tiers might be set, not a recommendation for your business.',
        },
        {
          type: 'table',
          caption: 'Illustrative supplier tiers (examples only; your policy decides the real criteria)',
          head: ['Tier', 'Example supplier', 'Why', 'Typical extra requirements'],
          rows: [
            ['Low', 'Office supplies bought occasionally by card or small invoice', 'Low spend, no access to systems or data', 'Core details, tax form, bank details'],
            ['Medium', 'Recurring maintenance or facilities contractor working on site', 'Physical access, safety and liability exposure', 'Insurance evidence, relevant licenses, signed terms'],
            ['High', 'Software or service provider handling customer or employee data', 'Access to sensitive data or systems', 'Security questionnaire, data processing terms, security review'],
            ['Critical', 'Sole supplier of a component or service operations depend on', 'Disruption would stop operations', 'Financial and continuity review, senior approval, scheduled re-review'],
          ],
        },
        {
          type: 'p',
          text: 'A low-risk office supplies vendor may need only identity, tax and payment checks. A supplier that will host your customer data needs those plus a security review and contract terms. Classification also decides who approves, so it should be set by procurement, not guessed by the workflow.',
        },
      ],
    },
    {
      heading: 'Which information and documents to collect',
      blocks: [
        {
          type: 'p',
          text: 'The right supplier onboarding checklist depends on the supplier’s location, role and risk tier, and on your own policies. The table is an illustrative starting point for a US business, not a universal list.',
        },
        {
          type: 'table',
          caption: 'Illustrative vendor onboarding information and documents',
          head: ['Item', 'Typically required for', 'What it supports'],
          rows: [
            ['Legal business name, trading name, registered address', 'All suppliers', 'Identity of the legal entity you will contract with and pay'],
            ['Business registration details', 'All business suppliers', 'That the entity is registered where it says it is'],
            ['Form W-9 (US) or Form W-8BEN-E (foreign entity)', 'Suppliers paid amounts that may be reportable or subject to withholding', 'Tax identification and status, as the IRS forms define them'],
            ['Primary, accounts and escalation contacts', 'All suppliers', 'Who to call, including for payment changes later'],
            ['Products or services supplied', 'All suppliers', 'Classification and approval routing'],
            ['Bank or payment details', 'Suppliers you will pay electronically', 'Where payments go (with the controls described below)'],
            ['Certificate of insurance', 'Suppliers working on site or carrying liability risk', 'Evidence that coverage was reported; not proof of rights'],
            ['Licenses or certifications', 'Regulated trades and services', 'That the supplier is permitted to do the work'],
            ['Security questionnaire or reports', 'Suppliers with system or data access', 'Input to the security review'],
            ['Signed policies, terms or data processing agreement', 'Depends on contract and data involved', 'Agreed obligations'],
          ],
        },
        {
          type: 'p',
          text: 'Tax forms are a good example of why the details matter. The IRS describes Form W-9 as the form a payee uses [to provide its correct taxpayer identification number](' +
            IRS_W9 +
            ') to a payer who must file an information return. If a payee does not provide a correct TIN, the payer may have to [withhold at 24 percent](' +
            IRS_BACKUP +
            '). Foreign entities generally use [Form W-8BEN-E](' +
            IRS_W8BENE +
            ') or another W-8 form instead. Your tax adviser, not the workflow, should decide which form applies to which supplier.',
        },
      ],
    },
    {
      heading: 'Supplier data validation versus supplier document verification',
      blocks: [
        {
          type: 'p',
          text: 'These are two different checks, and most onboarding problems come from treating one as the other.',
        },
        {
          type: 'callout',
          title: 'The distinction',
          text: '**Data validation** checks whether information is complete, correctly formatted, consistent and acceptable under defined rules. **Document verification** checks whether supporting evidence is genuine, relevant, current and sufficient for the decision being made.',
        },
      ],
      subsections: [
        {
          heading: 'Supplier data validation: rules a system can apply',
          blocks: [
            {
              type: 'list',
              items: [
                'Required fields are present, and file types are ones the workflow accepts.',
                'Formats are correct: a US EIN has nine digits, a postal code matches the country, an email address is well formed.',
                'The legal name is the same on the form, the tax form and the bank letter; the address is consistent across documents.',
                'Identifiers pass the checks available to you. The IRS offers [TIN Matching](' +
                  IRS_TIN_MATCHING +
                  ') to payers that file information returns; it checks a name and TIN combination. The EU’s [VIES service](' +
                  EU_VIES +
                  ') reports whether an EU VAT number is valid.',
                'Expiry dates on certificates and licenses are later than the planned start of work.',
                'The submission is not a duplicate of one already received.',
              ],
            },
            {
              type: 'p',
              text: 'Passing these checks means the data is usable. It does not mean the supplier is who it claims to be. A TIN match confirms that a name and number belong together. It does not show the business is legitimate, or that the person emailing you speaks for it.',
            },
          ],
        },
        {
          heading: 'Supplier document verification: judging the evidence',
          blocks: [
            {
              type: 'p',
              text: 'Verification asks whether a document proves what you need it to prove. Pages may be missing. A certificate may name a parent company, not the entity you are contracting with. Some documents even say what they are not. The sample certificate of insurance header shown in [UC Berkeley’s supplier guidance](' +
                UCB_COI +
                ') reads: “This certificate is issued as a matter of information only and confers no rights upon the certificate holder.” Where coverage matters, your policy may need more than the certificate.',
            },
            {
              type: 'p',
              text: 'Supplier document verification therefore needs a reviewer, or a check against an authoritative source, for anything the approval depends on. The workflow’s job is to show the reviewer exactly what to look at and record what they decided.',
            },
          ],
        },
        {
          heading: 'Where AI document extraction helps, and where it stops',
          blocks: [
            {
              type: 'p',
              text: 'AI extraction can read a submitted W-9, bank letter or certificate and pull out names, numbers and dates. The workflow can then compare them with the form and flag conflicts. That saves keying and catches errors early. Extraction tools such as [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software) are good at this.',
            },
            {
              type: 'p',
              text: 'But reading a document correctly is not proof that the document is genuine. OCR can read a forged bank letter as accurately as a real one. Treat extracted values as data to validate, and measure how often they are wrong. The practices in [how to verify AI-extracted data](/blog/document-extraction-accuracy) apply before any extracted field skips a person.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Risk reviews and the vendor approval workflow',
      blocks: [
        {
          type: 'p',
          text: 'Different functions review different risks. Procurement owns the commercial decision and the classification. Finance and accounts payable check tax and payment details. Legal reviews terms. Compliance runs any screening your policy requires. Information security reviews suppliers with system or data access. Operations or the requesting department confirms the supplier can do the work.',
        },
        {
          type: 'p',
          text: 'Sanctions screening is one review that often belongs here. OFAC states that [U.S. persons are generally prohibited](' +
            OFAC_FAQ +
            ') from dealing with people and entities on its SDN List. Its [Sanctions List Search](' +
            OFAC_SEARCH +
            ') returns possible matches using approximate string matching. OFAC warns that using it “is not a substitute for undertaking appropriate due diligence.” OFAC’s [compliance framework](' +
            OFAC_FRAMEWORK +
            ') encourages a risk-based program that considers the supply chain. A possible match is a reason for a trained person to review, never an automatic rejection or clearance.',
        },
        {
          type: 'table',
          caption: 'Illustrative vendor approval matrix (thresholds and roles are examples, not recommendations)',
          head: ['Tier', 'Required reviews', 'Approvers', 'Can be conditionally approved?'],
          rows: [
            ['Low', 'Tax and payment details', 'Procurement', 'Yes, for a missing non-critical document with a due date'],
            ['Medium', 'Plus insurance, licenses and signed terms', 'Procurement and budget owner', 'Yes, but not for missing insurance before on-site work'],
            ['High', 'Plus security review and data terms', 'Procurement, budget owner, information security', 'Only with a named owner for each open condition'],
            ['Critical', 'Plus financial and continuity review', 'As above, plus a senior manager', 'Only with sign-off from the senior approver'],
          ],
        },
        {
          type: 'p',
          text: 'A vendor approval workflow should enforce separation of duties. The person who requests or sets up a supplier should not approve it or pay it. The U.S. Government Accountability Office’s internal control standard describes [segregation of duties](' +
            GAO_GREEN_BOOK +
            ') as dividing key duties “so that no one individual controls all key aspects of a transaction or event.” The standard is written for federal agencies but is widely used as a reference. It notes that collusion between employees can still defeat segregation of duties. ERP configuration matters here. Microsoft’s Business Central documentation warns that when the same user is both a requester and an approver, [“their requests are always approved automatically.”](' +
            BC_APPROVERS +
            ')',
        },
        {
          type: 'p',
          text: 'The approval path itself must come from your documented policy. The workflow can route, remind and escalate; it cannot decide who has authority. If it is not written down yet, write it before you automate anything. Make AI’s role explicit too, as part of your [AI governance framework](/blog/ai-governance-framework-growing-businesses).',
        },
      ],
    },
    {
      heading: 'Handling missing documents and other exceptions',
      blocks: [
        {
          type: 'p',
          text: 'Exceptions are where onboarding workflows succeed or fail. Every exception needs a detection rule, an owner, an action and a decision on whether the case pauses.',
        },
        {
          type: 'table',
          caption: 'Illustrative exception handling for a vendor onboarding workflow',
          head: ['Exception', 'Detected by', 'Owner', 'Required action', 'Pause?'],
          rows: [
            ['Required document missing', 'Checklist for the tier', 'Procurement', 'One specific request to the supplier, with reminders', 'Yes, for that gate'],
            ['Document expired or expiring soon', 'Expiry date rule', 'Procurement', 'Request a current version', 'Yes, if expired'],
            ['Supplier details conflict across documents', 'Cross-field comparison', 'Finance or procurement reviewer', 'Ask the supplier to explain or correct; never auto-correct', 'Yes'],
            ['Required field blank', 'Field validation', 'Supplier (prompted by the form)', 'Form will not submit without it', 'Yes'],
            ['Document cannot be read', 'Extraction or file check fails', 'Procurement', 'Request a clear copy', 'Yes, for that document'],
            ['Supplier appears to already exist', 'Duplicate search', 'Master data owner', 'Decide: same supplier, related entity or different', 'Yes'],
            ['Bank detail change submitted', 'Change to a protected field', 'Accounts payable lead', 'Independent confirmation, second approval', 'Yes; payments held to the new account'],
            ['Approval rejected', 'Approver decision', 'Requester', 'Record the reason; close or resubmit with changes', 'Case closed or returned'],
            ['Reviewer requests clarification', 'Approver action', 'Procurement', 'Route the question; restart the approver’s timer', 'Yes, for that approval'],
            ['Supplier fails an applicable review', 'Review outcome', 'Review owner', 'Reject, or escalate to whoever can accept the risk', 'Yes'],
          ],
        },
        {
          type: 'p',
          text: 'The important rule is that a workflow must never skip a mandatory check silently, for example because an external service timed out. If a check cannot run, that is itself an exception with an owner. A conditional approval should record the condition, its owner and its due date, and the workflow should chase it like any other open item.',
        },
      ],
    },
    {
      heading: 'Getting approved supplier data into the ERP and finance systems',
      blocks: [
        {
          type: 'p',
          text: 'Onboarding is not complete when a form is submitted, or even when it is approved. The approved information has to reach the systems that use it. That means the ERP vendor master data, procurement tools, accounts payable, and the store where evidence is kept. Moving it reliably is [data and integration](/services/data-and-integration) work, and it needs decisions about:',
        },
        {
          type: 'list',
          items: [
            '**Identity matching.** Which existing record, if any, this supplier corresponds to, using the legal entity, not the trading name.',
            '**Field mapping.** Which onboarding field goes to which ERP field, including payment terms, tax codes and currency.',
            '**Source of truth.** Which system owns each field after go-live. If supplier contacts are maintained in a procurement tool and bank details in the ERP, write that down.',
            '**Validation before write-back.** The same rules as onboarding, applied again just before the write, so a later edit cannot slip through.',
            '**Permissions.** The integration account can create records but should not be able to approve them or release payments.',
            '**Retries and failed updates.** A write that times out may still have succeeded. Microsoft’s [retry pattern guidance](' +
              AZURE_RETRY +
              ') warns that retrying a non-idempotent operation can run it more than once. Check for the record before creating it again, and log every failure.',
            '**Audit logs.** Who approved, what was written, when, and from which onboarding case.',
          ],
        },
        {
          type: 'p',
          text: 'Create the record only after the approval gates, or create it blocked. ERPs handle this differently, and the right method depends on your product and configuration. Business Central has a [Blocked field](' +
            BC_BLOCK +
            ') where “Payment” stops new payments and “All” stops all transactions, and it ships a [Vendor Approval Workflow template](' +
            BC_TEMPLATES +
            '). Dynamics 365 Supply Chain Management’s [vendor onboarding process](' +
            D365_ONBOARDING +
            ') routes each vendor request for approval. In Microsoft’s words, “when the vendor request is approved, a vendor record is created.” The principles of [connecting CRM and ERP data without breaking it](/blog/crm-erp-integration) apply here too.',
        },
        {
          type: 'p',
          text: 'Use the ERP’s API or a supported connector when one exists. Microsoft’s Power Automate training [puts desktop automation after connectors and APIs](' +
            MS_RPA +
            '): “If an API isn’t available, then Power Automate for desktop flows are available.” [Robotic process automation](/services/robotic-process-automation) earns its place when a legacy finance system has no usable API. It can enter approved supplier data, update records or repeat portal steps. Even then, it should only write data that has passed the workflow’s gates. It should stop, not guess, when a screen changes. If you are unsure, [how to identify processes suitable for RPA](/blog/processes-suitable-for-rpa) walks through the test.',
        },
      ],
    },
    {
      heading: 'Preventing duplicate vendor records',
      blocks: [
        {
          type: 'p',
          text: 'Duplicate vendor records can cause duplicate payments, split spend reporting and confusion about which bank details are current. Check before contacting the supplier, and again before writing to the ERP. Useful signals include:',
        },
        {
          type: 'list',
          items: [
            'Exact match on legal name after normalizing punctuation and suffixes such as “Inc.” and “LLC”.',
            'Tax identifier or company registration number, where you hold them.',
            'Address, phone number and email domain.',
            'Existing supplier contacts with the same email address.',
            'Trading names and former names held on existing records.',
            'Bank account details already linked to another supplier, which deserves its own review.',
            'Similar-name matches that catch spelling variations.',
          ],
        },
        {
          type: 'p',
          text: 'Branches and subsidiaries are the hard case. Two companies in one group can share a name, an address and even a parent tax number. They still need separate records if you contract with and pay them separately. That is why fuzzy matching should flag possible duplicates for a person, not merge records automatically. Microsoft Dataverse, for example, shows [“possible duplicate records”](' +
            DATAVERSE_DUPES +
            ') when duplicate detection rules are set up, and lets the user decide. Business Central’s documentation is blunt: [“Merging records can’t be undone.”](' +
            BC_MERGE +
            ')',
        },
      ],
    },
    {
      heading: 'Bank details at onboarding and when they change',
      blocks: [
        {
          type: 'p',
          text: 'Payment details deserve stricter handling than any other field, both at onboarding and every time they change. Collect them through a secure form, not email. Restrict who can view and edit them. Validate the format. Keep the change history. And make sure the person who changes bank details is not the person who approves the change or releases the payment.',
        },
        {
          type: 'p',
          text: 'A request to change bank details is not proof that the supplier authorized it. That holds whether it came by email, by letter or as a portal upload. The FBI’s Internet Crime Complaint Center advises businesses to [“verify all payment changes and transactions in person or via a known telephone number.”](' +
            IC3_PSA +
            ') The UK National Cyber Security Centre draws the same lesson in a board toolkit case study: [bank details for new and updated suppliers](' +
            NCSC_BOARD +
            ') should be verified by a phone call. In practice, treat “known” as a number you already held before the request, never one supplied in it.',
        },
        {
          type: 'p',
          text: 'Automation supports this control; it does not replace it. A workflow can hold the change and block payments to the new account. It can open a call-back task with the number on file, require a second approver and notify the supplier’s existing contact. Some ERPs can enforce part of this. Dynamics 365 Finance has a [vendor bank account approval workflow](' +
            D365_BANK +
            '). Under it, a new bank account “isn’t available for use until an approver approves it.” The feature must be turned on, though, and its settings can let new accounts or imported updates skip approval. Business Central’s [change log and field monitoring](' +
            BC_CHANGE_LOG +
            ') can record and alert on changes to fields you choose. In the UK, banks’ [Confirmation of Payee](' +
            PAYUK_COP +
            ') check compares the account name with the name given. Pay.UK says it “does not automatically guarantee that a fraudulent payment will be detected.”',
        },
        {
          type: 'p',
          text: 'No model can establish who owns a bank account from a document alone. Ownership is confirmed by a person, through a channel you trust, or by a verification service designed for it. What each of those checks can and cannot show is covered in our guide to [validating supplier bank accounts](/blog/vendor-bank-account-validation-automation). When an existing supplier asks to change its account, follow the full process in our guide to [vendor bank account change verification](/blog/vendor-bank-account-change-verification-automation). For how finance controls fit around automation more broadly, see [AI finance and accounting automation](/products/ai-finance-accounting).',
        },
      ],
    },
    {
      heading: 'Illustrative example: onboarding a maintenance contractor',
      blocks: [
        {
          type: 'p',
          text: 'This is an invented scenario to show how the pieces fit together. It is not a Clickmasters client project, and it has no measured results. A 150-person food distributor needs a new refrigeration maintenance contractor for two warehouses.',
        },
        {
          type: 'table',
          caption: 'Illustrative walk-through: who or what does each step',
          head: ['Step', 'What happens', 'Done by'],
          rows: [
            ['1. Request', 'The warehouse manager submits the intake form: service, sites, expected annual spend, budget owner', 'Requester; workflow checks completeness'],
            ['2. Duplicate check', 'A similar name exists: the contractor’s sister company, which does HVAC installation', 'Workflow flags; master data owner confirms it is a different legal entity'],
            ['3. Classify', 'On-site work with safety and liability exposure, no system access: medium tier', 'Procurement'],
            ['4. Request information', 'The supplier receives the medium-tier form and document list', 'Workflow'],
            ['5. Completeness', 'W-9, bank letter, insurance certificate and license uploaded; fields extracted', 'Workflow; AI extraction reads the documents'],
            ['6. Inconsistency', 'The insurance certificate names the parent company, not the contracting entity', 'Workflow flags the mismatch; procurement reviews'],
            ['7. Approvals', 'Procurement and the budget owner receive approval requests with the evidence attached', 'Authorized approvers'],
            ['8. Exception resolved', 'The supplier provides a certificate naming the correct entity; the reviewer accepts it', 'Supplier; procurement reviewer'],
            ['9. ERP record', 'The approved data is written to the ERP with the record blocked; the write is read back and checked', 'Integration; AP lead releases the block'],
            ['10. Notify', 'The supplier and the warehouse manager are told the supplier is active for maintenance only', 'Workflow'],
          ],
        },
        {
          type: 'p',
          text: 'AI reads documents and spots the mismatch. Every decision that commits the business, from the duplicate ruling to the release, is made by a named person.',
        },
      ],
    },
    {
      heading: 'After onboarding: periodic reviews and vendor offboarding',
      blocks: [
        {
          type: 'p',
          text: 'Onboarding ends when the supplier record goes live, but the record still needs an owner. Documents expire, ownership and bank details change, and some suppliers simply stop being used. An active record with valid bank details is enough to receive a payment, so a record nobody watches is a risk in itself.',
        },
        {
          type: 'list',
          items: [
            '**Expiry tracking:** certificates, insurance and licenses are re-requested before they expire and checked the same way as at onboarding.',
            '**Reviews by risk tier:** higher-risk suppliers are reviewed again on a set schedule; lower-risk suppliers when something about them changes. Our guide to [monitoring vendor risk after approval](/blog/vendor-risk-monitoring-automation) covers what to do when a warning arrives between reviews.',
            '**Changes go through the same gates:** a new legal name, address, owner or bank account is a controlled change, verified as it was at onboarding. Bank changes follow the call-back rules described above.',
            '**Dormant supplier report:** a monthly list of active suppliers with no purchase orders or payments in a period you choose, sent to each supplier’s owner to keep or close.',
          ],
        },
      ],
      subsections: [
        {
          heading: 'Vendor offboarding: closing a supplier record safely',
          blocks: [
            {
              type: 'p',
              text: 'When a contract ends, or the owner confirms a dormant supplier is no longer needed, offboarding closes the loop:',
            },
            {
              type: 'list',
              ordered: true,
              items: [
                '**Check what is still open:** purchase orders, unpaid or disputed invoices, credits and returns.',
                '**Block, do not delete:** stop new purchase orders and payments in the ERP but keep the record, so the history and audit trail stay intact.',
                '**Remove access:** end the supplier’s access to portals, systems and shared data, and confirm return or deletion of your data where the contract requires it.',
                '**Record the decision:** the reason, the date and who approved it.',
                '**Reactivate through onboarding:** a returning supplier goes back through the checks, with current documents and verified bank details, not a one-click unblock.',
              ],
            },
            {
              type: 'p',
              text: 'The same workflow that onboards suppliers can run the expiry reminders, the dormant supplier report and the offboarding steps, so the supplier list stays as clean as the day each record was approved.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How to measure vendor onboarding performance',
      blocks: [
        {
          type: 'p',
          text: 'Measure speed and control together. A shorter cycle time is not an improvement if it came from skipping checks, so judge supplier onboarding automation on both. Compare like with like, by tier, because a critical supplier should take longer than an office supplier.',
        },
        {
          type: 'table',
          caption: 'Vendor onboarding metrics and their limits',
          head: ['Metric', 'Definition', 'Limitation'],
          rows: [
            ['Average onboarding cycle time', 'Request submitted to supplier active', 'Mixes tiers; use the median by tier, as a few slow cases distort averages'],
            ['Time waiting for the supplier', 'Time cases spend paused on supplier input', 'Shows supplier friction, not internal efficiency'],
            ['Approval turnaround time', 'Approval requested to approval decision, per approver', 'Fast approvals may be rubber stamps; sample them'],
            ['First-submission completeness', 'Share of submissions with nothing missing first time', 'Measures the form as much as the supplier'],
            ['Missing-document rate', 'Share of cases with at least one missing document', 'Rises if requirements become stricter, which may be right'],
            ['Data correction rate', 'Share of records corrected after creation', 'Only counts errors someone noticed'],
            ['Duplicate supplier rate', 'Duplicates found per new records created', 'Depends on how hard you look'],
            ['Exception rate', 'Share of cases with one or more exceptions', 'Needs the reason, not just the count'],
            ['Failed system updates', 'ERP or system writes that failed or needed manual repair', 'Includes failures fixed silently only if they are logged'],
            ['Records with complete evidence', 'Active suppliers with every required document on file and in date', 'Falls as documents expire; track it monthly'],
            ['Suppliers activated with all mandatory approvals', 'Active suppliers whose approvals match the policy for their tier', 'Should be complete; any shortfall is a control failure, not a trend'],
          ],
        },
        {
          type: 'p',
          text: 'Do not compare your figures with industry benchmarks you cannot verify. Your own baseline, measured before you change anything, is the useful comparison. The method in [workflow automation ROI](/blog/workflow-automation-roi) shows how to value the time saved. Failed updates and stuck cases need alerts, not just monthly reports, which is what [AI automation monitoring](/blog/ai-automation-monitoring) covers.',
        },
      ],
    },
    {
      heading: 'Choosing vendor onboarding software: features to look for',
      blocks: [
        {
          type: 'p',
          text: 'Automated supplier onboarding can run in a procurement suite, in a module of your ERP, in a dedicated supplier tool or in a workflow built on the systems you already have. Check what your ERP or procurement tool already includes before buying anything. Then ask each vendor to show these features working on a difficult case, not a clean one:',
        },
        {
          type: 'list',
          items: [
            '**Risk tiers:** the requirements change with the type of supplier, and you can edit the rules yourself.',
            '**Tax detail checks:** the name and tax number are compared with the form, and with an authoritative source where you are eligible to use one.',
            '**Bank detail checks:** details arrive through a secure form, changes are held, and an independent confirmation is recorded before any payment.',
            '**Duplicate review:** possible matches go to a person and are never merged automatically.',
            '**Approval evidence:** who approved what, when, and on which documents.',
            '**Controlled ERP release:** the record is created blocked or only after approval, and failed writes raise an alert.',
            '**Export:** you can take your supplier records and evidence with you if you leave.',
          ],
        },
        {
          type: 'p',
          text: 'For growing companies, the supplier onboarding automation features that matter first are usually the plain ones: one intake form, a duplicate check, a named approver and a bank detail confirmation. Risk scoring and supplier portals can follow when volume justifies them.',
        },
      ],
    },
    {
      heading: 'Implementing vendor onboarding automation in phases',
      blocks: [
        {
          type: 'p',
          text: 'Start supplier onboarding automation with one supplier category or one business unit. A single category, such as facilities contractors, lets you test tiers, documents, approvals and the ERP write on a small volume. You can fix the rules before every supplier type depends on them.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Document the current process, including the workarounds people actually use.',
            'Name an owner for the process and for each exception type.',
            'Define supplier categories and risk tiers.',
            'Set requirements by tier and write the document and information checklists.',
            'Write validation rules, including which fields always go to a person.',
            'Define approval paths from your written policy.',
            'Map the procurement, ERP and finance systems, and decide the source of truth for each field.',
            'Build the workflow, including every exception path, not just the happy path.',
            'Test with representative supplier records, including duplicates, expired documents and conflicting details.',
            'Run a controlled pilot in which the workflow proposes and people still create the records.',
            'Review errors, exceptions and approval delays from the pilot.',
            'Enable approved writes to the ERP, blocked until released.',
            'Monitor records, failures and process performance, and re-review the rules on a schedule.',
          ],
        },
        {
          type: 'p',
          text: 'The general method is set out in [how to automate a business process](/blog/how-to-automate-a-business-process). If you are deciding which parts need workflow tools, RPA or neither, the comparison in [BPA vs RPA vs workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation) helps. For examples of supplier onboarding alongside other cross-team processes, see the [business process automation solutions](/solutions/business-process-automation) overview. Once suppliers are set up cleanly, [invoice automation](/solutions/invoice-automation) has accurate supplier records to match against.',
        },
      ],
    },
    {
      heading: 'Common vendor onboarding automation mistakes',
      blocks: [
        {
          type: 'list',
          items: [
            'Using one checklist for every supplier.',
            'Treating a submitted document as verified evidence, or a successful extraction as proof of accuracy.',
            'Automating approvals without documented authority.',
            'Ignoring duplicates, or merging them automatically on a name match.',
            'Accepting unverified bank changes because they came from a familiar email address.',
            'Creating ERP records too early, so an unapproved supplier can be used.',
            'Not keeping the evidence with the onboarding case and the supplier record.',
            'Losing track of conditional approvals, and having no owner for exceptions.',
            'Using RPA where an API is more reliable, and not monitoring integration errors.',
            'Treating activation as a form-submission event rather than the last gate in a controlled process.',
          ],
        },
        {
          type: 'callout',
          title: 'Want a second opinion on your supplier onboarding?',
          text: 'If suppliers reach your ERP through email threads and manual keying, a [free automation audit](/free-automation-audit) is a 30-minute call with no obligation. We map one workflow with you, such as supplier onboarding, and give a straight answer on what is worth automating. You get a proposal only if it is a fit.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is vendor onboarding automation?',
      answer:
        'It is the use of workflow, integration and, where useful, AI tools to move a new supplier from an internal request to an approved, active supplier record. The workflow collects what the supplier’s risk tier needs and runs checks. It routes approvals and writes the approved data to the ERP, logging each step.',
    },
    {
      question: 'Is supplier onboarding automation the same as vendor onboarding automation?',
      answer:
        'Yes. Supplier and vendor are used interchangeably for the businesses you buy from, so supplier onboarding automation and vendor onboarding automation describe the same workflow: collect, check, approve and activate a new supplier record.',
    },
    {
      question: 'What is the difference between vendor onboarding and supplier qualification?',
      answer:
        'Supplier qualification decides whether a supplier meets your requirements for a type of work. Vendor onboarding is the wider process. It also collects tax, payment and contact details, gets internal approvals, and makes the supplier usable in your systems. A supplier can be qualified without yet being set up to receive orders or payments.',
    },
    {
      question: 'What documents are required for supplier onboarding?',
      answer:
        'It depends on the supplier’s location, role and risk, and on your policy. Common items for a US business are legal name and address, registration details, Form W-9 or W-8BEN-E, contacts and bank details. Some suppliers also need insurance evidence, licenses, security information or signed terms. There is no single list that fits every business.',
    },
    {
      question: 'How does automated supplier document verification work?',
      answer:
        'The workflow checks that required documents are present, readable, in date and consistent with the form. It then shows a reviewer the evidence and the points to check. It can also check an authoritative source where one is available, such as an official register or IRS TIN Matching for eligible payers. A person decides whether evidence is sufficient.',
    },
    {
      question: 'Can AI extract supplier information from documents?',
      answer:
        'Yes. AI extraction can read names, tax numbers, dates and bank details from forms and letters. It can flag where they conflict with what the supplier entered. It cannot prove that a document is genuine or that the sender is authorized. Validate extracted values, and have a person review sensitive fields.',
    },
    {
      question: 'How does vendor onboarding automation connect with an ERP?',
      answer:
        'Usually through the ERP’s API or a supported connector. It writes the approved supplier data to the vendor master after approval, or creates the record blocked until it is released. Methods differ by ERP and configuration. Where a legacy system has no usable API, robotic process automation can enter the approved data through the screens.',
    },
    {
      question: 'Which vendor onboarding software helps verify new supplier bank and tax details?',
      answer:
        'Look for software that compares the tax name and number with the submitted form, can use an authoritative source where you are eligible, holds new bank details until someone confirms them independently, and records who did each check. Software can run and log these checks. It cannot prove on its own that a supplier is genuine, so a person still makes the decision.',
    },
    {
      question: 'How can businesses prevent duplicate vendor records?',
      answer:
        'Search existing records before contacting a new supplier and again before writing to the ERP. Use legal name, tax or registration numbers, address, contacts and bank details. Treat similar-name matches as possible duplicates for a person to review, because related companies can look alike but need separate records.',
    },
    {
      question: 'How do you automate contractor onboarding through procurement tools?',
      answer:
        'Set contractors up as their own supplier category in the procurement tool, with their own requirements, such as insurance evidence, licenses, signed terms and site or system access. The tool collects and tracks the documents, routes the approval and warns you before they expire. Work and purchase orders stay blocked until every required item is approved.',
    },
    {
      question: 'Should supplier approvals be fully automated?',
      answer:
        'The routing, reminders and escalation can be automated. The approval decision should stay with the people your policy authorizes, especially for higher-risk suppliers. Some organizations let low-risk suppliers pass on rules alone, but that should be a documented policy decision, not a default of the software.',
    },
    {
      question: 'How should businesses handle changes to supplier bank details?',
      answer:
        'Treat every change as unverified until confirmed through contact details you already hold, never those in the request. Hold payments to the new account and require a second person to approve the change. Keep the history. The person who changes bank details should not release payments.',
    },
    {
      question: 'What is vendor offboarding?',
      answer:
        'It is the controlled closing of a supplier record when a contract ends or the supplier is no longer used. Open orders, invoices and disputes are settled, the supplier is blocked for new orders and payments rather than deleted, system and data access is removed, and the decision is recorded. Reactivation goes back through onboarding checks.',
    },
    {
      question: 'How can a company measure vendor onboarding performance?',
      answer:
        'Track cycle time by supplier tier, time waiting for suppliers, approval turnaround, first-submission completeness, exceptions, duplicates and failed system updates. Pair them with control measures, such as the share of active suppliers with complete evidence and approvals. That way, faster onboarding cannot hide skipped checks.',
    },
  ],
  related: [
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration' },
    { href: '/services/robotic-process-automation', label: 'Robotic process automation' },
    { href: '/blog/document-extraction-accuracy', label: 'Document extraction accuracy' },
    { href: '/blog/crm-erp-integration', label: 'CRM and ERP integration' },
  ],
  sources: [
    { label: 'IRS, About Form W-9 (purpose: provide correct TIN to a payer filing an information return)', url: IRS_W9, checked: '2026-12-16' },
    { label: 'IRS, Instructions for the Requester of Form W-9 (backup withholding, requester liability)', url: IRS_W9_REQUESTER, checked: '2026-12-16' },
    { label: 'IRS, Backup withholding (24 percent; missing or incorrect TIN)', url: IRS_BACKUP, checked: '2026-12-16' },
    { label: 'IRS, Taxpayer Identification Number (TIN) Matching (payers filing information returns; name and TIN combination)', url: IRS_TIN_MATCHING, checked: '2026-12-16' },
    { label: 'IRS, About Form W-8 BEN-E (foreign entities)', url: IRS_W8BENE, checked: '2026-12-16' },
    { label: 'OFAC, Basic information FAQs (U.S. persons generally prohibited from dealing with SDNs)', url: OFAC_FAQ, checked: '2026-12-16' },
    { label: 'OFAC, Sanctions List Search (approximate matching; not a substitute for due diligence)', url: OFAC_SEARCH, checked: '2026-12-16' },
    { label: 'OFAC, A Framework for OFAC Compliance Commitments (2019; risk-based, supply chain)', url: OFAC_FRAMEWORK, checked: '2026-12-16' },
    { label: 'FBI IC3, PSA I-040620-PSA (verify payment changes in person or via a known telephone number)', url: IC3_PSA, checked: '2026-12-16' },
    { label: 'UK NCSC, Board Toolkit: implementing effective cyber security measures (supplier bank details verified by phone)', url: NCSC_BOARD, checked: '2026-12-16' },
    { label: 'UK NCSC, Supply chain security principles: establish control (proportionate requirements)', url: NCSC_CONTROL, checked: '2026-12-16' },
    { label: 'Pay.UK, Confirmation of Payee FAQs (name check; not a guarantee)', url: PAYUK_COP, checked: '2026-12-16' },
    { label: 'Your Europe, Check a VAT number (VIES valid or invalid; name and address not supplied)', url: EU_VIES, checked: '2026-12-16' },
    { label: 'UC Berkeley Risk Services, Certificate of insurance guidelines (information only, confers no rights)', url: UCB_COI, checked: '2026-12-16' },
    { label: 'GAO-25-107721, Standards for Internal Control in the Federal Government (segregation of duties)', url: GAO_GREEN_BOOK, checked: '2026-12-16' },
    { label: 'NIST CSWP 29, Cybersecurity Framework 2.0 (GV.SC-04, GV.SC-06)', url: NIST_CSF, checked: '2026-12-16' },
    { label: 'Microsoft Learn, Business Central: block vendors (Payment, All)', url: BC_BLOCK, checked: '2026-12-16' },
    { label: 'Microsoft Learn, Business Central: workflow templates (Vendor Approval Workflow)', url: BC_TEMPLATES, checked: '2026-12-16' },
    { label: 'Microsoft Learn, Business Central: set up approval users (requester and approver auto-approval)', url: BC_APPROVERS, checked: '2026-12-16' },
    { label: 'Microsoft Learn, Business Central: merge duplicate records (cannot be undone)', url: BC_MERGE, checked: '2026-12-16' },
    { label: 'Microsoft Learn, Business Central: auditing changes (change log, field monitoring)', url: BC_CHANGE_LOG, checked: '2026-12-16' },
    { label: 'Microsoft Learn, Dynamics 365 Supply Chain Management: onboard vendors', url: D365_ONBOARDING, checked: '2026-12-16' },
    { label: 'Microsoft Learn, Dynamics 365 Finance: vendor bank account workflow', url: D365_BANK, checked: '2026-12-16' },
    { label: 'Oracle Fusion Cloud Procurement 26A, supplier creation after registration approval (spend authorization)', url: ORACLE_CREATION, checked: '2026-12-16' },
    { label: 'Microsoft Learn training, Introduction to robotic process automation (desktop flows when no API)', url: MS_RPA, checked: '2026-12-16' },
    { label: 'Microsoft Learn, Dataverse duplicate detection (possible duplicate records)', url: DATAVERSE_DUPES, checked: '2026-12-16' },
    { label: 'Azure Architecture Center, Retry pattern (idempotency)', url: AZURE_RETRY, checked: '2026-12-16' },
  ],
};
