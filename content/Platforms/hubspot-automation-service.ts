// content/Platforms/hubspot-automation-service.ts
// Platform page: /platforms/hubspot-automation-services (route app/platforms/[slug]/page.tsx, pillar template).
// Primary keyword: "hubspot automation services", with "hubspot automation consultant", "hubspot workflow experts",
// "hubspot automation agency" and "hubspot workflow audit". The /solutions/*/with-hubspot pages keep their
// job-specific terms (hubspot workflow automation with AI, hubspot CRM automation, hubspot marketing automation,
// hubspot sales automation, hubspot lead generation system); the generic hubs (/solutions/crm-automation,
// /solutions/marketing-automation, /solutions/sales-automation) keep the generic terms. Link to them; do not
// target them. See seo-content/hubspot-automation-seo/05.
// Source package: seo-content/hubspot-automation-seo/. Diagrams: scripts/content-images/pages/hubspot-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results,
// partner tiers or certifications. HubSpot facts are dated and sourced in file 06; HubSpot changes its
// tiers, limits and pricing often, so re-check them before relying on them.
import { ServiceContent } from '../type';

const IMG = '/images/platforms/hubspot-automation-services';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const hubspotAutomationService: ServiceContent = {
  slug: 'hubspot-automation-services',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'HubSpot Automation Services & Consultants | Clickmasters',
  metaDescription:
    'HubSpot automation services: consultants who audit, fix and build HubSpot workflows, lifecycle stages, routing and integrations inside your own portal.',
  keywords:
    'hubspot automation services, hubspot automation consultant, hubspot workflow experts, hubspot automation agency, hubspot workflow audit, hubspot workflow cleanup, hubspot consultant, hubspot custom code actions, hubspot integrations',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'HubSpot Automation Services: Portals Audited, Fixed and Automated by HubSpot Consultants',
      subheading:
        'Most HubSpot portals do not lack workflows. They have too many: built by different people over several years, overlapping, re-enrolling records nobody expected, and setting lifecycle stages in ways no one can explain. Our HubSpot automation services start with what is already in your portal. We audit it, fix what is broken or risky, then build the routing, hand-offs, data rules and integrations your teams actually need, within the limits of the HubSpot editions you pay for.',
      stats: [
        { label: 'AUDIT', value: 'Workflows, properties, lifecycle stages and integrations' },
        { label: 'BUILD', value: 'Routing, hand-offs, data rules, custom code and webhooks' },
        { label: 'CONNECT', value: 'HubSpot joined to your other systems, one source per field' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See CRM Automation Examples', link: '/solutions/crm-automation' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'Our HubSpot Automation Services at a Glance',
      content: [
        '• **What we do:** audit, clean up, design and build HubSpot workflows, lifecycle and lead status rules, routing, data quality automation and integrations, in your own portal.\n• **Typical work:** portal audits, lead and ticket routing, sales hand-offs, lifecycle stage rules, data clean-up workflows, custom code actions and webhooks, and syncing HubSpot with finance, support or product systems.\n• **What decides what is possible:** your HubSpot editions. Starter, Professional and Enterprise, and Data Hub on top, unlock very different automation. We design for what you have and tell you plainly when an upgrade or another tool is the better answer.\n• **How we keep it reliable:** one named owner per workflow, enrollment and re-enrollment rules written down, one source of truth for each field, and failures that reach a person.\n• **When we suggest something else:** if the work runs mostly outside HubSpot, [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services) may fit better, and we say so in the [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT A CONSULTANT DOES ==========
    {
      type: 'text',
      eyebrow: 'What we do',
      tone: 'paper',
      heading: 'What a HubSpot Automation Consultant Does That a Quick Workflow Does Not',
      content: [
        'A HubSpot workflow is simple to describe: records that meet the enrollment triggers enter it, then move through delays, branches and actions such as setting a property, creating a task, rotating an owner or sending an internal notification. Building one takes minutes. The trouble comes later, when twenty workflows touch the same properties and nobody remembers why a contact jumped to Customer or why a deal owner changed overnight.',
        'A HubSpot consultant earns their fee on the parts a quick build skips:',
        '• **The whole portal, not one workflow.** Before building, we check which existing workflows already touch the same records and properties, so a new workflow does not fight an old one.\n• **Enrollment rules written down.** Who enters, who can re-enter, and who should leave. HubSpot turns re-enrollment off by default, and switching it on without unenrollment rules is a common cause of loops and duplicate tasks.\n• **One meaning per property.** Lifecycle stage, lead status and deal stage each answer a different question. We agree what each one means before automating changes to it.\n• **A source of truth for every synced field.** When HubSpot is connected to finance, support or product systems, each field is owned by one system and the others read from it.\n• **Failures that reach a person.** Workflow errors, failed webhooks and integration sync errors are checked on a schedule and sent to a named owner, not left in a log.',
        'If you want to understand CRM automation in general rather than hire help with HubSpot, start with [CRM automation](/solutions/crm-automation). For specific jobs in HubSpot, see [HubSpot CRM automation](/solutions/crm-automation/with-hubspot), [HubSpot marketing automation](/solutions/marketing-automation/with-hubspot), [HubSpot sales automation](/solutions/sales-automation/with-hubspot), [HubSpot lead generation](/solutions/lead-generation-automation/with-hubspot) and [HubSpot workflow automation with AI](/solutions/ai-workflow-automation/with-hubspot).',
      ],
      figure: fig(
        'portal-anatomy',
        'Anatomy of a well-run HubSpot automation setup: enrollment triggers decide which records enter; re-enrollment and unenrollment rules decide who can re-enter and who leaves; branches route each record; actions set properties, create tasks, rotate owners and notify; custom code and webhooks reach other systems on Data Hub Professional or Enterprise. Around the workflows: lifecycle stage, lead status and deal stage each have one agreed meaning; each synced field has one source of truth; each workflow has a named owner and a written purpose; errors and sync failures reach a person; and changes are tested on a few records before they go live.',
        1269,
        'The parts of a HubSpot setup we build and check. Workflows are only half of it.'
      ),
    },

    // ========== WHAT WE BUILD ==========
    {
      type: 'features',
      eyebrow: 'What we build',
      tone: 'secondary',
      heading: 'HubSpot Automations We Build Most Often',
      subheading:
        'Starting points, not packages. Each one is scoped to your editions, data and process during discovery.',
      items: [
        {
          title: 'Lead and Ticket Routing',
          description:
            'New leads, demo requests and tickets assigned by territory, product, language or round robin, with a fallback when the owner is away and an alert if nobody picks it up.',
          icon: 'Users',
          link: '/solutions/lead-generation-automation/with-hubspot',
        },
        {
          title: 'Lifecycle and Lead Status Rules',
          description:
            'Clear rules for when a record becomes a lead, a marketing or sales qualified lead, an opportunity or a customer, applied the same way by every form, import and integration.',
          icon: 'Target',
          link: '/solutions/crm-automation/with-hubspot',
        },
        {
          title: 'Sales Hand-offs',
          description:
            'Deals created at the right moment, tasks set for the owner, and the context from marketing and earlier conversations attached, so nobody starts a call cold.',
          icon: 'UserCheck',
          link: '/solutions/sales-automation/with-hubspot',
        },
        {
          title: 'Data Quality Workflows',
          description:
            'Formatting, standard values, missing-field checks and duplicate prevention, so reports, lists and routing work from clean data.',
          icon: 'Database',
          link: '/solutions/crm-automation',
        },
        {
          title: 'Custom Code and Webhooks',
          description:
            'Steps that HubSpot\'s standard actions cannot do, such as calling another system, calculating a value or checking a record elsewhere, on Data Hub Professional or Enterprise.',
          icon: 'Code',
          link: '/services/data-and-integration',
        },
        {
          title: 'HubSpot Connected to Other Systems',
          description:
            'HubSpot kept in step with finance, support, booking or product systems through native integrations, Data Hub sync, an automation platform or a custom app.',
          icon: 'Plug',
          link: '/services/data-and-integration',
        },
      ],
    },

    // ========== WHAT EACH EDITION CAN DO ==========
    {
      type: 'grid',
      eyebrow: 'Editions',
      tone: 'paper',
      heading: 'What HubSpot Workflows Can Do on Each Edition',
      subheading:
        'Based on HubSpot\'s knowledge base and product catalog, checked December 2026. Limits change, so we confirm them against your account during the audit.',
      columns: ['Edition', 'What you can automate', 'What to watch for'],
      items: [
        {
          title: 'Starter',
          columns: [
            'Simple automation for common jobs, such as form follow-up and basic record updates, rather than the full workflow builder',
            'Branching, complex enrollment and most data actions are not available. Teams often outgrow it before they notice',
          ],
        },
        {
          title: 'Professional (Marketing, Sales, Service)',
          columns: [
            'The full workflow builder with branches, delays, property updates, tasks, owner rotation and internal notifications. HubSpot\'s FAQ lists up to 300 workflows',
            'Each Hub only automates its own tools. Sequence enrollment from a workflow and some objects need Enterprise',
          ],
        },
        {
          title: 'Enterprise',
          columns: [
            'Everything in Professional, more objects and actions, and a higher limit; HubSpot\'s FAQ lists up to 1,000 workflows',
            'More power means more workflows to keep track of. Ownership and naming matter even more',
          ],
        },
        {
          title: 'Data Hub Professional or Enterprise',
          columns: [
            'Custom code actions, the Send a webhook action and data quality tools added to workflows. HubSpot lists 400 or 1,100 workflows on these editions',
            'Code runs under strict limits and needs someone who can read it later. Secrets must be stored properly, never typed into code',
          ],
        },
      ],
    },

    // ========== LIFECYCLE STAGES ==========
    {
      type: 'text',
      eyebrow: 'Lifecycle stages',
      tone: 'ink',
      heading: 'Lifecycle Stages, Lead Status and Deal Stages: Getting the Backbone Right',
      content: [
        'Most HubSpot automation depends on three properties that are easy to confuse. **Lifecycle stage** says where a contact or company is in its relationship with you, from subscriber to customer. **Lead status** says what sales is doing with a lead right now, such as new, attempting to contact or connected. **Deal stage** says where a specific deal is in its pipeline. When one property is used to answer another\'s question, routing, reports and hand-offs all go wrong together.',
        'Two HubSpot behaviours catch teams out:',
        '• **Lifecycle stages normally only move forward.** According to HubSpot\'s knowledge base, a workflow that sets an earlier stage fails unless it clears the property first, and forms cannot move a record backward at all. That protects your funnel, but it means a "move back to lead" rule needs two deliberate steps.\n• **Several tools can change the same stage.** Forms, imports, integrations, deal creation and workflows can all set a lifecycle stage. If they follow different rules, the stage stops meaning anything. We list every place that sets it and make them agree.',
        'Scoring changed too. HubSpot moved scoring to a new lead scoring tool in 2025. Its staff said old score properties would stop updating on 31 August 2025 and keep their last values, and that scoring models were not migrated automatically. If workflows or lists still use an old score, they are working from a frozen number. We check for that in every audit.',
      ],
    },

    // ========== HOW HUBSPOT CHARGES ==========
    {
      type: 'text',
      eyebrow: 'Seats and credits',
      tone: 'paper',
      heading: 'How HubSpot Charges for Automation: Editions, Seats and Credits',
      content: [
        'With HubSpot, what you can automate depends mainly on the edition of each Hub you pay for, not on how many workflows run. A few other parts of the price affect automation:',
        '• **Seats.** Since March 2024, HubSpot has sold access by seat. Core seats can edit, Sales and Service seats add tools such as sequences, and view-only seats are free. Workflows that create tasks or enroll contacts in sequences need the owners to have the right seats.\n• **HubSpot Credits.** HubSpot meters AI agents and some data features in credits. It bills its Customer Agent per resolved conversation and its prospecting agent per lead researched, and custom agents use credits each time they run. HubSpot says standard workflows do not use credits under its current pricing, and unused monthly credits do not roll over.\n• **The newer seats-and-credits model.** HubSpot has also been rolling out a flexible seats-and-credits model to new customers in Europe, the Middle East and Africa. Under it, workflow actions themselves draw credits on a sliding scale. If your account is on that model, the number of workflow actions becomes part of the running cost, so we estimate it before building.\n• **Limit add-ons.** Workflow and API limits can be raised with add-ons on some editions. Before buying one, it is worth checking whether old or duplicate workflows are taking up the space.',
        'Because pricing depends on region, edition and the date your account was created, we read your current subscription during the audit rather than assuming. We do not resell HubSpot. You pay HubSpot directly.',
      ],
    },

    // ========== FEATURES WE USE ==========
    {
      type: 'grid',
      eyebrow: 'HubSpot features',
      tone: 'secondary',
      heading: 'The HubSpot Features We Use, and What to Watch For',
      subheading: 'From HubSpot\'s knowledge base and developer docs, checked December 2026.',
      columns: ['Feature', 'What it does', 'What to watch for'],
      items: [
        {
          title: 'Enrollment and re-enrollment',
          columns: [
            'Decides which records enter a workflow and whether they can enter again',
            'Re-enrollment is off by default. A record already in the workflow cannot re-enter, and manual unenrollment does not stop it coming back if it meets a re-enrollment trigger',
          ],
        },
        {
          title: 'Unenrollment and suppression',
          columns: [
            'Removes records that no longer meet the criteria, reach the goal, or are on a suppression list',
            'Without it, records keep receiving actions after they stop being relevant',
          ],
        },
        {
          title: 'Custom code actions',
          columns: [
            'Runs JavaScript, or Python in beta, inside a workflow on Data Hub Professional or Enterprise',
            'HubSpot\'s docs give a 20-second time limit and 128 MB of memory per run. Long jobs belong in another tool',
          ],
        },
        {
          title: 'Send a webhook',
          columns: [
            'Sends record data to another system from any workflow type, on Data Hub Professional or Enterprise',
            'The receiving system must handle retries and duplicates. Authentication should use a stored secret or a request signature',
          ],
        },
        {
          title: 'Sequences',
          columns: [
            'Timed one-to-one sales emails and tasks, on Sales or Service Hub Professional and above',
            'Enrolling contacts from a workflow is an Enterprise action, and each enrolling user needs a Sales or Service seat',
          ],
        },
        {
          title: 'Workflow history and restore',
          columns: [
            'Action logs and enrollment history show what each workflow did to each record',
            'Logs are kept for a limited time, and HubSpot lets you restore workflow property changes only from the last 14 days. Mistakes need catching quickly',
          ],
        },
        {
          title: 'Agent Hub workflows and AI agents',
          columns: [
            'Newer workflows that can run on a schedule or on demand and include AI actions or agents, in public beta in late 2026',
            'Agents use credits and can be wrong. HubSpot itself advises starting with human approval turned on',
          ],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: Untangling Lead Routing in a Five-Year-Old HubSpot Portal',
      content: [
        'An illustration, not a client case. A business software company with eight sales reps and two marketers has used HubSpot Marketing and Sales Hub Professional for five years. Demo requests sometimes go to a rep who has left, some leads get two follow-up tasks, and the monthly report shows more customers than finance does.',
        '• **Audit.** The portal has 140 active workflows. Eleven set lifecycle stage. Three assign owners to demo requests, each with slightly different rules. Two have re-enrollment switched on with no unenrollment, so some contacts loop. A sync with the billing system also sets lifecycle stage to Customer on any record it touches, including trial users.\n• **Agree the rules.** Marketing, sales and finance agree what each lifecycle stage means and which system can set Customer. Only the billing sync can, and only for paid accounts.\n• **Rebuild routing.** One routing workflow replaces the three: territory first, then round robin among available reps, with a fallback owner and an alert if a demo request has no activity after an agreed time.\n• **Clean up.** Duplicate and unused workflows are switched off, not deleted, and named with an owner and purpose. The loops are fixed with unenrollment rules.\n• **Test and switch over.** The new routing is tested on internal test contacts, then switched on while the old workflows are off but kept for reference.',
        'The result is fewer workflows, each with one job and one owner, and lifecycle numbers that match finance. Nothing about this needed a new tool. It needed someone to read the whole portal before adding to it.',
      ],
    },

    // ========== AUDITS ==========
    {
      type: 'text',
      eyebrow: 'Fix and take over',
      tone: 'paper',
      heading: 'HubSpot Workflow Audits: Fixing a Portal That Has Grown Messy',
      content: [
        'Many of our HubSpot projects start with a portal that already has plenty of automation. Someone built it in a hurry, the people who built it have moved on, or several agencies added to it over the years. Before building anything new, we audit what is there.',
        '• **Workflows.** Which ones are on, what they do, who owns them, and which ones overlap, loop or have not enrolled anything in months.\n• **Properties.** Duplicate or unused properties, inconsistent values, and fields filled in by several tools with different rules.\n• **Lifecycle and lead status.** Every tool that sets them, and whether the stages still mean what the team thinks they mean.\n• **Integrations and apps.** Connected apps, their permissions, what each one writes into HubSpot, and sync errors.\n• **Users and access.** Who can edit workflows, properties and integrations, and whether former staff or agencies still have access.\n• **Errors and limits.** Workflow errors, failed webhooks, API limit warnings and how close you are to the workflow limit.',
        'You receive a written report that puts risks first, then waste, then improvements. Fixes are tested on a few records before they go live, and workflows are switched off before anything is deleted.',
      ],
      figure: fig(
        'portal-audit',
        'Six checks in a HubSpot portal audit and what each one finds: workflows that overlap, loop or no longer enroll anything; duplicate properties and fields filled by several tools; lifecycle stage set by different tools with different rules; connected apps with broad permissions or sync errors; former staff or agencies who can still edit workflows; and workflow errors, failed webhooks and limits close to being reached.',
        1201,
        'What we check in every HubSpot audit. Risks first, then waste, then improvements.'
      ),
    },

    // ========== CONNECTING SYSTEMS ==========
    {
      type: 'text',
      eyebrow: 'Integrations',
      tone: 'secondary',
      heading: 'Connecting HubSpot to Your Other Systems',
      content: [
        'HubSpot rarely works alone. Orders live in an e-commerce or finance system, support in a help desk, usage in your product, bookings in a calendar tool. There are four common ways to connect them, and we choose per connection:',
        '• **Native integrations and Data Hub sync.** Quickest when HubSpot or the other vendor maintains the connection. We check exactly which fields sync, in which direction, and what happens on conflict.\n• **Workflow webhooks and custom code.** Good for short, HubSpot-triggered steps, such as notifying another system when a deal closes, on Data Hub Professional or Enterprise.\n• **An automation platform.** [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services) suit work that spans several apps, needs long-running steps or runs mostly outside HubSpot.\n• **A custom app using HubSpot\'s APIs.** For high volumes, complex data or a product that has to talk to HubSpot directly. See our [data and integration services](/services/data-and-integration).',
        'Whichever route, the same rules apply. Each field has one source of truth. Integrations use apps with only the access scopes they need, not one shared login. Volume is planned against HubSpot\'s API limits, which its developer docs set per app every 10 seconds and per account each day, rising with the edition. Requests over the limit are rejected, so integrations need to slow down and retry rather than lose data.',
      ],
    },

    // ========== DATA AND SECURITY ==========
    {
      type: 'text',
      eyebrow: 'Data and security',
      tone: 'paper',
      heading: 'Data Location, Access and Security in HubSpot',
      content: [
        'HubSpot hosts accounts in a chosen data region. Its knowledge base lists the United States, Canada, Australia and Germany, with EU accounts hosted in Germany. Its data processing agreement covers transfers under the EU-US Data Privacy Framework and standard contractual clauses. Connected apps and automation tools have their own hosting, so data leaving HubSpot is covered by their terms too.',
        'On every project we:',
        '• Give integrations their own app with only the scopes they need, and store tokens and secrets in HubSpot\'s secrets store, not in code or workflow fields.\n• Limit who can edit workflows, properties and integrations, and remove access for former staff and agencies.\n• Keep personal data out of internal notifications and task titles unless the recipient needs it.\n• Respect consent: marketing contact status, subscription types and unsubscribes are honoured by every workflow that sends or enrolls. We will not build sends to people who have not agreed to receive them.\n• Document what each workflow and integration does with personal data, so it can be included in your records of processing.',
      ],
    },

    // ========== WHEN TO USE WHAT ==========
    {
      type: 'grid',
      eyebrow: 'Choosing the tool',
      tone: 'ink',
      heading: 'When HubSpot Workflows Are the Right Tool, and When They Are Not',
      subheading:
        'HubSpot workflows are the obvious choice for work inside HubSpot. For work that spans several systems, something else may fit better.',
      columns: ['Option', 'Choose it when', 'Watch out for'],
      items: [
        {
          title: 'HubSpot workflows',
          columns: [
            'The trigger and most of the actions are in HubSpot: routing, lifecycle rules, tasks, hand-offs, data quality',
            'Edition limits. Each Hub automates only its own tools. Hard to see the whole picture once there are hundreds',
          ],
        },
        {
          title: 'Zapier',
          columns: [
            'Many small connections between HubSpot and other popular apps, built and changed by non-developers',
            'Task-based billing at volume. Shallow error handling unless designed in',
          ],
        },
        {
          title: 'Make',
          columns: [
            'Visual multi-step work with lists, line items or complex data between HubSpot and other systems',
            'Credit use grows with records processed. Needs care with error handlers',
          ],
        },
        {
          title: 'n8n',
          columns: [
            'Code, AI agents, internal systems or data that must stay on servers you control',
            'Someone has to own hosting, updates and security if it is self-hosted',
          ],
        },
        {
          title: 'A custom app on HubSpot\'s APIs',
          columns: [
            'High volume, complex sync, or your own product talking to HubSpot',
            'Development and maintenance cost. API limits and versions to track',
          ],
        },
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How We Build HubSpot Automation: Six Phases, Each With a Gate',
      content: [
        'Every project follows the same six phases. Each one ends with a gate you sign off before the next begins, so nothing goes live in your portal without your approval. Timelines are agreed in the proposal.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a HubSpot automation project with the gate after each: discovery and audit review the portal, editions and existing workflows (gate: scope agreed); design sets property meanings, enrollment rules and sources of truth (gate: you approve the design); build creates workflows, code and integrations in your portal, named and owned (gate: runs on test records); testing covers real cases, re-enrollment, errors and edge cases (gate: your team signs off); launch switches workflows on one at a time with old ones turned off but kept (gate: named owner); and monitoring checks errors, sync failures and limits.',
        1127
      ),
    },

    // ========== MISTAKES ==========
    {
      type: 'text',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three HubSpot Automation Mistakes That Break Routing and Reports',
      content: [
        'Most HubSpot automation problems we are asked to fix come from three habits. Each one is cheap to avoid and expensive to undo.',
      ],
      figure: fig(
        'failure-modes',
        'Three common HubSpot automation mistakes: adding workflows without reading the portal, so new workflows fight old ones and records loop or get duplicate tasks, avoided by auditing what already touches the same records and properties; letting every tool set lifecycle stage, so the funnel and reports stop matching reality, avoided by agreeing what each stage means and which tools may set it; and switching on re-enrollment without exit rules, so records repeat actions and receive repeated emails or tasks, avoided with unenrollment triggers, suppression lists and tests on a few records.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What HubSpot Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one project can be a single routing workflow and another a full portal audit, clean-up and integration with three other systems. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. You pay HubSpot and any other tools directly, with no mark-up.',
        'What moves the cost:',
        '• **State of the portal.** Untangling years of overlapping workflows and properties takes longer than building in a clean portal, but is usually where the value is.\n• **Editions.** What is possible natively decides whether work needs custom code, another platform or a custom app.\n• **Number of processes and teams.** Each routing rule, hand-off and team adds design, agreement and testing.\n• **Integrations.** Each connected system adds mapping, error handling and testing.\n• **AI agents and credits.** Agents add design, testing and usage costs, and need careful limits.\n• **Ongoing support.** A one-off build costs less up front than a build plus monitoring and changes.',
        'The simplest way to find out is the [free automation audit](/free-automation-audit). We look at your portal and the work your teams still do by hand, tell you what to fix or automate first, and send a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'secondary',
      heading: 'Ways to Work With Our HubSpot Consultants',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A first look at your portal and the work your teams do by hand, with a plain answer on what to fix or automate first',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'HubSpot portal audit and clean-up',
          columns: [
            'The full audit described above, a written report and the agreed fixes, starting with risks',
            'Portals built by several people or agencies, or that nobody fully understands any more',
          ],
        },
        {
          title: 'New automation build',
          columns: [
            'One process designed, built, tested and switched on, with enrollment rules and documentation',
            'A first project, or a new process in a portal that is already in good shape',
          ],
        },
        {
          title: 'Integration project',
          columns: [
            'HubSpot connected to another system with field ownership, error handling and documentation',
            'Businesses whose customer data is split between HubSpot and other systems',
          ],
        },
        {
          title: 'Ongoing HubSpot support',
          columns: [
            'Monitoring of errors and sync failures, changes when your process changes, and new workflows as needed',
            'Businesses that rely on HubSpot but have no in-house admin',
          ],
        },
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'paper',
      heading: 'When We Are Not the Right HubSpot Partner',
      content: [
        'We would rather say no early than take on work we are not the best choice for. We are probably not the right fit if:',
        '• **You are choosing a CRM or moving to HubSpot from another one.** We work in HubSpot portals you already run. CRM selection and full data migrations are a different kind of project.\n• **You need content, design or campaigns.** We automate the processes around marketing and sales, not the creative work itself.\n• **You want contacts emailed or enrolled without their consent.** We will not build that, and it puts your sending reputation at risk.\n• **You want HubSpot to do everything.** Some work fits better in another tool, and we will say so.',
      ],
    },

    // ========== OPTIONS ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'ink',
      heading: 'Do It Yourself, Hire a HubSpot Partner Agency, or Work With Clickmasters',
      subheading:
        'Three common routes to HubSpot automation. HubSpot also lists partner agencies in its own directory.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Do it yourself',
          columns: [
            'Lowest cash cost. HubSpot Academy and the knowledge base are thorough. Your team learns the portal',
            'The portal-wide view is often missing. Knowledge sits with one person, and workflows multiply',
          ],
        },
        {
          title: 'A HubSpot partner agency',
          columns: [
            'Deep HubSpot knowledge, often with onboarding, content and campaign services too',
            'Some focus on marketing rather than operations. Integrations outside HubSpot may be out of scope',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Portal audits, automation, integrations and AI from one team. Platform-neutral. Built in your portal',
            'We do not do content, design or CRM migrations. Needs time from the people who run the process',
          ],
        },
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'paper',
      heading: 'Related Services, Solutions and Guides',
      content: [
        '• **Other platforms:** [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services), [n8n](/platforms/n8n-automation-services), [GoHighLevel](/platforms/gohighlevel-automation-services) and [Airtable](/platforms/airtable-automation-services).\n• **HubSpot by job:** [CRM automation](/solutions/crm-automation/with-hubspot), [marketing automation](/solutions/marketing-automation/with-hubspot), [sales automation](/solutions/sales-automation/with-hubspot), [lead generation](/solutions/lead-generation-automation/with-hubspot) and [workflow automation with AI](/solutions/ai-workflow-automation/with-hubspot).\n• **Solutions:** [CRM automation](/solutions/crm-automation), [marketing automation](/solutions/marketing-automation), [sales automation](/solutions/sales-automation) and [lead generation automation](/solutions/lead-generation-automation).\n• **Services:** [data and integration services](/services/data-and-integration), [AI workflow automation services](/services/ai-workflow-automation) and [AI lead generation](/services/ai-lead-generation).\n• **Software:** [AI CRM software](/products/ai-sales-crm/ai-crm-software) and [AI marketing automation software](/products/ai-marketing-automation/ai-marketing-automation-software).\n• **Guides:** [sales automation vs marketing automation](/blog/sales-automation-vs-marketing-automation) and [CRM and ERP integration](/blog/crm-erp-integration).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'HubSpot Automation Services FAQs',
      items: [
        {
          title: 'What do HubSpot automation services include?',
          description:
            'They cover the whole portal rather than one workflow: auditing what already exists, agreeing what lifecycle stages and other key properties mean, designing enrollment and routing rules, building workflows, custom code and integrations in your portal, testing with real records, and documenting who owns what. Good services also watch for errors and sync failures after launch.',
        },
        {
          title: 'What does a HubSpot automation consultant do that our admin cannot?',
          description:
            'For simple workflows, probably nothing, and we will say so. A consultant earns their fee on the harder parts: reading a whole portal to find overlaps and loops, agreeing property meanings across teams, custom code and webhooks, integrations with other systems, and clean-ups that need someone who has seen many portals go wrong.',
        },
        {
          title: 'Which HubSpot edition do we need for workflows?',
          description:
            'Starter includes simple automation for common jobs. The full workflow builder, with branches and most actions, comes with Professional editions of Marketing, Sales or Service Hub, and Enterprise adds more objects, actions and a higher workflow limit. Custom code and webhook actions need Data Hub Professional or Enterprise. We check your current editions during the audit.',
        },
        {
          title: 'How many workflows can we have in HubSpot?',
          description:
            'HubSpot\'s workflows FAQ lists up to 300 on Professional editions of Marketing, Sales or Service Hub and up to 1,000 on Enterprise, with higher figures for Data Hub. If you have several subscriptions, the highest limit applies. If you are near the limit, an audit often frees space by finding duplicate and unused workflows.',
        },
        {
          title: 'Do HubSpot workflows use HubSpot Credits?',
          description:
            'HubSpot says standard workflows do not use credits under its current pricing, while AI agents and some data features do. Under the newer flexible seats-and-credits model offered to some new customers, workflow actions also draw credits on a sliding scale. Check which model your account is on before estimating running costs.',
        },
        {
          title: 'Why do contacts keep re-entering our workflows?',
          description:
            'Usually because re-enrollment is switched on without matching unenrollment rules, or because two workflows keep changing the same property back and forth. HubSpot lets a record re-enter only after it has left, but manually removing a record does not stop it coming back. Suppression lists and unenrollment triggers are the reliable fix.',
        },
        {
          title: 'Why can our workflow not move a contact back to an earlier lifecycle stage?',
          description:
            'HubSpot normally only lets lifecycle stage move forward. According to its knowledge base, a workflow must first clear the property and then set the earlier stage, and forms cannot move a record backward at all. Before automating backward moves, agree when they should happen, because they change your funnel reports.',
        },
        {
          title: 'Can you fix or take over HubSpot automation someone else built?',
          description:
            'Yes, and it is a large part of our HubSpot work. We review workflows, properties, lifecycle rules, connected apps, user access and errors, then give you a written report that puts risks first. Workflows are switched off and checked before anything is deleted, and fixes are tested on a few records before they go live.',
        },
        {
          title: 'Can you connect HubSpot to our other systems?',
          description:
            'Yes. Depending on the systems and volume, we use a native integration or Data Hub sync, workflow webhooks and custom code, an automation platform such as Zapier, Make or n8n, or a custom app on HubSpot\'s APIs. Each field gets one source of truth, and integrations are planned around HubSpot\'s API limits.',
        },
        {
          title: 'Do you build HubSpot AI agents?',
          description:
            'Where they help and the account supports them. HubSpot\'s agents and newer Agent Hub workflows use credits and can make mistakes, so we limit what they can change, test them on real records and keep a person approving anything that commits money or speaks for your business. Often a standard workflow does the job without AI.',
        },
        {
          title: 'How much do HubSpot automation services cost?',
          description:
            'It depends on the state of your portal, your editions, the number of processes and teams, any integrations, whether AI agents are involved and whether we support it afterwards. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. You pay HubSpot and other tools directly.',
        },
        {
          title: 'Who owns the workflows and integrations?',
          description:
            'You do. Everything is built in your HubSpot portal and your other accounts, with apps and credentials registered to you, and you receive the documentation. You can keep us on for monitoring and changes, hand day-to-day work to your own admin, or move it to someone else later. Nothing depends on an account we control.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With the Workflows Your Teams Rely On Most',
      subheading:
        'Book a free automation audit. We look at your HubSpot portal and the work your teams still do by hand, then tell you what to fix or automate first, what your editions can do, and whether HubSpot is the right place for it at all. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
