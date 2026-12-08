// content/Industries/ecommerce.ts
// Industry page: /industries/ai-automation-for-ecommerce (route app/industries/[slug]/page.tsx, pillar template).
// Primary keyword: "AI automation for ecommerce", with "ai automation for ecommerce businesses",
// "ecommerce business automation", "automation for online stores", "ecommerce operations automation" and
// "ecommerce back office automation". The product hub /products/ai-ecommerce-automation owns "AI e-commerce
// automation", "ecommerce automation", "Shopify automation" and "ecommerce automation agency", and its five
// children own software, order processing, inventory, recommendations and shopping assistant terms. Link to them,
// do not target them. The /solutions/*/for-ecommerce pages are noindexed. See seo-content/ecommerce-industry-seo/05.
// Source package: seo-content/ecommerce-industry-seo/. Diagrams: scripts/content-images/pages/ecommerce-industry.mjs
// Scope rules shared with the product hub: real-time stock sync, WMS, automatic purchase orders, carrier
// integrations, label buying and payment processing are NOT presented as things we build; they stay with
// dedicated apps, and we automate the alerts, messages and hand-offs around them.
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results,
// partner status or certifications. Laws and platform facts are dated and sourced in file 06; re-check them.
import { ServiceContent } from '../type';

const IMG = '/images/industries/ai-automation-for-ecommerce';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const ecommerce: ServiceContent = {
  slug: 'ecommerce',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'AI Automation for E-commerce Businesses | Clickmasters',
  metaDescription:
    'AI automation for e-commerce businesses: where store work piles up, what to automate first, the seller rules to build in, and how it fits your store stack.',
  keywords:
    'ai automation for ecommerce, ai automation for ecommerce businesses, ecommerce business automation, automation for online stores, ecommerce operations automation, ecommerce back office automation, online retail automation, automation for online retailers',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Automation for E-commerce: What Online Stores Should Automate First',
      subheading:
        'Every order an online store takes creates work after the sale: questions about delivery, address changes, delays, returns, refunds, reviews, listings to update and money to reconcile. Most of it repeats, and most of it grows with sales. We help e-commerce businesses find where that work piles up, automate the repetitive parts inside the store and tools they already use, and keep the decisions that cost money with a person.',
      stats: [
        { label: 'ORDERS', value: 'Checks, delays and updates handled in order' },
        { label: 'CUSTOMERS', value: 'Order questions answered from real data' },
        { label: 'RETURNS', value: 'Requests, refunds and follow-ups tracked' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See AI E-commerce Automation', link: '/products/ai-ecommerce-automation' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Automation for E-commerce Businesses at a Glance',
      content: [
        '• **What it covers:** the work around each order (checks, delay notices, order questions, returns and refunds) plus catalogue upkeep, review requests, lifecycle email and store reporting.\n• **Who it suits:** online stores from founder-led shops to multichannel and wholesale sellers whose team spends its days answering the same questions and copying data between apps.\n• **Where we usually start:** the questions customers ask most, usually "where is my order?", and the manual checks that hold orders up.\n• **What stays with a person:** refunds outside policy, fraud decisions, pricing, supplier commitments and anything a customer is upset about.\n• **How it fits:** built in your store, help desk, email platform and automation tools. For the software side of the same work, see [AI e-commerce automation](/products/ai-ecommerce-automation); to talk about your store, start with the [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHERE THE WORK PILES UP ==========
    {
      type: 'text',
      eyebrow: 'Where the work is',
      tone: 'paper',
      heading: 'Where the Work Piles Up in an Online Store',
      content: [
        'A store owner usually feels the problem as "too many tickets" or "not enough hours". Looked at closely, the work sits in two places: along the order itself, and in the jobs that surround every order.',
        '• **Along the order.** Orders arrive with problems: a missing house number, a gift note, a fraud flag, an item that sold out between checkout and packing. Someone checks them, fixes them, and tells the customer. When the parcel is late, someone notices and writes to the customer. After delivery, someone handles the return.\n• **Around the order.** Customers ask the same questions in email, chat and social messages. Listings need descriptions, attributes and compliance details. Review requests, back-in-stock messages and win-back emails need to go out on time. Finance needs payouts, refunds and fees matched to orders.',
        'The common thread is that this work grows with sales, not with team size. A store that doubles its orders doubles its "where is my order?" emails. Automation is how lean e-commerce teams break that link without making customers feel they are talking to a machine.',
      ],
      figure: fig(
        'store-anatomy',
        'Where work piles up in an online store. Along the order: the order is placed; checks look at address, fraud flags and stock; the order is picked and shipped; delivery is tracked and delays are told to the customer; and after delivery come returns, refunds and reviews. Around the order: the same customer questions arrive in email, chat and social messages; returns are requested, approved and refunded; listings need descriptions, attributes and safety details; marketing sends review requests, back-in-stock and lifecycle emails; and finance matches payouts, refunds and fees to orders.',
        1269,
        'The two places store work collects. Automation helps most where the same step repeats on every order.'
      ),
    },

    // ========== WHAT WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'What we automate',
      tone: 'secondary',
      heading: 'What We Automate for Online Stores',
      subheading:
        'Starting points, not packages. Each one is scoped to your store platform, tools and policies during the audit.',
      items: [
        {
          title: 'Order Questions',
          description:
            'Answers to "where is my order?", delivery and policy questions drawn from live order and tracking data, with a clear hand-off to your team for anything unusual.',
          icon: 'MessageSquare',
          link: '/solutions/customer-support-automation',
        },
        {
          title: 'Order Checks and Exceptions',
          description:
            'Orders with missing details, risk flags, notes or out-of-stock items tagged and routed to the right person before they reach the packing queue.',
          icon: 'ShoppingCart',
          link: '/products/ai-ecommerce-automation/ai-order-processing-automation',
        },
        {
          title: 'Delay Notices',
          description:
            'Late or held orders spotted from fulfilment and tracking data, and customers told with a revised date and the choice to cancel, as US mail order rules require.',
          icon: 'CalendarCheck',
        },
        {
          title: 'Returns and Refunds',
          description:
            'Return requests checked against your policy, routed to approval where needed, and refund and restock steps tracked so nothing waits in an inbox.',
          icon: 'Receipt',
        },
        {
          title: 'Catalogue Upkeep',
          description:
            'Product descriptions, attributes and listing details drafted by AI for a person to review, with checks for missing information before a product goes live.',
          icon: 'FileText',
        },
        {
          title: 'Reviews and Lifecycle Email',
          description:
            'Review requests, back-in-stock, post-purchase and win-back messages triggered by real order events, within consent and email sending rules.',
          icon: 'Megaphone',
          link: '/solutions/marketing-automation',
        },
      ],
    },

    // ========== BY STORE STAGE ==========
    {
      type: 'grid',
      eyebrow: 'By store stage',
      tone: 'paper',
      heading: 'E-commerce Automation Examples by Store Stage',
      subheading:
        'What to automate depends less on what you sell than on how the business runs today. These are the patterns we see most often.',
      columns: ['Store stage', 'Where the time goes', 'Automate first', 'Keep with a person'],
      items: [
        {
          title: 'Founder-led store',
          columns: [
            'The founder answers every email, checks every odd order and posts every listing',
            'Order questions from tracking data, and a daily list of orders that need a look',
            'Refunds, supplier calls and anything to do with pricing',
          ],
        },
        {
          title: 'Growing team',
          columns: [
            'A small support team answering the same questions; returns handled by email',
            'Help desk rules, order look-ups in replies, a return request form with policy checks',
            'Exceptions, angry customers and refunds outside policy',
          ],
        },
        {
          title: 'Multichannel seller',
          columns: [
            'Orders and messages from the store and marketplaces in different places; listings kept in several tools',
            'One queue for messages, listing checks before publishing, and reports that combine channels',
            'Marketplace account health issues and disputes',
          ],
        },
        {
          title: 'B2B and wholesale',
          columns: [
            'Quotes, trade accounts, purchase orders by email and invoices on terms',
            'Order intake from emailed purchase orders into drafts, account approvals and invoice reminders',
            'Credit limits, special pricing and large-account relationships',
          ],
        },
        {
          title: 'Seasonal peaks',
          columns: [
            'Ticket backlogs, late parcels and returns waves after big sale periods',
            'Delay notices, order look-ups and return requests, tested well before the peak',
            'Decisions about compensation, goodwill gestures and stock allocation',
          ],
        },
      ],
    },

    // ========== WHAT TO AUTOMATE FIRST ==========
    {
      type: 'text',
      eyebrow: 'Choosing where to start',
      tone: 'ink',
      heading: 'What to Automate First: Follow the Questions and the Copying',
      content: [
        'The best first automation in most stores is not the most impressive one. It is the step your team repeats most often, with clear rules and data that already exists in your systems. We look for six signals in the audit.',
        '• **Repeated questions.** If a large share of tickets ask where an order is, when it will arrive or how to return something, answering from real order data is usually the first win.\n• **Manual order checks.** If someone opens every order to look for missing details, notes or risk flags, rules can sort them so a person only sees the ones that need judgement.\n• **Copying between systems.** Order details typed into a spreadsheet, refunds copied into accounting, listings pasted into marketplaces: each copy is a chance to get it wrong.\n• **Follow-ups that slip.** Review requests, back-in-stock messages and delay notices that go out late or not at all.\n• **Peak-season backlogs.** Work that is manageable most of the year but breaks during sale periods.\n• **Returns by email.** Back-and-forth messages to work out whether a return is allowed and what happens next.',
        'Where several signals point to the same process, that is where we start. If your store data is not ready, for example tracking numbers that never reach the store, we fix that first, because automation built on missing data only answers faster with the wrong information.',
      ],
      figure: fig(
        'first-automation',
        'Six signals for choosing what to automate first in an online store. Repeated questions such as where is my order suggest answering from real order data. Manual order checks suggest rules that sort orders so a person only sees exceptions. Copying between systems suggests connecting the store to the spreadsheet, accounting or marketplace tool. Follow-ups that slip suggest triggered review, back-in-stock and delay messages. Peak-season backlogs suggest automations tested before the peak. Returns handled by email suggest a return request form checked against policy.',
        1269,
        'Score your store against these six. Where several point to the same process, start there.'
      ),
    },

    // ========== ORDER QUESTIONS ==========
    {
      type: 'text',
      eyebrow: 'Customer questions',
      tone: 'paper',
      heading: 'Answering "Where Is My Order?" Without Making Customers Wait',
      content: [
        '"Where is my order?" is the question that fills most e-commerce inboxes. It is also one of the easiest to answer well, because the answer already exists: the order status in your store and the tracking events from the carrier. The work is in connecting them and deciding what happens when the answer is not simple.',
        '• **Answer from data, not from a script.** The reply pulls the customer\'s actual order, shipping status and tracking link, in email, chat or your help desk.\n• **Know when not to answer.** A parcel stuck for days, a delivered-but-not-received claim or a second complaint goes to a person with the history attached.\n• **Say it before they ask.** A short update when an order ships or is held often prevents the ticket altogether.\n• **Use AI where it reads, not where it decides.** AI can understand a free-text message and draft a reply. Refunds, replacements and compensation stay with your team, under your policy.',
        'Help desks and AI agents bill in different ways. Gorgias, for example, counts a billable ticket whenever a message is sent from the help desk, and its AI Agent interactions are billed as well, so an automated answer is not free. We estimate that cost with you before switching anything on. For the support side in depth, see [customer support automation](/solutions/customer-support-automation) and [AI chatbots](/solutions/ai-chatbots).',
      ],
    },

    // ========== DELAYS AND THE MAIL ORDER RULE ==========
    {
      type: 'text',
      eyebrow: 'Orders and delays',
      tone: 'secondary',
      heading: 'Late Orders and Delay Notices: Automating What the Rules Require',
      content: [
        'Delays are where automation protects both customers and the business. In the United States, the FTC\'s Mail, Internet, or Telephone Order Merchandise Rule applies to most goods ordered online. Sellers need a reasonable basis to ship within the time they state, or within 30 days if they state none. If they cannot, they must tell the customer before that time passes, give a revised date or say none is known, and offer the choice to cancel for a prompt refund. If neither shipping nor a notice happens in time, the order must be cancelled and refunded.',
        'That is a process most stores run by memory, and it breaks at peak. We build it as a rule:',
        '• **Spot the late order.** Orders not fulfilled by the promised date, or held for stock, are flagged from store and fulfilment data each day.\n• **Send the notice.** The customer gets a clear message with the reason, the new date and a way to cancel, worded with your team.\n• **Handle the answer.** Cancellations trigger a refund request for approval; silence is handled the way the rule says, not the way that is convenient.\n• **Keep the record.** Each notice and reply is logged against the order.',
        'Other markets have their own rules on delivery and cancellation. We build to the policies you set with your advisers; we do not give legal advice.',
      ],
    },

    // ========== RETURNS ==========
    {
      type: 'text',
      eyebrow: 'Returns and refunds',
      tone: 'ink',
      heading: 'Returns and Refunds: Policy Checks, Approvals and the EU Withdrawal Button',
      content: [
        'Returns are a process with a lot of steps and a lot of waiting: is the item eligible, which reason was given, does it need a label, has it arrived, is it in a condition to restock, and has the refund gone through. Automation helps most by keeping every return moving and visible.',
        '• **Request.** A return form or portal asks for the order and reason, and checks the request against your window and exclusions.\n• **Approve.** Straightforward returns are approved by rule; exceptions, high-value items and repeat returners go to a person.\n• **Track.** Labels come from your returns or shipping app. We track the parcel and remind the customer if it has not been sent.\n• **Refund and restock.** When the item is received and checked, the refund and restock steps are triggered and recorded, and finance sees the same record.',
        'For sales to consumers in the EU, the Consumer Rights Directive gives a 14-day right to withdraw from most distance contracts. Since 19 June 2026, traders selling online must also offer an easy-to-find withdrawal function, labelled "withdraw from contract here" or something equally clear, followed by a confirmation step and an acknowledgement on a durable medium. The UK has its own 14-day cancellation rules. Your store platform or returns app may already provide the button; we check it is there and connect what happens after it is pressed.',
      ],
    },

    // ========== CATALOGUE ==========
    {
      type: 'text',
      eyebrow: 'Catalogue and listings',
      tone: 'paper',
      heading: 'Catalogue Upkeep: AI Drafts, Missing-Information Checks and Listing Rules',
      content: [
        'A growing catalogue creates its own backlog: new products waiting for descriptions, attributes filled in differently by different people, and marketplace listings that drift from the store. AI is genuinely useful here, as a drafter, not a publisher.',
        '• **Drafts from your data.** AI writes descriptions, titles and attribute suggestions from supplier sheets and your own product fields, in your tone, for a person to review.\n• **Gap checks before publishing.** A product cannot go live without the fields you require: images, dimensions, materials, care or safety details.\n• **Listing rules.** For products offered to consumers in the EU, the General Product Safety Regulation has applied since 13 December 2024. Online offers must show the manufacturer\'s name and contact details, a responsible person in the EU where the manufacturer is outside it, product identifiers and a picture, and warnings or safety information where needed. Checks for those fields are easy to automate and easy to forget by hand.\n• **Accessible content.** The European Accessibility Act has applied to e-commerce services since 28 June 2025, with an exemption for micro-enterprises providing services. Alt text and clear product information are part of that, and AI drafts of them still need a person to check them.',
        'For stock records and inventory software, see [AI inventory management software](/products/ai-ecommerce-automation/ai-inventory-management-software). Live stock sync between channels is usually best left to a dedicated app; we automate the alerts and checks around it.',
      ],
    },

    // ========== REVIEWS AND EMAIL ==========
    {
      type: 'text',
      eyebrow: 'Reviews and lifecycle email',
      tone: 'secondary',
      heading: 'Reviews, Cart Recovery and Lifecycle Email Within the Rules',
      content: [
        'Review requests, abandoned-cart emails, back-in-stock alerts and post-purchase messages are some of the most automated work in e-commerce. They are also where the rules have tightened.',
        '• **Reviews.** The FTC\'s rule on consumer reviews and testimonials took effect on 21 October 2024. It bans fake reviews, including ones that misrepresent who wrote them, buying reviews that are conditioned on being positive or negative, and suppressing negative reviews. In the UK, fake reviews and hidden incentivised reviews became banned practices under the Digital Markets, Competition and Consumers Act on 6 April 2025, and businesses that publish reviews must take reasonable steps to prevent and remove them. We automate requests to genuine buyers after delivery, never the reviews themselves, and never filter requests to happy customers only.\n• **Cart recovery.** Baymard Institute puts the average documented cart abandonment rate at about 70%, an unweighted average of 50 studies from 2006 to 2025. Many of those shoppers were only browsing, so a recovery sequence is worth having but is not a cure for checkout problems such as unexpected costs.\n• **Email rules.** Since February 2024, Gmail and Yahoo require bulk senders to authenticate their mail, offer one-click unsubscribe and keep spam complaints low. Consent rules such as CAN-SPAM in the US and PECR in the UK decide who you may email at all.\n• **Cost basis.** Email platforms such as Klaviyo price paid plans by active profiles, so a list full of people who never engage costs money as well as deliverability.',
        'For the marketing side in depth, see [marketing automation](/solutions/marketing-automation).',
      ],
    },

    // ========== TOOLS ==========
    {
      type: 'grid',
      eyebrow: 'Your store stack',
      tone: 'paper',
      heading: 'E-commerce Automation Tools: What Each Is Good For',
      subheading:
        'Most stores already pay for tools that can automate part of this work. We use what you have before adding anything. Checked December 2026.',
      columns: ['Tool', 'Good for', 'Watch out for'],
      items: [
        {
          title: 'Shopify Flow',
          columns: [
            'Tagging, routing and alerting on orders, customers and products inside Shopify',
            'Free on Basic, Grow, Advanced and Plus. Sending HTTP requests needs Grow or above',
          ],
        },
        {
          title: 'Shopify Functions',
          columns: [
            'Custom discount, cart and checkout logic',
            'Shopify Scripts stopped running on 30 June 2026. Custom apps using Functions need Shopify Plus; other plans use public apps',
          ],
        },
        {
          title: 'WooCommerce and BigCommerce',
          columns: [
            'Webhooks and APIs for order, customer and product events',
            'Plugins and apps overlap; each one adds its own data and failure points',
          ],
        },
        {
          title: 'Help desks such as Gorgias or Zendesk',
          columns: [
            'Rules, macros, order look-ups in replies and AI agents',
            'Billing by ticket or by AI interaction, so automated answers have a cost',
          ],
        },
        {
          title: 'Email and SMS platforms such as Klaviyo',
          columns: [
            'Flows triggered by orders, browsing and stock events',
            'Priced by active profiles; consent and sending rules apply',
          ],
        },
        {
          title: 'Zapier, Make or n8n',
          columns: [
            'Joining tools that have no built-in connection, with retries and logs',
            'Each bills on its own basis, and every call counts against store API limits',
          ],
        },
      ],
    },

    // ========== PAYMENTS AND DATA ==========
    {
      type: 'text',
      eyebrow: 'Payments, data and security',
      tone: 'ink',
      heading: 'Payments, Customer Data and Security in Store Automation',
      content: [
        'Store automation touches personal data on every order, and some of it touches payments. A few rules keep that safe.',
        '• **No card data in automations.** Payments stay with your payment provider. Automations work with order and payment status, never card numbers.\n• **Payment page scripts.** Under PCI DSS version 4, requirements for managing and monitoring scripts on payment pages took effect on 31 March 2025. If your checkout is hosted by your platform, most of this sits with them. If you run your own payment page, any script we add needs to be on your approved list.\n• **Narrow access.** Each connection uses its own token or app with only the permissions it needs, and staff and agencies who leave lose access.\n• **Less personal data in messages.** Internal alerts carry an order number and a link, not the customer\'s address and phone number.\n• **Privacy rules.** Customer data in automations follows the same privacy rules as the rest of your store, including GDPR for customers in the EU and UK.',
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'secondary',
      heading: 'Example: A Homewares Store Getting Ready for Its Busiest Quarter',
      content: [
        'An illustration, not a client case. A homewares store sells on Shopify to customers in the US and the EU, with a support team of three. Last year\'s peak season left a backlog of order emails, a supplier delay that nobody told customers about until they complained, and returns handled in a shared inbox.',
        '• **Audit.** Most tickets in the busiest weeks were order-status questions. Tracking numbers from one warehouse reached the store a day late, so answers were wrong even when someone looked them up.\n• **Fix the data.** The warehouse connection is changed so tracking reaches the store when the parcel is labelled.\n• **Answer order questions.** The help desk replies to order-status questions with the live status and tracking link, and passes anything unusual to the team with the order attached.\n• **Delay notices.** Each morning, orders past their promised ship date are listed. US customers receive a notice with a revised date and the option to cancel; cancellations go to the team for a refund.\n• **Returns.** A return form checks the window and exclusions. EU customers reach it through the store\'s withdrawal function. Approved returns get a label from the returns app; refunds are released when the item is checked in.\n• **Test before the peak.** Every automation runs on past orders and test orders weeks before the sale period, and a person can switch each one off.',
        'The team still handles the hard conversations. What changes is that the routine ones arrive already answered, and the late orders are found by a rule instead of by an angry email.',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How We Automate an Online Store: Six Phases, Each With a Gate',
      content: [
        'Every project follows the same six phases. Each one ends with a gate you sign off before the next begins, and nothing goes live in your store without your approval. Timelines are agreed in the proposal, and we avoid switching on new automations during your peak trading weeks.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an e-commerce automation project with the gate after each: discovery reviews tickets, orders, returns and tools to find where work piles up (gate: first process agreed); design sets data sources, rules, messages, approvals and costs (gate: you approve the design and wording); build works in your store and tools in test mode (gate: runs on test orders); testing uses past orders, edge cases and failures (gate: your team signs off); launch switches on one process at a time, outside peak weeks (gate: named owner and alerts on); and monitoring tracks errors, hand-offs and complaints.',
        1127
      ),
    },

    // ========== MISTAKES ==========
    {
      type: 'text',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three E-commerce Automation Mistakes That Cost Customers',
      content: [
        'Most store automation problems we are asked to fix come from three habits. Each is easy to avoid at the start and painful to discover at peak.',
      ],
      figure: fig(
        'failure-modes',
        'Three common e-commerce automation mistakes: automating answers on top of missing or late order data, so customers get confident wrong answers, avoided by fixing tracking and order data first; letting automation make promises your policy does not allow, such as refunds or delivery dates, avoided by keeping money and commitments with a person and wording messages with your team; and switching on new automations just before or during a sale period, so failures hit at the worst time, avoided by testing on past orders weeks ahead and launching one process at a time.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What E-commerce Automation Costs',
      content: [
        'We do not publish fixed prices, because one store needs a single delay-notice rule and another needs order questions, returns and catalogue checks across several channels. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. You pay your store platform, apps and AI providers directly, with no mark-up from us.',
        'What moves the cost:',
        '• **Data quality.** Missing tracking, inconsistent product fields or orders split across channels need fixing first.\n• **Number of processes and channels.** One store and one help desk is simpler than a store, two marketplaces and a wholesale portal.\n• **AI steps.** Drafting replies and listings needs instructions, review steps and cost estimates.\n• **Approvals and policies.** Returns and refunds with many exceptions take longer to design.\n• **Support after launch.** Monitoring, changes for new policies and preparation before each peak.',
        'Running costs depend on your tools: help desk tickets or AI interactions, email profiles, automation platform usage and AI model usage. We estimate them as part of the design. The simplest way to find out is the [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'secondary',
      heading: 'When We Are Not the Right Fit for Your Store',
      content: [
        'We would rather say no early than take on work we are not the best choice for. We are probably not the right fit if:',
        '• **You need a new store, theme or replatforming.** We automate around your store; we do not design or migrate it.\n• **You need a warehouse, stock sync or shipping system.** Dedicated apps do those jobs better. We connect to them and automate the messages and alerts around them.\n• **You want AI to handle refunds, disputes or fraud decisions on its own.** Those stay with a person.\n• **You want reviews written or filtered.** We only automate genuine requests to real buyers.\n• **The job is one rule your platform already offers.** Shopify Flow templates or your help desk\'s built-in rules may be all you need.',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'paper',
      heading: 'Related E-commerce Solutions, Products and Platforms',
      content: [
        '• **E-commerce software:** [AI e-commerce automation](/products/ai-ecommerce-automation), [AI order processing automation](/products/ai-ecommerce-automation/ai-order-processing-automation), [AI shopping assistants](/products/ai-ecommerce-automation/ai-shopping-assistant) and [AI product recommendation software](/products/ai-ecommerce-automation/ai-product-recommendation-software).\n• **The jobs in depth:** [customer support automation](/solutions/customer-support-automation), [marketing automation](/solutions/marketing-automation), [invoice automation](/solutions/invoice-automation) and [reporting automation](/solutions/reporting-automation).\n• **Platforms we build on:** [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services), [n8n](/platforms/n8n-automation-services) and [Airtable](/platforms/airtable-automation-services).\n• **Connecting systems:** [data and integration services](/services/data-and-integration).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Automation for E-commerce FAQs',
      items: [
        {
          title: 'What is AI automation for e-commerce?',
          description:
            'It is the use of rules and AI to handle the repetitive work around online orders: answering order questions, checking orders, sending delay notices, handling returns, drafting listings and triggering follow-up messages. Rules do the exact work, such as looking up an order. AI reads free text and drafts, and a person makes the decisions that cost money.',
        },
        {
          title: 'What should an online store automate first?',
          description:
            'Usually the step your team repeats most, with clear rules and data that already exists. In many stores that is answering where an order is from live tracking data, followed by sorting orders that need a manual check. If the data behind those answers is missing or late, fixing it comes first.',
        },
        {
          title: 'Can AI answer customer questions for an online store?',
          description:
            'Yes, for questions that can be answered from your store data and policies, such as order status, delivery times and how to return something. Unusual cases, complaints and anything involving refunds or compensation should go to a person with the order history attached.',
        },
        {
          title: 'Do automated delay notices help with US mail order rules?',
          description:
            'They help you follow them consistently. The FTC rule requires a reasonable basis to ship on time, a notice before the promised time passes if you cannot, a revised date or a statement that none is known, and the option to cancel for a prompt refund. An automation finds late orders and sends the notice; your team handles the replies.',
        },
        {
          title: 'What changed for EU returns in 2026?',
          description:
            'Since 19 June 2026, traders selling online to EU consumers must offer an easy-to-find withdrawal function, labelled withdraw from contract here or something equally clear, with a confirmation step and an acknowledgement on a durable medium. It sits alongside the usual 14-day right to withdraw from most distance contracts.',
        },
        {
          title: 'Can you automate product descriptions?',
          description:
            'AI can draft descriptions, titles and attributes from supplier data and your product fields, and checks can stop a product going live with required information missing. A person should review drafts before they are published, especially safety, size and material details.',
        },
        {
          title: 'Can you automate review requests?',
          description:
            'Yes, as requests to genuine buyers after delivery. We do not write reviews, offer rewards conditioned on positive reviews or send requests only to happy customers. In the US the FTC rule on reviews took effect in October 2024, and in the UK fake and hidden incentivised reviews have been banned practices since April 2025.',
        },
        {
          title: 'Which store platforms do you work with?',
          description:
            'Mainly Shopify and WooCommerce stores, plus other platforms with a usable API, and the help desks, email platforms and apps around them, connecting tools through their built-in features, APIs and automation platforms such as Zapier, Make or n8n. We confirm what is possible on your plan during the audit.',
        },
        {
          title: 'Do you build inventory sync or shipping integrations?',
          description:
            'No. Live stock sync, warehouse systems, carrier integrations and label buying are better handled by dedicated apps. We connect to them and automate the alerts, messages and hand-offs around them, such as low-stock alerts or delay notices.',
        },
        {
          title: 'Is it safe to connect automation to our store?',
          description:
            'It can be, with care. Each connection uses its own token or app with only the permissions it needs, automations never handle card numbers, internal alerts carry an order number rather than personal details, and access is removed for people who leave.',
        },
        {
          title: 'How much does e-commerce automation cost?',
          description:
            'It depends on the state of your data, how many processes and channels are involved, AI steps, approvals and support after launch. We do not publish fixed prices; the free automation audit ends with a scoped proposal if there is a fit. You pay your platform, apps and AI providers directly.',
        },
        {
          title: 'When should we start before a peak season?',
          description:
            'Well before it. New automations should be built, tested on past orders and switched on one at a time during normal trading, so problems show up when volumes are low. We avoid launching new automations during your busiest weeks.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Where Your Store Loses the Most Time',
      subheading:
        'Book a free automation audit. We look at your tickets, orders, returns and tools, then tell you what to automate first, what to fix before automating, and what it will cost to run. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
