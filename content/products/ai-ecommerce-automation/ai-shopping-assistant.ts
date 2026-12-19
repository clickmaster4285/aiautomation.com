// content/products/ai-ecommerce-automation/ai-shopping-assistant.ts
// Copy + SEO for /products/ai-ecommerce-automation/ai-shopping-assistant.
// Rewritten 10 December 2026. Package: content/seo-content/products-ai-shopping-assistant-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Primary keyword is "AI shopping assistant", covered as an ON-STORE conversational helper for small online
//   stores: where its answers come from, which question needs which data, sizing and fit, guided product finding,
//   discounts and selling style, order status with identity checks, wrong answers and who owns them, telling
//   shoppers it is AI, transcripts and privacy, billing bases, measuring with low traffic, options on Shopify and
//   WooCommerce, and assistants outside the store (brief). Do NOT target terms owned elsewhere: AI e-commerce
//   automation and AI shopping channels in depth (parent); AI product recommendation software (sibling); AI
//   chatbot software, resolution definitions, widget accessibility and lock-in (ai-chatbot-software); order
//   checks (ai-order-processing-automation).
// - OUT of scope, never claim as Clickmasters features: voice shopping, taking payment in chat, a proprietary
//   recommendation engine, behaviour tracking, real-time personalisation. Do not say the assistant replaces
//   staff. People approve the knowledge, tone, discount rules and handoff, and handle money and exceptions.
// - No statistics, conversion claims, prices, testimonials, guarantees or certifications. Third-party prices
//   left out (billing bases only).
// - Third-party facts (Shopify Inbox agent sources, modes, sign-in for orders, handoff, AI notice, merchant
//   responsibility, plan and new-customer-accounts requirements; Storefront MCP removal and UCP servers incl.
//   Ask MCP and Shop MCP; Gorgias Shopping Assistant controls and billing; Klaviyo Customer Agent; Tidio Lyro;
//   Zendesk agentic shopping assistant EAP; Intercom Fin for Ecommerce and outcomes; Rep AI; Manifest AI; alby
//   delisted; WooCommerce AI admin-only private beta; OpenAI Instant Checkout change, Shopify Catalog, Business
//   Agents; Google agentic checkout) and rules (EU AI Act Art 50(1) and Art 113, Reg (EU) 2026/1744; PECR reg 6
//   and Sch A1 from 5 Feb 2026; UK GDPR Art 21; FTC Operation AI Comply; 16 CFR 465.7) were opened on
//   10 December 2026 and are listed in the package's 06 file and content/products/sources.ts.
//   Not used: California bot law, Utah AI law, Moffatt v Air Canada (all blocked), Inbox agent pricing (not
//   found), every statistic in the search results.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_SHOPPING_ASSISTANT_PATH = '/products/ai-ecommerce-automation/ai-shopping-assistant';

export const aiShoppingAssistantSeo: HubSeo = {
  name: 'AI Shopping Assistant',
  path: AI_SHOPPING_ASSISTANT_PATH,
  title: 'AI Shopping Assistant for Your Online Store | Clickmasters',
  description:
    'An AI shopping assistant for your store: where answers come from, sizing, discounts, order status, wrong answers, AI disclosure, costs and measurement.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI E-commerce Automation', path: '/products/ai-ecommerce-automation' },
    { name: 'AI Shopping Assistant', path: AI_SHOPPING_ASSISTANT_PATH },
  ],
};

export const aiShoppingAssistantKeywords = [
  'AI shopping assistant',
  'AI shopping assistant for online store',
  'virtual shopping assistant',
  'AI personal shopper for ecommerce',
  'AI sales assistant for online store',
  'conversational product discovery',
  'AI guided selling',
  'AI product finder',
  'AI shopping assistant vs chatbot',
  'AI shopping agent',
  'AI shopping assistant cost',
  'AI sizing assistant',
  'AI shopping assistant wrong answers',
  'AI chatbot disclosure',
  'Shopify AI shopping assistant',
  'sell on ChatGPT',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI e-commerce automation', href: '/products/ai-ecommerce-automation', section: 'What Is an AI Shopping Assistant?' },
  { anchor: 'AI product recommendation software', href: '/products/ai-ecommerce-automation/ai-product-recommendation-software', section: 'What Is an AI Shopping Assistant?' },
  { anchor: 'AI chatbot software', href: '/products/ai-customer-support/ai-chatbot-software', section: 'What Is an AI Shopping Assistant?' },
  { anchor: 'AI customer service automation', href: '/products/ai-customer-support/ai-customer-service-automation', section: 'What Is an AI Shopping Assistant?' },
  { anchor: 'AI knowledge assistants', href: '/services/ai-knowledge-assistants', section: 'What a Good AI Shopping Assistant Does' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'AI Sizing Assistant: Fit Questions Need Fit Data' },
  { anchor: 'AI order processing automation', href: '/products/ai-ecommerce-automation/ai-order-processing-automation', section: 'Order Status Questions and Identity Checks' },
  { anchor: 'AI automation for e-commerce businesses', href: '/industries/ai-automation-for-ecommerce', section: 'AI Chatbot Disclosure: Telling Shoppers It Is AI' },
  { anchor: 'AI chatbots', href: '/solutions/ai-chatbots', section: 'AI Shopping Assistant Cost: How Vendors Bill' },
  { anchor: 'reporting automation', href: '/solutions/reporting-automation', section: 'Measuring an AI Shopping Assistant With Low Traffic' },
  { anchor: 'AI agents', href: '/products/ai-agents-platforms', section: 'AI Shopping Agents Outside Your Store' },
  { anchor: 'AI ecommerce automation software', href: '/products/ai-ecommerce-automation/ai-ecommerce-automation-software', section: 'Example: A Tea Shop That Answers After Hours' },
  { anchor: 'customer support automation', href: '/solutions/customer-support-automation', section: 'Example: A Tea Shop That Answers After Hours' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Tools an AI Shopping Assistant Connects' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Tools an AI Shopping Assistant Connects' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Tools an AI Shopping Assistant Connects' },
  { anchor: 'Airtable', href: '/platforms/airtable-automation-services', section: 'Tools an AI Shopping Assistant Connects' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'Tools an AI Shopping Assistant Connects' },
  { anchor: 'AI strategy advisory', href: '/services/ai-strategy-advisory', section: 'How We Set Up Your Shopping Assistant' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Set Up Your Shopping Assistant' },
] as const;

export const aiShoppingAssistant: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 3 },

  hero: {
    badge: 'AI Shopping Assistant',
    heading: 'An AI Shopping Assistant for Your Online Store That Answers Truthfully',
    accentWords: 2,
    subheading:
      'An AI shopping assistant answers shoppers’ questions in your store’s chat: does this fit, what is it made of, which one should I choose, where is my order. It is only as good as the product data and policies it reads, and you are responsible for what it says. This page covers where its answers come from, sizing, discounts, order status, wrong answers, telling shoppers it is AI, what it costs and how to measure it.',
    primaryCta: { text: 'Book a Free Shopping Assistant Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See the Set-Up Steps', href: '#how-it-works' },
    image: '/images/products/ai-shopping-assistant/og.webp',
    imageAlt:
      'AI shopping assistant explained by Clickmasters: answers from your catalog and policies, sizing, discounts, order status, AI disclosure, costs and measurement',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Answers from your catalog', 'Size and fit data', 'Order status after sign-in', 'Discount rules you set', 'Handoff with context', 'Labelled as AI'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is an AI Shopping Assistant?',
    paragraphs: [
      'An AI shopping assistant is a chat helper on your store that answers shoppers in plain language using your product catalog, store policies and pages. It answers product questions, helps people find the right item by asking what they need, compares options, and, where it is connected to orders, tells customers where their order is. When it cannot help, it hands the conversation to your team with the context attached. Think of it as a virtual shopping assistant on the shop floor, not a support desk; some vendors call it an AI personal shopper for ecommerce.',
      'The difference between an AI shopping assistant vs chatbot is mainly purpose. A support chatbot resolves problems after a sale; a shopping assistant helps before one, and is judged on whether shoppers find what they need. Many tools now do both. Choosing chatbot software in general is covered on [AI chatbot software](/products/ai-customer-support/ai-chatbot-software), and the support side on [AI customer service automation](/products/ai-customer-support/ai-customer-service-automation).',
      'Product suggestions shown on product pages, in the cart and in email, without a conversation, are covered on [AI product recommendation software](/products/ai-ecommerce-automation/ai-product-recommendation-software), and the wider store picture, including AI shopping channels, is on [AI e-commerce automation](/products/ai-ecommerce-automation). Clickmasters does not sell an assistant. We help stores choose one, prepare the product data and policies it reads, set its rules and connect it to the rest of the store.',
    ],
    problems: [
      'Shoppers ask about fit, materials and compatibility, and leave when nobody answers.',
      'The same pre-sale questions fill the inbox every evening and weekend.',
      'Product pages lack the details an assistant would need to answer well.',
      'Nobody has decided what the assistant must never say, or when it hands over.',
      'Trials report good numbers, but nobody has read the conversations.',
    ],
  },

  explainer: {
    eyebrow: 'Answer Sources',
    heading: 'Where an AI Shopping Assistant Gets Its Answers',
    paragraphs: [
      'Every answer an assistant gives comes from something it can read. Shopify’s Inbox agent, the AI built into Shopify Inbox, uses the store’s product catalog, store policies, facts from the Shopify Knowledge Base app and published storefront content such as pages, blog posts and product care guides. For a specific product, it can also use cited web search for reviews and ratings. Gorgias says its Shopping Assistant draws on the Shopify product catalog, the store website and any custom product information added in Gorgias.',
      'So the quality of conversational product discovery depends on the quality of what the assistant reads. If a product page does not say whether a jacket is waterproof, the assistant either says it does not know or, worse, guesses. Before launching, list the questions shoppers actually ask, from your inbox, chat history and returns reasons, and check that the answer to each one is written somewhere the assistant can read.',
    ],
    points: [
      { title: 'Product Questions', description: 'Answered from product descriptions, attributes, size charts and care guides.' },
      { title: 'Policy Questions', description: 'Answered from shipping, returns and warranty policies, kept current.' },
      { title: 'Order Questions', description: 'Answered from order data, only after the customer signs in.' },
      { title: 'Everything Else', description: 'Handed to a person, or answered from a knowledge base you control.' },
    ],
  },

  features: {
    eyebrow: 'What It Does',
    heading: 'What a Good AI Shopping Assistant Does',
    intro:
      'Use this list when you trial an assistant, with your own products and your shoppers’ real questions. Where an assistant needs to answer from internal documents such as supplier specs or manuals, the methods on [AI knowledge assistants](/services/ai-knowledge-assistants) apply.',
    items: [
      { title: 'Product Answers', description: 'Answers about materials, dimensions, compatibility and care from your catalog.' },
      { title: 'Guided Finding', description: 'Asks what the shopper needs, then narrows the range to a few options.' },
      { title: 'Comparisons', description: 'Sets two or three products side by side on the points that matter.' },
      { title: 'Size and Fit Help', description: 'Uses size charts and fit notes, and says when it is unsure.' },
      { title: 'Policy Answers', description: 'Shipping times, returns and warranty, quoted from your policies.' },
      { title: 'Order Status', description: 'Where is my order, after the customer has signed in.' },
      { title: 'Add to Cart', description: 'Adds the chosen item to the cart where the platform allows.' },
      { title: 'Discount Rules', description: 'Offers only the discounts you allow, if any.' },
      { title: 'Product Controls', description: 'Promote, exclude or never mention products you choose.' },
      { title: 'Handoff', description: 'Passes the conversation and context to a person, or offers email.' },
      { title: 'AI Notice', description: 'Tells shoppers they are talking to AI.' },
      { title: 'Transcripts', description: 'Conversations you can read, search and learn from.' },
    ],
  },

  howItWorks: {
    eyebrow: 'Set-Up Steps',
    heading: 'How to Set Up an AI Shopping Assistant',
    intro:
      'Most of the work happens before the assistant is switched on. These are the steps we follow.',
    steps: [
      { title: '1. Collect Real Questions', description: 'Pull a few hundred shopper questions from email, chat, reviews and returns reasons.' },
      { title: '2. Fill the Gaps', description: 'Add the missing answers to product pages, size charts and policies.' },
      { title: '3. Set the Rules', description: 'Topics it must not answer, discount limits, products to promote or exclude.' },
      { title: '4. Plan the Handoff', description: 'Who takes over in hours, and what happens out of hours.' },
      { title: '5. Test Before Launch', description: 'Run the question list through it and check every answer.' },
      { title: '6. Launch Narrowly', description: 'Start out of hours or on part of the range, then widen.' },
      { title: '7. Read Transcripts Weekly', description: 'Fix wrong answers at the source and add missing facts.' },
    ],
  },

  benefits: {
    eyebrow: 'What Changes',
    heading: 'What Changes With a Well-Run AI Shopping Assistant',
    intro:
      'An AI sales assistant for an online store is worth having when its answers are right and its limits are clear. These are the changes to look for.',
    items: [
      { title: 'Questions Answered Out of Hours', description: 'Shoppers get an answer in the evening instead of the next morning.' },
      { title: 'Better Product Pages', description: 'Gaps found by the assistant are fixed on the pages everyone reads.' },
      { title: 'Fewer Repeat Emails', description: 'Common pre-sale questions stop reaching the inbox.' },
      { title: 'Smarter Handoffs', description: 'Staff pick up conversations with the context already there.' },
      { title: 'Insight From Questions', description: 'Transcripts show what shoppers look for and cannot find.' },
      { title: 'Fit-Related Returns Watched', description: 'Size questions are answered from data, and returns reasons are tracked.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'Assistant or Agent',
    heading: 'AI Shopping Assistant vs AI Shopping Agent',
    paragraphs: [
      'An AI shopping assistant lives on your store and works for you. An AI shopping agent works for the shopper: it searches across stores, compares and, increasingly, checks out on their behalf. The two are now connected by standards. Shopify describes the Universal Commerce Protocol as “an open standard for agents to shop on behalf of buyers”, and offers servers that let agents search a store’s catalog, ask questions about its products and policies, create checkouts and fetch order status. Its earlier Storefront MCP catalog and cart tools have been removed, and merchants who want AI chat on their own store without code are pointed to the Inbox agent.',
      'For a small store, the practical split is this. The assistant on your site is something you configure: its sources, rules, tone, discounts and handoff. Agents elsewhere read the same product data and policies, so the work of making your catalog clear and complete serves both. What the assistant decides, people stay responsible for: Shopify’s own guidance says you are responsible for the accuracy of what the Inbox agent tells customers.',
    ],
    aiDoes: [
      'Answers product and policy questions from your content',
      'Asks questions to narrow the range',
      'Compares options on the points that matter',
      'Looks up orders after the customer signs in',
      'Adds items to the cart where allowed',
      'Hands over with a summary of the conversation',
    ],
    peopleDo: [
      'Write and maintain the product facts and policies',
      'Decide what it must never answer',
      'Set discount limits and product exclusions',
      'Take over handed-off conversations',
      'Read transcripts and fix wrong answers',
    ],
  },

  spotlight: {
    eyebrow: 'Wrong Answers',
    heading: 'AI Shopping Assistant Wrong Answers: The Risk You Own',
    paragraphs: [
      'Every AI assistant will sometimes give a wrong answer, and the store owns it. A wrong answer about fit costs a return; a wrong answer about a material, an allergen, a safety feature or a delivery date can cost far more. In the US, the FTC has said that “Using AI tools to trick, mislead, or defraud people is illegal”, and its rule on consumer reviews bans implying that the reviews you show are all or most of them while hiding negative ones, which matters if an assistant summarises reviews.',
      'The defences are simple and need to be in place before launch. Give the assistant a short list of topics it must not answer and must hand over instead, such as medical or allergy questions, safety, legal terms, custom orders and complaints. Make “I don’t know, let me pass you to the team” an acceptable answer. Test it with your own question list, including awkward ones, and check every reply against the product page. After launch, read a sample of transcripts each week and fix each wrong answer at its source, usually a missing or unclear fact on the product page.',
    ],
    points: [
      { title: 'Never-Answer List', description: 'Health, allergy, safety, legal and complaint questions go to a person.' },
      { title: '“I Don’t Know” Is Fine', description: 'A handoff beats a confident guess.' },
      { title: 'Test Before Launch', description: 'Your real questions, every answer checked against the source.' },
      { title: 'Fix the Source', description: 'Wrong answers are usually missing facts on the product page.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Options',
      heading: 'Shopify AI Shopping Assistant Options and WooCommerce',
      accentWords: 4,
      paragraphs: [
        'On Shopify, the first option to try is the Inbox agent in Shopify Inbox, available on the Basic, Grow, Advanced and Plus plans for stores using new customer accounts. It works only in the store’s chat widget, and can handle all conversations or only those when staff are unavailable. It answers product questions, makes recommendations, helps with order lookups and adds items to the cart. If staff are available, the conversation moves to them with the AI’s context; if not, it gives the customer the store’s email address, because it cannot send email itself.',
        'Help desk and marketing tools offer their own. Gorgias’s Shopping Assistant, part of its AI Agent, works with Shopify stores across chat, email and SMS. Klaviyo’s Customer Agent answers in web chat, email, SMS and WhatsApp, tracks orders and recommends products. Intercom says Fin for Ecommerce integrates natively with Shopify and reaches WooCommerce and other platforms through a catalog connector, and Tidio’s Lyro answers order, shipping and product questions. Zendesk’s agentic shopping assistant is in early access and works with Shopify only. Shopify apps such as Rep AI and Manifest AI offer shopping chat too; alby is no longer listed on the Shopify App Store. WooCommerce’s own AI assistant works in the admin for the store owner, not for shoppers, so WooCommerce stores use a third-party assistant.',
      ],
      points: [
        { title: 'Shopify Inbox Agent', description: 'Built in on Basic and above, with new customer accounts.' },
        { title: 'Help Desk Assistants', description: 'Gorgias, Intercom Fin, Tidio Lyro and Zendesk, with their own handoff.' },
        { title: 'Email Platform Agents', description: 'Klaviyo’s Customer Agent across chat, email, SMS and WhatsApp.' },
        { title: 'WooCommerce', description: 'A third-party assistant; WooCommerce AI is for the admin.' },
      ],
    },
    {
      eyebrow: 'Sizing',
      heading: 'AI Sizing Assistant: Fit Questions Need Fit Data',
      accentWords: 3,
      paragraphs: [
        'Size and fit are the questions shoppers ask most in clothing, footwear and furniture, and the ones an AI sizing assistant answers worst without data. It needs a size chart per product, not one chart for the whole store, with garment measurements, fit notes such as “runs small” or “relaxed fit”, the model’s height and size where shown, and fabric stretch. Returns reasons are the best source of fit notes: if a product is often returned as too small, say so on the page.',
        'Even with good data, the assistant should give guidance, not a guarantee: “Based on the chart, a 38-inch chest suits a medium; customers say it runs slightly small.” Getting size charts and attributes into a consistent structure across a catalog is usually a data job before it is an AI job; our [data and integration](/services/data-and-integration) work covers it.',
      ],
      points: [
        { title: 'Chart per Product', description: 'Garment measurements for each product, not one generic chart.' },
        { title: 'Fit Notes', description: 'Runs small, relaxed fit or true to size, from returns and reviews.' },
        { title: 'Guidance, Not Promises', description: 'The assistant suggests a size and explains why.' },
        { title: 'Track Fit Returns', description: 'Watch returns for size reasons after launch.' },
      ],
    },
    {
      eyebrow: 'Guided Selling',
      heading: 'AI Guided Selling, Product Finders and Discounts',
      accentWords: 4,
      paragraphs: [
        'AI guided selling is the assistant asking the questions a good shop assistant would: who is it for, what will you use it for, what is your budget. It replaces or sits beside a product finder quiz. An AI product finder is more flexible than a quiz, because shoppers can answer in their own words, but a quiz is predictable and easy to test. For a small range with clear choices, a quiz may be the better tool.',
        'Selling behaviour needs rules. Gorgias lets stores choose a selling style, from educational to promotional, which controls how quickly it recommends, how early it mentions discounts and how assertively it tries to close. It can share Shopify discounts and create its own single-use codes, with settings from never to generous and at most one created code per conversation. Stores can promote products, exclude them, or tag them so the assistant never discusses them. Decide these settings deliberately: an assistant that offers a discount to everyone who hesitates teaches shoppers to hesitate.',
      ],
      points: [
        { title: 'Ask, Then Suggest', description: 'Needs and budget first, then two or three options.' },
        { title: 'Quiz or Assistant', description: 'A quiz suits small, clear ranges; an assistant suits varied ones.' },
        { title: 'Selling Style Set', description: 'Educational or promotional, chosen on purpose.' },
        { title: 'Discount Limits', description: 'Which discounts it may offer, and how often.' },
      ],
    },
    {
      eyebrow: 'Orders',
      heading: 'Order Status Questions and Identity Checks',
      accentWords: 3,
      paragraphs: [
        '“Where is my order?” is the most common question a store chat receives, and answering it means showing personal data. The assistant must know it is talking to the customer before it shares anything. Shopify’s Inbox agent prompts the customer to sign in before it shares order information. If your assistant uses an email address and order number instead, treat that as a weaker check and limit what it shows.',
        'Changing orders is a different matter. Cancellations, address changes and refunds affect money and delivery, so we keep them with people or with tightly ruled automations that check the order is unfulfilled first. The checks around orders themselves are covered on [AI order processing automation](/products/ai-ecommerce-automation/ai-order-processing-automation).',
      ],
      points: [
        { title: 'Sign In First', description: 'Order details only after the customer is identified.' },
        { title: 'Show Only What Is Needed', description: 'Status and tracking, not the full order history.' },
        { title: 'Changes Go to People', description: 'Cancellations, address changes and refunds are reviewed.' },
        { title: 'Log Every Lookup', description: 'A record of which orders were shown to whom.' },
      ],
    },
    {
      eyebrow: 'Disclosure',
      heading: 'AI Chatbot Disclosure: Telling Shoppers It Is AI',
      accentWords: 3,
      paragraphs: [
        'Shoppers should know they are talking to AI. In the EU, the AI Act requires providers to design AI systems that interact directly with people so that those people are informed they are interacting with an AI system, unless that is obvious; this applies from 2 August 2026, and the 2026 amendments to the Act did not change it. Shopify’s Inbox agent shows customers a notice that the chat is powered by Shopify and that they are chatting with AI, which cannot be removed.',
        'Whatever the law where you sell, AI chatbot disclosure is good practice: name it as an AI assistant in the widget, say what it can and cannot do, and make it easy to reach a person. Do not give it a human name and photo. Seller rules by country are on [AI automation for e-commerce businesses](/industries/ai-automation-for-ecommerce). None of this is legal advice.',
      ],
      points: [
        { title: 'Say It Is AI', description: 'In the widget, before the first answer.' },
        { title: 'No Human Persona', description: 'No invented name and photo that suggest a person.' },
        { title: 'Explain the Limits', description: 'What it can help with, and how to reach the team.' },
        { title: 'EU From August 2026', description: 'People must be told they are interacting with AI unless obvious.' },
      ],
    },
    {
      eyebrow: 'Privacy',
      heading: 'Transcripts, Cookies and Shopper Data',
      accentWords: 4,
      paragraphs: [
        'Chat transcripts contain names, orders, addresses and sometimes things shoppers should not have typed. Decide how long they are kept, who can read them, and whether the vendor may use them; check each vendor’s data terms before choosing. In the UK, storage on a visitor’s device does not need consent where it is strictly necessary for a service the visitor asked for. Since 5 February 2026 there is a further exception where its only purpose is to adapt the website’s appearance or functionality to the visitor’s preferences, provided visitors are told clearly and given a simple, free way to object.',
        'If transcripts feed marketing, people have the right under the UK GDPR to object to their data being used for direct marketing, including related profiling, and processing for that purpose must then stop. Keep the assistant’s data use to answering the shopper unless they have agreed to more.',
      ],
      points: [
        { title: 'Set a Retention Period', description: 'Keep transcripts only as long as they are useful.' },
        { title: 'Limit Who Reads Them', description: 'Staff access by role, with a log.' },
        { title: 'Check Vendor Terms', description: 'Whether conversations are used to train models.' },
        { title: 'Marketing Needs Care', description: 'Shoppers can object to marketing use of their data.' },
      ],
    },
    {
      eyebrow: 'Cost',
      heading: 'AI Shopping Assistant Cost: How Vendors Bill',
      accentWords: 4,
      paragraphs: [
        'AI shopping assistant cost is rarely a flat fee, and each vendor counts something different. Gorgias bills per automated interaction, with an additional outcome-based fee when its AI Agent resolves a ticket without a person. Klaviyo counts Customer Agent resolutions. Intercom bills Fin per outcome, at most once per conversation. Tidio’s plans count conversations, with AI and human chats sharing one limit. Zendesk prices its AI agents on successful outcomes, and Rep AI bills per thousand sessions. We did not find a published charge basis for Shopify’s Inbox agent.',
        'Compare tools on your expected monthly conversations, and on what happens when a plan limit is reached. How each vendor defines a resolution, and why it matters, is covered on our [AI chatbot software](/products/ai-customer-support/ai-chatbot-software) page; for chatbots beyond the store, see [AI chatbots](/solutions/ai-chatbots). Prices change often, so we compare them on the day with your volumes.',
      ],
      points: [
        { title: 'Per Interaction or Outcome', description: 'Gorgias, Intercom Fin and Zendesk count handled or resolved requests.' },
        { title: 'Per Resolution', description: 'Klaviyo counts Customer Agent resolutions.' },
        { title: 'Per Conversation or Session', description: 'Tidio counts conversations; Rep AI counts sessions.' },
        { title: 'Check the Limit', description: 'What happens to chats when a plan limit is reached.' },
      ],
    },
    {
      eyebrow: 'Measuring',
      heading: 'Measuring an AI Shopping Assistant With Low Traffic',
      accentWords: 4,
      paragraphs: [
        'Vendors report sales “influenced” by the assistant, and those numbers flatter it: shoppers who start a chat are often already keen to buy. With the traffic of a small store, a proper split test can take months. So measure what you can see directly. Read a sample of transcripts each week and mark each answer right, wrong or handed over. Track how often it hands over, why, and how quickly staff pick up. Count the questions it could not answer, by topic.',
        'Then look at the store numbers around it, without claiming cause: pre-sale emails per week, returns for fit reasons, and conversion for shoppers who chatted against those who did not, read with the bias in mind. A short weekly summary can be built with our [reporting automation](/solutions/reporting-automation) work.',
      ],
      points: [
        { title: 'Answer Accuracy', description: 'A weekly sample marked right, wrong or handed over.' },
        { title: 'Handoffs and Pick-Up', description: 'How often it hands over, why, and how fast staff respond.' },
        { title: 'Unanswered Topics', description: 'Questions it could not answer, grouped by topic.' },
        { title: 'Read Sales Claims Carefully', description: 'Chatters are often already keen buyers.' },
      ],
    },
    {
      eyebrow: 'Outside Your Store',
      heading: 'AI Shopping Agents Outside Your Store',
      accentWords: 4,
      paragraphs: [
        'Shoppers also ask assistants that are not yours. OpenAI says product data for Shopify merchants is already integrated into ChatGPT through Shopify Catalog, with no extra work needed. In March 2026 it changed course on Instant Checkout, letting merchants use their own checkout while it focuses on product discovery, and in November 2026 it began letting eligible businesses build a Business Agent in ChatGPT. Google’s agentic checkout buys on the merchant’s site at the customer’s direction and is available for select merchants.',
        'If you want to sell on ChatGPT or Google’s AI surfaces, the work is the same as for your own assistant: complete, accurate product data and clear policies. The channels and their rules are covered on [AI e-commerce automation](/products/ai-ecommerce-automation); agents more generally on [AI agents for business](/products/ai-agents-platforms).',
      ],
      points: [
        { title: 'ChatGPT', description: 'Shopify product data reaches it through Shopify Catalog.' },
        { title: 'Your Own Checkout', description: 'Since March 2026, merchants can use their own checkout from ChatGPT.' },
        { title: 'Business Agents', description: 'Eligible businesses can build one in ChatGPT since November 2026.' },
        { title: 'Same Groundwork', description: 'Clear product data and policies serve every assistant.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A Tea Shop That Answers After Hours',
      accentWords: 4,
      paragraphs: [
        'An illustration, not a client case. A UK online tea and teaware shop on Shopify’s Basic plan, run by two people, gets most of its pre-sale questions in the evening: caffeine levels, brewing times, whether a teapot is dishwasher safe, gift wrapping, and delivery to Europe. Some ask whether a tea helps with sleep or digestion. Answers arrive the next morning, and some shoppers have gone.',
        'Product pages are updated first: caffeine level, brewing guide and origin for each tea; materials and care for each teapot; a clear delivery and returns policy. The Inbox agent is switched on for out-of-hours conversations only, with the AI notice shown. Health questions are on its never-answer list and get a standard reply pointing to the product facts and a doctor. Order questions require sign-in. A weekly sample of transcripts is read on Monday, and missing facts go back onto the product pages. The store automations around it are covered on [AI ecommerce automation software](/products/ai-ecommerce-automation/ai-ecommerce-automation-software), and the support side on [customer support automation](/solutions/customer-support-automation).',
      ],
      points: [
        { title: 'Starting Point', description: 'Evening questions answered the next morning; health questions asked.' },
        { title: 'Data First', description: 'Caffeine, brewing, materials, care and policies on every page.' },
        { title: 'Narrow Launch', description: 'Out of hours only, with the AI notice and a never-answer list.' },
        { title: 'What Stays Human', description: 'Health questions, complaints, refunds and the weekly transcript review.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When an AI Shopping Assistant Is Not the Answer',
      accentWords: 4,
      paragraphs: [
        'An assistant helps when shoppers have real questions before buying and the answers can be written down. It helps less for a small range of simple products, where a clear product page and FAQ do the job, and it is risky where answers depend on personal circumstances, such as health products, prescription items or regulated goods. If nobody will read the transcripts, wrong answers will go unnoticed.',
        'It also does not replace your team or your checkout. We do not provide voice shopping, payment in chat or a recommendation engine of our own, and we do not give legal advice. We help you choose an assistant, prepare what it reads, set its rules and connect it to your store.',
      ],
      points: [
        { title: 'Simple Range', description: 'Good product pages and an FAQ may be enough.' },
        { title: 'Personal Advice Needed', description: 'Health and regulated products need people.' },
        { title: 'No One Reading', description: 'Unread transcripts hide wrong answers.' },
        { title: 'Outside Our Scope', description: 'Voice shopping, payment in chat, our own engine and legal advice.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who an AI Shopping Assistant Is For',
    items: [
      { title: 'Stores With Pre-Sale Questions', description: 'Products where fit, materials or compatibility decide the sale.' },
      { title: 'Small Teams', description: 'Stores where nobody can answer chat in the evening or at weekends.' },
      { title: 'Shopify Stores', description: 'Stores ready to try the Inbox agent before buying an app.' },
      { title: 'WooCommerce Stores', description: 'Stores choosing a third-party assistant for shoppers.' },
      { title: 'Varied Ranges', description: 'Catalogs where guided finding beats browsing.' },
      { title: 'Stores Selling Abroad', description: 'Shops answering delivery and returns questions across countries.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Tools an AI Shopping Assistant Connects',
    paragraphs: [
      'The assistant usually lives in your store or help desk. Our work is around it: product data and size charts brought into a consistent shape, a knowledge base of facts it can use, handoffs routed to the right person, transcripts summarised weekly, and missing-answer reports sent to whoever owns product pages. We build these in [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services), often with [Airtable](/platforms/airtable-automation-services) as the list of open product-data fixes.',
      'Wider connections to stock, orders and other systems are covered by [AI integration services](/products/general-ai-automation/ai-integration-services). What can be connected in your set-up is confirmed during the audit.',
    ],
    groups: [
      { label: 'Stores', items: ['Shopify', 'Shopify Inbox', 'WooCommerce'] },
      { label: 'Assistants', items: ['Inbox agent', 'Gorgias Shopping Assistant', 'Klaviyo Customer Agent', 'Intercom Fin', 'Tidio Lyro', 'Zendesk'] },
      { label: 'Shopify Apps', items: ['Rep AI', 'Manifest AI'] },
      { label: 'Agent Standards', items: ['Universal Commerce Protocol', 'Shop MCP'] },
      { label: 'Workflow', items: ['Zapier', 'Make', 'n8n', 'Airtable', 'Google Sheets'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Set Up Your Shopping Assistant With Clickmasters',
    intro:
      'Clickmasters is an AI automation agency. We do not sell an assistant, so we can start with the one your store already has and recommend another only when it falls short.',
    items: [
      { title: 'Questions First', description: 'We start from your shoppers’ real questions, not a demo script.' },
      { title: 'Data Before AI', description: 'Product facts, size charts and policies are fixed before launch.' },
      { title: 'Clear Limits', description: 'A never-answer list, discount limits and handoff rules agreed with you.' },
      { title: 'Tested on Your Range', description: 'Every answer in the test set is checked against the source.' },
      { title: 'Labelled as AI', description: 'Shoppers always know they are talking to an assistant.' },
      { title: 'You Own Everything', description: 'Accounts and set-up are in your name. You pay software costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Set Up Your Shopping Assistant',
    intro:
      'We start with a sample of your shoppers’ questions and your product pages. It begins with a [free automation audit](/free-automation-audit). If you want a wider plan for AI across the business first, our [AI strategy advisory](/services/ai-strategy-advisory) covers that.',
    steps: [
      { title: 'Free Audit', description: 'We review your questions, product pages, policies and current chat.' },
      { title: 'Data Fixes', description: 'Missing facts, size charts and policies are added where shoppers need them.' },
      { title: 'Tool Choice', description: 'The built-in assistant or another tool, with reasons written down.' },
      { title: 'Rules and Handoff', description: 'Never-answer topics, discounts, exclusions and handoff are set.' },
      { title: 'Test and Launch', description: 'Your question list is tested, then a narrow launch.' },
      { title: 'Handover', description: 'You get the rules, the test set and a weekly review routine.' },
    ],
    note: 'Your written quote covers scope, tools, deliverables, software costs and timeline. Software subscriptions are billed to you by each vendor.',
  },

  cta: {
    bandHeading: 'Find out what your shoppers ask that your store cannot answer',
    heading: 'Answer Shoppers’ Questions Truthfully, Day and Night',
    description:
      'Book a free, no-obligation shopping assistant audit. We will look at your shoppers’ questions and your product pages, and show what an assistant could answer well and what it should hand over.',
    primary: { text: 'Book a Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Shopping Assistant: Common Questions',
  faqSideText: 'Not sure an assistant would help your store? Bring a sample of shopper questions to a free audit.',
  faqs: [
    {
      question: 'What is an AI shopping assistant?',
      answer:
        'A chat helper on your store that answers shoppers’ questions from your product catalog, policies and pages, helps them find and compare products, and hands over to your team when it cannot help.',
    },
    {
      question: 'How is it different from a chatbot?',
      answer:
        'A support chatbot mainly resolves problems after a sale. A shopping assistant helps before one, with product questions, guided finding and comparisons. Many tools now do both.',
    },
    {
      question: 'Does Shopify have a built-in AI shopping assistant?',
      answer:
        'Yes. The Inbox agent in Shopify Inbox answers product questions, recommends products, helps with order lookups and adds items to the cart. It needs new customer accounts and works in the store’s chat widget.',
    },
    {
      question: 'Can I use one on WooCommerce?',
      answer:
        'Yes, through a third-party assistant such as a help desk or chat app with a WooCommerce connection. WooCommerce’s own AI assistant is for managing the store in the admin, not for shoppers.',
    },
    {
      question: 'Where does the assistant get its answers?',
      answer:
        'From your product catalog, policies, pages and any knowledge base you add. If a fact is not written down, it cannot answer reliably, so the first job is filling gaps on product pages.',
    },
    {
      question: 'What if it gives a wrong answer?',
      answer:
        'The store is responsible for what it says. Give it a list of topics to hand over, test it with your real questions before launch, and read transcripts weekly, fixing wrong answers at the source.',
    },
    {
      question: 'Do I have to tell shoppers it is AI?',
      answer:
        'In the EU, from 2 August 2026, people must be told when they are interacting with an AI system unless it is obvious. It is good practice everywhere. Shopify’s Inbox agent shows an AI notice automatically.',
    },
    {
      question: 'Can it give discounts?',
      answer:
        'Some can. Gorgias’s Shopping Assistant can share Shopify discounts or create single-use codes within limits you set. Decide deliberately, so shoppers are not taught to wait for a code.',
    },
    {
      question: 'Can it tell customers where their order is?',
      answer:
        'Yes, once the customer is identified. Shopify’s Inbox agent asks the customer to sign in before sharing order information. Cancellations and changes should stay with people.',
    },
    {
      question: 'How much does an AI shopping assistant cost?',
      answer:
        'It depends on the vendor’s billing unit: per automated interaction, resolution, outcome, conversation or session. Compare tools on your expected monthly conversations and check what happens at the plan limit.',
    },
    {
      question: 'How do I know it is working?',
      answer:
        'Read a weekly sample of transcripts and mark answers right or wrong, track handoffs and unanswered topics, and treat vendor sales figures with care, since shoppers who chat are often already keen.',
    },
    {
      question: 'Do you sell a shopping assistant?',
      answer:
        'No. We help you choose one, starting with what your store already has, prepare the product data it reads, set its rules and connect it to your store.',
    },
  ],
};
