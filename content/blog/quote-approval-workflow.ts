// content/blog/quote-approval-workflow.ts
// Research, keyword ownership and sources: content/seo-content/blog-quote-approval-workflow-seo/
// (README report and score, 02 competitors and SERP, 03 keywords, 06 evidence, 10 images).
// Uniqueness gate (21 Dec 2026): no post covers seller-side quote approval (53 live posts = repo). /solutions/sales-automation
// covers quote and discount approvals at summary level only (one card, one table row, one step in its 12-rep equipment
// distributor example, one FAQ) and owns "quote approval automation" and "discount approval workflow" in its keywords.
// So the brief's "sales quote approval automation" / slug "sales-quote-approval-automation" was re-angled to the
// research-backed "quote approval workflow" (SERP = platform docs, no neutral guide). Both hub phrases stay out of the
// title, H1, H2s, keywords and body. The hub's distributor example is not repeated (this one is a software company).
// Buyer side stays with blog/purchase-requisition-approval-workflow and blog/ai-supplier-quote-comparison-automation.
// Primary: "quote approval workflow" (title, H1, slug, intro, 3 H2s, conclusion). Secondary: sales quote approval process,
// discount approval process, discount approval matrix, quote changes after approval / reapproval, CRM quote approval
// workflow, deal desk (body once).
// Facts only from pages read 21 Dec 2026 and re-checked with curl: HubSpot KB (approvals setup, create and send, manage,
// how quotes work, quote expiry), Microsoft Learn (Dynamics 365 Sales quote states and revisions; Business Central
// approval users and approval workflows), Salesforce Trailhead (approval record lock), AWS Builders' Library (idempotency).
// Not used: Zoho FAQ wording (not in the served HTML), ServiceNow and SAP reapproval docs (not re-verified), every vendor
// statistic (Salesforce 72%/60%/87%, DealHub "nearly 90%", LowCode Agency figures, Rework/RevOps Co-op examples) and any
// discount tier as a benchmark. HubSpot plan names are dated December 2026.
// The worked example is fictional and labeled; figures and thresholds are illustrative. No links in FAQ answers.
import type { BlogArticle } from './types';

const IMG = '/images/blog/quote-approval-workflow';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const quoteApprovalWorkflow: BlogArticle = {
  slug: 'quote-approval-workflow',
  title: 'Quote Approval Workflow for B2B Sales | Clickmasters',
  metaDescription:
    'How to design a B2B quote approval workflow: validate pricing, route only real exceptions, tie each approval to one quote version and release only that.',
  keywords:
    'quote approval workflow, sales quote approval process, discount approval process, discount approval matrix, quote changes after approval, CRM quote approval workflow, deal desk approval',
  h1: 'Quote Approval Workflow: Control Discounts Without Slowing Deals',
  excerpt:
    'How B2B sales teams can design a quote approval workflow that checks every quote against pricing rules, sends only real exceptions to the right approvers, ties each approval to one exact quote version and releases only that version to the customer.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Growth Automation',
  datePublished: '2026-12-21',
  dateModified: '2026-12-23',
  readMinutes: 15,
  intro: [
    'A rep builds a quote at list price. The customer asks for 20% off and 90-day payment terms. The rep messages a manager, who says "fine" in chat. Finance hears about the margin a week later. Meanwhile the rep edits the quote twice, and the version the customer signs has a discount nobody approved and terms nobody checked.',
    'A quote approval workflow stops that from happening. It checks every customer-facing quote against your pricing rules, sends exceptions to the people with authority to approve them, and releases only the version that was approved. Ordinary quotes go straight out. Exceptions reach the right person with the facts attached. And an approval applies to one exact set of prices and terms, not to a deal in general.',
    'This guide covers the seller side: quotes you send to customers. Approving your own purchases is a different process, covered in our guide to the [purchase requisition approval workflow](/blog/purchase-requisition-approval-workflow), and comparing supplier offers is covered in [AI supplier quote comparison](/blog/ai-supplier-quote-comparison-automation).',
  ],
  keyTakeaways: [
    'Separate five things: **quote creation, pricing validation, discount approval, quote approval and customer acceptance.** They have different owners.',
    '**Rules check every quote; people approve only the exceptions.** A quote within policy should not wait for anyone.',
    'Base thresholds on **your own margins and delegated authority**, written down and owned by sales and finance together.',
    '**An approval belongs to one quote version.** If price, lines or terms change, it needs a new decision.',
    'Overlapping rules should produce **one request per required approver**, not duplicates.',
    'Measure **pricing compliance** as well as approval speed. Faster approval of the wrong discount is not progress.',
  ],
  sections: [
    {
      heading: 'What a quote approval workflow controls',
      blocks: [
        {
          type: 'p',
          text: 'Most teams use "approval" for several different steps. Keeping them apart is what makes a quote approval workflow reliable:',
        },
        {
          type: 'table',
          caption: 'Five steps that are often confused',
          head: ['Step', 'What it decides', 'Who or what does it'],
          rows: [
            ['Quote creation', 'The proposed offer: products, quantities, prices and terms', 'The rep, from CRM and catalog data'],
            ['Pricing validation', 'Whether the numbers and data are correct and within the rules', 'Rules and calculations, no person needed'],
            ['Discount approval', 'Whether an exception to standard pricing is authorized', 'The person with that authority'],
            ['Quote approval', 'Whether the complete customer-facing offer may be released', 'All required approvers, on one version'],
            ['Customer acceptance', 'Whether the buyer accepts the offer', 'The customer, often by e-signature'],
          ],
        },
        {
          type: 'p',
          text: 'Platforms keep these apart too. HubSpot says its [signing statuses](https://knowledge.hubspot.com/quotes/understand-how-quotes-work-in-hubspot) "track e-signature progress separately from quote statuses", so internal approval and customer signature are separate records. When they blur, the usual problems follow. Unapproved discounts reach customers, and managers approve without context. Finance finds margin problems late, several versions circulate, and the CRM no longer matches what the customer signed.',
        },
      ],
    },
    {
      heading: 'The quote approval workflow, stage by stage',
      blocks: [
        {
          type: 'figure',
          src: `${IMG}/lifecycle-1920.webp`,
          srcSet: srcSet('lifecycle'),
          alt: 'Quote approval workflow: ten stages from quote creation to order handoff, tagged rep, rules, workflow, approver or customer, with quotes returned, rejected, changed after approval or expired sent back as a new version to the pricing stage.',
          width: 1920,
          height: 2732,
        },
        {
          type: 'p',
          text: 'It starts with the quote itself. The rep begins from the opportunity. The workflow pulls the customer and account ID, opportunity ID, products and list prices from the systems that own them. It adds any contract or customer-specific pricing, the currency and the payment terms. The rep adds quantities, the proposed discount, delivery or implementation terms and the validity period. Each quote gets an ID and a version number from the start. Retyping customer or product data invites the errors that validation then has to catch.',
        },
        {
          type: 'p',
          text: 'The sections below follow the remaining stages: validation, pricing and margin, policy, routing, the decision, version control, release and handoff.',
        },
      ],
    },
    {
      heading: 'Validation first: missing data is not a pricing exception',
      blocks: [
        {
          type: 'p',
          text: 'Before anything is routed, rules check the quote. Customer details must be complete, product codes valid and quantities sensible. Prices must come from the current price list, in one currency, with the right tax treatment where it applies. There must be no duplicate or conflicting open quote for the same deal. Payment terms, delivery terms and an expiry date must be present. Changing the list price itself is a separate process; for stores and online shops, see our guide to [retail price change approval automation](/blog/retail-price-change-approval-automation).',
        },
        {
          type: 'p',
          text: 'A failure here goes back to the rep to fix. It is not sent to a manager. A missing tax code is a data problem; a 30% discount is a commercial decision. Mixing the two fills approvers’ queues with work they should never see.',
        },
      ],
    },
    {
      heading: 'Pricing and margin calculations',
      blocks: [
        {
          type: 'p',
          text: 'Next, the workflow calculates the figures every approval depends on, for each line and for the whole quote:',
        },
        {
          type: 'list',
          items: [
            '**Discount %** = (list price − selling price) ÷ list price × 100',
            '**Net selling price** = list or contract price, less all discounts',
            '**Gross margin %** = (selling price − cost) ÷ selling price × 100',
            '**Total deal value** = the sum of all net line amounts, in the quote currency',
          ],
        },
        {
          type: 'p',
          text: 'The cost in that margin formula must be defined by your finance team. Companies count different things: product cost only, or also delivery, support, hosting, commissions or third-party fees. Store that cost basis in one place, owned by finance, and let the workflow read it. Calculations are deterministic. Never let a model estimate a price or a margin.',
        },
      ],
    },
    {
      heading: 'Approval policy and a discount approval matrix',
      blocks: [
        {
          type: 'p',
          text: 'The policy says which conditions need a decision and who makes it. Typical triggers are a discount beyond the rep’s authority, margin below the approved floor, or a quote value above a threshold. Others are payment terms beyond the standard, a non-standard product or service, or a customer-specific concession. Unusual delivery obligations and contract wording that needs legal review also count.',
        },
        {
          type: 'p',
          text: 'Thresholds must come from your own economics and delegated authority. There is no universal right discount limit. Systems model authority in similar ways: Business Central, for example, gives each approver a [sales amount approval limit](https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users), "the maximum sales amount in local currency (LCY)" that person can approve.',
        },
        {
          type: 'table',
          caption: 'An illustrative discount approval matrix (set your own conditions and limits)',
          head: ['Condition', 'Example routing'],
          rows: [
            ['Standard price and approved terms', 'No approval: the quote can be released'],
            ['Discount within the rep’s delegated authority', 'No approval, or the sales manager if policy requires'],
            ['Discount beyond the rep’s authority', 'Sales director'],
            ['Margin below the approved floor', 'Finance'],
            ['Payment terms beyond the standard', 'Finance'],
            ['Deal value above the senior threshold', 'Senior commercial approver'],
            ['Non-standard legal terms', 'Legal'],
            ['Complex configuration or custom work', 'Technical or product approver'],
            ['Several of the above', 'One request per required approver, in parallel or in sequence'],
          ],
        },
        {
          type: 'p',
          text: 'Overlapping rules are where workflows go wrong. A large discount can also breach the margin floor, so two rules fire. The workflow should evaluate every rule, collect the reasons, and send finance one request that lists both, not two requests for the same quote. The quote stays blocked until every required decision is in.',
        },
      ],
    },
    {
      heading: 'Routing: sequential or parallel approvals',
      blocks: [
        {
          type: 'p',
          text: 'Route each exception to the person who owns it. Routine pricing goes to the sales manager, margin and payment terms to finance, and large deals to a sales director. Contract wording goes to legal, and unusual configurations to a product or technical approver. Larger companies sometimes call this group the deal desk.',
        },
        {
          type: 'p',
          text: '**Parallel** approval suits independent questions: finance reviewing terms while the director reviews the discount. **Sequential** approval suits dependent ones: there is little point in legal reviewing a deal the director may reject on price. Avoid chains by habit. Every extra approver adds waiting time and should exist because a real decision belongs to them.',
        },
        {
          type: 'p',
          text: 'Plan for absence and delay. Business Central lets an approver or administrator [delegate a request](https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows) to a substitute when the approver is "unavailable or unable to approve requests before the due date". Set a response time for each approval type and escalate when it passes.',
        },
      ],
    },
    {
      heading: 'What an approver needs to see, and the three outcomes',
      blocks: [
        {
          type: 'p',
          text: '"Please approve this discount" is not an approval request. The approver needs the customer and opportunity, the quote total and version, and the discount in money and percent. They need the estimated margin, the policy rule that was triggered and the rep’s reason. Earlier approvals for this customer, the date the deal needs a decision and any supporting documents complete the picture. AI can summarize a long customer email into the reason field, but the numbers come from the calculations above.',
        },
        {
          type: 'table',
          caption: 'Decision outcomes and what happens next',
          head: ['Outcome', 'What the workflow does'],
          rows: [
            ['Approved', 'Records the approver, time and reason; saves the approved values; unlocks that version for release'],
            ['Rejected', 'Keeps the quote blocked; records the reason; tells the rep'],
            ['Returned for revision', 'Lists the changes needed; keeps the old version; the rep resubmits a new version'],
          ],
        },
        {
          type: 'p',
          text: 'Approvers should not approve their own quotes. HubSpot’s rule is plain: "[Approvers can’t approve their own quotes](https://knowledge.hubspot.com/quotes/manage-quote-approvals)." Its setup guide adds an edge case worth checking in any system. If the only designated approver creates a quote, [the quote won’t require approval](https://knowledge.hubspot.com/quotes/set-up-quote-approvals). Decide whether that is what your policy intends.',
        },
      ],
    },
    {
      heading: 'Quote version control: approve the exact offer',
      blocks: [
        {
          type: 'p',
          text: 'This is the control that matters most, and the one most often missing. Without it, a rep can win approval for one offer and send another. An approval must attach to the exact commercial terms reviewed, not to a vague opportunity record.',
        },
        {
          type: 'list',
          items: [
            '**Unique version IDs:** every quote has an ID and a version, such as Q-2041 v2.',
            '**A snapshot of the approved values:** lines, quantities, prices, discounts, terms, totals and currency, saved with the approval.',
            '**Locked while pending:** in Salesforce, the [default approval submission](https://trailhead.salesforce.com/content/learn/modules/business_process_automation/approvals) "locks the record", so other users cannot change it while it is pending.',
            '**Changes after approval:** any change to a price, discount, quantity, product, payment term or legal clause creates a new version and needs reapproval. Agree which fields count; a typo in a contact name should not.',
            '**Expiry:** approvals end with the quote’s validity date. HubSpot quotes [expire](https://knowledge.hubspot.com/quotes/set-up-quotes) if the buyer has not accepted or signed by the expiration date.',
            '**Superseded versions cancelled:** when v2 is approved, v1 can no longer be sent or accepted.',
            '**Audit history:** every version, approval, rejection and release, with time and person.',
          ],
        },
        {
          type: 'p',
          text: 'Microsoft builds this into Dynamics 365 Sales. [Activating a quote](https://learn.microsoft.com/en-us/dynamics365/sales/sales-transactions) "makes it read-only so your version matches the customer’s version", and to change it you revise it, which raises the revision ID by one. HubSpot also re-checks changes: if several approvers are involved and one requests changes, [every approver must approve again](https://knowledge.hubspot.com/quotes/create-and-send-quotes) when the quote is resubmitted.',
        },
      ],
    },
    {
      heading: 'Releasing the quote and handing off after acceptance',
      blocks: [
        {
          type: 'p',
          text: 'Once a version is approved, the workflow generates or releases the customer document, sends it through the approved channel, and records which version went out and when. Where the system allows, block sending of any version that is not approved, whether by automation or by a rep emailing a PDF. Where it does not, at least flag sent documents that do not match an approved version. Generating the document from approved templates is covered by our [document automation](/solutions/document-automation) work. How the proposal itself, with its scope, assumptions and exclusions, moves from the CRM to a signed version is covered in our guide to [sales proposal automation](/blog/sales-proposal-automation).',
        },
        {
          type: 'p',
          text: 'Customer acceptance is the buyer’s decision, not yours. When it arrives, the workflow updates the opportunity and records the accepted version. It starts contract preparation where needed, creates the order or delivery handoff, and updates billing or ERP records. The approval and acceptance history stay together. Contract duties after signature are a separate job: see [contract obligation tracking](/blog/contract-obligation-tracking). The post-sale handoff is covered in [customer onboarding automation](/blog/customer-onboarding-automation). The approved discount also feeds commissions: see [sales commission automation](/blog/sales-commission-automation) for how eligibility checks use it.',
        },
      ],
    },
    {
      heading: 'AI, rules or people in the sales quote approval process',
      blocks: [
        {
          type: 'table',
          caption: 'The right approach for each task',
          head: ['Task', 'Appropriate approach'],
          rows: [
            ['Extracting quote information from uploaded documents', 'Document AI with validation'],
            ['Summarizing a customer’s requested commercial changes', 'AI-assisted summarization'],
            ['Detecting unusual quote wording', 'AI assistance with review'],
            ['Calculating discount percentages', 'Deterministic calculations'],
            ['Calculating margin', 'Approved finance formula'],
            ['Checking discount authority', 'Business rules'],
            ['Validating product pricing', 'Pricing system lookup'],
            ['Routing an exception', 'Approval rules'],
            ['Reviewing unusual commercial terms', 'Authorized human review'],
            ['Approving a material margin exception', 'Authorized human decision'],
            ['Locking the approved quote version', 'System control'],
            ['Sending an approved quote', 'Controlled workflow'],
          ],
        },
        {
          type: 'p',
          text: 'AI is useful for reading what customers write and summarizing it for approvers. It should not invent a price, override pricing policy or approve a concession on its own. Extracted values must be checked against records before anyone relies on them; see [document extraction accuracy](/blog/document-extraction-accuracy). Building AI steps with human approval points is what our [AI workflow automation services](/services/ai-workflow-automation) do.',
        },
      ],
    },
    {
      heading: 'Worked example: a software quote with two exceptions',
      blocks: [
        {
          type: 'callout',
          title: 'Illustrative example, not a client case or a benchmark',
          text: 'A fictional B2B software company sells annual licenses plus an implementation package. Its finance team sets the cost basis and a 60% margin floor; reps may discount up to 10%, a sales director up to 25%; standard payment terms are 30 days. All figures, IDs and limits are invented.',
        },
        {
          type: 'table',
          caption: 'One quote, two versions, from request to order',
          head: ['Step', 'What the workflow does', 'Where a person decides'],
          rows: [
            ['1. Quote Q-2041 v1', '40 licenses at the $600 list price plus $6,000 implementation: $30,000', 'The rep builds it from the catalog'],
            ['2. Customer asks', 'Logs the request on the opportunity: 20% off licenses, 90-day terms', 'Nothing yet'],
            ['3. Calculate', 'Licenses $480 each, total $25,200, 16% overall; cost $10,800, margin 57.1%', 'Nothing yet'],
            ['4. Check policy', '20% license discount is beyond rep authority; 90 days beyond standard; margin below 60%', 'Nothing yet'],
            ['5. Route', 'Director gets the discount; finance gets one request with two reasons: terms and margin', 'Both review in parallel'],
            ['6. Decide', 'Records both decisions on v1', 'Finance returns v1 for revision: margin below the floor'],
            ['7. Revise', 'Creates v2; v1 kept and blocked', 'Rep agrees 12% off ($528) and 60-day terms with the customer'],
            ['8. Recalculate v2', 'Total $27,120, 9.6% overall; margin 60.2%; terms still beyond standard', 'Nothing yet'],
            ['9. Re-route', 'Director (12% discount) and finance (60-day terms)', 'Both approve v2'],
            ['10. Lock and release', 'Saves the v2 snapshot; sends only v2; v1 can no longer be sent', 'Nothing yet'],
            ['11. Accept', 'Customer e-signs v2; opportunity marked won with v2 recorded', 'The customer decides'],
            ['12. Hand off', 'Creates the order, invoice schedule and onboarding project from v2', 'Finance approves the invoice under normal controls'],
          ],
        },
        {
          type: 'p',
          text: 'Every number came from a calculation; every commercial decision came from a person with authority. Had the rep later changed the quantity from 40 to 45, v2’s approval would no longer apply, and v3 would go back through the same checks.',
        },
      ],
    },
    {
      heading: 'Integrations and safeguards for a CRM quote approval workflow',
      blocks: [
        {
          type: 'table',
          caption: 'Systems the workflow may connect, and their role',
          head: ['System', 'Role in quote approval'],
          rows: [
            ['CRM', 'Account, opportunity, quote, approval status and history'],
            ['CPQ or quoting tool', 'Configuration and quote documents, where one is used'],
            ['ERP', 'Item master, costs, customer credit, orders'],
            ['Product catalog and pricing database', 'List and contract prices, valid products'],
            ['Finance systems', 'Cost basis, payment terms, credit limits'],
            ['Contract management', 'Approved clauses and legal review'],
            ['E-signature platform', 'Customer acceptance of the released version'],
            ['Email and chat tools', 'Approval requests and replies'],
            ['Reporting dashboards', 'Approval times, discounts and compliance'],
          ],
        },
        {
          type: 'p',
          text: 'Not every business uses all of these, and no integration should be assumed to work out of the box: it depends on your platforms, APIs, permissions and data quality. Many CRMs include approvals on some plans. HubSpot, for example, offered quote approvals with Revenue Hub Professional or Enterprise when we checked in December 2026. Our [sales automation](/solutions/sales-automation) page compares what HubSpot, Salesforce and others include. A large quote can also push a customer past its credit limit; that check belongs to finance, and our guide to [customer credit limit review automation](/blog/customer-credit-limit-review-automation) covers it. Whatever the tools, build in these safeguards:',
        },
        {
          type: 'list',
          items: [
            '**Duplicate approvals:** one request per approver per quote version. Retries must be safe; AWS describes an idempotent operation as one that "can be [retransmitted or retried with no additional side effects](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)".',
            '**Version integrity:** a release checks that the version sent equals the version approved.',
            '**Stale pricing:** re-check prices and costs if the price list changes before release.',
            '**Permissions:** only named roles approve; approval rights live in the system, not a shared login.',
            '**Delegation and absence:** a substitute for each approver, recorded on the decision.',
            '**Timeouts:** reminders, then escalation, when a decision passes its due time.',
            '**API failures:** limited retries, then an alert to a person.',
            '**Conflicting CRM and ERP records:** stop and show both values. See [data reconciliation between systems](/blog/data-reconciliation-between-systems).',
            '**Currency and tax:** validate on every version, not just the first.',
            '**Manual fallback:** a documented way to approve when a system is down, logged and reconciled later.',
            '**History retention:** keep approvals as long as your finance and legal policies require.',
          ],
        },
        {
          type: 'p',
          text: 'Connecting CRM, pricing and finance data is the core of our [data and integration services](/services/data-and-integration); which system owns which record is covered in [CRM and ERP integration](/blog/crm-erp-integration). After launch, watch failed syncs and stuck approvals as described in [AI automation monitoring](/blog/ai-automation-monitoring).',
        },
      ],
    },
    {
      heading: 'KPIs for the discount approval process',
      blocks: [
        {
          type: 'table',
          caption: 'Quote approval KPIs and how to calculate them',
          head: ['Metric', 'How to calculate it'],
          rows: [
            ['Average quote approval time', 'Last decision time − submission time, averaged (track the median and slowest 10% too)'],
            ['Quotes requiring approval', 'Quotes with at least one exception ÷ all quotes'],
            ['Approval rejection rate', 'Rejected requests ÷ decided requests'],
            ['Quote revision rate', 'Quotes with more than one version ÷ all quotes'],
            ['Discount by segment', 'Average discount % by product, customer segment or rep'],
            ['Average approved discount', 'Sum of approved discount % ÷ approved quotes with a discount'],
            ['Gross margin by approved quote', 'Margin % per quote, using finance’s cost basis'],
            ['Quotes released without exceptions', 'Quotes needing no approval ÷ quotes released'],
            ['Quote-to-order conversion', 'Accepted quotes that became orders ÷ quotes released'],
            ['Approval backlog by age', 'Pending requests grouped by days waiting'],
            ['Complete audit records', 'Released quotes with version, approvals and send record ÷ released quotes'],
          ],
        },
        {
          type: 'p',
          text: 'Faster is not automatically better. If approval time falls while average discount rises or margin slips, the process is approving more, not deciding better. Pair every speed measure with a compliance one, and aim for zero quotes released without a valid approval. To weigh the time saved against the build, see [workflow automation ROI](/blog/workflow-automation-roi); dashboards for these figures are part of [AI reporting automation](/services/ai-reporting-automation).',
        },
      ],
    },
    {
      heading: 'How to roll out a quote approval workflow',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Map how quotes are created and approved today**, including approvals in email and chat.',
            '**Find the approvals that happen outside the CRM.**',
            '**Write down pricing policy and delegated authority**, signed off by sales and finance.',
            '**Define the margin formula and the cost data it needs.**',
            '**Keep only the approval conditions that genuinely matter.**',
            '**Build routing rules and approver permissions.**',
            '**Introduce quote versions and locking.**',
            '**Connect the CRM, pricing and relevant finance systems.**',
            '**Test standard quotes, exceptions, rejections, revisions and expired approvals.**',
            '**Pilot with one sales team or product line.**',
            '**Monitor approval delays and pricing compliance.**',
            '**Expand once the workflow is reliable.**',
          ],
        },
        {
          type: 'p',
          text: 'Automating an unclear pricing policy makes inconsistent decisions happen faster. If two managers approve the same discount differently today, write the rule before you build it. Our guide on [how to automate a business process](/blog/how-to-automate-a-business-process) covers that mapping step, and our [business process automation services](/services/business-process-automation) apply it across sales and finance.',
        },
      ],
    },
    {
      heading: 'Pricing authority without the waiting',
      blocks: [
        {
          type: 'p',
          text: 'A good quote approval workflow lets ordinary quotes go out at once. It puts real exceptions in front of the right person with the facts. And it makes sure the customer receives exactly what was approved. It does not need new software in every case. Often it can be built in the CRM and tools you already have.',
        },
        {
          type: 'callout',
          title: 'Build your quote approvals in the tools you already use',
          text: 'Our [business growth automation services](/services/business-growth-automation) connect your CRM, pricing and finance systems into documented quote approvals, with clear ownership, version control, exception handling and people approving every commercial concession. Start with a [free automation audit](/free-automation-audit) of one workflow.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is a quote approval workflow?',
      answer:
        'It is a process that checks each customer quote against your pricing rules, sends exceptions such as large discounts, low margin or unusual terms to authorized approvers, and releases only the approved version to the customer. Quotes within policy go out without waiting.',
    },
    {
      question: 'What is the difference between quote approval and discount approval?',
      answer:
        'Discount approval authorizes one exception to standard pricing. Quote approval authorizes the whole customer-facing offer, including every line, discount and term, for release. A quote can need several approvals, such as a discount from sales and payment terms from finance.',
    },
    {
      question: 'What should trigger a discount approval?',
      answer:
        'A discount beyond the rep’s delegated authority, a margin below the floor set by finance, or a deal value above a threshold. The limits should come from your own pricing and margins, written down and agreed by sales and finance.',
    },
    {
      question: 'Does a quote need reapproval if it changes after approval?',
      answer:
        'It should if the change affects price, discount, quantity, products, payment terms or legal wording. The change creates a new version, and the old approval no longer applies. Agree in advance which fields count, so cosmetic edits do not restart approval.',
    },
    {
      question: 'How can a company prevent unapproved quotes from reaching customers?',
      answer:
        'Lock quotes while approval is pending, tie each approval to one version, allow sending only from the approved version, and cancel superseded versions. Where the system cannot block manual sending, flag any sent document that does not match an approved version.',
    },
    {
      question: 'Can a quote approval workflow integrate with a CRM?',
      answer:
        'Usually, yes. Many CRMs include approval features on some plans, and an integration platform or API can add pricing, cost and finance data. What is possible depends on your CRM, plan, permissions and data quality.',
    },
  ],
  related: [
    { href: '/services/business-growth-automation', label: 'Business growth automation services' },
    { href: '/solutions/sales-automation', label: 'Sales automation' },
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/blog/purchase-requisition-approval-workflow', label: 'Purchase requisition approval workflow' },
    { href: '/free-automation-audit', label: 'Free automation audit' },
  ],
  sources: [
    { label: 'HubSpot KB: Set up quote approvals', url: 'https://knowledge.hubspot.com/quotes/set-up-quote-approvals', checked: '2026-12-21' },
    { label: 'HubSpot KB: Create and send quotes', url: 'https://knowledge.hubspot.com/quotes/create-and-send-quotes', checked: '2026-12-21' },
    { label: 'HubSpot KB: Manage quote approvals', url: 'https://knowledge.hubspot.com/quotes/manage-quote-approvals', checked: '2026-12-21' },
    { label: 'HubSpot KB: Understand how quotes work in HubSpot', url: 'https://knowledge.hubspot.com/quotes/understand-how-quotes-work-in-hubspot', checked: '2026-12-21' },
    { label: 'HubSpot KB: Set up the quotes tool (expiration)', url: 'https://knowledge.hubspot.com/quotes/set-up-quotes', checked: '2026-12-21' },
    { label: 'Microsoft Learn: Manage quote, order, and invoice (Dynamics 365 Sales)', url: 'https://learn.microsoft.com/en-us/dynamics365/sales/sales-transactions', checked: '2026-12-21' },
    { label: 'Microsoft Learn: Set up approval users (Business Central)', url: 'https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users', checked: '2026-12-21' },
    { label: 'Microsoft Learn: Approve or reject documents in workflows (Business Central)', url: 'https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows', checked: '2026-12-21' },
    { label: 'Salesforce Trailhead: Approvals (business process automation)', url: 'https://trailhead.salesforce.com/content/learn/modules/business_process_automation/approvals', checked: '2026-12-21' },
    { label: 'AWS Builders’ Library: Making retries safe with idempotent APIs', url: 'https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/', checked: '2026-12-21' },
  ],
};
