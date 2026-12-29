// content/blog/contract-obligation-tracking.ts
// Research, keyword ownership and sources: CONTRACT_OBLIGATION_TRACKING_BLOG_SEO_AUDIT.md (repo root, 16 Dec 2026) and
// content/seo-content/blog-contract-obligation-tracking-seo/ (02 competitors, 03 keywords, 06 evidence, fact check, 10 images).
// Primary keyword: "contract obligation tracking". Angle: post-signature operations (an obligations register, named
// owners, worked notice-deadline arithmetic, evidence of completion, supplier performance monitoring, metrics with
// formulas, integration with existing systems). Not legal advice.
// Supports three services: /services/data-and-integration (register fed from source systems through APIs, imports and
// native integrations), /services/robotic-process-automation (only for legacy screens with no API or export),
// /services/ai-reporting-automation (status reporting and metrics from the register).
// Keyword boundaries (owned elsewhere: anchor text or body only, never in title, H1, H2s or keywords):
//   "AI contract analysis", "contract data extraction", "contract key terms extraction", "contract register automation",
//   "contract renewal date tracking", "AI contract review" (/products/ai-document-data-intelligence/ai-contract-analysis,
//   noindex since 15 Dec 2026, so the renderer unlinks it: link the indexable hub /products/ai-document-data-intelligence); "contract automation", "document generation",
//   "e-signature automation" (/solutions/document-automation); "document extraction accuracy"
//   (/blog/document-extraction-accuracy). Say "obligations register", never "contract register" as a target term.
// Evidence rules: government guidance is described as guidance for public bodies, not law for private businesses;
// NISTA is PFI guidance; FAR 60 days is the fallback for the preliminary notice in one US federal clause; HCR Law is UK commentary; "12 to 18
// months" is UK guidance for public contracts. No WorldCC or vendor loss statistics (unverified). No universal notice
// period. All contracts, dates, fields and figures in examples are illustrative. No Clickmasters clients, results or
// prices. No contract-management software named. No links in FAQ answers.
import type { BlogArticle } from './types';

const IMG = '/images/blog/contract-obligation-tracking';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

const UK_PLAYBOOK = 'https://assets.publishing.service.gov.uk/media/69c15da17e02b81c0d1c7682/20.47_CO_Contract_Management_Playbook_Final_Web.pdf';
const NISTA_CMP = 'https://assets.publishing.service.gov.uk/media/69b828d1fdbfc4d58fc8d046/NISTA_Contract_Management_Guidance_CMP.pdf';
const AU_GUIDE = 'https://www.finance.gov.au/sites/default/files/2026-11/australian-contract-management-guide-august-2025.pdf';
const FAR_17_204 = 'https://www.acquisition.gov/far/17.204';
const FAR_52_217_9 = 'https://www.acquisition.gov/far/52.217-9';
const HCR_NOTICE = 'https://www.hcrlaw.com/news-and-insights/dont-get-snowed-in-check-your-renewal-and-termination-dates-before-the-year-ends/';

export const contractObligationTracking: BlogArticle = {
  slug: 'contract-obligation-tracking',
  title: 'Contract Obligation Tracking: A How-To Guide | Clickmasters',
  metaDescription:
    'Contract obligation tracking, step by step: build an obligations register, give each duty an owner, work out notice deadlines and keep proof it was done.',
  keywords:
    'contract obligation tracking, contract obligation management, how to track contract obligations, obligations register, obligation register template, contract notice deadline, notice period tracking, contract performance monitoring, post-signature contract management, contract management RACI, contract obligation metrics',
  h1: 'Contract Obligation Tracking: Deliverables, Deadlines and Renewal Risk',
  excerpt:
    'A practical guide to tracking what each signed contract requires: an obligations register with 12 fields, owners and a RACI, a worked notice-deadline example, supplier performance monitoring, metrics with formulas and a six-phase rollout.',
  ogImage: `${IMG}/og.webp`,
  category: 'Data and Integration',
  datePublished: '2026-12-16',
  dateModified: '2026-12-28',
  readMinutes: 13,
  intro: [
    'Most contract problems start after the signatures. A supplier sends a quarterly report late and nobody asks for it. An insurance certificate expires in a shared folder. A software agreement renews for another year because the notice had to arrive 90 days before the end date, and the only reminder was set for the end date itself.',
    'Contract obligation tracking is the work that prevents this. It turns each signed contract into a list of duties, each with an owner, a due date, a source clause and proof that it was done. This guide covers the register, the owners, the deadline arithmetic, supplier performance and the reports. It also covers what automation can safely do and what has to stay with people.',
    'It is a practical operations guide, not legal advice. The contract wording always decides what is owed, by whom and by when. Where a clause is unclear, ask your lawyer.',
  ],
  keyTakeaways: [
    'Track **duties, not documents**: every obligation needs an owner, a due date, a clause reference and evidence of completion.',
    'Notice deadlines fall **before** the end date. Work back from the date notice must be received, then add time to decide and to deliver.',
    'There is **no universal notice period**. Each contract sets its own, along with how notice must be given.',
    'AI can draft register entries from a contract, but a person should confirm every date, amount and notice term before it drives a reminder.',
    'Feed the register from the systems you already use through APIs and imports. Use RPA only for legacy screens with no other way in.',
  ],
  sections: [
    {
      heading: 'What is contract obligation tracking?',
      blocks: [
        {
          type: 'p',
          text: 'Contract obligation tracking means recording what each party must do under a signed contract, then following each duty through to proof that it was done. Australian Government guidance defines contract management as the activities [after the contract has been signed](' + AU_GUIDE + ') to manage performance and achieve the agreed outcomes. Obligation tracking is the day-to-day core of that post-signature contract management work.',
        },
        {
          type: 'p',
          text: 'It is easy to confuse with nearby jobs. Each of the five below needs different tools and different owners. A team that has one rarely has the others by default.',
        },
        {
          type: 'table',
          caption: 'Five post-signature jobs that are often confused',
          head: ['Job', 'Question it answers', 'Typical output'],
          rows: [
            ['Contract storage', 'Where is the signed, current version?', 'A searchable repository with the final file and its amendments'],
            ['Contract data extraction', 'What do the clauses say?', 'Fields pulled from the text: parties, dates, values, notice terms'],
            ['Obligation management', 'Who must do what, by when, and is it done?', 'An obligations register with owners, due dates, status and evidence'],
            ['Performance monitoring', 'Is the supplier meeting the agreed standard?', 'Measured results against KPIs or service levels, with records'],
            ['Renewal management', 'Do we renew, renegotiate or exit, and in time?', 'A decision, recorded and acted on before the notice deadline'],
          ],
        },
        {
          type: 'p',
          text: 'Storage and extraction come first, but they do not make anything happen. A tidy repository with every renewal date captured can still miss the deadline if no one owns the decision.',
        },
      ],
    },
    {
      heading: 'Why obligations get lost after signing',
      blocks: [
        {
          type: 'p',
          text: 'The UK Cabinet Office’s contract management playbook describes a “let and forget” culture, in which contract management has been undervalued and underfunded, with too little investment in time, resources and skills. The causes are usually ordinary:',
        },
        {
          type: 'list',
          items: [
            '**The people who negotiated the contract move on.** The team that lives with it was never told what it says.',
            '**Duties are scattered.** One contract can hold reporting, insurance, payment, data and notice obligations owned by four different teams.',
            '**Dates are relative.** “Within 30 days of acceptance” has no date until acceptance happens, so it never reaches a calendar.',
            '**Amendments change the terms.** The register still shows the original version.',
            '**Your own obligations are ignored.** Teams track what the supplier owes and forget what they owe the supplier, such as access, data or timely approval.',
            '**Reminders go to individuals.** When that person leaves, the reminder still fires, into an inbox no one reads.',
          ],
        },
      ],
    },
    {
      heading: 'Which contract obligations to track',
      blocks: [
        {
          type: 'p',
          text: 'Start with the obligations where a miss costs money, rights or trust. The table lists the common categories with examples.',
        },
        {
          type: 'table',
          caption: 'Common obligation categories (examples, not a complete list)',
          head: ['Category', 'Examples', 'Usual evidence'],
          rows: [
            ['Deliverables and milestones', 'Deliver phase 1, complete installation, hand over documentation', 'Delivery note, signed acceptance record'],
            ['Service levels and KPIs', 'Response times, uptime, defect rates', 'Supplier report checked against your own data'],
            ['Reporting', 'Monthly performance report, annual security attestation', 'The report itself, received on time'],
            ['Payments and pricing', 'Pay within agreed terms, apply an annual price review', 'Invoice, payment record, approved price change'],
            ['Insurance, certificates and compliance', 'Keep cover in force, renew certifications', 'Current certificate with its expiry date'],
            ['Data and confidentiality', 'Return or delete data at exit, notify incidents', 'Written confirmation, incident log'],
            ['Notice, renewal and options', 'Give notice to exit, exercise an extension option', 'Copy of the notice and proof of delivery'],
            ['Your own obligations', 'Provide access, approve designs, pay on time', 'Approval record, payment record'],
          ],
        },
      ],
    },
    {
      heading: 'Build an obligations register: the 12 fields that matter',
      blocks: [
        {
          type: 'p',
          text: 'The UK playbook calls this document an [obligations matrix](' + UK_PLAYBOOK + '). It records the “who, what, where and when” for each obligation of both the supplier and the buyer. Whatever you call it, it should have one row per obligation, not one row per contract. These 12 fields are a working minimum:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Obligation ID**: a unique reference that stays the same through amendments.',
            '**Contract and counterparty**: which agreement, and with whom.',
            '**Clause reference**: the clause, schedule or amendment it comes from, linked to the source text rather than retyped.',
            '**Obligation summary**: one plain sentence describing the duty.',
            '**Obligated party**: us, them or both.',
            '**Type**: one-time, recurring, event-triggered or dependent.',
            '**Trigger or start date**: the date or event that starts the clock.',
            '**Due date or frequency**: the calculated date, or the recurrence rule.',
            '**Owner and backup**: named people, not a team mailbox.',
            '**Evidence required**: what proves it was done, and where it is filed.',
            '**Status**: not started, in progress, done, accepted, overdue or waived.',
            '**Risk if missed**: the consequence named in the contract, such as a lost right, a service credit or automatic renewal.',
          ],
        },
        {
          type: 'table',
          caption: 'Illustrative register rows (a fictional contract; not a template for any specific agreement)',
          head: ['ID', 'Obligation', 'Party', 'Type', 'Due', 'Owner', 'Evidence', 'Status'],
          rows: [
            ['OB-014', 'Send monthly service report (Sch. 2, para 4)', 'Supplier', 'Recurring', '5th business day each month', 'Ops lead', 'Report received and checked', 'Done'],
            ['OB-015', 'Accept or reject each delivery within 10 business days (cl. 7.2)', 'Us', 'Event-triggered', '10 business days after delivery', 'Project manager', 'Acceptance record', 'In progress'],
            ['OB-016', 'Provide proof of insurance renewal (cl. 12.3)', 'Supplier', 'Recurring', 'Each policy renewal', 'Procurement', 'Current certificate', 'Overdue'],
            ['OB-017', 'Give written notice if not renewing (cl. 18.2)', 'Us', 'One-time', 'Received by 1 Oct 2027', 'Contract owner', 'Notice and delivery proof', 'Not started'],
          ],
        },
        {
          type: 'p',
          text: 'Each obligation type needs its own handling. A **one-time** duty gets a single due date. A **recurring** duty gets a rule, and the register creates the next instance when one closes. An **event-triggered** duty waits for its trigger, such as a delivery or an incident. The trigger should be recorded by a system or a named person, so the clock starts reliably. A **dependent** duty links to the obligation it relies on: you cannot accept what was never delivered. **Counterparty** obligations belong in the register too. Tracking only the supplier’s side misses the duties you owe them.',
        },
        {
          type: 'p',
          text: 'Guidance from the UK’s National Infrastructure and Service Transformation Authority (NISTA), written for long-term PFI contracts, pairs the [obligations matrix with a contract calendar](' + NISTA_CMP + '). That is a useful pattern for any business: the register holds the duties, and the calendar holds the time-based actions drawn from it. The same guidance adds that the contract is always authoritative. The register is a working summary, not a replacement.',
        },
      ],
    },
    {
      heading: 'Getting obligations into the register, with AI and human review',
      blocks: [
        {
          type: 'p',
          text: 'Someone has to read each contract and create the entries. For a few contracts, a careful person with a spreadsheet is enough. For a backlog of hundreds, AI can draft the entries: it suggests obligations, dates and notice terms, each linked to the clause it came from. Our [AI document and data intelligence](/products/ai-document-data-intelligence) solutions cover that drafting step.',
        },
        {
          type: 'p',
          text: 'The output is a draft. A person should confirm every date, amount, notice period and notice method before it can drive a reminder. Those are the fields where one misread number does the most harm. Check older scanned contracts and heavily amended agreements most carefully. Our guide to [document extraction accuracy](/blog/document-extraction-accuracy) explains how to measure a drafting tool against a checked sample before you rely on it.',
        },
      ],
    },
    {
      heading: 'Who owns each obligation: a RACI for contract obligations',
      blocks: [
        {
          type: 'p',
          text: 'The UK playbook recommends agreeing a RACI matrix at the start of a contract, so it is clear who delivers each obligation. A contract management RACI marks who is **R**esponsible for doing the work, who is **A**ccountable for the outcome, who is **C**onsulted and who is **I**nformed. The split below is an illustration. Adjust it to your own approval authorities.',
        },
        {
          type: 'table',
          caption: 'Illustrative RACI for contract obligation tracking',
          head: ['Activity', 'Contract owner', 'Obligation owner', 'Legal', 'Finance / procurement', 'Register admin'],
          rows: [
            ['Capture obligations from a new contract', 'A', 'C', 'C', 'I', 'R'],
            ['Interpret unclear or conflicting clauses', 'A', 'I', 'R', 'C', 'I'],
            ['Confirm dates and notice terms', 'A', 'C', 'C', 'I', 'R'],
            ['Complete the obligation and attach evidence', 'A', 'R', 'I', 'I', 'I'],
            ['Assess supplier performance', 'A', 'R', 'I', 'C', 'I'],
            ['Decide on remedies, disputes or breach', 'A', 'C', 'R', 'C', 'I'],
            ['Decide renew, renegotiate or exit', 'A', 'C', 'C', 'R', 'I'],
            ['Send formal notice', 'A', 'I', 'R', 'C', 'I'],
            ['Update the register after an amendment', 'A', 'I', 'C', 'I', 'R'],
          ],
        },
        {
          type: 'p',
          text: 'Two rules matter more than the letters. Every obligation has exactly one accountable person. And when that person leaves or changes role, ownership is reassigned as part of the handover, not discovered later. Both UK and Australian guidance stress handovers for the same reason.',
        },
      ],
    },
    {
      heading: 'An automated contract obligation tracking workflow',
      blocks: [
        {
          type: 'figure',
          src: `${IMG}/obligation-flow-1920.webp`,
          srcSet: srcSet('obligation-flow'),
          alt: 'Contract obligation tracking workflow: six steps from capturing obligations to reporting status, each with its exit path, such as sending unclear wording to the contract owner or legal, escalating unowned obligations, having a person confirm calculated dates, escalating missed deadlines, logging disputed delivery as an issue for a person to decide and re-syncing the register when source data changes.',
          width: 1920,
          height: 2679,
        },
        {
          type: 'p',
          text: 'The figure shows the main path. In more detail, an illustrative workflow runs in 12 steps:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'The final signed contract is saved to the repository, and a contract record is created.',
            'Key data is added: parties, term, value and the contract owner.',
            'Obligations are drafted by a person or by AI, each linked to its clause.',
            'A reviewer confirms each draft entry against the clause, and corrects or rejects it.',
            'An owner is assigned and accepts the obligation. Unaccepted items escalate to the contract owner.',
            'Due dates, recurrences and notice deadlines are calculated, and a person confirms any date that involves business days or an unclear start.',
            'Tasks are created in the tool the owner already uses, such as a calendar, ticket queue or project board.',
            'Reminders go out at lead times set by how much work the action needs. If there is no response, the item escalates to the backup owner and then a manager.',
            'The owner completes the work and attaches the evidence.',
            'For high-risk items, a second person checks the evidence and marks the obligation accepted.',
            'Exceptions such as late, partial, disputed or waived items are logged, and a person decides the response.',
            'Amendments update the register, and a status report goes to contract owners each month.',
          ],
        },
        {
          type: 'p',
          text: 'Most of this is ordinary workflow automation. The same design questions, about triggers, owners and exit paths, appear in our guide on [how to automate a business process](/blog/how-to-automate-a-business-process).',
        },
      ],
    },
    {
      heading: 'Notice periods, renewals and deadlines: work back from the notice date',
      blocks: [
        {
          type: 'p',
          text: 'This is where contract obligation tracking most often fails. Many commercial contracts renew automatically unless one party gives notice. A UK law firm, [HCR Law](' + HCR_NOTICE + '), notes that if the notice window is missed the contract rolls over, and that notice clauses are applied strictly. The trap is that the deadline that matters is not the end date. It is the last day notice can validly be given, which can be months earlier.',
        },
        {
          type: 'p',
          text: 'There is no standard notice period. Each contract sets its own, along with the method: who must receive the notice, in what form, at which address, and whether the deadline refers to sending or receiving. Even a standard clause can leave the numbers open. The US federal clause for extending a contract, [FAR 52.217-9](' + FAR_52_217_9 + '), leaves both the period for exercising the option and the advance notice of intent blank, to be filled in for each contract. Only the preliminary notice has a fallback: 60 days before expiry if no other number is inserted. That default applies to US federal contracts that use the clause, not to commercial contracts generally.',
        },
        {
          type: 'callout',
          title: 'Worked example (illustrative)',
          text: 'A fictional two-year supply agreement ends on Friday 31 December 2027. It renews for 12 months unless written notice is **received** at least 90 days before the end of the term. Counting back 90 days gives Saturday 2 October 2027, on one common reading. Whether that is the right date depends on the clause and its counting rules, so the contract owner confirms it with legal. Because the deadline falls on a weekend and notice must be received, the safe target is receipt by Friday 1 October. The expiry date is 31 December, but the last safe day to act is about three months earlier.',
        },
        {
          type: 'table',
          caption: 'Working back from the notice deadline (illustrative dates and lead times)',
          head: ['Date', 'Action', 'Owner'],
          rows: [
            ['Thu 1 Jul 2027', 'Start the renewal review: supplier performance, usage, cost and alternatives', 'Contract owner'],
            ['Mon 2 Aug 2027', 'Reminder: decision due in one month', 'Register (automated)'],
            ['Wed 1 Sep 2027', 'Decide: renew, renegotiate or exit, and record the reason', 'Contract owner'],
            ['Fri 17 Sep 2027', 'Reminder: notice must be sent within a week; escalate if no decision is recorded', 'Register (automated)'],
            ['Fri 24 Sep 2027', 'Send notice by the method the clause requires; keep proof of delivery', 'Legal'],
            ['Fri 1 Oct 2027', 'Safe target for receipt; confirm delivery', 'Legal'],
            ['Sat 2 Oct 2027', 'Calculated notice deadline (one reading of the clause)', 'n/a'],
            ['Fri 31 Dec 2027', 'Current term ends', 'n/a'],
          ],
        },
        {
          type: 'p',
          text: 'The lead times above are examples. Set yours by how long the work takes. A simple software subscription may need a few weeks of review. A complex outsourcing contract may need much longer. UK government guidance for public contracts suggests starting the exit process about 12 to 18 months before expiry, depending on size and complexity. HCR Law suggests reminders at least a month before the window closes, with more than one person responsible. For the decision itself, see our guide to [contract renewal management](/blog/contract-renewal-management).',
        },
        {
          type: 'p',
          text: 'Extension options work the same way in reverse. The contract usually states the period in which the buyer can exercise the option. The US federal rule [FAR 17.204](' + FAR_17_204 + ') requires the contract to state it. Australian guidance warns that once a contract has expired, an unused option to extend cannot be exercised. Record option deadlines as obligations with owners, not as notes on the contract record. Change clauses carry notice periods too: under the US federal construction changes clause, costs incurred more than 20 days before the contractor gives written notice are not adjusted (except for defective specifications), which is why [tracking construction change orders](/blog/construction-change-order-automation) needs the same dated reminders.',
        },
      ],
    },
    {
      heading: 'Supplier performance monitoring: track, measure, then decide',
      blocks: [
        {
          type: 'p',
          text: 'Performance monitoring sits next to obligation tracking, but it asks a different question: not “was it done?” but “was it done to the agreed standard?” The Australian guide separates three steps: **measurement** (collecting accurate data), **assessment** (deciding whether performance meets the contract standard) and **adjustment** (acting on the result). Keep those steps apart in your process:',
        },
        {
          type: 'list',
          items: [
            '**Tracking** records that the monthly report arrived. This can be automated.',
            '**Measuring** compares the reported figures with your own data, such as ticket timestamps. This can be partly automated, with a person checking anything unusual.',
            '**Deciding** whether a shortfall is a breach, and what remedy applies, is a judgment for the contract owner and legal. UK government guidance notes that remedies such as service credits can be applied only where the contract provides for them.',
          ],
        },
        {
          type: 'p',
          text: 'Two cautions from the Australian guide are worth building into the workflow. First, a shortfall may be caused by your own side, such as late approvals or missing access. Check your own obligations before blaming the supplier. Second, it warns that failing to act on known underperformance can weaken your rights over time, depending on the contract and the applicable law. Log each issue and each decision not to act, with a reason and a review date. Warnings from outside the contract, such as a breach or a lapsed certificate, are [vendor risk signals](/blog/vendor-risk-monitoring-automation) and need their own process. For recurring KPI scorecards across many suppliers, see our guide to [supplier performance scorecard automation](/blog/supplier-performance-scorecard-automation).',
        },
      ],
    },
    {
      heading: 'What to automate and what stays with people',
      blocks: [
        {
          type: 'table',
          caption: 'Where automation helps and where people decide',
          head: ['Task', 'Automate?', 'Why'],
          rows: [
            ['Creating a contract record from the e-signature or repository event', 'Yes', 'Structured, repeatable, easy to check'],
            ['Drafting obligations from contract text', 'Draft only', 'Useful for volume, but every entry needs a reviewer'],
            ['Calculating due dates and recurrences', 'Yes, with checks', 'Reliable for simple rules; a person confirms business-day and event-based dates'],
            ['Reminders and escalation', 'Yes', 'Timely, consistent, and logged'],
            ['Collecting evidence from source systems', 'Yes, where data exists', 'Delivery, payment and ticket records can be linked automatically'],
            ['Interpreting ambiguous clauses', 'No', 'Legal judgment; the contract wording decides'],
            ['Deciding renew, renegotiate or exit', 'No', 'Commercial judgment with budget authority'],
            ['Declaring breach or applying remedies', 'No', 'Legal and commercial decision with consequences'],
            ['Sending formal notice', 'Prepare only', 'A person approves and sends it by the required method'],
          ],
        },
        {
          type: 'p',
          text: 'The pattern matches most approval workflows. Software moves the work and keeps the record, and people make the decisions that carry authority. Our [purchase requisition approval workflow](/blog/purchase-requisition-approval-workflow) guide applies the same split to spending decisions.',
        },
      ],
    },
    {
      heading: 'Connecting the register to your existing systems',
      blocks: [
        {
          type: 'p',
          text: 'A register that needs manual updates from five systems will drift. The UK playbook makes a related point: centralizing records in one auditable format keeps them from being lost or scattered across personal drives. The better approach is to feed the register from where the facts already live. Delivery and acceptance records come from the ERP or project tool. Payment status comes from finance. Service levels come from the ticketing system. Signed documents come from the e-signature platform.',
        },
        {
          type: 'p',
          text: 'Use the cleanest connection available, in this order: a native integration, then an API, then a scheduled import or export. Our [data and integration services](/services/data-and-integration) cover that work, and our guide to [CRM and ERP integration](/blog/crm-erp-integration) explains how to choose a system of record for each field.',
        },
        {
          type: 'p',
          text: 'Some older procurement or finance systems have no API and no reliable export. There, a software robot can read the screen and update the register on a schedule. Treat [robotic process automation](/services/robotic-process-automation) as the fallback for those legacy screens, not the default, because a robot breaks when the screen changes. Our checklist of [processes suitable for RPA](/blog/processes-suitable-for-rpa) and our comparison of [BPA, RPA and workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation) help you decide.',
        },
        {
          type: 'p',
          text: 'This is downstream of creating the contract in the first place. Generating contracts from templates is covered by [document automation](/solutions/document-automation). Obligation tracking starts once the signed version exists.',
        },
      ],
    },
    {
      heading: 'Contract obligation tracking metrics and formulas',
      blocks: [
        {
          type: 'p',
          text: 'Report a small set of measures every month, and define each one the same way every time. These formulas are a starting point:',
        },
        {
          type: 'table',
          caption: 'Illustrative metrics (choose your own targets; none are benchmarks)',
          head: ['Metric', 'Formula', 'What it tells you'],
          rows: [
            ['On-time completion rate', 'Obligations completed by their due date ÷ obligations due in the period × 100', 'Whether duties are met on time'],
            ['Overdue obligations', 'Count of open obligations past their due date, grouped by days overdue', 'Where the backlog sits and how old it is'],
            ['Owner coverage', 'Active obligations with a named owner ÷ all active obligations × 100', 'Gaps in accountability'],
            ['Evidence coverage', 'Completed obligations with evidence attached ÷ completed obligations × 100', 'Whether “done” can be proved'],
            ['Notice decision lead time', 'Notice deadline − date the decision was recorded, in days', 'Whether renewal decisions are made in time'],
            ['Register update lag', 'Date the register was updated − date the amendment was signed, in days', 'How current the register is'],
            ['Supplier KPI attainment', 'Measurement periods meeting the target ÷ periods measured × 100', 'Supplier performance against the contract'],
            ['Draft correction rate', 'Draft entries corrected or rejected by reviewers ÷ draft entries reviewed × 100', 'How far AI or bulk drafts can be trusted'],
          ],
        },
        {
          type: 'p',
          text: 'Fewer, clearer measures beat a long list. The UK playbook warns that more than 10 to 15 KPIs in a contract could lead to over-complicated contracts and ambiguity with suppliers. The same discipline applies to your internal report. Building that report from live data is what our [AI reporting automation](/services/ai-reporting-automation) service does. Our guide on [how to automate business reporting](/blog/how-to-automate-business-reporting) covers the data checks needed first.',
        },
      ],
    },
    {
      heading: 'Implementing contract obligation tracking in six phases',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Inventory and prioritize.** List active contracts. Start with those that have a notice deadline in the next 12 months, the highest value or the strictest service levels.',
            '**Define the register.** Agree the fields, statuses, obligation types and evidence rules. A shared spreadsheet is fine at this stage.',
            '**Capture and verify a pilot set.** Draft obligations for 10 to 20 contracts, confirm each against its clause and record how many drafts needed correction.',
            '**Assign owners and reminders.** Get each owner to accept their obligations. Set lead times and escalation paths, and run one full monthly cycle.',
            '**Connect and automate.** Link the source systems through integrations or APIs, add RPA only where nothing else works, and move reminders into the tools people already use.',
            '**Report, review and extend.** Publish the monthly metrics, review exceptions with contract owners, then add the next group of contracts.',
          ],
        },
        {
          type: 'p',
          text: 'Once it runs, treat it like any other live workflow. Watch for failed syncs, missed reminders and stale owners, as described in our guide to [AI automation monitoring](/blog/ai-automation-monitoring). If AI drafts register entries, set its review rules in your [AI governance framework](/blog/ai-governance-framework-growing-businesses).',
        },
      ],
    },
    {
      heading: 'Common mistakes',
      blocks: [
        {
          type: 'list',
          items: [
            '**Tracking only the end date.** The notice deadline and option deadlines are the dates that carry the risk.',
            '**One row per contract.** A contract with 30 duties needs 30 rows, or most duties have no owner.',
            '**Retyping clauses.** Summaries drift from the contract. Link each entry to its source clause.',
            '**Letting unchecked dates drive reminders.** A misread notice period from a draft creates false confidence.',
            '**Treating “sent” as “done”.** A report sent is not the same as a report checked and accepted.',
            '**Ignoring amendments.** A variation that changes a date must change the register the same week.',
            '**No record of decisions not to act.** A waived penalty with no reason recorded is hard to explain later.',
          ],
        },
        {
          type: 'callout',
          title: 'Want help setting up contract obligation tracking?',
          text: 'Book a [free automation audit](/free-automation-audit). It is a 30-minute call with no obligation. We map one workflow with you, such as feeding an obligations register from your existing systems or sending notice-deadline reminders. Then we give you a straight answer on what is worth automating and send a proposal only if it is a fit.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is contract obligation tracking?',
      answer: 'It is the process of recording what each party must do under a signed contract and following each duty to completion. Each obligation gets an owner, a due date or trigger, a clause reference and evidence that it was done. It starts after signing and runs for the life of the contract, and sometimes beyond it, for duties such as returning data at exit.',
    },
    {
      question: 'What are examples of contractual obligations?',
      answer: 'Common examples are delivering goods or milestones, meeting service levels, sending regular reports, paying invoices within agreed terms, keeping insurance and certifications current, protecting and returning data, and giving notice before a renewal or exit. Your own side has obligations too, such as providing access, approving work and paying on time.',
    },
    {
      question: 'Can you track contract obligations in a spreadsheet?',
      answer: 'Yes, at small scale. A spreadsheet with one row per obligation, a named owner, a due date, a clause reference and an evidence column works for a modest number of contracts. It becomes hard to manage when reminders, recurring obligations, amendments and evidence from several systems all need updating by hand. That is usually the point to automate.',
    },
    {
      question: 'Who is responsible for contract obligations after the contract is signed?',
      answer: 'The business owner of the contract should be accountable, with a named owner for each obligation and support from legal, finance and procurement. Government guidance in the UK recommends agreeing a RACI matrix at the start of a contract so that responsibilities are clear. Ownership should be reassigned whenever someone leaves or changes role.',
    },
    {
      question: 'How do you calculate a contract notice deadline?',
      answer: 'Start from the end of the current term and count back the notice period the contract states, using the contract’s own counting rules. Check whether notice must be sent or received by that date, how weekends and holidays are treated and what method is required. Then set earlier dates for sending, deciding and starting the review. Ask your lawyer if the clause is unclear.',
    },
    {
      question: 'What happens if you miss an auto-renewal notice deadline?',
      answer: 'Usually the contract renews on its stated terms, often for another full term. A UK law firm notes that courts generally apply notice clauses strictly, so a notice that is late or given the wrong way may not be valid. The options after that depend on the contract and the supplier’s willingness to negotiate. Get legal advice for your situation.',
    },
    {
      question: 'What is the difference between contract management and obligation management?',
      answer: 'Contract management covers everything after signing: relationships, performance, risk, changes, disputes, renewals and exit. Obligation management is the part that makes sure each specific duty in the contract is assigned, done on time and evidenced. It is the operational core of contract management, but not all of it.',
    },
    {
      question: 'What is the difference between a contract obligation and a milestone?',
      answer: 'An obligation is any duty a party must perform. A milestone is a defined point of progress, often tied to a delivery, an acceptance or a payment. Reaching a milestone usually involves several obligations, such as the supplier delivering and the buyer reviewing and accepting within a set time.',
    },
    {
      question: 'Can AI track contract obligations on its own?',
      answer: 'Not safely on its own. AI can draft obligations, dates and notice terms from contract text and link each to its clause, which saves time on large backlogs. A person should confirm every date, amount and notice term before it drives reminders. Interpreting unclear clauses and deciding remedies stay with people.',
    },
  ],
  related: [
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/services/ai-reporting-automation', label: 'AI reporting automation' },
    { href: '/services/robotic-process-automation', label: 'Robotic process automation' },
    { href: '/blog/purchase-requisition-approval-workflow', label: 'Purchase requisition approval workflow' },
    { href: '/blog/document-extraction-accuracy', label: 'Document extraction accuracy' },
  ],
  sources: [
    { label: 'UK Cabinet Office, The Contract Management Playbook (March 2026): obligations matrix, RACI, records, KPIs, exit planning', url: UK_PLAYBOOK, checked: '2026-12-16' },
    { label: 'NISTA PFI Centre of Excellence, Contract Management Plan guidance (2026): obligations matrix and contract calendar (PFI-specific)', url: NISTA_CMP, checked: '2026-12-16' },
    { label: 'Australian Government Department of Finance, Australian Government Contract Management Guide (August 2025): definition, performance management, waiver, options and expiry (quotes checked against the archived August 2025 edition)', url: AU_GUIDE, checked: '2026-12-16' },
    { label: 'FAR 17.204, Contracts (option period stated in the contract)', url: FAR_17_204, checked: '2026-12-16' },
    { label: 'FAR 52.217-9, Option to Extend the Term of the Contract (exercise period and notice of intent left blank; 60-day fallback for the preliminary notice only)', url: FAR_52_217_9, checked: '2026-12-16' },
    { label: 'HCR Law, Don’t get snowed in: check your renewal and termination dates before the year ends (19 Nov 2026)', url: HCR_NOTICE, checked: '2026-12-16' },
  ],
};
