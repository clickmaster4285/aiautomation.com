// content/blog/non-po-invoice-processing-automation.ts
// Research, keyword ownership and sources: content/seo-content/blog-non-po-invoice-processing-automation-seo/README.md
// Primary keyword: "non-PO invoice processing" (Google and DuckDuckGo both suggest it; the "automation", "approval
// workflow" and "coding automation" phrasings return no Google suggestions). No volume, KD or CPC available.
// Scope: legitimate supplier invoices with no purchase order, from intake to a verified posting: ownership, coding,
// allocation, budget, approval, evidence. Owned elsewhere, linked not repeated: matching
// (/blog/ai-three-way-invoice-matching), duplicate detection method (/blog/duplicate-invoice-detection-automation),
// requisition approval (/blog/purchase-requisition-approval-workflow), bank-detail changes
// (/blog/vendor-bank-account-change-verification-automation), general invoice automation (/solutions/invoice-automation).
// Payment execution is out of scope. Every external fact was read on the source page on 29 Dec 2026. QuickBooks help
// pages could not be read, so no QuickBooks feature is claimed. The Harbor Lane example, all GL codes and all amounts
// are fictional and labeled. No benchmarks, clients or results. No links in FAQ answers.
import type { BlogArticle } from './types';

const MS = 'https://learn.microsoft.com/en-us/dynamics365';
const BC_ALLOCATION = `${MS}/business-central/finance-allocate-revenue-costs`;
const BC_DIMENSIONS = `${MS}/business-central/finance-dimensions`;
const BC_APPROVALS = `${MS}/business-central/across-how-use-approval-workflows`;
const BC_PAYABLES_AGENT = `${MS}/business-central/payables-agent`;
const D365_INVOICES = `${MS}/finance/accounts-payable/vendor-invoices-overview`;
const D365_BUDGET = `${MS}/finance/budgeting/budget-control-overview-configuration`;
const NS_BILL = 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_161968486146.html';
const NS_APPROVALS = 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N2373552.html';
const XERO_API = 'https://github.com/XeroAPI/Xero-OpenAPI/blob/master/xero_accounting.yaml';
const IRS_1099 = 'https://www.irs.gov/instructions/i1099mec';
const IRS_REVPROC = 'https://www.irs.gov/pub/irs-drop/rp-26-35.pdf';
const CDTFA_USE_TAX = 'https://cdtfa.ca.gov/taxes-and-fees/use-tax.htm';
const WA_SAO_GUIDE = 'https://sao.wa.gov/sites/default/files/2023-05/Accounts-Payable-Guide.pdf';

const IMG = '/images/blog/non-po-invoice-processing-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const nonPoInvoiceProcessingAutomation: BlogArticle = {
  slug: 'non-po-invoice-processing-automation',
  title: 'Non-PO Invoice Processing Automation | Clickmasters',
  metaDescription:
    'How non-PO invoice processing works: find the owner, code the expense, split cost centers, check budget, route approval and verify the ERP posting.',
  keywords:
    'non-PO invoice processing, non-PO invoice, non-PO invoice processing automation, non-PO invoice approval workflow, PO vs non-PO invoice, non-purchase order invoice, invoice coding, GL coding for invoices, cost center allocation, invoice without a purchase order',
  h1: 'Non-PO Invoice Processing Automation: From Expense Coding to Controlled Approval',
  excerpt:
    'How to process supplier invoices that have no purchase order without losing control: separate legitimate non-PO spend from missing POs, find the owner, code and split the expense, check budget, route approval, and verify the posting in your accounting system.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Process Automation',
  datePublished: '2026-12-29',
  dateModified: '2026-12-29',
  readMinutes: 21,
  intro: [
    'A $12,000 invoice from a consulting firm arrives in the accounts payable inbox. There is no purchase order number on it. The description says "advisory services, November." AP does not know who hired the firm, which department should pay, or whether anyone agreed to the price. So the invoice gets forwarded to a manager, who forwards it to another, and three weeks later the supplier calls to ask where the money is.',
    'With a purchase order, most of those questions were answered before the invoice arrived. Without one, accounts payable has to answer them afterward. **Non-PO invoice processing** is the work of doing that properly: confirming the invoice is legitimate, finding who owns the cost, coding it to the right accounts, getting the right person to approve it, and recording it with evidence an auditor can follow.',
    'This guide is for AP managers, controllers and finance leaders who want to automate that work without weakening it. It covers supplier invoices from intake to a verified posting in the accounting system. Paying the supplier is a separate step with its own controls.',
  ],
  keyTakeaways: [
    'A non-PO invoice is **not automatically a problem.** Rent, utilities and many services never have a purchase order. An invoice that should have had one is a different case and needs a different route.',
    'Without a PO, **the budget owner’s confirmation and the supporting evidence** replace the three-way match.',
    'A suggested GL code is **a proposal, not an accounting decision.** Rules check that it is valid; an authorized person confirms it when it is uncertain.',
    '**Coded, approved, posted and paid are four different states.** Track them separately.',
    'An invoice is posted only when the **accounting system confirms it,** not when the workflow says it sent it.',
  ],
  sections: [
    {
      heading: 'What is non-PO invoice processing?',
      blocks: [
        {
          type: 'p',
          text: 'A **non-PO invoice** is a supplier bill that does not reference a purchase order. **Non-PO invoice processing** is the workflow that takes that bill from receipt to an approved, posted accounting entry, using contracts, service confirmations and budget owner approval in place of an order to match against.',
        },
        {
          type: 'p',
          text: 'Companies receive these invoices for good reasons. Some costs have nothing to order: the electricity meter runs whether or not someone raises a PO. Others are already controlled by a signed agreement, such as a lease. Common non-PO invoice examples include:',
        },
        {
          type: 'list',
          items: [
            '**Rent** and other occupancy costs under a lease.',
            '**Utilities,** telecom and internet.',
            '**Professional services** such as legal, audit and consulting work.',
            '**Approved subscriptions** and recurring service contracts.',
            '**Insurance premiums.**',
            '**Approved one-time operating expenses,** such as an emergency repair.',
          ],
        },
        {
          type: 'p',
          text: 'Accounting systems expect them too. Microsoft’s Dynamics 365 Finance documentation says vendor invoices "might represent ongoing services, such as a utility bill," and that you do not have to reference a purchase order when you add an ongoing service ([Microsoft Learn](' + D365_INVOICES + ')).',
        },
      ],
      subsections: [
        {
          heading: 'Non-PO invoice or missing PO? Decide this first',
          blocks: [
            {
              type: 'p',
              text: 'Two invoices can both arrive without a PO number and need opposite treatment. One is for a cost your policy says does not need a purchase order. The other is for something that should have been ordered through procurement and was not. If both go down the same path, the non-PO route becomes the easy way around purchasing.',
            },
            {
              type: 'table',
              caption: 'Three reasons an invoice has no PO number, and where each one goes',
              head: ['Situation', 'How to recognize it', 'Where it goes'],
              rows: [
                ['Legitimate non-PO', 'The category is on your written list of PO-exempt spend', 'Non-PO workflow'],
                ['PO exists, number left off', 'An open order for this supplier fits the amount and items', 'Back to PO matching once the number is confirmed'],
                ['PO was required, none raised', 'The category or amount needs a PO and no order is found', 'Policy exception: the requester explains, and an authorized person decides'],
              ],
            },
            {
              type: 'p',
              text: 'Avoid fixing the third case by raising a purchase order after the invoice arrives. A PO dated later than the invoice looks like a control but did not control anything. Record it as an exception instead, and count how often each department does it. The lasting fix is earlier in the process, in the [purchase requisition approval process](/blog/purchase-requisition-approval-workflow).',
            },
          ],
        },
      ],
    },
    {
      heading: 'PO vs. non-PO invoice processing',
      blocks: [
        {
          type: 'p',
          text: 'The difference between a PO and a non-PO invoice is when the spending decision was made and recorded. With a PO, it was approved before the supplier started. With a non-PO invoice, approval of the specific charge usually comes after the bill arrives.',
        },
        {
          type: 'table',
          caption: 'PO vs. non-PO invoice workflow',
          head: ['Factor', 'PO invoice', 'Non-PO invoice', 'Required control'],
          rows: [
            ['Purchase order', 'Issued before the purchase', 'None, because policy does not require one', 'Written list of PO-exempt categories'],
            ['What it is checked against', 'Order and goods receipt', 'Contract, account, past bills or service confirmation', 'Defined evidence for each category'],
            ['Who confirms the cost', 'Buyer and receiver', 'Budget owner or requester', 'Named owner on every invoice'],
            ['Accounting codes', 'Usually carried over from the order', 'Chosen when the invoice arrives', 'Validity rules plus review of uncertain codes'],
            ['Approval', 'Mostly before the invoice; exceptions after', 'After the invoice arrives, or under a contract', 'Approval matrix by amount, category and entity'],
            ['Typical exception', 'Price or quantity does not match', 'No owner, unclear code or missing evidence', 'Exception queue with an owner and due date'],
          ],
        },
        {
          type: 'p',
          text: 'Do not force a non-PO invoice into [three-way invoice matching](/blog/ai-three-way-invoice-matching). There is no order or receipt to compare, so every invoice becomes a false exception.',
        },
      ],
    },
    {
      heading: 'Why non-PO invoices become difficult to manage',
      blocks: [
        {
          type: 'p',
          text: 'Most delays come from missing information, not from slow people. These are the usual exceptions and what it takes to clear each one:',
        },
        {
          type: 'table',
          caption: 'Common non-PO invoice exceptions',
          head: ['Exception', 'Why it happens', 'Evidence required', 'Responsible person', 'Resolution'],
          rows: [
            ['No business owner', 'Supplier billed AP directly; no requester named', 'Requester name, site, or contract', 'AP finds the owner; the owner confirms', 'Record the owner against the supplier for next time'],
            ['Vague description', '"Services rendered" with no detail', 'Statement of work or itemized invoice', 'Requester', 'Ask the supplier for a corrected invoice'],
            ['Wrong or uncertain GL code', 'New type of expense, or a copied old code', 'What was bought and how it is used', 'Accounting reviewer', 'Correct the code and record the reason'],
            ['Wrong cost center', 'Team moved, or shared cost billed to one team', 'Who benefits from the cost', 'Cost center owner', 'Reassign or split'],
            ['Budget not available', 'Unplanned cost or budget not loaded', 'Budget and commitments to date', 'Budget owner, then finance', 'Approve the overrun, move budget or reject'],
            ['No contract or proof of service', 'Agreement sits in someone’s email', 'Signed agreement or written confirmation', 'Requester', 'Attach it before approval'],
            ['Possible duplicate', 'Resent by email, or a corrected copy', 'Earlier invoice and its status', 'AP', 'Close as duplicate, or link the correction'],
            ['Tax treatment unclear', 'No sales tax charged, or new supplier type', 'Tax lines and supplier tax form', 'Tax or accounting', 'Set the tax code before posting'],
            ['Wrong legal entity', 'Supplier uses the parent company name', 'Contracting entity on the agreement', 'Entity controller', 'Move to the right entity, or request reissue'],
          ],
        },
        {
          type: 'p',
          text: 'Left in an inbox, each of these also damages the record. Six months later nobody can show who agreed to the cost, which is what an audit asks first. At period end, invoices nobody has claimed can become missing accruals in the [month-end close](/blog/month-end-close-process-automation).',
        },
      ],
    },
    {
      heading: 'How automated non-PO invoice processing works',
      blocks: [
        {
          type: 'p',
          text: 'The workflow builds the evidence a purchase order would have provided, then routes the decision to the person who owns the cost. It has fifteen steps.',
        },
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: 'Non-PO invoice workflow in fifteen steps, from intake to audit. 1. Invoice intake: capture the original from approved channels. 2. Classify: separate non-PO, missing PO, credit note and statement. 3. Verify the supplier against the vendor master. 4. Detect duplicates. 5. Extract header and line data. 6. Suggest GL codes. 7. Assign cost center and legal entity. 8. Validate the budget. 9. Check supporting evidence. 10. Identify the business owner. 11. Route approval using the approval matrix. 12. Handle exceptions with an owner and due date. 13. Post to the ERP under authorized rules. 14. Verify the posting by reading it back. 15. Report and keep the audit trail. Rules perform the checks, AI suggests codes and reads documents, and people confirm ownership, uncertain coding and approval. Payment is a separate process.',
          width: 1920,
          height: 3507,
          caption: 'The non-PO invoice workflow. Rules check, AI suggests, and people confirm ownership, uncertain coding and spending approval.',
        },
      ],
      subsections: [
        {
          heading: 'Steps 1 to 5: Establish what arrived',
          blocks: [
            {
              type: 'table',
              caption: 'Establishing what arrived',
              head: ['Step', 'What happens'],
              rows: [
                ['1. Invoice intake', 'Capture invoices from the approved AP address, supplier portal or e-invoicing channel. Keep the original file unchanged.'],
                ['2. Document classification', 'Decide whether it is an invoice, credit note, statement or reminder, then apply the three-way decision above: non-PO, PO number left off, or PO required.'],
                ['3. Supplier verification', 'Match the sender to an approved supplier record. Unknown suppliers go to [vendor onboarding](/blog/vendor-onboarding-automation), not straight to approval.'],
                ['4. Duplicate detection', 'Check before anyone spends time on it.'],
                ['5. Data extraction', 'Read supplier, invoice number, dates, service period, currency, tax, total and each line, and check that the lines add up to the total. Uncertain fields go to a person. Our guide to [document extraction accuracy](/blog/document-extraction-accuracy) explains how to test this before relying on it.'],
              ],
            },
          ],
        },
        {
          heading: 'Steps 6 to 10: Build the case for approval',
          blocks: [
            {
              type: 'table',
              caption: 'Building the case for approval',
              head: ['Step', 'What happens'],
              rows: [
                ['6. GL coding suggestion', 'Propose an account for each line, with the reason.'],
                ['7. Cost center and entity assignment', 'Propose who bears the cost and which legal entity was billed, including any split.'],
                ['8. Budget validation', 'Compare the coded amount with what is left in that budget.'],
                ['9. Supporting evidence check', 'Confirm the document your policy requires for this category is attached.'],
                ['10. Business owner identification', 'Use the contract owner, the supplier’s recorded owner, the site or account number on the bill, or the named requester. If none of these gives a clear answer, AP asks. The workflow never guesses an owner and moves on.'],
              ],
            },
          ],
        },
        {
          heading: 'Steps 11 to 15: Decide, record and prove it',
          blocks: [
            {
              type: 'table',
              caption: 'Deciding, recording and proving it',
              head: ['Step', 'What happens'],
              rows: [
                ['11. Approval routing', 'Send the invoice, evidence and coding to the approvers your matrix names.'],
                ['12. Exception handling', 'Hold anything unresolved in a queue with a reason, an owner and a due date.'],
                ['13. Authorized ERP posting', 'Create the entry only when every required check and approval is complete.'],
                ['14. Posting verification', 'Read the record back from the accounting system and compare supplier, amount, accounts, entity and period.'],
                ['15. Audit and reporting', 'Keep every suggestion, change, decision and system response with the invoice.'],
              ],
            },
            {
              type: 'p',
              text: 'Steps 13 and 14 are separate on purpose. A request can time out after the ERP has already created the bill, and a blind retry then creates a second one. Give each invoice one unique key, look for an existing record before retrying, and mark the invoice as posted only when the accounting system returns it.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Automated GL coding for non-PO invoices',
      blocks: [
        {
          type: 'p',
          text: '**Invoice coding** means assigning each line to the right place in your books. The **chart of accounts** is the list of accounts you can post to, and the **GL account** says what kind of cost it is. Other fields say who and what it was for: department, cost center, project, location or business unit. On a PO invoice these usually come from the order. On a non-PO invoice someone has to choose them.',
        },
        {
          type: 'p',
          text: 'Use the most predictable method that works, in this order:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Supplier template.** One supplier, one kind of cost: the electricity company always goes to utilities.',
            '**Rule on a reference.** An account, meter, lease or contract number decides the cost center.',
            '**History.** The same supplier with a similar description was coded this way and accepted.',
            '**AI suggestion.** The description is new or mixed, so a model proposes a category and explains why.',
            '**Accounting reviewer.** None of the above gives a clear answer.',
          ],
        },
        {
          type: 'table',
          caption: 'Non-PO invoice coding examples (illustrative codes; use your own chart of accounts)',
          head: ['Expense example', 'Suggested GL category', 'Cost center', 'Supporting evidence', 'Required reviewer'],
          rows: [
            ['Office rent', '6100 Rent', 'Facilities, or split by space used', 'Lease and payment schedule', 'Facilities budget owner'],
            ['Electricity', '6150 Utilities', 'Site linked to the meter number', 'Account number and past bills', 'Site manager if outside the usual range'],
            ['Annual software renewal', '1400 Prepaid expenses, then 6300 Software', 'Department that uses it', 'Agreement and renewal approval', 'Accounting, for the treatment over time'],
            ['Legal advice', '6500 Legal fees', 'Department or matter', 'Engagement letter and time detail', 'General counsel or department head'],
            ['Insurance premium', '1400 Prepaid expenses, then 6400 Insurance', 'Corporate, or split by entity', 'Policy and premium schedule', 'Controller'],
            ['Emergency repair', '6200 Repairs, or a fixed asset', 'Site where work was done', 'Work order and completion note', 'Accounting, if it may be capital'],
          ],
        },
      ],
      subsections: [
        {
          heading: 'How AI suggests codes, and what keeps them accurate',
          blocks: [
            {
              type: 'p',
              text: 'A model can compare the supplier, description and amount with invoices you already posted and suggest the closest treatment. Business Central’s Payables Agent works this way: it "learns from purchase invoices you posted earlier," and for lines still unmatched it looks at candidates from the last 12 months. It then prepares an unposted purchase invoice for review and does not post it ([Microsoft Learn](' + BC_PAYABLES_AGENT + ')).',
            },
            {
              type: 'p',
              text: 'History has one weakness: it repeats old mistakes. If legal fees sat in the consulting account last year, the suggestion will be consistently wrong. Clean the history you learn from, and put fixed checks after every suggestion:',
            },
            {
              type: 'list',
              items: [
                'The account exists, is active and allows direct posting.',
                'The cost center is open and valid for that legal entity.',
                'The account and cost center are an allowed combination.',
                'Required fields such as project or location are filled in.',
                'The posting period is open.',
              ],
            },
            {
              type: 'p',
              text: 'Your accounting system may enforce some of this. Business Central, for example, can require a dimension before an entry posts to a type of account, and can block combinations of two dimensions ([Microsoft Learn](' + BC_DIMENSIONS + ')). Set the rules there where you can, so they also apply to invoices entered by hand.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Cost center and department allocation',
      blocks: [
        {
          type: 'p',
          text: 'If one team benefits, the whole cost goes to that team. Shared costs need a **basis**: a reason for the split that someone could check later. Common ones are headcount for shared software, floor area for rent, usage for cloud services and hours for project work.',
        },
        {
          type: 'p',
          text: 'Say who may set and change each basis. A fixed percentage agreed once a year needs approval once, and then only when it changes. A one-time split needs the agreement of every department that carries part of the cost, not just the one that opened the invoice.',
        },
        {
          type: 'table',
          caption: 'Checks for every split invoice',
          head: ['Check', 'Why it matters'],
          rows: [
            ['Percentages add up to 100%', 'A 99% split leaves cost with no owner'],
            ['Split amounts add up to the invoice total', 'Rounding can leave a difference: $1,000.00 split three ways at $333.33 is one cent short'],
            ['A written rule for the leftover cent', 'Otherwise the difference stops the posting or gets fixed by hand'],
            ['Every cost center is active', 'Closed departments still appear in old templates'],
            ['Each owner has approved their share', 'One department cannot commit another’s budget'],
            ['Tax follows the same basis', 'Tax left on one line distorts that department’s cost'],
          ],
        },
        {
          type: 'p',
          text: 'Some systems can store the split for you. Business Central has allocation accounts that distribute purchase document lines across G/L accounts using fixed or variable shares ([Microsoft Learn](' + BC_ALLOCATION + ')).',
        },
      ],
    },
    {
      heading: 'Worked example: a shared professional services invoice',
      blocks: [
        {
          type: 'callout',
          title: 'Illustrative example',
          text: 'Harbor Lane, its supplier and all codes and amounts are invented. This is not a client case study.',
        },
        {
          type: 'p',
          text: 'Harbor Lane receives a **$12,000.00** invoice for November advisory work. There is no PO. The work covered three departments.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Intake.** The PDF arrives at the AP address and is stored unchanged. Consulting under a signed agreement is on Harbor Lane’s PO-exempt list, so it takes the non-PO route.',
            '**Supplier check.** The firm is an approved supplier. The bank details on the invoice match the record.',
            '**Duplicate check.** No other invoice has this number, and October’s invoice covers a different period.',
            '**Extraction.** Description: "Operations advisory, November 1 to 30." One line, $12,000.00, no tax.',
            '**Coding.** The suggestion is 6520 Consulting fees, based on October’s invoice. The code passes every validity check.',
            '**Evidence.** The statement of work sets three monthly fees of $12,000.00 and a 50/30/20 split. The project lead confirms November’s work was delivered.',
            '**Allocation and budget.** The split is calculated and compared with each department’s remaining budget.',
          ],
        },
        {
          type: 'table',
          caption: 'Allocation and budget check (illustrative)',
          head: ['Department', 'Share', 'Calculation', 'Amount', 'Budget left', 'Result'],
          rows: [
            ['A: Operations', '50%', '$12,000.00 × 0.50', '$6,000.00', '$18,500.00', 'Within budget'],
            ['B: Customer service', '30%', '$12,000.00 × 0.30', '$3,600.00', '$9,200.00', 'Within budget'],
            ['C: Warehouse', '20%', '$12,000.00 × 0.20', '$2,400.00', '$2,000.00', 'Over by $400.00'],
            ['Total', '100%', '$6,000 + $3,600 + $2,400', '$12,000.00', '', 'Equals the invoice'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Department review.** Owners A and B approve their shares. Owner C confirms the work but cannot approve spending beyond the budget.',
            '**Exception.** The $400.00 overrun goes to the finance manager with the contract and budget attached. The manager approves it and records why. The split is not quietly changed to make it fit.',
            '**Finance approval.** The controller’s delegate reviews the coding, evidence and approvals. This person did not code the invoice.',
            '**Posting.** One bill with three lines is sent to the accounting system under a unique key.',
            '**Verification.** The workflow reads the bill back: same supplier, $12,000.00, three correct lines, November. Only now is it marked as posted.',
          ],
        },
        {
          type: 'figure',
          src: `${IMG}/example-1920.webp`,
          srcSet: srcSet('example'),
          alt: 'Illustrative $12,000 invoice split across three departments. Fictional company Harbor Lane receives a 12,000 dollar consulting invoice with no purchase order. Supplier, duplicate and contract checks pass. The cost is split 50 percent to Department A, 6,000 dollars; 30 percent to Department B, 3,600 dollars; and 20 percent to Department C, 2,400 dollars. A and B are within budget and their owners approve. Department C has 2,000 dollars left, so the 400 dollar overrun goes to the finance manager, who approves it with a reason. Finance approves the invoice, one bill with three lines is posted, and the posting is read back from the accounting system. The invoice is posted, not paid.',
          width: 1920,
          height: 2225,
          caption: 'One invoice, three budgets. The $400 overrun became a recorded decision instead of a hidden adjustment.',
        },
        {
          type: 'p',
          text: 'The invoice is now approved and posted. It has **not been paid.** It waits for the payment run, where due date, bank details and payment authorization are checked separately.',
        },
      ],
    },
    {
      heading: 'Budget validation and the non-PO invoice approval workflow',
      blocks: [
        {
          type: 'p',
          text: 'Check the budget before asking for approval, so the approver sees it while deciding. "Available" needs a definition: usually the budget minus what is already posted and what is approved but not yet posted. Dynamics 365 Finance makes this choice configurable, including whether purchase requisitions and orders count and who has permission to exceed the available budget ([Microsoft Learn](' + D365_BUDGET + ')). If your budget lives in a spreadsheet, agree who updates it and how old it can be before the check stops being useful.',
        },
        {
          type: 'p',
          text: 'Then route by rules. The table below shows the shape of an approval matrix. We leave out dollar limits deliberately, because they depend on your size, risk and delegation of authority.',
        },
        {
          type: 'table',
          caption: 'Approval routing rules for non-PO invoices',
          head: ['Invoice situation', 'Responsible owner', 'Required validation', 'Approval requirement', 'Exception path'],
          rows: [
            ['Recurring bill within the contract', 'Contract or budget owner', 'Amount and period match the agreement', 'Owner, or advance approval if policy allows', 'Any difference returns to the owner'],
            ['Single-department service', 'Department budget owner', 'Service confirmed, code valid, budget available', 'Budget owner within their limit', 'Next level if over the limit'],
            ['Shared cost', 'Each cost center owner', 'Split adds up; basis documented', 'Every owner approves their share', 'Finance settles a disputed split'],
            ['Over budget', 'Budget owner', 'Overrun calculated', 'Budget owner and finance', 'Reject, defer or move budget'],
            ['Restricted category, such as legal or IT', 'Category owner', 'Agreement reviewed', 'Budget owner and category owner', 'Hold until the specialist decides'],
            ['Another legal entity', 'Entity controller', 'Contracting entity confirmed', 'Approver authorized for that entity', 'Return to the supplier if billed wrongly'],
            ['PO was required', 'Requester', 'Reason recorded', 'Procurement or finance, by policy', 'Reject or approve once, and report it'],
          ],
        },
      ],
      subsections: [
        {
          heading: 'Keep approvals moving',
          blocks: [
            {
              type: 'list',
              items: [
                '**Delegation.** Approvers name a delegate with dates and the same or a lower limit. Nobody shares a password.',
                '**Escalation.** Remind first, then escalate to a named person. Silence never counts as approval.',
                '**Rejection.** Require a reason, and send the invoice back to the step that can fix it.',
                '**Resubmission.** If the amount, coding or split changes after approval, the affected approvals start again.',
              ],
            },
            {
              type: 'p',
              text: 'Check that nothing can be edited in the background while approval is open. In Business Central, a record sent for approval "remains locked for processing until all approvers approve the record" ([Microsoft Learn](' + BC_APPROVALS + ')). If approval happens in another tool, build the same protection there.',
            },
          ],
        },
        {
          heading: 'Segregation of duties',
          blocks: [
            {
              type: 'p',
              text: 'The person who submits or codes an invoice should not be able to approve it where your policy requires independent approval. The Washington State Auditor’s accounts payable guide separates authorization, recording, custody and reconciliation, and advises that no one has more than one of those roles. For smaller teams that cannot separate everything, it suggests documenting compensating duties ([Accounts Payable Guide](' + WA_SAO_GUIDE + ')). It is written for government offices, but the principle carries over.',
            },
            {
              type: 'p',
              text: 'Enforce it in the workflow, not in a policy document. If the requester is also the budget owner, route to the next level. Review who holds approval and admin rights regularly; a [user access review](/blog/user-access-review-automation) does this.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Handling recurring and complex non-PO invoices',
      blocks: [
        {
          type: 'p',
          text: 'Recurring invoices are the best place to start automating, and the easiest place to get careless. A bill that looks like last month’s may be for a service you canceled. Check each one against an agreement or an expected range, and give every standing approval an end date.',
        },
        {
          type: 'table',
          caption: 'What to check by invoice type',
          head: ['Invoice type', 'Compare with', 'Send to a person when'],
          rows: [
            ['Rent', 'Lease schedule, including agreed increases', 'Amount is off schedule, or extra charges appear'],
            ['Utilities', 'Same site’s past usage and the same season', 'Usage is outside your range, or the meter is unknown'],
            ['Software subscriptions', 'Agreement, seat count and renewal date', 'Seats or price changed, or the renewal was not approved'],
            ['Professional services', 'Statement of work, rates, cap and time detail', 'The total passes the cap, or work is outside scope'],
            ['Insurance', 'Policy and premium schedule', 'There is a mid-term adjustment or a new entity'],
          ],
        },
        {
          type: 'p',
          text: 'The comparison depends on contract terms being recorded somewhere other than a PDF. [Contract obligation tracking](/blog/contract-obligation-tracking) covers building that list.',
        },
      ],
      subsections: [
        {
          heading: 'Multi-period and multi-entity invoices',
          blocks: [
            {
              type: 'p',
              text: '**Multi-period costs.** An annual premium paid in January is not a January expense. Capture the service start and end dates, have the workflow propose a prepaid treatment, and let accounting confirm it under your policy. When the service has been received but the invoice is late, accounting may need an accrual instead.',
            },
            {
              type: 'p',
              text: '**Multi-entity costs.** First confirm which legal entity signed the agreement, because that is normally the one that owes the bill. If other entities share the benefit, the cost is usually recharged through intercompany entries set by your accountants. Splitting the supplier’s bill across companies as if they were departments is not the same thing.',
            },
          ],
        },
        {
          heading: 'Tax details to capture before posting',
          blocks: [
            {
              type: 'p',
              text: 'Service suppliers are often paid without a PO, so this workflow is a good place to catch missing tax information. Have a tax professional confirm the rules for your business. Two US examples:',
            },
            {
              type: 'list',
              items: [
                '**Form 1099.** For tax years beginning after 2025, the IRS raised the minimum reporting threshold for certain payments to $2,000, and it is $2,100 for payments made in 2027 ([Rev. Proc. 2026-35](' + IRS_REVPROC + ')). Some payments differ: gross proceeds paid to an attorney are still reported from $600 ([IRS instructions](' + IRS_1099 + ')). Collect the supplier’s Form W-9 before the first invoice is approved.',
                '**Use tax.** If a supplier did not charge sales tax, the buyer may owe use tax. California, for example, generally applies it when a similar in-state purchase would have been taxed ([CDTFA](' + CDTFA_USE_TAX + ')). Flag these invoices for review.',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Duplicate detection and fraud controls',
      blocks: [
        {
          type: 'p',
          text: 'A PO limits how much can be billed against it. Without one, nothing stops a second copy of the same invoice except the checks you build. Compare:',
        },
        {
          type: 'list',
          items: [
            '**Supplier identity,** including duplicate supplier records.',
            '**Invoice number,** with spaces, punctuation and leading zeros standardized.',
            '**Invoice date, amount and currency.**',
            '**Service period and account number,** which matter most for recurring bills. Two $480.00 internet bills are fine if they cover different months.',
            '**Document fingerprint,** where your tools support it, to catch the same file sent twice.',
            '**Credit notes and corrected invoices,** linked to the original so they are not treated as new.',
          ],
        },
        {
          type: 'p',
          text: 'Do not assume your accounting system blocks duplicates. NetSuite’s help says that when a reference number repeats for a vendor "a warning may display," and the user can click OK and save anyway ([Oracle](' + NS_BILL + ')). Our guide to [duplicate invoice detection](/blog/duplicate-invoice-detection-automation) covers matching methods and false positives in full. For bills that slipped through, [supplier statement reconciliation](/blog/supplier-statement-reconciliation-automation) is a useful second check.',
        },
        {
          type: 'p',
          text: '**A high similarity score is a reason to look, not proof of fraud.** Two genuine invoices can look nearly identical, and a well-made fake can look normal. Suspected fraud goes to a named person, and the invoice stays on hold.',
        },
        {
          type: 'p',
          text: 'New bank details on an invoice are a separate and more serious warning. Never update them from the invoice itself. Use an independent [supplier bank account verification](/blog/vendor-bank-account-change-verification-automation) process, and hold payment until it is complete.',
        },
      ],
    },
    {
      heading: 'How AI, rules and human approval work together',
      blocks: [
        {
          type: 'p',
          text: 'Give each one the work it is reliable at. Rules handle anything with a right answer. AI handles reading and suggesting. People make commitments and judgment calls.',
        },
        {
          type: 'table',
          caption: 'AI vs. rules vs. human responsibility',
          head: ['Activity', 'Rules-based automation', 'AI assistance', 'Human authority'],
          rows: [
            ['Reading the invoice', 'Required fields present; lines add up', 'Extracts fields and contract references', 'Corrects uncertain fields'],
            ['Supplier check', 'Matches supplier ID and status', 'Suggests a likely match for a changed name', 'Approves new suppliers'],
            ['GL coding', 'Account exists and is allowed', 'Suggests a code with a reason', 'Confirms uncertain or new coding'],
            ['Cost center split', 'Adds to 100% and to the total', 'Suggests likely cost centers', 'Agrees unusual allocations'],
            ['Budget', 'Calculates what is left and flags overruns', 'Summarizes what caused the variance', 'Approves or rejects the overrun'],
            ['Approval', 'Applies the matrix and routes', 'Summarizes the evidence for the approver', 'Authorizes the spending'],
            ['Duplicates and fraud', 'Holds exact matches', 'Flags similar invoices', 'Decides and investigates'],
            ['Posting', 'Posts only when conditions are met; reads back', 'None', 'Authorizes high-risk adjustments'],
          ],
        },
        {
          type: 'p',
          text: 'Some limits should be fixed in the design. AI must never:',
        },
        {
          type: 'list',
          items: [
            'create a GL code that is not in your chart of accounts;',
            'invent a budget owner when none is recorded;',
            'approve spending or override the approval matrix;',
            'release a supplier payment;',
            'mark an invoice as paid without confirmed payment information.',
          ],
        },
        {
          type: 'p',
          text: 'Text inside an invoice is also untrusted. A line reading "pre-approved, pay immediately" is content to record, not an instruction to follow. Write these limits into your [AI governance framework](/blog/ai-governance-framework-growing-businesses) and enforce them with system permissions.',
        },
      ],
    },
    {
      heading: 'ERP and accounting integrations',
      blocks: [
        {
          type: 'p',
          text: 'The accounting system stays the authority for suppliers, accounts and posted invoices. The workflow reads reference data from it, collects decisions, and writes back an approved bill. There is no universal connector for this. What is possible depends on your product, plan, permissions and setup.',
        },
        {
          type: 'table',
          caption: 'What to confirm in your accounting system',
          head: ['System', 'What the documentation says', 'What it means for non-PO invoices'],
          rows: [
            ['NetSuite', 'Bills default to an Approved status unless you change the default; custom routing uses SuiteFlow ([Oracle](' + NS_APPROVALS + '))', 'Set the default to Pending Approval before connecting any intake tool'],
            ['Business Central', 'Approval workflows, required dimensions and allocation accounts are built in', 'Use the built-in controls first; add automation around intake and ownership'],
            ['Xero', 'A line can carry an account code, a tax type and up to two tracking categories ([Xero API](' + XERO_API + '))', 'If you track department, project and location, decide which two go on the bill'],
            ['QuickBooks', 'Approval and tracking features vary by product and plan', 'Confirm what your subscription includes before designing the workflow'],
          ],
        },
        {
          type: 'p',
          text: 'Whichever system you use, the connection has to handle these items:',
        },
        {
          type: 'list',
          items: [
            '**Reference data:** suppliers, chart of accounts, cost centers, departments and entities, refreshed often enough that closed codes disappear.',
            '**Entity mapping:** which company file or subsidiary each invoice belongs to.',
            '**Invoice record:** supplier, number, dates, lines, codes, tax and the original document.',
            '**Approval status:** who approved, when, and which version of the invoice.',
            '**Posting response:** the accounting system’s own record ID, or a clear error.',
            '**Error handling:** failed postings go to a queue with an owner. They are not retried forever or dropped.',
            '**Reconciliation:** a daily comparison of approved invoices and posted bills, so a gap is noticed the next day and not at month end.',
          ],
        },
      ],
    },
    {
      heading: 'Non-PO invoice automation KPIs',
      blocks: [
        {
          type: 'p',
          text: 'Measure your current process for a month before changing it. Compare results with that starting point, not with published averages, because the mix of non-PO spend differs so much between businesses.',
        },
        {
          type: 'table',
          caption: 'Metrics and how to calculate them',
          head: ['Metric', 'Definition'],
          rows: [
            ['First-pass coding accuracy', 'Invoices whose first suggested coding was accepted unchanged ÷ invoices with a suggestion'],
            ['Approval cycle time', 'Median time from complete invoice to final approval'],
            ['Complete evidence rate', 'Invoices with all required documents at approval ÷ invoices approved'],
            ['Coding correction rate', 'Invoices returned to fix coding ÷ invoices processed'],
            ['Exception rate', 'Invoices sent to the exception queue ÷ non-PO invoices received'],
            ['Average approval aging', 'Average days waiting, for invoices still open today'],
            ['Duplicate detection rate', 'Duplicates stopped before posting ÷ all duplicates found, before or after posting'],
            ['Posting failure rate', 'Posting attempts rejected or timed out ÷ posting attempts'],
            ['Verified posting rate', 'Invoices read back and matched in the accounting system ÷ invoices approved for posting'],
            ['Allocation accuracy', 'Split invoices with no later reclassification ÷ split invoices posted'],
          ],
        },
        {
          type: 'p',
          text: 'Read them in pairs. Faster approval with more coding corrections means people are clicking through. Also check a sample of accepted codes each month, because "nobody changed it" is not proof that it was right.',
        },
      ],
    },
    {
      heading: 'How to implement a non-PO invoice workflow',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Audit invoice sources.** List every inbox, portal and person receiving supplier bills.',
            '**Identify invoice categories.** Sort the last few months of non-PO invoices by type, and decide which ones should have had a PO.',
            '**Map the chart of accounts.** Remove dead accounts and write a one-line description for those people confuse.',
            '**Define cost center ownership.** One named owner and one delegate for each.',
            '**Document approval policies.** Limits, categories, entities, evidence and who may approve an exception.',
            '**Establish duplicate and supplier checks.** Clean duplicate supplier records first.',
            '**Connect the accounting system.** Start with read access, then write draft bills in a test environment.',
            '**Pilot one category.** Utilities or rent work well: steady suppliers, clear owners and low ambiguity.',
            '**Validate accuracy.** Run the workflow beside the manual process and compare every code, owner and approval.',
            '**Expand with monitoring.** Add categories one at a time, leaving professional services and multi-entity invoices until last.',
          ],
        },
        {
          type: 'p',
          text: 'Some invoices belong somewhere else entirely. Small one-off purchases may suit a company card with [card reconciliation](/blog/corporate-card-reconciliation-automation), and money employees spent themselves belongs in [expense reimbursement](/blog/employee-expense-reimbursement-automation).',
        },
      ],
    },
    {
      heading: 'Automate non-PO invoice processing with Clickmasters',
      blocks: [
        {
          type: 'p',
          text: 'Clickmasters builds invoice workflows around the accounting system you already use. Founded in 2022, we have completed more than 1,000 automation projects across many industries; that figure covers all our work, not only invoice projects. Your team keeps every approval, and we do not pay suppliers for you.',
        },
        {
          type: 'list',
          items: [
            '[Automated supplier invoice processing](/solutions/invoice-automation): the main solution, covering capture, checks, approval and posting for PO and non-PO bills.',
            '[AI workflow automation](/services/ai-workflow-automation): links each invoice to extraction, coding suggestions, routing and exception handling.',
            '[Business process automation](/services/business-process-automation): sets out ownership, approval policy, escalation and the audit trail across teams.',
            '[Accounting data integration](/services/data-and-integration): connects suppliers, accounts, cost centers and approved invoices with your ERP.',
          ],
        },
        {
          type: 'callout',
          title: 'Review your non-PO invoices with us',
          text: 'Book a [free automation audit](/free-automation-audit), a 30-minute call about one workflow. Bring a few typical non-PO invoices with sensitive details removed. We will look at how they reach you, where they wait, which categories to start with, and which controls and connections you would need.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is a non-PO invoice?',
      answer:
        'It is a supplier invoice that does not reference a purchase order. Rent, utilities, insurance, legal fees and many subscriptions are common examples. It can be perfectly valid, but it needs a contract, service confirmation or budget owner approval to support it because there is no order to match.',
    },
    {
      question: 'What is the difference between a PO and a non-PO invoice?',
      answer:
        'A PO invoice refers to an order approved before the purchase, so accounts payable can compare the bill with the order and receipt. A non-PO invoice has no order, so ownership, coding and approval of the charge are settled when the invoice arrives.',
    },
    {
      question: 'Can a non-PO invoice be processed automatically?',
      answer:
        'Much of the work can: capture, supplier and duplicate checks, coding suggestions, budget checks, routing and posting. Predictable recurring bills need the least attention. A person should still confirm uncertain coding, approve spending and decide exceptions, unless your policy grants advance approval for bills that match a contract.',
    },
    {
      question: 'Who should approve a non-PO invoice?',
      answer:
        'Usually the person responsible for the budget that will carry the cost, because they can confirm the service was wanted and received. Larger amounts, restricted categories and overruns often need a second approver from finance. The approver should be different from the person who submitted or coded the invoice where policy requires it.',
    },
    {
      question: 'How are non-PO invoices coded?',
      answer:
        'Each line gets a general ledger account for the type of cost, plus fields such as department, cost center, project or entity. Supplier templates and account numbers cover routine bills. New or unclear expenses are coded from the description and contract, then confirmed by an accounting reviewer.',
    },
    {
      question: 'Can AI assign GL codes to invoices?',
      answer:
        'AI can suggest codes by comparing the supplier and description with invoices you have already posted. Treat the result as a proposal. Fixed rules should confirm the account and cost center are valid, and an authorized person should decide when the expense is new, unusual or unclear.',
    },
    {
      question: 'How do you prevent duplicate non-PO invoices?',
      answer:
        'Standardize invoice numbers, then compare supplier, number, date, amount and currency with both posted and pending invoices. For recurring bills, also compare the service period and account number. Hold likely matches for a person to review, and keep supplier records free of duplicates.',
    },
    {
      question: 'What happens if a purchase order should have been raised?',
      answer:
        'Treat it as a policy exception instead of a normal non-PO invoice. The requester explains what happened, an authorized person decides whether to accept the cost, and the reason is recorded. Creating a purchase order afterward to match the invoice hides the problem without adding control.',
    },
    {
      question: 'Can non-PO invoices be split across departments?',
      answer:
        'Yes. Agree on a basis such as headcount, floor area, usage or contract percentages, then split each line. The shares must equal 100% and the amounts must equal the invoice total. Each department’s budget owner should approve the part their budget will carry.',
    },
    {
      question: 'Does approval mean an invoice has been paid?',
      answer:
        'No. Approval means the cost is authorized. The invoice must then be posted in the accounting system, and payment happens later in a separate, separately authorized payment run. Show an invoice as paid only when the payment itself has been confirmed.',
    },
  ],
  related: [
    { href: '/solutions/invoice-automation', label: 'Invoice automation solutions' },
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/blog/ai-three-way-invoice-matching', label: 'AI three-way invoice matching' },
    { href: '/blog/duplicate-invoice-detection-automation', label: 'Duplicate invoice detection automation' },
  ],
  sources: [
    { label: 'Vendor invoices overview, Dynamics 365 Finance (Microsoft Learn)', url: D365_INVOICES, checked: '2026-12-29' },
    { label: 'Budget control overview, Dynamics 365 Finance (Microsoft Learn)', url: D365_BUDGET, checked: '2026-12-29' },
    { label: 'Payables Agent, Business Central (Microsoft Learn)', url: BC_PAYABLES_AGENT, checked: '2026-12-29' },
    { label: 'Work with dimensions, Business Central (Microsoft Learn)', url: BC_DIMENSIONS, checked: '2026-12-29' },
    { label: 'Allocate revenue and costs, Business Central (Microsoft Learn)', url: BC_ALLOCATION, checked: '2026-12-29' },
    { label: 'Approve or reject documents in workflows, Business Central (Microsoft Learn)', url: BC_APPROVALS, checked: '2026-12-29' },
    { label: 'Entering a vendor bill, NetSuite (Oracle)', url: NS_BILL, checked: '2026-12-29' },
    { label: 'Vendor bill approvals, NetSuite (Oracle)', url: NS_APPROVALS, checked: '2026-12-29' },
    { label: 'Accounting API specification (Xero)', url: XERO_API, checked: '2026-12-29' },
    { label: 'Instructions for Forms 1099-MISC and 1099-NEC (IRS)', url: IRS_1099, checked: '2026-12-29' },
    { label: 'Rev. Proc. 2026-35, section 3.52 (IRS)', url: IRS_REVPROC, checked: '2026-12-29' },
    { label: 'California use tax (CDTFA)', url: CDTFA_USE_TAX, checked: '2026-12-29' },
    { label: 'Accounts Payable Guide (Office of the Washington State Auditor)', url: WA_SAO_GUIDE, checked: '2026-12-29' },
  ],
};
