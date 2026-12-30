// content/Industries/saas.ts
// Industry page: /industries/ai-automation-for-saas (route app/industries/[slug]/page.tsx, pillar template).
// Primary keyword: "AI automation for SaaS", with "AI automation for SaaS companies", "SaaS automation", "AI for SaaS
// companies", "SaaS operations automation", "SaaS revenue operations automation" and "customer success automation for
// SaaS". No product page targets SaaS as a sector; the /solutions/*/for-saas pages are noindexed and are not linked.
// The solution hubs keep their own terms (customer support automation, sales automation, marketing automation, CRM
// automation, reporting automation); this page is the sector view and links to them. See
// content/seo-content/saas-industry-seo/05.
// Source package: content/seo-content/saas-industry-seo/. Diagrams: scripts/content-images/pages/saas-industry.mjs
// Scope rules: automations are built on the client's existing billing, CRM, support and data tools, in its own
// accounts; connections only "where each system offers an API or integration, confirmed during discovery". We do not
// build product features, migrate billing systems, run cold outbound or design cancellation flows meant to obstruct.
// People decide prices, discounts, credits beyond policy, account suspensions, security answers and contract terms.
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results, partner
// status or certifications. Laws, rules and platform facts are dated and sourced in file 06; re-check them.
import { ServiceContent } from '../type';

const IMG = '/images/industries/ai-automation-for-saas';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const saas: ServiceContent = {
  slug: 'saas',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'AI Automation for SaaS Companies | Clickmasters',
  metaDescription:
    'AI automation for SaaS companies: where work piles up from trial to renewal, what to automate first, and the billing and cancellation rules that shape it.',
  keywords:
    'ai automation for saas, ai automation for saas companies, saas automation, ai for saas companies, saas operations automation, saas revenue operations automation, customer success automation for saas',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Automation for SaaS: What to Automate From Trial to Renewal',
      subheading:
        'A SaaS company runs on the same loop every month: people sign up, get started, ask for help, pay, renew or leave. Each step touches the product, the billing system, the CRM and the help desk, and most of the hand-offs between them are done by hand. We help SaaS teams find where that loop leaks, automate the repeatable steps in the tools they already run, and keep prices, credits, security answers and decisions about accounts with people.',
      stats: [
        { label: 'ACQUIRE', value: 'Sign-ups routed, trials and onboarding moving' },
        { label: 'RETAIN', value: 'Support, failed payments and renewals handled' },
        { label: 'THE LINE', value: 'No pricing, credits or account decisions automated' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See Customer Support Automation', link: '/solutions/customer-support-automation' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Automation for SaaS at a Glance',
      content: [
        '• **What it covers:** the repeatable work around a customer\'s life: routing sign-ups and trials, onboarding, support triage, product usage signals in the CRM, failed payments, renewals, cancellations, security questionnaires and internal reporting.\n• **Who it suits:** SaaS companies whose sales, success, support and finance teams copy data between the product, billing, CRM and help desk, or chase the same steps for every account.\n• **What it never does:** set a price or discount, grant credits beyond your policy, suspend an account, answer a security questionnaire without review, promise features, or make cancelling harder.\n• **What shapes it:** rules on automatic renewals and cancellation, the EU Data Act\'s switching rules for cloud services, AI disclosure under the EU AI Act, GDPR processor duties, email sender rules and your customers\' security reviews.\n• **How it starts:** a free audit of where accounts wait, which systems hold the truth about each customer and which steps need a person.',
      ],
    },

    // ========== WHERE THE WORK PILES UP ==========
    {
      type: 'text',
      eyebrow: 'Where the work is',
      tone: 'paper',
      heading: 'Where Work Piles Up in a SaaS Company',
      content: [
        'SaaS work is shaped by the subscription. A customer is not won once; they are won at sign-up, again when they first get value, and again at every renewal. The work sits in two halves of that loop:',
        '• **Acquire and onboard.** Sign-ups and demo requests arrive. Someone decides which ones a salesperson should see. Trials need nudging toward the first useful result. New customers need accounts, seats, data imports and a kick-off. Every one of those steps touches the product, the CRM and the email tool.\n• **Retain and bill.** Customers ask how-to questions and report bugs. Payments fail and cards expire. Usage drops before anyone notices. Renewals and price changes have notice dates. Some customers cancel, and the way that happens is regulated. Enterprise customers send security questionnaires before they sign and again at renewal.',
        'Most of these steps repeat for every account and follow rules your team already knows. The hand-offs between systems are where accounts wait and where customers notice. The judgement calls, such as a discount, a credit or whether to suspend an account, are where automation should stop.',
      ],
      figure: fig(
        'saas-lifecycle',
        'Where work piles up in a SaaS company. Acquire and onboard: sign-ups and demo requests are logged and enriched; accounts are routed to sales or self-serve by your rules; trials get onboarding steps based on what the user has done; new customers get accounts, seats and imports set up; and the first useful result is tracked, with a success manager deciding when to step in. Retain and bill: support questions are answered from your docs and bugs triaged to engineering; usage signals reach the CRM; failed payments are retried and customers reminded; renewals and price-change notices go out on time, with a person approving terms; and cancellations are processed as easily as sign-ups. Prices, discounts, credits and account decisions stay with people.',
        1269,
        'The two halves of the subscription loop. Automation helps most where the same step repeats for every account.'
      ),
    },

    // ========== WHAT WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'What we automate',
      tone: 'secondary',
      heading: 'What We Automate for SaaS Companies',
      subheading:
        'Starting points, not packages. Each one is scoped to your product, billing, CRM and help desk during the audit.',
      items: [
        {
          title: 'Sign-up and Trial Routing',
          description:
            'New sign-ups and demo requests logged once, matched to existing accounts, enriched where allowed and routed to sales or self-serve by your rules.',
          icon: 'Target',
          link: '/solutions/lead-generation-automation',
        },
        {
          title: 'Onboarding Steps',
          description:
            'Messages and tasks triggered by what each user has or has not done in the product, with a success manager alerted when an account stalls.',
          icon: 'UserCheck',
          link: '/solutions/marketing-automation',
        },
        {
          title: 'Support Triage',
          description:
            'How-to questions answered from your docs, bugs routed to engineering with the details they need, and billing questions sent to the right team.',
          icon: 'Headphones',
          link: '/solutions/customer-support-automation',
        },
        {
          title: 'Usage Signals in the CRM',
          description:
            'Product usage, seats and plan limits brought into the CRM so sales and success see the same picture, with alerts when something changes.',
          icon: 'Database',
          link: '/solutions/crm-automation',
        },
        {
          title: 'Failed Payments and Renewals',
          description:
            'Retries, card-update reminders, renewal and price-change notices, and the hand-offs between billing, CRM and finance.',
          icon: 'Receipt',
          link: '/solutions/invoice-automation',
        },
        {
          title: 'Internal Reporting',
          description:
            'Recurring revenue, churn, pipeline and support reports built from the systems of record, with one agreed definition for each metric.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
      ],
    },

    // ========== BY STAGE ==========
    {
      type: 'grid',
      eyebrow: 'By company type',
      tone: 'paper',
      heading: 'SaaS Automation Examples by Company Type',
      subheading:
        'What to automate depends on how you sell and how you bill. These are the patterns we see most often.',
      columns: ['Company type', 'Where the time goes', 'Automate first', 'Keep with a person'],
      items: [
        {
          title: 'Early-stage, founder-led',
          columns: [
            'Founders answering every support email and chasing every invoice',
            'Support intake and routing, failed-payment reminders, a weekly metrics report',
            'Pricing, early customer conversations and product decisions',
          ],
        },
        {
          title: 'Self-serve, product-led',
          columns: [
            'Large sign-up volume, onboarding, how-to questions',
            'Onboarding steps from product events, help from docs, upgrade prompts at plan limits',
            'Which accounts get a salesperson, and exceptions to plan limits',
          ],
        },
        {
          title: 'Sales-led B2B',
          columns: [
            'Demo routing, CRM updates, contracts and handover to onboarding',
            'Lead routing, deal-to-onboarding handover, contract and seat data synced to billing',
            'Discounts, contract terms and every negotiation',
          ],
        },
        {
          title: 'Mixed: self-serve plus sales',
          columns: [
            'Deciding which self-serve accounts sales should contact',
            'Usage signals in the CRM with clear rules for when an account is handed to sales',
            'The rules themselves, and the first conversation',
          ],
        },
        {
          title: 'Usage-based billing',
          columns: [
            'Metering, invoices that surprise customers, disputes',
            'Usage alerts before thresholds, invoice previews, dispute routing',
            'Credits, billing corrections and contract changes',
          ],
        },
        {
          title: 'Vertical SaaS',
          columns: [
            'Data imports and set-up for each new customer, industry-specific support',
            'Import checklists, set-up tasks, answers from industry-specific help content',
            'Anything that touches the customer\'s own regulated decisions',
          ],
        },
        {
          title: 'Enterprise-focused',
          columns: [
            'Security questionnaires, procurement, renewals with many stakeholders',
            'Questionnaire drafts from an approved answer library, renewal timelines, stakeholder reminders',
            'Every security answer, and renewal terms',
          ],
        },
      ],
    },

    // ========== THE LINE ==========
    {
      type: 'text',
      eyebrow: 'The line',
      tone: 'ink',
      heading: 'What Automation Should Never Decide in a SaaS Company',
      content: [
        'SaaS automation goes wrong when it drifts from moving information to making commitments on the company\'s behalf. The line is worth writing into every project:',
        '• **Prices, discounts and credits.** Automation can show a salesperson the account\'s usage and history, and apply credits your written policy already allows. A person approves anything outside that policy.\n• **Account suspension.** Automation can flag an overdue or abusive account and prepare the notice. A person decides to restrict access, because cutting off a paying customer\'s team by mistake is hard to undo.\n• **Promises about the product.** Support answers come from published docs. Roadmap dates, feature commitments and workarounds that bypass security go to the product team, where the request is logged as evidence, not promised (see [feature request management automation](/blog/feature-request-management-automation)).\n• **Security and legal answers.** Automation can draft questionnaire answers from an approved library. A named person reviews every answer before it leaves.\n• **Retention offers that obstruct.** Automation can present one offer during cancellation. It never hides the cancel button, loops the customer or requires a call when sign-up did not.',
        'Everything else, from logging a sign-up to reminding a customer that their card expires next month, is fair game. Most of the hours are there.',
      ],
    },

    // ========== WHAT TO AUTOMATE FIRST ==========
    {
      type: 'text',
      eyebrow: 'Choosing where to start',
      tone: 'paper',
      heading: 'What to Automate First: Follow the Hand-Offs Between Systems',
      content: [
        'The best first project is the step people repeat most, with clear rules, data you already hold and no judgement inside it. In SaaS it is almost always a hand-off between two systems that do not talk to each other. Six signals point to it. Score your company against all six; where several land on the same process, start there.',
        'For self-serve companies the answer is often onboarding or support triage, because volume is high and the steps repeat. For sales-led companies it is usually the handover from closed deal to onboarding and billing, because that is where contract details get re-typed and new customers wait. If the data behind the step is messy, such as the same customer stored under three account names, we clean it up first. Automating a messy process just makes the mess faster.',
      ],
      figure: fig(
        'first-automation',
        'Six signals for choosing what to automate first in a SaaS company. Sign-ups waiting for someone to decide who follows up suggest routing rules and account matching. Contract and seat details re-typed from the CRM into billing suggest a connection between them. Repeat how-to questions in support suggest answers from your docs with a person on hand. Failed payments chased by hand suggest retries, card-update reminders and a clear sequence. Success managers learning about low usage too late suggest usage alerts in the CRM. Reports rebuilt in spreadsheets every month suggest automated reports from the systems of record.',
        1066
      ),
    },

    // ========== PRODUCT DATA IN THE CRM ==========
    {
      type: 'text',
      eyebrow: 'Product data',
      tone: 'secondary',
      heading: 'Getting Product Usage Into the CRM Without Building a Score Nobody Trusts',
      content: [
        'The most valuable data in a SaaS company is what customers do in the product, and it usually lives somewhere sales and success cannot see it. Bringing it across is one of the most useful things to automate, and one of the easiest to overdo.',
        '• **Start with a few facts, not a score.** Last active date, active seats against paid seats, use of the two or three features that matter for your product, and plan limits reached. Each one is easy to check and easy to act on.\n• **Match accounts properly.** Product accounts, CRM companies and billing customers rarely share an ID. Matching rules are agreed first, and unmatched records go to a queue, not a guess.\n• **Choose the route.** Small volumes can go straight from the product\'s API or events to the CRM. Larger volumes usually go through a data warehouse and back out to the CRM, sometimes called reverse ETL. We pick the simplest route that keeps one source of truth.\n• **Alerts with an owner.** A drop in usage or a plan limit reached creates a task for a named person, with the facts attached. Nobody should have to watch a dashboard to notice.\n• **Health scores later, if at all.** A score made of weighted guesses tends to be ignored once it is wrong a few times. If you want one, build it after the underlying facts have been trusted for a while, and show the inputs next to the number.',
        'Privacy rules still apply. Product usage about named people is personal data under GDPR in the EU and UK, so the fields brought into the CRM are limited to what sales and success actually use.',
      ],
    },

    // ========== FAILED PAYMENTS ==========
    {
      type: 'text',
      eyebrow: 'Failed payments',
      tone: 'paper',
      heading: 'Failed Payments and Dunning: The Churn Nobody Chose',
      content: [
        'Some customers leave because their card expired, not because they decided to. That is the easiest churn to prevent, and most of it is automatable with tools you may already pay for.',
        '• **Retries.** Stripe\'s Smart Retries choose retry times automatically, and [Stripe\'s documentation](https://docs.stripe.com/billing/revenue-recovery/smart-retries) says new accounts get up to 8 retries within 2 weeks by default, which can be changed. Stripe does not retry hard declines, where the bank has refused the card outright. Other billing platforms have their own retry settings.\n• **Updated card details.** Card networks can pass new card numbers and expiry dates to billing platforms when banks reissue cards. Stripe offers this as automatic card updates, and notes it only works where the card issuer takes part, so reminders are still needed.\n• **A clear sequence.** Before a card expires, a reminder with a secure link to update it. After a failure, a short series of messages that says what happened and what to do, sent from an address customers recognise.\n• **What happens at the end.** Your written policy decides when an unpaid subscription is cancelled or paused and whether access is limited first. Automation applies it consistently and flags high-value accounts to a person before anything changes.\n• **Finance in the loop.** Failed and recovered payments are reflected in the accounting system and the revenue report, so nobody reconciles them by hand.',
        'Payment card details never pass through the automation itself. Customers update cards on the billing platform\'s own hosted page, which keeps card data out of your systems and ours. Our [failed payment recovery automation guide](/blog/failed-payment-recovery-automation) covers the full workflow, from webhook handling to restoring access.',
      ],
    },

    // ========== RENEWALS AND CANCELLATIONS ==========
    {
      type: 'text',
      eyebrow: 'Renewals and cancellations',
      tone: 'ink',
      heading: 'Automatic Renewals and Cancellation: The Rules That Shape the Flow',
      content: [
        'Subscription renewals and cancellations are regulated, mostly for consumers and in some places for businesses too. Automation makes it easy to follow the rules consistently, or to break them at scale. What we design around, as of December 2026:',
        '• **United States, federal.** The Restore Online Shoppers\' Confidence Act requires clear disclosure of terms, express informed consent before charging, and a simple way to stop recurring charges for subscriptions sold online. The FTC\'s 2024 "click to cancel" rule was vacated by the Eighth Circuit on 8 July 2025, before it took effect. The FTC started a new rulemaking with an advance notice in March 2026, so this may change again.\n• **California.** Amendments to the state\'s Automatic Renewal Law apply to subscriptions entered into, amended or extended from 1 July 2025. They require express consent to the renewal terms, an annual reminder, notice of material price changes and online cancellation for subscriptions that were started online. Several other states have their own automatic renewal laws.\n• **European Union.** The Data Act\'s switching rules for data processing services, which include SaaS, have applied since 12 September 2025. Customers can switch provider with notice, and from 12 January 2027 providers may not charge for switching, including data export. The Commission proposed lighter rules for custom-built services and smaller providers in November 2025; that proposal is not law yet.',
        'For automation that means: cancellation online if sign-up was online, one retention offer at most, a confirmation of cancellation, renewal and price-change reminders sent on time from the contract data, and data export available on request. Whether a given rule applies to a business customer, a consumer or both depends on your contracts and where your customers are, so your counsel confirms the policy and we build it. Our guide to [subscription cancellation automation](/blog/saas-subscription-cancellation-automation) walks through the full sequence, from the request to closing billing and access.',
      ],
    },

    // ========== SUPPORT AND AI ==========
    {
      type: 'text',
      eyebrow: 'Support and AI',
      tone: 'secondary',
      heading: 'AI in SaaS Support: Answer From the Docs, Hand Off the Rest',
      content: [
        'SaaS support is a good fit for AI because many questions are about how the product works and the answers are already written down. It is also where AI can embarrass you fastest, by inventing a feature or a setting that does not exist.',
        '• **Answers from approved content only.** The assistant answers from your published docs and help articles, and says when it does not know. Each answer links to the article it came from so customers and your team can check it.\n• **Bugs go to engineering with context.** Account, plan, browser or app version, steps and screenshots are collected before a ticket is created, so engineers do not have to ask again.\n• **Billing and account questions go to people.** Refunds, credits, plan changes outside self-serve and account access requests are routed, not answered by AI.\n• **Say it is AI.** From 2 August 2026, the EU AI Act requires that people are told when they are interacting with an AI system, unless it is obvious. We set this as the default everywhere.\n• **Companies answer for what their AI says.** In Moffatt v. Air Canada (2024), a Canadian tribunal held the airline responsible for wrong information its chatbot gave a customer. The same logic applies to a SaaS help assistant.',
        'Documentation gaps show up quickly once an assistant is answering. Questions it could not answer are logged and reviewed, so the docs improve and the assistant improves with them.',
      ],
    },

    // ========== SECURITY AND DATA ==========
    {
      type: 'text',
      eyebrow: 'Security and data',
      tone: 'paper',
      heading: 'Security Questionnaires, Processor Duties and Access',
      content: [
        'Selling to larger companies means proving you handle their data well, and automation touches their data too:',
        '• **Security questionnaires.** Enterprise buyers commonly ask for a SOC 2 report or ISO 27001 certificate and send long questionnaires. Automation can draft answers from a library your security owner has approved and track which questions are new. A named person reviews every answer, because a wrong answer can become a contractual promise. Our guide to [AI security questionnaire automation](/blog/ai-security-questionnaire-automation) walks through the full workflow.\n• **GDPR processor duties.** When you process customer data on their behalf, GDPR Article 28 requires a contract that covers instructions, security and sub-processors. Every tool an automation sends customer data to may be a sub-processor, so new tools are checked against your sub-processor list before they are used.\n• **Least access.** Each automation uses its own account with only the permissions it needs, and every run is logged. Production data and admin rights stay out of workflow tools unless there is no other way.\n• **Email you send.** Product, billing and marketing email from your domain needs proper authentication. Gmail and Yahoo have required this of bulk senders since February 2024, along with one-click unsubscribe for marketing messages and low spam complaint rates.',
      ],
    },

    // ========== TOOLS ==========
    {
      type: 'grid',
      eyebrow: 'Your systems',
      tone: 'secondary',
      heading: 'SaaS Automation Tools: What Each Is Good For',
      subheading:
        'We build on the tools you already run. Connections depend on what each system offers, confirmed during discovery. Billing bases as published by each vendor in December 2026.',
      columns: ['Tool', 'Good for', 'Watch out for'],
      items: [
        {
          title: 'Billing platforms (Stripe Billing, Chargebee)',
          columns: [
            'Subscriptions, retries, invoices, customer portals and billing events that trigger other steps',
            'Stripe Billing charges a percentage of billing volume; plan changes and proration rules need testing',
          ],
        },
        {
          title: 'CRMs (HubSpot, Salesforce)',
          columns: [
            'Pipeline, account ownership, renewals and the place sales and success work',
            'Priced per seat; product data needs matching rules before it arrives',
          ],
        },
        {
          title: 'Help desks (Intercom, Zendesk)',
          columns: [
            'Support conversations, AI answers from docs, routing and bug hand-offs',
            'AI agents are often billed per resolution, so define what counts as resolved',
          ],
        },
        {
          title: 'Customer data platforms (Segment)',
          columns: [
            'Collecting product events once and sending them to many tools',
            'Segment bills by monthly tracked users; event names need agreeing first',
          ],
        },
        {
          title: 'Data warehouse and reverse ETL',
          columns: [
            'Larger volumes, one definition of each metric, syncing results back to the CRM',
            'More moving parts; worth it once several teams use the same data',
          ],
        },
        {
          title: 'Zapier, Make and n8n',
          columns: [
            'Joining tools that have no direct connection, alerts and internal workflows',
            'Every connection is another sub-processor and another place data lives',
          ],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'paper',
      heading: 'Example: A B2B SaaS Company Fixing Handovers and Failed Payments',
      content: [
        'An illustration, not a client case. A B2B software company of 60 people sells self-serve plans and larger annual contracts. Sign-ups land in the product and the CRM separately. Sales reps decide by hand which trials to contact. When a deal closes, the account manager types the contract details into the billing platform and emails onboarding. Failed card payments are chased by a finance assistant from a spreadsheet, and customers who cancel are asked to email support.',
        '• **Audit.** Nobody could say how many trials reached the first useful result, and the same customer existed under different names in the CRM and billing.\n• **Fix the data.** Matching rules link product accounts, CRM companies and billing customers, and unmatched records go to a weekly review.\n• **Trial routing.** Product events show which trials have invited teammates and connected their data. Those meeting the agreed rule are assigned to a rep with the facts attached. The rest get onboarding messages based on what they have and have not done.\n• **Closed deal to live account.** A closed deal creates the subscription in billing from the CRM\'s contract fields, after a finance check, and opens an onboarding project with the right tasks.\n• **Failed payments.** Retries and automatic card updates are switched on, expiring-card reminders go out a month ahead, and accounts over an agreed value are flagged to the account manager before anything changes.\n• **Cancellation.** Self-serve customers can cancel online in the customer portal, with one optional offer and a confirmation. Annual contracts follow the notice terms in the contract, with reminders before the renewal date.\n• **Launch.** Failed payments go first, because the rules are clearest. Trial routing follows once sales agrees the rule and has seen it run alongside their own choices for a few weeks.',
        'Sales still decides who to call and what to offer, finance still approves credits and success still decides how to save an account. What changes is that no closed deal is re-typed, no expired card goes unnoticed and no customer has to email to leave.',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'How We Automate SaaS Operations: Six Phases, Each With a Gate',
      content: [
        'Every project follows the same six phases. Each one ends with a gate you sign off before the next begins. Nothing messages a real customer or changes a real subscription until the rules, wording and approvals are agreed, and timelines are set in the proposal.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a SaaS automation project with the gate after each: discovery maps the customer loop, systems of record, account matching and the decisions that need a person (gate: first process agreed); design sets data flow, rules, message wording, billing policies and approvals (gate: the process owner approves); build works in your accounts with test customers and test-mode billing (gate: runs on test cases); testing covers plan changes, failed payments, cancellations, edge cases and failures (gate: sales, success, support and finance sign off); launch starts with one segment or one process alongside the old way (gate: named owner and alerts on); and monitoring tracks errors, hand-off times, recovered payments and running costs.',
        1127
      ),
    },

    // ========== MISTAKES ==========
    {
      type: 'text',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three SaaS Automation Mistakes That Cost Customers',
      content: [
        'Most SaaS automation problems we see come from three habits. Each is easy to avoid at the start and expensive to fix once customers or regulators notice.',
      ],
      figure: fig(
        'failure-modes',
        'Three common SaaS automation mistakes: building a health score from weighted guesses before the underlying usage data is trusted, so success managers ignore it, avoided by starting with a few checkable facts and alerts with an owner; making cancellation harder than sign-up with loops, hidden buttons or required calls, which breaks automatic renewal rules and angers customers, avoided by offering online cancellation, one optional offer and a confirmation; and letting an AI assistant answer beyond the docs, promising features, roadmap dates or credits, avoided by answering only from approved content and routing billing, account and roadmap questions to people.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What SaaS Automation Costs',
      content: [
        'We do not publish fixed prices, because one company needs a single failed-payment sequence and another needs product data, onboarding, support and billing connected across several teams. Every proposal ties the fee to concrete deliverables: the audit, the design, the build, testing, launch and any support after launch.',
        'What moves the cost:',
        '• **Systems and data.** A billing platform, CRM and help desk with good APIs are simpler than custom billing code or product data that is hard to reach.\n• **Account matching.** How messy the links between product, CRM and billing records are today.\n• **Billing model.** Usage-based billing, many plans and contract exceptions add rules and tests.\n• **AI steps.** Support answers and drafting add content preparation, review steps and model costs.\n• **Support after launch.** Monitoring and changes as plans, prices and products change.',
        'Running costs depend on your tools: billing platform fees, CRM and help desk seats, AI resolutions or model usage, data platform volume and workflow tool usage. We estimate running costs as part of the design. The simplest way to find out is the [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'secondary',
      heading: 'When We Are Not the Right Fit',
      content: [
        'We would rather say no early than take on work we are not the best choice for. We are probably not the right fit if:',
        '• **You need product features built.** In-app onboarding tours, product analytics instrumentation and features inside your application are your engineering team\'s work. We connect to the events they emit.\n• **You need a billing system chosen or migrated.** We automate around your billing platform; moving subscriptions between platforms is specialist work.\n• **You want cold outbound at scale.** We automate follow-up for people who signed up or asked to hear from you, not scraped lists or cold sequences.\n• **You want retention flows designed to obstruct.** We build cancellation that is as easy as sign-up.\n• **You need a full data platform.** Building and running a data warehouse from scratch is a larger project; our [data and integration services](/services/data-and-integration) cover that separately.',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'paper',
      heading: 'Related SaaS Solutions, Products and Services',
      content: [
        '• **Customers and support:** [customer support automation](/solutions/customer-support-automation), [AI chatbots](/solutions/ai-chatbots), [AI agents](/solutions/ai-agents), [custom AI agent development](/services/ai-agent-development) and [AI customer support software](/products/ai-customer-support).\n• **Revenue:** [sales automation](/solutions/sales-automation), [lead generation automation](/solutions/lead-generation-automation), [marketing automation](/solutions/marketing-automation), [CRM automation](/solutions/crm-automation) and [invoice automation](/solutions/invoice-automation).\n• **Operations and reporting:** [reporting automation](/solutions/reporting-automation), [AI workflow automation](/solutions/ai-workflow-automation) and [business process automation](/solutions/business-process-automation).\n• **Platforms:** [HubSpot automation services](/platforms/hubspot-automation-services), [Zapier automation services](/platforms/zapier-automation-services) and [n8n automation services](/platforms/n8n-automation-services).\n• **Planning:** [data and integration services](/services/data-and-integration), [AI knowledge assistants](/services/ai-knowledge-assistants) for internal answers, and [AI strategy and advisory](/services/ai-strategy-advisory) for AI policy and governance.\n• **Guides:** [connecting CRM and billing data](/blog/crm-erp-integration) and [building a SaaS customer health score](/blog/saas-customer-health-score).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Automation for SaaS FAQs',
      items: [
        {
          title: 'What is AI automation for SaaS?',
          description:
            'It is the use of rules and AI to handle repeatable work around a SaaS customer\'s life: routing sign-ups and trials, onboarding, support triage, product usage in the CRM, failed payments, renewals, cancellations, security questionnaires and reporting. Rules do the exact work, AI reads and drafts, and people decide prices, credits and anything that commits the company.',
        },
        {
          title: 'What should a SaaS company automate first?',
          description:
            'Usually a hand-off between two systems that repeats for every account. For self-serve companies that is often onboarding or support triage. For sales-led companies it is often the handover from closed deal to billing and onboarding. Failed-payment recovery is also a common first project because the rules are clear and the result is easy to see.',
        },
        {
          title: 'How do you get product usage data into the CRM?',
          description:
            'We start with a few facts sales and success will actually use, such as last active date, active seats and plan limits reached. Product, CRM and billing accounts are matched with agreed rules. Small volumes go straight from the product to the CRM; larger ones usually go through a data warehouse and back out to the CRM.',
        },
        {
          title: 'Should we build a customer health score?',
          description:
            'Not first. A score made of weighted guesses tends to be ignored once it is wrong a few times. Start with a few checkable usage facts and alerts that go to a named person. Once those are trusted, a score can be added, with its inputs shown next to it so people can see why an account is flagged.',
        },
        {
          title: 'Can automation reduce churn from failed payments?',
          description:
            'It can reduce the churn customers did not choose. Billing platforms retry failed payments; Stripe says new accounts get up to 8 retries within 2 weeks by default. Card networks can update reissued cards where the bank takes part. Automation adds expiring-card reminders, a clear message sequence and alerts for high-value accounts before anything changes.',
        },
        {
          title: 'What are the rules on subscription cancellation?',
          description:
            'In the US, ROSCA requires clear terms, consent and a simple way to stop recurring charges for subscriptions sold online. The FTC\'s 2024 click-to-cancel rule was vacated in July 2025 and a new rulemaking began in March 2026. California requires online cancellation for subscriptions started online and annual reminders. Your counsel confirms which rules apply to your customers.',
        },
        {
          title: 'Does the EU Data Act affect SaaS companies?',
          description:
            'Yes. Its switching rules for data processing services, which include SaaS, have applied since 12 September 2025. Customers can switch provider with notice, and from 12 January 2027 providers may not charge for switching, including data export. A proposal to lighten the rules for some smaller and custom-built services was not law as of December 2026.',
        },
        {
          title: 'Can AI answer our support tickets?',
          description:
            'It can answer how-to questions from your published docs, link the article it used and say when it does not know. Bugs are collected with the details engineering needs, and billing, refund and account questions go to people. In the EU, people must be told they are talking to an AI from 2 August 2026, and we make that the default everywhere.',
        },
        {
          title: 'Can you automate security questionnaires?',
          description:
            'Partly. Automation can draft answers from a library your security owner has approved, track new questions and keep evidence such as SOC 2 reports and policies up to date. A named person reviews every answer before it is sent, because an answer in a questionnaire can become a contractual commitment.',
        },
        {
          title: 'Which tools do you work with?',
          description:
            'Usually the ones you already run: billing platforms such as Stripe Billing and Chargebee, CRMs such as HubSpot and Salesforce, help desks such as Intercom and Zendesk, data tools such as Segment and your data warehouse, and Zapier, Make or n8n to join tools without a direct connection. Connections depend on what each system offers, confirmed during discovery.',
        },
        {
          title: 'How much does SaaS automation cost?',
          description:
            'It depends on your systems and data, how messy account matching is today, your billing model, any AI steps and the support you want after launch. We do not publish fixed prices; the free automation audit ends with a scoped proposal if there is a fit. You pay your own billing, CRM, help desk, AI and data tool costs directly.',
        },
        {
          title: 'Do you build features inside our product?',
          description:
            'No. In-app tours, product analytics instrumentation and features inside your application are your engineering team\'s work. We connect to the events and APIs your product already has, and automate the work around it in your billing, CRM, help desk and internal tools.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Where Your Accounts Wait the Longest',
      subheading:
        'Book a free automation audit. We look at your sign-ups, onboarding, support, billing and renewals, then tell you what to automate first, what to fix before automating, which renewal and cancellation rules to check and what it will cost to run. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
