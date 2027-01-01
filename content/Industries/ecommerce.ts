// content/Industries/ecommerce.ts
// Industry page: /industries/ai-automation-for-ecommerce (route app/industries/[slug]/page.tsx, pillar template).
// Rewritten 8 Dec 2026; revised 11 Dec 2026 from an SEO brief (consolidated sections, clearer service offer,
// re-verified laws and platform facts). Package: content/seo-content/ecommerce-industry-seo.
// Primary keyword: "AI automation for ecommerce", with "AI automation for ecommerce businesses", "ecommerce
// automation services", "AI automation for online stores", "ecommerce workflow automation", "ecommerce operations
// automation" and "ecommerce business automation".
// Since the 11 Dec 2026 site audit this page also owns "AI ecommerce automation", "ecommerce automation",
// "AI for online stores" and "ecommerce automation agency" (they return the same results as the primary).
// NOT targeted here (owned elsewhere, linked instead): /products/ai-ecommerce-automation owns "AI product data and
// catalog automation", catalog enrichment and "Shopify automation"; its children own software, order processing, inventory, recommendations and shopping assistant terms;
// /solutions/customer-support-automation and /solutions/marketing-automation own support and marketing automation.
// The /solutions/*/for-ecommerce pages are noindexed and not linked.
// Scope rules shared with the product hub: real-time stock sync, WMS, automatic purchase orders, carrier
// integrations, label buying and payment processing are NOT presented as things we build; they stay with
// dedicated apps, and we automate the alerts, messages and hand-offs around them.
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results,
// partner status or certifications. Laws and platform facts re-verified on primary sources on 11 Dec 2026
// (file 06). Not stated (unverified): UK PECR fine levels after the Data (Use and Access) Act, the EU
// transposition deadline for the withdrawal function, exact webhook topic names, Flow "Run code" plan limits.
// 1 Jan 2027: assigned "AI customs automation for ecommerce businesses"; customs sections added, and the page now
// spells "ecommerce" without a hyphen throughout. Customs facts read 1 Jan 2027: CBP e-commerce FAQs (de minimis
// suspended, informal entry), European Commission (EUR 3 duty), 19 CFR 141.86 and 19 U.S.C. 1484 (Cornell LII), Shopify
// Help and WooCommerce developer docs. We prepare documents and data only: no customs brokerage, no entry filing, no
// duty calculation, and AI never has the final say on a code.
// Second pass, 1 Jan 2027: added who pays duty (DDP/DAP, Shopify Help), IOSS (European Commission, Nov 2026 notice), importing
// stock, returns from abroad and stock mismatch alerts. Stock sync itself stays with the inventory app (scope rule above).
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
  title: 'AI Automation for Ecommerce Businesses | Clickmasters',
  metaDescription:
    'AI automation for ecommerce: orders, customer support, returns, listings and customs paperwork automated in your store and tools, with people in charge.',
  keywords:
    'ai automation for ecommerce, ai customs automation for ecommerce businesses, ai automation for ecommerce businesses, ecommerce automation services, ai automation for online stores, ecommerce workflow automation, ecommerce operations automation, ecommerce business automation, automated returns management, woocommerce automation',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Automation for Ecommerce: Orders, Support and Store Operations',
      subheading:
        'We design, build, connect and maintain automation for online stores. Order checks, delivery updates, customer questions, returns, product listings, customs paperwork and follow-up emails run inside the store and tools you already use, such as Shopify, WooCommerce, your help desk and your email platform. Rules and integrations do the exact work, AI reads messages and drafts text, and refunds, pricing, fraud and complaints stay with your team. It starts with a free audit that shows what to automate first and what it will cost to run.',
      stats: [
        { label: 'ORDERS', value: 'Checks, delays and updates handled in order' },
        { label: 'CUSTOMERS', value: 'Order questions answered from real data' },
        { label: 'RETURNS', value: 'Requests, refunds and follow-ups tracked' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book Your Free Ecommerce Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See AI Ecommerce Automation', link: '/products/ai-ecommerce-automation' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Automation for Ecommerce Businesses at a Glance',
      content: [
        '• **What we offer:** ecommerce automation services, from the audit to design, build, integration and support after launch.\n• **What it covers:** order and fulfilment updates, customer questions, returns and refunds, catalogue upkeep, and review, back-in-stock and lifecycle email.\n• **If you ship abroad:** AI customs automation for ecommerce businesses prepares product codes, invoices and shipment data for a person or your broker to check.\n• **What it connects:** your store platform, help desk, email and SMS platform, accounting tool, marketplaces and spreadsheets, through their built-in features, APIs and webhooks.\n• **What stays with a person:** refunds outside policy, fraud decisions, pricing, supplier commitments, compensation and any customer who is upset.\n• **Where to start:** a [free automation audit](/free-automation-audit). For the software side of the same work, starting with your product data, see [AI product data and catalog automation](/products/ai-ecommerce-automation).',
      ],
    },

    // ========== WHERE THE WORK PILES UP ==========
    {
      type: 'text',
      eyebrow: 'Where the work is',
      tone: 'paper',
      heading: 'Where the Work Piles Up in an Online Store',
      content: [
        'A store owner usually feels the problem as "too many tickets" or "not enough hours". Looked at closely, the work sits in two places:',
        '• **Along the order.** Orders arrive with problems: a missing house number, a gift note, a fraud flag, an item that sold out between checkout and packing. Someone checks them, fixes them and tells the customer. When the parcel is late, someone notices and writes. After delivery, someone handles the return.\n• **Around the order.** Customers ask the same questions in email, chat and social messages. Listings need descriptions, attributes and safety details. Review requests and back-in-stock messages need to go out on time. Finance needs payouts, refunds and fees matched to orders.',
        'This work grows with sales, not with team size. A store that doubles its orders doubles its "where is my order?" emails. Ecommerce workflow automation is how lean teams break that link without making customers feel they are talking to a machine.',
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
      type: 'grid',
      eyebrow: 'What we automate',
      tone: 'secondary',
      heading: 'What We Automate for Online Stores',
      subheading:
        'Five areas, each scoped to your store platform, tools and policies during the audit. Automation handles the administrative steps; decisions about money stay with people.',
      columns: ['Area', 'What we automate', 'What stays with a person'],
      items: [
        {
          title: 'Order and fulfilment workflows',
          columns: [
            'Order details pulled and checked, exceptions routed, status and delay notices sent, order data kept in step across systems, unusual orders escalated. See [AI order processing automation](/products/ai-ecommerce-automation/ai-order-processing-automation).',
            'Fraud decisions, cancellations of paid orders and stock allocation.',
          ],
        },
        {
          title: 'Customer support',
          columns: [
            'Order status, tracking and return-policy questions answered from live data; tickets classified; AI-drafted replies for agents; hand-off to a person with the order attached. See [customer support automation](/solutions/customer-support-automation).',
            'Complaints, compensation, refunds outside policy and anything sensitive.',
          ],
        },
        {
          title: 'Returns and refunds',
          columns: [
            'Return requests taken, checked against your policy, routed for approval and tracked; refund status and restock notices sent. What happens to returned stock is covered in [returned inventory management](/blog/returned-inventory-management).',
            'Approving exceptions and releasing refunds outside the agreed rules.',
          ],
        },
        {
          title: 'Product catalogue',
          columns: [
            'Descriptions and attributes drafted, missing fields checked before publishing, listings prepared and marketplace content kept in step where the channel allows (our guide to [product content syndication](/blog/product-content-syndication-automation) covers rejections and checking what went live). Price changes follow their own route: see [retail price change approval automation](/blog/retail-price-change-approval-automation).',
            'Reviewing every AI draft before it goes live, especially safety, size and material details.',
          ],
        },
        {
          title: 'Marketing and lifecycle',
          columns: [
            'Post-purchase follow-ups, review requests to genuine buyers, back-in-stock alerts, cart recovery where consent allows, and segments triggered by real order events. See [marketing automation](/solutions/marketing-automation).',
            'Offers, discounts and who may be emailed at all.',
          ],
        },
      ],
    },

    // ========== AI VS RULES ==========
    {
      type: 'grid',
      eyebrow: 'AI or rules',
      tone: 'paper',
      heading: 'AI vs Rule-Based Ecommerce Automation: Which Does Each Job',
      subheading:
        'Good AI automation for ecommerce is mostly not AI. We use the simplest tool that does the job reliably, and AI only where it reads or writes language.',
      columns: ['Approach', 'Use it for', 'Ecommerce example', 'Not for'],
      items: [
        {
          title: 'Native store automation',
          columns: [
            'Simple rules inside one platform.',
            'Shopify Flow tags high-risk orders and alerts the team.',
            'Work that spans several tools or needs custom logic.',
          ],
        },
        {
          title: 'API and webhook integrations',
          columns: [
            'Moving data between systems exactly, as soon as something happens.',
            'A new order creates a sales record in the accounting tool.',
            'Reading free text or deciding what a message means.',
          ],
        },
        {
          title: 'Rule-based workflow automation',
          columns: [
            'Multi-step processes with clear conditions and approvals.',
            'A return inside the window and under a value limit is approved; others go to a person.',
            'Messages and documents that vary every time.',
          ],
        },
        {
          title: 'AI-powered workflow automation',
          columns: [
            'Reading messages, classifying tickets and drafting replies or listings.',
            'AI reads an email, finds the order and drafts a reply for the agent.',
            'Anything a rule or API can do more cheaply and reliably.',
          ],
        },
        {
          title: 'AI agents and chat',
          columns: [
            'Conversations that look up orders and policies within set permissions. Unlike a scripted chatbot that follows fixed menus, an AI agent can understand free text, look things up and take limited actions.',
            'A chat assistant answers "where is my order?" from live data and hands off when unsure.',
            'Refunds, fraud, pricing or supplier decisions on its own.',
          ],
        },
      ],
    },

    // ========== HOW IT CONNECTS ==========
    {
      type: 'text',
      eyebrow: 'How it connects',
      tone: 'ink',
      heading: 'How Ecommerce Automation Connects Your Store and Tools',
      content: [
        'Store automation works by listening for events and moving data between systems. Shopify, WooCommerce and BigCommerce can each send a webhook when something happens, such as a new order, and each has an API that other systems use to read and update records. Help desks, CRMs, email and SMS platforms and accounting tools work the same way. A workflow tool or a small piece of code sits in the middle and decides what happens next.',
        'Five typical data flows:',
        '• **Shopify and a help desk.** A ticket arrives; the help desk looks up the customer\'s orders and tracking so the reply, or the agent, has the facts.\n• **WooCommerce and an email platform.** Order events feed the email platform, which sends post-purchase and review-request emails to genuine buyers.\n• **Store orders and an accounting tool.** Paid orders, refunds and fees are recorded so finance can match them to payouts.\n• **A marketplace and the product catalogue.** Product data from one master record is checked and published to each channel the marketplace allows.\n• **The store and internal reporting.** Daily orders, returns and ticket reasons land in one report or dashboard.',
        'What makes these reliable rather than fragile:',
        '• **Validation:** data is checked before it is used, such as an order number that exists or an address with a postcode.\n• **Retries and error handling:** failed calls are retried a set number of times, then raised as an alert instead of failing silently.\n• **Logging and monitoring:** every run is logged, and a named owner hears about failures the same day.\n• **Approval steps:** actions that cost money or reach a customer in an unusual way wait for a person.',
        'Native automation is often enough. If Shopify Flow or your help desk\'s built-in rules can do the job, we set them up and stop there. Custom integrations are worth it when the work spans several tools, needs logic the platform cannot express, or needs checks and logs the built-in tools do not provide. Every call also counts against the store\'s API limits; Shopify, for example, meters its Admin API by calculated query cost, with higher limits on higher plans.',
      ],
    },

    // ========== WORKFLOW EXAMPLES ==========
    {
      type: 'grid',
      eyebrow: 'Workflow examples',
      tone: 'paper',
      heading: 'Ecommerce Workflow Automation Examples',
      subheading:
        'Seven common workflows, step by step. Illustrations of typical builds, not client results; the gain depends on your volumes and data.',
      columns: ['Workflow', 'Trigger and data', 'Steps and systems', 'Exceptions and who approves', 'What changes for the team'],
      items: [
        {
          title: 'Order status ("where is my order?", or WISMO)',
          columns: [
            'A customer message; order and tracking data from the store and carrier.',
            'The message is matched to the order, the live status and tracking link are pulled, and a reply is sent or drafted in the help desk.',
            'Stuck parcels, delivered-but-not-received claims and repeat complaints go to an agent with the history.',
            'Agents stop looking up routine orders by hand.',
          ],
        },
        {
          title: 'Delivery-delay notices',
          columns: [
            'A daily check of orders past their promised ship date or held for stock.',
            'Late orders are listed, a notice with the new date and a cancel option is sent, and replies are logged against the order.',
            'Cancellations go to the team to approve the refund.',
            'Late orders are found by a rule rather than by a complaint.',
          ],
        },
        {
          title: 'Automated returns management',
          columns: [
            'A return request from a form or portal; the order and your return policy.',
            'The request is checked against the window and exclusions, approved by rule or routed, then tracked until the item is checked in.',
            'High-value items, repeat returners and anything outside policy go to a person, who releases the refund.',
            'No returns waiting in a shared inbox.',
          ],
        },
        {
          title: 'Stock mismatch alerts',
          columns: [
            'A scheduled comparison of stock counts in the store, the warehouse and each marketplace.',
            'Your inventory app keeps the counts in sync. The workflow lists products where they still disagree, or where stock is low, and alerts the right person.',
            'A person finds the cause and approves any correction. See [inventory discrepancy resolution](/blog/inventory-discrepancy-resolution-automation).',
            'Overselling is caught from a list, not from a cancelled order.',
          ],
        },
        {
          title: 'Support ticket routing',
          columns: [
            'Each new ticket in the help desk.',
            'AI reads the message and suggests a category and priority; rules route it to the right queue and attach the order.',
            'Low-confidence categories and upset customers go to a person first.',
            'Tickets reach the right person without manual sorting.',
          ],
        },
        {
          title: 'Product catalogue updates',
          columns: [
            'A new or changed product in a supplier sheet or the product master.',
            'AI drafts the description and attributes; required fields are checked; the listing is prepared for each channel.',
            'Every draft is reviewed before publishing; missing safety or size details block it.',
            'New products wait less for copy and go live complete.',
          ],
        },
        {
          title: 'Post-purchase follow-ups',
          columns: [
            'A delivery event for an order, plus the customer\'s consent status.',
            'A thank-you, care guide or review request goes out a set time after delivery, to every genuine buyer.',
            'Customers with an open complaint or return are held back for a person to decide.',
            'Follow-ups go out on time without anyone remembering to send them.',
          ],
        },
      ],
    },

    // ========== CUSTOMS ==========
    {
      type: 'text',
      eyebrow: 'Customs paperwork',
      tone: 'ink',
      heading: 'AI Customs Automation for Ecommerce Businesses That Ship Abroad',
      content: [
        'Small parcels used to cross many borders with very little paperwork. That has changed, and the work now lands on the store: every product needs a code, an origin, a plain description and a value that match on every document. AI customs automation for ecommerce businesses gathers that data, drafts the documents and stops the shipments that are not ready. It does not guarantee compliance, and it does not replace a customs broker.',
        'What changed, as of January 2027:',
        '• **Into the United States.** The duty-free exemption for goods worth $800 or less is suspended for all countries, according to [US Customs and Border Protection](https://www.cbp.gov/trade/basic-import-export/e-commerce/faqs). Shipments of $2,500 or less can generally use informal entry, though some goods need formal entry at any value.\n• **Into the European Union.** Since 1 July 2026, goods sold to EU consumers from outside in consignments up to €150 carry a [temporary €3 customs duty](https://taxation-customs.ec.europa.eu/news/guidance-and-legal-text-temporary-flat-fee-low-value-imports-which-will-apply-until-1-july-2028-2026-06-08_en) per item. One T-shirt and one watch in a parcel count as two items; five identical T-shirts count as one. Some goods covered by trade agreements are excluded.\n• **Who answers for mistakes.** US law requires the importer of record to use [reasonable care](https://www.law.cornell.edu/uscode/text/19/1484) when declaring value, classification and duty rate. Software does not take on that duty.',
        'Three kinds of data cause most of the work:',
        '• **HS codes.** The Harmonized System gives each type of product a six-digit code, and countries add their own digits. AI can read the material, use and photos of a product and suggest likely codes with its reasons. A trained person or your broker confirms each new code, which is then saved against the SKU and reused.\n• **Commercial invoices.** A US invoice must include a detailed description, quantities, the price of each item, the currency, charges such as freight and insurance, and the country of origin, among [other details](https://www.law.cornell.edu/cfr/text/19/141.86). "Gift" or "accessories" is not a detailed description.\n• **Supplier and shipment documents.** Packing lists, supplier invoices and origin statements arrive as PDFs in different layouts. [Data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software) reads them, and rules compare weights, quantities and values with the order.',
        'Your store can already hold part of this. Shopify calculates duties at checkout from each product\'s [HS code and country of origin](https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties), and falls back on the description and category if the code is missing. WooCommerce documents [product fields](https://developer.woocommerce.com/docs/features/products/product-customs-data/) for the code, the origin and a customs description of up to 35 characters, which other systems can read through its API; we check whether your version has them. Neither confirms that a code is right. Rules and rates change often, so your broker confirms what applies to your goods. This is general information, not legal or customs advice.',
      ],
    },
    {
      type: 'grid',
      eyebrow: 'Customs workflow',
      tone: 'paper',
      heading: 'From Product Record to Customs Documents, Step by Step',
      subheading:
        'AI customs automation for ecommerce businesses usually follows these six steps, whether you send parcels to customers or stock to a warehouse abroad. Your carrier or broker still files the declaration.',
      columns: ['Step', 'What the automation does', 'When it stops for a person'],
      items: [
        {
          title: '1. Check the product record',
          columns: [
            'Finds products with no HS code, origin, material or usable description before they are offered abroad.',
            'The supplier has not confirmed the origin or material.',
          ],
        },
        {
          title: '2. Suggest a code',
          columns: [
            'AI proposes candidate codes with the product facts behind each one.',
            'Always, for a new product or a changed material. Approved codes are reused.',
          ],
        },
        {
          title: '3. Build the invoice',
          columns: [
            'Fills the commercial invoice and packing list from the order: descriptions, quantities, values, currency and origin.',
            'A discount, free item or bundle makes the value unclear.',
          ],
        },
        {
          title: '4. Compare the documents',
          columns: [
            'Checks that the order, invoice, packing list and shipment weight agree.',
            'Any mismatch, a restricted product, or a value above the limit you set.',
          ],
        },
        {
          title: '5. Hand over to the carrier or broker',
          columns: [
            'Sends the approved data in the format they accept, and saves a copy with the order.',
            'The broker asks a question or rejects a field.',
          ],
        },
        {
          title: '6. Handle customs exceptions',
          columns: [
            'Spots a customs hold in the tracking data, opens a case with the documents attached and drafts a message to the customer.',
            'Every hold. A person replies to customs or the broker. See [shipment exception management](/blog/shipment-exception-management-automation).',
          ],
        },
      ],
    },

    {
      type: 'grid',
      eyebrow: 'Duty and direction',
      tone: 'ink',
      heading: 'Who Pays the Duty, and Which Way the Goods Move',
      subheading:
        'The right set-up depends on who pays at the border and whether you are sending parcels, bringing in stock or taking a return. Settle this first; it decides what the documents must say.',
      columns: ['Situation', 'What it means', 'What we can automate', 'Who decides'],
      items: [
        {
          title: 'Parcels sent duty paid (DDP)',
          columns: [
            'You take on the import costs and can [collect them at checkout](https://help.shopify.com/en/manual/international/duties-and-import-taxes/carriers-and-shipping-terms), so the customer sees one total.',
            'Checks that each product has a code and origin before checkout uses them, and a report of duty collected against duty billed.',
            'You choose the countries and the prices.',
          ],
        },
        {
          title: 'Parcels sent duty unpaid (DAP)',
          columns: [
            'The customer pays the carrier on delivery, sometimes with a collection fee. Surprised customers may refuse the parcel.',
            'A clear message before payment and again at dispatch, and a case when a parcel is refused.',
            'Your team decides on refunds for refused parcels.',
          ],
        },
        {
          title: 'EU orders up to €150',
          columns: [
            'The Import One-Stop Shop (IOSS) lets sellers collect VAT at the time of sale. EU ministers have backed removing the limit [from 1 July 2028](https://taxation-customs.ec.europa.eu/news/commission-welcomes-council-agreement-removing-eur150-threshold-vat-import-one-stop-shop-2026-11-09_en).',
            'A check that the order is within the limit and that the IOSS number is in the shipment data.',
            'Your tax adviser confirms whether to register.',
          ],
        },
        {
          title: 'Stock you import',
          columns: [
            'One shipment holds many products, and supplier papers decide the duty you pay.',
            'Supplier invoice, packing list and purchase order compared line by line, with missing papers chased before the goods leave.',
            'Your broker files the entry. You approve values and codes.',
          ],
        },
        {
          title: 'Returns from abroad',
          columns: [
            'Goods cross a border again. Without the right papers, they may be charged as new imports.',
            'The return linked to the original order, invoice and tracking number, with a return document drafted.',
            'Your broker confirms whether any duty can be reclaimed.',
          ],
        },
      ],
    },

    // ========== BY STORE STAGE ==========
    {
      type: 'grid',
      eyebrow: 'By store stage',
      tone: 'secondary',
      heading: 'Ecommerce Automation by Store Stage',
      subheading:
        'What to automate depends less on what you sell than on how the business runs today.',
      columns: ['Store stage', 'Common problem', 'Best first automation', 'Data or integration needed', 'Keep with a person'],
      items: [
        {
          title: 'Founder-led store',
          columns: [
            'The founder answers every email, checks every odd order and posts every listing.',
            'Order-status answers and a daily list of orders that need a look.',
            'Tracking numbers reaching the store, and Shopify Flow or an equivalent.',
            'Refunds, supplier calls and pricing.',
          ],
        },
        {
          title: 'Growing team',
          columns: [
            'A small support team answering the same questions; returns handled by email.',
            'Help-desk routing with order look-ups, and a return form with policy checks.',
            'Help desk connected to the store; a written return policy.',
            'Exceptions, upset customers and refunds outside policy.',
          ],
        },
        {
          title: 'Multichannel seller',
          columns: [
            'Orders and messages in different places; listings kept in several tools.',
            'One message queue, listing checks before publishing and combined reports.',
            'A product master record and access to each channel\'s data.',
            'Marketplace account health and disputes.',
          ],
        },
        {
          title: 'B2B and wholesale',
          columns: [
            'Quotes, trade accounts, emailed purchase orders and invoices on terms.',
            'Purchase orders from email into draft orders, account approvals and invoice reminders.',
            'Customer price lists and a connection to the accounting tool.',
            'Credit limits, special pricing and key accounts.',
          ],
        },
        {
          title: 'Seasonal peaks',
          columns: [
            'Ticket backlogs, late parcels and returns waves after big sales.',
            'Delay notices, order look-ups and return requests, tested well before the peak.',
            'Reliable tracking data and last year\'s orders for testing.',
            'Compensation, goodwill gestures and stock allocation.',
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
        'The best place to begin with AI automation for ecommerce is rarely the most impressive one. It is the step your team repeats most often, with clear rules and data that already exists in your systems. We look for six signals in the audit; where several point to the same process, that is where we start.',
        'If your store data is not ready, for example tracking numbers that never reach the store, we fix that first. Automation built on missing data only answers faster with the wrong information.',
      ],
      figure: fig(
        'first-automation',
        'Six signals for choosing what to automate first in an online store. Repeated questions such as where is my order suggest answering from real order data. Manual order checks suggest rules that sort orders so a person only sees exceptions. Copying between systems suggests connecting the store to the spreadsheet, accounting or marketplace tool. Follow-ups that slip suggest triggered review, back-in-stock and delay messages. Peak-season backlogs suggest automations tested before the peak. Returns handled by email suggest a return request form checked against policy.',
        1269,
        'Score your store against these six. Where several point to the same process, start there.'
      ),
    },

    // ========== ORDER AND RETURN RULES ==========
    {
      type: 'text',
      eyebrow: 'Orders and returns rules',
      tone: 'paper',
      heading: 'Delays, Cancellations and Returns: The Rules to Build In',
      content: [
        'Order and return automation has to follow consumer law, and the rules differ by where the customer is. These are the ones we design around. We build to the policies you set with your advisers; this is not legal advice.',
        '• **United States: late shipments.** Under the FTC\'s [Mail, Internet, or Telephone Order Merchandise Rule](https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule), sellers need a reasonable basis to ship within the time they state, or within 30 days if they state none. If they cannot, they must tell the customer before that time passes, give a revised date or say none is known, and offer the choice to cancel for a prompt refund. Refunds are generally due within seven working days after the order is cancelled. Some sales are excluded, such as seeds and plants, C.O.D. orders and services. An automation can find late orders each day and send the notice; your team handles the replies.\n• **European Union: the right to withdraw.** Consumers generally have 14 days to withdraw from a distance contract. Since 19 June 2026, the [Consumer Rights Directive](https://commission.europa.eu/law/law-topic/consumer-protection-law/consumer-contract-law/consumer-rights-directive_en) also requires a withdrawal function for contracts made online. It must be labelled "withdraw from contract here" or equally clear wording, stay available throughout the withdrawal period, and lead to a step labelled "confirm withdrawal". The trader then sends an acknowledgement on a durable medium with its content and the date and time. National laws implement the directive, so check the rules in each country you sell to.\n• **United Kingdom: cancellation.** Under the [Consumer Contracts Regulations 2013](https://www.legislation.gov.uk/uksi/2013/3134/regulation/29), the cancellation period for goods ends 14 days after the day the goods arrive, and refunds are generally due within 14 days of getting the goods back or proof they were sent. The EU withdrawal button is not a UK requirement.',
        'Your store platform or returns app may already provide the EU withdrawal function. We check it is there for EU customers and connect what happens after it is pressed: the acknowledgement, the return label and the refund for a person to release.',
      ],
    },

    // ========== CATALOGUE, REVIEWS AND EMAIL RULES ==========
    {
      type: 'text',
      eyebrow: 'Listings, reviews and email rules',
      tone: 'secondary',
      heading: 'Listings, Reviews and Marketing Email: The Rules to Build In',
      content: [
        'Catalogue and marketing automation is where AI drafting and sending at scale meet the most rules:',
        '• **EU product safety.** The [General Product Safety Regulation](https://eur-lex.europa.eu/eli/reg/2023/988/oj/eng) has applied since 13 December 2024. Online offers to EU consumers must show the manufacturer\'s name and contact details, a responsible person in the EU where the manufacturer is outside it, information identifying the product including a picture, and any warnings or safety information. Checks for those fields are easy to automate and easy to forget by hand.\n• **EU accessibility.** The [European Accessibility Act](https://europa.eu/youreurope/business/selling-in-eu/selling-goods-services/accessibility/index_en.htm) has applied to ecommerce services since 28 June 2025, with an exemption for micro-enterprises providing services. AI-drafted alt text and product information still need a person to check them.\n• **EU environmental claims.** Changes to EU consumer law on environmental claims, durability and repair information entered into application on 27 September 2026, so AI drafts must not add "eco-friendly" style claims you cannot support.\n• **Reviews.** The FTC\'s [rule on consumer reviews and testimonials](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers) took effect on 21 October 2024 and bans fake reviews, rewards conditioned on positive or negative sentiment and review suppression. In the UK, fake reviews and hidden incentivised reviews became banned practices under the [Digital Markets, Competition and Consumers Act](https://www.legislation.gov.uk/ukpga/2024/13/schedule/20) on 6 April 2025. We automate requests to genuine buyers after delivery, never the reviews themselves, and never send requests only to happy customers.\n• **Cart recovery.** [Baymard Institute](https://baymard.com/blog/cart-abandonment-rate) puts the average documented cart abandonment rate at 70.22%, from 50 studies published between 2006 and 2025. Many of those shoppers were only browsing, so a recovery sequence helps but does not fix checkout problems such as unexpected costs.\n• **Who you may email.** In the US, [CAN-SPAM](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) requires a working opt-out honoured within 10 business days. In the UK, [PECR](https://www.legislation.gov.uk/uksi/2003/2426/regulation/22) requires consent for marketing email to individuals, with a "soft opt-in" for existing customers. In the EU, national rules apply.\n• **Getting delivered.** Since February 2024, [Gmail](https://support.google.com/mail/answer/81126) and Yahoo require bulk senders to authenticate their mail, offer one-click unsubscribe and keep spam complaints low, and Gmail stepped up enforcement in November 2025.',
        'Email platforms such as Klaviyo price email by active profiles, so a list full of people who never engage costs money as well as deliverability.',
      ],
    },

    // ========== TOOLS ==========
    {
      type: 'grid',
      eyebrow: 'Platforms and tools',
      tone: 'paper',
      heading: 'Shopify, WooCommerce and Other Ecommerce Automation Tools',
      subheading:
        'The right approach depends on the tools your store already runs. We use what you have before adding anything. Facts as published by each vendor in December 2026; we confirm what your plan includes during the audit.',
      columns: ['Tool', 'Good for', 'How it connects', 'Watch out for'],
      items: [
        {
          title: 'Shopify Flow',
          columns: [
            'Tagging, routing and alerts on orders, customers and products inside Shopify.',
            'Native to Shopify; can call other systems with its Send HTTP request action.',
            'Included on Basic, Grow, Advanced and Plus; Send HTTP request needs Grow or above.',
          ],
        },
        {
          title: 'Shopify Messaging',
          columns: [
            'Shopify\'s own email and SMS, formerly Shopify Email, including abandoned checkout and cart automations.',
            'Native; uses Shopify Flow for full functionality.',
            'Fine for simple sequences; larger lifecycle programmes often outgrow it.',
          ],
        },
        {
          title: 'Shopify Functions',
          columns: [
            'Custom discount, cart and checkout logic.',
            'Built into apps that run inside Shopify.',
            'Shopify Scripts were retired on 30 June 2026. Custom apps with Functions need Shopify Plus; other plans use public apps.',
          ],
        },
        {
          title: 'WooCommerce',
          columns: [
            'Stores on WordPress that want full control.',
            'Built-in webhooks for order events and a REST API.',
            'Each plugin adds its own data and failure points; hosting and updates are yours to manage.',
          ],
        },
        {
          title: 'BigCommerce',
          columns: [
            'Growing and B2B stores on a hosted platform.',
            'Webhooks for order events and APIs for orders, products and customers.',
            'Developer documentation has moved to a new site; check integrations against current docs.',
          ],
        },
        {
          title: 'Help desks such as Gorgias or Zendesk',
          columns: [
            'Rules, macros, order look-ups in replies and AI agents.',
            'Native store apps plus APIs.',
            'Gorgias charges per ticket plus a fee when its AI Agent resolves one; Zendesk bills AI agents per automated resolution.',
          ],
        },
        {
          title: 'Email and SMS platforms such as Klaviyo',
          columns: [
            'Flows triggered by orders, browsing and stock events.',
            'Native store integrations.',
            'Email priced by active profiles; consent and sending rules apply.',
          ],
        },
        {
          title: 'Zapier, Make or n8n',
          columns: [
            'Joining tools that have no built-in connection, with retries and logs.',
            'Ready-made Shopify and WooCommerce connectors in all three, plus HTTP requests and webhooks.',
            'Not a replacement for a store, help desk or inventory system. Zapier bills by task, Make by credits, n8n by execution; Zapier\'s Shopify app needs a Professional plan or higher, and its WooCommerce connection needs a paid WooCommerce extension.',
          ],
        },
      ],
    },

    // ========== PAYMENTS AND DATA ==========
    {
      type: 'text',
      eyebrow: 'Security and oversight',
      tone: 'ink',
      heading: 'Payments, Customer Data and Security in Store Automation',
      content: [
        'Store automation touches personal data on every order, and some of it touches payments. These controls are part of every build:',
        '• **No card data in automations.** Card numbers never pass through ordinary workflows. Payments stay with your payment provider, and automations work with order and payment status only.\n• **Payment page scripts.** PCI DSS version 4 requirements for managing and monitoring scripts on payment pages took effect on 31 March 2025. If your checkout is hosted by your platform or you redirect to your payment provider, most of this sits with them; merchants with an [embedded payment form](https://www.pcisecuritystandards.org/faqs/1588/) must confirm their site is protected against script attacks. Any script we add to a payment page has to be on your approved list.\n• **Least-privilege access.** Each connection uses its own token or app with only the permissions it needs, and staff or agencies who leave lose access.\n• **Secure credentials.** API tokens live in the workflow platform\'s credential store or a secrets manager, owned by your business, never pasted into a workflow step.\n• **Role-based permissions and audit logs.** Who can change an automation is limited, and every run and approval is logged.\n• **Less personal data in messages.** Internal alerts carry an order number and a link, not the customer\'s address and phone number, and data is kept only as long as agreed.\n• **Monitoring and failure alerts.** A named owner hears about failures the same day.\n• **Human approval.** Refund decisions, fraud disputes, compensation and unusual complaints always reach a person.',
        'Customer data in automations follows the same privacy rules as the rest of your store, including the EU GDPR for EU customers and the UK GDPR for UK customers. No automation is PCI DSS or GDPR compliant by itself; compliance depends on your setup, and your advisers confirm it.',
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
        '• **Audit.** Most tickets in the busiest weeks were order-status questions. Tracking numbers from one warehouse reached the store a day late, so answers were wrong even when someone looked them up.\n• **Fix the data.** The warehouse connection is changed so tracking reaches the store when the parcel is labelled.\n• **Answer order questions.** The help desk replies to order-status questions with the live status and tracking link, and passes anything unusual to the team with the order attached.\n• **Delay notices.** Each morning, orders past their promised ship date are listed. US customers receive a notice with a revised date and the option to cancel; cancellations go to the team for a refund.\n• **Returns.** A return form checks the window and exclusions. EU customers reach it through the store\'s withdrawal function and receive the acknowledgement it requires. Approved returns get a label from the returns app; refunds are released by the team when the item is checked in.\n• **Customs data.** A check of the catalogue finds 60 products with no confirmed code. A broker approves the codes once, and invoices for EU parcels are then drafted from the order.\n• **Test before the peak.** Every automation runs on past orders and test orders weeks before the sale period, and a person can switch each one off.',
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
        'Every project follows the same six phases. Each one ends with a gate you sign off before the next begins, and nothing goes live in your store without your approval. How long it takes depends on the number of processes and tools and the state of your data, so the timeline is agreed in the proposal. We avoid switching on new automations during your peak trading weeks. Before launch we agree how success will be measured, such as first-response time, the share of questions resolved without a person, refund handling time and error rate, and record your current figures so the results are compared with your own baseline.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an ecommerce automation project with the gate after each: discovery reviews tickets, orders, returns and tools to find where work piles up (gate: first process agreed); design sets data sources, rules, messages, approvals and costs (gate: you approve the design and wording); build works in your store and tools in test mode (gate: runs on test orders); testing uses past orders, edge cases and failures (gate: your team signs off); launch switches on one process at a time, outside peak weeks (gate: named owner and alerts on); and monitoring tracks errors, hand-offs and complaints.',
        1127
      ),
    },

    // ========== MISTAKES ==========
    {
      type: 'text',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three Ecommerce Automation Mistakes That Cost Customers',
      content: [
        'Most store automation problems we are asked to fix come from three habits. Each is easy to avoid at the start and painful to discover at peak.',
      ],
      figure: fig(
        'failure-modes',
        'Three common ecommerce automation mistakes: automating answers on top of missing or late order data, so customers get confident wrong answers, avoided by fixing tracking and order data first; letting automation make promises your policy does not allow, such as refunds or delivery dates, avoided by keeping money and commitments with a person and wording messages with your team; and switching on new automations just before or during a sale period, so failures hit at the worst time, avoided by testing on past orders weeks ahead and launching one process at a time.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Ecommerce Automation Costs',
      content: [
        'We do not publish fixed prices for AI automation for ecommerce, because one store needs a single delay-notice rule and another needs order questions, returns and catalogue checks across several channels. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. You pay your store platform, apps and AI providers directly, with no mark-up from us.',
        'What moves the cost:',
        '• **Data quality.** Missing tracking, inconsistent product fields or orders split across channels need fixing first.\n• **Number of processes and channels.** One store and one help desk is simpler than a store, two marketplaces and a wholesale portal.\n• **AI steps.** Drafting replies and listings needs instructions, review steps and cost estimates.\n• **Approvals and policies.** Returns and refunds with many exceptions take longer to design.\n• **Cross-border sales.** With AI customs automation for ecommerce businesses, the number of products to classify and countries to serve matters more than the number of orders.\n• **Support after launch.** Monitoring, changes for new policies and preparation before each peak.',
        'Running costs depend on your tools: help desk tickets or AI resolutions, email profiles, automation platform usage and AI model usage. We estimate them as part of the design.',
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
        '• **You need a new store, theme or replatforming.** We automate around your store; we do not design or migrate it.\n• **You need a warehouse, stock sync or shipping system.** Dedicated apps do those jobs better. We connect to them and automate the messages and alerts around them.\n• **You want AI to handle refunds, disputes or fraud decisions on its own.** Those stay with a person.\n• **You want reviews written or filtered.** We only automate genuine requests to real buyers.\n• **The job is one rule your platform already offers.** Shopify Flow templates or your help desk\'s built-in rules may be all you need.\n• **You need a customs broker.** We prepare data and documents. We do not file entries, set duty rates or give customs advice.',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'paper',
      heading: 'Related Ecommerce Solutions, Products and Platforms',
      content: [
        '• **Ecommerce software:** [AI product data and catalog automation](/products/ai-ecommerce-automation), [AI order processing automation](/products/ai-ecommerce-automation/ai-order-processing-automation), [AI inventory management software](/products/ai-ecommerce-automation/ai-inventory-management-software), [AI shopping assistants](/products/ai-ecommerce-automation/ai-shopping-assistant) and [AI product recommendation software](/products/ai-ecommerce-automation/ai-product-recommendation-software).\n• **The jobs in depth:** [customer support automation](/solutions/customer-support-automation), [AI chatbots](/solutions/ai-chatbots), [marketing automation](/solutions/marketing-automation), [invoice automation](/solutions/invoice-automation) and [reporting automation](/solutions/reporting-automation).\n• **Platforms we build on:** [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services), [n8n](/platforms/n8n-automation-services) and [Airtable](/platforms/airtable-automation-services).\n• **Connecting systems:** [data and integration services](/services/data-and-integration) and [AI workflow automation services](/services/ai-workflow-automation).\n• **A chatbot for your store:** [AI chatbot development](/services/ai-chatbots) for a customer chatbot that answers from your policies and looks up orders.\n• **Guides:** [testing a store chatbot before launch](/blog/ai-chatbot-testing), [ecommerce returns automation](/blog/ecommerce-returns-automation), [chargeback dispute automation](/blog/chargeback-dispute-automation), [shipment exception management automation](/blog/shipment-exception-management-automation), [claims for lost or damaged freight](/blog/freight-claims-management-automation) and [AI demand forecasting for inventory](/blog/ai-demand-forecasting).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Automation for Ecommerce FAQs',
      items: [
        {
          title: 'What is AI automation for ecommerce?',
          description:
            'It is the use of rules, integrations and AI to handle the repetitive work around online orders: order updates, customer questions, returns, listings and follow-up messages. Rules and integrations do the exact work, AI reads messages and drafts text, and a person makes the decisions that cost money.',
        },
        {
          title: 'What should an online store automate first?',
          description:
            'Usually the step your team repeats most, with clear rules and data that already exists. In many stores that is answering where an order is from live tracking data, then sorting orders that need a manual check. If the data behind those answers is missing or late, fixing it comes first.',
        },
        {
          title: 'Can AI automate Shopify workflows?',
          description:
            'Yes, alongside Shopify\'s own tools. Shopify Flow handles simple rules inside the store; AI steps help where messages or product text need reading or drafting; integrations connect Shopify to your help desk, email platform and accounting tool. Which Flow features you can use depends on your Shopify plan.',
        },
        {
          title: 'Can AI automation work with WooCommerce?',
          description:
            'Yes. WooCommerce has built-in webhooks for order events and a REST API, and Zapier, Make and n8n all offer WooCommerce connectors. Plugins vary in quality, so we check which ones your store relies on before building.',
        },
        {
          title: 'Can AI answer customer order questions?',
          description:
            'Yes, for questions that can be answered from your store data and policies, such as order status, delivery times and how to return something. Unusual cases, complaints and anything involving refunds or compensation go to a person with the order history attached.',
        },
        {
          title: 'Can returns and refunds be automated?',
          description:
            'The administrative steps can: taking the request, checking it against your policy, routing exceptions, tracking the parcel and sending status updates. Releasing refunds outside agreed rules, and deciding unusual cases, stay with your team.',
        },
        {
          title: 'What does AI customs automation for ecommerce businesses actually do?',
          description:
            'It finds products with missing customs data, suggests HS codes for a person to confirm, fills commercial invoices from the order, compares the documents and flags shipments that are not ready. Your carrier or broker still files the declaration, and your business stays responsible for what it says.',
        },
        {
          title: 'Can AI choose the right HS code for my products?',
          description:
            'It can suggest likely codes and show why, which saves research time. It can also be confidently wrong, especially for mixed materials, sets and products with several uses. A trained person or customs broker should confirm each new code before it is used, and again if the product or the tariff changes.',
        },
        {
          title: 'When is customs automation not worth it for a store?',
          description:
            'When you sell a few products to one or two countries. A broker can approve those codes once, and your platform can reuse them. AI customs automation for ecommerce businesses starts to pay off when the catalogue changes often, suppliers send papers in many layouts, or held parcels take up time every week.',
        },
        {
          title: 'What is the difference between AI and rule-based ecommerce automation?',
          description:
            'Rules follow exact conditions, such as tagging orders over a value or sending a delay notice. AI interprets language, such as reading a customer email or drafting a product description, and its output needs checks. Most store automation should be rules; AI is added only where language is involved.',
        },
        {
          title: 'Can automation integrate with our existing help desk?',
          description:
            'Usually. Help desks such as Gorgias and Zendesk have store integrations and APIs, so tickets can show order data, be routed by rules and receive drafted replies. Their AI features are billed separately, so we estimate that cost before switching anything on.',
        },
        {
          title: 'How much does ecommerce automation cost?',
          description:
            'It depends on the state of your data, how many processes and channels are involved, AI steps, approvals and support after launch. We do not publish fixed prices; the free automation audit ends with a scoped proposal if there is a fit. You pay your platform, apps and AI providers directly.',
        },
        {
          title: 'How long does implementation take?',
          description:
            'It depends on the number of processes and tools, and how clean your order and product data is. A single delay-notice rule is much quicker than returns across several channels. The timeline is agreed in the proposal, and new automations are launched outside your peak weeks.',
        },
        {
          title: 'How do you measure whether ecommerce automation is working?',
          description:
            'We agree the measures before launch and record your current figures, so results are compared with your own store rather than an industry average. Typical measures are first-response time, the share of order and returns questions resolved without a person, how often customers ask again, refund handling time, errors and hand-offs. We review them after launch and adjust rules, wording and hand-off points.',
        },
        {
          title: 'How is customer data protected?',
          description:
            'Each connection has its own token with only the permissions it needs, credentials sit in a secure store, card numbers never pass through automations, internal alerts carry an order number rather than personal details, and every run is logged. Access is removed for people who leave.',
        },
        {
          title: 'What should remain under human control?',
          description:
            'Refunds outside policy, fraud decisions and disputes, pricing and discounts, supplier commitments, compensation and any customer who is upset. Automation prepares the information and routes the case; a person decides.',
        },
        {
          title: 'Do you build inventory sync or shipping integrations?',
          description:
            'No. Live stock sync, warehouse systems, carrier integrations and label buying are better handled by dedicated apps. We connect to them and automate the alerts, messages and hand-offs around them, such as low-stock alerts or delay notices.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Out Which Ecommerce Workflows You Should Automate First',
      subheading:
        'We review your order flow, customer support, returns, cross-border paperwork and existing tools to identify practical automation opportunities, integration requirements and ongoing costs. You get a review of your repetitive workflows, the integration options, a check of whether your data is ready, the approval and exception points, suggested priorities and initial cost considerations. There is no obligation to go further.',
      cta: {
        text: 'Book Your Free Ecommerce Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
