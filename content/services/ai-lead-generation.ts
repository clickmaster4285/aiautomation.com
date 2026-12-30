// content/services/ai-lead-generation.ts
// Service page: /services/ai-lead-generation (child of the Business Growth Automation pillar, /services/business-growth-automation).
// Primary keyword: "AI lead generation services", with "AI lead qualification" and "AI lead generation agency".
// Inbound and owned channels only: no bought lists, scraping or cold outreach.
// "Lead generation automation" belongs to /solutions/lead-generation-automation, "AI lead generation tools" to
// /products/ai-sales-crm/ai-lead-generation-tools and "lead management software" to its product page. Link, do not target.
// See content/seo-content/ai-lead-generation-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/ai-lead-generation-seo/. Diagrams: scripts/content-images/pages/ai-lead-generation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or
// guarantees of lead numbers. Research and legal facts are dated and sourced in file 06; re-check them before relying on them.
// Round 2 (12 Dec 2026): FCC 26-67 opt-out rules, HubSpot scoring sample, Art. 50 / Art. 22 wording, failure handling,
// deliverables, "within seconds" defined, case study relabelled as method only. Facts: research-round-2-2026-12-12.md.
// Owner confirmation still open: the deliverables list, quiet hours and attempt caps, AI-provider data use.
// 28 Dec 2026: "AI lead qualification automation" worked in (about 8) and an agentic AI section (agent may / may not, logging, hand-over) plus FAQ added. No new facts.
// 30 Dec 2026: page cut by about half and proof added. The scoring figures are real output of public/downloads/lead-score-test.mjs.txt
// (if it changes, run it again and update them here, in the FAQ and in the lead-qualification-questions blog post). Merged: "At a glance",
// speed to lead, agentic AI, phase gates, failures, after launch, ownership, mistakes, ways to work, "Not a fit", related links. Sources
// re-read 30 Dec 2026 and linked where used. Removed because the page could not be re-read: FTC CAN-SPAM, California 17941, the HBR quote.
import { ServiceContent } from '../type';
import { COMPANY_FACTS } from '@/lib/company-facts';

const IMG = '/images/services/ai-lead-generation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const aiLeadGeneration: ServiceContent = {
  slug: 'ai-lead-generation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  schema: { serviceType: 'AI lead generation', areaServed: ['United States', 'United Kingdom', 'Pakistan'] },
  lastReviewed: '2026-12-30',
  singleTables: true,
  leadOffer: 'lead handling audit',
  conversion: {
    formIntro: 'No pitch. A free call about the leads you already get: where they come from, how long they wait and who answers them.',
    messagePlaceholder: 'Where do leads come from? e.g. website form, ads, phone (optional)',
    barNote: 'Free audit of how your leads are handled',
    barText: 'Assess My Leads',
  },
  title: 'AI Lead Generation Services & Qualification | Clickmasters',
  metaDescription:
    'AI lead generation services that reply to new inquiries in seconds, qualify and score them, and route them to the right rep, all of it logged in your CRM.',
  keywords:
    'ai lead generation services, ai lead generation agency, ai lead qualification, ai lead qualification automation, ai lead qualification services, ai lead scoring, speed to lead automation, automated lead follow up, inbound lead response, ai sdr, conversational lead qualification, ai sdr vs ai lead qualification',
  sections: [
    // ========== HERO ==========
    // The hero shows only each stat's value, so every value must make sense without its label.
    {
      type: 'hero',
      heading: 'AI Lead Generation Services That Reply, Qualify and Route Leads',
      subheading:
        'We build systems that answer each new inquiry within seconds, ask the questions a good salesperson would ask, and pass the right leads to the right person. Clickmasters builds them inside your own CRM, for the leads your forms, ads, chat, email and phone already bring in.',
      stats: [
        { label: 'WHERE', value: 'Forms, ads, chat, email and missed calls' },
        { label: 'SPEED', value: 'Built to send a first reply within seconds' },
        { label: 'SOURCE', value: 'Your own inquiries only, never bought lists' },
        { label: 'START', value: 'A free audit before anything is built' },
      ],
      ctas: [
        { text: 'Find Out Where Leads Wait', link: '/free-automation-audit', primary: true },
        { text: 'See rules and AI scoring compared', link: '#should-rules-or-past-leads-set-your-lead-score-we-tested-both' },
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'ink',
      heading: 'What AI Lead Generation Services Include',
      content: [
        '"AI lead generation" can mean buying contact lists, sending cold email in bulk, or handling the inquiries you already get. We do the third. It will not create demand, but it stops the leads you paid for from waiting in an inbox.',
        'The system does six jobs, and logs each one in your CRM:',
        '• **Capture:** every inquiry becomes one record, with its source and consent.\n• **Reply:** the lead gets an answer to what they asked, day or night.\n• **Qualify:** an AI assistant asks a few questions about need, timing, budget and location.\n• **Score:** the lead is ranked, with the reasons shown.\n• **Route:** good leads go to the right person or straight into a calendar.\n• **Follow up:** the rest hear from you until they reply, book or opt out.',
        'For ready-made workflows, see [lead generation automation](/solutions/lead-generation-automation). For software, see [AI lead generation tools](/products/ai-sales-crm/ai-lead-generation-tools). This service is part of [business growth automation](/services/business-growth-automation).',
      ],
      figure: fig(
        'lead-pipeline',
        'The AI lead generation pipeline: capture every inquiry as one CRM record with source and consent, respond within seconds, qualify through a short conversation, enrich and score against the ideal customer profile, route sales-ready leads to the right rep or calendar, and nurture the rest until they reply, book or opt out, with every step logged in the CRM.',
        1117,
        'Six jobs, one record in the CRM you already use.'
      ),
    },

    // ========== SCORE TEST ==========
    // Real output of public/downloads/lead-score-test.mjs.txt (30 Dec 2026, Node 24). 500 invented companies, 2,000 new leads each.
    // Buyers in the first fifth: none 20.0, rules 37.5, perfect knowledge 47.3. Past leads only / rules + past leads:
    // 50: 37.9 / 41.7; 100: 41.6 / 42.9; 200: 44.3 / 43.8; 500: 46.2 / 44.4; 1,000: 46.9 / 44.6.
    // 50 past leads alone beat the rules in 55% of companies; rules + 50 past leads did in 79%.
    {
      type: 'grid',
      eyebrow: 'Our own test',
      tone: 'paper',
      heading: 'Should Rules or Past Leads Set Your Lead Score? We Tested Both',
      subheading:
        'A rep has time to call one new lead in five first. Which score puts the most real buyers in that group? We simulated 500 invented companies with 2,000 new leads each. Calling in any order finds 20% of the buyers. Even perfect knowledge finds only 47%.',
      columns: ['How leads are scored', 'Buyers in the first fifth', 'What it tells you'],
      items: [
        {
          title: 'Rules from your sales lead, one point each',
          columns: ['**37.5%**', 'Nearly twice as good as no score, with no data and no AI'],
        },
        {
          title: 'Learned from 50 past leads',
          columns: ['**37.9%**', 'About the same as the rules. It beat them in only 55% of companies'],
        },
        {
          title: 'Rules, adjusted by 50 past leads',
          columns: ['**41.7%**', 'The best choice for a small history. It beat the rules in 79% of companies'],
        },
        {
          title: 'Learned from 200 past leads',
          columns: ['**44.3%**', 'About the turning point. Rules adjusted by the same 200 leads reached 43.8%'],
        },
        {
          title: 'Learned from 1,000 past leads',
          columns: ['**46.9%**', 'Close to the limit. Rules now hold the score back slightly, at 44.6%'],
        },
        {
          title: 'What this does not show',
          columns: [
            'Your own numbers',
            'We chose how many facts matter and how well a sales lead spots them. Real records are also messier. [Download the test](/downloads/lead-score-test.mjs.txt) and change the settings (needs Node)',
          ],
        },
      ],
    },

    // ========== SCORING ==========
    {
      type: 'text',
      eyebrow: 'Lead scoring',
      tone: 'secondary',
      heading: 'How Our AI Lead Qualification and Scoring Works',
      content: [
        'We start with rules, because your team can check them, and let your past leads correct them as they build up. AI does a different job: it reads what people write.',
        '• **Fit comes from rules.** These cover area, industry, size and budget. Your sales lead approves them.\n• **Intent comes from AI.** It turns "our contract ends in March" into a field a rule can use.\n• **Unknown stays unknown.** If a lead has not given a budget, the AI does not guess one.\n• **Reasons are shown.** A rep sees why a lead ranked high and can correct it.',
        'Your CRM may already do part of this. HubSpot\'s AI score, for example, needs [at least 50 contacts](https://knowledge.hubspot.com/scoring/understand-the-lead-scoring-tool): 25 that converted and 25 that did not. In our test, 50 past leads alone did little better than simple rules, so do not switch the rules off too soon.',
        'To choose the questions, use our guide to [lead qualification questions](/blog/lead-qualification-questions). To see where leads drop out today, run an [inbound lead funnel audit](/blog/inbound-lead-funnel-audit).',
      ],
    },

    // ========== WHAT WE BUILD ==========
    {
      type: 'features',
      eyebrow: 'What we build',
      tone: 'ink',
      heading: 'What We Build for Lead Response and Qualification',
      subheading: 'Most projects start with one of these, on the channel where leads are lost today.',
      items: [
        {
          title: 'Instant Reply to Forms and Emails',
          description:
            'A reply that answers the question and asks one or two more, not just "we got your message".',
          icon: 'Zap',
          link: '/solutions/lead-generation-automation',
        },
        {
          title: 'Website Chat Qualification',
          description:
            'An assistant that answers from your own content, qualifies the visitor, then books a call or brings in a person.',
          icon: 'MessageSquare',
          link: '/services/ai-chatbots',
        },
        {
          title: 'Phone and Missed-Call Recovery',
          description:
            'A voice agent for calls your team cannot take, and a text back to people who hung up.',
          icon: 'Phone',
          link: '/services/ai-voice-agents',
        },
        {
          title: 'Lead Scoring and Enrichment',
          description:
            'Company details added from sources you may use, each marked with where it came from, and a score with reasons.',
          icon: 'Database',
          link: '/products/ai-sales-crm/ai-lead-management-software',
        },
        {
          title: 'Routing and Booking',
          description:
            'Leads assigned by area, product or turn, with a backup owner, or booked straight into a calendar.',
          icon: 'Target',
          link: '/solutions/appointment-booking-automation',
        },
        {
          title: 'Follow-Up and CRM Records',
          description:
            'Messages for leads who are not ready yet. They stop on a reply, a booking or an opt-out.',
          icon: 'RefreshCw',
          link: '/solutions/crm-automation',
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'paper',
      heading: 'Example: Quote Requests for a Commercial Cleaning Company',
      // Illustrative example, not a client project. TODO(evidence): replace or supplement with a client-approved
      // case study for this service when one exists; never fill this with an unapproved or invented project.
      visuals: [
        {
          kind: 'run-log',
          title: 'Lead trace: one evening quote request',
          meta: ['Lead L-3318 (synthetic)', 'Website form, Tuesday 19:42', 'Site visits offered above 500 sq m in this demo'],
          steps: [
            { label: 'Captured', actor: 'System', detail: 'New CRM record with source and consent. No earlier inquiry from this email or phone.', status: 'done' },
            { label: 'First reply', actor: 'AI', detail: 'Says it is an AI assistant, confirms office cleaning and asks for floor area and how often.', status: 'done' },
            { label: 'Answer read', actor: 'AI + rules', detail: '"About 800 sq m, three times a week, our contract ends in March." Budget not given, so it stays unknown.', status: 'done' },
            { label: 'Scored', actor: 'Rules', detail: 'High: in the service area, above the minimum size and with a date.', status: 'done' },
            { label: 'Site visit booked', actor: 'System', detail: 'The lead picks a free slot. All follow-up messages stop.', status: 'done' },
            { label: 'Price question', actor: 'Person', detail: 'The lead asks for a discount. The assistant may not offer one, so the sales manager gets a task.', status: 'waiting' },
          ],
          note: 'Synthetic data for demonstration: the company, lead, sizes and times are invented.',
        },
      ],
      content: [
        'This is an illustration, not a client case. A cleaning company gets quote requests from its website, ads and phone. The office manager answers them between other jobs, so evening inquiries wait until morning.',
        'With the system in place, an evening request is answered, qualified and booked the same night. The one thing the AI may not do, agree a discount, goes to a person. Our guide to [qualifying leads by chat and phone](/blog/automated-lead-qualification-chat-phone) covers more channels.',
        'Our [AI receptionist case study](/case-studies/ai-receptionist-lead-response-automation) explains how we design and test a similar system. It does not include measured results yet. The same pattern suits [real estate teams](/industries/ai-automation-for-real-estate) and other service businesses.',
      ],
    },

    // ========== WHICH APPROACH ==========
    {
      type: 'grid',
      eyebrow: 'Where to start',
      tone: 'secondary',
      heading: 'Instant Reply, Chatbot, Voice Agent or a Person: What Fits Your Leads?',
      subheading: 'Start where most leads are lost, not with the newest tool.',
      columns: ['Your situation', 'Start with', 'Why'],
      items: [
        {
          title: 'Most leads come from forms or ads',
          columns: ['An instant reply with one or two questions', 'Nothing new for the lead to learn, and usually the simplest build'],
        },
        {
          title: 'Visitors have questions first',
          columns: ['A [website chat assistant](/services/ai-chatbots)', 'It answers, qualifies and books in one conversation'],
        },
        {
          title: 'Calls are missed',
          columns: ['A [voice agent](/services/ai-voice-agents) or a text back', 'The caller gets an answer before trying someone else'],
        },
        {
          title: 'Every inquiry is different',
          columns: ['An [AI agent](/services/ai-agent-development) within set limits', 'It picks the next question from what the lead said, checks the CRM and books'],
        },
        {
          title: 'A few large, complex deals',
          columns: ['AI prepares, a person replies', 'First contact matters too much to automate'],
        },
        {
          title: 'The CRM is full of duplicates',
          columns: ['[CRM automation](/solutions/crm-automation)', 'A fast reply does not help if nobody owns the record'],
        },
      ],
    },

    // ========== READY ==========
    {
      type: 'text',
      eyebrow: 'Are you ready?',
      tone: 'ink',
      heading: 'Is AI Lead Qualification Automation Right for You Yet?',
      content: [
        'If one person already answers every lead well and has time to spare, keep it that way. That is the first of five questions we ask, and it ends some projects before they start.',
        'You may have read that a fast reply makes a sale many times more likely. We could not find a sound primary study behind the most repeated figures, so we do not use them. Measure your own waiting times instead. That is the baseline we judge the system against.',
      ],
      figure: fig(
        'readiness-questions',
        'Five questions before automating lead qualification: if one person already answers every lead well with time to spare, keep it manual; if the CRM is full of duplicates and records without owners, fix the CRM first; if nobody can say what a qualified lead looks like, define it from won and lost deals; if you lack consent to text or call leads, collect it or reply by email only; and if each deal is large and complex, let AI prepare while a person makes the first contact.',
        1321
      ),
    },

    // ========== LIMITS & RULES ==========
    {
      type: 'text',
      eyebrow: 'Limits & consent',
      tone: 'paper',
      heading: 'What the AI May Not Do, and the Rules on Consent',
      content: [
        'The assistant speaks in your name, so its limits are agreed in writing first:',
        '• **It says it is an AI.** The [EU AI Act, Article 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50) requires this for systems that talk directly to people, unless it is obvious.\n• **It does not set prices, promise terms or reject a lead alone.** These go to a person, and so does anyone who asks for one.\n• **It does not call people who never agreed.** In the US, an AI voice counts as an [artificial voice](https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf) under telephone law, so calls to people need prior consent, with few exceptions.\n• **It does not send marketing without permission.** In the UK, marketing email to individuals needs [consent or an existing-customer exception](https://www.legislation.gov.uk/uksi/2003/2426/regulation/22).\n• **An opt-out counts everywhere.** One list stops messages from every connected tool.\n• **A person can overrule any score.** [GDPR Article 22](https://www.legislation.gov.uk/eur/2016/679/article/22/adopted) limits decisions made only by automated means that seriously affect someone.',
        'We checked these on 30 December 2026. Rules differ by country and state. This is general information, not legal advice, so ask your legal adviser to review consent wording and any outbound calls.',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'How we build it',
      tone: 'secondary',
      heading: 'How We Build and Test Your Lead System',
      content: [
        'We begin with your real inquiries, not a template.',
        '1. **Read:** we study past inquiries and the replies they got, and time how long leads wait.\n2. **Agree:** your sales lead approves the questions, scoring rules, routes and every message.\n3. **Build:** we work in your CRM, such as [HubSpot](/platforms/hubspot-automation-services), Salesforce or [GoHighLevel](/platforms/gohighlevel-automation-services), with a workflow tool. Our [n8n, Zapier and Make comparison](/blog/n8n-vs-zapier-vs-make) covers the options.\n4. **Break:** test leads arrive twice, out of area, after hours, with an opt-out, or with a message that tries to trick the AI.\n5. **Watch:** one channel goes live first, and a person reads the early conversations.',
        'Things will fail at times, so we plan for it. Make, for example, says the events it sends to other systems [can arrive more than once](https://developers.make.com/event-subscription/implementation/retries-duplicates-and-ordering), so each inquiry has a key that stops a second reply. If the AI is slow or down, the lead gets a short holding message and a person gets a task.',
        'After launch, check the time to first reply, the share of qualified leads that book, deals won from low scores, and opt-outs. You own the flows, AI instructions, rules and logs, all in your accounts.',
      ],
    },

    // ========== COST AND OPTIONS ==========
    {
      type: 'grid',
      eyebrow: 'Cost & options',
      tone: 'ink',
      heading: 'AI Lead Generation Agency, AI SDR Tool or Your Own CRM: Cost and Fit',
      subheading:
        'We do not charge per lead or publish fixed prices. The number of channels, whether voice is included, the depth of the questions and the state of your CRM set our fee. You pay for CRM, phone and AI use directly.',
      columns: ['Option', 'What you pay for', 'Choose it when'],
      items: [
        {
          title: 'Your CRM\'s own forms and workflows',
          columns: ['Often in your plan already, plus your time', 'You have one or two channels and someone who can set it up. Try this first'],
        },
        {
          title: 'An AI SDR tool',
          columns: ['A subscription', 'You want cold outreach, which we do not do. Your rules and data stay in the vendor\'s product'],
        },
        {
          title: 'A pay-per-lead agency',
          columns: ['Each lead, sometimes shared with competitors', 'You need more leads and can already answer them quickly'],
        },
        {
          title: 'Clickmasters',
          columns: [
            'A scoped project, with support if you want it. It costs more at the start than a tool',
            `You get enough inquiries but handle them slowly or unevenly. We were founded in ${COMPANY_FACTS.foundingYear}, are led by [${COMPANY_FACTS.founder.name}, ${COMPANY_FACTS.founder.jobTitle}](${COMPANY_FACTS.founder.profilePath}), and have ${COMPANY_FACTS.projectsDeliveredText} across all company services, not only lead generation`,
          ],
        },
        {
          title: 'Clickmasters, advice only',
          columns: ['The questions, scoring rules and design', 'Your own CRM team will build it. See [AI strategy consulting](/services/ai-strategy-advisory)'],
        },
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Lead Generation Services FAQs',
      items: [
        {
          title: 'What do AI lead generation services include?',
          description:
            'They capture every inquiry in your CRM, reply within seconds, ask qualifying questions, score the lead, send it to the right person and follow up with those who are not ready. Testing, a supervised launch and a written guide are part of the work.',
        },
        {
          title: 'Do you find new leads for us?',
          description:
            'No. We help you answer and qualify the leads you already attract through forms, ads, chat, email and phone. We do not buy lists, scrape websites or send cold messages, and we do not promise a number of leads.',
        },
        {
          title: 'What is AI lead qualification automation?',
          description:
            'It asks every new lead the same short set of questions, reads the answers and scores the lead on fit and timing with the reasons shown. It then routes the lead in your CRM. Your team approves the questions and rules, and a person takes over for complex or valuable leads.',
        },
        {
          title: 'What is an AI SDR, and is this one?',
          description:
            'An AI SDR (sales development representative) is software that does early sales work. Many of these tools find contacts and send cold messages. Ours does the other half: it answers people who contacted you, qualifies them and books them with a salesperson.',
        },
        {
          title: 'Is AI lead scoring better than simple rules?',
          description:
            'It depends on how many past leads you have. In our simulation of 500 invented companies, a score learned from 50 past leads found 37.9% of buyers in the first fifth of calls, and simple rules found 37.5%. Rules adjusted by those 50 leads found 41.7%. From about 200 past leads, learning from the data alone did slightly better. Your results will differ.',
        },
        {
          title: 'Can an AI agent qualify leads on its own?',
          description:
            'It can hold the conversation, check the CRM and book a call within agreed limits. It should not set prices, reject a lead outside the rules or carry on when someone asks for a person. Every step is logged.',
        },
        {
          title: 'Will leads know they are talking to an AI?',
          description:
            'Yes. Our assistants say so at the start and hand over to a person when asked or when unsure. The EU AI Act requires people to be told, unless it is obvious, and it is better for trust everywhere.',
        },
        {
          title: 'Can AI qualify leads over the phone?',
          description:
            'Yes. A voice agent can answer calls your team cannot take, ask the questions, book a slot and update the CRM. Calling people is different from answering them: in the US, calls with an AI voice generally need prior consent.',
        },
        {
          title: 'Which CRMs do you work with?',
          description:
            'Most often HubSpot, Salesforce and GoHighLevel, and others that offer an API. We build inside the CRM you already use. If your plan includes scoring or chat that does the job, we use it.',
        },
        {
          title: 'Are lead conversations used to train AI models?',
          description:
            'Not by default on the model APIs we build with. OpenAI says it does not train on API data unless you opt in, and Anthropic\'s commercial terms say it may not train on customer content. The text still passes through the provider. Chat, phone and CRM tools have their own terms, which we check for each project.',
        },
        {
          title: 'How much does it cost, and how long does it take?',
          description:
            'Both depend on the number of channels, whether voice is included, the depth of the questions and the state of your CRM. One channel is much quicker than a full system with voice. After the free audit you get a written proposal with the scope, timeline and price, if there is a fit.',
        },
        {
          title: 'Will AI replace our sales team?',
          description:
            'No. It takes over waiting, copying and chasing. Your salespeople still build the relationship and close the deal, and they start with the conversation in front of them.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Out Where Your Leads Are Waiting',
      subheading:
        'Book a free automation audit. We look at where your leads come from, how long they wait and where they are lost, then tell you what to automate first. If it is not worth it yet, we will say so.',
      cta: {
        text: 'Book a Free Lead Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
