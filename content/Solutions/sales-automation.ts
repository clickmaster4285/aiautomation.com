// content/Solutions/sales-automation.ts
// Solution hub: /solutions/sales-automation, rendered with the pillar template (`pillar` below; see
// app/solutions/[service]/page.tsx). Child pages: /solutions/sales-automation/with-hubspot, with-salesforce and for-<industry> (noindex).
// Primary keyword: "sales automation", with "sales automation services", "B2B sales automation", "sales pipeline automation",
// quote and discount approvals, closed-won handoff and renewals. Scope: from a qualified lead to signed deal and renewal.
// Not targeted here (link, do not target): "sales automation software", "sales process automation", "automated sales sequences"
// (/products/ai-sales-crm/ai-sales-automation-software), "AI sales assistant" (/products/ai-sales-crm/ai-sales-assistant),
// CRM data and records (/solutions/crm-automation), lead capture, response and scoring (/solutions/lead-generation-automation,
// /services/ai-lead-generation). See content/seo-content/sales-automation-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/sales-automation-seo/. Diagrams: scripts/content-images/pages/sales-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or guarantees.
// Laws, platform features and research figures are dated and sourced in file 06; re-check them before relying on them.
import type { ServiceContent, SolutionPageContent } from '@/content/type';

const IMG = '/images/solutions/sales-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

const TITLE = 'Sales Automation Services for B2B Teams | Clickmasters';
const DESCRIPTION =
  'Sales automation in your CRM: meeting follow-up, stage tasks, quotes and discount approvals, closed-won handoff and renewals, so reps spend time selling.';

const pillar: ServiceContent = {
  slug: 'sales-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: TITLE,
  metaDescription: DESCRIPTION,
  keywords:
    'sales automation, sales automation services, b2b sales automation, sales pipeline automation, quote approval automation, discount approval workflow, closed won handoff automation, renewal automation, hubspot sales automation, salesforce sales automation',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Sales Automation That Gives Your Reps Their Selling Time Back',
      subheading:
        'Sales automation is the use of CRM workflows, integrations and AI to handle the repetitive work around a deal without a rep doing each step by hand: preparing for and following up after meetings, creating the next task at each stage, building quotes and routing discounts for approval, handing won deals to onboarding and finance, and reminding owners about renewals. Clickmasters builds it inside the CRM your team already uses.',
      stats: [
        { label: 'WHAT', value: 'Follow-up, stage tasks, quotes, approvals, handoff and renewals' },
        { label: 'TOOLS', value: 'HubSpot, Salesforce, Pipedrive, Zoho CRM, GoHighLevel' },
        { label: 'CONTROL', value: 'Reps own relationships; managers own approvals' },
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
      heading: 'Sales Automation at a Glance',
      content: [
        '• **What we do:** design, build and maintain the workflows that move a deal from a qualified lead to a signed contract, a smooth handoff and a renewal, inside your CRM.\n• **Where it starts:** once a lead is worth a conversation. Capturing and qualifying leads is covered by [lead generation automation](/solutions/lead-generation-automation), and keeping CRM records clean by [CRM automation](/solutions/crm-automation).\n• **Where it runs:** in HubSpot, Salesforce, Pipedrive, Zoho CRM or GoHighLevel, connected to your calendar, email, quoting, e-signature, finance and project tools, with Zapier, Make or n8n where the CRM cannot reach.\n• **Where AI fits:** meeting briefs, call summaries, follow-up drafts and deal risk flags that reps review. For the AI software side see [AI sales assistant](/products/ai-sales-crm/ai-sales-assistant).\n• **Who stays in charge:** reps own every relationship and approve what prospects receive; managers own discounts and exceptions.\n• **Start with** a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What Sales Automation Covers: From Qualified Lead to Renewal',
      content: [
        'Most of what slows a sales team down happens between conversations: writing up the meeting, remembering the follow-up, updating the stage, building the quote, waiting for a manager to approve a discount, chasing the signature, then telling onboarding and finance what was sold. Sales automation takes on that work in two halves:',
        '• **Winning the deal.** A booked meeting comes with a brief from the CRM. After it, a recap and next steps are drafted for the rep to edit and send. Each stage creates the right tasks and checks its exit criteria. Quotes are built from the deal with approved products and prices, and discounts above a limit go to the right manager. Signed contracts mark the deal won.\n• **After the signature.** The win starts the handoff: onboarding, invoicing and the project are set up with the deal\'s details, so the customer never has to repeat themselves. Owners get signals about usage and health, renewal reminders go out well before the date, and the pipeline, forecast and win and loss reasons report themselves.',
        'Done well, reps spend more of their week with buyers, managers can trust the pipeline, and nothing that was promised in the sale is lost in the handoff. Done badly, it is a machine that spams prospects. The rest of this page is about the difference.',
      ],
      figure: fig(
        'deal-lifecycle',
        'Sales automation from qualified lead to renewal. Winning the deal: a meeting is booked with a brief from the CRM; a recap and next steps are drafted for the rep; stage tasks and exit criteria move the deal on; a quote is built from the CRM and discounts are approved by a person; and the contract is signed and the deal marked won. After the signature: onboarding, invoicing and the project are set up; a kickoff assigns owners and first tasks; usage and health signals go to the account owner; renewal reminders go out well before the date, handled by a person; and pipeline, forecast and win and loss reasons are reported.',
        1229,
        'Winning the deal and after the signature: your stages and approval rules, the CRM as the record, a rep on every relationship.'
      ),
    },

    // ========== WHAT WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'What we automate',
      tone: 'secondary',
      heading: 'B2B Sales Automation We Build',
      subheading:
        'Most projects start where deals stall or reps lose the most time, often meeting follow-up or quote approvals, then add the rest.',
      items: [
        {
          title: 'Meeting Prep and Follow-Up',
          description:
            'A brief before each meeting from the CRM, and a recap with next steps drafted afterwards for the rep to edit and send.',
          icon: 'CalendarCheck',
          link: '/products/ai-sales-crm/ai-sales-assistant',
        },
        {
          title: 'Stage Tasks and Exit Criteria',
          description:
            'The right tasks created at each stage, required fields before a deal can move, and alerts when a deal goes quiet.',
          icon: 'GitBranch',
          link: '/products/ai-sales-crm/ai-sales-automation-software',
        },
        {
          title: 'Quotes and Proposals',
          description:
            'Quotes and proposals built from the deal with approved products, prices and terms, then sent for e-signature.',
          icon: 'FileText',
          link: '/solutions/document-automation',
        },
        {
          title: 'Discount and Deal Approvals',
          description:
            'Discounts, non-standard terms and large deals routed to the right approver with the context, and the answer written back to the deal.',
          icon: 'UserCheck',
          link: '/services/ai-workflow-automation',
        },
        {
          title: 'Closed-Won Handoff',
          description:
            'Won deals start onboarding, the project and the first invoice with everything that was sold and promised, and an owner for each step.',
          icon: 'Layers',
          link: '/solutions/invoice-automation',
        },
        {
          title: 'Renewals and Pipeline Reporting',
          description:
            'Renewal and expansion reminders well before the date, and pipeline, forecast and win and loss reports built from the CRM.',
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
      heading: 'Sales Pipeline Automation Examples: Trigger, What Happens and Who Decides',
      subheading: 'Common requests from our audits, and where a person stays in the loop.',
      columns: ['Trigger', 'What happens', 'Who decides'],
      items: [
        {
          title: 'Discovery meeting booked',
          columns: ['A brief with the company, open deals, past emails and tickets is attached to the meeting', 'The rep prepares from it'],
        },
        {
          title: 'Meeting ends',
          columns: ['A recap and next steps are drafted from the notes or transcript, and the next task is created', 'The rep edits and sends the recap'],
        },
        {
          title: 'Deal moves to "Proposal"',
          columns: ['Required fields checked; a quote built from the deal with approved products and prices', 'The rep reviews before sending'],
        },
        {
          title: 'Discount above the rep\'s limit',
          columns: ['Approval request to the manager with the deal size, margin and reason; answer written back to the deal', 'The manager approves or declines'],
        },
        {
          title: 'No activity for 14 days on an open deal',
          columns: ['Alert to the owner with the last touch and a suggested next step', 'The rep decides whether to chase or close it'],
        },
        {
          title: 'Contract signed',
          columns: ['Deal marked won; onboarding project, kickoff task, customer record and first invoice created with the deal details', 'The onboarding lead checks the handoff'],
        },
        {
          title: 'Renewal 90 days away',
          columns: ['Reminder to the account owner with usage, open tickets and the current terms', 'The account owner plans the renewal'],
        },
      ],
    },

    // ========== BY TOOL ==========
    {
      type: 'grid',
      eyebrow: 'By tool',
      tone: 'paper',
      heading: 'Sales Automation in HubSpot, Salesforce, Pipedrive, Zoho CRM and GoHighLevel',
      subheading:
        'Our rule: build inside the CRM your reps already live in, and add outside tools only where it cannot reach. Features below are as published in December 2026 and depend on your plan.',
      columns: ['CRM', 'Built-in automation', 'Worth knowing', 'Where we add a workflow'],
      items: [
        {
          title: 'HubSpot',
          columns: [
            'Deal workflows, tasks and sequences; quotes from deals, including a "create quote" workflow action',
            'Sequences need Sales Hub or Service Hub Professional or Enterprise, with daily send limits per seat. The newer quotes tool sits in Revenue Hub; Sales Hub keeps legacy quotes',
            'Approvals with context, handoff to finance and delivery, data from other systems. See [HubSpot sales automation](/platforms/hubspot-automation-services)',
          ],
        },
        {
          title: 'Salesforce',
          columns: [
            'Flow for record-triggered and scheduled automation, approval processes, and quoting',
            'Support for Workflow Rules and Process Builder ended on 31 December 2025, so older automations should move to Flow. Salesforce CPQ is no longer sold to new customers; Revenue Cloud Advanced is its successor, and existing CPQ customers are supported',
            'Migrating old rules to Flow, ERP handoff, renewal and approval logic. See sales automation with Salesforce',
          ],
        },
        {
          title: 'Pipedrive',
          columns: [
            'Automations on deal stage changes, activities and fields, with email sequences and a visual pipeline',
            'Automations are on the Growth plan and above, with a cap on active automations per plan',
            'Quotes and approvals, finance and project handoff, and anything past the automation cap',
          ],
        },
        {
          title: 'Zoho CRM',
          columns: [
            'Workflow rules, approval processes and Blueprint, which enforces the steps a deal must follow at each stage',
            'Blueprint is available from the Professional edition, with a limit on active blueprints per edition',
            'Connections outside the Zoho suite, AI drafting and handoff to delivery',
          ],
        },
        {
          title: 'GoHighLevel',
          columns: [
            'Workflows triggered when an opportunity changes stage, value or owner, plus SMS, email and booking in one place',
            'Strong for agencies and local service businesses; less suited to complex quoting and multi-level approvals',
            'Quotes, approvals and reporting beyond the built-ins. See [GoHighLevel automation](/platforms/gohighlevel-automation-services)',
          ],
        },
        {
          title: 'Zapier, Make and n8n',
          columns: [
            'Connect the CRM to e-signature, finance, ERP, project and product tools that it cannot reach natively',
            'Every extra tool is another place to monitor; n8n can be self-hosted for data control',
            'We use them for the gaps, not as a second CRM. See [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make)',
          ],
        },
      ],
    },

    // ========== PIPELINE RULES ==========
    {
      type: 'text',
      eyebrow: 'Pipeline rules',
      tone: 'secondary',
      heading: 'Stages, Exit Criteria and Approval Limits: Where Sales Automation Succeeds or Fails',
      content: [
        'Building a workflow in a CRM takes an afternoon. What decides whether sales automation helps or annoys your team is the process underneath it, and in most companies it lives in the heads of the best reps. We write it down first:',
        '• **Stages with exit criteria.** Each stage ends when something is true for the buyer, such as "budget confirmed" or "decision-maker met", not when a rep feels good about it. Required fields enforce it.\n• **Tasks that match the stage.** Each stage creates the few tasks that actually move a deal forward, not a reminder for everything.\n• **Approval limits in writing.** Who can approve which discounts, payment terms and contract changes, how fast, and what happens if they do not answer.\n• **One price book.** Products, prices and bundles kept in one place, so quotes are built from it rather than from last month\'s spreadsheet.\n• **A handoff checklist.** What onboarding, finance and delivery need from every won deal, captured before the deal can close.\n• **Stop rules for every automated message.** Follow-ups stop the moment a prospect replies, books, buys or opts out.',
        'We keep these rules in the CRM itself, where your sales lead can see and change them, and document every workflow so nothing runs that nobody can explain.',
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: Quotes, Approvals and Handoff at a 12-Rep Equipment Distributor',
      content: [
        'Take an equipment distributor with twelve reps on Salesforce, a price list in a spreadsheet and an ERP for orders. Quotes are built by copying old ones, discounts are approved by text message, and the warehouse often hears about a large order after the customer has started asking where it is.',
        '1. **Meeting brief:** before each customer meeting, the rep gets the account\'s open quotes, last orders and open service cases.\n2. **Follow-up:** after the meeting, a recap with the agreed next steps is drafted for the rep to edit and send, and the follow-up task is set.\n3. **Quote:** the quote is built in Salesforce from the current price book, with freight and lead times added from the ERP.\n4. **Approval:** discounts above each rep\'s limit go to the sales manager with the margin and the customer\'s history; above a second limit, to the director. Approvals and reasons are recorded on the deal.\n5. **Signature:** the approved quote goes for e-signature; reminders go out if it is not signed.\n6. **Handoff:** when it is signed, the order is created in the ERP, the warehouse is alerted for large orders, and the first invoice is raised from the same data.\n7. **Renewal:** service contracts get a renewal reminder to the account owner 90 days before they end.',
        'Reps quote from one price book, managers approve with the facts in front of them, and the warehouse hears about orders as soon as they are signed. The same pattern suits [SaaS companies](/industries/ai-automation-for-saas) and [professional services firms](/industries/ai-automation-for-professional-services). This example is an illustration, not a client case. For Salesforce specifics, see sales automation with Salesforce.',
      ],
    },

    // ========== EVIDENCE ==========
    {
      type: 'text',
      eyebrow: 'The evidence',
      tone: 'paper',
      heading: 'Why Sales Automation Matters: Rep Time and How B2B Buyers Buy',
      content: [
        'Two findings explain where sales automation earns its keep:',
        '• **Reps still spend most of their week not selling.** In Salesforce\'s latest State of Sales report, published in February 2026 from a survey of 4,050 sales professionals, the average seller spends 40% of their time selling. The rest goes on everything around the deal, which is the work this page is about.\n• **Buyers want less of a rep\'s time, but better.** In a Gartner survey of 646 B2B buyers published in March 2026, 67% said they prefer a rep-free buying experience. In May 2026 Gartner reported that 69% of B2B buyers turn to sales reps to validate insights they got from AI. Buyers do much of the work alone, then want a fast, accurate, well-prepared person when they do talk.',
        'So the aim is not more automated touches. It is faster, more accurate follow-up, quotes and handoffs, so the conversations that do happen are better prepared and nothing promised is lost.',
        'You will see sharper claims quoted everywhere, such as "80% of sales need five follow-ups", "44% of reps give up after one follow-up" or "automation lifts revenue 10% in six to nine months". We could not trace any of them to a published study, so we do not use them. In the audit we measure your own figures: time to follow up, time in each stage, approval delays and handoff gaps.',
      ],
    },

    // ========== OUTREACH RULES ==========
    {
      type: 'text',
      eyebrow: 'Email and LinkedIn rules',
      tone: 'ink',
      heading: 'Automated Sales Email and LinkedIn: Sending Rules You Cannot Ignore',
      content: [
        'Automated follow-up is only useful if it reaches the inbox and does not put your domain or accounts at risk. The rules most businesses doing this meet, as of December 2026:',
        '• **Gmail and Yahoo.** Since February 2024, [every sender needs SPF or DKIM authentication](https://support.google.com/a/answer/81126) and must keep spam complaints below 0.3%. Bulk senders also need DMARC and one-click unsubscribe for marketing messages, and Yahoo expects unsubscribes honoured within two days. Google stepped up enforcement in November 2025, including rejecting non-compliant mail.\n• **Microsoft Outlook.** Since 5 May 2025, domains sending more than 5,000 emails a day to Outlook.com addresses must pass SPF, DKIM and DMARC, or their mail goes to junk and may be rejected.\n• **United States.** The FTC says CAN-SPAM makes no exception for business-to-business email: no misleading headers or subject lines, a physical address, a clear way to opt out, and opt-outs honoured within ten business days.\n• **United Kingdom.** The ICO says the PECR email marketing consent rules do not apply to limited companies, but they do apply to sole traders and some partnerships, every email must identify you and offer an opt-out, and UK GDPR still covers named people\'s data.\n• **Germany.** Under section 7 of the Unfair Competition Act (UWG), email advertising needs prior express consent, with no general business-to-business exception.\n• **LinkedIn.** LinkedIn\'s User Agreement, effective 3 November 2025, prohibits bots and other unauthorised automated methods to add contacts, send messages or drive engagement, and tools that scrape the service.',
        'Our defaults: automated emails go to people in an active conversation or who asked to hear from you, follow-ups stop on reply, meeting or opt-out, sending volumes stay within limits, and we do not automate LinkedIn. Your legal adviser confirms the rules for your markets. We do not provide legal advice.',
      ],
    },

    // ========== AI IN SALES ==========
    {
      type: 'text',
      eyebrow: 'AI in sales',
      tone: 'paper',
      heading: 'Where AI Helps in Sales Automation, and Where It Must Not Decide',
      content: [
        'AI is useful for the reading and writing around a deal: briefing a rep before a meeting, summarising a call, drafting a follow-up in the rep\'s voice, pulling the key terms out of a long email thread, and flagging deals that have gone quiet or lost their decision-maker.',
        'It is risky when it speaks for you without a person checking. A made-up product feature, the wrong price or a promise nobody can keep in an email from your domain becomes your problem, not the AI\'s. So our rules are simple:\n• **Drafts, not sends.** AI drafts follow-ups and recaps; the rep edits and sends them. Fully automated messages are limited to templates your team approved.\n• **Facts come from your records:** the CRM, the price book and approved product content. AI does not quote prices, discounts or terms that are not on the deal.\n• **No pretending.** Automated messages do not pretend to be personally written when they are not, and AI agents say they are AI.\n• **Every AI output is logged** against the deal so your team can check what it said.',
        'For the software side, see [AI sales assistant](/products/ai-sales-crm/ai-sales-assistant) and [AI sales automation software](/products/ai-sales-crm/ai-sales-automation-software). For how AI agents compare with fixed workflow steps, see [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).',
      ],
    },

    // ========== READINESS ==========
    {
      type: 'text',
      eyebrow: 'Are you ready?',
      tone: 'secondary',
      heading: 'Is Your Sales Process Ready to Automate? Five Questions',
      content: [
        'Automating a fuzzy pipeline makes the wrong things happen faster. We ask these questions in the audit, in this order, before recommending anything.',
        'If you are still choosing a CRM or sales tools, our [AI strategy and advisory](/services/ai-strategy-advisory) work covers tool choice and process design before anything is built.',
      ],
      figure: fig(
        'readiness-questions',
        'Five questions before automating sales: if pipeline stages mean different things to different reps, write exit criteria first; if the CRM is out of date or half filled in, fix the data first because automation repeats bad data; if quotes and discounts go out without approval, agree approval limits in writing; if you close only a few deals a month, use CRM tasks and templates; and if you plan automated cold email or LinkedIn outreach, check consent, sending limits and platform terms first.',
        1321
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How We Build Sales Automation: Six Phases, Each With a Gate',
      content: [
        'Sales automation follows the same published process as all our work, from audit to production. Two things matter most here. Before building, we sit with your sales lead and best reps to write down stages, exit criteria, approval limits and exactly what may be sent automatically. And before go-live, we replay real past deals through the new workflows, including the awkward ones: deals that went backwards, multi-currency quotes, approvals nobody answered and prospects who replied halfway through a sequence.',
        'How long each phase takes depends on the number of teams, pipelines and connected systems, how much the CRM data needs fixing and how quickly access is given, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a sales automation project with the gate after each: discovery (pipeline, stages, deal data, rep time, handoffs and where deals stall), strategy and design (exit criteria, tasks, approvals, templates, handoff and what is sent automatically, approved by the sales lead), development (workflows, quotes and handoffs built in your CRM and accounts), testing on real past deals, edge cases, stop rules and approval paths (reps sign off), deployment one team, stage or workflow at a time, and monitoring of stalled deals, cycle time, approvals, replies and opt-outs.',
        1163
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for Your Sales Team',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We map the pipeline and stages, read a sample of won and lost deals, see where reps spend time and where deals stall, and record current cycle time and win rates',
            'Agreement on the first workflow and how success is measured',
          ],
        },
        {
          title: '2. Strategy and design',
          columns: [
            'We define exit criteria, tasks, approval limits, the price book, templates, the handoff checklist and what may be sent automatically',
            'Your sales lead approves the rules and messages in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build workflows, quotes, approvals and handoffs in your CRM and accounts your business owns',
            'Workflows run correctly on test deals',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Past deals replayed, plus edge cases: stages skipped, deals reopened, approvals unanswered, replies mid-sequence, other currencies',
            'Reps and managers sign off',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Live one team, stage or workflow at a time, with reps briefed on what changed and how to override it',
            'A named owner for the rules and working alerts',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review stalled deals, cycle time, approval times, handoff gaps, replies and opt-outs. Scope and terms are agreed per project',
            'Regular review and the next workflow',
          ],
        },
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'paper',
      heading: 'After Launch: How to Tell If Sales Automation Is Working',
      content: [
        'Products, prices, territories and people change, and each change touches the workflows. These are the measures we review with clients, against your own figures from before launch:',
        '• **Time to follow up:** from meeting end to recap sent, and from enquiry to first meeting.\n• **Stalled deals:** open deals with no activity, by stage and owner.\n• **Cycle time by stage:** where deals wait longest, including waiting for approvals.\n• **Quote accuracy:** quotes corrected after sending, and discounts outside policy.\n• **Handoff quality:** won deals missing handoff information, and time from signature to kickoff and first invoice.\n• **Renewals:** renewals raised on time, and renewals lost without a conversation.\n• **Messages:** replies, opt-outs, bounces and spam complaints on automated emails.',
        'Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. You pay your CRM, e-signature, email and workflow tool providers directly.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three Common Sales Automation Mistakes and How to Avoid Them',
      subheading: 'These are the reasons sales automation backfires, and reps quietly go back to their own spreadsheets.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Automating a fuzzy pipeline',
          columns: [
            'Stages mean different things, tasks fire at the wrong time and the forecast is wrong',
            'Exit criteria for every stage and required fields before a deal can move',
          ],
        },
        {
          title: 'Sequences that never stop',
          columns: [
            'Prospects are chased after replying or buying; complaints damage your email reputation',
            'Stop on reply, meeting, purchase or opt-out; volume limits; reps approve first emails',
          ],
        },
        {
          title: 'Dropping the ball after the win',
          columns: [
            'Onboarding and invoicing start late, and the customer repeats everything',
            'Closed-won starts a handoff with a checklist, an owner and the deal context',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common sales automation mistakes: automating a fuzzy pipeline, avoided with exit criteria for every stage and required fields before a deal can move; sequences that never stop, avoided by stopping on reply, meeting, purchase or opt-out, limiting volume and having reps approve first emails; and dropping the ball after the win, avoided by starting a handoff with a checklist, an owner and the deal context when a deal closes.',
        977
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Sales Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one project is meeting follow-up and stage tasks in a single HubSpot pipeline, and another is quotes, multi-level approvals and an ERP handoff across several teams and currencies. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. CRM, quoting, e-signature and workflow subscriptions are paid by you directly to each provider, so there is no per-seat or per-deal mark-up.',
        'What moves the cost:',
        '• **Pipelines and teams.** Each pipeline, region or team with its own stages and rules adds design and testing.\n• **Quotes and approvals.** Price books, bundles, currencies and multi-level approvals add logic and edge cases.\n• **Connected systems.** ERP, finance, e-signature, project and product-usage systems each add connections.\n• **CRM data.** Workflows built on incomplete or duplicated records need a clean-up first.\n• **AI drafting.** Meeting briefs, recaps and follow-up drafts need approved content, review rules and testing.\n• **Automated email.** Sending at volume needs domain set-up, stop rules and monitoring.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at your pipeline, CRM and handoffs, tell you what to automate first and what to leave alone, and give you a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'secondary',
      heading: 'Ways to Work With Us on Sales Automation',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of your pipeline, CRM, quoting and handoffs, with a plain answer on what to automate first',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Pipeline clean-up',
          columns: [
            'Stages, exit criteria, required fields, approval limits and a price book set up properly, ready for automation',
            'CRMs that grew without a plan',
          ],
        },
        {
          title: 'Single sales workflow',
          columns: [
            'One workflow automated end to end, such as meeting follow-up or quote approvals',
            'Teams that want proof before going further',
          ],
        },
        {
          title: 'Sales automation programme',
          columns: [
            'Follow-up, stage tasks, quotes, approvals, handoff and renewals on one set of rules, connected to finance and delivery',
            'Growing sales teams with several pipelines or regions',
          ],
        },
        {
          title: 'Ongoing improvement',
          columns: [
            'Regular review of the measures above, with workflow changes as products, prices and territories change',
            'Teams whose offers or structure change often',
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
        'We would rather say no early than automate a sales process your team does not trust. We are probably not the right partner if:',
        '• **You want high-volume cold outreach to bought lists.** We do not run mass cold email or LinkedIn automation.\n• **You want AI to sell without a person.** Every relationship we automate around has a rep who owns it.\n• **You close only a few deals a month.** Your CRM\'s tasks and templates are enough, and we will say so.\n• **You need a CRM chosen and migrated.** We build in the CRM you have; we do not run CRM migrations.\n• **You need sales training or outsourced reps.** We automate the process around your team; we do not sell for you.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'CRM Built-Ins, a Sales Engagement Tool, a RevOps Hire or Clickmasters',
      subheading: 'Four common routes to a more automated sales process, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Switch on your CRM\'s built-ins',
          columns: [
            'Workflows, sequences, quotes and tasks already paid for',
            'Someone still has to design stages, approval rules and handoffs, and connecting finance and delivery is left to you',
          ],
        },
        {
          title: 'Buy a sales engagement or AI sales tool',
          columns: [
            'Strong at sequences, call recording and drafting',
            'Another place for data to live; quotes, approvals and the handoff after the win are usually outside it',
          ],
        },
        {
          title: 'Hire a RevOps or sales ops person',
          columns: [
            'Someone inside who owns the CRM and the process day to day',
            'Slow to hire, and one person may not have the integration and AI skills the build needs',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Stages, quotes, approvals, handoffs, AI and connections designed together, on tools you own',
            'Costs more up front than switching on a feature. Needs time from your sales lead to agree rules and test',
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
        '• **Sales automation by CRM:** HubSpot and Salesforce.\n• **AI sales software:** [AI sales CRM](/products/ai-sales-crm), [AI sales automation software](/products/ai-sales-crm/ai-sales-automation-software), [AI sales assistant](/products/ai-sales-crm/ai-sales-assistant) and [AI lead management software](/products/ai-sales-crm/ai-lead-management-software).\n• **Before and after the deal:** [lead generation automation](/solutions/lead-generation-automation), [CRM automation](/solutions/crm-automation), [appointment booking automation](/solutions/appointment-booking-automation), [document automation](/solutions/document-automation), [invoice automation](/solutions/invoice-automation) and [marketing automation](/solutions/marketing-automation).\n• **The wider service:** [business growth automation](/services/business-growth-automation) and [AI lead generation](/services/ai-lead-generation).\n• **Platforms and guides:** [HubSpot automation](/platforms/hubspot-automation-services), [GoHighLevel automation](/platforms/gohighlevel-automation-services), [n8n automation](/platforms/n8n-automation-services), [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make), [sales automation vs marketing automation](/blog/sales-automation-vs-marketing-automation), [AI sales call quality assurance](/blog/ai-sales-call-quality-assurance) and [AI meeting action item tracking](/blog/ai-meeting-action-item-tracking).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Sales Automation FAQs',
      items: [
        {
          title: 'What is sales automation?',
          description:
            'Sales automation uses CRM workflows, integrations and AI to handle the repetitive work around a deal without a rep doing each step by hand. It covers meeting prep and follow-up, the next task at each stage, quotes and discount approvals, handing won deals to onboarding and finance, renewal reminders and pipeline reporting, while reps keep ownership of every relationship.',
        },
        {
          title: 'What parts of the sales process should be automated?',
          description:
            'Automate the work between conversations: meeting briefs and recaps, stage tasks, required fields, quotes from the price book, approval routing, handoff after a win, renewal reminders and reports. Keep people on discovery, negotiation, pricing decisions, anything sent to a prospect for the first time, and every judgment about a relationship.',
        },
        {
          title: 'How is sales automation different from CRM automation and lead generation?',
          description:
            'Lead generation automation captures, qualifies and routes new leads. CRM automation keeps records, owners and activity accurate. Sales automation starts once a lead is worth a conversation and runs to the signed deal, the handoff and the renewal. Most businesses need all three working on the same CRM, and we design them together.',
        },
        {
          title: 'Can you build sales automation in our existing CRM?',
          description:
            'Usually, yes. We build in HubSpot, Salesforce, Pipedrive, Zoho CRM and GoHighLevel, using their own workflows, sequences, quotes and approvals first, and connect e-signature, finance, ERP and project tools with Zapier, Make, n8n or an API where the CRM cannot reach. Some features depend on your plan, which we check in the audit.',
        },
        {
          title: 'Do we need to fix our pipeline before automating it?',
          description:
            'Usually, a little. If stages mean different things to different reps, automation fires tasks at the wrong time and the forecast stays wrong. We write exit criteria for each stage, the fields required to move on and the approval limits first. It is often the quickest win of the project.',
        },
        {
          title: 'How do discount and quote approvals work?',
          description:
            'Quotes are built from one price book. When a discount, payment term or contract change goes beyond a rep\'s limit, the request goes to the right approver with the deal size, margin and reason, and the decision and reason are written back to the deal. Unanswered requests are escalated, so deals do not wait on an inbox.',
        },
        {
          title: 'What happens when a deal is marked closed-won?',
          description:
            'The win starts the handoff: the onboarding project, kickoff tasks, customer record and first invoice are created with everything that was sold and promised, and each step has an owner. Required handoff fields are checked before the deal can close, so delivery and finance never start from a blank page.',
        },
        {
          title: 'Will automated follow-up emails hurt our deliverability?',
          description:
            'They can, if they are sent at volume to people who did not ask for them. Gmail, Yahoo and Outlook require authenticated sending and low complaint rates, and bulk senders need one-click unsubscribe. We authenticate your domain, keep automated emails to active conversations, stop them on reply or opt-out, and watch bounces and complaints.',
        },
        {
          title: 'Can you automate LinkedIn outreach?',
          description:
            'No. LinkedIn\'s User Agreement prohibits bots and unauthorised automated methods for adding contacts, sending messages and scraping, and accounts that break it risk restriction. We can create tasks and reminders for reps to engage on LinkedIn themselves, and record what happened in the CRM.',
        },
        {
          title: 'Can AI write and send our sales emails?',
          description:
            'AI can draft meeting recaps, follow-ups and briefs from your CRM and approved content, and reps edit and send them. We do not let AI send unreviewed messages to prospects or quote prices and terms that are not on the deal. Fully automated messages are limited to templates your team has approved.',
        },
        {
          title: 'How much does sales automation cost?',
          description:
            'It depends on the number of pipelines and teams, quoting and approval complexity, connected systems, the state of your CRM data, AI drafting and automated email. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit, and CRM and tool subscriptions are paid by you directly.',
        },
        {
          title: 'How long does a sales automation project take?',
          description:
            'It depends on the number of pipelines, teams and connected systems, how much CRM data needs fixing and how quickly approvals and access are given. Meeting follow-up in one pipeline is much quicker than quotes, multi-level approvals and an ERP handoff across regions. We go live one workflow or team at a time, and the timeline is agreed in your proposal.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Out Where Your Deals Are Waiting on Admin',
      subheading:
        'Book a free automation audit. We look at your pipeline, CRM, quoting and handoffs, find where reps lose selling time and deals stall, then send back what to automate first, where a person must stay in the loop, and a scoped proposal. If automation is not worth it yet, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};

/** /solutions/sales-automation: hub entry for the /solutions cards, sitemap and metadata; the page renders `pillar`. */
export const salesAutomation: SolutionPageContent = {
  url: '/solutions/sales-automation',
  titleTag: TITLE,
  metaDescription: DESCRIPTION,
  primaryKeyword: 'sales automation',
  sections: {},
  relatedSolutions: [
    { slug: 'crm-automation', title: 'CRM Automation', description: 'Keep contacts, deals, owners and activity accurate without re-keying, and follow up on time.' },
    { slug: 'lead-generation-automation', title: 'Lead Generation Automation', description: 'Capture, qualify and route new leads so the right rep follows up while interest is high.' },
    { slug: 'document-automation', title: 'Document Automation', description: 'Draft proposals, quotes and contracts from approved templates, sign them and file them.' },
  ],
  page: { schema: { name: 'Sales Automation', serviceType: 'Sales Automation' }, blocks: [] },
  pillar,
};
