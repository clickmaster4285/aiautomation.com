// content/services/business-process-automation.ts
// Service page: /services/business-process-automation (child of the AI Automation pillar, /services/ai-automation).
// Primary keyword: "business process automation services" (the done-for-you service). The bare term
// "business process automation" is declared by /solutions/business-process-automation, and "business process
// automation software" by the product page. Link to them; do not target them.
// See seo-content/business-process-automation-seo/05-cannibalization-audit.md.
// Source package: seo-content/business-process-automation-seo/. Diagrams: scripts/content-images/pages/business-process-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or
// certifications. Platform and regulatory facts are dated and sourced in file 06; re-check them before relying on them.
import { ServiceContent } from '../type';

const IMG = '/images/services/business-process-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const businessProcessAutomation: ServiceContent = {
  slug: 'business-process-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'Business Process Automation Services | Clickmasters',
  metaDescription:
    'Business process automation services: we map, fix and automate processes that cross teams and systems, with approvals, exception handling and AI steps.',
  keywords:
    'business process automation services, business process automation company, business process automation consulting, BPA services, end-to-end process automation, procure to pay automation, order to cash automation, employee onboarding automation, approval workflow automation',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Business Process Automation Services for Processes That Cross Teams and Systems',
      subheading:
        'Business process automation services take a whole process, such as purchase-to-payment, order-to-cash or employee onboarding, and run it end to end across the people and systems involved: requests, checks, approvals, updates in each system, exceptions and the record of what happened. Clickmasters maps the process with the people who run it, fixes it, then automates it in tools you own.',
      stats: [
        { label: 'PROCESSES', value: 'Purchasing, orders, onboarding, approvals, month-end' },
        { label: 'CONTROL', value: 'Approval rules and an audit trail built in' },
        { label: 'EXCEPTIONS', value: 'Unusual cases routed to a named person' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See all AI automation services', link: '/services/ai-automation' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'Business Process Automation Services at a Glance',
      content: [
        '• **What we do:** map a process that crosses teams, fix the steps that should not exist, then automate the rest from request to record.\n• **Typical processes:** purchase-to-payment, order-to-cash, employee and client onboarding, approvals and requests, and month-end tasks.\n• **How it runs:** on platforms such as [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services), connected to your CRM, accounting, HR and operations systems, with AI steps where inputs are documents or free text.\n• **Who decides:** rules handle the routine path; approvals and exceptions go to named people, and every step is logged.\n• **Where it fits:** one part of our [AI process automation services](/services/ai-automation). Start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What Business Process Automation Services Cover',
      content: [
        'A business process is the whole journey from a trigger to an outcome, usually across several teams: a purchase request becomes an approved order, a received invoice and a payment; a signed client becomes an account, a project and a first invoice. Each process has an owner, rules, approvals, exceptions and records. Most of the delay is not in any single task but in the handoffs between people and systems: waiting in an inbox, re-keying data, chasing an approval, finding out who has the latest version.',
        'Business process automation (BPA) takes over those handoffs. A process we automate has six parts:',
        '• **Trigger:** a form, an email, a new record or a schedule starts the process with the information it needs.\n• **Checks:** required fields, duplicates, budgets and policy rules are checked before anyone is asked to act.\n• **Approvals:** requests go to the right approver by amount, team or type, with reminders and escalation, and the requester cannot approve their own request.\n• **Actions in your systems:** records are created and updated in the CRM, accounting, HR or operations tools without re-keying.\n• **Exceptions:** anything that does not fit the rules goes to a named person with the context to decide, instead of failing quietly.\n• **Record:** every step, decision and approver is logged, so you can see where each case is and prove what happened.',
        'BPA is broader than a single workflow and different from screen-level bots. For the general idea, see [business process automation](/solutions/business-process-automation). For the software side, see [business process automation software](/products/ai-workflow-business-process-automation/business-process-automation-software). If a single multi-step flow between apps is all you need, [AI workflow automation](/services/ai-workflow-automation) is a better fit, and where a system has no API, [robotic process automation](/services/robotic-process-automation) can operate its screens.',
      ],
      figure: fig(
        'process-anatomy',
        'Anatomy of an automated business process: a trigger starts the case, checks validate data and policy, approvals are routed by rule with the requester unable to approve their own request, actions update the CRM, accounting, HR and operations systems, exceptions go to a named person with context, and every step is recorded in an audit trail.',
        1117,
        'The six parts of every business process we automate. Rules run the routine path; people handle approvals and exceptions.'
      ),
    },

    // ========== PROCESSES WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'Processes we automate',
      tone: 'secondary',
      heading: 'Business Processes We Automate Most Often',
      subheading:
        'These are starting points. Each one is mapped with the people who run it and scoped to your systems and approval rules.',
      items: [
        {
          title: 'Purchase-to-Payment',
          description:
            'Purchase requests, budget checks, approvals by amount, purchase orders, invoice capture and matching, and payment runs approved by finance.',
          icon: 'Receipt',
          link: '/solutions/invoice-automation',
        },
        {
          title: 'Order-to-Cash',
          description:
            'Orders or signed quotes become accounts, delivery tasks and invoices, with payment reminders and a clear view of what is overdue.',
          icon: 'ShoppingCart',
          link: '/products/ai-ecommerce-automation',
        },
        {
          title: 'Employee Onboarding and Offboarding',
          description:
            'Contracts, checks, accounts, equipment and training tasks triggered from one hire record, and access removed on the leaving date.',
          icon: 'Users',
          link: '/products/ai-hr-recruitment/ai-hr-automation',
        },
        {
          title: 'Client Onboarding',
          description:
            'A signed client gets their CRM record, project, welcome pack, document requests and kickoff booking without anyone copying details between systems.',
          icon: 'UserCheck',
          link: '/solutions/crm-automation',
        },
        {
          title: 'Approvals and Internal Requests',
          description:
            'Expenses, discounts, leave, access and change requests routed by rule, with reminders, escalation and a record of who approved what.',
          icon: 'GitBranch',
          link: '/services/ai-workflow-automation',
        },
        {
          title: 'Document-Heavy Steps',
          description:
            'Invoices, forms and contracts read by an AI step, checked against your records, and passed on, with anything uncertain sent to a person.',
          icon: 'FileText',
          link: '/solutions/document-automation',
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: Purchase-to-Payment for a Growing Company',
      content: [
        'Take a company with fifty staff across two sites. Purchases are requested by email, approved by whoever replies first, and invoices arrive in a shared inbox. Finance keys each invoice into the accounting system, chases managers for approval and finds out about duplicates after they are paid.',
        '1. **Request:** staff raise a purchase through one form, which captures supplier, amount, cost centre and reason.\n2. **Check:** the request is checked against the budget for that cost centre and the approved supplier list. Missing details go back to the requester.\n3. **Approve:** requests route by amount, to the budget holder or to finance as well above a limit you set. Nobody can approve their own request, and reminders and escalation stop requests sitting in an inbox.\n4. **Order:** the approved request creates the purchase order in the accounting system and sends it to the supplier.\n5. **Match:** when the invoice arrives, an AI step reads supplier, amounts and order number, and the workflow matches it to the purchase order and the goods received note.\n6. **Handle exceptions:** a price difference, a missing order or a possible duplicate goes to the accounts payable clerk with both documents side by side. Matched invoices go straight to the payment run.\n7. **Pay and record:** finance approves the payment run, and every step, approver and document is kept with the transaction.',
        'Finance now works on the exceptions rather than on keying and chasing. The same pattern applies to [invoice automation](/solutions/invoice-automation) on its own, to [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software), and to processes in [finance and accounting](/industries/ai-automation-for-finance-accounting) and [professional services](/industries/ai-automation-for-professional-services) firms. This example is an illustration, not a client case.',
      ],
    },

    // ========== RULES VS AI VS PEOPLE ==========
    {
      type: 'grid',
      eyebrow: 'Rules, AI or people',
      tone: 'paper',
      heading: 'Which Steps Should Rules, AI or People Handle?',
      subheading:
        'Most of a business process is rules. AI helps where inputs are unstructured, and people stay responsible for decisions that commit money or affect someone.',
      columns: ['Step in the process', 'Best handled by', 'Why'],
      items: [
        {
          title: 'Routing, reminders and status updates',
          columns: ['Rules', 'The same case should take the same path every time'],
        },
        {
          title: 'Checking budgets, limits and required fields',
          columns: ['Rules', 'Policies must be applied exactly and explainably'],
        },
        {
          title: 'Reading invoices, emails and forms',
          columns: ['AI with checks', 'Inputs vary in layout and wording. Extracted values are checked against your records before use'],
        },
        {
          title: 'Spotting possible duplicates or odd requests',
          columns: ['Rules first, AI to flag', 'Rules catch exact matches; AI can flag near-matches for a person to look at'],
        },
        {
          title: 'Approving spend, hires or exceptions',
          columns: ['A person', 'Commitments of money and decisions about people need an accountable approver'],
        },
        {
          title: 'Changing the process itself',
          columns: ['The process owner', 'Rules change through an agreed owner, not by whoever edits the automation'],
        },
      ],
    },

    // ========== BPA VS WORKFLOW VS RPA ==========
    {
      type: 'grid',
      eyebrow: 'BPA, workflow or RPA',
      tone: 'ink',
      heading: 'Business Process Automation, Workflow Automation or RPA?',
      subheading:
        'The three overlap, and most projects use more than one. The difference is scope and how systems are reached.',
      columns: ['Approach', 'What it covers', 'Use it when'],
      items: [
        {
          title: 'Business process automation',
          columns: [
            'A whole process across teams and systems, with owners, approvals, exceptions and records',
            'Work crosses departments and the delay is in handoffs, approvals and re-keying',
          ],
        },
        {
          title: '[Workflow automation](/services/ai-workflow-automation)',
          columns: [
            'One multi-step flow between apps, such as enquiry to quote or form to CRM',
            'A single repeated sequence, owned by one team, needs to run without copying and pasting',
          ],
        },
        {
          title: '[Robotic process automation](/services/robotic-process-automation)',
          columns: [
            'Software bots that use a system\'s screens the way a person would',
            'A step depends on a system with no API or export. Usually one part of a larger process',
          ],
        },
        {
          title: '[Data and integration](/services/data-and-integration)',
          columns: [
            'Keeping records in sync between systems and reading documents into structured data',
            'The process keeps breaking because systems disagree about customers, products or numbers',
          ],
        },
      ],
    },

    // ========== SHOULD YOU AUTOMATE ==========
    {
      type: 'text',
      eyebrow: 'Should you automate it?',
      tone: 'paper',
      heading: 'Is This Process Ready to Automate? Five Questions',
      content: [
        'Automating a confused process makes the confusion faster. We ask these questions about each process in the audit, in this order. The first two often matter more than the technology.',
        'Fixing the process first is part of the work, not a separate project. Where a process needs redesign before it can be automated, see [AI process optimization](/products/general-ai-automation/ai-process-optimization). For a comparison of the platforms, see [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).',
      ],
      figure: fig(
        'process-decision',
        'Five questions before automating a business process: if nobody owns it, agree an owner first; if each team runs it differently, agree one version and map it; if it runs only a few times a month, keep it manual with a checklist; if a step depends on a system with no API, plan an integration or RPA for that step; and if a step commits money or affects a person, keep a named approver in the process.',
        1321
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'Our Business Process Automation Process: Six Phases, Each With a Gate',
      content: [
        'Business process automation follows the same published process as all our work, from audit to production. Two things matter most for processes that cross teams. Before building, we map the process with the people who actually run it, including the exceptions they handle from memory, and agree one owner. And before switching off the old way, we run real cases through the automated process with the team watching.',
        'How long each phase takes depends on the number of teams and systems, how much the process needs fixing and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a business process automation project with the gate after each: discovery (process and owner agreed), strategy and mapping (you approve the map, rules and approvers), development (runs on test data), testing with real cases and exceptions (process owner signs off), staged deployment (named owner and alerts on) and monitoring of cycle time, exceptions and stuck cases.',
        1127
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for Your Process',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We talk to the people who run the process, list its steps, systems, approvers and exceptions, and check how each system can be reached',
            'Agreement on the process to automate first and its owner',
          ],
        },
        {
          title: '2. Strategy and mapping',
          columns: [
            'We map the current process, remove steps that should not exist, and write down the rules, approval limits, exceptions and records for the new one',
            'You approve the map, rules and approvers in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build the triggers, checks, approvals, system updates, AI steps, exception queue and logging in your accounts',
            'A working build that runs on test data',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Real cases run through the new process, including the awkward ones: missing data, rejected approvals, duplicates and system outages',
            'The process owner signs off',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Switched on in stages, by team, site or case type. Documentation, training and access are handed over',
            'A named owner on your side and working alerts',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We watch cycle time, exceptions and stuck cases, and adjust rules with the owner. Scope and terms are agreed per project',
            'Regular review and the next process to automate',
          ],
        },
      ],
    },

    // ========== CONTROLS & RISK ==========
    {
      type: 'text',
      eyebrow: 'Controls & risk',
      tone: 'paper',
      heading: 'Controls, Compliance and AI Risk in Automated Processes',
      content: [
        'An automated process acts on money, records and people many times a day. Controls that were informal when people did the work have to be written into the automation. These are the ones we design in from the start:',
        '• **Segregation of duties.** The US Government Accountability Office\'s Green Book (2025 edition), which adapts the COSO internal control framework, says incompatible duties should be segregated and, where that is not practical, alternative controls designed. In an automated process, the person who requests a payment cannot approve it, approval limits apply every time, and rule changes need the process owner.\n• **Matching before paying.** Three-way matching compares the invoice price with the purchase order and the invoice quantity with what was received, as Microsoft\'s Dynamics 365 documentation describes it. Automation runs the match on every invoice and sends mismatches to a person, instead of relying on someone noticing.\n• **Decisions about people.** Under EU GDPR Article 22, people have the right not to be subject to a decision based solely on automated processing that has legal or similarly significant effects, with safeguards that include human intervention. In the UK, the Data (Use and Access) Act 2025 replaced Article 22 with Articles 22A to 22D. In hiring, credit and similar processes we build, a person makes the decision.\n• **AI reading documents.** An AI step can misread an invoice or be steered by instructions hidden in a document. Extracted values are checked against purchase orders, supplier records and allowed values before use, the AI step cannot approve or pay anything, and uncertain cases go to a person.',
        'Some regulatory dates change how finance processes must run:',
        '• **E-invoicing.** Businesses in Germany must be able to receive e-invoices since 1 January 2025. Belgium made structured B2B e-invoices mandatory from 1 January 2026, and Poland\'s KSeF system made receiving them mandatory from 1 February 2026. In France, all businesses must be able to receive e-invoices through an approved platform from 1 September 2026; large and mid-size companies must also issue them from that date, and smaller firms from 1 September 2027. Purchase-to-payment and order-to-cash automation in these countries has to read and send the required formats.\n• **Payment terms.** The EU Late Payment Directive (2011/7/EU) limits business-to-business payment terms to 60 days unless expressly agreed and not grossly unfair, and public authorities to 30 days in most cases. A proposed regulation to tighten this stalled in the Council, and in November 2026 the European Commission listed it for withdrawal. In the UK, statutory interest on late business-to-business payments is 8% above the Bank of England base rate, and a bill to cap payment terms was before Parliament in late 2026 but was not yet law. Payment-run automation can flag invoices approaching their terms.',
        'Platforms charge differently, so running costs depend on volume. Zapier bills by task (each successful action), Make by credits (since 27 August 2025) and n8n Cloud by workflow execution, while self-hosted n8n runs under n8n\'s Sustainable Use License. Microsoft Power Automate lists Premium at $15 per user per month, paid yearly, including attended desktop automation, and unattended bots at $150 per bot per month, or $215 on a Microsoft-hosted machine. A process that runs thousands of times a month can cost very differently on each, so we estimate running costs at your volumes before choosing a platform.',
        'Platform prices and regulatory details above are correct as of December 2026 and change often, so check them again before you rely on them. Formal compliance is a shared responsibility that depends on your setup and is confirmed for your project. We do not provide legal, tax or accounting advice.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'ink',
      heading: 'After Launch: How to Tell If an Automated Process Is Working',
      content: [
        'Teams reorganise, approval limits change, new suppliers and systems appear. These are the measures we review with clients, because each one points to a specific fix:',
        '• **Cycle time:** how long a case takes from trigger to outcome, and which step it waits in longest.\n• **Exception rate:** the share of cases that leave the routine path, and why. A rising rate usually means a rule or a source system changed.\n• **Stuck cases:** cases waiting past their deadline, and on whom.\n• **Rework:** cases sent back for missing or wrong information. Each cause is usually a form field or a check to add.\n• **Approval time:** how long approvers take, and whether limits or delegates need changing.\n• **Work outside the process:** requests that still arrive by email or chat and bypass the automation.',
        'Monitoring and improvement after launch is part of our process, and scope and terms are agreed per project. Some clients keep us on to maintain and extend their processes. Others take full ownership after handover, using the documentation we leave. Either way, the automations, rules and records belong to you, and you pay platform and AI usage costs directly to the providers.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'paper',
      heading: 'Three Business Process Automation Mistakes and How to Avoid Them',
      subheading: 'These are the reasons automated processes get worked around, or stop being trusted.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Automating the process as it is',
          columns: [
            'Unnecessary steps and duplicate approvals now run faster, and people build workarounds around the gaps',
            'Map the process with the people who run it and remove steps before automating the rest',
          ],
        },
        {
          title: 'Designing only the happy path',
          columns: [
            'The first missing field or rejected approval stops the case, and nobody notices for days',
            'Design the exceptions first: who gets them, with what context, and by when',
          ],
        },
        {
          title: 'No process owner',
          columns: [
            'Rules drift as different people edit the automation, and nobody can say how the process should work',
            'Name one owner who approves rule changes, with alerts and a monthly review',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common business process automation mistakes: automating the process as it is, avoided by mapping it with the people who run it and removing steps first; designing only the happy path, avoided by designing exceptions first; and no process owner, avoided by naming one owner who approves rule changes, with alerts and a monthly review.',
        977
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'What Business Process Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one process can be a single team\'s approval flow or a purchase-to-payment process across three departments and four systems. Every proposal ties the fee to concrete deliverables: the audit, the process map, the build and any ongoing support. You pay platform and AI usage costs directly to the providers, so there is no mark-up hidden in a licence fee.',
        'What moves the cost:',
        '• **Teams and approvers involved.** Each team adds mapping sessions, rules and sign-off.\n• **Systems and how they can be reached.** APIs are quicker than systems that only export files or need screen automation.\n• **How much the process needs fixing.** A process that is already agreed and documented is quick to build on.\n• **Exceptions and controls.** Finance and HR processes need more approval rules, checks and records than an internal request flow.\n• **AI steps.** Reading documents or free text adds instructions, testing and a review queue.\n• **How much you want us to run.** A one-off build costs less up front than a build plus ongoing monitoring.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at the processes that cost your team the most time, tell you which to fix, which to automate and which to leave alone, and give you a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on Business Process Automation',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of your processes, with a plain answer on which to fix, automate or leave alone',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Single process build',
          columns: [
            'One process mapped, fixed and automated end to end, tested on real cases',
            'A first project, or proof before a wider rollout',
          ],
        },
        {
          title: 'Process programme',
          columns: [
            'Several processes built on shared connections, rules and records, in order of return',
            'Operations, finance or HR teams with many cross-team processes',
          ],
        },
        {
          title: 'Mapping and advisory only',
          columns: [
            'Process maps, rules and a build plan your own team can follow. See [AI strategy and advisory](/services/ai-strategy-advisory)',
            'Companies with an in-house automation or systems team',
          ],
        },
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'ink',
      heading: 'When We Are Not the Right Fit',
      content: [
        'We would rather say no early than automate a process that will be worked around. We are probably not the right partner if:',
        '• **You are replacing your ERP or core platform.** That needs a specialist implementation partner. We can automate around the new system once it is live.\n• **Nobody can own the process.** Without an owner to agree rules and approve changes, the automation drifts.\n• **You want decisions about people made without a person.** Hiring, credit and similar decisions keep a human decision-maker in every process we build.\n• **The process runs a few times a year.** A checklist is cheaper and safer than an automation nobody remembers how to fix.\n• **You need a large-scale BPM suite rollout.** Enterprise-wide BPM platforms need their own implementation teams. We work on the processes and systems you have.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Do It In-House, Use Built-In Tools, or Work With Clickmasters',
      subheading: 'Three common routes to an automated process, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Build it in-house',
          columns: [
            'Lowest cash cost. Your team knows the process and the exceptions',
            'Mapping and documentation are often skipped. The automation depends on one person, and changes break it quietly',
          ],
        },
        {
          title: 'Use the automation built into your ERP, HR or accounting software',
          columns: [
            'Quick when the whole process lives in one system. Supported by the vendor',
            'Stops at the edge of that system. Steps in other tools, documents and custom approvals are often out of reach',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Mapping, fixes, integrations, approvals, AI steps and exception handling built around your process, in tools you own',
            'Costs more up front than doing it yourself. Needs time from the process owner and the people who run it',
          ],
        },
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related Services and Guides',
      content: [
        '• **The wider service:** [AI process automation services](/services/ai-automation), and its other parts: [AI workflow automation](/services/ai-workflow-automation), [AI reporting automation](/services/ai-reporting-automation) and [robotic process automation](/services/robotic-process-automation).\n• **Other AI services:** [data and integration services](/services/data-and-integration), [business growth automation](/services/business-growth-automation) and [AI agents and assistants](/services/ai-agents-and-assistants).\n• **Solutions:** [business process automation](/solutions/business-process-automation), [invoice automation](/solutions/invoice-automation), [document automation](/solutions/document-automation) and [CRM automation](/solutions/crm-automation).\n• **Software:** [business process automation software](/products/ai-workflow-business-process-automation/business-process-automation-software), [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation), [enterprise workflow automation](/products/ai-workflow-business-process-automation/enterprise-workflow-automation) and [AI HR automation](/products/ai-hr-recruitment/ai-hr-automation).\n• **By industry:** [finance and accounting](/industries/ai-automation-for-finance-accounting), [professional services](/industries/ai-automation-for-professional-services), [healthcare](/industries/ai-automation-for-healthcare), [e-commerce](/industries/ai-automation-for-ecommerce) and [logistics](/products/industry-specific-ai-automation/ai-logistics-automation).\n• **Guides:** [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) and [whether automation will pay back](/blog/workflow-automation-roi).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Business Process Automation Services FAQs',
      items: [
        {
          title: 'What do business process automation services include?',
          description:
            'They cover a whole process rather than one task: mapping the process with the people who run it, removing steps that should not exist, then automating the rest. That includes the trigger, data checks, approval routing, updates in each system, an exception queue for unusual cases, and a log of every step. Ongoing monitoring and changes can be included, and scope is agreed per project.',
        },
        {
          title: 'What is the difference between business process automation and workflow automation?',
          description:
            'Workflow automation usually covers one multi-step flow between apps, owned by one team. Business process automation covers a whole process across teams and systems, with owners, approvals, exceptions and records. In practice a business process is often built from several workflows plus integrations, and sometimes a bot for a system with no API.',
        },
        {
          title: 'Which processes should we automate first?',
          description:
            'Start with a process that runs often, follows mostly the same path, crosses at least one handoff between teams or systems, and has an owner willing to agree the rules. Purchase approvals, invoice processing, client onboarding and employee onboarding are common first choices. Processes that run a few times a year, or that every team does differently, should be fixed or left manual first.',
        },
        {
          title: 'Do we need to fix our processes before automating them?',
          description:
            'Usually, yes, and it is part of the work. Mapping often shows duplicate approvals, re-keyed data and steps nobody remembers the reason for. Removing them before building makes the automation simpler, cheaper and easier to maintain. We do not automate a process that each team runs differently until there is one agreed version.',
        },
        {
          title: 'Which systems can you connect?',
          description:
            'Most systems with an API or a scheduled export: CRMs, accounting and billing tools, HR systems, e-commerce platforms, helpdesks, project tools, document storage, email and databases. We confirm access for each system during discovery. Systems with no API can sometimes be reached through exports or robotic process automation, which we discuss before promising anything.',
        },
        {
          title: 'Where does AI fit in business process automation?',
          description:
            'Where inputs are unstructured: reading invoices, forms, contracts and emails, classifying requests, and flagging cases that look unusual. AI output is checked against your records before it is used, and anything uncertain goes to a person. Routing, limits and calculations stay in fixed rules, and approvals of money or decisions about people stay with named people.',
        },
        {
          title: 'How do you handle exceptions?',
          description:
            'We design them before the routine path. Each type of exception, such as missing data, a mismatch, a rejected approval or a system outage, has a named owner, the context they need to decide, and a deadline with reminders. Nothing fails quietly: stuck cases and errors raise an alert.',
        },
        {
          title: 'Will automation keep our approval controls and audit trail?',
          description:
            'It should make them stronger. Approval limits are applied the same way every time, the requester cannot approve their own request, and every step records who did what and when. We agree the controls with your finance or compliance lead during mapping. Formal compliance depends on your setup, and we do not provide legal or accounting advice.',
        },
        {
          title: 'How much do business process automation services cost?',
          description:
            'Cost depends on the teams and approvers involved, the systems and how they can be reached, how much the process needs fixing, the exceptions and controls needed, AI steps and whether we run it after launch. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. Platform and AI usage fees are paid by you.',
        },
        {
          title: 'How long does it take to automate a business process?',
          description:
            'It depends on the number of teams and systems, how much the process needs fixing and how quickly we get access. A single team\'s approval flow is much quicker than a purchase-to-payment process across finance, operations and suppliers. We test on real cases before switching off the old way. The timeline is agreed in your proposal after discovery.',
        },
        {
          title: 'What happens when the process or our systems change?',
          description:
            'Changes go through the process owner. Approval limits, routing and rules are kept in one place so they can be updated without rebuilding, and changes are recorded in the documentation. If a system change breaks a step, the case is held and the owner is alerted rather than the process failing quietly.',
        },
        {
          title: 'Who owns the automation?',
          description:
            'You do. The automations, rules, process maps and AI instructions are built in your accounts, and you receive the documentation and access at deployment. You pay platform and AI usage costs directly to the providers. You can keep us on for monitoring and changes, hand the work to your own team, or move it to another provider later.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With the Process Everyone Complains About',
      subheading:
        'Book a free automation audit. We look at the processes that cost your team the most time, where they wait and who owns them, then send back which to fix, which to automate first, how approvals and exceptions will work, and a scoped proposal. If a process is not worth automating, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
