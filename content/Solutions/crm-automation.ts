// content/Solutions/crm-automation.ts
// Solution hub: /solutions/crm-automation, rendered with the pillar template (`pillar` below; see
// app/solutions/[service]/page.tsx). Child pages: /solutions/crm-automation/with-<platform> and for-<industry>.
// Primary keyword: "CRM automation", with "CRM automation services" and "CRM workflow automation".
// "AI CRM software" belongs to /products/ai-sales-crm/ai-crm-software, "sales automation" to /solutions/sales-automation,
// "lead generation automation" to /solutions/lead-generation-automation, "HubSpot / GoHighLevel automation services" to
// the /platforms pages, and "<platform> CRM automation" to the with-<platform> children. Link, do not target.
// See content/seo-content/crm-automation-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/crm-automation-seo/. Diagrams: scripts/content-images/pages/crm-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or guarantees.
// Platform limits and research figures are dated and sourced in file 06; re-check them before relying on them.
import type { ServiceContent, SolutionPageContent } from '@/content/type';

const IMG = '/images/solutions/crm-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

const TITLE = 'CRM Automation Services & Workflows | Clickmasters';
const DESCRIPTION =
  'CRM automation services that capture, clean, route and follow up every record in the CRM you already use: HubSpot, Salesforce, Zoho or GoHighLevel.';

const pillar: ServiceContent = {
  slug: 'crm-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: TITLE,
  metaDescription: DESCRIPTION,
  keywords:
    'crm automation, crm automation services, crm workflow automation, automated crm, crm automation agency, crm automation consultant, crm automation examples, crm data hygiene automation, crm lead routing, crm integration and automation',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'CRM Automation Services for Records, Routing and Follow-Ups',
      subheading:
        'CRM automation is the use of rules, workflows and integrations to do routine CRM work without someone doing it by hand: creating and cleaning records, assigning owners, creating tasks, moving deals between stages, sending follow-ups and syncing data with other tools. Clickmasters builds it inside the CRM you already use.',
      stats: [
        { label: 'WHERE', value: 'HubSpot, Salesforce, Zoho, GoHighLevel, Dynamics and Airtable' },
        { label: 'WHAT', value: 'Records, routing, tasks, stages and handoffs' },
        { label: 'HOW', value: 'Native workflows first, n8n, Make or Zapier where needed' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See all solutions', link: '/solutions' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'CRM Automation at a Glance',
      content: [
        '• **What we do:** design, build and maintain the automation that keeps your CRM accurate and moving: record creation and clean-up, owner assignment, tasks, stage changes, reminders, handoffs and syncs with your other tools.\n• **Where it runs:** in the CRM you already pay for. We use its own workflow engine first, such as HubSpot workflows or Salesforce Flow, and add n8n, Make or Zapier only where the CRM cannot do the job alone.\n• **Data first:** duplicates, missing owners and unclear stages are fixed before anything is automated, so the automation does not spread bad data faster.\n• **Who stays in charge:** your team. Discounts, large deals and anything unusual pause for a person to approve.\n• **Where it fits:** one part of our [business growth automation](/services/business-growth-automation) services, alongside [sales automation](/solutions/sales-automation) and [lead generation automation](/solutions/lead-generation-automation). Start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What CRM Automation Covers, and What It Does Not',
      content: [
        'A CRM is only as useful as the data in it and the actions it triggers. Most of the work that keeps it useful is repetitive: typing in a contact from an email, checking whether they already exist, deciding who owns them, creating a follow-up task, moving a deal when a meeting is booked, reminding someone a renewal is due. CRM automation does those steps by rule, every time, and logs that it did.',
        'It helps to separate CRM automation from three things buyers often mix it up with:',
        '• **AI CRM software** is a product with AI built in. CRM automation is the work of configuring and connecting the CRM you have. If you are comparing products, see our [AI CRM software](/products/ai-sales-crm/ai-crm-software) page.\n• **Marketing automation** nurtures contacts before they are ready to talk to sales: emails, segments and campaigns. It usually runs on the same CRM data, and is covered on our [marketing automation](/solutions/marketing-automation) page.\n• **Sales automation** is the selling process itself: prospect research, outreach, call notes and proposals. CRM automation is the layer underneath that keeps every record, owner and stage right. See [sales automation](/solutions/sales-automation).',
        'In practice a CRM automation project works as a loop. Something happens (a form, an email, a meeting, a payment), the record is created or updated and cleaned, an owner and next step are set, the deal moves when the facts say it should, and other systems hear about it. Every step is written back to the CRM, so reports reflect what happened rather than what someone remembered to type.',
      ],
      figure: fig(
        'crm-loop',
        'The CRM automation loop: an event such as a form, email, call, meeting or payment triggers the workflow; the record is created or updated, de-duplicated and normalised; an owner and the next task are assigned; the deal stage moves when the facts say it should; discounts, large deals and exceptions pause for a person to approve; and calendar, accounting, support and chat are synced, with every action logged back to the CRM.',
        1117,
        'One loop, one record: every step is logged in the CRM you already use.'
      ),
    },

    // ========== WHAT WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'What we automate',
      tone: 'secondary',
      heading: 'CRM Workflow Automation We Build',
      subheading:
        'Most projects start with the one or two areas where records or leads are lost today, then add the rest.',
      items: [
        {
          title: 'Record Capture and Clean-Up',
          description:
            'Forms, emails, calls and imports create or update one record, with duplicates matched on entry, phone numbers and names normalised, and the source stored.',
          icon: 'Database',
          link: '/products/ai-sales-crm/ai-crm-software',
        },
        {
          title: 'Owner Assignment and Routing',
          description:
            'New leads and accounts assigned by territory, product, size or round robin, repeat enquiries sent to the existing owner, and an alert when nobody acts in time.',
          icon: 'GitBranch',
          link: '/solutions/lead-generation-automation',
        },
        {
          title: 'Tasks, Stages and Reminders',
          description:
            'A booked meeting, sent proposal or signed contract moves the deal and creates the next task, so pipeline stages match reality and stalled deals are flagged.',
          icon: 'CalendarCheck',
          link: '/solutions/sales-automation',
        },
        {
          title: 'Handoffs After the Sale',
          description:
            'Closed-won deals start onboarding, notify delivery and pass billing details to finance, so nothing is retyped between sales and operations.',
          icon: 'Target',
          link: '/solutions/invoice-automation',
        },
        {
          title: 'Activity Logging and AI Notes',
          description:
            'Emails, calls and meetings logged to the right record, with AI summaries of calls and inbound emails turned into fields a rep can check.',
          icon: 'MessageSquare',
          link: '/products/ai-sales-crm/ai-sales-assistant',
        },
        {
          title: 'Syncs and Reporting',
          description:
            'Two-way syncs with calendar, accounting, support and spreadsheets, plus scheduled digests of stale deals, missing owners and data gaps.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
      ],
    },

    // ========== EXAMPLES TABLE ==========
    {
      type: 'grid',
      eyebrow: 'Examples',
      tone: 'ink',
      heading: 'CRM Automation Examples: Trigger, Action and Where It Runs',
      subheading:
        'Common requests from our audits, and whether the CRM can usually do them on its own or needs a workflow tool alongside it.',
      columns: ['Trigger', 'Automated action', 'Where it usually runs'],
      items: [
        {
          title: 'Web form or ad lead submitted',
          columns: ['Match to an existing contact or create one, store source and campaign, assign an owner', 'Native CRM workflow'],
        },
        {
          title: 'Lead not contacted within your target time',
          columns: ['Remind the owner, then reassign or alert the sales manager', 'Native CRM workflow'],
        },
        {
          title: 'Meeting booked or proposal sent',
          columns: ['Move the deal stage, create the next task with a due date', 'Native, with calendar or document tool connection'],
        },
        {
          title: 'Deal marked closed-won',
          columns: ['Create the onboarding project, notify delivery, send billing details to accounting', 'Native plus [n8n, Make or Zapier](/blog/n8n-vs-zapier-vs-make) for the other systems'],
        },
        {
          title: 'Inbound email or call',
          columns: ['Log it to the right record; AI summary and extracted fields for a rep to check', 'Native logging plus an AI step'],
        },
        {
          title: 'Nightly or weekly schedule',
          columns: ['Find duplicates, records with no owner or next step, and deals with no activity; send a digest', 'Native where available, otherwise a workflow tool'],
        },
        {
          title: 'Renewal or contract end date approaching',
          columns: ['Create a renewal deal and task for the account owner ahead of time', 'Native CRM workflow'],
        },
      ],
    },

    // ========== NATIVE VS MIDDLEWARE ==========
    {
      type: 'grid',
      eyebrow: 'Native or middleware',
      tone: 'paper',
      heading: 'Native CRM Workflows or n8n, Make and Zapier? CRM by CRM',
      subheading:
        'Our rule: use the automation built into your CRM first, because it is supported by the vendor and visible to your admins. Add a workflow tool only for what the CRM cannot reach. Plan limits below are as published in December 2026.',
      columns: ['CRM', 'Native automation', 'Limits worth knowing', 'When we add a workflow tool'],
      items: [
        {
          title: 'HubSpot',
          columns: [
            'Workflows, on Professional and Enterprise plans',
            'Up to 300 workflows on Marketing, Sales or Service Hub Professional and 1,000 on Enterprise. AI actions in workflows use HubSpot Credits',
            'Systems without a HubSpot app, complex two-way syncs, or when the workflow cap is close. See [HubSpot CRM automation](/platforms/hubspot-automation-services)',
          ],
        },
        {
          title: 'Salesforce',
          columns: [
            'Flow. Workflow Rules and Process Builder are no longer supported since the end of 2025',
            'API allowances depend on edition and licences. Old rules and new flows on the same object can conflict',
            'Connections to tools outside Salesforce. See Salesforce CRM automation',
          ],
        },
        {
          title: 'Zoho CRM',
          columns: [
            'Workflow rules, Blueprint and custom functions',
            'Rules per module are capped by edition, for example 30 on Standard and 80 on Professional',
            'Cross-app syncs outside the Zoho suite',
          ],
        },
        {
          title: 'Microsoft Dynamics 365',
          columns: [
            'Power Automate with Dataverse triggers',
            'Flows run on Power Platform licensing and connector tiers',
            'Rarely: Power Automate already reaches most Microsoft and many third-party apps',
          ],
        },
        {
          title: 'GoHighLevel',
          columns: [
            'Workflows inside each sub-account',
            'Strong for messaging and booking; less suited to complex data logic',
            'Syncs with accounting or delivery tools. See [GoHighLevel automation](/platforms/gohighlevel-automation-services)',
          ],
        },
        {
          title: 'Airtable as a CRM',
          columns: [
            'Automations with triggers, actions and scripts',
            'Run limits depend on the plan',
            'Email, calendar and phone integrations. See [Airtable CRM automation](/platforms/airtable-automation-services)',
          ],
        },
      ],
    },

    // ========== WORKFLOW TOOLS ==========
    {
      type: 'text',
      eyebrow: 'Workflow tools',
      tone: 'secondary',
      heading: 'How n8n, Make and Zapier Fit Around Your CRM',
      content: [
        'When the CRM cannot do a step on its own, a workflow tool connects it to everything else. The three we use most charge in different ways, which matters once volumes grow. As of December 2026, Zapier counts a task each time it completes an action step, Make counts credits, with most actions using one credit, and n8n counts executions, where one run of a whole workflow is one execution however many steps it has. n8n can also be self-hosted.',
        'The choice depends on your volumes, who will maintain the workflows and where your data may live. Our [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make) guide compares them in detail, and we build on all three: see [n8n automation](/platforms/n8n-automation-services), [Make automation](/platforms/make-automation-services) and [Zapier automation](/platforms/zapier-automation-services). Whatever we use, the workflows run in accounts you own, so you are not locked into us.',
        'AI belongs in a CRM workflow only where a rule cannot do the job: reading a free-text email to decide what it is about, summarising a call, pulling fields out of a document, or suggesting the next step. Both big CRM vendors now sell AI agents inside their platforms, HubSpot under the Breeze name and Salesforce as Agentforce. We use them when you already pay for them and they fit, and keep plain rules for everything else, because rules are cheaper, faster and easier to check. For where an AI agent fits compared with fixed workflow steps, see [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).',
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: A B2B Services Firm With Six Reps on HubSpot',
      content: [
        'Take a business services firm with six salespeople on HubSpot Sales Hub Professional. Leads come from the website, a partner referral form and inbound email. Each rep types in their own leads, the same company often appears three times, and nobody is sure which deals are still alive.',
        '1. **Capture:** every form and inbound email creates or updates one contact and company, matched on email domain and company name, with the source and campaign stored.\n2. **Route:** companies in existing accounts go to the account owner; new ones are assigned by region, then round robin within the region.\n3. **Escalate:** if a new lead has no logged call or email within the firm\'s target time, the owner is reminded, then the sales manager is alerted.\n4. **Move stages:** a booked meeting moves the deal to "Meeting booked"; a sent proposal moves it on and creates a follow-up task.\n5. **Approve:** discounts above the firm\'s threshold pause for the sales manager\'s approval before the quote goes out.\n6. **Hand off:** closed-won creates an onboarding project, notifies delivery and sends billing details to the accounting system through a workflow tool.\n7. **Report:** every Monday the manager gets a digest of deals with no activity, contacts with no owner and new duplicates found.',
        'Reps stop retyping and chasing, and the manager reviews a pipeline that matches reality. For the platform side, see HubSpot CRM automation and our [HubSpot automation services](/platforms/hubspot-automation-services). The same pattern suits [professional services](/industries/ai-automation-for-professional-services), [SaaS](/industries/ai-automation-for-saas) and [real estate](/industries/ai-automation-for-real-estate) teams. This example is an illustration, not a client case.',
      ],
    },

    // ========== DATA QUALITY ==========
    {
      type: 'text',
      eyebrow: 'Data quality',
      tone: 'paper',
      heading: 'Why CRM Automation Starts With Clean Data',
      content: [
        'Automation repeats whatever is in the CRM. If the same company exists three times, a routing rule will hand it to three reps; if half the records have no owner, reminders go nowhere. That is why the first phase of our CRM work is a data review, not a build.',
        'The problem is common. In Validity\'s The State of CRM Data Management in 2025, a survey of 602 CRM users published in mid-2025, 76% said less than half of their CRM data was accurate and complete, and 37% reported losing revenue as a direct result of poor data quality. Salesforce\'s State of Sales report, published in February 2026, found that sellers spend 40% of their time actually selling, with the rest going to other work, including admin.',
        'You will see sharper claims quoted everywhere, such as "CRM data decays 30% a year". We could not trace that figure to any primary study, so we do not use it. What matters is your own data: in the audit we count duplicates, records without an owner or next step, and stages nobody uses, and that baseline is what the automation is judged against after launch.',
        'Clean-up uses the same rules the automation will enforce afterwards: how duplicates are matched and merged, which fields are required at each stage, and how names, phone numbers and countries are written. Done once by hand and then never again is the usual pattern; done once and then enforced by rule is the point of CRM automation.',
      ],
    },

    // ========== READINESS ==========
    {
      type: 'text',
      eyebrow: 'Are you ready?',
      tone: 'secondary',
      heading: 'Is Your CRM Ready to Automate? Five Questions',
      content: [
        'Automating an unclear process makes the confusion faster. We ask these questions in the audit, in this order, before recommending anything. The first two stop more projects than the rest.',
        'If you are not sure about the platform itself, our [AI strategy and advisory](/services/ai-strategy-advisory) work covers tool choice and process design your own team can then build.',
      ],
      figure: fig(
        'readiness-questions',
        'Five questions before automating a CRM: if the team does not agree what each pipeline stage means, define the stages first; if the CRM is full of duplicates and records without owners, clean it up first; if fewer than a handful of new records arrive each week, keep the process manual for now; if nobody owns the CRM and its rules, name an owner first; and if the CRM is about to be replaced, automate after the move, not before.',
        1321
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How We Build CRM Automation: Six Phases, Each With a Gate',
      content: [
        'CRM automation follows the same published process as all our work, from audit to production. Two things matter most here. Before building, we list every workflow already running in your CRM and connected tools, because new automation that fights old automation is the most common cause of strange records. And before go-live, test records travel every route, including duplicates, missing fields, reassignments and a rep leaving the company.',
        'How long each phase takes depends on the number of workflows and connected systems, the state of your data and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a CRM automation project with the gate after each: discovery (existing workflows, data quality and lost records mapped), strategy and design (you approve the stages, fields, routing rules and approvals), development (built in a sandbox or test pipeline), testing through every route including duplicates, missing fields and reassignment (sales operations signs off), deployment in stages with alerts on, and monitoring of failed runs, duplicates and records without owners.',
        1163
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for Your CRM',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We list existing workflows and integrations, measure duplicates and records without owners, and find where leads and tasks are lost',
            'Agreement on the first workflows to fix and how success is measured',
          ],
        },
        {
          title: '2. Strategy and design',
          columns: [
            'We define stages, required fields, matching and merge rules, routing, approvals and the alerts for each workflow',
            'Your sales or operations lead approves the design in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build in a sandbox or test pipeline where the CRM offers one, in your accounts, with every workflow named and documented',
            'Working workflows on test records',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Test records through every route: duplicates, missing fields, unknown regions, reassignments, failed syncs and a rep who leaves',
            'Sales operations signs off on routing and data rules',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Live in stages, with old workflows switched off as new ones replace them, and error alerts going to a named person',
            'A named CRM owner on your side and a handover document',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review failed runs, duplicates, unowned records and stalled deals, and adjust rules as your process changes. Scope and terms are agreed per project',
            'Regular review and the next workflows',
          ],
        },
      ],
    },

    // ========== HANDOVER ==========
    {
      type: 'text',
      eyebrow: 'Handover',
      tone: 'paper',
      heading: 'What You Get at Handover, So the Automation Outlives the Project',
      content: [
        'CRM automation usually fails quietly after the person who built it leaves: a webhook is archived, a password tied to a contractor\'s account expires, and leads stop arriving with no error anyone sees. We design for the day we are not there:',
        '• **A record of every workflow:** what it does, what triggers it, which fields it changes, what else depends on it and what breaks if it stops.\n• **Credentials on your accounts:** connections run on service accounts your business owns, never on a personal login of ours.\n• **Clear names:** every workflow named by object and purpose, so your admin can find it in a list of hundreds.\n• **Error alerts:** a failed run reaches a named person on your side, not a mailbox nobody reads.\n• **A short runbook:** how to pause a workflow, re-run a failed record and add a new rep to routing.',
        'You can then run it yourselves, ask us to keep improving it, or hand it to another partner. For integration work beyond the CRM, see [data and integration](/services/data-and-integration).',
      ],
    },

    // ========== RISK & COMPLIANCE ==========
    {
      type: 'text',
      eyebrow: 'Data & compliance',
      tone: 'secondary',
      heading: 'Personal Data, Consent and Automated Decisions in Your CRM',
      content: [
        'A CRM is a database of people, so automating it touches data protection and marketing rules. These are the ones that shape a sensible build:',
        '• **Accuracy and retention.** Article 5(1) of the GDPR requires personal data to be accurate and kept up to date, and kept no longer than necessary. Duplicate merging, field validation and scheduled clean-up of stale records support both.\n• **Automated decisions.** Under Article 22 of the GDPR, people have the right not to be subject to a decision based solely on automated processing that significantly affects them. Routing a lead rarely reaches that bar, but automated pricing or eligibility decisions can, so a person can review and override them.\n• **Email opt-outs.** The US FTC states that the CAN-SPAM Act makes no exception for business-to-business email, and opt-out requests must be honoured within 10 business days. We sync unsubscribes across every tool that sends.\n• **Texts and calls.** US consent rules under the TCPA still apply to automated texts and calls. The FCC\'s stricter one-to-one consent rule was struck down by a federal appeals court in January 2025 before it took effect, but consent records still need to be stored on the contact.\n• **UK and EU changes.** In the UK, the [Data (Use and Access) Act 2025](https://www.legislation.gov.uk/ukpga/2025/18/contents) amended UK data protection law, with most changes in force since February 2026. In the EU, the AI Act\'s high-risk obligations for Annex III systems now apply from 2 December 2027 after the 2026 amendments.\n• **Access.** Automation runs with the permissions it is given, so each connection gets only the objects and fields it needs, and changes are logged.',
        'Regulatory details above are correct as of December 2026 and vary by country and state, so check them again before you rely on them. Compliance depends on your markets and setup and is confirmed for your project. We do not provide legal advice.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'ink',
      heading: 'After Launch: How to Tell If Your CRM Automation Is Working',
      content: [
        'Teams, products and territories change, and every change can break a rule. These are the measures we review with clients, because each one points to a specific fix:',
        '• **Failed runs:** errors and retries by workflow. One failing workflow is a bug; many failing at once is usually an expired connection or an API limit.\n• **Duplicates created:** how many new duplicates appear each week, and from which source.\n• **Unowned records:** contacts and deals with no owner or no next step.\n• **Time to first action:** how long new leads wait before their owner logs a call or email, by source.\n• **Stalled deals:** deals with no activity past your threshold, by stage and owner.\n• **Workflow count:** how many workflows are active, and which have not run in months and can be retired.',
        'Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. You pay your CRM and workflow tool providers directly.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'paper',
      heading: 'Three Common CRM Automation Mistakes and How to Avoid Them',
      subheading: 'These are the reasons CRM automation gets switched off, or quietly worked around by the team.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Workflow sprawl',
          columns: [
            'Hundreds of workflows nobody owns, two of them editing the same field, and records that change for no visible reason',
            'One owner, clear names, a record of every workflow, and a review that retires what no longer runs',
          ],
        },
        {
          title: 'Automating dirty data',
          columns: [
            'Duplicates get routed to several reps, customers get the same email twice and reports stop being trusted',
            'Clean up first, then enforce matching and required fields by rule on every new record',
          ],
        },
        {
          title: 'Silent failures',
          columns: [
            'A connection expires or hits an API limit, and leads stop arriving with no error anyone sees',
            'Error alerts to a named person, retries with back-off, credentials on accounts you own and a weekly failed-run check',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common CRM automation mistakes: workflow sprawl, avoided with one owner, clear names, a record of every workflow and regular retirement of unused ones; automating dirty data, avoided by cleaning up first and enforcing matching and required fields by rule; and silent failures, avoided with error alerts to a named person, retries, credentials on client-owned accounts and a weekly failed-run check.',
        1011
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'What CRM Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one project is a routing rule and a reminder, and another is a clean-up of years of data plus syncs with five other systems. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. CRM, workflow tool and AI subscriptions are paid by you directly to each provider, so there is no mark-up hidden in a licence.',
        'What moves the cost:',
        '• **State of the data.** Duplicates, missing owners and unused fields take time to fix before anything is built.\n• **Existing automation.** Old workflows that must be documented, merged or retired, such as Salesforce Workflow Rules still in place.\n• **Number of connected systems.** Each calendar, accounting, support or messaging tool adds connections and tests.\n• **Your CRM plan.** If the plan lacks workflows, some logic has to live in a workflow tool, or the plan needs upgrading.\n• **AI steps.** Summaries, classification and extraction need prompts, review rules and AI usage costs.\n• **Approvals and permissions.** Complex approval chains and field-level access add design and testing.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at your CRM, your existing workflows and where records are lost, tell you what to automate first and what to leave alone, and give you a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on CRM Automation',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of your CRM, existing workflows and data quality, with a plain answer on what to automate first',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'CRM clean-up and workflow audit',
          columns: [
            'Duplicates merged, owners and stages fixed, and every existing workflow documented, merged or retired',
            'CRMs that have grown messy over years of changes',
          ],
        },
        {
          title: 'Focused build',
          columns: [
            'One area automated end to end, such as routing and follow-up or the closed-won handoff',
            'Teams that want proof before going further',
          ],
        },
        {
          title: 'Full CRM automation',
          columns: [
            'Capture, clean-up, routing, stages, handoffs, syncs and reporting across the CRM and connected tools',
            'Teams with several lead sources, salespeople and systems',
          ],
        },
        {
          title: 'Ongoing improvement',
          columns: [
            'Regular review of the measures above, with changes as your team, products and territories change',
            'Businesses whose process changes often',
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
        'We would rather say no early than build automation your team works around. We are probably not the right partner if:',
        '• **You are choosing or replacing a CRM right now.** Automate after the move. We can help you decide, but we are not a CRM reseller and do not run large data migrations between CRMs.\n• **Nobody will own the CRM.** Automation needs someone on your side who decides how stages and fields work.\n• **You have only a few new records a week.** A tidy manual routine is cheaper; come back when volume grows.\n• **You want contact data bought or scraped into the CRM.** We automate the records you collect with consent. For handling inbound leads, see [AI lead generation services](/services/ai-lead-generation).\n• **You need a custom CRM built from scratch.** We work inside existing CRMs; for bespoke software see [custom AI development](/services/custom-ai-development).',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'DIY, a Freelancer, Your CRM Vendor or Clickmasters',
      subheading: 'Four common routes to CRM automation, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Build it yourself in the CRM',
          columns: [
            'Lowest cash cost. Workflows may already be in your plan, and your admin knows the business',
            'Time few teams have. Without naming, records and alerts, workflows pile up and conflict',
          ],
        },
        {
          title: 'Hire a freelancer',
          columns: [
            'Quick to start for a single workflow or integration',
            'Often fixes one problem at a time. Ask who owns the credentials and what is documented when they leave',
          ],
        },
        {
          title: 'Your CRM vendor or a certified partner',
          columns: [
            'Deep knowledge of one platform and its newest features',
            'Usually focused on that platform alone; connections to other tools may be out of scope',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Data clean-up, native workflows and connections to your other tools in one design, in accounts you own, with handover built in',
            'Costs more up front than a single workflow fix. Needs time from your CRM owner to agree stages and rules',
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
        '• **CRM automation by platform:** HubSpot, Salesforce and [Airtable](/platforms/airtable-automation-services).\n• **The wider service:** [business growth automation](/services/business-growth-automation) and [AI workflow automation services](/services/ai-workflow-automation).\n• **Next to CRM automation:** [sales automation](/solutions/sales-automation), [lead generation automation](/solutions/lead-generation-automation), [marketing automation](/solutions/marketing-automation), [appointment booking automation](/solutions/appointment-booking-automation) and [customer support automation](/solutions/customer-support-automation).\n• **Software:** [AI CRM software](/products/ai-sales-crm/ai-crm-software), [AI lead management software](/products/ai-sales-crm/ai-lead-management-software) and the [AI sales CRM](/products/ai-sales-crm) range.\n• **Platforms and guides:** [HubSpot automation services](/platforms/hubspot-automation-services), [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make), [connecting your CRM to an ERP](/blog/crm-erp-integration), [sales automation vs marketing automation](/blog/sales-automation-vs-marketing-automation), [CRM data quality automation](/blog/crm-data-quality-automation), [B2B lead routing](/blog/b2b-lead-routing), [getting trade show scans into your CRM](/blog/trade-show-lead-follow-up-automation) and the [AI receptionist case study](/case-studies/ai-receptionist-lead-response-automation).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'CRM Automation FAQs',
      items: [
        {
          title: 'What is CRM automation?',
          description:
            'CRM automation uses rules, workflows and integrations to do routine CRM work without someone doing it by hand. Typical examples are creating and de-duplicating records, assigning owners, creating follow-up tasks, moving deals between stages, sending reminders and syncing data with calendar, accounting and support tools. Every action is logged on the record, so the CRM stays accurate.',
        },
        {
          title: 'What CRM tasks can be automated?',
          description:
            'Most repeatable ones: record creation from forms and emails, duplicate matching, owner assignment, alerts when a lead waits too long, tasks after meetings and proposals, stage changes, renewal reminders, closed-won handoffs to delivery and finance, activity logging and weekly data-quality digests. Decisions about discounts, large deals and unusual cases are better kept with a person.',
        },
        {
          title: 'Can you automate our CRM without changing to a new one?',
          description:
            'Yes, and that is how we work. We build inside the CRM you already use, such as HubSpot, Salesforce, Zoho, GoHighLevel, Dynamics 365 or Airtable, using its own workflows first. A new CRM is only worth it if the current one cannot support your process, and in that case we automate after the move, not before.',
        },
        {
          title: 'Should automation live in the CRM or in n8n, Make or Zapier?',
          description:
            'In the CRM first, because native workflows are supported by the vendor and visible to your admins. A workflow tool is added for systems the CRM cannot reach, complex two-way syncs, or when you are close to your plan\'s workflow limit. Each tool charges differently: Zapier by task, Make by credit and n8n by execution.',
        },
        {
          title: 'How do you stop duplicate contacts in the CRM?',
          description:
            'In two steps. First a clean-up: duplicates are found by email, domain, phone and name, reviewed and merged with the right owner kept. Then prevention: every form, import and integration checks for an existing record before creating one, and a scheduled job reports any new duplicates so the source can be fixed.',
        },
        {
          title: 'Is CRM automation worth it for a small business?',
          description:
            'Often, once more than a handful of new leads or customers arrive each week and more than one person works in the CRM. Owner assignment, follow-up reminders and a clean handoff after the sale are usually the first wins. With very low volume, a written routine is cheaper, and we will say so in the audit.',
        },
        {
          title: 'How is CRM automation different from marketing automation?',
          description:
            'Marketing automation nurtures contacts before they are ready to buy, with emails, segments and campaigns. CRM automation keeps the records, owners, tasks and stages right across the whole customer lifecycle, including after the sale. They share the same data, so we design them together when a business needs both.',
        },
        {
          title: 'Can AI automate our CRM?',
          description:
            'AI helps with the steps a rule cannot do: summarising calls, reading free-text emails, extracting fields from documents and suggesting next steps. The rest is better done with plain rules, which are cheaper and easier to check. HubSpot Breeze and Salesforce Agentforce add AI agents inside those CRMs, and we use them where you already pay for them.',
        },
        {
          title: 'Who owns the automations when the project ends?',
          description:
            'The workflows run in your CRM and in workflow tool accounts your business owns, on credentials that are not tied to anyone at Clickmasters. At handover you get a record of every workflow, error alerts going to a named person on your side and a short runbook, so your team or another partner can maintain them.',
        },
        {
          title: 'How do you stop CRM automations from failing silently?',
          description:
            'Every workflow that connects to another system sends errors to a named person, retries temporary failures and stops safely instead of creating half a record. We also review failed runs, new duplicates and unowned records on a schedule, because a quiet failure usually shows up there first.',
        },
        {
          title: 'How much does CRM automation cost?',
          description:
            'It depends on the state of your data, how much existing automation must be cleaned up, the number of connected systems, your CRM plan and any AI steps. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit, and software subscriptions are paid by you directly.',
        },
        {
          title: 'How long does a CRM automation project take?',
          description:
            'It depends on the number of workflows and connected systems, how much data needs cleaning and how quickly access is granted. A focused build such as routing and follow-up is much quicker than a full clean-up with several integrations. We go live in stages, and the timeline is agreed in your proposal.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Out What Your CRM Should Be Doing on Its Own',
      subheading:
        'Book a free automation audit. We review your CRM, the workflows already running and where records and leads are lost, then send back what to fix first, what to automate and what to leave alone, with a scoped proposal. If automation is not worth it yet, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};

/** /solutions/crm-automation: hub entry for the /solutions cards, sitemap and metadata; the page renders `pillar`. */
export const crmAutomation: SolutionPageContent = {
  url: '/solutions/crm-automation',
  titleTag: TITLE,
  metaDescription: DESCRIPTION,
  primaryKeyword: 'crm automation',
  sections: {},
  relatedSolutions: [
    { title: 'Sales Automation', slug: 'sales-automation', description: 'Enrich, follow up, and log automatically so reps can sell.' },
    { title: 'Lead Generation Automation', slug: 'lead-generation-automation', description: 'Automation that captures, qualifies, and routes leads automatically.' },
    { title: 'Marketing Automation', slug: 'marketing-automation', description: 'Automated nurturing, segmentation, and campaign workflows connected to your CRM.' },
  ],
  page: { schema: { name: 'CRM Automation', serviceType: 'CRM Automation' }, blocks: [] },
  pillar,
};
