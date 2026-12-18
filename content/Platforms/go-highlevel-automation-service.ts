// content/Platforms/go-highlevel-automation-service.ts
// Platform page: /platforms/gohighlevel-automation-services (route app/platforms/[slug]/page.tsx, pillar template).
// Primary keyword: "gohighlevel automation services", with "GHL automation services", "gohighlevel experts",
// "GHL consultant", "gohighlevel automation agency" and "highlevel workflow setup". No /solutions/*/with-gohighlevel
// pages exist. The generic hubs (/solutions/appointment-booking-automation, /solutions/crm-automation,
// /solutions/lead-generation-automation, /solutions/marketing-automation) keep the generic terms, and
// /industries/ai-automation-for-marketing-agencies keeps "gohighlevel for agencies" as a secondary term. Link to them; do not target
// them. See content/seo-content/go-highlevel-automation-seo/05.
// Source package: content/seo-content/go-highlevel-automation-seo/. Diagrams: scripts/content-images/pages/go-highlevel-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results,
// partner or affiliate status, or certifications. HighLevel facts are dated and sourced in file 06; HighLevel
// changes plans, usage rates and features often, so re-check them before relying on them.
import { ServiceContent } from '../type';

const IMG = '/images/platforms/gohighlevel-automation-services';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const gohighlevelAutomationService: ServiceContent = {
  slug: 'gohighlevel-automation-services',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'GoHighLevel (GHL) Automation Services | Clickmasters',
  metaDescription:
    'GoHighLevel automation services: GHL experts who build and fix workflows, snapshots, pipelines and compliant SMS in your HighLevel agency or sub-account.',
  keywords:
    'gohighlevel automation services, GHL automation services, gohighlevel experts, GHL experts, gohighlevel consultant, GHL consultant, gohighlevel automation agency, highlevel workflow setup, GHL workflow audit, gohighlevel snapshot setup, GHL A2P 10DLC setup',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'GoHighLevel Automation Services: GHL Workflows Built and Fixed',
      subheading:
        'HighLevel puts a CRM, calendars, forms, texting, email, phone and AI into one account, which is why agencies and small businesses choose it. It is also why GHL accounts get messy fast: workflows copied from snapshots nobody maintains, texts that stop delivering because the number was never registered, and usage bills nobody can explain. Our GoHighLevel automation services start with what is already in your account. We audit it, fix what is broken or risky, then build the follow-up, booking, pipeline and messaging workflows your business actually needs.',
      stats: [
        { label: 'AUDIT', value: 'Workflows, snapshots, numbers, usage and access' },
        { label: 'BUILD', value: 'Follow-up, booking, pipeline and AI workflows' },
        { label: 'COMPLY', value: 'Registered numbers, consent, opt-outs and send hours' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See Appointment Booking Examples', link: '/solutions/appointment-booking-automation' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'Our GoHighLevel Automation Services at a Glance',
      content: [
        '• **What we do:** audit, clean up, design and build HighLevel workflows, pipelines, calendars, snapshots, messaging set-up and integrations, in your agency account or sub-account.\n• **Who it suits:** agencies that run client sub-accounts from snapshots, and businesses that use one HighLevel account as their CRM, booking and messaging system.\n• **Typical work:** speed-to-lead follow-up, booking and reminder flows, pipeline stage rules, missed-call text-back, review requests, snapshot clean-up, A2P 10DLC registration help, and connections to other systems.\n• **How we keep it reliable:** one named owner per workflow, consent and opt-outs respected in every send, send hours set, usage estimated before launch, and failures that reach a person.\n• **When we suggest something else:** if most of the work happens outside HighLevel, [HubSpot](/platforms/hubspot-automation-services), [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services) may fit better, and we say so in the [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT A CONSULTANT DOES ==========
    {
      type: 'text',
      eyebrow: 'What we do',
      tone: 'paper',
      heading: 'What a GHL Consultant Does That a Bought Snapshot Does Not',
      content: [
        'A HighLevel workflow is easy to start: a trigger such as a form submission, a booked appointment or an inbound message, then actions such as sending a text, waiting, creating an opportunity or notifying a team member. Ready-made snapshots load dozens of these at once. The trouble starts when the snapshot does not match how the business actually sells, nobody knows which of forty workflows sends which message, and the texts quietly stop delivering.',
        'A GHL consultant earns their fee on the parts a quick set-up skips:',
        '• **The whole account, not one workflow.** Before building, we check which existing workflows already fire on the same trigger, so a new follow-up does not double up with an old one.\n• **Pipelines that mean something.** Each stage has an agreed entry rule, and workflows move opportunities the same way every time.\n• **Messaging that is allowed to deliver.** US local numbers registered for A2P 10DLC, consent captured, opt-outs honoured and messages limited to sensible hours.\n• **Snapshots you can maintain.** For agencies: one master account, versioned changes, and a clear rule for what is pushed to client sub-accounts and what is set per client.\n• **Usage you can predict.** Texts, emails, calls, premium actions and AI are billed on use. We estimate them before launch so the first wallet top-up is not a surprise.',
        'If you want to understand the jobs themselves rather than hire help with HighLevel, start with [appointment booking automation](/solutions/appointment-booking-automation), [lead generation automation](/solutions/lead-generation-automation), [CRM automation](/solutions/crm-automation) or [marketing automation](/solutions/marketing-automation). Agencies can also see how we work with [marketing agencies](/industries/ai-automation-for-marketing-agencies).',
      ],
      figure: fig(
        'account-anatomy',
        'Anatomy of a well-run HighLevel account. The workflow: a trigger such as a form, booking or inbound message starts it; filters decide which contacts enter; actions send messages, wait, and move opportunities; premium actions such as custom code and webhooks reach other systems and are billed per run; and a time window holds messages outside allowed hours. Around the workflows: each pipeline stage has an agreed entry rule; US numbers are registered and consent is recorded; each workflow has a named owner; errors are checked in the execution logs; and agencies keep one master snapshot with versioned changes.',
        1269,
        'The parts of a HighLevel set-up we build and check. Workflows are only half of it.'
      ),
    },

    // ========== WHAT WE BUILD ==========
    {
      type: 'features',
      eyebrow: 'What we build',
      tone: 'secondary',
      heading: 'GoHighLevel Automations We Build Most Often',
      subheading:
        'Starting points, not packages. Each one is scoped to your plan, numbers, data and process during discovery.',
      items: [
        {
          title: 'Speed-to-Lead Follow-Up',
          description:
            'New form, ad and call leads answered quickly by text or email, assigned to a person, and chased with a short sequence that stops the moment they reply or book.',
          icon: 'TrendingUp',
          link: '/solutions/lead-generation-automation',
        },
        {
          title: 'Booking and Reminders',
          description:
            'Calendars, confirmation and reminder messages, rescheduling links and no-show follow-up, with send hours set and opt-outs respected.',
          icon: 'CalendarCheck',
          link: '/solutions/appointment-booking-automation',
        },
        {
          title: 'Pipeline Rules',
          description:
            'Opportunities created and moved by agreed rules, tasks set for the owner, and stalled deals flagged, so the pipeline view matches reality.',
          icon: 'Target',
          link: '/solutions/crm-automation',
        },
        {
          title: 'Missed-Call Text-Back',
          description:
            'A missed call followed by a short text from a registered number, with the conversation routed to the right person and logged on the contact.',
          icon: 'PhoneCall',
          link: '/solutions/ai-voice-agents',
        },
        {
          title: 'Snapshots for Agencies',
          description:
            'A clean master account and snapshot for each offer, with naming, custom values and a change log, so client sub-accounts can be set up and updated safely.',
          icon: 'Layers',
          link: '/industries/ai-automation-for-marketing-agencies',
        },
        {
          title: 'HighLevel Connected to Other Systems',
          description:
            'HighLevel kept in step with accounting, job management, e-commerce or product systems through webhooks, custom code, an automation platform or the API.',
          icon: 'Plug',
          link: '/services/data-and-integration',
        },
      ],
    },

    // ========== PLANS ==========
    {
      type: 'grid',
      eyebrow: 'Plans',
      tone: 'paper',
      heading: 'What Each HighLevel Plan Means for Automation',
      subheading:
        'Based on HighLevel\'s pricing page and help centre, checked December 2026. Plan names, limits and prices change, so we confirm them against your account during the audit.',
      columns: ['Plan or add-on', 'What it means for automation', 'What to watch for'],
      items: [
        {
          title: 'Starter',
          columns: [
            'The core CRM, calendars, forms, messaging and workflows, with a small number of sub-accounts',
            'Fine for one business. Agencies outgrow the sub-account limit quickly',
          ],
        },
        {
          title: 'Unlimited',
          columns: [
            'Unlimited sub-accounts, basic API access and rebilling of phone and email usage to clients',
            'HighLevel\'s help centre describes rebilling on this plan as at cost or a fixed mark-up only',
          ],
        },
        {
          title: 'Founder (formerly Agency Pro)',
          columns: [
            'Everything above, plus SaaS mode to sell HighLevel as your own subscription, rebilling with your own mark-up, and wider API access',
            'SaaS mode turns you into a software vendor to your clients, with the support and billing duties that brings',
          ],
        },
        {
          title: 'Usage-based add-ons',
          columns: [
            'Phone, email, WhatsApp, premium workflow actions and AI products, paid from a wallet as they are used',
            'These, not the plan, are where most surprise bills come from. Estimate them before launch',
          ],
        },
      ],
    },

    // ========== SNAPSHOTS ==========
    {
      type: 'text',
      eyebrow: 'Agencies and snapshots',
      tone: 'ink',
      heading: 'Sub-Accounts and Snapshots: Keeping Client Accounts Under Control',
      content: [
        'HighLevel is built for agencies. The agency account sits on top, and each client gets a sub-account with its own contacts, calendars, numbers and workflows. A **snapshot** copies the set-up of one sub-account so it can be loaded into others. According to HighLevel\'s help centre, a snapshot carries assets such as workflows, funnels, calendars, forms, emails, custom fields and custom values, but not contacts, appointments, conversations, integrations or payment connections. Those have to be set per client.',
        'Three snapshot behaviours catch agencies out:',
        '• **Loading into an existing account adds, it does not tidy.** HighLevel adds snapshot items without deleting what is already there, so loading twice or loading a different snapshot leaves duplicates side by side.\n• **Pushing updates overwrites.** When you push a newer version to client accounts, assets the snapshot created are replaced with the new version, including changes a client or your team made locally.\n• **What is not in the snapshot still has to be done.** Numbers, A2P registration, email sending domains, integrations and payment connections are per sub-account. A snapshot that "works" in the demo can fail in every new client until those are set.',
        'Our rule for agencies is simple: one master account per offer, custom values for anything that changes per client, a written change log, and a test sub-account that every update goes through before it is pushed.',
      ],
    },

    // ========== MESSAGING COMPLIANCE ==========
    {
      type: 'text',
      eyebrow: 'Messaging rules',
      tone: 'paper',
      heading: 'Texts That Deliver: A2P 10DLC, Consent, Opt-Outs and Send Hours',
      content: [
        'Most GHL automation sends texts, and texting is where accounts get into trouble. HighLevel\'s help centre says business texts from US local 10-digit numbers on its phone system need **A2P 10DLC registration**: a brand that identifies the business and a campaign that describes the messages, with each sending number attached to an approved campaign. Toll-free numbers go through a separate verification instead. Registration done in your own Twilio account does not carry over if you move to HighLevel\'s phone system. Carrier and registration fees are passed through by HighLevel.',
        'Registration only lets messages through. The law still decides what you may send:',
        '• **Consent.** In the US, marketing texts and calls made with automated systems or artificial voices need prior express written consent. The FCC confirmed in February 2024 that AI-generated voices count as artificial. Its stricter "one-to-one" consent rule was struck down by the 11th Circuit on 24 January 2025.\n• **Opt-outs.** Under the FCC rule that took effect on 25 November 2026, opt-out requests must be honoured within ten business days. In HighLevel, a STOP reply puts the contact on Do Not Disturb for texts, and that permanent DND cannot be cleared from the screen; the contact has to text START or a similar keyword.\n• **Send hours.** Telephone solicitations are limited to 8 a.m. to 9 p.m. in the recipient\'s local time. HighLevel\'s workflow time window holds messages outside the hours you set and can use each contact\'s time zone, but it does not apply to internal actions such as tags.\n• **Outside the US.** Canada, the UK and the EU have their own consent rules, and WhatsApp has Meta\'s. We set each channel up for the countries you message.',
        'HighLevel\'s own guidance is that DND and opt-outs should never be worked around with tags or workflow settings. We build the same way, and we do not set up cold texting or bought lists.',
      ],
      figure: fig(
        'messaging-checks',
        'Six checks before a HighLevel account sends its first automated text: the US local number is registered for A2P 10DLC with an approved brand and campaign; consent is captured with the wording and source recorded on the contact; STOP replies put the contact on Do Not Disturb and no workflow works around it; a time window holds messages outside allowed hours in the contact\'s time zone; message content matches the registered campaign and identifies the business; and other channels such as WhatsApp and email have their own opt-in and sending set-up.',
        1235,
        'What we check before any GHL workflow sends a text. This is not legal advice; your counsel decides what your consent wording must say.'
      ),
    },

    // ========== HOW HIGHLEVEL CHARGES ==========
    {
      type: 'grid',
      eyebrow: 'Usage and rebilling',
      tone: 'secondary',
      heading: 'How HighLevel Charges for Automation: Plans, Wallets and Usage',
      subheading:
        'The billing basis for each item, from HighLevel\'s help centre, checked December 2026. We do not quote rates here because they change; we read your account\'s current pricing during the audit.',
      columns: ['Cost item', 'How it is billed', 'What to watch for'],
      items: [
        {
          title: 'Plan',
          columns: [
            'A monthly or annual agency subscription',
            'The plan decides sub-account limits, rebilling options and API access, not how much you send',
          ],
        },
        {
          title: 'Phone and texts',
          columns: [
            'Per message and per minute through HighLevel\'s phone system, plus number and registration fees, paid from the wallet',
            'Long texts count as several segments. Registration fees are separate from sending',
          ],
        },
        {
          title: 'Email',
          columns: [
            'Per email sent through HighLevel\'s email service, paid from the wallet',
            'Volume rises fast with newsletters. Sending domains need authentication to deliver',
          ],
        },
        {
          title: 'Premium workflow actions',
          columns: [
            'Per execution for actions HighLevel marks as premium, such as custom code, some integrations and workflow AI actions',
            'A premium action inside a busy workflow runs thousands of times a month',
          ],
        },
        {
          title: 'AI products',
          columns: [
            'Per response for Conversation AI and per minute for Voice AI, or a per-sub-account AI plan with fair-use limits',
            'Phone charges for voice calls are billed on top. "Unlimited" plans still have fair-use limits',
          ],
        },
        {
          title: 'WhatsApp',
          columns: [
            'A monthly fee per enabled sub-account plus Meta\'s usage charges',
            'From 1 October 2026, HighLevel says service messages are free only up to an allowance per number each month',
          ],
        },
      ],
    },

    // ========== REBILLING NOTE ==========
    {
      type: 'text',
      eyebrow: 'Rebilling',
      tone: 'paper',
      heading: 'Rebilling Usage to Clients Without Losing Money',
      content: [
        'Agencies pay HighLevel first: usage is taken from the agency wallet, then the agency charges the sub-account, at cost or with a mark-up depending on the plan. That works well until a client\'s volume jumps, a fixed-price retainer covers usage it was never priced for, or a premium action inside a busy workflow quietly runs thousands of times.',
        'Before launch, we estimate monthly texts, emails, call minutes, premium action runs and AI use for each workflow, set rebilling to match what the client agreed to pay, and add low-balance alerts so sending does not stop mid-campaign. For businesses with a single account, the same estimate tells you what HighLevel will really cost each month. We do not resell HighLevel; you pay HighLevel directly.',
      ],
    },

    // ========== AI EMPLOYEE ==========
    {
      type: 'text',
      eyebrow: 'AI in HighLevel',
      tone: 'ink',
      heading: 'Conversation AI and Voice AI in HighLevel: Useful, With Limits',
      content: [
        'HighLevel\'s AI products can answer chats and texts, take calls, book appointments and generate workflows or code from a description. Used well, they reply out of hours and take routine questions off your team. Used carelessly, they promise things the business cannot deliver, and the business is responsible for what they say.',
        '• **Give it a narrow job.** Answering a defined set of questions, qualifying with a few fixed questions, or booking into one calendar works far better than "handle all enquiries".\n• **Write down what it must not do.** No prices it has not been given, no medical, legal or financial advice, and a hand-off to a person when it is unsure or the contact asks.\n• **Say it is AI.** Contacts should know they are talking to an automated assistant, and AI calls fall under the same US consent rules as other artificial voices.\n• **Check the AI-built parts.** HighLevel says code generated by its AI should be reviewed and tested before going live. We apply the same to AI-built workflows.\n• **Watch the usage.** Responses and minutes are billed as they happen, and voice calls also pay phone charges.',
        'For a fuller view of where voice and chat assistants help, see [AI voice agents](/solutions/ai-voice-agents) and [AI chatbots](/solutions/ai-chatbots).',
      ],
    },

    // ========== FEATURES WE USE ==========
    {
      type: 'grid',
      eyebrow: 'HighLevel features',
      tone: 'paper',
      heading: 'The HighLevel Workflow Features We Use, and What to Watch For',
      subheading: 'From HighLevel\'s help centre and developer docs, checked December 2026.',
      columns: ['Feature', 'What it does', 'What to watch for'],
      items: [
        {
          title: 'Triggers and filters',
          columns: [
            'Start a workflow when a form is submitted, an appointment is booked, a message arrives, a stage changes and more',
            'Several workflows on the same trigger fire together. Re-entry settings decide whether a contact can go through twice',
          ],
        },
        {
          title: 'Time window and wait steps',
          columns: [
            'Hold messages outside set hours and days, by account or contact time zone, and resume waits only in allowed hours',
            'Internal actions still run outside the window. Contacts without a time zone use the account\'s',
          ],
        },
        {
          title: 'Custom code',
          columns: [
            'Runs JavaScript inside a workflow, using data from earlier steps, and returns values later steps can use',
            'A premium action billed per run. Must be tested before it outputs anything, and keys belong in stored values, not code',
          ],
        },
        {
          title: 'Webhooks and API',
          columns: [
            'Send data to other systems, or let them create and update records, through HighLevel\'s API v2',
            'API v1 reached end of support on 31 December 2025. Old integrations need moving to private integration tokens or OAuth',
          ],
        },
        {
          title: 'Execution logs and enrollment history',
          columns: [
            'Show what each workflow did for each contact, with errors highlighted',
            'HighLevel says logs are kept for 60 days. Errors are only useful if someone checks them',
          ],
        },
        {
          title: 'Snapshots and push updates',
          columns: [
            'Copy a set-up into new or existing sub-accounts, and push later versions',
            'Loading adds without removing duplicates; pushing overwrites snapshot-created assets',
          ],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'secondary',
      heading: 'Example: Untangling a Snapshot Used by Twenty-Five Client Sub-Accounts',
      content: [
        'An illustration, not a client case. A marketing agency serving dental and physiotherapy clinics runs twenty-five client sub-accounts on HighLevel\'s Unlimited plan. All were set up from a snapshot bought two years ago and changed by hand since. Some clinics get two reminder texts for one appointment, three clients\' texts are being filtered by carriers, and last month\'s wallet top-up was far higher than the usage the agency rebilled.',
        '• **Audit.** The master account has 46 workflows, 19 of them unused. Two reminder workflows fire on the same appointment trigger. Eight sub-accounts have local numbers that were never attached to an approved A2P campaign. A review-request workflow uses a premium AI action on every completed appointment, and rebilling is set to cost on some accounts and a fixed price on others.\n• **Agree the rules.** The agency agrees one reminder flow, one no-show flow and one review flow per clinic, which values change per client, and how usage is charged to each client.\n• **Rebuild the master.** A clean master account with the agreed workflows, custom values for clinic name, address, hours and booking link, a time window in each clinic\'s time zone, and STOP handled the same way everywhere.\n• **Fix messaging.** Brand and campaign registration completed for the eight accounts, numbers attached, and message wording matched to the registered campaign.\n• **Roll out.** The new snapshot is tested in a test sub-account, then loaded into one clinic, then the rest in batches. Old workflows are turned off and kept, not deleted.\n• **Watch.** Execution logs, delivery failures and wallet use are checked weekly for the first month, then monthly.',
        'The result is one reminder per appointment, texts that deliver, and usage the agency can predict and rebill. None of it needed a new tool. It needed someone to read the whole set-up before adding to it.',
      ],
    },

    // ========== AUDITS ==========
    {
      type: 'text',
      eyebrow: 'Fix and take over',
      tone: 'paper',
      heading: 'GHL Workflow Audits: Fixing an Account That Has Grown Messy',
      content: [
        'Many of our HighLevel projects start with an account that already has plenty of automation: built from a bought snapshot, by a freelancer who has moved on, or by several people over the years. Before building anything new, we audit what is there.',
        '• **Workflows.** Which ones are published, what triggers them, which overlap or send twice, and which have not run in months.\n• **Pipelines and fields.** Stages with no clear entry rule, duplicate custom fields and values set by several workflows.\n• **Numbers and messaging.** A2P status for each number, sending domains, DND handling, time windows and delivery failures.\n• **Usage and rebilling.** Which workflows drive texts, emails, premium actions and AI, and whether rebilling matches what clients pay.\n• **Integrations.** Anything still on API v1 or an old key, and connections with broader access than they need.\n• **Users and access.** Former staff, freelancers and agencies who can still edit the account.',
        'You receive a written report that puts risks first, then waste, then improvements. Fixes are tested on a few contacts before they go live, and workflows are switched off before anything is deleted.',
      ],
    },

    // ========== MOVING IN ==========
    {
      type: 'text',
      eyebrow: 'Getting started',
      tone: 'ink',
      heading: 'Moving Into HighLevel From Spreadsheets and Separate Tools',
      content: [
        'Many small businesses come to HighLevel from a spreadsheet of leads, a separate booking tool and texts sent from someone\'s phone. The move is less about importing contacts than deciding how the business will work in one system.',
        '• **Decide the pipeline first.** Agree the stages a lead goes through and what moves it, before importing anything.\n• **Import only what you may contact.** Records without a known consent source should not enter workflows that text or email them.\n• **Set up numbers and sending domains before launch.** Registration and email authentication take time and are easy to forget.\n• **Switch over in stages.** Start with new leads, keep the old tools running briefly, then move bookings and follow-up once the first flows are proven.',
        'We work in HighLevel accounts you already run or have just opened. Large data migrations from another CRM are a separate kind of project, and we will say so if that is what you need.',
      ],
    },

    // ========== DATA AND SECURITY ==========
    {
      type: 'text',
      eyebrow: 'Data and security',
      tone: 'paper',
      heading: 'Data, Security and HIPAA in HighLevel',
      content: [
        'HighLevel says it hosts its platform on Google Cloud and Amazon Web Services, and its sub-processor list places them in the United States. It publishes a SOC 2 Type II report covering security, availability and confidentiality, and an ISO/IEC 27001:2022 certificate, through its trust centre. We found no option for keeping data only in the EU, so businesses with strict data-location rules should check before choosing HighLevel.',
        'For US healthcare businesses, HighLevel offers an optional **HIPAA add-on** at agency level, with a business associate agreement signed in the account. Its help centre says the agreement ends automatically if the add-on payment fails, and describes a per-sub-account setting. We confirm how it is enabled in your account before any patient information goes into HighLevel, and keep health details out of texts, task titles and notifications.',
        'On every project we:',
        '• Use private integration tokens or OAuth apps with only the access each connection needs, never a shared login.\n• Limit who can edit workflows, snapshots and integrations, and remove access for former staff, freelancers and agencies.\n• Keep personal data out of internal notifications unless the recipient needs it.\n• Respect DND, consent and unsubscribes in every workflow.',
      ],
    },

    // ========== WHEN TO USE WHAT ==========
    {
      type: 'grid',
      eyebrow: 'Choosing the tool',
      tone: 'ink',
      heading: 'When GoHighLevel Is the Right Tool, and When It Is Not',
      subheading:
        'HighLevel is strongest as one system for leads, booking and messaging. For some businesses, something else fits better.',
      columns: ['Option', 'Choose it when', 'Watch out for'],
      items: [
        {
          title: 'GoHighLevel',
          columns: [
            'Agencies serving many local clients, or small businesses that want CRM, booking, texting and email in one account',
            'Usage-based messaging and AI costs. Reporting and permissions are simpler than larger CRMs',
          ],
        },
        {
          title: 'HubSpot',
          columns: [
            'Larger sales and marketing teams that need deeper reporting, permissions and objects',
            'Edition-based pricing that rises with seats and features',
          ],
        },
        {
          title: 'Zapier or Make',
          columns: [
            'Connecting HighLevel to apps it has no built-in action for, built and changed by non-developers',
            'Task or credit billing at volume. Error handling needs designing in',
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
          title: 'A dedicated tool',
          columns: [
            'A specialist booking, practice management or help desk system already runs the core of the business',
            'HighLevel may duplicate it. Connecting the two can be better than replacing one',
          ],
        },
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How We Build GoHighLevel Automation: Six Phases, Each With a Gate',
      content: [
        'Every project follows the same six phases. Each one ends with a gate you sign off before the next begins, so nothing goes live in your account without your approval. Timelines are agreed in the proposal.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a GoHighLevel automation project with the gate after each: discovery and audit review the account, plan, numbers, snapshots and existing workflows (gate: scope agreed); design sets pipeline rules, messages, consent, send hours and usage estimates (gate: you approve the design); build creates workflows, calendars and integrations in your account (gate: runs on test contacts); testing covers real cases, opt-outs, time zones and failures (gate: your team signs off); launch switches flows on one at a time, or one sub-account first for agencies, with old workflows turned off but kept (gate: named owner); and monitoring checks execution logs, delivery failures and wallet use.',
        1127
      ),
    },

    // ========== MISTAKES ==========
    {
      type: 'text',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three GoHighLevel Mistakes That Cost Leads and Money',
      content: [
        'Most HighLevel problems we are asked to fix come from three habits. Each one is cheap to avoid and expensive to undo.',
      ],
      figure: fig(
        'failure-modes',
        'Three common GoHighLevel mistakes: loading snapshots without a master account, so duplicates and local edits pile up and every client account drifts, avoided by keeping one master per offer, a change log and a test sub-account; texting before numbers are registered and consent is recorded, so carriers filter messages and opt-outs are mishandled, avoided by completing A2P registration, capturing consent and respecting DND; and launching without estimating usage, so premium actions, AI and messaging drain the wallet and rebilling does not cover it, avoided by estimating usage per workflow and setting rebilling and low-balance alerts before launch.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What GoHighLevel Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one project can be a single follow-up workflow and another a full agency snapshot rebuild across dozens of client accounts. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. You pay HighLevel and any other tools directly, with no mark-up from us.',
        'What moves the cost:',
        '• **State of the account.** Untangling a bought snapshot and years of changes takes longer than building in a clean account, but is usually where the value is.\n• **Number of sub-accounts.** Agencies rolling changes out to many clients need a master account, testing and staged roll-outs.\n• **Messaging set-up.** Registration help, consent capture and opt-out handling across channels and countries.\n• **Integrations and code.** Connections to accounting, job management or product systems, and custom code steps.\n• **AI.** Conversation or Voice AI needs scripts, limits, testing and monitoring.\n• **Support after launch.** Monitoring, usage checks and changes as your process changes.',
        'The simplest way to find out is the [free automation audit](/free-automation-audit). We look at your account and the work your team still does by hand, tell you what to fix or automate first, and send a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'secondary',
      heading: 'Ways to Work With Our GHL Experts',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A first look at your account and the work your team does by hand, with a plain answer on what to fix or automate first',
            'Businesses and agencies that want an outside view before spending anything',
          ],
        },
        {
          title: 'Account audit and clean-up',
          columns: [
            'The full audit described above, a written report and the agreed fixes, starting with risks',
            'Accounts built from bought snapshots or by several people',
          ],
        },
        {
          title: 'New automation build',
          columns: [
            'One process designed, built, tested and switched on, with messaging rules and documentation',
            'A first project, or a new process in an account already in good shape',
          ],
        },
        {
          title: 'Agency snapshot build',
          columns: [
            'A master account and snapshot for one offer, with custom values, a change log and a tested roll-out plan',
            'Agencies setting up or rebuilding the account they load into every client',
          ],
        },
        {
          title: 'Ongoing GHL support',
          columns: [
            'Monitoring of errors, delivery and usage, changes when your process changes, and new workflows as needed',
            'Businesses and agencies that rely on HighLevel but have no in-house admin',
          ],
        },
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'paper',
      heading: 'When We Are Not the Right GoHighLevel Partner',
      content: [
        'We would rather say no early than take on work we are not the best choice for. We are probably not the right fit if:',
        '• **You want cold texting, bought lists or ways around opt-outs.** We only message contacts who have agreed to it, and we respect DND everywhere.\n• **You need funnels, websites or ad creative.** We automate the processes behind them, not the design and copy.\n• **You want a large migration from another CRM.** We work in HighLevel accounts you already run or have just opened.\n• **You need help running a SaaS business on HighLevel.** We can build the automation behind SaaS mode, not your pricing, sales or client support.\n• **The job is one small workflow you can build yourself.** HighLevel\'s help centre and templates may be all you need.',
      ],
    },

    // ========== OPTIONS ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'ink',
      heading: 'Do It Yourself, Hire a GHL Freelancer, or Work With Clickmasters',
      subheading:
        'Three common routes to GoHighLevel automation. Freelance marketplaces list many HighLevel specialists.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Do it yourself',
          columns: [
            'Lowest cash cost. HighLevel\'s help centre and community are large. You learn the account',
            'Messaging rules, snapshots and usage are easy to get wrong. Knowledge sits with one person',
          ],
        },
        {
          title: 'A GHL freelancer',
          columns: [
            'Quick, affordable set-up of funnels, workflows and snapshots',
            'Quality varies widely. Registration, consent and usage planning are often out of scope',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Audits, automation, messaging compliance, integrations and AI from one team. Built in your account',
            'We do not build funnels or ad creative. Needs time from the people who run the process',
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
        '• **Other platforms:** [HubSpot](/platforms/hubspot-automation-services), [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services), [n8n](/platforms/n8n-automation-services) and [Airtable](/platforms/airtable-automation-services).\n• **The jobs HighLevel does:** [appointment booking automation](/solutions/appointment-booking-automation), [lead generation automation](/solutions/lead-generation-automation), [CRM automation](/solutions/crm-automation), [marketing automation](/solutions/marketing-automation) and [sales automation](/solutions/sales-automation).\n• **AI on the phone and in chat:** [AI voice agents](/solutions/ai-voice-agents) and [AI chatbots](/solutions/ai-chatbots).\n• **For agencies:** [automation for marketing agencies](/industries/ai-automation-for-marketing-agencies).\n• **A real build:** our [AI receptionist and lead response case study](/case-studies/ai-receptionist-lead-response-automation) compares a HighLevel-centred route with a custom one.\n• **Integrations:** [data and integration services](/services/data-and-integration).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'GoHighLevel Automation Services FAQs',
      items: [
        {
          title: 'What do GoHighLevel automation services include?',
          description:
            'They cover the whole account rather than one workflow: auditing what already exists, agreeing pipeline stages and message rules, building workflows, calendars and integrations, setting up compliant texting, estimating usage, testing with real contacts and documenting who owns what. For agencies they also cover snapshots and roll-outs to client sub-accounts. Good services watch for errors, delivery failures and usage after launch.',
        },
        {
          title: 'What does a GHL consultant do that a snapshot cannot?',
          description:
            'A snapshot copies someone else\'s set-up. A consultant fits the set-up to how your business actually sells, checks it does not double up with what is already in the account, registers numbers and handles consent so texts deliver, estimates what it will cost to run, and leaves you with something you can maintain.',
        },
        {
          title: 'Do we need A2P 10DLC registration to send texts from HighLevel?',
          description:
            'For business texts from US local 10-digit numbers on HighLevel\'s phone system, yes. HighLevel requires a registered brand and an approved campaign, with each sending number attached to the campaign. Toll-free numbers use a separate verification. Registration done in your own Twilio account does not carry over to HighLevel\'s phone system.',
        },
        {
          title: 'Can HighLevel stop texts going out at night?',
          description:
            'Yes. A workflow\'s time window holds texts, emails and calls outside the hours and days you set and sends them at the next allowed time, using either the account\'s or each contact\'s time zone. It does not hold internal actions such as tags or field updates. Wait steps can also be limited to allowed hours.',
        },
        {
          title: 'What happens when a contact replies STOP?',
          description:
            'HighLevel puts the contact on Do Not Disturb for texts. That permanent DND cannot be removed from the contact screen; the contact has to text START or a similar keyword to opt back in. Workflows should never try to work around it with tags or settings, and we build every texting workflow on that basis.',
        },
        {
          title: 'What is the difference between a sub-account and a snapshot?',
          description:
            'A sub-account is a client\'s own HighLevel account, with its contacts, calendars, numbers and workflows. A snapshot is a copy of one account\'s set-up that can be loaded into others. Snapshots carry assets such as workflows, funnels, forms and custom fields, but not contacts, conversations, appointments or integrations.',
        },
        {
          title: 'What are premium workflow actions in HighLevel?',
          description:
            'Actions HighLevel bills each time they run, such as custom code, some third-party integrations and workflow AI actions. The charge comes from the wallet and agencies can rebill it. A premium action inside a busy workflow can run thousands of times a month, so we count them before launch.',
        },
        {
          title: 'Can you fix or take over a GoHighLevel account someone else built?',
          description:
            'Yes, and it is a large part of our HighLevel work. We review workflows, pipelines, numbers and messaging, usage and rebilling, integrations and user access, then give you a written report that puts risks first. Workflows are switched off and checked before anything is deleted, and fixes are tested on a few contacts first.',
        },
        {
          title: 'Do you set up Conversation AI and Voice AI in HighLevel?',
          description:
            'Where they help. We give each assistant a narrow job, write down what it must not say, make sure contacts know it is AI, hand off to a person when it is unsure, and test it on real questions. Responses and minutes are billed on use, and voice calls also pay phone charges, so we estimate both first.',
        },
        {
          title: 'Is HighLevel HIPAA compliant?',
          description:
            'HighLevel offers an optional HIPAA add-on at agency level with a business associate agreement signed in the account. Its help centre says the agreement ends automatically if the add-on payment fails. Without the add-on and the agreement in place, patient information should not go into HighLevel. We confirm the set-up in your account first.',
        },
        {
          title: 'How much do GoHighLevel automation services cost?',
          description:
            'It depends on the state of your account, the number of sub-accounts, messaging and registration work, integrations, AI and whether we support it afterwards. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. You pay HighLevel and other tools directly.',
        },
        {
          title: 'Who owns the workflows and snapshots?',
          description:
            'You do. Everything is built in your HighLevel agency account or sub-account and your other accounts, with integrations and credentials registered to you, and you receive the documentation. You can keep us on for monitoring and changes, hand day-to-day work to your own team, or move it to someone else later.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With the Workflows That Talk to Your Leads',
      subheading:
        'Book a free automation audit. We look at your HighLevel account and the work your team still does by hand, then tell you what to fix or automate first, whether your texts are set up to deliver, and what it will cost to run. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
