// content/Platforms/airtable-automation-service.ts
// Platform page: /platforms/airtable-automation-services (route app/platforms/[slug]/page.tsx, pillar template).
// Primary keyword: "airtable automation services", with "airtable consultant", "airtable experts",
// "airtable developer", "airtable automation agency" and "airtable audit". Two job pages use Airtable:
// /solutions/crm-automation/with-airtable ("airtable CRM automation") and
// /solutions/document-automation/with-airtable ("airtable document automation"). They keep those job terms; link to
// them, do not target them. The generic hubs keep the generic terms. See seo-content/airtable-automation-seo/05.
// Source package: seo-content/airtable-automation-seo/. Diagrams: scripts/content-images/pages/airtable-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results,
// partner status or certifications. Airtable facts are dated and sourced in file 06; Airtable changes plans,
// limits and AI billing often, so re-check them before relying on them.
import { ServiceContent } from '../type';

const IMG = '/images/platforms/airtable-automation-services';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const airtableAutomationService: ServiceContent = {
  slug: 'airtable-automation-services',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'Airtable Automation Services & Consultants | Clickmasters',
  metaDescription:
    'Airtable automation services: Airtable consultants who design bases, build automations and scripts, connect other systems and fix bases that have grown messy.',
  keywords:
    'airtable automation services, airtable consultant, airtable experts, airtable developer, airtable automation agency, hire airtable expert, airtable audit, airtable base design, airtable scripting, airtable integrations',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Airtable Automation Services: Bases Designed and Automated by Airtable Experts',
      subheading:
        'Airtable is easy to start and easy to outgrow. A spreadsheet-style table becomes the system a team runs on, then fills with copied text, overlapping automations and integrations nobody remembers building. Our Airtable automation services treat your base as what it has become: an operational database. We design the tables and links, automate the work around them, connect Airtable to the rest of your systems and fix bases that have grown messy.',
      stats: [
        { label: 'DESIGN', value: 'Tables, linked records and fields that scale' },
        { label: 'AUTOMATE', value: 'Native automations, scripts and outside tools' },
        { label: 'CONNECT', value: 'API, webhooks and sync within Airtable\'s limits' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See Airtable CRM Automation', link: '/solutions/crm-automation/with-airtable' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'Our Airtable Automation Services at a Glance',
      content: [
        '• **What we do:** design and redesign Airtable bases, build automations, scripts and interfaces, connect Airtable to other systems, and audit and clean up bases someone else built.\n• **Who it suits:** operations, project, production and client-service teams whose work already lives in Airtable, or should.\n• **Typical work:** intake and approval flows, project and job set-up, status updates and hand-offs, scheduled reports, document generation, and keeping Airtable in step with a CRM, finance or product system.\n• **How we keep it reliable:** a base design agreed before automation, one named owner per automation, run and API limits counted before launch, and failures that reach a person.\n• **When we suggest something else:** if the data has outgrown Airtable, or most of the work happens elsewhere, a database, [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services) may fit better, and we say so in the [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT A CONSULTANT DOES ==========
    {
      type: 'text',
      eyebrow: 'What we do',
      tone: 'paper',
      heading: 'What an Airtable Consultant Does That a Template Does Not',
      content: [
        'Airtable automations are simple to start: a trigger such as a record being created, a field changing or a form being submitted, then actions such as updating a record, sending an email or posting to Slack. The problems come from underneath. A base built as one wide table, with client names typed into every project row and statuses kept in three places, cannot be automated cleanly however good the automations are.',
        'An Airtable consultant earns their fee on the parts a template skips:',
        '• **The data model first.** Separate tables for the things your business tracks, connected with linked records instead of copied text, so a change in one place shows everywhere.\n• **The right tool for each job.** Native automations for simple steps inside Airtable, scripts for logic the built-in actions cannot express, and an outside platform when the work spans several systems.\n• **Limits counted, not discovered.** Record limits per base, automation runs per month and API calls per second decide what will still work next year.\n• **Interfaces for the people doing the work.** Each team sees the records and fields it needs, and edits only what it should.\n• **A base you can maintain.** Clear names, descriptions on fields and automations, and a written note of what each automation does and who owns it.',
        'If you want to understand the job rather than hire help with Airtable itself, start with [Airtable CRM automation](/solutions/crm-automation/with-airtable), [Airtable document automation](/solutions/document-automation/with-airtable) or [business process automation](/solutions/business-process-automation).',
      ],
      figure: fig(
        'base-anatomy',
        'Anatomy of a well-run Airtable base. The data: separate tables for clients, projects, tasks and people, connected with linked records; lookups and rollups only where a view or automation needs them; one status field per record with agreed values; and old records archived so the base stays under its plan limit. Around the data: automations triggered by a clear condition, each with a named owner; scripts for logic the built-in actions cannot handle; interfaces that show each team only what it needs; integrations through personal access tokens with the narrowest scopes; and run, record and API limits checked monthly.',
        1269,
        'The parts of an Airtable set-up we design and check. Automations are only one layer of it.'
      ),
    },

    // ========== WHAT WE BUILD ==========
    {
      type: 'features',
      eyebrow: 'What we build',
      tone: 'secondary',
      heading: 'Airtable Automations We Build Most Often',
      subheading:
        'Starting points, not packages. Each one is scoped to your plan, base and process during discovery.',
      items: [
        {
          title: 'Intake and Approvals',
          description:
            'Requests captured through a form or interface, checked, routed to the right approver and turned into linked records once approved, with the requester kept informed.',
          icon: 'UserCheck',
          link: '/solutions/business-process-automation',
        },
        {
          title: 'Project and Job Set-Up',
          description:
            'A new project creates its tasks, folders, owners and dates from a template, so every job starts the same way and nothing is copied by hand.',
          icon: 'Layers',
        },
        {
          title: 'Status Updates and Hand-Offs',
          description:
            'When a record reaches a stage, the next team is notified, due dates are set and the record moves on, with the history kept on the record.',
          icon: 'GitBranch',
          link: '/solutions/ai-workflow-automation',
        },
        {
          title: 'Documents From Records',
          description:
            'Quotes, briefs, contracts and reports generated from Airtable data, stored against the record and sent for review or signature.',
          icon: 'FileText',
          link: '/solutions/document-automation/with-airtable',
        },
        {
          title: 'Scheduled Reports',
          description:
            'Weekly summaries, overdue lists and capacity views sent to the right people, built from the same records the team works in.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
        {
          title: 'Airtable Connected to Other Systems',
          description:
            'Airtable kept in step with a CRM, finance, help desk or product database through the API, webhooks, sync or an automation platform.',
          icon: 'Plug',
          link: '/services/data-and-integration',
        },
      ],
    },

    // ========== PLANS ==========
    {
      type: 'grid',
      eyebrow: 'Plans and limits',
      tone: 'paper',
      heading: 'What Each Airtable Plan Means for Automation',
      subheading:
        'From Airtable\'s plans overview and help centre, checked December 2026. Limits change, so we confirm them against your workspace during the audit.',
      columns: ['Plan', 'Records per base', 'Automation runs per workspace each month', 'What to watch for'],
      items: [
        {
          title: 'Free',
          columns: [
            '1,000',
            '100',
            'No "Run a script" action, no interface-only collaborators and a small monthly API allowance. Fine for trying Airtable, not for running a process',
          ],
        },
        {
          title: 'Team',
          columns: [
            '50,000',
            '25,000',
            'API calls slow down after the monthly allowance. Two-way sync and premium sync sources are not included',
          ],
        },
        {
          title: 'Business',
          columns: [
            '125,000',
            '100,000',
            'No monthly API cap, two-way sync and premium sync sources such as Salesforce and Jira Cloud',
          ],
        },
        {
          title: 'Enterprise Scale',
          columns: [
            'Up to 500,000',
            '500,000',
            'Admin controls across the organisation. Airtable lists EU data residency as an enterprise option',
          ],
        },
      ],
    },

    // ========== BASE DESIGN ==========
    {
      type: 'text',
      eyebrow: 'Base design',
      tone: 'ink',
      heading: 'Designing an Airtable Base That Automation Can Rely On',
      content: [
        'Most Airtable automation problems are base design problems in disguise. An automation that looks up "the client" by matching typed text breaks the day someone spells the name differently. A status kept in two fields means two automations disagree about what stage a job is in. We design, or redesign, the base before automating it.',
        '• **One table per thing.** Clients, projects, tasks, people and invoices each get a table. A project links to its client instead of repeating the client\'s name, address and contact.\n• **Linked records, not copied text.** A linked record field connects tables, and lookups or rollups bring in the values a view or automation needs, so a change in one record shows everywhere.\n• **Computed fields only where they earn their place.** Airtable\'s own guidance is that lookups, rollups and formulas that depend on linked records recalculate whenever records change, and that inbound syncs, API writes and bulk pastes all have to work through them. Too many slow the whole base.\n• **One source of truth per value.** Each field has one owner: a person, an automation or an outside system, never several.\n• **Room to grow.** The record limit counts every table in the base together. Closed jobs and old logs move to an archive base on a schedule, so the working base stays fast and under its limit.',
        'A clean design also makes the base easier to read for the next person, and for Airtable\'s own AI tools, which work from your table and field structure.',
      ],
    },

    // ========== WHICH TOOL ==========
    {
      type: 'grid',
      eyebrow: 'Choosing how to automate',
      tone: 'paper',
      heading: 'Native Automations, Scripts or an Outside Tool: Which to Use',
      subheading:
        'Airtable can automate a lot by itself. The question is which layer each step belongs in.',
      columns: ['Approach', 'Best for', 'Limits to plan around'],
      items: [
        {
          title: 'Native automations',
          columns: [
            'Steps inside Airtable: updating records, creating linked records, sending emails and notifications, simple branching and repeating groups',
            'Every trigger counts as a run, including failed ones. Each base has a cap on how many automations it can hold, and turned-off ones count',
          ],
        },
        {
          title: '"Run a script" action',
          columns: [
            'Logic the built-in actions cannot express: matching, de-duplicating, calculating across tables, or calling another system\'s API',
            'Not on Free. Airtable limits memory to 512 MB, a run to 50 outside requests and 30 record queries, and writes to 15 batches a second of up to 50 records each, and caps a run at 240 seconds on Business and Enterprise Scale plans and 180 seconds on Team',
          ],
        },
        {
          title: 'Interfaces and buttons',
          columns: [
            'People starting a step on purpose: approving, assigning or generating a document from a record',
            'Interface-only collaborators need a paid plan. Interface filters are not access control',
          ],
        },
        {
          title: 'Zapier, Make or n8n',
          columns: [
            'Work that spans several systems, needs retries and error routes, or runs outside Airtable\'s run allowance',
            'Each tool bills on its own basis, and every call still counts against Airtable\'s API limits',
          ],
        },
        {
          title: 'Custom code against the API',
          columns: [
            'High volumes, complex syncs or a product that reads and writes Airtable',
            'Five requests per second per base, so writes need batching, queues and retries',
          ],
        },
      ],
    },

    // ========== RUNS ==========
    {
      type: 'text',
      eyebrow: 'Automation runs',
      tone: 'secondary',
      heading: 'How Airtable Counts Automation Runs, and Why It Matters',
      content: [
        'Airtable counts a run each time an automation\'s trigger fires, whether the run succeeds, fails or does nothing. The number of actions does not change the count, and a repeating group that updates fifty records still counts as one run. Allowances are per workspace, reset on the first day of each calendar month whatever your billing date, and do not carry over. When a workspace reaches its allowance, its automations stop until the month resets or the plan changes.',
        'That makes trigger design the thing to get right:',
        '• **Trigger on a condition, not on every edit.** "When a record matches conditions" fires when a record enters the condition, while "when a record is updated" fires again every time a watched field changes.\n• **Do several things in one run.** One automation with several actions uses one run; three automations on the same trigger use three.\n• **Count before launch.** We estimate monthly runs for each automation from your real volumes and check the total against the workspace allowance, with headroom for busy months.\n• **Watch the total.** The workspace\'s run history shows which automations use the most. We review it after launch and again whenever volumes change.',
      ],
    },

    // ========== CONNECTING ==========
    {
      type: 'text',
      eyebrow: 'Integrations',
      tone: 'ink',
      heading: 'Connecting Airtable to Other Systems Within Its Limits',
      content: [
        'Airtable rarely works alone. Leads arrive from a website, jobs are invoiced in accounting software, and tickets live in a help desk. How you connect them decides whether the base stays accurate.',
        '• **API rate limits.** Airtable\'s Web API allows five requests per second per base, with a further cap per access token, and asks callers to wait 30 seconds after a rate-limit error. Free and Team plans also have a monthly API allowance: Team calls slow to two a second once it is used. Every Zapier, Make or n8n step that touches Airtable counts.\n• **Access tokens, not keys.** Legacy API keys stopped working on 1 February 2024. Integrations use personal access tokens or OAuth, and we give each one only the bases and scopes it needs.\n• **Webhooks for changes.** Airtable\'s webhooks API notifies another system when records change. Airtable keeps notification payloads for seven days, and webhooks created with tokens expire after seven days unless they are refreshed, so the receiving side must refresh them and keep its place in the payload list.\n• **Sync for read-only copies.** Airtable Sync brings records from another base or from sources such as Salesforce, Jira Cloud or Zendesk into a base. Sync integrations are one way, premium sources need Business or above, and two-way sync between bases is also Business and above.\n• **Attachments.** Airtable says attachment download links stay valid for at least two hours. Anything that must keep a file, such as a document system or an email, should store its own copy, not the link.',
        'Where several systems need the same data, we decide which one owns each field before connecting anything. See [data and integration services](/services/data-and-integration) for larger integration work.',
      ],
    },

    // ========== INTERFACES AND PERMISSIONS ==========
    {
      type: 'text',
      eyebrow: 'Interfaces and access',
      tone: 'paper',
      heading: 'Interfaces and Permissions: Giving Each Team the Right View',
      content: [
        'Airtable interfaces turn a base into screens for specific jobs: a request form, an approval queue, a crew schedule, a manager dashboard. On paid plans, people can be given access to an interface without access to the base behind it, which keeps the underlying tables out of reach.',
        'Two rules from Airtable\'s own documentation shape how we build them:',
        '• **Filters are not permissions.** An interface or view filter decides what is shown, not what someone is allowed to see. Anyone with access to the base can open other views. Sensitive records, such as HR or candidate data, belong in a separate interface or base shared only with the people who need them.\n• **Field editing permissions carry through.** If a field can only be edited by creators in the base, interface editors cannot change it either. We use this to protect fields that automations or integrations own.',
        'We also check who counts as a billable collaborator. Interface-only viewers are not billed, but editors and, on some plans, commenters are, so access design affects cost.',
      ],
    },

    // ========== AI ==========
    {
      type: 'text',
      eyebrow: 'AI in Airtable',
      tone: 'ink',
      heading: 'Airtable AI, Field Agents and Omni: Useful, With Credits to Watch',
      content: [
        'Airtable now builds AI into the base itself. AI fields and field agents can summarise, classify, extract and draft at record level, AI steps can run inside automations, and Omni, Airtable\'s AI builder, can create tables, interfaces and automations from a description. Used well, they take reading and sorting work off your team.',
        '• **Credits, not unlimited use.** Airtable gives each plan a monthly allowance of AI credits, pooled across the workspace, which expires at the end of the period. Running field agents, AI automations and deep research questions uses credits, and the cost of each depends on the input, the model and the output. Airtable says building with Omni is free; using its AI features is not.\n• **Run on purpose.** Field agents run when triggered unless set to run automatically. On a large table, automatic runs on every new record can use an allowance quickly, so we decide which records actually need AI.\n• **Check what it writes.** AI output goes into a field a person reviews, or into a draft, until results are proven. Prices, decisions about people and anything sent to customers stay with a person.\n• **Review what Omni builds.** An AI-built table or automation still needs the design rules above. We review and test it like any other change.',
        'For a wider view of where AI steps help and where rules work better, see [AI workflow automation examples](/solutions/ai-workflow-automation).',
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'secondary',
      heading: 'Example: Rebuilding a Production Company\'s Base Before It Hits the Limit',
      content: [
        'An illustration, not a client case. A video production company runs everything from one Airtable base on the Team plan: enquiries, clients, projects, shoot days, freelance crew and invoices. The base is close to its record limit, two automations send the same "shoot confirmed" email, freelance crew have full base access to see their bookings, and client links to final files keep breaking.',
        '• **Audit.** One main table holds projects, with client names, crew names and invoice numbers typed as text. There are 28 automations, 11 of them off but still counting toward the base\'s limit. A polling Zap reads the whole projects table every few minutes, using API calls the Team plan allowance cannot sustain. Emails link straight to Airtable attachment URLs, which stop working after a few hours.\n• **Agree the model.** The team agrees separate tables for clients, projects, shoot days, crew and bookings, with one status field per project and a fixed list of stages.\n• **Rebuild.** New tables with linked records, a migration script that matches typed names to client and crew records, and a nightly automation that moves projects closed for six months into an archive base.\n• **Automate.** One automation per stage change, with all its actions in one run. A script checks crew double-bookings before a shoot is confirmed. The polling Zap is replaced by an Airtable webhook that only reports changes.\n• **Interfaces.** Crew get an interface showing only their own bookings, with no access to the base. Finance gets an invoice queue.\n• **Files.** Final files are copied to the company\'s file storage, and emails link there instead of to Airtable.\n• **Watch.** Run history, API errors and record counts are checked weekly for the first month, then monthly.',
        'The result is a smaller, faster base, one email per confirmed shoot, crew who see only what they need, and links that keep working. None of it needed a new tool. It needed the data model fixed before more automation was added.',
      ],
    },

    // ========== AUDITS ==========
    {
      type: 'text',
      eyebrow: 'Fix and take over',
      tone: 'paper',
      heading: 'Airtable Audits: Fixing a Base That Has Grown Messy',
      content: [
        'Many of our Airtable projects start with a base that already works, just not well: built by a team member who has moved on, by a freelancer, or by several people over the years. Before building anything new, we audit what is there.',
        '• **Structure.** Duplicated text that should be linked records, tables doing several jobs, and fields nobody uses.\n• **Computed fields.** Lookups, rollups and formulas that slow the base, and formulas using NOW() where TODAY() would do.\n• **Automations.** What triggers each one, which overlap or fire twice, which are off but still counting, and which have failed recently.\n• **Scripts.** Code nobody can explain, hard-coded IDs and keys, and scripts close to Airtable\'s limits.\n• **Integrations.** Polling tools that waste API calls, old connections, tokens with more access than they need, and webhooks that are about to expire.\n• **Access.** Former staff, freelancers and agencies who can still edit, and sensitive data visible to people who should not see it.',
        'You receive a written report that puts risks first, then waste, then improvements. Fixes are tried on a copy of the base first, and automations are turned off before anything is deleted.',
      ],
      figure: fig(
        'audit-checks',
        'Six checks in an Airtable base audit: structure, looking for typed text that should be linked records and tables doing several jobs; computed fields, looking for lookups, rollups and formulas that slow the base; automations, looking for overlapping triggers, duplicate sends and turned-off automations still counting toward the limit; scripts, looking for unexplained code, hard-coded keys and scripts close to Airtable\'s limits; integrations, looking for polling tools that waste API calls, over-scoped tokens and expiring webhooks; and access, looking for former staff and freelancers who can still edit and sensitive data shown too widely.',
        1269,
        'What we check before adding anything to an existing base. Risks come first in the report.'
      ),
    },

    // ========== DATA AND SECURITY ==========
    {
      type: 'text',
      eyebrow: 'Data and security',
      tone: 'ink',
      heading: 'Data, Security and Privacy in Airtable',
      content: [
        'Airtable says it has completed a SOC 2 Type II audit, with the latest report available from its account team, and that its privacy programme is designed for the EU and UK GDPR, with the EU standard contractual clauses in its data processing agreement. It offers an EU data residency option in which base content, including records, attachments and history, is stored in the EU, while user, sign-in and metadata stay in the US. Airtable\'s help centre has tied this option to enterprise plans, so check availability for your plan before relying on it.',
        'On every project we:',
        '• Use personal access tokens or OAuth with only the bases and scopes each connection needs, never a shared login.\n• Limit who can create and edit automations and scripts, and remove access for former staff, freelancers and agencies.\n• Keep sensitive data in separate interfaces or bases, because filters are not permissions.\n• Keep keys out of scripts and record IDs out of hard-coded logic where we can.\n• Keep personal data out of notifications unless the recipient needs it.',
      ],
    },

    // ========== WHEN TO USE WHAT ==========
    {
      type: 'grid',
      eyebrow: 'Choosing the tool',
      tone: 'paper',
      heading: 'When Airtable Is the Right Tool, and When It Is Not',
      subheading:
        'Airtable is strongest as a shared operational database that non-developers can change. For some work, something else fits better.',
      columns: ['Option', 'Choose it when', 'Watch out for'],
      items: [
        {
          title: 'Airtable',
          columns: [
            'Teams tracking projects, jobs, requests, content or assets, who need to change the structure themselves',
            'Record limits per base, run allowances and API rate limits. Fine-grained permissions need careful design',
          ],
        },
        {
          title: 'A database such as PostgreSQL',
          columns: [
            'Millions of rows, heavy reporting, strict permissions or a product that reads and writes at high speed',
            'Needs developers to change it, and a separate tool for screens and forms',
          ],
        },
        {
          title: 'Zapier or Make',
          columns: [
            'Connecting Airtable to apps it has no built-in action for, built and changed by non-developers',
            'Task or credit billing at volume, and every call counts against Airtable\'s API limits',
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
          title: 'A dedicated system',
          columns: [
            'A CRM, project tool, help desk or finance system already does the job well',
            'Airtable may duplicate it. Connecting the two can be better than replacing one',
          ],
        },
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'How We Build Airtable Automation: Six Phases, Each With a Gate',
      content: [
        'Every project follows the same six phases. Each one ends with a gate you sign off before the next begins, so nothing changes in your base without your approval. Timelines are agreed in the proposal.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an Airtable automation project with the gate after each: discovery and audit review the base, plan, automations, scripts, integrations and access (gate: scope agreed); design sets tables, linked records, fields, automations, interfaces and run and API estimates (gate: you approve the design); build works in a copy of the base with migration scripts, automations and integrations (gate: runs on test records); testing covers real records, edge cases, limits and failures (gate: your team signs off); launch switches over one table or process at a time, with old automations turned off but kept (gate: named owner); and monitoring checks run history, failures, record counts and API errors.',
        1127
      ),
    },

    // ========== MISTAKES ==========
    {
      type: 'text',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three Airtable Mistakes That Make Bases Slow and Fragile',
      content: [
        'Most Airtable problems we are asked to fix come from three habits. Each one is cheap to avoid and expensive to undo.',
      ],
      figure: fig(
        'failure-modes',
        'Three common Airtable mistakes: automating a base built as one wide table, so automations match typed text and break when names change, avoided by separating tables and using linked records first; triggering automations on every edit, so runs are used up and the workspace\'s automations stop before the month ends, avoided by triggering on conditions, combining actions and estimating runs before launch; and connecting tools that poll the whole base, so API limits are hit and other integrations fail, avoided by using webhooks for changes, batching writes and giving each integration its own narrow token.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Airtable Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one project is a single approval automation and another is a full base redesign with migration and integrations. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. You pay Airtable and any other tools directly, with no mark-up from us.',
        'What moves the cost:',
        '• **State of the base.** Moving typed text into linked tables and migrating records takes longer than building in a clean base, but is usually where the value is.\n• **Scripts and logic.** Matching, de-duplication and calculations across tables need scripting and testing.\n• **Integrations.** Each connected system, and whether data flows one way or both ways.\n• **Interfaces and access.** The number of teams and the care needed around sensitive data.\n• **AI.** Field agents and AI steps need prompts, review steps and credit estimates.\n• **Support after launch.** Monitoring of runs, limits and failures, and changes as your process changes.',
        'Airtable\'s own costs follow the plan, the number of billable collaborators and AI credit use. We estimate those as part of the design, so you know what Airtable will really cost each month.',
        'The simplest way to find out is the [free automation audit](/free-automation-audit). We look at your base and the work your team still does by hand, tell you what to fix or automate first, and send a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'secondary',
      heading: 'Ways to Work With Our Airtable Experts',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A first look at your base and the work your team does by hand, with a plain answer on what to fix or automate first',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Base audit and clean-up',
          columns: [
            'The full audit described above, a written report and the agreed fixes, starting with risks',
            'Bases built by several people or close to their limits',
          ],
        },
        {
          title: 'Base design or redesign',
          columns: [
            'Tables, linked records, fields, interfaces and a migration plan, agreed before automation',
            'Teams moving from spreadsheets, or bases that have outgrown one wide table',
          ],
        },
        {
          title: 'New automation build',
          columns: [
            'One process designed, built, tested and switched on, with run estimates and documentation',
            'A first project, or a new process in a base already in good shape',
          ],
        },
        {
          title: 'Ongoing Airtable support',
          columns: [
            'Monitoring of runs, failures and limits, changes when your process changes, and new automations as needed',
            'Teams that rely on Airtable but have no in-house admin',
          ],
        },
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'paper',
      heading: 'When We Are Not the Right Airtable Partner',
      content: [
        'We would rather say no early than take on work we are not the best choice for. We are probably not the right fit if:',
        '• **Your data has clearly outgrown Airtable.** Millions of rows or heavy analytics belong in a database. We will say so and point you to [data and integration services](/services/data-and-integration).\n• **You need a public app or customer portal built on Airtable.** We build internal interfaces and automations, not customer-facing products.\n• **You want Airtable to replace a working CRM, finance or help desk system.** Connecting it is usually better, and we can help with that.\n• **The job is one small automation you can build yourself.** Airtable\'s help centre and templates may be all you need.',
      ],
    },

    // ========== OPTIONS ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'ink',
      heading: 'Do It Yourself, Hire an Airtable Freelancer, or Work With Clickmasters',
      subheading:
        'Three common routes to Airtable automation. Airtable also lists services partners in its own directory.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Do it yourself',
          columns: [
            'Lowest cash cost. Airtable\'s help centre, templates and community are large. You learn your own base',
            'Base design, limits and integrations are easy to get wrong. Knowledge sits with one person',
          ],
        },
        {
          title: 'An Airtable freelancer',
          columns: [
            'Quick, affordable help with a base, a script or a single automation',
            'Quality varies widely. Integrations, limits and handover are often out of scope',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Base design, automation, scripts, integrations and AI from one team. Built in your workspace',
            'We do not build customer-facing apps on Airtable. Needs time from the people who run the process',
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
        '• **Other platforms:** [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services), [n8n](/platforms/n8n-automation-services), [HubSpot](/platforms/hubspot-automation-services) and [GoHighLevel](/platforms/gohighlevel-automation-services).\n• **Jobs on Airtable:** [Airtable CRM automation](/solutions/crm-automation/with-airtable) and [Airtable document automation](/solutions/document-automation/with-airtable).\n• **The work Airtable supports:** [business process automation](/solutions/business-process-automation), [reporting automation](/solutions/reporting-automation), [CRM automation](/solutions/crm-automation) and [AI workflow automation](/solutions/ai-workflow-automation).\n• **Choosing a platform:** our guide to [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).\n• **Integrations:** [data and integration services](/services/data-and-integration).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Airtable Automation Services FAQs',
      items: [
        {
          title: 'What do Airtable automation services include?',
          description:
            'They cover the whole base rather than one automation: auditing what already exists, designing tables and linked records, building automations, scripts and interfaces, connecting other systems, estimating runs and API use, testing with real records and documenting who owns what. Good services also watch for failures and limits after launch.',
        },
        {
          title: 'What does an Airtable consultant do that a template cannot?',
          description:
            'A template gives you someone else\'s tables. A consultant fits the base to how your team actually works, separates the data so automations can rely on it, chooses between native automations, scripts and outside tools, counts runs and API calls before launch, and leaves you with a base you can maintain.',
        },
        {
          title: 'What counts as an automation run in Airtable?',
          description:
            'Each time an automation\'s trigger fires, whether the run succeeds, fails or does nothing. The number of actions does not change the count, and a repeating group that updates many records still counts as one run. Allowances are per workspace, reset on the first day of each month and do not carry over.',
        },
        {
          title: 'What happens when we run out of automation runs?',
          description:
            'The workspace\'s automations stop until the allowance resets at the start of the next month, unless you move to a plan with a higher allowance. Turning automations off does not give runs back. That is why we estimate runs before launch and trigger automations on conditions rather than on every edit.',
        },
        {
          title: 'How many records can an Airtable base hold?',
          description:
            'Airtable lists 1,000 records per base on Free, 50,000 on Team, 125,000 on Business and up to 500,000 on Enterprise Scale, counting all tables in the base together. Large bases also slow down when they rely on many lookups, rollups and formulas, so we archive old records and keep computed fields to the ones that matter.',
        },
        {
          title: 'When should we use a script instead of a native automation?',
          description:
            'When the built-in actions cannot express the logic: matching records, removing duplicates, calculating across tables or calling another system\'s API. Scripts are not available on the Free plan and have limits on memory, outside requests and writes per second, so we keep them short, documented and tested.',
        },
        {
          title: 'What are the Airtable API limits?',
          description:
            'Airtable allows five requests per second per base, with a further cap per access token, and asks callers to wait 30 seconds after a rate-limit error. Free and Team plans also have monthly API allowances. Every Zapier, Make or n8n step that reads or writes Airtable counts, so integrations should batch writes and avoid polling.',
        },
        {
          title: 'Why do Airtable attachment links stop working?',
          description:
            'Airtable says attachment download links stay valid for at least two hours, after which they expire. Anything that needs to keep a file, such as an email, a document system or a website, should store its own copy rather than the Airtable link.',
        },
        {
          title: 'Can you fix or take over an Airtable base someone else built?',
          description:
            'Yes, and it is a large part of our Airtable work. We review structure, computed fields, automations, scripts, integrations and access, then give you a written report that puts risks first. Changes are tried on a copy of the base, and automations are turned off and checked before anything is deleted.',
        },
        {
          title: 'Do you set up Airtable AI and field agents?',
          description:
            'Where they help. We decide which records actually need AI, write the instructions, send output to a field a person reviews until results are proven, and estimate credit use first. Airtable gives each plan a monthly AI credit allowance that expires, and running field agents and AI automations uses it.',
        },
        {
          title: 'How much do Airtable automation services cost?',
          description:
            'It depends on the state of your base, the amount of migration and scripting, the systems to connect, interfaces, AI and whether we support it afterwards. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. You pay Airtable and other tools directly.',
        },
        {
          title: 'Who owns the base and the automations?',
          description:
            'You do. Everything is built in your Airtable workspace and your other accounts, with tokens and integrations registered to you, and you receive the documentation. You can keep us on for monitoring and changes, hand day-to-day work to your own team, or move it to someone else later.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With the Base Your Team Already Runs On',
      subheading:
        'Book a free automation audit. We look at your Airtable base and the work your team still does by hand, then tell you what to fix or automate first, how close you are to Airtable\'s limits, and what it will cost to run. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
