// content/services/business-growth-automation.ts
// Pillar page for the "Business Growth Automation" group in the AI Services menu: /services/business-growth-automation
// Primary keyword: "business growth automation" (not owned by any other page; see
// content/seo-content/business-growth-automation-seo/05-cannibalization-audit.md). Routes to the five child pages.
// Source package: content/seo-content/business-growth-automation-seo/. Diagrams: scripts/content-images/pages/business-growth-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names or certifications.
import { ServiceContent } from '../type';

const IMG = '/images/services/business-growth-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const businessGrowthAutomation: ServiceContent = {
  slug: 'business-growth-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  lastModified: '2026-12-21',
  title: 'Business Growth Automation Services | Clickmasters',
  metaDescription:
    'Business growth automation for leads, sales, marketing, CRM and booking, built as one pipeline in your own CRM, with consent and stop rules built in.',
  keywords:
    'business growth automation, growth automation, revenue automation, sales and marketing automation services, lead to revenue automation, automate sales and marketing, pipeline automation, revenue operations automation, sales and marketing automation, what is revenue automation',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Business Growth Automation for Leads, Sales, CRM and Bookings',
      subheading:
        'Business growth automation connects the steps between a new enquiry and a paying customer: capturing and qualifying leads, booking meetings, following up, nurturing the people who are not ready yet, and keeping the CRM accurate throughout. Clickmasters builds it as one pipeline inside your own CRM and tools, with consent and stop rules built in.',
      stats: [
        { label: 'SCOPE', value: 'Leads, sales, marketing, CRM and booking, one team' },
        { label: 'RECORD', value: 'Built in your CRM, which stays the source of truth' },
        { label: 'RULES', value: 'Consent, opt-outs and stop rules from day one' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See all AI services', link: '/services' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'Business Growth Automation at a Glance',
      content: [
        '• **What it is:** automation of the revenue pipeline, from the first enquiry to a signed deal and a repeat customer, using rules for fixed steps and AI for reading, qualifying and drafting.\n• **What we build:** [AI lead generation](/services/ai-lead-generation), [sales automation](/solutions/sales-automation), [marketing automation](/solutions/marketing-automation), [CRM automation](/solutions/crm-automation) and [appointment booking automation](/solutions/appointment-booking-automation).\n• **Where it runs:** in your CRM, such as HubSpot, Salesforce, Pipedrive or GoHighLevel, connected to your forms, inbox, calendar and ad platforms, with Zapier, Make, n8n or custom code where needed.\n• **Who decides:** your team owns pricing, discounts, contracts and any message that needs judgment. The automation prepares, reminds and records.\n• **How to start:** a [free automation audit](/free-automation-audit) of your lead flow, with no obligation to go further.',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What Business Growth Automation Is, and What It Is Not',
      content: [
        'Most businesses do not lose revenue because they lack leads. They lose it between steps. An enquiry arrives on Friday evening and nobody replies until Monday. A booked call is forgotten because no reminder went out. A promising deal goes quiet because follow-up depended on one person remembering. A contact who was not ready to buy in spring is never heard from again. Business growth automation closes those gaps so every lead moves to the next step on time, whatever the hour and whoever is busy.',
        'The five services in this group each cover one stretch of that pipeline:',
        '• **AI lead generation:** responds to new enquiries quickly, asks qualifying questions, scores fit and routes the lead to the right person. Our [AI lead generation](/services/ai-lead-generation) page covers response, qualification, enrichment and routing.\n• **Appointment booking automation:** lets prospects and clients book, confirm, reschedule and cancel without email back-and-forth, with reminders to cut no-shows. See [appointment booking automation](/solutions/appointment-booking-automation).\n• **Sales automation:** follow-up tasks and sequences, pipeline stage updates, proposals and quotes, so selling time goes on conversations. See [sales automation](/solutions/sales-automation).\n• **Marketing automation:** segments, nurture tracks and campaigns for people who are not ready yet, handing them to sales when they are. See [marketing automation](/solutions/marketing-automation), and for where it stops and sales takes over, [sales automation vs marketing automation](/blog/sales-automation-vs-marketing-automation).\n• **CRM automation:** keeps contacts, owners, stages and activity accurate without reps re-keying the same record. Every other service depends on it. See [CRM automation](/solutions/crm-automation).',
        'Growth automation is not a way to send more cold email. Sending volume without consent gets your domain filtered and breaks the law in many places. It is also not a replacement for a sales team or a marketing strategy: it makes a working process faster and more consistent, and it shows you where the process is weak. If your problem is internal admin rather than revenue, such as invoices or reporting, see [AI process automation](/services/ai-automation).',
      ],
      figure: fig(
        'services-map',
        'The lead-to-revenue pipeline and the service at each stage: marketing automation to attract and nurture, AI lead generation to capture and qualify, appointment automation to book and reduce no-shows, and sales automation to follow up and close, with CRM automation underneath as the record every stage reads and writes.',
        1027,
        'The five services in the Business Growth Automation group and where each one sits in the pipeline.'
      ),
    },

    // ========== ROUTING TABLE ==========
    {
      type: 'grid',
      eyebrow: 'Which service',
      tone: 'secondary',
      heading: 'Which Growth Automation Service Do You Need?',
      subheading:
        'Start from where leads or deals get stuck, not from the tool. If two rows fit, the audit will tell you which one comes first.',
      columns: ['If you need to…', 'Service', 'Typical example'],
      items: [
        {
          title: 'Reply to every new enquiry quickly, qualify it and get it to the right person',
          columns: [
            '[AI lead generation](/services/ai-lead-generation)',
            'A web form lead gets a relevant reply at once, answers two qualifying questions and lands with the right rep',
          ],
        },
        {
          title: 'Stop the back-and-forth of booking meetings, and cut no-shows',
          columns: [
            '[Appointment booking automation](/solutions/appointment-booking-automation)',
            'A qualified lead books a slot from live availability, gets reminders and can reschedule in one click',
          ],
        },
        {
          title: 'Make follow-up, pipeline updates and quotes happen without relying on memory',
          columns: [
            '[Sales automation](/solutions/sales-automation)',
            'After a discovery call, tasks are created, the deal stage moves and a quote draft is ready for review',
          ],
        },
        {
          title: 'Keep leads who are not ready yet warm, and hand them back when they are',
          columns: [
            '[Marketing automation](/solutions/marketing-automation)',
            'Opted-in contacts get a nurture track by interest; a pricing-page visit alerts the owner',
          ],
        },
        {
          title: 'Trust your CRM again: no duplicates, no missing owners, no re-keying',
          columns: [
            '[CRM automation](/solutions/crm-automation)',
            'Duplicates merge on entry, activity logs itself and every deal has an owner and a next step',
          ],
        },
        {
          title: 'Answer enquiries by chat or phone in a conversation',
          columns: [
            'See [AI agents and assistants](/services/ai-agents-and-assistants), including [AI voice agent development](/services/ai-voice-agents)',
            'A voice agent answers after-hours calls, qualifies and books into the sales calendar',
          ],
        },
        {
          title: 'Automate back-office work such as invoices, reports or approvals',
          columns: [
            'Not this group: see [AI process automation](/services/ai-automation)',
            'A signed deal triggers the invoice in accounting and the onboarding checklist',
          ],
        },
      ],
    },

    // ========== THE FIVE SERVICES ==========
    {
      type: 'features',
      eyebrow: 'The five services',
      tone: 'paper',
      heading: 'The Five Services in Business Growth Automation',
      subheading:
        'Each service has its own page with scope, examples and FAQs. Here is how they differ and when each one leads.',
      items: [
        {
          title: 'AI Lead Generation',
          description:
            'Fast response, conversational qualification, enrichment, scoring and routing for every new enquiry. Best when leads wait, slip through after hours or reach the wrong person.',
          icon: 'Target',
          link: '/services/ai-lead-generation',
        },
        {
          title: 'Sales Automation',
          description:
            'Follow-up tasks and sequences, stage updates, proposals and quotes. Best when deals stall between meetings and reps spend their day on admin.',
          icon: 'TrendingUp',
          link: '/solutions/sales-automation',
        },
        {
          title: 'Marketing Automation',
          description:
            'Segmentation, nurture, campaigns and re-engagement for opted-in contacts, with a clear handoff to sales. Best when most leads are not ready to buy yet.',
          icon: 'Megaphone',
          link: '/solutions/marketing-automation',
        },
        {
          title: 'CRM Automation',
          description:
            'Clean capture, deduplication, ownership, activity logging and reporting inside your CRM. Best when nobody trusts the data, and before anything else is automated.',
          icon: 'Database',
          link: '/solutions/crm-automation',
        },
        {
          title: 'Appointment Automation',
          description:
            'Self-serve booking from live availability, intake questions, confirmations, reminders and rescheduling. Best when meetings, consultations or visits are how you sell.',
          icon: 'CalendarCheck',
          link: '/solutions/appointment-booking-automation',
        },
      ],
    },

    // ========== WORKING TOGETHER ==========
    {
      type: 'text',
      eyebrow: 'Working together',
      tone: 'ink',
      heading: 'How the Services Work Together on One Pipeline',
      content: [
        'Take a home renovation company that gets enquiries from its website, ads and phone. A web form arrives at 9pm. [AI lead generation](/services/ai-lead-generation) replies at once, asks about the project, budget range and postcode, and scores the lead. A good fit gets a link to book a site visit; [appointment booking automation](/solutions/appointment-booking-automation) offers slots from the estimator\'s real calendar, sends a confirmation and reminds the customer the day before.',
        'After the visit, [sales automation](/solutions/sales-automation) creates the follow-up task, moves the deal stage and prepares a quote draft for the estimator to check and send. If the customer goes quiet, a reminder goes to the estimator rather than an endless chain of automatic emails. Leads that are not ready, such as someone planning work next year, join a [marketing automation](/solutions/marketing-automation) track with project ideas and seasonal reminders, provided they agreed to receive them.',
        'Underneath all of it, [CRM automation](/solutions/crm-automation) keeps one record per customer, with the source, consent, owner and every touch logged, so the owner can see which channels produce jobs and not just enquiries. Industry pages show the same pattern elsewhere, for example [AI automation for real estate](/industries/ai-automation-for-real-estate) and [AI automation for marketing agencies](/industries/ai-automation-for-marketing-agencies).',
      ],
    },

    // ========== SYSTEM LAYERS ==========
    {
      type: 'text',
      eyebrow: 'How it works',
      tone: 'paper',
      heading: 'How a Business Growth Automation System Works',
      content: [
        'Every growth system we build, whatever the CRM, has the same six layers. Naming them makes it easier to see where leads leak and what you are paying for.',
        '1. **Sources:** every place a lead can arrive. Web forms, ad lead forms, chat, phone calls, email, referrals and events.\n2. **Capture and consent:** one record per person, duplicates merged on entry, and the lead source and marketing consent stored with the contact.\n3. **Qualification and enrichment:** rules plus AI to read free-text enquiries, add company data where it is lawful to do so, and score fit and intent.\n4. **Routing and actions:** the right owner, a booking link or a call, a nurture track or a task. Every automated sequence has stop rules: it ends when the person replies, books, buys or opts out.\n5. **The CRM as the system of record:** stages, owners and activity are written back automatically. People update the CRM when they decide something, not to log what software already knows.\n6. **Reporting and feedback:** source to booked meeting to won deal, so you can see which channels and rules pay, and change the ones that do not.',
        'The CRM sits at the centre. We build in the one you already use, including [HubSpot](/platforms/hubspot-automation-services) and [GoHighLevel](/platforms/gohighlevel-automation-services), and connect the rest with [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services). Integrations depend on what each system offers, which we confirm during discovery.',
      ],
      figure: fig(
        'system-layers',
        'The six layers of a business growth automation system: sources, capture and consent, qualification and enrichment, routing and actions with stop rules, the CRM as the system of record, and reporting from source to revenue.',
        1383
      ),
    },

    // ========== DECISION ==========
    {
      type: 'text',
      eyebrow: 'Choosing where to start',
      tone: 'ink',
      heading: 'Where to Start: Finding the Leak in Your Pipeline',
      content: [
        'Fix the earliest leak first. Nurture campaigns cannot help leads who never got a reply, and fast replies do not help if they land in a CRM full of duplicates. We ask the same questions, in this order, in every audit.',
        'The first question is the one most vendors skip. If your lead volume is small enough that one person handles every enquiry well, with time to spare, automation will cost more than it saves. Write the process down and come back when volume grows.',
      ],
      figure: fig(
        'leak-decision',
        'Decision chain for where to start: if one person handles every lead well, do not automate yet; if the CRM is unreliable, start with CRM automation; if new leads wait or get lost, AI lead generation; if meetings are hard to book or no-show, appointment automation; if deals stall on follow-up, sales automation; if most leads go cold, consent-based marketing automation.',
        1497
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Options compared',
      tone: 'paper',
      heading: 'When Each Type of Growth Automation Pays Off',
      subheading: 'Including the option most vendors leave out: not automating yet.',
      columns: ['Option', 'Use it when', 'Avoid it when'],
      items: [
        {
          title: 'Do not automate (yet)',
          columns: [
            'Lead volume is low, one person handles every enquiry well, or the sales process changes every month',
            'Leads wait, get lost or reach the wrong person, or reps spend hours on admin',
          ],
        },
        {
          title: 'CRM automation',
          columns: [
            'Data is duplicated, owners are missing, or reps keep spreadsheets because the CRM is wrong',
            'You have no CRM yet. Choose and set one up first',
          ],
        },
        {
          title: 'AI lead generation',
          columns: [
            'Enquiries arrive at all hours and response speed or routing is inconsistent',
            'Most leads come through personal referrals that a person should answer directly',
          ],
        },
        {
          title: 'Appointment automation',
          columns: [
            'Sales or service depends on calls, consultations or visits, and booking takes back-and-forth',
            'Every booking needs a manual check that cannot be written as rules',
          ],
        },
        {
          title: 'Sales automation',
          columns: [
            'Deals stall between steps and follow-up depends on individual memory',
            'You have very few large deals where every message is bespoke',
          ],
        },
        {
          title: 'Marketing automation',
          columns: [
            'You have opted-in contacts who are not ready yet, and content worth sending them',
            'You have no consent to email or text the list, or nothing useful to say',
          ],
        },
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'Our Business Growth Automation Process: Six Phases, Each With a Gate',
      content: [
        'Growth automation follows the same published process as all our work, from audit to production. Two things are specific to revenue work. We test with test leads that travel every route, including duplicates, opt-outs, out-of-area enquiries and people who reply mid-sequence. And we switch things on in stages, so a routing mistake reaches a handful of leads rather than your whole list.',
        'How long each phase takes depends on the number of sources and systems, the state of the CRM and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a business growth automation project with the gate after each: discovery (first leak agreed), strategy and mapping (you approve the plan), development (runs on test data), testing with test leads, duplicates and opt-outs (your team signs off), staged deployment (named owner and alerts on) and monitoring of the funnel.',
        1127
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for Your Pipeline',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We review lead sources, response times, the CRM, the sales stages and where leads are lost today',
            'Agreement on the first leak to fix, and what stays manual',
          ],
        },
        {
          title: '2. Strategy and mapping',
          columns: [
            'We map fields, owners, routing rules, consent capture, stop rules and handoffs, and confirm which systems offer an API',
            'You approve the plan and scope in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build in your CRM and tools, on the platform agreed in the plan',
            'A working build that runs on test data',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Test leads through every route, including duplicates, opt-outs, out-of-hours enquiries and replies mid-sequence',
            'Your sales and marketing leads sign off on routing and messages',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Switched on in stages, one source or segment first. Documentation and access are handed over',
            'A named owner on your side and working alerts',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We watch routing, bounces, complaints and conversion by stage, and adjust rules and messages. Scope and terms are agreed per project',
            'Regular funnel review and the next leak to fix',
          ],
        },
      ],
    },

    // ========== RISK & COMPLIANCE ==========
    {
      type: 'text',
      eyebrow: 'Risk & compliance',
      tone: 'paper',
      heading: 'Consent, Deliverability and Compliance in Growth Automation',
      content: [
        'Growth automation sends messages to people in your name, so the rules on email, texts and calls apply to every sequence it runs. Breaking them costs more than fines: mailbox providers filter your domain and phone carriers block your number, and that hurts every message you send afterwards. These are the rules that shape a sensible build:',
        '• **Bulk email rules from Gmail and Yahoo.** Since February 2024, [Google requires](https://support.google.com/a/answer/81126) anyone sending more than 5,000 messages a day to Gmail addresses to authenticate with SPF, DKIM and DMARC, offer one-click unsubscribe and keep spam complaint rates below 0.3%. Yahoo set similar rules at the same time, Microsoft began sending non-compliant bulk mail to Outlook.com junk folders from 5 May 2025, and Gmail stepped up rejections of non-compliant mail from November 2025. We set up authentication and unsubscribe handling before the first campaign.\n• **US email law.** Under the CAN-SPAM Act, commercial email must not use misleading headers or subject lines, must include a physical postal address and a working opt-out, and opt-outs must be honoured within 10 business days.\n• **Consent for marketing in the UK and EU.** The UK\'s PECR and the EU ePrivacy rules generally require consent before sending marketing email or texts to individuals, with a limited "soft opt-in" for existing customers. Under Article 21 of the EU GDPR, anyone can object to direct marketing at any time, and their data must then no longer be used for it.\n• **Texts and calls in the US.** The Telephone Consumer Protection Act requires prior express consent for many automated marketing texts and calls. FCC rules that took effect on 11 April 2025 require opt-outs to be honoured within 10 business days, and an FCC update in force since 25 November 2026 lets senders name one clearly disclosed opt-out method, such as replying STOP, while still honouring the standard opt-out words. Telemarketing calls and texts are also barred before 8am and after 9pm in the recipient\'s local time. Business texting in the US also needs carrier registration (A2P 10DLC).\n• **Lead enrichment and personal data.** Adding data about people from third-party sources needs a lawful basis under the GDPR and, usually, telling them. In December 2024 the French regulator CNIL fined the contact-data tool KASPR €240,000, partly for collecting contact details without a lawful basis. We only enrich from sources you are entitled to use, and keep the source on the record.',
        'Regulatory details above are correct as of December 2026 and vary by country and state, so check them again before you rely on them. We design with these rules in mind: consent and source stored on every contact, unsubscribe and STOP handled automatically across tools, stop rules on every sequence, quiet hours for texts and calls, and suppression lists shared between systems so an opt-out in one place counts everywhere.',
        'Formal compliance is a shared responsibility that depends on your markets, lists and setup, and is confirmed for your project. We do not provide legal advice. Your legal or compliance lead should review consent wording and any campaign to people who have not opted in.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'ink',
      heading: 'After Launch: What to Measure in Growth Automation',
      content: [
        'Growth automation needs watching, because your offers, team and markets change and so do the rules of the platforms you send through. The routine work after launch is reading the funnel and fixing the step that slipped. These are the measures we review with clients, because each one points to a specific fix:',
        '• **Time to first response:** how long new leads wait for a relevant reply, by source and by time of day.\n• **Lead to booked meeting:** the share of qualified leads that book, and where the rest drop out.\n• **Show rate:** booked meetings that actually happen, before and after reminders.\n• **Stage conversion and time in stage:** where deals stall, by owner and by stage.\n• **Deliverability and complaints:** bounces, spam complaints, unsubscribes and STOP replies. A rising complaint rate is the first sign that a sequence needs to change.\n• **CRM data quality:** duplicates created, records without an owner, deals without a next step.',
        'Monitoring and improvement after launch is part of our process, and scope and terms are agreed per project. Some clients keep us on to maintain and extend their automations. Others take full ownership after handover, using the documentation we leave. Either way, the CRM, workflows and data belong to you, and you pay platform and usage costs directly to the providers.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'paper',
      heading: 'Three Common Growth Automation Mistakes and How to Avoid Them',
      subheading: 'These are the reasons growth automation gets switched off, or starts costing you customers.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Automating volume, not response',
          columns: [
            'More cold email and texts go out, spam complaints rise, and your domain or number gets filtered',
            'Consent first, authenticated sending, one-click unsubscribe, and fast replies to people who asked. See [AI lead generation](/services/ai-lead-generation)',
          ],
        },
        {
          title: 'Building on a dirty CRM',
          columns: [
            'Leads go to the wrong rep, people get the same email twice, and reports cannot be trusted',
            'Merge duplicates, set field owners and required fields before anything else runs. See [CRM automation](/solutions/crm-automation)',
          ],
        },
        {
          title: 'No stop rules',
          columns: [
            'Sequences keep emailing someone who replied, booked or became a customer',
            'Stop or switch tracks when a person replies, books, buys or opts out',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common growth automation mistakes: automating volume instead of response, which raises spam complaints, avoided with consent, authenticated sending and one-click unsubscribe; building on a dirty CRM, which misroutes leads, avoided by merging duplicates and setting field owners; and no stop rules, which keeps emailing people who replied or bought, avoided by stopping sequences on reply, booking, purchase or opt-out.',
        977
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'What Business Growth Automation Costs',
      content: [
        'We do not publish fixed prices, because the same request can be one lead-routing workflow or a full pipeline across marketing, sales and booking. Every proposal ties the fee to concrete deliverables: the audit, the plan, the build and any ongoing support. You pay CRM, platform, messaging and AI usage costs directly to the providers, so there is no mark-up hidden in a licence fee.',
        'What moves the cost:',
        '• **Number of lead sources and tools.** Each source, ad platform, calendar and inbox adds connections and tests.\n• **CRM state.** A clean CRM is quick to build on. Years of duplicates and custom fields need cleaning and rules first.\n• **Routing complexity.** Territories, round-robin, capacity and specialist routing add rules and edge cases.\n• **Channels.** Email alone is simpler than email plus SMS plus calls, each with its own consent and opt-out handling.\n• **AI steps.** Reading free-text enquiries, drafting replies or scoring intent add testing and review.\n• **How much you want us to run.** A one-off build costs less up front than a build plus ongoing funnel review.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at your lead flow, tell you where leads are lost and what is worth automating first, and give you a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on Growth Automation',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of your lead flow, CRM and follow-up, with a plain answer on where leads are lost and what to fix first',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Single-stage build',
          columns: [
            'One stretch of the pipeline, such as lead response or booking, mapped, built, tested and switched on in stages',
            'A first project, or proof before a wider rollout',
          ],
        },
        {
          title: 'Full-pipeline programme',
          columns: [
            'Lead generation, booking, sales, nurture and CRM built on one record and one set of rules, in order of return',
            'Sales and marketing teams with several sources and a CRM that has grown messy',
          ],
        },
        {
          title: 'Advisory only',
          columns: [
            'Pipeline review, CRM and platform choice, and a plan your own team can build from. See [AI strategy and advisory](/services/ai-strategy-advisory)',
            'Companies with an in-house RevOps or marketing operations team',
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
        'We would rather say no early than build something that damages your reputation. We are probably not the right partner if:',
        '• **You want bulk cold email or texts to bought lists.** We build around consent and opt-outs, and we will not help send to lists you have no right to contact.\n• **You need leads supplied.** We automate what happens to your leads. We do not run ads, sell lead lists or guarantee lead numbers.\n• **Your lead volume is low and stable.** One well-organised person may do better than any automation. We will say so in the audit.\n• **You want AI to set prices, approve discounts or sign contracts.** We automate the preparation. Your team makes those decisions.\n• **You need a full CRM migration as the main project.** We build on the CRM you have, and can clean it up, but a large platform migration may need a specialist implementation partner.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Your CRM\'s Built-in Tools, a Marketing Agency, or Clickmasters',
      subheading: 'Three common routes to growth automation, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Use your CRM\'s built-in workflows yourself',
          columns: [
            'Lowest cash cost. No extra tools. Good for simple follow-up and reminders',
            'Gaps between tools (forms, calendars, phone, ads) stay manual. Stop rules, deduplication and consent handling are often skipped',
          ],
        },
        {
          title: 'Hire a marketing or lead-generation agency',
          columns: [
            'Campaigns, creative and media buying. Brings new leads in',
            'Focuses on getting leads, not on what happens after. Systems may be built in the agency\'s accounts',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'One team across lead response, booking, sales, nurture and CRM. Vendor-neutral tool choice. Built in your accounts, which you own',
            'We do not run ads or write campaigns. Needs time from your sales and marketing owners. Not worth it at very low lead volume',
          ],
        },
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related AI Services and Guides',
      content: [
        '• **Our other AI services:** [AI process automation](/services/ai-automation) for workflows, RPA and reporting, [AI agents and assistants](/services/ai-agents-and-assistants) for chatbots and voice agents, and [data and integration services](/services/data-and-integration) for documents and connected systems.\n• **Related solutions:** [lead generation automation](/solutions/lead-generation-automation) and [customer support automation](/solutions/customer-support-automation).\n• **Software we build on:** [AI sales and CRM software](/products/ai-sales-crm), [AI marketing automation software](/products/ai-marketing-automation) and [AI email automation](/products/ai-marketing-automation/ai-email-automation).\n• **Platforms:** [HubSpot automation](/platforms/hubspot-automation-services), [GoHighLevel automation](/platforms/gohighlevel-automation-services) and [Airtable automation](/platforms/airtable-automation-services).\n• **By industry:** [AI automation for professional services](/industries/ai-automation-for-professional-services) and [all industries we work with](/industries).\n• **Guides:** [sales automation vs marketing automation](/blog/sales-automation-vs-marketing-automation), [handling SaaS cancellations and win-back](/blog/saas-subscription-cancellation-automation) and [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).\n• **Everything we offer:** [all AI automation services](/services) and [how we work](/about/our-approach).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Business Growth Automation FAQs',
      items: [
        {
          title: 'What is business growth automation?',
          description:
            'Business growth automation is software that moves leads and customers through your revenue pipeline without manual hand-offs. It replies to and qualifies new enquiries, books meetings, creates follow-up tasks, nurtures people who are not ready yet and keeps the CRM accurate. Rules handle the fixed steps, AI reads and drafts where text is involved, and your team makes the decisions that need judgment.',
        },
        {
          title: 'Is business growth automation the same as revenue automation?',
          description:
            'They overlap. Some companies use revenue automation for the path from lead to signed deal, which is what we do here. Others use it for billing and revenue recognition, or for the healthcare revenue cycle. Those are finance systems and are not part of this service.',
        },
        {
          title: 'What is the difference between sales automation and marketing automation?',
          description:
            'Marketing automation works with people who are not ready to talk to sales yet: segments, nurture tracks, campaigns and re-engagement, sent only to contacts who agreed to receive them. Sales automation works with active opportunities: follow-up tasks, sequences, stage updates, proposals and quotes. The handoff between them, when a contact becomes ready, is where many pipelines leak, so we design both sides together.',
        },
        {
          title: 'Where should we start?',
          description:
            'Start with the earliest leak. If the CRM is full of duplicates and missing owners, fix that first, because everything else reads from it. Next is usually lead response: how fast and how well new enquiries are answered and routed. Booking, follow-up and nurture come after. If one person handles every lead well today, you may not need automation yet.',
        },
        {
          title: 'Do we need a new CRM?',
          description:
            'Usually not. We build in the CRM you already use, such as HubSpot, Salesforce, Pipedrive or GoHighLevel, and connect your forms, calendars, inbox and ad platforms to it. Integrations depend on what each system offers, which we confirm during discovery. If you have no CRM yet, we help you choose one first, because the pipeline needs a single record to work from.',
        },
        {
          title: 'Will automation make our outreach feel robotic?',
          description:
            'Not if it is built well. Automated messages should be short, relevant to what the person asked, and sent at sensible times. Anything that needs a real conversation goes to a person. Stop rules end a sequence as soon as someone replies, books or buys, so nobody gets a follow-up about something they have already done. We review message wording with your team before launch.',
        },
        {
          title: 'Is automated email and SMS outreach legal?',
          description:
            'It can be, if it follows the rules where your recipients are. In the US, CAN-SPAM covers commercial email and the TCPA covers many automated texts and calls. In the UK and EU, marketing email and texts to individuals generally need consent. Anyone can opt out at any time. We build consent capture, opt-out handling and suppression lists in, but we do not provide legal advice.',
        },
        {
          title: 'Can AI qualify leads accurately?',
          description:
            'AI is good at reading free-text enquiries, asking follow-up questions and applying the criteria you define, such as budget, location, timing and service fit. It is not good at guessing criteria nobody wrote down. We start with your sales team\'s rules, test on past leads, and route uncertain cases to a person. Qualification rules are reviewed after launch against which leads actually bought.',
        },
        {
          title: 'How much does business growth automation cost?',
          description:
            'Cost depends on the number of lead sources and tools, the state of your CRM, routing complexity, channels such as email, SMS and calls, AI steps, and whether you want us to run it after launch. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. Platform and usage fees are paid directly by you.',
        },
        {
          title: 'How long does it take?',
          description:
            'It depends on how many sources and systems are involved, the state of your CRM and how quickly we get access. A single lead-routing workflow in a clean CRM is much quicker than a full pipeline across several tools. We also switch things on in stages. The timeline is agreed in your proposal after discovery, before any build starts.',
        },
        {
          title: 'Can you generate leads for us?',
          description:
            'No. We automate what happens to the leads you already get from your website, ads, calls, referrals and events: response, qualification, booking, follow-up, nurture and CRM records. We do not run ad campaigns, buy lead lists or guarantee lead numbers. Better response and follow-up usually means more of your existing leads turn into customers.',
        },
        {
          title: 'How do we know it is working?',
          description:
            'We agree the measures before launch: time to first response, lead to booked meeting, show rate, stage conversion and time in stage, deliverability and complaints, and CRM data quality. Each one points to a specific fix. Reports come from the CRM itself, so you can see the effect by source and by stage rather than relying on a vendor dashboard.',
        },
        {
          title: 'Who owns the automations and data?',
          description:
            'You do. The automations run in your CRM and accounts, and you receive the documentation and access at deployment. Your contact data stays in your systems. You pay platform and usage costs directly to the providers. You can keep us on for monitoring and changes, hand the work to your own team, or move it to another provider later.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With Your Biggest Leak',
      subheading:
        'Book a free automation audit. We look at how leads reach you and what happens next, then send back where leads are lost, what is worth automating first, the approach we would use and a scoped proposal. If automation is not worth it yet, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
