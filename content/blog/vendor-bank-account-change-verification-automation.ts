// content/blog/vendor-bank-account-change-verification-automation.ts
// Research, keyword ownership and sources: content/seo-content/blog-vendor-bank-account-change-verification-automation-seo/
// (README report and score, 02 competitors and SERP, 03 keywords with autocomplete and Trends data, 06 evidence, 10 images).
// Uniqueness gate (22 Dec 2026): no post is dedicated to bank-detail changes. /blog/vendor-onboarding-automation has one
// four-paragraph section on them (initial collection is its subject); its H2 was renamed to stop it competing for this
// post's primary keyword, and it now links here. /products/ai-finance-accounting (controls section, FBI and AFP loss
// figures) and /solutions/invoice-automation ("Supplier asks to change bank details" card, IC3 2025 figures) touch it in
// one block each. This post is the operational guide: pending change with current details active, trusted contacts that
// predate the request, verification evidence, four separate roles, controlled vendor master update with read-back,
// integration bypass paths, first-payment controls under the company's own policy, metrics with formulas, AI limits.
// Scope rule shared with the finance pages: Clickmasters never changes bank details or releases payments. Here an
// authorized person makes the vendor master edit in the client's system of record; automation holds, routes, records,
// checks the saved values and syncs approved records. Payment release stays with the client's existing payment controls.
// Keyword boundaries: no loss statistics (finance hub and invoice solution use them); "vendor onboarding automation",
// "supplier onboarding" (onboarding post); "duplicate invoice detection" (duplicate post / invoice product); "vendor email
// compromise" (cybersecurity SERP: context only); "call back verification procedure" (off-topic SERP).
// Primary keyword: "vendor bank account change verification" (title, H1, intro, H2s). No volume data exists: Google
// Trends averages 0.0 for it and every close variant; autocomplete supports "how to verify vendor bank account", "how to
// verify supplier bank details", "vendor bank account change", "supplier bank account verification".
// Facts only from pages read 22 Dec 2026 (06-evidence.md): IC3 PSA170504 (2017) and PSA240911 (2024), FinCEN FIN-2019-A005,
// CISA phishing page (archived), Nacha fraud monitoring phases 1 and 2, SAP dual control (rendered help page), Oracle
// Fusion 26A supplier bank account change, D365 Finance vendor bank account workflow, Business Central vendor bank
// accounts, NIST SP 800-53 AC-5 (OSCAL catalog), AWS idempotency. fbi.gov BEC page 403: not used. No universal waiting
// period, no claim that a callback proves authenticity, no claim that automation prevents fraud. Not legal, banking or
// security advice. Both examples are hypothetical and labeled. Company facts (founded 2022, 1,000+ projects) are
// owner-confirmed. No links in FAQ answers. US spelling.
import type { BlogArticle } from './types';

const IC3_2017 = 'https://www.ic3.gov/PSA/2017/PSA170504';
const IC3_2024 = 'https://www.ic3.gov/PSA/2024/PSA240911';
const FINCEN = 'https://www.fincen.gov/system/files/2019-07/Updated%20BEC%20Advisory%20FINAL%20508.pdf';
const CISA = 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing';
const NACHA_P1 = 'https://www.nacha.org/rules/risk-management-topics-fraud-monitoring-phase-1';
const NACHA_P2 = 'https://www.nacha.org/rules/risk-management-topics-fraud-monitoring-phase-2';
const SAP_DUAL = 'https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/3cb1182b4a184bdd93f8d62e3f1f0741/7aefd353ca9f4408e10000000a174cb4.html';
const ORACLE_BANK = 'https://docs.oracle.com/en/cloud/saas/procurement/26a/oaprc/internal-supplier-profile-bank-account-change.html';
const D365_BANK = 'https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/vendor-bank-account-workflow';
const BC_BANK = 'https://learn.microsoft.com/en-us/dynamics365/business-central/purchasing-how-set-up-vendors-bank-accounts';
const NIST_AC5 = 'https://csrc.nist.gov/projects/cprt/catalog#/cprt/framework/version/SP_800_53_5_1_1/home?element=AC-05';
const AWS_IDEMPOTENCY = 'https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/';

const IMG = '/images/blog/vendor-bank-account-change-verification-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const vendorBankAccountChangeVerificationAutomation: BlogArticle = {
  slug: 'vendor-bank-account-change-verification-automation',
  title: 'Vendor Bank Account Change Verification | Clickmasters',
  metaDescription:
    'Vendor bank account change verification as a controlled workflow: hold the request, call known contacts, approve separately, then update and sync safely.',
  keywords:
    'vendor bank account change verification, how to verify vendor bank account, vendor bank detail change automation, how to verify supplier bank details, supplier bank account verification, vendor bank account change process, bank account change approval process, supplier payment instruction verification, accounts payable fraud prevention controls, business email compromise payment controls, vendor master data changes',
  h1: 'Vendor Bank Account Change Verification: An Automated Workflow',
  excerpt:
    'How to automate the controls around a supplier’s request to change its bank account: hold the change while current details stay active, verify through contacts you held before the request, approve separately, update the vendor master under control, sync it and protect the first payment.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Process Automation',
  datePublished: '2026-12-22',
  dateModified: '2026-12-22',
  readMinutes: 23,
  intro: [
    'On a Tuesday morning an email reaches accounts payable from a supplier you have paid every month for three years. The name is right. The signature block is right. It quotes last month’s invoice number. It says the supplier has moved banks after an audit and the old account closes on Friday. This week’s payment must go to the new account, it says, to avoid a late fee. A PDF on letterhead lists the new routing and account numbers, and a phone number “for any questions”.',
    'The team knows the supplier, and nothing about the message looks wrong. That is exactly the problem. A familiar name, a real invoice reference and a sensible reason are what a convincing fraud looks like too. The FBI has described the pattern for years: “a business that typically has a longstanding relationship with a supplier is requested to wire funds for an invoice payment to an alternate, fraudulent account” ([FBI IC3, 2017](' +
      IC3_2017 +
      ')).',
    'That is why vendor bank account change verification needs a different level of control from an ordinary edit to a vendor record. A changed phone extension is an update. A changed payment destination decides where your money goes. This guide is for AP managers, controllers and finance operations leaders at US companies. It explains how a controlled workflow can coordinate the whole change. That covers capture, matching, a pending change record, risk flags and independent verification. It also covers separate approval, a controlled update, synchronization, first-payment controls and an audit trail. It is general information about process design, not legal, banking or security advice.',
  ],
  keyTakeaways: [
    'A bank-detail change request is **not an approved instruction**. It is a change event that must pass verification and authorization first.',
    'Keep the **current verified details active** while the change is pending. Never overwrite them on receipt.',
    'Verify through **contact details you held before the request**, never through anything the request supplies.',
    'The requester, verifier, approver and payment releaser should be **different people**.',
    'AI can **read, classify and flag**. It cannot verify a request, approve a beneficiary or release a payment.',
    'Automation enforces your documented controls. It **cannot guarantee** that a request is genuine.',
  ],
  sections: [
    {
      heading: 'What is vendor bank account change verification automation?',
      blocks: [
        {
          type: 'p',
          text: 'Vendor bank account change verification automation is a workflow that takes a request to change a supplier’s payment details and moves it through a fixed set of controls. It captures the request, matches it to the existing vendor record and opens a pending change. It raises risk flags, assigns an independent verification task and routes the change for approval. Then it gates the vendor master update, syncs the approved record to connected systems and logs everything.',
        },
        {
          type: 'p',
          text: 'It does not decide whether a request is genuine. People decide that, using a channel the company already trusts. The workflow makes sure the decision happens, is recorded and cannot be skipped.',
        },
        {
          type: 'p',
          text: 'The most important idea is that five events are separate. Each has its own owner and its own record, and none of them implies the next.',
        },
        {
          type: 'figure',
          src: `${IMG}/events-1920.webp`,
          srcSet: srcSet('events'),
          alt: 'Five separate events in a vendor bank account change: received, when a request arrives, owned by intake; verified, when it is confirmed through a trusted channel, owned by the verifier; authorized, when it is approved under your approval matrix, owned by the approver; updated, when the vendor master is changed and checked, owned by an authorized user; and paid, when the first payment is released under policy, owned by the payment releaser. Merging two events removes a control: updating the record on receipt skips verification, and paying on approval skips the update check.',
          width: 1920,
          height: 2120,
        },
        {
          type: 'table',
          caption: 'Five events that must not be treated as one',
          head: ['Event', 'What it means', 'What it does not mean'],
          rows: [
            ['Request received', 'Someone asked for the payment details to change', 'That the supplier asked, or that the details are real'],
            ['Request verified', 'An employee confirmed it with the supplier through a trusted, independent channel', 'That the change is approved'],
            ['Change authorized', 'Approvers under your matrix accepted the verified change', 'That the vendor master has been updated'],
            ['Payment instructions updated', 'An authorized user changed the record, and the saved values were checked', 'That every connected system holds the new values, or that a payment may go out'],
            ['Payment released', 'A payment to the new details was released under your payment controls', 'Anything about the change itself; it is a separate decision'],
          ],
        },
        {
          type: 'p',
          text: 'Collecting bank details from a new supplier is a different job, covered in our guide to [vendor onboarding automation](/blog/vendor-onboarding-automation). This guide starts later, when an existing, already-paid supplier asks to change where its money goes.',
        },
      ],
    },
    {
      heading: 'Why vendor bank detail changes are a payment risk',
      blocks: [
        {
          type: 'p',
          text: 'Business email compromise (BEC) is the name for the fraud behind most fake bank-change requests. FinCEN describes schemes in which “criminals compromise the email accounts of victims to send fraudulent payment instructions to financial institutions or other business associates” ([FinCEN Advisory FIN-2019-A005](' +
            FINCEN +
            ')). It explains that criminals “insert themselves into communications by impersonating a critical player in a business relationship or transaction”. Their success depends partly on “weaknesses in the victim’s authorization and authentication protocols”.',
        },
        {
          type: 'p',
          text: 'The tactics are familiar once you list them:',
        },
        {
          type: 'list',
          items: [
            '**A compromised supplier mailbox.** The request comes from the supplier’s real address, so sender checks pass.',
            '**Look-alike domains.** FinCEN notes addresses “closely resembling a known counterparty” with one or more characters changed.',
            '**Altered invoices** that carry new bank details in the payment section.',
            '**Payment instruction attachments** on letterhead, sometimes with a signature.',
            '**Urgency.** The old account “closes Friday”, or a payment is “overdue”.',
            '**Requests to skip the usual process**, such as “please don’t call, I’m travelling”.',
            '**A new phone number** in the email or signature, which leads straight back to the fraudster.',
            '**Unusual timing or tone**, such as a request outside business hours or from someone you never deal with.',
            '**Weak internal approvals**, where one person can receive, change and pay.',
            '**Inconsistent vendor records**, such as duplicate vendors or stale contacts, which make the real record hard to trust.',
          ],
        },
        {
          type: 'p',
          text: 'An existing email thread is no protection. If the supplier’s mailbox is compromised, the fraudulent message can arrive as a reply in a conversation you started. That is why the 2017 FBI guidance says, for phone verification, to “use previously known numbers, not the numbers provided in the e-mail request” ([FBI IC3](' +
            IC3_2017 +
            ')). The 2024 guidance repeats the point: “Use secondary channels and/or two-factor authentication to verify requests for changes in account information” ([FBI IC3, 2024](' +
            IC3_2024 +
            ')).',
        },
        {
          type: 'table',
          caption: 'Table D: Vendor change request risk indicators',
          head: ['Indicator', 'Example', 'Recommended response', 'Important limitation'],
          rows: [
            ['New or look-alike email domain', 'One letter differs from the usual domain', 'Flag; verify only through contacts on file', 'A compromised real mailbox shows no domain change'],
            ['Contact details changed recently', 'Phone number edited last week, bank change today', 'Treat the new contact as untrusted; use older records', 'Some suppliers change contacts for good reasons'],
            ['Urgency or secrecy', '“Must be paid to the new account today”', 'Slow down; follow the full process', 'Genuine changes can also be urgent'],
            ['Different beneficiary name', 'Account holder differs from the vendor’s legal name', 'Escalate before verification continues', 'Some groups pay through a parent or factor'],
            ['Foreign account for a domestic supplier', 'US supplier asks for payment abroad', 'Escalate to treasury or a senior approver', 'Some suppliers do bank abroad'],
            ['Incomplete documentation', 'No bank letter, or details only in the email body', 'Request the documents your policy requires', 'Documents can be forged; they do not prove ownership'],
            ['Conflicting information', 'Account number differs between email and attachment', 'Hold; verify all values on the call', 'Could be a typo, which still needs verification'],
            ['Duplicate requests', 'Same change requested twice, from two addresses', 'Link the requests; one case, one verifier', 'A second request may be a supplier follow-up'],
            ['Outside the normal channel', 'Request by text message or a personal email address', 'Redirect to the approved channel; verify', 'The channel does not prove the request is false'],
          ],
        },
        {
          type: 'p',
          text: 'Risk indicators only decide how much scrutiny a request gets. None of them proves fraud, and none of them proves authenticity. Every bank-detail change needs independent verification, flagged or not.',
        },
      ],
    },
    {
      heading: 'The complete vendor bank-change verification workflow',
      blocks: [
        {
          type: 'p',
          text: 'The workflow has eleven stages. Rules and integrations carry most of it. AI helps in two places, reading the request and raising flags. People verify, approve and make the change.',
        },
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: 'Vendor bank account change workflow in eleven stages: integration captures the request and keeps the original message and files; rules match it to the existing vendor record; rules open a pending change while the current bank details stay active; AI and rules raise risk flags, never a verdict; staff verify independently by calling contact details held before the request; staff record who verified, how, whom they reached and the result; approvers who are not the requester or verifier approve separately; an authorized user updates the vendor master only after all checks pass; integration syncs the change and confirms the saved values match the approved ones; rules apply your policy to the first payment; and integration keeps the audit trail of before and after values, evidence and approvals. Never accepted as proof: a familiar sender name, a reply in the same thread, a number given in the request, or an AI summary or score. Requester, verifier, approver and payment releaser are held by different people. A change request is not an instruction.',
          width: 1920,
          height: 2898,
        },
        {
          type: 'table',
          caption: 'Table A: Vendor bank-change lifecycle',
          head: ['Stage', 'Trigger', 'Automated action', 'Human responsibility', 'Required evidence', 'Completion condition'],
          rows: [
            ['1. Capture', 'A request arrives', 'Create a case; store the original message and files', 'Log requests received by phone or post', 'Original message, headers, attachments', 'Case exists with source recorded'],
            ['2. Identify vendor', 'Case created', 'Match to vendor ID by established identifiers', 'Resolve ambiguous matches', 'Vendor ID, current payment reference', 'One vendor record linked'],
            ['3. Pending change', 'Vendor linked', 'Record proposed details separately; keep current ones active', 'Assign the case owner', 'Old and proposed references', 'Pending record with hold status'],
            ['4. Risk checks', 'Pending record created', 'Apply flag rules; summarize the request', 'Review flags', 'Flag list with reasons', 'Flags reviewed'],
            ['5. Verify', 'Flags reviewed', 'Assign task with trusted contact from the record', 'Make the outbound call', 'Contact source and its date', 'Outcome recorded'],
            ['6. Evidence', 'Call completed', 'Require every evidence field', 'Record what was confirmed', 'Verifier, method, person reached, result', 'All fields complete'],
            ['7. Approve', 'Verified', 'Route by matrix; block conflicted approvers', 'Approve or reject', 'Approver identities and times', 'Required approvals recorded'],
            ['8. Update', 'Approved and any policy period passed', 'Open the edit only for an authorized user', 'Make the change', 'Before and after values, editor', 'Saved values match approved ones'],
            ['9. Sync', 'Record updated', 'Push approved values; read back', 'Fix failed or conflicting updates', 'Sync result per system', 'All systems match'],
            ['10. First payment', 'Payment to new details proposed', 'Flag it under your policy', 'Review and release', 'Review record', 'Payment released or held'],
            ['11. Audit', 'Any step', 'Append to the case history', 'Review the change log', 'Full case file', 'Case closed with outcome'],
          ],
        },
      ],
      subsections: [
        {
          heading: 'Stage 1: Request capture',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** a request arrives through a supplier portal, an authenticated vendor-management process, an approved AP intake mailbox or an internal submission by an employee who received it.',
                '**Automated activity:** the workflow creates one case per request. It stores the original message unchanged, with its headers, the sender address and every attachment.',
                '**Human responsibility:** staff log requests that arrive by phone, post or a personal mailbox into the same intake, so nothing is handled off the record.',
                '**Exception handling:** a request in an unapproved channel is still captured, flagged as off-process and never acted on from that channel.',
                '**Expected output:** a case with its source and time received.',
              ],
            },
            {
              type: 'p',
              text: 'If change requests arrive in a shared AP mailbox, the rules of [shared inbox automation](/blog/shared-inbox-automation) apply. One message becomes one tracked case, and nobody works the request from the inbox itself.',
            },
          ],
        },
        {
          heading: 'Stage 2: Vendor identification',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** a new case.',
                '**Required information:** vendor legal name, vendor ID, existing payment destination reference, request source, date received, requesting contact and requested effective date.',
                '**Automated activity:** deterministic rules match the request to the existing vendor using established identifiers, such as vendor ID, tax ID or a known remit-to address. Matching on a sender name alone is not enough.',
                '**Human responsibility:** staff resolve ambiguous matches, such as two vendors with similar names.',
                '**Exception handling:** no match means no change. The request may be a new-vendor setup in disguise, so it goes to the onboarding process instead.',
                '**Expected output:** one linked vendor record. The existing payment details are not touched.',
              ],
            },
          ],
        },
        {
          heading: 'Stage 3: Pending change record',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** the vendor is identified.',
                '**Automated activity:** the workflow opens a pending change record, separate from the vendor master. It holds the old record reference, the proposed change reference, supporting documents, the request owner, verification status, approval status and hold status.',
                '**Human responsibility:** the AP lead confirms the case owner.',
                '**Exception handling:** a second request for the same vendor while one is pending is linked to the open case, not processed in parallel.',
                '**Expected output:** a pending change. The current approved payment details stay active.',
              ],
            },
            {
              type: 'p',
              text: 'What happens to payments due while the change is pending is a policy decision. Some companies keep paying the verified existing account. Others hold that vendor’s payments until the case closes. Decide which in advance, and let the workflow apply it.',
            },
          ],
        },
        {
          heading: 'Stage 4: Initial risk checks',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** the pending record exists.',
                '**Automated activity:** configurable rules check for the indicators in Table D: new email domains, recently changed contacts, urgent language, international accounts, a different beneficiary name, missing documents, conflicting values, duplicate requests and off-process channels. AI-assisted classification can help spot urgency or pressure in the wording.',
                '**Human responsibility:** the case owner reviews each flag and decides on escalation.',
                '**Exception handling:** serious flags, such as a different beneficiary name, go to a senior reviewer before verification starts.',
                '**Expected output:** a reviewed flag list. Flags raise scrutiny; they never decide the outcome.',
              ],
            },
          ],
        },
        {
          heading: 'Stage 5: Independent verification',
          blocks: [
            {
              type: 'p',
              text: 'This is the control that matters most. The aim is to reach the real supplier through a channel the fraudster does not control.',
            },
            {
              type: 'list',
              items: [
                '**Trigger:** flags reviewed.',
                '**Required information:** a contact that existed before the request, taken from a trusted source. Examples are the approved vendor master contact, a previously verified contact directory, the executed agreement or established procurement records.',
                '**Automated activity:** the workflow assigns a verification task to an authorized employee. It shows the trusted contact and the date that contact was last changed. A contact edited recently, or edited as part of the same request, is not offered.',
                '**Human responsibility:** the verifier calls out to the trusted contact and confirms that the supplier asked for the change. The supplier states the new details; the verifier never reads them out.',
                '**Exception handling:** if the trusted contact has left, cannot be reached or says “call my colleague instead”, the case stays on hold and escalates. A new contact is accepted only after it is itself verified through an older channel.',
                '**Expected output:** a recorded outcome: confirmed, not confirmed or unable to reach.',
              ],
            },
            {
              type: 'p',
              text: 'Things that are never independent verification:',
            },
            {
              type: 'list',
              items: [
                'Calling a phone number supplied in the request, its attachment or a new email signature.',
                'Using a contact detail from the change form.',
                'Accepting an email reply in the same conversation.',
                'Taking an inbound call from someone who says they are the supplier.',
                'Relying on an AI-generated summary, score or “looks legitimate” label.',
              ],
            },
            {
              type: 'p',
              text: 'CISA gives the same advice for any suspicious message: “don’t click on any link or call any number in the message”, and instead “look up another way to contact the company or person directly” ([CISA](' +
                CISA +
                ')). Even a correct callback is not a guarantee. It lowers the risk; it does not remove it. That is why approval and first-payment controls follow. Checking the account itself is a separate control, because a format check, a prenote or a test payment says nothing about who owns the account; our guide to [vendor bank account validation](/blog/vendor-bank-account-validation-automation) sets out what each method proves.',
            },
            {
              type: 'table',
              caption: 'Table B: Independent verification checklist',
              head: ['Control', 'What must be checked', 'Trusted information source', 'What happens if verification fails'],
              rows: [
                ['Contact source', 'The contact existed before the request and was not recently changed', 'Vendor master history, contract, procurement file', 'Find an older contact; escalate if none'],
                ['Outbound contact', 'The employee called out; the supplier did not call in', 'Call log in the case', 'Repeat as an outbound call'],
                ['Right person', 'The person reached can speak for the supplier’s payments', 'Named contact in the agreement or vendor record', 'Ask for the authorized person; do not proceed'],
                ['Details stated by supplier', 'Bank name, account holder and account number match the request', 'The supplier’s own words on the call', 'Hold; treat as suspected fraud'],
                ['Request confirmed', 'The supplier confirms it asked for the change', 'The call', 'Hold; notify the supplier through the trusted contact'],
                ['Evidence recorded', 'All evidence fields complete', 'The case record', 'Approval cannot start'],
              ],
            },
          ],
        },
        {
          heading: 'Stage 6: Verification evidence',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** the verification call ends.',
                '**Required information:** verification date, verifier identity, contact source, contact method, person reached, confirmation result, discrepancies, supporting evidence and escalation outcome.',
                '**Automated activity:** the workflow will not move the case forward until every required field is complete.',
                '**Human responsibility:** the verifier records what was confirmed, in their own words.',
                '**Exception handling:** any discrepancy sends the case to investigation, not to approval.',
                '**Expected output:** a verification record that someone else can review.',
              ],
            },
            {
              type: 'p',
              text: 'Store what proves the check happened, not more than that. Full account numbers belong in the vendor master with restricted access. The verification record can refer to them, for example by the last four digits.',
            },
          ],
        },
        {
          heading: 'Stage 7: Dual approval and separation of duties',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** verification confirmed and recorded.',
                '**Automated activity:** the workflow routes the change by your approval matrix. Depending on size and risk, approvers might include the AP manager, the controller, treasury, procurement or the vendor relationship owner. It blocks anyone who requested, entered or verified the change from approving it.',
                '**Human responsibility:** approvers review the case, the flags and the verification evidence, then approve or reject.',
                '**Exception handling:** a rejection closes the case with a reason. The supplier is told through the trusted contact.',
                '**Expected output:** the required approvals, with identities and times.',
              ],
            },
            {
              type: 'p',
              text: 'The FBI’s 2017 guidance suggests verifying “changes in vendor payment location” with “a secondary sign-off by company personnel” ([FBI IC3](' +
                IC3_2017 +
                ')). The general principle is NIST’s separation-of-duties control, which asks organizations to “identify and document” the duties that need separating and to “define system access authorizations to support separation of duties” ([NIST SP 800-53 AC-5](' +
                NIST_AC5 +
                ')). Your approval matrix is yours to define. The workflow’s job is to make sure it is followed every time.',
            },
          ],
        },
        {
          heading: 'Stage 8: Controlled vendor master update',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** all approvals recorded, and any review or waiting period in your policy has passed.',
                '**Automated activity:** the workflow opens the update task only for a user authorized to edit payment fields. After the save, it reads the record back and compares the saved values with the approved ones.',
                '**Human responsibility:** the authorized user makes the change in the system of record.',
                '**Exception handling:** a mismatch between saved and approved values reopens the case and blocks payments to the new details.',
                '**Expected output:** an updated record, with the previous details kept in the history, and a log of who changed it, who approved it and when it took effect.',
              ],
            },
            {
              type: 'p',
              text: 'Access to payment fields should itself be reviewed regularly, because the person who can edit them is part of the control. Our guide to [user access review automation](/blog/user-access-review-automation) covers that check.',
            },
          ],
        },
        {
          heading: 'Stage 9: ERP and accounting synchronization',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** the system of record is updated and checked.',
                '**Required information:** the vendor ID in each connected system, and which system owns the vendor master.',
                '**Automated activity:** the integration pushes the approved values to connected accounting, ERP and payment systems, using the same vendor ID everywhere. It reads each one back and compares.',
                '**Human responsibility:** the system owner fixes failed or conflicting updates.',
                '**Exception handling:** a failed or partial sync raises an alert and keeps the first-payment flag on until every system matches.',
                '**Expected output:** every system holds the approved details, with a sync result per system.',
              ],
            },
            {
              type: 'p',
              text: 'Systems do not all integrate the same way. Some offer APIs, some only file imports, and some changes have to be made by hand. The method is confirmed per system, and the same control applies either way: only approved values leave the system of record.',
            },
          ],
        },
        {
          heading: 'Stage 10: Payment controls after the change',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** the first payment to the new details is proposed.',
                '**Automated activity:** the workflow flags it under your policy. Options include an extra review, a hold period your company defines and a payment exception report. Another is a check that the details in the payment file match the approved record.',
                '**Human responsibility:** the payment releaser, who is not the requester, verifier or approver of the change, reviews and releases the payment in your bank or payment tool.',
                '**Exception handling:** a mismatch between the payment file and the approved record stops that payment.',
                '**Expected output:** a released or held first payment, with its review recorded.',
              ],
            },
            {
              type: 'p',
              text: 'There is no universal waiting period. How long to hold, and for which suppliers or amounts, is a risk decision for your company and its banks. The workflow applies whatever you decide, consistently.',
            },
          ],
        },
        {
          heading: 'Stage 11: Audit and monitoring',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** every step above.',
                '**Automated activity:** the case keeps the original request, supporting documents, verification evidence, approval history, before-and-after record references, sync results and exception history. A report lists every change to supplier payment details over any period.',
                '**Human responsibility:** finance reviews the change report regularly, including changes made outside the workflow.',
                '**Exception handling:** a change in the vendor master with no matching case is itself an alert.',
                '**Expected output:** a complete, reviewable history of every payment-detail change.',
              ],
            },
            {
              type: 'p',
              text: 'That last check, a change with no matching case, catches edits that bypassed the process. Our guide to [automated data quality monitoring](/blog/automated-data-quality-monitoring) shows how to run such checks across connected systems.',
            },
          ],
        },
      ],
    },
    {
      heading: 'What AI can and cannot do in this workflow',
      blocks: [
        {
          type: 'p',
          text: 'AI is useful for reading and sorting. It can turn a change form into fields and classify a message as a bank-change request. It can spot missing information, notice urgent wording and write a short summary for the case owner. None of that tells you who sent the request.',
        },
        {
          type: 'table',
          caption: 'Table C: AI vs rules vs human approval',
          head: ['Activity', 'Appropriate approach', 'Why', 'Required safeguard'],
          rows: [
            ['Reading an incoming change form', 'OCR and AI extraction with validation', 'Forms and letters vary', 'Extracted values are verified on the call, not trusted'],
            ['Identifying the vendor', 'Deterministic record matching', 'Must be exact and explainable', 'No match means no change'],
            ['Detecting an unusual email domain', 'Rules and security signals', 'A clear, testable check', 'A clean domain does not mean a genuine sender'],
            ['Flagging urgent language', 'AI-assisted classification', 'Wording varies', 'A flag raises scrutiny; it never clears a case'],
            ['Initiating an independent callback', 'Workflow task assigned to staff', 'A person must make the call', 'Contact taken only from trusted records'],
            ['Confirming the request is authentic', 'Authorized human verification', 'Needs a trusted channel, not text analysis', 'Evidence fields completed'],
            ['Approving the new bank details', 'Authorized finance personnel', 'An accountable decision', 'Approver cannot be requester or verifier'],
            ['Updating the ERP record', 'Authorized user, then controlled integration', 'Only approved values may change', 'Read-back check after saving'],
            ['Monitoring failed synchronization', 'Rules and alerts', 'Failures are silent otherwise', 'Owner and due date for each alert'],
            ['Approving payment release', 'Existing authorized payment controls', 'Outside the change workflow', 'Releaser is a separate person'],
          ],
        },
        {
          type: 'p',
          text: 'An AI model in this workflow must never:',
        },
        {
          type: 'list',
          items: [
            'Declare a request authentic because the writing style matches past emails.',
            'Approve a new beneficiary.',
            'Change payment instructions, with or without a human asking it to.',
            'Override separation of duties.',
            'Release a payment.',
            'Suppress or close a verification exception.',
          ],
        },
        {
          type: 'p',
          text: 'Extraction errors matter here too, because a misread digit looks like a legitimate account. Our guide to [document extraction accuracy](/blog/document-extraction-accuracy) explains why bank details should always go to a person. Our [AI workflow automation](/services/ai-workflow-automation) service builds the reading, classification, flagging and routing steps, and sends every exception to the right member of staff. It never gives AI the authority to verify or approve a payment destination.',
        },
      ],
    },
    {
      heading: 'Integrating bank-detail change automation with existing systems',
      blocks: [
        {
          type: 'p',
          text: 'A bank-change workflow can touch the ERP or accounting platform, vendor management and procurement tools, AP automation software, document storage, email, identity and access management, and payment platforms. Before connecting them, answer a few questions:',
        },
        {
          type: 'list',
          items: [
            '**Which system owns the vendor master?** One system is the source of truth for payment details. The others receive approved values from it.',
            '**How is a change represented?** As a pending change, separate from the active record, until it is approved.',
            '**How do pending and approved states differ?** Payments use only approved details. Pending values are visible to reviewers but never used.',
            '**How are permissions restricted?** Only a small group can edit payment fields, and the integration account can do only what it must.',
            '**How do integrations authenticate?** With their own credentials, never a person’s login, and with access that can be revoked.',
            '**How are failed updates detected?** Every write is read back. Mismatches raise an alert with an owner.',
            '**How do retries avoid duplicate changes?** Each update carries a unique key, so a retry cannot apply a change twice.',
            '**How are old details preserved?** In the record history and in the case, never overwritten without a trace.',
            '**How is audit evidence kept?** In the case file, under your retention policy.',
          ],
        },
        {
          type: 'p',
          text: 'Many ERPs already offer part of this control, so use what yours has before building around it:',
        },
        {
          type: 'list',
          items: [
            '**SAP** supports dual control for sensitive master data fields. When one is changed, “the relevant account is blocked for the payment run”, and it “remains blocked until a second authorized person confirms the master data changes”. The person who makes the change “is never allowed to confirm his or her own changes” ([SAP Help](' +
              SAP_DUAL +
              ')). Which fields count as sensitive is set in configuration.',
            '**Oracle Fusion Cloud Procurement** routes supplier bank account changes for approval: “Changes made to bank accounts are routed for approval along with any supporting document provided for the bank account using a change request” ([Oracle](' +
              ORACLE_BANK +
              ')). It depends on how the feature and approval rules are set up.',
            '**Microsoft Dynamics 365 Finance** has a vendor bank account change proposal workflow, under which “changes to protected fields aren’t updated until an approver approves them” ([Microsoft Learn](' +
              D365_BANK +
              ')). It must be turned on, and its data-entity settings decide whether imports can make changes without approval. Check that setting, because an import that skips approval is a bypass.',
            '**Business Central** lets you monitor sensitive vendor bank fields: “You can monitor such fields and get notified when someone changes their values” ([Microsoft Learn](' +
              BC_BANK +
              ')).',
          ],
        },
        {
          type: 'p',
          text: 'These features vary by product, version, edition and configuration, and we confirm them for each project. Where a system has no approval feature, the workflow holds the case and the edit is made only once it is approved.',
        },
        {
          type: 'p',
          text: 'Retries need care. The AWS Builders’ Library describes an idempotent operation as one “where a request can be retransmitted or retried with no additional side effects” ([AWS](' +
            AWS_IDEMPOTENCY +
            ')). Without that property, a retried sync can apply a change twice or overwrite a correction. Our [data and integration services](/services/data-and-integration) connect vendor master records, accounting platforms, ERPs and document stores. They keep vendor IDs consistent, sync only approved changes, detect failed or conflicting updates and respect which system owns the record. For comparing records across systems after a change, see [data reconciliation between systems](/blog/data-reconciliation-between-systems).',
        },
      ],
    },
    {
      heading: 'Business email compromise and payment control policies',
      blocks: [
        {
          type: 'p',
          text: 'A workflow is one part of payment security. It enforces the controls your organization has written down. It cannot make up for controls that do not exist, and it cannot guarantee that any supplier request is genuine.',
        },
        {
          type: 'p',
          text: 'FinCEN’s advisory points to “a multi-faceted transaction verification process, as well as training and awareness-building”, including verifying suspicious emailed payment instructions “by using multiple means of communication or by contacting others authorized to conduct the transactions”. It adds that “identifying fraudulent transaction payment instructions before payments are issued is therefore essential” ([FinCEN](' +
            FINCEN +
            ')). The 2017 FBI guidance also warns: “Be suspicious of requests for secrecy or pressure to take action quickly” ([FBI IC3](' +
            IC3_2017 +
            ')).',
        },
        {
          type: 'p',
          text: 'A documented policy usually covers these points:',
        },
        {
          type: 'list',
          items: [
            '**Independent verification** for every payment-detail change, without exceptions for urgency or seniority.',
            '**Known contact details**, defined as contacts held before the request, with their source recorded.',
            '**Multi-person approval** according to a written matrix.',
            '**Least-privilege access** to vendor payment fields and to the payment platform.',
            '**Separation of duties** between requesting, verifying, approving, editing and releasing.',
            '**Staff training** on impersonation, urgency and callback rules, repeated regularly.',
            '**Exception escalation** with named owners for suspected fraud.',
            '**Payment monitoring**, including the first payments after any change.',
            '**Incident response**: who calls the bank, who reports the incident and who notifies the real supplier.',
            '**Vendor communication procedures** that tell suppliers how you will, and will not, accept bank changes.',
          ],
        },
        {
          type: 'p',
          text: 'Banking rules now point the same way. Nacha’s fraud monitoring amendments took effect on March 20, 2026 for a first group of participants and on June 19, 2026 for the rest. They require covered parties to have risk-based processes to identify entries “authorized under False Pretenses” ([Nacha phase 1](' +
            NACHA_P1 +
            '), [phase 2](' +
            NACHA_P2 +
            ')). Nacha defines False Pretenses as “the inducement of a payment by a Person misrepresenting (a) that Person’s identity, (b) that Person’s association with or authority to act on behalf of another Person, or (c) the ownership of an account to be credited.” A fake supplier bank change fits that description. Whether and how the rule applies to your company depends on your role and volume, so confirm it with your bank.',
        },
        {
          type: 'p',
          text: 'Our [business process automation](/services/business-process-automation) service puts this policy into the workflow. It coordinates the whole change lifecycle, enforces owners and approval stages, and stops a case from moving on while a mandatory check is incomplete. It also handles reminders, escalations and exceptions, and keeps an auditable history of every step.',
        },
      ],
    },
    {
      heading: 'Metrics for measuring vendor change-control performance',
      blocks: [
        {
          type: 'p',
          text: 'Measure the control, not just the speed. Take a baseline from the last six to twelve months of changes before you automate anything; even a rough count from the change log is useful. We do not publish benchmarks for these numbers, and automation does not eliminate fraud. The comparison that matters is with your own baseline.',
        },
        {
          type: 'table',
          caption: 'Table E: Performance metrics',
          head: ['Metric', 'Definition or formula', 'What it measures', 'Review frequency'],
          rows: [
            ['Bank-change requests', 'Count of cases opened in the period', 'Volume and trend', 'Monthly'],
            ['Complete supporting information', 'Cases complete at first review ÷ cases opened', 'Quality of intake and supplier instructions', 'Monthly'],
            ['Verification completion time', 'Median time from case opened to verification recorded', 'Speed of the key control', 'Monthly'],
            ['Escalation rate', 'Cases escalated ÷ cases opened', 'How often flags or failed calls need senior review', 'Monthly'],
            ['Rejected or withdrawn', 'Cases closed as rejected or withdrawn ÷ cases closed', 'Requests that did not survive verification', 'Monthly'],
            ['Mismatched verification details', 'Count of cases where details stated on the call differed from the request', 'Possible fraud attempts or supplier errors', 'Monthly'],
            ['Approval time', 'Median time from verification recorded to final approval', 'Approval bottlenecks', 'Monthly'],
            ['Complete audit evidence', 'Closed cases with every evidence field ÷ closed cases', 'Whether the control is provable', 'Quarterly'],
            ['Unauthorized change attempts detected', 'Cases closed as suspected fraud, plus vendor master changes with no matching case', 'Attacks caught and process bypasses', 'Monthly'],
            ['ERP sync failure rate', 'Sync attempts failed after retries ÷ sync attempts', 'Integration reliability', 'Weekly'],
            ['Manual correction rate', 'Changes needing a manual fix after saving ÷ changes made', 'Entry and mapping errors', 'Monthly'],
            ['Payment exceptions after changes', 'Exceptions on payments within your review window after a change', 'Problems that reached the payment stage', 'Monthly'],
          ],
        },
        {
          type: 'p',
          text: 'A rising rejection rate is not necessarily bad news; it may mean the control is catching more. Read the numbers together, and look at individual cases before drawing conclusions. For monitoring the workflow itself, see our guide to [AI automation monitoring](/blog/ai-automation-monitoring).',
        },
      ],
    },
    {
      heading: 'Illustrative examples: one verified change, one that fails',
      blocks: [
        {
          type: 'callout',
          title: 'Hypothetical examples',
          text: 'Both examples are illustrations, not Clickmasters client cases. The companies, people and details are invented.',
        },
      ],
      subsections: [
        {
          heading: 'Example 1: A genuine change, verified and synced',
          blocks: [
            {
              type: 'list',
              ordered: true,
              items: [
                '**Request.** A packaging supplier to a hypothetical Ohio food manufacturer submits a bank change through the supplier portal, with a bank letter attached. The workflow opens case BC-217 and stores the submission.',
                '**Pending change.** The case is matched to vendor V-1084 by vendor ID. The current verified account stays active. Under the company’s policy, payments due this week still go to it.',
                '**Flags.** None of the rules fire. The portal login belongs to the supplier’s existing user.',
                '**Verification.** An AP specialist calls the finance contact named in the supply agreement, using the number on file for two years. The supplier’s controller states the bank name and the full new account number, which match the request, and confirms the change.',
                '**Approval.** The AP manager, who did not take the request or make the call, approves. Above the company’s threshold, the controller approves too.',
                '**Update and sync.** An authorized master-data user enters the new details. The read-back matches. The integration pushes the change to the payment platform and confirms it there.',
                '**First payment.** Under the company’s policy, the first payment to the new account goes on the exception report and is reviewed before release.',
                '**Record.** The case closes with every item attached: request, call record, approvals, before-and-after references and sync results.',
              ],
            },
          ],
        },
        {
          heading: 'Example 2: Verification fails, and the request stays on hold',
          blocks: [
            {
              type: 'list',
              ordered: true,
              items: [
                '**Request.** An email from the same supplier’s domain, in reply to a real invoice thread, asks for urgent payment to a new account and gives a mobile number for questions. The workflow opens case BC-231.',
                '**Flags.** Urgent language, a phone number not on file, and an account holder name that differs slightly from the supplier’s legal name.',
                '**Verification.** The AP specialist ignores the mobile number and calls the contact in the supply agreement. The supplier’s controller says they have not changed banks.',
                '**Hold.** The case moves to suspected fraud. The existing account stays active, the proposed details are never entered, and the vendor’s next payment is flagged for review.',
                '**Escalation.** Finance and IT follow the incident procedure. The supplier is told through the trusted contact that its mailbox may be compromised.',
                '**Record.** The case closes as rejected, with the original email, flags and call record kept for any report or investigation.',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Common implementation mistakes',
      blocks: [
        {
          type: 'list',
          items: [
            '**Accepting an email as authorization.** An email is a request, even from a real address.',
            '**Calling the number in the change request.** It may lead to the fraudster.',
            '**Updating the vendor record before verification.** Keep the change pending until all controls pass.',
            '**Letting one person control every step.** Requesting, verifying, approving and paying should be split.',
            '**Not keeping the old bank details.** Without them you cannot reverse a bad change or investigate one.',
            '**Treating AI classification as identity verification.** A model can flag; it cannot confirm who sent a message.',
            '**Not documenting the callback.** An undocumented check cannot be shown to have happened.',
            '**Letting “emergencies” bypass the policy.** Urgency is a common pressure tactic.',
            '**Syncing unapproved changes automatically.** Imports and integrations need the same approval rule as people.',
            '**Ignoring failed ERP updates.** A system with old or partial details is a payment risk.',
            '**Not watching payments after approval.** The first payment to new details deserves a second look.',
          ],
        },
      ],
    },
    {
      heading: 'How to implement vendor bank-change automation',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Map the existing vendor change process.** Trace recent changes from request to first payment. Note every channel, person and system.',
            '**Identify the authoritative vendor master** and every system that copies from it.',
            '**Define approved request channels**, and tell suppliers about them.',
            '**Define trusted contact sources**, and how a contact itself is changed and verified.',
            '**Establish independent verification procedures**, including what to do when the trusted contact cannot be reached.',
            '**Define the approval matrix** by vendor risk and amount, with separation of duties written in.',
            '**Configure pending and approved states**, using your ERP’s own approval features where they exist.',
            '**Connect the ERP and accounting systems**, with read-back checks, unique update keys and no import path that skips approval.',
            '**Configure alerts and exception queues**, each with an owner and a due time.',
            '**Test fraudulent-looking, incomplete, duplicate and legitimate requests** before go-live.',
            '**Pilot with a limited supplier group**, keeping the manual route available until the new one matches it.',
            '**Review logs, exceptions and control effectiveness** regularly, and change the rules only through a recorded decision.',
          ],
        },
        {
          type: 'p',
          text: 'For the general method behind these steps, see our guide on [how to automate a business process](/blog/how-to-automate-a-business-process). Bank-change controls also sit next to other AP checks, such as [duplicate invoice detection automation](/blog/duplicate-invoice-detection-automation), and our [AI finance and accounting automation](/products/ai-finance-accounting) page shows how they fit together.',
        },
      ],
    },
    {
      heading: 'Start by mapping your current vendor change process',
      blocks: [
        {
          type: 'p',
          text: 'Most finance teams already have a rule for bank-detail changes. The gaps are usually between the steps. The request lives in an inbox, the callback in someone’s notes, the approval in a chat message and the change in the ERP, with nothing linking them. Vendor bank account change verification works best when each step is enforced and recorded in one place.',
        },
        {
          type: 'p',
          text: 'Start with your last few bank-detail changes. For each one, ask three questions. Could you show who verified it, and through which contact? Could you show who approved it, separately? And did every system end up with the same details? Wherever the answer is no is where automation helps first. The aim is to make your existing payment controls consistent and traceable. It is not to replace finance approval with AI.',
        },
        {
          type: 'p',
          text: 'Clickmasters AI Automation is part of Clickmasters, which was founded in 2022 and has delivered 1,000+ projects across its business. Those are company facts, not finance-sector results. If you would like a second view, our [free automation audit](/free-automation-audit) is a 30-minute call with no obligation. We map one workflow with you, such as your vendor change process, and give you a straight answer on what to automate first.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'How should a company verify a vendor bank account change?',
      answer:
        'Keep the current details active, then call the supplier on a contact you held before the request, such as the number in the vendor record or contract. Ask the supplier to state the new details, record the result, and have a different person approve the change before anyone updates the record.',
    },
    {
      question: 'Can vendor bank detail changes be automated?',
      answer:
        'The coordination can: capture, vendor matching, pending records, risk flags, verification tasks, approval routing, read-back checks, synchronization and audit logs. The verification call, the approval and the payment release stay with authorized people.',
    },
    {
      question: 'Should accounts payable accept bank changes by email?',
      answer:
        'An email can start a request, but it should never authorize one. Even a message from the supplier’s real address can come from a compromised mailbox. Every emailed change needs independent verification through a contact you already held.',
    },
    {
      question: 'What is independent callback verification?',
      answer:
        'An outbound call by your employee to a contact taken from your own trusted records, not from the request. The supplier confirms the change and states the new details. An inbound call, a reply in the same email thread or a number from the request does not count.',
    },
    {
      question: 'Why should two people approve vendor bank changes?',
      answer:
        'So that no single person can redirect payments, whether through error, pressure or fraud. Separating the requester, verifier, approver and payment releaser means a fraudulent change has to get past several independent checks.',
    },
    {
      question: 'Can ERP systems track vendor banking changes?',
      answer:
        'Many can. SAP offers dual control for sensitive fields, Oracle Fusion routes supplier bank account changes for approval, Dynamics 365 Finance has a change proposal workflow, and Business Central can monitor bank fields. Features depend on version and configuration.',
    },
    {
      question: 'How can businesses prevent supplier payment fraud?',
      answer:
        'No control prevents all of it. Layered controls reduce the risk: verify every bank change independently, separate duties, restrict access to payment fields, review first payments to new details, train staff and have an incident procedure ready.',
    },
    {
      question: 'Can AI approve or make a vendor bank account change?',
      answer:
        'It should not. AI can read the request, extract fields, flag risk signals and summarize the case for a reviewer. Confirming that the supplier asked, approving the new details, editing the vendor master and releasing payments are decisions for authorized people.',
    },
    {
      question: 'What should happen when a vendor change request cannot be verified?',
      answer:
        'Nothing changes. The request stays on hold, the existing verified details stay active, and the case escalates to a named owner. If fraud is suspected, follow your incident procedure and tell the supplier through a trusted contact.',
    },
  ],
  related: [
    { href: '/products/ai-finance-accounting', label: 'AI finance and accounting automation' },
    { href: '/services/business-process-automation', label: 'Business process automation' },
    { href: '/services/data-and-integration', label: 'Data and integration' },
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation' },
    { href: '/blog/vendor-onboarding-automation', label: 'Vendor onboarding automation' },
  ],
  sources: [
    { label: 'FBI IC3 PSA I-050417-PSA: Business E-mail Compromise, E-mail Account Compromise (4 May 2017)', url: IC3_2017, checked: '2026-12-22' },
    { label: 'FBI IC3 PSA I-091124-PSA: Business Email Compromise (11 Sep 2024)', url: IC3_2024, checked: '2026-12-22' },
    { label: 'FinCEN Advisory FIN-2019-A005: Updated Advisory on Email Compromise Fraud Schemes (16 Jul 2019)', url: FINCEN, checked: '2026-12-22' },
    { label: 'CISA: Recognize and Report Phishing (archived page)', url: CISA, checked: '2026-12-22' },
    { label: 'Nacha: Fraud Monitoring Phase 1 (effective 20 Mar 2026)', url: NACHA_P1, checked: '2026-12-22' },
    { label: 'Nacha: Fraud Monitoring Phase 2 (effective 19 Jun 2026)', url: NACHA_P2, checked: '2026-12-22' },
    { label: 'SAP Help: Dual Control for Changing Master Records (S/4HANA)', url: SAP_DUAL, checked: '2026-12-22' },
    { label: 'Oracle Fusion Cloud Procurement 26A: Internal Supplier Profile Bank Account Change', url: ORACLE_BANK, checked: '2026-12-22' },
    { label: 'Microsoft Learn: Dynamics 365 Finance vendor bank account workflow', url: D365_BANK, checked: '2026-12-22' },
    { label: 'Microsoft Learn: Business Central, set up vendor bank accounts', url: BC_BANK, checked: '2026-12-22' },
    { label: 'NIST SP 800-53 Rev. 5, AC-5 Separation of Duties', url: NIST_AC5, checked: '2026-12-22' },
    { label: 'AWS Builders’ Library: Making retries safe with idempotent APIs', url: AWS_IDEMPOTENCY, checked: '2026-12-22' },
  ],
};
