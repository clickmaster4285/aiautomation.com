// content/blog/purchase-requisition-approval-workflow.ts
// Research, keyword ownership and sources: PURCHASE_REQUISITION_APPROVAL_WORKFLOW_SEO_AUDIT.md (repo root, 16 Dec 2026)
// and content/seo-content/blog-purchase-requisition-approval-workflow-seo/ (02 competitors, 03 keywords, 06 evidence,
// fact check, 10 images).
// Primary keyword: "purchase requisition approval workflow". Scope: ONLY the approval stage between a purchase request
// and the purchase order. Supplier invoices, matching and payment are out of scope.
// Supports three services: /services/business-process-automation (intake, validation, routing, escalation, system
// updates, audit records), /services/ai-reporting-automation (ageing, bottlenecks, exceptions, spend dashboards),
// /services/ai-strategy-advisory (assessing the process, priorities, route choice, measures before building).
// Keyword boundaries (owned elsewhere: anchor text or body only, never in title, H1, H2s or keywords):
//   "approval workflow automation" and "purchase to payment automation" (BPA service meta keywords; its 50-staff
//   purchase-to-payment example and its GAO Green Book segregation quote must not be repeated);
//   "invoice approval workflow", "three-way matching", "accounts payable automation" (/solutions/invoice-automation);
//   "approval workflow software" (ai-workflow-automation-software product, planned 301: do not link);
//   "finance approval workflows" (/products/ai-finance-accounting/ai-financial-automation).
// All monetary thresholds are hypothetical and labelled so. The subscription example is illustrative, not a client case.
// No statistics, prices, durations, clients or results for Clickmasters. No links in FAQ answers.
import type { BlogArticle } from './types';

const IMG = '/images/blog/purchase-requisition-approval-workflow';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const purchaseRequisitionApprovalWorkflow: BlogArticle = {
  slug: 'purchase-requisition-approval-workflow',
  title: 'Purchase Requisition Approval Workflow Guide | Clickmasters',
  metaDescription:
    'How to design a purchase requisition approval workflow: request fields, an approval matrix, routing, escalation and metrics, so no PO goes out unapproved.',
  keywords:
    'purchase requisition approval workflow, purchase requisition approval process, requisition approval workflow, purchase approval matrix, purchase approval limits, who approves purchase requisitions, requisition approval escalation, budget check purchase requisition',
  h1: 'Purchase Requisition Approval Workflow: Control Spend Before the PO',
  excerpt:
    'How growing businesses design the approval stage before a purchase order: what a requisition must contain, how to build an approval matrix with limits and backups, a nine-step automated flow, bottleneck fixes, what stays human and how to measure delay.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Process Automation',
  datePublished: '2026-12-16',
  dateModified: '2026-12-30',
  readMinutes: 12,
  intro: [
    'A team lead emails finance asking for a new laptop. Finance replies asking which budget it comes from. The lead forwards the thread to their manager, who approves it from a phone two days later, but the approval sits in a reply nobody copied to purchasing. Meanwhile someone else orders the same laptop with a company card. Nobody did anything wrong. The request simply had no single place to live, no clear approver and no visible status.',
    'A purchase requisition approval workflow fixes that by separating three things that email blurs together: **requesting** a purchase, **approving** the request, and **issuing a purchase order** to a supplier. This guide covers the middle step. It shows how to set the rules and route each request to the right person. It also shows how to keep delays visible, and how to make sure no order is created before approval.',
  ],
  keyTakeaways: [
    'A requisition is an **internal request for permission to buy**. A purchase order is the commitment you send to a supplier. Approval belongs between the two.',
    'Return incomplete requests **before** they reach an approver; missing information is the most avoidable delay.',
    'An **approval matrix** sets who approves what by value, cost center, category, budget status and supplier risk, with named backups.',
    'Rules handle fields, limits, routing and reminders. **Authorized people approve spending.** AI may help read and summarize, never authorize.',
    'Measure approval time by **median and age**, not just the average, and split waiting time between approvers and requesters.',
  ],
  sections: [
    {
      heading: 'What is a purchase requisition approval workflow?',
      blocks: [
        {
          type: 'p',
          text: 'A purchase requisition is an internal request asking permission to buy goods or services. Microsoft’s [Dynamics 365 Supply Chain Management documentation](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview) calls it "an internal document that authorizes the Purchasing department to buy items or services". Once approved, it can be used to generate a purchase order. A purchase requisition approval workflow is the set of rules and steps around that request. It takes the request to the people allowed to approve it and records their decision. Only then does it pass the request on, so a purchase order can be created.',
        },
        {
          type: 'list',
          items: [
            '**Who submits:** an employee or team lead who needs the item or service, often called the requester.',
            '**Who reviews:** usually the budget holder for the cost center, plus extra approvers when value, category or risk require it, such as finance, IT or legal.',
            '**What happens after approval:** a buyer or the purchasing system turns the approved request into a purchase order and sends it to the supplier.',
          ],
        },
        {
          type: 'figure',
          src: `${IMG}/approval-flow-1920.webp`,
          srcSet: srcSet('approval-flow'),
          alt: 'Purchase requisition approval flow: six steps from a submitted request to a purchase order hand-off, each with its exit path, such as returning incomplete requests, adding approvers for budget or supplier risk, backup approvers, escalation of overdue requests and closing rejected ones.',
          width: 1920,
          height: 2679,
        },
        {
          type: 'table',
          caption: 'Three approvals that are often confused',
          head: ['', 'Requisition approval', 'Purchase order approval', 'Invoice approval'],
          rows: [
            ['Question it answers', 'Should we buy this at all, from this budget?', 'Are the order terms, supplier and price right before we commit?', 'Should we pay this bill?'],
            ['When', 'Before any commitment to a supplier', 'Before the order is sent', 'After goods or services arrive and a bill is received'],
            ['Typical approver', 'Budget holder, plus finance or category owner by rule', 'Buyer or purchasing manager', 'Accounts payable and the budget holder'],
            ['Main record', 'The requisition', 'The purchase order', 'The supplier invoice'],
          ],
        },
        {
          type: 'p',
          text: 'Smaller businesses often combine the first two, so the approved requisition becomes the order with no second review. That is fine, as long as the order cannot differ from what was approved. Invoice approval is a separate stage after delivery, covered in our [invoice automation](/solutions/invoice-automation) guide. This guide stops at the purchase order.',
        },
      ],
    },
    {
      heading: 'What should a purchase requisition approval process include?',
      blocks: [
        {
          type: 'p',
          text: 'Approvers can only decide well on complete information. Each request should carry the following, captured as fields rather than free text wherever possible:',
        },
        {
          type: 'table',
          caption: 'Required fields and why each matters',
          head: ['Field', 'Why it matters', 'Check before routing'],
          rows: [
            ['Requester and department', 'Decides the default cost center and prevents self-approval', 'Taken from the sign-in, not typed'],
            ['Business purpose', 'Lets the approver judge need, not just price', 'Not empty; minimum length'],
            ['Item or service description', 'Identifies what is being bought and its category', 'Category selected from a list'],
            ['Estimated cost and currency', 'Drives the approval route', 'Number, currency code, tax treatment stated'],
            ['Total commitment', 'A subscription or contract can be worth far more than its first payment', 'Term and total value given for recurring costs'],
            ['Required date', 'Shows urgency and how long approval can take', 'Date in the future'],
            ['Cost center or budget line', 'Decides who approves and which budget is reduced', 'Valid code the requester may use'],
            ['Proposed supplier', 'Existing, preferred or new supplier changes the risk', 'Matched to the supplier list where one exists'],
            ['Quotation or supporting document', 'Evidence for price and scope', 'Attached when value or category requires it'],
            ['Contract or preferred-supplier reference', 'Shows the purchase is covered by agreed terms', 'Reference exists and is current'],
          ],
        },
        {
          type: 'p',
          text: 'Return incomplete requests to the requester with a specific reason before they enter the approval chain. An approver who gets a request with no cost center or quote has three choices. They reject it, ask by email, or approve it anyway. All three are worse than a form that will not submit until the field is filled.',
        },
      ],
    },
    {
      heading: 'How to build a purchase approval matrix',
      blocks: [
        {
          type: 'p',
          text: 'An approval matrix is a written table of who may approve which requests. Value is the obvious factor. A useful matrix also looks at the cost center, the type of purchase, the budget, whether the supplier is new, and any special risk. Each rule adds approvers; it rarely removes them.',
        },
        {
          type: 'table',
          caption: 'Illustrative approval matrix. Thresholds are hypothetical examples, not recommendations.',
          head: ['Condition', 'Approvers required'],
          rows: [
            ['Up to $1,000, within budget, existing supplier', 'Budget holder for the cost center'],
            ['$1,000 to $10,000, within budget', 'Budget holder, then department head'],
            ['Over $10,000', 'Department head, then finance director'],
            ['Any value, not in the budget', 'Add finance, whatever the value'],
            ['New supplier', 'Add whoever checks new suppliers, usually finance or procurement'],
            ['Software, data or IT equipment', 'Add IT for security and compatibility'],
            ['Contracts with legal terms beyond a standard order', 'Add legal or the contract owner'],
            ['Emergency purchase outside normal policy', 'Named emergency approver, with review afterwards'],
          ],
        },
        {
          type: 'callout',
          title: 'Example (illustrative)',
          text: 'A marketing coordinator requests an annual software subscription at $650 a month from a supplier the company has not used before. Routing on the monthly price would send it to the budget holder alone. Routing on the total commitment, $7,800 for the year, sends it to the budget holder and the department head; the new supplier adds finance; the software category adds IT. Four approvers sounds slow, but they can review in parallel, and each checks something the others cannot. The UK Treasury sets a similar rule for the spending limits it delegates to government departments. To test a cost against a delegated limit, "the whole-life cost of that project or programme must be used."',
        },
        {
          type: 'p',
          text: 'The controls around the matrix matter as much as the thresholds:',
        },
        {
          type: 'list',
          items: [
            '**Delegated authority.** Senior managers formally delegate approval limits to named people. The delegation should be written, have a limit, and be recorded in the system so the workflow can enforce it. The UK Treasury’s [Managing Public Money](https://www.gov.uk/government/publications/managing-public-money) puts the principle well: "authority should be delegated to the point where decisions can be taken most efficiently."',
            '**Approval limits.** Each approver has a maximum. Requests above it go to the next level automatically, rather than relying on the approver to notice. The US GAO’s [Green Book](https://www.gao.gov/products/gao-25-107721), written for federal agencies, lists authorization as a basic control: transactions are "authorized and executed only by persons acting within the scope of their authority". Accounting systems often hold these limits directly: in [Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users), each approval user has a purchase amount approval limit, an option for unlimited purchase approval and a substitute approver.',
            '**Three different limits.** A spending limit is what a person may buy directly, such as on a card. An approval limit is what they may approve for others. A signing limit is what they may commit the business to in a contract. Keep them in separate columns: one person can hold a different value for each.',
            '**Backup approvers.** Every approver has a named substitute, at the same or higher authority, set in advance.',
            '**Safe delegation.** Delegation has a start and end date. It never exceeds the delegator’s own limit, and it cannot be passed on again by default. A delegate never approves their own request. The record shows both names: who approved, and on whose behalf.',
            '**Separation of duties.** The person who requests a purchase should not approve it, and the person who approves should not also create the order and confirm receipt alone. Our page on [finance automation controls](/products/ai-finance-accounting) shows how approval limits and separate duties carry through to bills and payments.',
            '**No self-approval.** If the requester is also the budget holder, the request goes to their manager instead.',
            '**Duplicates and split requests.** An exact duplicate, with the same requester, supplier, item and amount, is held. A near duplicate is flagged for the requester to confirm. Several requests just under a limit, close together, go to the next level for review.',
            '**Re-approval triggers.** If the amount rises beyond an agreed tolerance, or the supplier, category or cost center changes after approval, the request goes back through the route.',
            '**Emergency route.** Name who may use it, cap the value, require approval after the fact within a set number of days, and review how often it is used. A route used every week is not an emergency route.',
            '**Approver unavailable.** Decide what happens when someone is on leave: delegation for a set period, automatic routing to the backup after a time limit, or both.',
          ],
        },
        {
          type: 'p',
          text: 'No single matrix fits every organization. Thresholds depend on your size, your margins, your appetite for risk and how easy each approver is to reach. Give the matrix a named owner, usually the finance lead. Review it at least once a year, and whenever the business changes. The same pattern of roles, limits and delegates also routes [approvals for construction change orders](/blog/construction-change-order-automation), where the matrix has to include the owner’s approvers as well as your own.',
        },
      ],
    },
    {
      heading: 'How to automate purchase requisition approvals step by step',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Capture requests through one intake channel:** a form, a procurement tool or the ERP. Requests arriving by email or chat are redirected there, not approved on the spot.',
            '**Validate required information:** rules check every mandatory field and return incomplete requests with the reason.',
            '**Check budget and purchasing policy:** the budget check compares each purchase requisition with the remaining budget for its cost center, check the supplier against your list and look for likely duplicates.',
            '**Identify the approval route:** apply the matrix to value, cost center, category, budget status and supplier, and remove the requester from their own route.',
            '**Notify the assigned approver:** in the place they work, with the request summary, documents and a direct approve, reject or return option.',
            '**Record the decision:** approval, rejection or return for information, with who, when and why. A returned request goes back to the requester and restarts the clock at the right step.',
            '**Escalate overdue requests:** a reminder after a set time, then the backup or the next level.',
            '**Hand off for the purchase order:** only a fully approved request creates the order, or reaches the buyer, with the approved values locked.',
            '**Preserve the history:** keep the request, every decision, the rule that routed it and any changes with the order record.',
          ],
        },
        {
          type: 'p',
          text: 'Every step above runs on deterministic rules: fields, thresholds, routes, deadlines. AI can help at the edges. It can suggest a category from a free-text description, or summarize a long justification for a busy approver. It can also read the total and supplier from an attached quote for the requester to confirm; check [how accurate that extraction is](/blog/document-extraction-accuracy) before you rely on it. It should never decide whether spending is approved; that authority stays with the person named in the matrix.',
        },
        {
          type: 'p',
          text: 'Check the limits of the tool you build on. In Microsoft Power Automate, for example, approvers [can reassign a request](https://learn.microsoft.com/en-us/power-automate/approvals-howto), and responses are kept in an [approvals history](https://learn.microsoft.com/en-us/power-automate/get-started-approvals). But [a flow run times out 30 days after it starts](https://learn.microsoft.com/en-us/power-automate/limits-and-config), and pending approvals time out with it. A request that may wait longer needs a design that does not depend on one open flow. In Business Central, once a purchase approval workflow is on, a purchase document waits as Pending Approval. It moves to Released [after all required approvers approve](https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows). That is the control you want before an order goes out.',
        },
        {
          type: 'p',
          text: 'Connecting intake, validation, routing, escalation, updates in the accounting or ERP system and the audit record across departments is what our [business process automation services](/services/business-process-automation) do. If you are new to process automation, start with [how to automate a business process](/blog/how-to-automate-a-business-process), and compare approaches in [BPA vs RPA vs workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation).',
        },
      ],
    },
    {
      heading: 'Common approval bottlenecks and how to fix them',
      blocks: [
        {
          type: 'table',
          caption: 'Bottlenecks, causes, fixes and what to measure',
          head: ['Bottleneck', 'Usual cause', 'Practical fix', 'Indicator to track'],
          rows: [
            ['Missing request details', 'Free-text requests', 'Required fields; return with reason', 'Share of requests returned'],
            ['Unclear approval authority', 'No written matrix', 'Matrix with a named owner', 'Requests rerouted manually'],
            ['Too many approval layers', 'Every risk adds a sequential step', 'Parallel approvals; remove duplicate checks', 'Approvers per request; time per step'],
            ['Approver absence', 'No backups', 'Named substitutes and delegation dates', 'Requests waiting on absent approvers'],
            ['Requests stuck in email', 'Approval outside the system', 'Approve only in the workflow', 'Requests approved outside the workflow'],
            ['Budget information not available', 'Budgets kept in a spreadsheet', 'Connect budget data or update it on a schedule', 'Requests held for a budget check'],
            ['Duplicate requests', 'No visibility of open requests', 'Duplicate check on supplier, item and amount', 'Duplicates caught'],
            ['Emergency purchases', 'No defined fast route', 'Emergency route with review afterwards', 'Emergency requests as a share of all'],
            ['Poor visibility after approval', 'Approval and order in different tools', 'Status shown to the requester until the order is sent', 'Time from approval to order'],
          ],
        },
        {
          type: 'p',
          text: 'Backups matter more than they seem. In [our simulation of five changes to an approval process](/services/business-process-automation#what-shortens-an-approval-process-we-tested-five-changes), asking a deputy after one day was the best single change for the slowest requests in 983 of 1,000 invented companies.',
        },
        {
          type: 'p',
          text: 'Most bottlenecks are policy problems that show up as delays. Fixing the reminder schedule will not help if nobody agreed who approves IT purchases.',
        },
      ],
    },
    {
      heading: 'What should be automated and what should stay human?',
      blocks: [
        {
          type: 'table',
          caption: 'Who or what handles each part of the approval stage',
          head: ['Task', 'Handled by', 'Why'],
          rows: [
            ['Required-field checks', 'Rules', 'Clear pass or fail'],
            ['Approval routing', 'Rules from the matrix', 'Must be the same every time and explainable'],
            ['Budget threshold checks', 'Rules using connected financial data', 'Only as good as the budget data'],
            ['Duplicate and split-request flags', 'Rules, reviewed by a person', 'Flags need judgment before action'],
            ['Reminders and escalations', 'Automation', 'Time-based and routine'],
            ['Reading a free-text request or quote', 'AI may assist; the requester confirms', 'Unstructured input'],
            ['Summarizing a long justification', 'AI may assist; the approver reads the original if needed', 'Saves time, adds no authority'],
            ['Approving unusual or high-value spending', 'The authorized person', 'Accountability for the decision'],
            ['Changing approval policy or thresholds', 'The accountable process owner', 'Policy, not workflow configuration'],
          ],
        },
        {
          type: 'p',
          text: 'A workflow that lets an AI model approve spending has moved authority to something nobody delegated it to. Keep AI to classification and summaries, show the approver the original request, and log what the AI suggested alongside what the person decided. Our [AI governance framework](/blog/ai-governance-framework-growing-businesses) covers the policy behind that.',
        },
      ],
    },
    {
      heading: 'How to measure purchase approval performance',
      blocks: [
        {
          type: 'table',
          caption: 'Approval metrics and how to calculate them',
          head: ['Metric', 'How to calculate it'],
          rows: [
            ['Approval cycle time (median and 90th percentile)', 'Time from complete submission to final approval, per request'],
            ['Average approval cycle time', 'Mean of the same; read it alongside the median'],
            ['Requests waiting, by approver and age', 'Open requests grouped by approver and by days waiting'],
            ['Waiting on requester vs approver', 'Time a request sat returned for information vs time it sat with approvers'],
            ['Returned for missing information', 'Requests returned at least once ÷ all requests'],
            ['Approval and rejection rates', 'Approved, rejected and withdrawn ÷ decided requests'],
            ['Requests over policy limits', 'Requests needing an extra approver because of value or budget'],
            ['Emergency and exception requests', 'Requests using the emergency route or an exception ÷ all requests'],
            ['Spend by department or category', 'Approved value by cost center and category per month'],
            ['Requests following the workflow', 'Purchase orders with an approved requisition ÷ all purchase orders'],
          ],
        },
        {
          type: 'p',
          text: 'Averages hide the requests that cause complaints. Say most requests are approved in a day, but a few wait three weeks. The average looks fine, while those few people are chasing. Report the median for the typical case, a high percentile or the oldest open requests for the tail, and an ageing view such as 0–2, 3–5, 6–10 and over 10 working days. Separate time waiting on approvers from time waiting on requesters, or a slow approver and an incomplete form look the same.',
        },
        {
          type: 'p',
          text: 'None of these metrics need AI: they are counts and timestamps from the workflow log. Where AI helps is the commentary, for example a weekly summary that names the three oldest requests and the approver queue that grew, written from figures already calculated and checked. Our [AI reporting automation](/services/ai-reporting-automation) work builds dashboards and threshold alerts on this kind of data, and our guide to [automating business reporting](/blog/how-to-automate-business-reporting) explains the layers. To judge whether faster approvals are worth the build, see [workflow automation ROI](/blog/workflow-automation-roi).',
        },
      ],
    },
    {
      heading: 'How to implement a purchase requisition approval workflow without disrupting existing systems',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Map the current process,** including the informal routes: who actually approves, where requests really arrive and how orders get created today.',
            '**Identify policy and ownership gaps:** missing limits, unclear categories, no backups, nobody who owns the matrix.',
            '**Agree the approval rules** in writing with finance and department heads before anything is built.',
            '**Identify the system of record** for budgets, cost centers, suppliers and orders, and decide how the workflow will read from it.',
            '**Select the approach:** the approval features already in your accounting or ERP system, a procurement tool, or a workflow layer connecting several systems.',
            '**Pilot with one department or purchase category,** with a baseline measured beforehand.',
            '**Test exceptions and failures:** returned requests, rejections, absent approvers, budget data unavailable, an order system that is down.',
            '**Expand after the pilot meets the agreed measures,** and [monitor the workflow after launch](/blog/ai-automation-monitoring) so a failed step raises an alert instead of a stuck request.',
          ],
        },
        {
          type: 'p',
          text: 'Integration needs depend on what you already run. A business using its accounting system for orders may only need that system’s built-in approvals switched on and configured. Another may keep budgets in a spreadsheet, requests in a form tool and orders in an ERP. Those need connecting, so each approval is checked against live data. Our guide to [CRM and ERP integration](/blog/crm-erp-integration) covers the same source-of-truth questions. Still deciding which processes to automate first, and whether AI belongs in them? Our [AI strategy and advisory](/services/ai-strategy-advisory) work assesses the options, picks the route and sets the measures before anything is built.',
        },
      ],
    },
    {
      heading: 'Common mistakes to avoid',
      blocks: [
        {
          type: 'list',
          items: [
            '**Automating an unclear policy:** the workflow enforces confusion faster.',
            '**Using too many approval levels:** each one adds delay; keep only those that check something different.',
            '**Allowing requesters to approve their own purchases,** directly or through a delegate they control.',
            '**Hardcoding thresholds without an owner:** limits change, and nobody knows who may change them.',
            '**Creating duplicate records:** the same request in the form, the ERP and a spreadsheet.',
            '**Treating a notification as proof of approval:** the approval is the recorded decision in the system, not an email that was sent.',
            '**Failing to handle rejected or returned requests:** they need a clear path back, not a dead end.',
            '**Creating the purchase order before approval is complete,** or allowing it to change after approval without a new one.',
            '**Measuring volume but not delay or exceptions:** request counts say nothing about the person waiting three weeks.',
          ],
        },
      ],
    },
    {
      heading: 'Getting the approval stage right',
      blocks: [
        {
          type: 'p',
          text: 'A reliable purchase requisition approval workflow rests on five things. Authority is written in a matrix someone owns. Requests are complete before routing. Rules route the same way every time. Returns, absences and emergencies have defined paths. And everyone can see where each request is waiting. Automation makes those consistent; it does not replace the decisions they protect. Once the PO is issued, the supplier’s reply needs its own check: see how to [validate supplier order confirmations](/blog/supplier-purchase-order-acknowledgement-automation) before they reach planning.',
        },
        {
          type: 'callout',
          title: 'Talk through your approval process',
          text: 'If purchase requests still travel by email, or approvals stall without anyone noticing, Clickmasters can help you design the rules and connect the systems involved. In-house finance teams can also see our page on [AI automation for finance and accounting](/industries/ai-automation-for-finance-accounting). Book a [free automation audit](/free-automation-audit): a 30-minute call with no obligation. We map one workflow with you and give you a straight answer on whether automation fits. We send a proposal only if it does.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is the difference between a purchase requisition and a purchase order?',
      answer:
        'A requisition is an internal request for permission to buy. A purchase order is the document sent to a supplier that commits the business to buy on stated terms. The requisition is approved first; the order follows.',
    },
    {
      question: 'Who should approve a purchase requisition?',
      answer:
        'Usually the budget holder for the cost center, with further approvers added by value, category, budget status or supplier risk according to your approval matrix. The requester should never approve their own request.',
    },
    {
      question: 'How do purchase approval limits work?',
      answer:
        'Each approver is given a maximum value they may approve. Requests above that value route automatically to someone with a higher limit. Limits are set by the business and written down, not inferred from job titles.',
    },
    {
      question: 'Can purchase requisition approvals be automated?',
      answer:
        'The routing, checks, reminders, escalations and records can. The decision itself is made by the authorized approver; automation makes sure the right person sees a complete request at the right time.',
    },
    {
      question: 'What happens when a requisition approver does not respond?',
      answer:
        'A good workflow sends a reminder after a set time, then escalates the requisition to a named backup or the next level. The deadline and the backup should be agreed in advance, not improvised.',
    },
    {
      question: 'Should AI approve purchase requests?',
      answer:
        'No. AI can suggest a category, read a quote or summarize a justification, but approving spending is an authority delegated to people. Keep AI suggestions visible and logged next to the human decision.',
    },
    {
      question: 'Which metrics should a business track?',
      answer:
        'Start with median approval time and the age of open requests. Split waiting time between approvers and requesters. Then track the share of requests returned or escalated, emergency purchases, and orders that have an approved requisition.',
    },
    {
      question: 'Do small businesses need a purchase requisition process?',
      answer:
        'Not for every purchase. Many set a low value below which staff can buy directly with a card or budget, and require a requisition above it. The point is a clear rule, not paperwork for its own sake.',
    },
  ],
  related: [
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/services/ai-reporting-automation', label: 'AI reporting automation' },
    { href: '/services/ai-strategy-advisory', label: 'AI strategy and advisory' },
    { href: '/blog/how-to-automate-a-business-process', label: 'How to automate a business process' },
    { href: '/blog/workflow-automation-roi', label: 'Workflow automation ROI' },
  ],
  sources: [
    { label: 'Microsoft Learn: Dynamics 365 Supply Chain Management, Purchase requisitions overview (definition; approved requisition generates a PO)', url: 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview', checked: '2026-12-16' },
    { label: 'Microsoft Learn: Business Central, Set up approval users (purchase amount approval limit, unlimited purchase approval, substitute)', url: 'https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users', checked: '2026-12-16' },
    { label: 'Microsoft Learn: Business Central, Use approval workflows (status changes to Released after all required approvers approve)', url: 'https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows', checked: '2026-12-16' },
    { label: 'Microsoft Learn: Power Automate, Top scenarios with approval flows (approvers can reassign)', url: 'https://learn.microsoft.com/en-us/power-automate/approvals-howto', checked: '2026-12-16' },
    { label: 'Microsoft Learn: Power Automate, Get started with approvals (approvals history)', url: 'https://learn.microsoft.com/en-us/power-automate/get-started-approvals', checked: '2026-12-16' },
    { label: 'Microsoft Learn: Power Automate, Limits and configuration (flow runs time out 30 days after they start, pending steps included)', url: 'https://learn.microsoft.com/en-us/power-automate/limits-and-config', checked: '2026-12-16' },
    { label: 'US GAO: Standards for Internal Control in the Federal Government (Green Book), GAO-25-107721, 2025 revision', url: 'https://www.gao.gov/products/gao-25-107721', checked: '2026-12-16' },
    { label: 'HM Treasury: Managing Public Money, April 2026 (2.3.4 whole-life cost; Annex 2.2 delegation)', url: 'https://www.gov.uk/government/publications/managing-public-money', checked: '2026-12-16' },
  ],
};
