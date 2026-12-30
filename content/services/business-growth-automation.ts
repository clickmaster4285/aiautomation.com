// content/services/business-growth-automation.ts
// Pillar page for the "Business Growth Automation" group in the AI Services menu: /services/business-growth-automation
// Primary keyword: "business growth automation" (not owned by any other page; see
// content/seo-content/business-growth-automation-seo/05-cannibalization-audit.md). Routes to the five child pages.
// Source package: content/seo-content/business-growth-automation-seo/. Diagrams: scripts/content-images/pages/business-growth-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names or certifications.
// 30 Dec 2026: page shortened and proof added. The stop-rule figures are real output of public/downloads/stop-rule-test.mjs.txt (if it
// changes, run it again and update them here and in the FAQ). "At a glance", the services cards, "pays off" grid, phase gates, "Not a
// fit" and related links were merged into other sections. Sources re-read 30 Dec 2026 and linked where used. Removed as not re-verified:
// Microsoft bulk mail dates, Gmail rejections, A2P 10DLC, the CNIL KASPR fine and the FCC November 2026 update.
import { ServiceContent } from '../type';
import { COMPANY_FACTS } from '@/lib/company-facts';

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
  lastReviewed: '2026-12-30',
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
        'Business growth automation connects the steps between a new enquiry and a paying customer: answering and qualifying leads, booking meetings, following up, and keeping the CRM accurate. Clickmasters builds it as one pipeline inside your own CRM and tools, with consent and stop rules built in.',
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

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'ink',
      heading: 'What Business Growth Automation Is, and What It Is Not',
      content: [
        'Many businesses lose sales between steps, not for lack of leads. An enquiry arrives on Friday evening and nobody replies until Monday. A booked call is forgotten. A good deal goes quiet because follow-up depended on one person\'s memory. Business growth automation makes sure each lead moves to the next step on time. Rules handle the fixed steps, AI reads and drafts text, and your team decides on prices, discounts and contracts.',
        'It is not a way to send more cold email, and it does not supply leads or replace a sales team. For internal work such as invoices or reports, see [AI process automation](/services/ai-automation). For documents and syncing systems, see [data and integration services](/services/data-and-integration).',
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
      tone: 'paper',
      heading: 'Which Growth Automation Service Do You Need?',
      subheading:
        'Start from where leads or deals get stuck, not from the tool.',
      columns: ['Where it goes wrong', 'Start with', 'Wait if'],
      items: [
        {
          title: 'New enquiries wait, or reach the wrong person',
          columns: [
            '[AI lead generation](/services/ai-lead-generation): replies, asks qualifying questions and routes. See [examples by lead source](/solutions/lead-generation-automation) and our guide to [B2B lead routing](/blog/b2b-lead-routing)',
            'Most leads are personal referrals that deserve a personal answer',
          ],
        },
        {
          title: 'Booking takes back-and-forth, or people do not show up',
          columns: [
            '[Appointment booking automation](/solutions/appointment-booking-automation): live availability, reminders and easy rescheduling',
            'Every booking needs a judgment call',
          ],
        },
        {
          title: 'Deals stall between meetings',
          columns: [
            '[Sales automation](/solutions/sales-automation): follow-up tasks, stage updates and quote drafts. See [quote approval workflows](/blog/quote-approval-workflow)',
            'You have a few large deals where every message is written by hand',
          ],
        },
        {
          title: 'Leads are not ready yet, then forgotten',
          columns: [
            '[Marketing automation](/solutions/marketing-automation): useful messages to people who agreed to them. See [how it differs from sales automation](/blog/sales-automation-vs-marketing-automation)',
            'You have no consent, or nothing useful to send',
          ],
        },
        {
          title: 'Nobody trusts the CRM',
          columns: [
            '[CRM automation](/solutions/crm-automation): duplicates merged, owners set and activity logged',
            'You have no CRM yet. Choose one first',
          ],
        },
        {
          title: 'Calls and chats go unanswered',
          columns: [
            '[AI agents and assistants](/services/ai-agents-and-assistants), including [voice agents](/services/ai-voice-agents) for after-hours calls. For existing customers, see [customer support automation](/solutions/customer-support-automation)',
            'Most conversations need judgment or empathy',
          ],
        },
      ],
    },

    // ========== STOP-RULE TEST ==========
    // Real output of public/downloads/stop-rule-test.mjs.txt (30 Dec 2026, seed 1). Ranges over 200 seeds are printed by the script.
    // 490 of 1,000 leads should stop. People / messages: none 412/1,702; own rules 392/1,319; nightly 55/102; CRM check 19/65; merged 0/0.
    {
      type: 'grid',
      eyebrow: 'Our own test',
      tone: 'secondary',
      heading: 'Who Still Gets Messages After They Reply, Book or Opt Out? We Tested It',
      subheading:
        'Nothing annoys a customer like a sales email after they have booked. We simulated 1,000 leads over 30 days in three tools: sales email, booking texts and marketing email. Of these leads, 490 replied, booked, bought or opted out, so every message should have stopped.',
      columns: ['How the tools were set up', 'People who still got messages', 'What it means for you'],
      items: [
        {
          title: 'No stop rules',
          columns: [
            '**412 people,** 1,702 messages',
            'The starting point',
          ],
        },
        {
          title: 'Each tool has its own stop rule',
          columns: [
            '**392 people,** 1,319 messages',
            'Hardly better. The sales tool does not know that someone booked in another tool',
          ],
        },
        {
          title: 'Tools share updates once a night',
          columns: [
            '**55 people,** 102 messages',
            'Much better, but people who act in the morning still get that day\'s message',
          ],
        },
        {
          title: 'Every send checks the CRM first',
          columns: [
            '**19 people,** 65 messages',
            'The rest were people in the CRM twice. The stop reached only one record',
          ],
        },
        {
          title: 'The same, with duplicates merged',
          columns: [
            '**0 people**',
            'Clean up the CRM first, then automate',
          ],
        },
        {
          title: 'Of these, people who had opted out',
          columns: [
            '77 with no rules, 57 with separate rules, 14 nightly, 3 with a CRM check, 0 once merged',
            'An opt-out in one tool has to count in all of them',
          ],
        },
        {
          title: 'Run it yourself',
          columns: [
            'A simulation. We made up the leads, the schedule and the 8% of duplicates, so your totals will differ. The pattern is the point',
            '[Download the test](/downloads/stop-rule-test.mjs.txt) (a short script; needs Node)',
          ],
        },
      ],
    },

    // ========== WORKING TOGETHER ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: One Pipeline for a Home Renovation Company',
      content: [
        'This is an illustration, not a client case. A renovation company gets enquiries from its website, ads and phone. A web form arrives at 9pm.',
        '• **Reply and qualify.** The lead gets an answer at once, with questions about the project, budget and postcode.\n• **Book.** A good fit picks a site visit from the estimator\'s real calendar and gets a reminder the day before.\n• **Follow up.** After the visit, a quote draft waits for the estimator to check and send. If the customer goes quiet, the estimator gets a reminder, not the customer an endless chain of emails.\n• **Keep in touch.** Someone planning work next year gets seasonal ideas, if they agreed to them.\n• **One record.** The source, consent and every contact sit in the CRM, so the owner sees which channels bring jobs.',
        'After the sale, our guides cover [customer onboarding](/blog/customer-onboarding-automation) and [cancellations and win-back](/blog/saas-subscription-cancellation-automation). See the same pattern in [real estate](/industries/ai-automation-for-real-estate), [marketing agencies](/industries/ai-automation-for-marketing-agencies), [professional services](/industries/ai-automation-for-professional-services) and [other industries](/industries).',
      ],
    },

    // ========== SYSTEM LAYERS ==========
    {
      type: 'text',
      eyebrow: 'How it works',
      tone: 'paper',
      heading: 'How a Business Growth Automation System Works',
      content: [
        'Every growth system we build has the same six layers, whatever the CRM:',
        '1. **Sources:** forms, ads, chat, calls, email and referrals.\n2. **Capture and consent:** one record per person, with the source and consent stored.\n3. **Qualification:** your rules, plus AI to read what people wrote.\n4. **Routing and actions:** an owner, a booking link, a task or a series of messages that stops when it should.\n5. **The CRM:** stages, owners and activity recorded automatically.\n6. **Reporting:** from source to meeting to won deal.',
        'We build in the CRM you already use, including [HubSpot](/platforms/hubspot-automation-services) and [GoHighLevel](/platforms/gohighlevel-automation-services), and connect the rest with [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services), [n8n](/platforms/n8n-automation-services) or [Airtable](/platforms/airtable-automation-services). Our guide [compares n8n, Zapier and Make](/blog/n8n-vs-zapier-vs-make). For ready-made software, see [AI sales and CRM software](/products/ai-sales-crm), [AI marketing automation software](/products/ai-marketing-automation) and [AI email automation](/products/ai-marketing-automation/ai-email-automation).',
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
      eyebrow: 'Where to start',
      tone: 'secondary',
      heading: 'Where to Start: Finding the Leak in Your Pipeline',
      content: [
        'Fix the earliest leak first. Follow-up campaigns cannot help people who never got a reply, and fast replies do not help if they land in a CRM full of duplicates.',
        'If one person handles every enquiry well, with time to spare, do not automate yet. It would cost more than it saves.',
        'We are also not the right fit if you want bulk messages to bought lists, need leads supplied, or want AI to set prices and approve discounts.',
      ],
      figure: fig(
        'leak-decision',
        'Decision chain for where to start: if one person handles every lead well, do not automate yet; if the CRM is unreliable, start with CRM automation; if new leads wait or get lost, AI lead generation; if meetings are hard to book or no-show, appointment automation; if deals stall on follow-up, sales automation; if most leads go cold, consent-based marketing automation.',
        1497
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'ink',
      heading: 'Our Business Growth Automation Process: Six Phases, Each With a Gate',
      content: [
        'Two things matter most in revenue work. We send test leads down every route, including duplicates, opt-outs and people who reply halfway. And we switch things on in stages, so a mistake reaches a handful of leads, not your whole list.',
        'You receive the working automations, the routing and stop rules in writing, the test results and an admin guide. Everything runs in your own CRM and accounts, and you own what we build for you. See [how we work](/about/our-approach).',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a business growth automation project with the gate after each: discovery (first leak agreed), strategy and mapping (you approve the plan), development (runs on test data), testing with test leads, duplicates and opt-outs (your team signs off), staged deployment (named owner and alerts on) and monitoring of the funnel.',
        1127
      ),
    },

    // ========== RISK & COMPLIANCE ==========
    {
      type: 'text',
      eyebrow: 'Risk & compliance',
      tone: 'paper',
      heading: 'Consent, Deliverability and Compliance in Growth Automation',
      content: [
        'Automated messages go out in your name. If people mark them as spam, mailbox providers can filter everything else you send. These rules shape every build:',
        '• **Gmail and Yahoo.** Google requires anyone sending [more than 5,000 messages a day](https://support.google.com/a/answer/81126) to Gmail accounts to authenticate their email and offer one-click unsubscribe. Google and [Yahoo](https://senders.yahooinc.com/best-practices/) both want spam complaints below 0.3%.\n• **US email.** Commercial email needs a physical postal address and a working opt-out, honored [within 10 business days](https://www.law.cornell.edu/uscode/text/15/7704).\n• **US calls and texts.** [FCC rules](https://www.law.cornell.edu/cfr/text/47/64.1200) require consent for many automated calls and texts, opt-outs honored within 10 business days, and no sales calls before 8am or after 9pm local time.\n• **UK and EU.** UK marketing emails and texts to individuals need [prior consent](https://www.legislation.gov.uk/uksi/2003/2426/regulation/22), with a limited exception for existing customers. Under GDPR, anyone can [object to direct marketing](https://gdpr-info.eu/art-21-gdpr/) at any time.',
        'So we store consent on every contact, share opt-outs across all tools, and set quiet hours for texts and calls. This is a summary checked on 30 December 2026, not legal advice. Have your own counsel review consent wording.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'secondary',
      heading: 'After Launch: Common Growth Automation Mistakes and What to Measure',
      content: [
        'Offers, teams and platform rules change, so someone has to watch the numbers. Each of these points to a specific fix:',
        '• **Time to first reply,** by source and time of day.\n• **Leads that book,** and where the rest drop out.\n• **Meetings that happen,** before and after reminders.\n• **Time in each stage:** where deals stall, and with whom.\n• **Complaints and opt-outs:** a rise means a message needs to change.\n• **CRM quality:** duplicates, missing owners and deals with no next step.',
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
      heading: 'What Business Growth Automation Costs, and Ways to Start',
      content: [
        'We do not publish fixed prices, because one lead-routing workflow and a full pipeline are very different projects. You pay CRM, platform and messaging costs directly to each provider. What moves the cost:',
        '• **Lead sources and tools.** Each one adds a connection and tests.\n• **The state of your CRM.** Years of duplicates need cleaning first.\n• **Routing rules.** Territories, shared queues and specialists add cases to test.\n• **Channels.** Email, texts and calls each need their own consent and opt-out handling.\n• **AI steps.** Reading enquiries or drafting replies needs testing and review.',
        'Every engagement starts with the [free automation audit](/free-automation-audit).',
        'After that, you can choose:',
        '• **One stage:** a single stretch, such as lead response or booking.\n• **Full pipeline:** leads, booking, sales, follow-up and CRM on one record, built in order of return.\n• **Advice only:** a pipeline review and a plan for your own team. See [AI strategy and advisory](/services/ai-strategy-advisory).',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Your CRM\'s Built-in Tools, a Marketing Agency, or Clickmasters',
      subheading:
        'Three common routes to growth automation, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Your CRM\'s built-in workflows',
          columns: [
            'Lowest cash cost. Good for simple follow-up and reminders',
            'Forms, calendars, phone and ads often stay separate, so stop rules do not reach every tool',
          ],
        },
        {
          title: 'A marketing agency',
          columns: [
            'Campaigns and ads that bring in new leads',
            'Often focuses on getting leads, not on what happens next. Ask whose accounts it builds in',
          ],
        },
        {
          title: 'Clickmasters',
          columns: [
            `One team for lead response, booking, sales, follow-up and CRM, built in your accounts. Founded in ${COMPANY_FACTS.foundingYear} and led by [${COMPANY_FACTS.founder.name}, ${COMPANY_FACTS.founder.jobTitle}](${COMPANY_FACTS.founder.profilePath}), with ${COMPANY_FACTS.projectsDeliveredText} across all company services, not only growth automation. See our [AI receptionist and lead response reference design](/case-studies/ai-receptionist-lead-response-automation)`,
            'We do not run ads or write campaigns. Needs time from your sales and marketing leads',
          ],
        },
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
          title: 'How do you stop automated messages after someone replies or books?',
          description:
            'Every tool has to check one shared record before it sends, and that record must not have duplicates. In our own simulation of 1,000 leads, separate stop rules in each tool still sent messages to 392 people who should have been left alone, against 412 with no rules. Checking the CRM before every send cut that to 19, and merging duplicates cut it to zero. The numbers are made up, but the pattern holds.',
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
