// content/Solutions/marketing-automation.ts
// Solution hub: /solutions/marketing-automation, rendered with the pillar template (`pillar` below; see
// app/solutions/[service]/page.tsx). Child pages: /solutions/marketing-automation/with-hubspot, with-salesforce and for-<industry> (noindex).
// Primary keyword: "marketing automation", with "marketing automation services", "marketing automation agency",
// "B2B marketing automation", lifecycle and customer journey automation, e-commerce flows and the marketing-to-sales handoff.
// Not targeted here (link, do not target): "AI marketing automation", "marketing automation platform", "marketing workflow
// automation" (/products/ai-marketing-automation), "AI marketing automation software" (…/ai-marketing-automation-software),
// "AI email automation", "email sequence automation" (…/ai-email-automation), social, SEO and campaign management products.
// See seo-content/marketing-automation-seo/05-cannibalization-audit.md.
// Source package: seo-content/marketing-automation-seo/. Diagrams: scripts/content-images/pages/marketing-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or guarantees.
// Laws, platform features and research figures are dated and sourced in file 06; re-check them before relying on them.
import type { ServiceContent, SolutionPageContent } from '@/content/type';

const IMG = '/images/solutions/marketing-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

const TITLE = 'Marketing Automation Services and Agency | Clickmasters';
const DESCRIPTION =
  'Marketing automation built on your platform: consented data, segments, customer journeys, a clean handoff to sales, and results measured on revenue, not opens.';

const pillar: ServiceContent = {
  slug: 'marketing-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: TITLE,
  metaDescription: DESCRIPTION,
  keywords:
    'marketing automation, marketing automation services, marketing automation agency, marketing automation consultant, b2b marketing automation, customer journey automation, lifecycle marketing automation, abandoned cart flow, marketing to sales handoff, hubspot marketing automation',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Marketing Automation That Sends Less and Sells More',
      subheading:
        'Marketing automation is the use of customer data, segments and pre-built journeys to send the right message at the right moment without a marketer doing each send by hand: welcoming new subscribers, nurturing leads until they are ready to talk to sales, following up after a purchase, winning back lapsed customers and passing sales-ready leads to the right rep with the context attached. Clickmasters builds it on the marketing platform and CRM you already use.',
      stats: [
        { label: 'WHAT', value: 'Data, segments, journeys, sales handoff and measurement' },
        { label: 'TOOLS', value: 'HubSpot, Klaviyo, Mailchimp, ActiveCampaign, Brevo, Salesforce' },
        { label: 'CONTROL', value: 'Consented contacts only; every journey has an exit' },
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
      heading: 'Marketing Automation at a Glance',
      content: [
        '• **What we do:** design, build and maintain the data, segments and customer journeys behind your marketing, from the first sign-up to the repeat purchase or the sales conversation.\n• **Where it runs:** on the platform you already use, such as HubSpot, Klaviyo, Mailchimp, ActiveCampaign, Brevo or Salesforce, connected to your CRM, store, website and ad platforms, with Zapier, Make or n8n where needed.\n• **Channels:** email first, plus text, WhatsApp, website personalisation and ad audiences where they fit and people have agreed to them.\n• **Where AI fits:** drafting variants, suggesting segments and summarising results, reviewed by your team. For the AI software side see [AI marketing automation](/products/ai-marketing-automation).\n• **How we measure:** revenue and pipeline against a holdout group, not opens and clicks.\n• **Start with** a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What Marketing Automation Covers: From First Visit to Repeat Customer',
      content: [
        'Most marketing teams already have a platform. What they lack is the structure around it: one clean list of contacts with consent, segments that mean something, journeys that stop when they should, a handoff to sales that reps trust, and a way to tell whether any of it made money. Marketing automation covers the whole lifecycle in two halves:',
        '• **Before the sale.** A contact is captured from a form, sign-up, event or purchase, with their consent and source recorded. Their interests and fit build up on one record. A journey for their segment and stage sends useful content, not just promotions. When they meet an agreed bar of fit and intent, they go to sales with the context, and a rep accepts or returns them.\n• **After the sale.** New customers get a welcome or onboarding journey. Post-purchase, cross-sell and referral journeys grow the relationship. Lapsed customers get a win-back journey, and contacts who never engage are suppressed before they hurt your sending reputation. Results are measured on revenue against a group that did not receive the journey.',
        'Done well, people get fewer, better-timed messages and sales gets leads it wants. Done badly, it is a machine for unsubscribes. The rest of this page is about the difference.',
      ],
      figure: fig(
        'customer-lifecycle',
        'Marketing automation from first visit to repeat customer. Before the sale: a contact is captured from a form, sign-up or event with consent recorded; source, interests and fit are kept on one record; a nurture journey runs for each segment and stage; fit and intent are scored against an agreed bar; and the lead is handed to sales with context for a rep to accept. After the sale: an onboarding or first-order journey welcomes the customer; post-purchase, cross-sell and referral journeys grow the relationship; lapsed customers get re-engagement and win-back journeys; bounces and unengaged contacts are suppressed; and results are measured against holdout groups on revenue, not opens, reviewed by your team.',
        1229,
        'Before and after the sale: consented data, journeys by segment, a clear handoff and honest measurement.'
      ),
    },

    // ========== WHAT WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'What we automate',
      tone: 'secondary',
      heading: 'Marketing Automation Services We Provide',
      subheading:
        'Most projects start with the journey closest to revenue, often the welcome series, abandoned cart or the handoff to sales, then add the rest.',
      items: [
        {
          title: 'Contact Data and Consent',
          description:
            'One clean contact record across your CRM, store and forms, with consent, source and preferences recorded and synced.',
          icon: 'Database',
          link: '/solutions/crm-automation',
        },
        {
          title: 'Segments That Mean Something',
          description:
            'Segments built on behaviour, purchase history, fit and stage, kept up to date automatically rather than exported by hand.',
          icon: 'Users',
          link: '/products/ai-marketing-automation/ai-marketing-automation-software',
        },
        {
          title: 'Customer Journeys',
          description:
            'Welcome, nurture, onboarding, post-purchase, abandoned cart and win-back journeys with clear entry rules, exits and frequency caps.',
          icon: 'GitBranch',
          link: '/products/ai-marketing-automation/ai-email-automation',
        },
        {
          title: 'Lead Scoring and Sales Handoff',
          description:
            'An agreed definition of a sales-ready lead, scoring on fit and intent, routing to the right rep, and rejected leads returned to nurture.',
          icon: 'Target',
          link: '/solutions/sales-automation',
        },
        {
          title: 'Events, Webinars and Launches',
          description:
            'Registration, reminders, follow-up by attendance and launch sequences built once and reused, with results tied back to pipeline.',
          icon: 'Megaphone',
          link: '/products/ai-marketing-automation/ai-campaign-management-software',
        },
        {
          title: 'Measurement and Reporting',
          description:
            'Holdout groups, revenue and pipeline by journey, and dashboards that update themselves instead of weekly exports.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
      ],
    },

    // ========== EXAMPLES ==========
    {
      type: 'grid',
      eyebrow: 'Examples',
      tone: 'ink',
      heading: 'Marketing Automation Examples: Trigger, Journey and Exit',
      subheading: 'Common journeys from our audits, and when each one stops.',
      columns: ['Trigger', 'Journey', 'Exits when'],
      items: [
        {
          title: 'New subscriber',
          columns: ['A short welcome series that sets expectations, asks one or two preference questions and points to your best content or products', 'They buy, book a call or reach the end'],
        },
        {
          title: 'Cart abandoned',
          columns: ['A reminder with the items left behind, then one follow-up; no discount by default', 'They buy, empty the cart or opt out'],
        },
        {
          title: 'Guide or webinar sign-up (B2B)',
          columns: ['Follow-up content matched to the topic and role, with an invitation to talk when fit and intent are high enough', 'They book a meeting or are handed to sales'],
        },
        {
          title: 'Lead reaches the agreed score',
          columns: ['Handed to the right rep with the pages viewed and content downloaded; rep accepts or returns it', 'The rep accepts, or it goes back to nurture with a reason'],
        },
        {
          title: 'First purchase',
          columns: ['Delivery and how-to messages, a review request and a related-product suggestion at the right interval', 'They buy again or opt out'],
        },
        {
          title: 'No purchase in a typical repeat cycle',
          columns: ['A win-back journey with a reason to return; contacts who never respond are suppressed', 'They buy, or are suppressed after the last message'],
        },
        {
          title: 'Trial or new account',
          columns: ['Onboarding messages based on what they have and have not done in the product', 'They reach the activation step or the trial ends'],
        },
      ],
    },

    // ========== BY TOOL ==========
    {
      type: 'grid',
      eyebrow: 'By tool',
      tone: 'paper',
      heading: 'Marketing Automation in HubSpot, Klaviyo, Mailchimp, ActiveCampaign, Brevo and Salesforce',
      subheading:
        'Our rule: build on the platform you already pay for, and add outside tools only where it cannot reach. Features below are as published in December 2026 and depend on your plan.',
      columns: ['Platform', 'Typical fit', 'Worth knowing', 'Where we add work'],
      items: [
        {
          title: 'HubSpot Marketing Hub',
          columns: [
            'B2B firms whose sales team also works in HubSpot',
            'Workflows start at the Professional tier. Billing is by marketing contacts, while other contacts are stored free, so which contacts are marked for marketing affects cost',
            'Scoring, handoff and feedback with sales, data from other systems. See [HubSpot marketing automation](/solutions/marketing-automation/with-hubspot)',
          ],
        },
        {
          title: 'Klaviyo',
          columns: [
            'Online stores, especially on Shopify',
            'Since 18 February 2025 your plan must cover every active profile, meaning every profile that can receive email, whether or not they engage. Suppressing contacts who never engage affects cost as well as deliverability',
            'Sunsetting, holdout groups, and data from returns, subscriptions or support',
          ],
        },
        {
          title: 'Mailchimp',
          columns: [
            'Small teams and simple journeys',
            'Customer journeys were renamed Marketing Automation Flows in June 2025. The Free plan has no flows and Essentials is limited to a few steps per flow',
            'Moving from one-off campaigns to journeys with exits, and CRM sync',
          ],
        },
        {
          title: 'ActiveCampaign',
          columns: [
            'Small and mid-size service and B2B firms',
            'Every plan has automation, but Starter is limited to a few actions per automation and to email; Plus and above remove the limit and add other channels',
            'Lead scoring, CRM handoff and connections to booking, billing and support tools',
          ],
        },
        {
          title: 'Brevo',
          columns: [
            'Large lists that are emailed less often, and budget-conscious teams',
            'Priced mainly by the number of emails sent rather than by contacts, with automation limits on the lower plans',
            'Segments, journeys with exits, and sync with your CRM or store',
          ],
        },
        {
          title: 'Salesforce',
          columns: [
            'Companies on Salesforce CRM, through Account Engagement (formerly Pardot) or Marketing Cloud',
            'Salesforce changed its marketing editions in 2025 with Marketing Cloud Next and now also brands them Agentforce Marketing, so check which edition you own before scoping. See [Salesforce marketing automation](/solutions/marketing-automation/with-salesforce)',
            'Scoring and handoff into Sales Cloud, consent records and reporting',
          ],
        },
        {
          title: 'Zapier, Make and n8n',
          columns: [
            'Connecting the platform to forms, stores, events, billing and product data it cannot reach natively',
            'Every extra tool is another place to monitor; n8n can be self-hosted for data control',
            'We use them for the gaps, not as a second platform. See [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make)',
          ],
        },
      ],
    },

    // ========== JOURNEY RULES ==========
    {
      type: 'text',
      eyebrow: 'Journey rules',
      tone: 'secondary',
      heading: 'Segments, Exits and Frequency Caps: Where Marketing Automation Succeeds or Fails',
      content: [
        'Building a journey in a marketing platform takes an afternoon. What decides whether it earns money or unsubscribes is the set of rules around it, and most accounts have grown without any. We set them up first:',
        '• **One source of contacts.** The CRM or the platform is the record, and everything else syncs to it, with duplicates merged and consent carried across.\n• **Segments with definitions.** Each segment is written down: who is in it, why, and which journeys it receives. Segments nobody uses are removed.\n• **Entry and exit rules for every journey.** Who enters, what they must not already be in, and what ends it: a purchase, a reply, a booked meeting, a sales conversation or an opt-out.\n• **Frequency caps across journeys.** A limit on how many messages one person gets in a week from all journeys combined, so a new customer is not in four at once.\n• **A handoff definition agreed with sales.** What makes a lead sales-ready, who receives it, how fast they respond, and what happens to leads they return.\n• **Suppression and sunsetting.** Bounces, complaints and long-unengaged contacts stop receiving messages, which protects your sending reputation.',
        'We keep these rules in the platform where your marketing lead can see and change them, and document every journey so nothing runs that nobody can explain.',
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: B2B Marketing Automation at a 40-Person IT Services Firm',
      content: [
        'Take an IT services firm with forty staff, HubSpot for marketing and sales, a monthly webinar and three downloadable guides. Every sign-up gets the same newsletter. Sales receives every form fill as a "lead", calls a few, and complains that marketing sends students and competitors.',
        '1. **Data:** contacts are merged and deduplicated, each with their source, consent and company size; free-email sign-ups are flagged.\n2. **Segments:** contacts are grouped by role (IT lead, finance, operations), company size and topic of interest.\n3. **Nurture:** each guide and webinar starts a short journey on its topic, with content for the person\'s role and a case for talking to the firm. Journeys stop on a booked meeting or a reply.\n4. **Handoff:** marketing and sales agree that a lead is sales-ready when the company fits, the person has a relevant role and they have viewed pricing or asked a question. Those leads go to the right rep with the pages and content they looked at.\n5. **Feedback:** reps accept or return each lead with a reason; returned leads go back into nurture, and the reasons shape the next change to the definition.\n6. **Measure:** a small share of each segment is held out of the nurture journeys, so the firm can compare meetings and pipeline with and without them.',
        'Sales gets fewer, better leads and marketing can show which journeys produce meetings. The same pattern suits [SaaS companies](/industries/ai-automation-for-saas), [professional services firms](/industries/ai-automation-for-professional-services) and [marketing agencies](/industries/ai-automation-for-marketing-agencies). This example is an illustration, not a client case. For HubSpot specifics, see [HubSpot marketing automation](/solutions/marketing-automation/with-hubspot).',
      ],
    },

    // ========== EVIDENCE ==========
    {
      type: 'text',
      eyebrow: 'The evidence',
      tone: 'paper',
      heading: 'How to Measure Marketing Automation Honestly: What the Research Shows',
      content: [
        'Most marketing automation reports credit every sale that follows an email to that email. Three findings explain why that is not good enough:',
        '• **Open rates stopped meaning much in 2021.** Apple\'s Mail Privacy Protection, announced in June 2021, stops senders using invisible pixels to see what people do with their email. Apple Mail now downloads remote content privately in the background, so messages can register as opened whether or not anyone read them. Journeys that branch on "opened" and reports that judge on opens are working from noise.\n• **Comparing people who got a message with people who did not is misleading.** In 25 large field experiments with US retailers and brokerages, published in the Quarterly Journal of Economics in 2015, Lewis and Rao found that measuring the return on advertising is hard: the median confidence interval on return was over 100 percentage points wide. In 2019, Gordon and colleagues compared 15 randomised Facebook advertising experiments with the observational methods the industry commonly uses, and found those methods often fail to measure the true effect. The fix is a randomised holdout group.\n• **Small, relevant changes can be measured properly.** In randomised email experiments with three companies, published in Marketing Science in 2018, Sahni, Wheeler and Chintagunta found that adding the recipient\'s name to the subject line raised sales leads by 31% and cut unsubscribes by 17%. Relevance helps, and a controlled test is how you find out by how much for your list.',
        'So we judge journeys on clicks, purchases, meetings and pipeline, compared with a group that did not receive them.',
        'You will see bigger claims quoted everywhere, such as "a 451% increase in qualified leads", "$36 or $42 back for every $1 spent on email" or "automation cuts marketing overhead by 12%". We could not trace them to an independent published study, or found they come from self-reported surveys, so we do not use them. In the audit we measure your own figures.',
      ],
    },

    // ========== CONSENT AND DELIVERABILITY ==========
    {
      type: 'text',
      eyebrow: 'Consent and sending rules',
      tone: 'ink',
      heading: 'Consent, Privacy and Email Deliverability Rules for Marketing Automation',
      content: [
        'Marketing automation sends at scale, so a consent or sending mistake is repeated to thousands of people at once. The rules most businesses doing this meet, as of December 2026:',
        '• **United Kingdom.** PECR requires consent for marketing email and texts to individuals, except under the "soft opt-in": details collected during a sale or negotiation, marketing only for similar products and services, and a simple, free way to refuse at collection and in every message. Since 5 February 2026, under the Data (Use and Access) Act 2025, charities have their own soft opt-in, and the ICO can fine up to £17.5 million or 4% of global turnover for PECR breaches.\n• **European Union and UK GDPR.** Consent must be freely given, specific, informed and unambiguous, by a clear affirmative action, so pre-ticked boxes do not count. Each contact\'s consent, source and date should be recorded.\n• **United States.** CAN-SPAM requires honest headers and subject lines, a physical postal address, a clear opt-out and opt-outs honoured within ten business days. Marketing texts sent with automated systems need prior express written consent under the TCPA, and since April 2025 people can revoke consent by any reasonable means, honoured within ten business days.\n• **Canada.** CASL allows implied consent from an existing business relationship, such as a purchase in the past two years or an enquiry in the past six months; after that you need express consent.\n• **Gmail, Yahoo and Outlook.** Since February 2024, Gmail requires bulk senders to authenticate with SPF, DKIM and DMARC, offer one-click unsubscribe and keep spam complaints below 0.3%, and Google stepped up rejection of non-compliant mail in November 2025. Since May 2025, Outlook.com rejects mail from domains sending more than 5,000 emails a day that fail these checks.\n• **Ads and tracking.** For users in the European Economic Area, Google requires consent signals through Consent Mode v2 to keep using audiences and ad measurement. That is Google\'s policy, not a law in itself. Chrome is keeping third-party cookies under user choice, so cookie consent still applies.',
        'Our defaults: journeys only go to contacts with a recorded basis for marketing, every message has a working opt-out, unengaged contacts are sunset, and your legal adviser confirms the rules for your markets. We do not provide legal advice.',
      ],
    },

    // ========== AI IN MARKETING ==========
    {
      type: 'text',
      eyebrow: 'AI in marketing',
      tone: 'paper',
      heading: 'Where AI Helps in Marketing Automation, and Where It Must Not Decide',
      content: [
        'AI is useful for the volume work in marketing: drafting subject lines and message variants to test, adapting content for different roles or segments, suggesting segments from behaviour, tagging and summarising survey answers and campaign results.',
        'It is risky when it publishes for you. A made-up product claim, a wrong price, a promise about results or a message that misreads a sensitive segment goes out under your brand to thousands of people at once. So our rules are simple:\n• **Drafts, not sends.** AI drafts and suggests; a person approves every template before it goes into a journey.\n• **Claims come from approved material:** your product information, prices and offers. AI does not invent statistics, testimonials or results.\n• **Sensitive segments are handled by people.** Health, finance, children and other sensitive topics are reviewed by a person and never inferred by AI for targeting.\n• **Tests are real tests.** AI variants are tested against a control, not declared winners on opens.',
        'For the software side, see [AI marketing automation software](/products/ai-marketing-automation/ai-marketing-automation-software), [AI email automation](/products/ai-marketing-automation/ai-email-automation) and [AI social media automation](/products/ai-marketing-automation/ai-social-media-automation).',
      ],
    },

    // ========== READINESS ==========
    {
      type: 'text',
      eyebrow: 'Are you ready?',
      tone: 'secondary',
      heading: 'Is Your Marketing Ready to Automate? Five Questions',
      content: [
        'Automating a messy list sends the wrong message to more people, faster. We ask these questions in the audit, in this order, before recommending anything.',
        'If you are still choosing a platform, our [AI strategy and advisory](/services/ai-strategy-advisory) work covers tool choice and process design before anything is built.',
      ],
      figure: fig(
        'readiness-questions',
        'Five questions before automating marketing: if contacts are spread across tools with duplicates, set one source of contacts first; if you cannot show how each contact agreed to hear from you, record consent and source before building journeys; if marketing and sales disagree on a good lead, agree the handoff definition and what happens to rejected leads; if your list is small with only a few launches a year, use the platform\'s templates; and if your email bounces or lands in spam, fix authentication, list hygiene and sunsetting first.',
        1321
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How We Build Marketing Automation: Six Phases, Each With a Gate',
      content: [
        'Marketing automation follows the same published process as all our work, from audit to production. Two things matter most here. Before building, we agree segments, journey maps, entry and exit rules, frequency caps, the sales handoff and how each journey will be measured. And before go-live, we push test contacts through every branch: people who buy halfway through, people already in another journey, opt-outs, bounces and contacts with missing data.',
        'How long each phase takes depends on the number of journeys, platforms and data sources, the state of your contact data and sending reputation, and how quickly access and approvals are given, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a marketing automation project with the gate after each: discovery (contacts, consent, platforms, journeys, sending health and results), strategy and design (segments, journey maps, exits, scoring, handoff and measurement approved by the marketing lead), development (data sync, journeys and messages built in your accounts), testing of every branch, exit, suppression and frequency cap (team signs off), deployment one journey at a time with a holdout group where it counts, and monitoring of revenue against holdout, unsubscribes, complaints and handoffs.',
        1163
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for Your Marketing Team',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We review contacts, consent records, platforms and integrations, existing journeys, sending health and current results by channel',
            'Agreement on the first journey and how success is measured',
          ],
        },
        {
          title: '2. Strategy and design',
          columns: [
            'We define segments, journey maps, entry and exit rules, frequency caps, scoring, the sales handoff and holdout design',
            'Your marketing lead, and sales for the handoff, approve in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build data sync, segments, journeys and templates in your platform and accounts your business owns',
            'Journeys run correctly with test contacts',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Every branch, exit, suppression and frequency cap, plus purchases mid-journey, opt-outs, bounces and missing data',
            'Your team signs off on messages and logic',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Live one journey at a time, with a holdout group where the volume allows a fair comparison',
            'A named owner for each journey and working alerts',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review revenue and pipeline against holdout, unsubscribes, complaints, handoff acceptance and data quality. Scope and terms are agreed per project',
            'Regular review and the next journey',
          ],
        },
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'paper',
      heading: 'After Launch: How to Tell If Marketing Automation Is Working',
      content: [
        'Offers, products and audiences change, and each change touches segments and journeys. These are the measures we review with clients, against your own figures from before launch:',
        '• **Revenue or pipeline against holdout:** what each journey adds compared with similar contacts who did not receive it.\n• **Sales acceptance:** handed-off leads accepted by reps, time to first contact, and reasons for returns.\n• **List health:** unsubscribes, spam complaints, bounces and the share of contacts who have engaged recently.\n• **Journey flow:** where people exit, where they stall, and anyone stuck in two journeys at once.\n• **Data quality:** contacts missing consent, source or key fields, and duplicates created.\n• **Clicks and conversions,** not opens, because privacy features in mail apps make open rates unreliable.',
        'Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. You pay your marketing platform, CRM and workflow tool providers directly.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three Common Marketing Automation Mistakes and How to Avoid Them',
      subheading: 'These are the reasons marketing automation backfires and lists shrink month after month.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Journeys with no exit',
          columns: [
            'People get offers for things they already bought, and unsubscribe',
            'Exits on purchase, reply or sales contact; frequency caps across journeys',
          ],
        },
        {
          title: 'Judging by opens and clicks',
          columns: [
            'Privacy features inflate opens, and sales that would happen anyway get the credit',
            'Holdout groups, and revenue or pipeline as the measure',
          ],
        },
        {
          title: 'Sending every lead to sales',
          columns: [
            'Reps ignore the leads, and marketing loses trust',
            'An agreed handoff definition, rep feedback, and rejects back into nurture',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common marketing automation mistakes: journeys with no exit, avoided with exits on purchase, reply or sales contact and frequency caps across journeys; judging by opens and clicks, avoided with holdout groups and revenue or pipeline as the measure; and sending every lead to sales, avoided with an agreed handoff definition, rep feedback and rejected leads returned to nurture.',
        944
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Marketing Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one project is a welcome series and abandoned cart flow on a single store, and another is B2B nurture, scoring and handoff across several products, regions and languages. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. Platform subscriptions are paid by you directly to each provider, so there is no per-contact or per-send mark-up.',
        'What moves the cost:',
        '• **Number of journeys and segments.** Each journey with its own entry, exits and content adds design and testing.\n• **Data sources.** Each CRM, store, product, event or ad platform to sync adds connections, and messy data adds clean-up.\n• **Consent and regions.** Several countries with different consent rules add preference centres, records and testing.\n• **Content.** Templates and copy for each journey, by us, by your team or drafted with AI and approved by you.\n• **Sales handoff.** Scoring, routing and feedback loops need sales time and CRM work.\n• **Measurement.** Holdout groups, attribution and dashboards add set-up, and pay back by showing what works.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at your contacts, platform, journeys and results, tell you which journey to fix or build first and what to leave alone, and give you a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'secondary',
      heading: 'Ways to Work With Us on Marketing Automation',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of your contacts, consent, platform, journeys and sending health, with a plain answer on what to fix or build first',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Platform clean-up',
          columns: [
            'Contacts merged, consent recorded, segments defined, old journeys retired and sending set up properly',
            'Accounts that grew without a plan',
          ],
        },
        {
          title: 'Core journeys',
          columns: [
            'The journeys closest to revenue, such as welcome, abandoned cart, post-purchase or B2B nurture and handoff, built and measured',
            'Teams that want proof before going further',
          ],
        },
        {
          title: 'Lifecycle programme',
          columns: [
            'Journeys across the whole lifecycle on one set of data and rules, with sales handoff and measurement',
            'Growing businesses with several products, segments or regions',
          ],
        },
        {
          title: 'Ongoing improvement',
          columns: [
            'Regular review of the measures above, with new tests, journeys and segment changes',
            'Teams whose offers and audiences change often',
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
        'We would rather say no early than build journeys that burn your list. We are probably not the right partner if:',
        '• **You want to email bought or scraped lists.** We only build journeys for contacts who agreed to hear from you or are in an active relationship with you.\n• **You need a full creative or content agency.** We build the system and can draft with AI; brand campaigns and creative production are not what we do.\n• **You need paid ads managed.** We connect ad audiences to your data; we do not run ad budgets.\n• **You need a platform chosen and migrated.** We build on the platform you have; we do not run platform migrations.\n• **Your list is small and you send a few campaigns a year.** Your platform\'s templates are enough, and we will say so.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'DIY in Your Platform, a Full-Service Agency, a Marketing Ops Hire or Clickmasters',
      subheading: 'Four common routes to marketing automation, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'DIY with your platform\'s templates',
          columns: [
            'Quick to start, templates for common journeys, no extra cost',
            'Templates do not know your data, consent or sales process; journeys pile up without exits or measurement',
          ],
        },
        {
          title: 'Hire a full-service marketing agency',
          columns: [
            'Strategy, creative, content and campaigns under one roof',
            'Often stronger on creative than on data, integrations and measurement; journeys may live in their accounts',
          ],
        },
        {
          title: 'Hire a marketing operations person',
          columns: [
            'Someone inside who owns the platform day to day',
            'Slow to hire, and one person may not have the integration, data and AI skills the build needs',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Data, consent, journeys, sales handoff, AI and measurement designed together, on tools you own',
            'We are not a creative agency. Needs time from your marketing lead to agree segments and approve content',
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
        '• **Marketing automation by platform:** [HubSpot](/solutions/marketing-automation/with-hubspot) and [Salesforce](/solutions/marketing-automation/with-salesforce).\n• **AI marketing software:** [AI marketing automation](/products/ai-marketing-automation), [AI marketing automation software](/products/ai-marketing-automation/ai-marketing-automation-software), [AI email automation](/products/ai-marketing-automation/ai-email-automation), [AI campaign management software](/products/ai-marketing-automation/ai-campaign-management-software), [AI social media automation](/products/ai-marketing-automation/ai-social-media-automation) and [AI SEO automation tools](/products/ai-marketing-automation/ai-seo-automation-tools).\n• **Before and after marketing:** [lead generation automation](/solutions/lead-generation-automation), [CRM automation](/solutions/crm-automation), [sales automation](/solutions/sales-automation) and [reporting automation](/solutions/reporting-automation).\n• **The wider service:** [business growth automation](/services/business-growth-automation) and [AI lead generation](/services/ai-lead-generation).\n• **Platforms and guides:** [HubSpot automation](/platforms/hubspot-automation-services), [GoHighLevel automation](/platforms/gohighlevel-automation-services), [Zapier automation](/platforms/zapier-automation-services), [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make) and [marketing automation vs sales automation](/blog/sales-automation-vs-marketing-automation).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Marketing Automation FAQs',
      items: [
        {
          title: 'What is marketing automation?',
          description:
            'Marketing automation uses customer data, segments and pre-built journeys to send the right message at the right moment without a marketer doing each send by hand. It covers welcome and nurture journeys, abandoned cart and post-purchase flows, win-back, lead scoring and the handoff to sales, and measuring which journeys actually make money.',
        },
        {
          title: 'What does a marketing automation agency do that the platform does not?',
          description:
            'The platform gives you the tools; an agency decides what to build with them and builds it properly. That means cleaning and syncing contact data, recording consent, defining segments, designing journeys with exits and frequency caps, agreeing the handoff with sales, connecting other systems and setting up honest measurement. Templates in the platform do none of that for your business.',
        },
        {
          title: 'Can you work in our existing HubSpot, Klaviyo or Mailchimp account?',
          description:
            'Yes. We build on the platform you already use, including HubSpot, Klaviyo, Mailchimp, ActiveCampaign, Brevo and Salesforce, in accounts your business owns. If the platform cannot do something, we connect it with Zapier, Make or n8n rather than asking you to switch. We do not run platform migrations.',
        },
        {
          title: 'Which marketing automation journeys should we build first?',
          description:
            'Start with the journey closest to revenue. For an online store that is usually the welcome series and abandoned cart; for a B2B firm, the nurture after a guide or webinar and the handoff to sales. Post-purchase, win-back and onboarding come next. The audit tells you which one is worth doing first for your figures.',
        },
        {
          title: 'How do you decide when a lead goes to sales?',
          description:
            'Marketing and sales agree it together before anything is built: the company and role that fit, and the actions that show intent, such as viewing pricing or asking a question. Leads that meet the bar go to the right rep with their history attached. Reps accept or return each one with a reason, and returned leads go back into nurture.',
        },
        {
          title: 'Can we trust email open rates?',
          description:
            'Not much. Since Apple introduced Mail Privacy Protection in 2021, Apple Mail downloads email content privately in the background, so messages can register as opened whether or not anyone read them. We judge journeys on clicks, purchases, meetings and pipeline, and avoid journey branches that depend on opens.',
        },
        {
          title: 'How do we know marketing automation is actually making money?',
          description:
            'Hold a small random group out of each journey and compare their purchases or pipeline with similar contacts who received it. Research on advertising experiments shows that simply comparing people who got a message with people who did not often gives the wrong answer. Where your volume is too small for a fair holdout, we say so and use the best available comparison.',
        },
        {
          title: 'Is marketing automation compliant with GDPR, PECR and CAN-SPAM?',
          description:
            'It can be, if it is built that way. We only send journeys to contacts with a recorded basis for marketing, record consent with its source and date, put a working opt-out in every message and suppress opt-outs everywhere. The rules differ by country and change, so your legal adviser confirms them for your markets. We do not provide legal advice.',
        },
        {
          title: 'How do you protect our email deliverability?',
          description:
            'We check that your sending domain is authenticated with SPF, DKIM and DMARC, that marketing email has one-click unsubscribe, and that bounces and complaints are suppressed. Contacts who never engage are sunset, journeys have frequency caps, and new sending volume is increased gradually. Gmail and Outlook now reject mail from large senders that fail these checks.',
        },
        {
          title: 'Do you use AI to write our marketing emails?',
          description:
            'AI can draft subject lines, variants and content for different segments, but a person on your team approves every template before it goes into a journey. Claims come only from your approved product information, prices and offers, sensitive segments are handled by people, and AI variants are tested against a control rather than judged on opens.',
        },
        {
          title: 'How much do marketing automation services cost?',
          description:
            'It depends on the number of journeys and segments, the data sources to connect, the regions and consent rules involved, who writes the content and how measurement is set up. We do not publish fixed prices; every proposal ties the fee to concrete deliverables after a free audit. Platform subscriptions are paid by you directly to each provider.',
        },
        {
          title: 'Who owns the journeys and data if we stop working together?',
          description:
            'You do. We build in accounts your business owns, document every journey, segment and rule, and hand over so your team or another partner can run it. Contact data and consent records stay in your platform and CRM.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Out Which Journeys Are Making You Money',
      subheading:
        'Book a free automation audit. We look at your contacts, consent, platform, journeys and results, find where messages are wasted and leads go cold, then send back which journey to fix or build first, how to measure it honestly, and a scoped proposal. If automation is not worth it yet, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};

/** /solutions/marketing-automation: hub entry for the /solutions cards, sitemap and metadata; the page renders `pillar`. */
export const marketingAutomation: SolutionPageContent = {
  url: '/solutions/marketing-automation',
  titleTag: TITLE,
  metaDescription: DESCRIPTION,
  primaryKeyword: 'marketing automation',
  sections: {},
  relatedSolutions: [
    { slug: 'sales-automation', title: 'Sales Automation', description: 'Follow-up, quotes, approvals and handoffs built into your CRM, so reps spend their time selling.' },
    { slug: 'lead-generation-automation', title: 'Lead Generation Automation', description: 'Capture, qualify and route new leads so the right rep follows up while interest is high.' },
    { slug: 'crm-automation', title: 'CRM Automation', description: 'Keep contacts, deals, owners and activity accurate without re-keying, and follow up on time.' },
  ],
  page: { schema: { name: 'Marketing Automation', serviceType: 'Marketing Automation' }, blocks: [] },
  pillar,
};
