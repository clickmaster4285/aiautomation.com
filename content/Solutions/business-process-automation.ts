// content/Solutions/business-process-automation.ts
// Solution hub: /solutions/business-process-automation, rendered with the pillar template (`pillar` below; see
// app/solutions/[service]/page.tsx). Child pages: /solutions/business-process-automation/for-<industry> (noindex).
// Primary keyword: "business process automation" (bare, informational), angled on examples by department and how to
// choose and map a process: "business process automation examples", "use cases", "which processes to automate",
// "process mapping for automation", end-to-end processes (joiner-mover-leaver, month-end close, quote-to-cash, …).
// Not targeted here (link, do not target): "business process automation services" (/services/business-process-automation),
// "business process automation software" (/products/ai-workflow-business-process-automation/business-process-automation-software),
// "enterprise workflow automation", "intelligent process automation", single AI workflows (/solutions/ai-workflow-automation), RPA.
// See content/seo-content/business-process-automation-solution-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/business-process-automation-solution-seo/. Diagrams: scripts/content-images/pages/business-process-automation-solution.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or guarantees.
// Laws, platform features and research figures are dated and sourced in file 06; re-check them before relying on them.
import type { ServiceContent, SolutionPageContent } from '@/content/type';

const IMG = '/images/solutions/business-process-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

const TITLE = 'Business Process Automation Examples | Clickmasters';
const DESCRIPTION =
  'Business process automation explained with end-to-end examples by department, how to choose the first process, how to map it, and the controls to keep.';

const pillar: ServiceContent = {
  slug: 'business-process-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: TITLE,
  metaDescription: DESCRIPTION,
  keywords:
    'business process automation, business process automation examples, business process automation use cases, which processes to automate, process mapping for automation, joiner mover leaver automation, month end close automation, quote to cash automation, end to end process automation',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Business Process Automation Examples by Department, and Where to Start',
      subheading:
        'Business process automation runs a whole process from request to record across the teams and systems it touches: a new starter set up in HR, IT and payroll, a month-end close, an order taken from quote to cash. It replaces emails, spreadsheets and re-keying with agreed hand-offs, approvals and system updates, while people keep the decisions. This page shows examples by department, how to choose and map the first process, and the controls to keep.',
      stats: [
        { label: 'WHAT', value: 'End-to-end processes across teams and systems' },
        { label: 'TOOLS', value: 'Microsoft 365, Google Workspace, your CRM, ERP, HR and service desk' },
        { label: 'CONTROL', value: 'Named owner; approvals and audit trail kept' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See business process automation services', link: '/services/business-process-automation' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'Business Process Automation at a Glance',
      content: [
        '• **What it is:** automating a whole process, start to finish, across several teams and systems, rather than one task or one workflow.\n• **Common examples:** joiners, movers and leavers, month-end close, quote-to-cash, expense claims, supplier onboarding, complaint handling and client onboarding.\n• **How to choose:** score candidate processes on volume, hand-offs, errors, clear rules, system access and risk, and start with one bounded process.\n• **Before building:** map the process with the people who run it, agree one version, decide which system owns each piece of data and list the controls.\n• **What people keep:** approvals, exceptions and anything that commits money or affects a person.\n• **If you want it built:** see our [business process automation services](/services/business-process-automation) or start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT COVERS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What Business Process Automation Covers: From Request to Record',
      content: [
        'A task is one step, such as sending a reminder. A workflow is a chain of steps, usually in one or two tools, such as sorting a shared inbox; our page on [AI workflow automation](/solutions/ai-workflow-automation) covers those. A business process is the whole job from the moment something is asked for to the moment it is done and recorded, and it usually crosses several teams and systems. Business process automation works on two levels:',
        '• **The process itself.** A request arrives from a form, email or system event. The next team gets the task with everything they need. A named approver decides, with the facts in front of them. Each system of record is updated once, not re-keyed into three. The requester is told, and the record is kept.\n• **Around the process.** The steps, exceptions and owners are mapped as they really run. One version is agreed with the waste removed. A named owner approves every change. Cycle time, rework, backlog and exceptions are measured, and each change is tested before release.',
        'The technology is the easier half. Most of the value comes from agreeing how the process should run before anything is built.',
      ],
      figure: fig(
        'process-anatomy',
        'How business process automation works from request to record. The process: a request starts from a form, email or system event; the next team gets the task with its context; a named approver decides with the facts in front of them; each system of record is updated once; and the requester is told and the record is kept. Around the process: steps, exceptions and owners are mapped as they really run; one version is agreed with the waste removed; a named owner approves every change; cycle time, rework, backlog and exceptions are measured; and the next change is tested before release.',
        1229,
        'One agreed process, a named owner, approvals kept where they matter, and every system updated once.'
      ),
    },

    // ========== EXAMPLES BY DEPARTMENT ==========
    {
      type: 'grid',
      eyebrow: 'Examples',
      tone: 'secondary',
      heading: 'Business Process Automation Examples by Department',
      subheading: 'End-to-end processes we see most often in audits, with where each starts, what it touches and where a person decides.',
      columns: ['Process', 'Starts when', 'Teams and systems', 'A person decides'],
      items: [
        {
          title: 'HR and IT: joiners, movers and leavers',
          columns: [
            'A hire, role change or leaving date is confirmed in the HR system',
            'HR, IT, payroll, facilities; HR system, directory, email, apps, payroll',
            'Managers approve access beyond the role default; HR confirms leaving dates',
          ],
        },
        {
          title: 'Finance: month-end close',
          columns: [
            'The period ends',
            'Finance and budget holders; accounting system, bank feeds, spreadsheets, reporting',
            'Accountants review reconciliations and journals; the finance lead signs off',
          ],
        },
        {
          title: 'Sales and finance: quote-to-cash',
          columns: [
            'A quote is accepted',
            'Sales, delivery, finance; CRM, e-signature, project or order system, accounting',
            'Managers approve discounts and terms; finance approves credit',
          ],
        },
        {
          title: 'Finance: expense claims',
          columns: [
            'An employee submits a claim with receipts',
            'Employee, manager, finance; expense tool, accounting, payroll',
            'Managers approve; finance checks anything outside policy. See the full [expense reimbursement workflow](/blog/employee-expense-reimbursement-automation)',
          ],
        },
        {
          title: 'Procurement: supplier onboarding',
          columns: [
            'A team asks to use a new supplier',
            'Requester, procurement, finance, legal; forms, supplier records, accounting',
            'Procurement approves the supplier; finance verifies bank details by a separate channel',
          ],
        },
        {
          title: 'Customer service: complaint handling',
          columns: [
            'A complaint arrives by email, form, phone or social media',
            'Service, the team involved, compliance; help desk, CRM, case log',
            'A named handler decides the outcome and any redress',
          ],
        },
        {
          title: 'Professional services: client onboarding',
          columns: [
            'An engagement letter is signed',
            'Partners, operations, finance; CRM, identity checks, practice management, billing',
            'A partner reviews identity and conflict checks before work starts',
          ],
        },
      ],
    },

    // ========== BUILDING BLOCKS ==========
    {
      type: 'features',
      eyebrow: 'Building blocks',
      tone: 'paper',
      heading: 'Six Building Blocks Every Automated Process Uses',
      subheading:
        'Almost every end-to-end process is made of the same parts. Getting each one right is what makes the whole process reliable.',
      items: [
        {
          title: 'Intake',
          description:
            'One form or entry point per request type, with required fields, so work starts with the information it needs.',
          icon: 'FileText',
          link: '/solutions/document-automation',
        },
        {
          title: 'Hand-offs and Tasks',
          description:
            'Each team gets its task automatically, with the context attached and a due date, instead of an email to chase.',
          icon: 'GitBranch',
          link: '/solutions/ai-workflow-automation',
        },
        {
          title: 'Approvals',
          description:
            'The right approver for the amount or risk, with reminders, escalation and every decision recorded.',
          icon: 'UserCheck',
          link: '/products/ai-workflow-business-process-automation/enterprise-workflow-automation',
        },
        {
          title: 'System Updates',
          description:
            'Records created and updated in the CRM, ERP, HR or accounting system once, through APIs or connectors.',
          icon: 'Plug',
          link: '/solutions/crm-automation',
        },
        {
          title: 'Documents and Signatures',
          description:
            'Contracts, letters and forms generated from the record and sent for e-signature, then filed in the right place.',
          icon: 'Layers',
          link: '/solutions/invoice-automation',
        },
        {
          title: 'Audit Trail and Reporting',
          description:
            'Who did what and when, plus cycle time, backlog and exceptions, without anyone compiling a spreadsheet.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
      ],
    },

    // ========== CHOOSING ==========
    {
      type: 'text',
      eyebrow: 'Choosing a process',
      tone: 'ink',
      heading: 'How to Choose Which Process to Automate First: Six Factors',
      content: [
        'Most businesses have a dozen candidate processes and too little time to do them all. We score each one on six factors, then start where most of the left-hand column is true. The first process should also be bounded, with a clear start and end, and owned by one person who can make decisions about it.',
        'The biggest or most painful process is rarely the best first choice. A smaller process that goes live and works builds the forms, connections, approval rules and trust that the bigger ones reuse.',
      ],
      figure: fig(
        'priority-factors',
        'Six factors for choosing the first process to automate. Volume: automate first if it runs every day or week, wait if only a few times a month. Hand-offs: first if several teams or systems touch it, wait if one person does it start to finish. Errors and rework: first if mistakes, chasing and re-keying are common, wait if it rarely goes wrong. Clear rules: first if most cases follow agreed rules, wait if every case is a judgement call. System access: first if the systems have APIs or connectors, wait if key steps live in screens or on paper. Risk: first if mistakes are visible and reversible, wait if a wrong step is costly or hard to undo.',
        1066
      ),
    },

    // ========== MAPPING ==========
    {
      type: 'text',
      eyebrow: 'Process mapping',
      tone: 'paper',
      heading: 'How to Map a Process Before You Automate It',
      content: [
        'Automating a process nobody has written down encodes one person\'s version of it. We map every process with the people who run it before designing anything:',
        '• **Map it as it runs today.** Walk through real recent cases with each team, not the procedure document. Note every step, system, wait and workaround.\n• **Draw it in swimlanes.** One lane per team or system, so hand-offs and waits are visible. We use the BPMN notation where clients already do, and plain diagrams otherwise.\n• **List the exceptions.** Missing information, rejections, cancellations, urgent cases and the cases that "always need Sam". These decide how robust the automation must be.\n• **Decide the system of record for each piece of data.** Which system owns the employee\'s start date, the customer\'s address or the price, so nothing is overwritten by another.\n• **List the controls.** Every approval, check and separation of duties the process relies on, so none is lost when steps are automated.\n• **Agree the future version.** Remove steps that add nothing, then agree it with the process owner before anything is built.\n• **Record the baseline.** Cycle time, backlog, error and rework rates today, so the result can be measured honestly.',
        'To see one process carried from these notes to a tested, monitored automation with a named owner, read our walkthrough on [how to automate a business process](/blog/how-to-automate-a-business-process) step by step.',
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'secondary',
      heading: 'Example: Joiners, Movers and Leavers at a 120-Person Company',
      content: [
        'Take a company with 120 staff, an HR system, Microsoft 365, a dozen business apps and payroll from an outside provider. New starters often arrive without a laptop or logins, people who change roles keep their old access, and leavers\' accounts stay open for weeks because nobody tells IT.',
        '1. **Joiner:** when HR marks an offer as accepted, the process creates the person in the directory, assigns the email licence and the apps for their role, raises the laptop order and sends payroll the start details. The manager is asked to approve any access beyond the role default.\n2. **First day:** the new starter gets a welcome message with their first-week plan, and the manager gets a checklist.\n3. **Mover:** when HR records a role change, access for the new role is added and access for the old role is listed for the old manager to remove or confirm.\n4. **Leaver:** when HR records a leaving date, accounts are disabled at the end of the last day, devices are booked for return, payroll is notified and shared files are passed to the manager.\n5. **Records:** every step is logged, so a review of who has access to what is a report, not a project.\n6. **Exceptions:** contractors, rehires and urgent dismissals follow their own agreed paths, with HR deciding which applies.',
        'New starters can work on day one, access matches roles, and leavers lose access on time. This example is an illustration, not a client case. The same pattern suits [professional services firms](/industries/ai-automation-for-professional-services), [law firms](/industries/ai-automation-for-law-firms) and [healthcare providers](/industries/ai-automation-for-healthcare).',
      ],
    },

    // ========== BY PLATFORM ==========
    {
      type: 'grid',
      eyebrow: 'By platform',
      tone: 'paper',
      heading: 'Tools Used for Business Process Automation, and What Each Is For',
      subheading:
        'Our rule: use the automation already built into your systems first, and join them with a workflow platform only where they stop. Details below are as published in December 2026 and depend on your licence.',
      columns: ['Tool', 'What it does well', 'Worth knowing'],
      items: [
        {
          title: 'Microsoft Power Automate',
          columns: [
            'Cloud flows join Microsoft 365 and other apps; desktop flows handle screen-level steps (RPA); process mining shows how a process really runs',
            'Premium, Process and Hosted Process licences differ by user or by bot, and process mining is a separate add-on',
          ],
        },
        {
          title: 'Microsoft Entra lifecycle workflows',
          columns: [
            'Joiner, mover and leaver tasks in the directory: pre-hire set-up, group and access assignment, disabling and removing leavers\' accounts, with history',
            'Needs Microsoft Entra ID Governance or Microsoft Entra Suite licences',
          ],
        },
        {
          title: 'Google Workspace Studio',
          columns: [
            'Automations across Gmail, Drive, Sheets and other Workspace apps, described in plain language and built with Gemini',
            'Generally available since December 2025; check it against your Workspace edition',
          ],
        },
        {
          title: 'ServiceNow and Jira Service Management',
          columns: [
            'Request forms, queues and approval steps for HR, IT and facilities requests',
            'Both support approvals inside the workflow; in Jira Service Management approvers do not need an agent licence',
          ],
        },
        {
          title: 'Zapier, Make and n8n',
          columns: [
            'Joining SaaS tools with APIs when no one system owns the whole process',
            'Zapier bills in tasks, Make in credits (since 27 August 2025), n8n per workflow execution; n8n can also be self-hosted',
          ],
        },
        {
          title: 'Your ERP, CRM and HR system',
          columns: [
            'Approvals, alerts and record updates inside the system that owns the data',
            'Usually the most reliable place for a step, but stops at the edge of that system',
          ],
        },
        {
          title: 'Process mining tools',
          columns: [
            'Rebuilding how a process actually runs from the event logs your systems already keep',
            'Most useful for high-volume processes in large systems; smaller processes are mapped faster in workshops',
          ],
        },
      ],
    },

    // ========== EVIDENCE ==========
    {
      type: 'text',
      eyebrow: 'The evidence',
      tone: 'secondary',
      heading: 'What Research Says About Process Automation',
      content: [
        'Process automation is promoted with confident numbers. What the better sources actually say:',
        '• **There is a lot of technical potential.** In June 2023, the McKinsey Global Institute estimated that generative AI, together with other technologies, has the technical potential to automate work activities that take up 60 to 70% of employees\' time, up from about half in its 2017 estimate. McKinsey is clear that this is a ceiling on what is technically possible, not a forecast of what will be automated or of job losses.\n• **Well-run projects can pay back strongly.** In a peer-reviewed case study of Telefonica O2, published in MIS Quarterly Executive in 2016, Lacity and Willcocks reported faster, more accurate back-office processing with annual returns on investment of up to 200%. It is one company\'s experience, not a benchmark.\n• **Many projects disappoint.** In 2016, EY wrote that in its experience "as many as 30 to 50% of initial RPA projects fail", and added that this is not a reflection of the technology. In Deloitte\'s 2022 survey of 479 executives, organisations past the pilot stage reported an average cost reduction of 32%, but over half had not calculated it, and the average payback during piloting had lengthened from 16 to 22 months.',
        'The pattern behind all three is the one this page is about: the gains come from choosing the right process and agreeing how it should run, and the failures from automating the wrong one or the wrong version.',
        'You will see figures such as "BPA cuts costs by 40 to 75%" or "69% of managerial work will be automated by 2024" quoted widely. The first has no primary source we could find, and the second was a 2020 Gartner prediction about routine managerial tasks that was never measured, so we do not use them. In the audit we measure your own figures.',
      ],
    },

    // ========== CONTROLS AND LAW ==========
    {
      type: 'text',
      eyebrow: 'Controls and law',
      tone: 'ink',
      heading: 'Controls, Records and the Law in Automated Processes',
      content: [
        'An automated process has to keep the controls the manual one relied on, and often has to prove it. The rules most businesses doing this meet, as of December 2026:',
        '• **Separation of duties.** The person who requests something, such as a new supplier or a payment, should not be the one who approves it. Automation makes this easier to enforce, provided the rule is designed in rather than lost when steps are joined up.\n• **UK listed companies.** Under Provision 29 of the UK Corporate Governance Code 2024, boards must declare in the annual report whether their material controls, financial, operational, reporting and compliance, were effective at the balance sheet date, for financial years beginning on or after 1 January 2026.\n• **US public companies.** Section 404 of the Sarbanes-Oxley Act requires management to report on the effectiveness of internal control over financial reporting each year.\n• **Electronic signatures.** In the US, [the ESIGN Act](https://www.law.cornell.edu/uscode/text/15/7001) says a signature or contract may not be denied legal effect solely because it is electronic. In the EU, the eIDAS Regulation gives a qualified electronic signature the same legal effect as a handwritten one. In the UK, the Law Commission concluded in 2019 that an electronic signature is capable in law of being used to execute a document, including a deed.\n• **Personal data and retention.** Under GDPR, personal data must be kept no longer than necessary, which matters for leavers\' accounts, files and HR records. In most cases organisations must also keep a record of their processing, including planned deletion times where possible.\n• **UK right-to-work checks.** Employers can use certified digital verification providers to check British and Irish passports. The Home Office guide updated on 1 October 2026 calls them right-to-work digital verification service providers, and the employer remains responsible for the check.\n• **Quality management.** ISO 9001 is built on a process approach, and its new edition, ISO 9001:2026, was published in September 2026, with existing certificates moving to it by 30 September 2029.',
        'Our defaults: every approval and check in the manual process is listed and kept, every automated step is logged, access to change the process is limited, and your auditors or legal adviser confirm what evidence your controls need. We do not provide legal or audit advice.',
      ],
    },

    // ========== WHERE AI FITS ==========
    {
      type: 'text',
      eyebrow: 'Where AI fits',
      tone: 'paper',
      heading: 'Where AI Helps in Business Process Automation, and Where It Does Not',
      content: [
        'Most of an automated process is rules: route this, update that, remind them. AI is useful at the points where a process meets unstructured input: reading a request written in an email, pulling the fields out of a supplier form or invoice, summarising a complaint, or drafting a letter for someone to check.',
        'It is the wrong tool for approvals, calculations, access decisions and anything that commits money or affects a person. Those stay with rules and people. Where we add AI steps, their output is checked against a fixed format and your systems before anything acts on it. Our page on [AI workflow automation](/solutions/ai-workflow-automation) shows how those checks work, and [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation) covers the software side.',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'From Process Map to Live Process: Six Phases, Each With a Gate',
      content: [
        'Business process automation follows the same published process as all our work, from audit to production. Two things matter most here. Before building, the process owner approves the map, the agreed version, the system of record for each field and the list of controls. And at launch, the process usually goes live with one team or site first, with the old way available briefly, before it is rolled out.',
        'How long each phase takes depends on the number of teams, systems and exceptions, how clear the process is today and how quickly access and approvals are given, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a business process automation project with the gate after each: discovery maps the process as it runs, with steps, systems, owners and exceptions; strategy and design agree one version, the system of record for each field, approvals and controls, approved by the process owner; development builds forms, hand-offs, approvals and system updates in your accounts; testing uses real past cases, exceptions, rejections, outages and access rights (teams sign off); deployment starts with one team or site alongside the old way briefly; and monitoring tracks cycle time, backlog, exceptions, rework and control checks.',
        1163
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for an Automated Process',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We map the process as it runs with each team: steps, systems, owners, waits, workarounds and exceptions, plus today\'s baseline',
            'Agreement on the first process and how success is measured',
          ],
        },
        {
          title: '2. Strategy and design',
          columns: [
            'We agree one version, the system of record for each field, approval rules, controls and what stays manual',
            'The process owner approves in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build intake, hand-offs, approvals, system updates, logs and alerts in accounts your business owns',
            'The process runs correctly on test cases',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Real past cases, every exception path, rejections, system outages and who can see and approve what',
            'Each team involved signs off',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Live with one team or site first, with the old way available briefly, then rolled out',
            'A named owner, working alerts and a support route',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review cycle time, backlog, exceptions, rework and control checks. Scope and terms are agreed per project',
            'Regular review and the next process',
          ],
        },
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'paper',
      heading: 'After Launch: How to Tell If an Automated Process Is Working',
      content: [
        'Teams, systems and rules change, and each change touches the process. These are the measures we review with clients, against the baseline recorded during mapping:',
        '• **Cycle time:** from request to done, and where the waits are.\n• **Backlog and ageing:** how many cases are open and how long the oldest has waited.\n• **Exceptions:** how many cases leave the standard path, and why.\n• **Rework:** cases sent back, corrected or re-keyed.\n• **Control checks:** approvals given by the right people, and a sample of cases reviewed end to end.\n• **Adoption:** requests that still arrive by email or chat instead of the agreed entry point.',
        'Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. You pay your software providers directly.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Where Business Process Automation Goes Wrong: Three Mistakes to Avoid',
      subheading: 'These are the reasons process automation projects stall, or quietly weaken the controls they were meant to strengthen.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Starting with the biggest process',
          columns: [
            'The project drags on, the scope keeps growing and nothing goes live',
            'One bounded process with one owner first; reuse what you build for the next',
          ],
        },
        {
          title: 'No system of record for each field',
          columns: [
            'Two systems overwrite each other and nobody knows which value is right',
            'Decide which system owns each field; everything else reads from it',
          ],
        },
        {
          title: 'Automating away a control',
          columns: [
            'An approval or a check between two people quietly disappears',
            'List the controls before building and keep each one, with an audit trail',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common business process automation mistakes: starting with the biggest process, avoided by automating one bounded process with one owner first and reusing what you build; having no system of record for each field, avoided by deciding which system owns each field so everything else reads from it; and automating away a control such as an approval or a check between two people, avoided by listing the controls before building and keeping each one with an audit trail.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Drives the Cost of Business Process Automation',
      content: [
        'We do not publish fixed prices, because one project is expense claims in a single company on Microsoft 365 and another is joiners, movers and leavers across several sites, systems and countries. Every proposal ties the fee to concrete deliverables. Software is paid by you directly to each provider, with no mark-up.',
        'What moves the cost:',
        '• **Teams and systems involved.** Each team adds mapping and testing; each system adds connection work.\n• **Exceptions.** A process with many exception paths needs more design and testing than one that rarely varies.\n• **System access.** Systems with good APIs are quicker to connect than ones that need workarounds or screen automation.\n• **Controls and audit needs.** Regulated processes need stronger approvals, logging and evidence.\n• **Change and training.** New entry points and approval routes need people to adopt them.\n• **Running costs.** Platform licences and usage, paid to each provider.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at your candidate processes, score them, tell you which one to start with and what to leave alone, and give you a scoped proposal if there is a fit. For how we run these projects, see [business process automation services](/services/business-process-automation).',
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'ink',
      heading: 'When Business Process Automation Is the Wrong Answer',
      content: [
        'We would rather say no early than automate a process that is not ready. Business process automation is probably not right if:\n• **Nobody owns the process.** Without someone who can agree the version and approve changes, the automation will be worked around.\n• **The process is about to change.** A reorganisation, a new ERP or a new HR system should come first.\n• **It runs a few times a month.** A checklist or template is cheaper and just as reliable.\n• **Every case is a judgement call.** Automation can support the people, with intake and records, but not run the process.\n• **You need an ERP or HR system chosen and implemented.** We automate around the systems you have; we do not run system implementations.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Built-in Automation, a Workflow Platform, a BPM Suite or RPA: Which Fits?',
      subheading: 'Four kinds of technology used for business process automation, compared on what each handles well and where it struggles.',
      columns: ['Approach', 'Best for', 'Where it struggles'],
      items: [
        {
          title: 'Automation built into your systems',
          columns: [
            'Steps inside one system, such as approvals in your ERP or HR system',
            'Stops at the edge of that system; cross-team processes need something to join them',
          ],
        },
        {
          title: 'Workflow and integration platforms',
          columns: [
            'Joining several systems with APIs, such as Power Automate, Zapier, Make or n8n',
            'Needs clear ownership and monitoring as the number of flows grows',
          ],
        },
        {
          title: 'BPM or low-code process suites',
          columns: [
            'Large, regulated processes with many roles, cases and audit requirements',
            'Bigger licences, longer projects and specialist skills to change',
          ],
        },
        {
          title: 'Robotic process automation (RPA)',
          columns: [
            'Steps in systems with no API, where the only way in is the screen',
            'Breaks when screens change; best kept to the steps that need it. See [RPA vs workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation) for one process built both ways, and [processes suitable for RPA](/blog/processes-suitable-for-rpa) to score your own screen tasks',
          ],
        },
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related Solutions and Guides',
      content: [
        '• **Having it built:** [business process automation services](/services/business-process-automation), [AI workflow automation services](/services/ai-workflow-automation), [robotic process automation](/services/robotic-process-automation) and [AI process automation](/services/ai-automation).\n• **Software:** [AI workflow and business process automation](/products/ai-workflow-business-process-automation), [business process automation software](/products/ai-workflow-business-process-automation/business-process-automation-software), [enterprise workflow automation](/products/ai-workflow-business-process-automation/enterprise-workflow-automation) and [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation).\n• **Processes in depth:** [AI workflow automation](/solutions/ai-workflow-automation), [invoice automation](/solutions/invoice-automation), [document automation](/solutions/document-automation), [CRM automation](/solutions/crm-automation), [sales automation](/solutions/sales-automation) and [reporting automation](/solutions/reporting-automation).\n• **Platforms and guides:** [Zapier automation](/platforms/zapier-automation-services), [Make automation](/platforms/make-automation-services), [n8n automation](/platforms/n8n-automation-services), [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation), [workflow automation ROI](/blog/workflow-automation-roi), [how to automate a business process, step by step](/blog/how-to-automate-a-business-process), [who approves what when an AI agent acts](/blog/ai-agent-approval-workflows) and [BPA vs RPA vs workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Business Process Automation FAQs',
      items: [
        {
          title: 'What is business process automation?',
          description:
            'Business process automation runs a whole process from request to record across the teams and systems involved, such as setting up a new starter in HR, IT and payroll or taking an order from quote to cash. It replaces emails, spreadsheets and re-keying with agreed hand-offs, approvals and system updates, while people keep the decisions.',
        },
        {
          title: 'What are some examples of business process automation?',
          description:
            'Common examples are joiners, movers and leavers, month-end close, quote-to-cash, expense claims, supplier onboarding, complaint handling, client onboarding and procure-to-pay. Each crosses several teams and systems and has approvals and exceptions, which is what makes it a process rather than a single task.',
        },
        {
          title: 'How is business process automation different from workflow automation and RPA?',
          description:
            'Workflow automation usually means one chain of steps in one or two tools. Business process automation covers a whole process across several teams and systems, including approvals, exceptions and records. Robotic process automation is one technique within it, used for steps in systems that can only be reached through their screens.',
        },
        {
          title: 'Which processes should we automate first?',
          description:
            'Score each candidate on volume, hand-offs, errors and rework, how clear its rules are, whether the systems can be reached by API, and the risk if a step goes wrong. Start with a bounded process that scores well and has one owner who can make decisions about it, rather than the biggest or most painful one.',
        },
        {
          title: 'Which processes should not be automated?',
          description:
            'Processes with no owner, processes about to change because of a reorganisation or new system, processes that run only a few times a month, and processes where every case is a judgement call. Automation can still support those with intake forms and records, but should not run them.',
        },
        {
          title: 'Do we need to fix a process before automating it?',
          description:
            'Usually, yes. Map it as it really runs with the people involved, remove steps that add nothing, agree one version, decide which system owns each piece of data and list the controls. Automating a process nobody has agreed simply makes the confusion faster.',
        },
        {
          title: 'How do you map a process for automation?',
          description:
            'Walk through real recent cases with each team, draw the steps in swimlanes by team or system, list every exception, decide the system of record for each field, list the approvals and checks, then agree the future version with the process owner. Record cycle time, backlog and rework before you start, so the result can be measured.',
        },
        {
          title: 'Can we automate processes without replacing our systems?',
          description:
            'Yes. Most business process automation joins the systems you already have, using automation built into your ERP, CRM, HR system or service desk and a workflow platform such as Power Automate, Zapier, Make or n8n between them. Screen-level automation is used only for steps in systems with no other way in.',
        },
        {
          title: 'How do you keep approvals and controls when a process is automated?',
          description:
            'We list every approval, check and separation of duties in the manual process before building, keep each one in the automated version, log every step and limit who can change the process. Approvals that commit money or affect a person stay with named people.',
        },
        {
          title: 'Where does AI fit in business process automation?',
          description:
            'At the points where a process meets unstructured input: reading a request in an email, extracting fields from a form or invoice, summarising a complaint or drafting a letter for someone to check. Approvals, calculations and access decisions stay with rules and people, and AI output is checked before anything acts on it.',
        },
        {
          title: 'Who should own an automated process that crosses departments?',
          description:
            'One named process owner, usually the person accountable for the outcome, such as the head of HR for joiners, movers and leavers or the finance lead for month-end close. They approve changes, review the measures and decide on exceptions, with each team owning its own steps.',
        },
        {
          title: 'How much does business process automation cost?',
          description:
            'It depends on the number of teams and systems, the exceptions, how easy the systems are to connect, control and audit needs, and the change and training involved. We do not publish fixed prices; every proposal ties the fee to concrete deliverables after a free audit, and software is paid by you directly to each provider.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Out Which Process to Automate First',
      subheading:
        'Book a free automation audit. We look at your candidate processes, score them on volume, hand-offs, errors, rules, system access and risk, then send back which one to start with, what to map and agree first, and a scoped proposal. If a process is not ready, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};

/** /solutions/business-process-automation: hub entry for the /solutions cards, sitemap and metadata; the page renders `pillar`. */
export const businessProcessAutomation: SolutionPageContent = {
  url: '/solutions/business-process-automation',
  titleTag: TITLE,
  metaDescription: DESCRIPTION,
  primaryKeyword: 'business process automation',
  sections: {},
  relatedSolutions: [
    { slug: 'ai-workflow-automation', title: 'AI Workflow Automation', description: 'Examples of AI steps inside everyday workflows, and where rules or people are the better choice.' },
    { slug: 'invoice-automation', title: 'Invoice Automation', description: 'Supplier and customer invoices captured, matched, approved and posted, with exceptions to finance.' },
    { slug: 'document-automation', title: 'Document Automation', description: 'Generate, route and file documents from your own data and templates, with review where it counts.' },
  ],
  page: { schema: { name: 'Business Process Automation', serviceType: 'Business Process Automation' }, blocks: [] },
  pillar,
};
