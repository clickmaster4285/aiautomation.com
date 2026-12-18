// content/products/ai-marketing-automation.ts
// Copy + SEO for /products/ai-marketing-automation.
//
// Accuracy rules for this page (keep them when editing):
// - Only capabilities already stated elsewhere on the site (marketing automation hub, HubSpot platform
//   page, marketing agencies and e-commerce industry pages, lead generation automation hub, GoHighLevel).
// - Channels Clickmasters builds for: email, social (scheduling + content), website forms/personalization,
//   ad copy drafting. Do NOT add SMS or WhatsApp marketing. Google Ads and Meta are named only as
//   third-party AI features the client controls (dated facts); Clickmasters does not buy media or
//   manage ad budgets.
// - No statistics, prices, testimonials or guarantees about Clickmasters. Third-party facts (research,
//   laws, vendor billing, ad-platform controls) must be dated and sourced in
//   content/seo-content/products-ai-marketing-automation-seo/06.
// - It is a system Clickmasters builds on the client's marketing stack — not a standalone SaaS app.
// - AI drafts; people approve every customer-facing word, offer and claim (same policy as
//   /solutions/marketing-automation). AI never invents statistics, reviews, testimonials or results.
//
// Keyword ownership (content/seo-content/products-ai-marketing-automation-seo/05): this page owns "AI marketing
// automation", "AI-powered marketing automation", "marketing automation platform", "automated marketing
// software" and "marketing workflow automation". The five child pages own their own terms (AI marketing
// automation software, AI email automation, AI social media automation, AI SEO automation tools, AI
// campaign management software); /solutions/marketing-automation owns "marketing automation" services,
// agency, B2B, lifecycle and customer journey terms.
//
// Inline links use [anchor text](/path). The page renders them with next/link.
// Rewritten 8 Dec 2026: the copy carries more contextual links than the original five.
// Every link used is listed in `internalLinks` below and was checked against a production build.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from './types';

export const AI_MARKETING_AUTOMATION_PATH = '/products/ai-marketing-automation';

export const aiMarketingAutomationSeo: HubSeo = {
  name: 'AI Marketing Automation',
  path: AI_MARKETING_AUTOMATION_PATH,
  title: 'AI Marketing Automation on Your Own Stack | Clickmasters',
  description:
    'AI marketing automation inside the tools you already pay for: drafts your team approves, segments you can explain and reports you can trust. Book an audit.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Marketing Automation', path: AI_MARKETING_AUTOMATION_PATH },
  ],
};

export const aiMarketingAutomationKeywords = [
  'AI marketing automation',
  'AI-powered marketing automation',
  'AI for marketing automation',
  'marketing automation platform',
  'automated marketing software',
  'marketing workflow automation',
  'AI campaign automation',
  'AI lead nurturing',
];

// Contextual internal links used in the copy below (all verified to resolve, 8 Dec 2026).
export const internalLinks = [
  { anchor: 'marketing automation', href: '/solutions/marketing-automation', section: 'What Is AI Marketing Automation?' },
  { anchor: 'AI marketing automation software', href: '/products/ai-marketing-automation/ai-marketing-automation-software', section: 'What Is AI Marketing Automation?' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What the AI Actually Does' },
  { anchor: 'AI email automation', href: '/products/ai-marketing-automation/ai-email-automation', section: 'Core Capabilities' },
  { anchor: 'AI social media automation', href: '/products/ai-marketing-automation/ai-social-media-automation', section: 'Core Capabilities' },
  { anchor: 'AI campaign management software', href: '/products/ai-marketing-automation/ai-campaign-management-software', section: 'Core Capabilities' },
  { anchor: 'reporting automation', href: '/solutions/reporting-automation', section: 'Measuring What AI Adds' },
  { anchor: 'AI Sales CRM', href: '/products/ai-sales-crm', section: 'Where AI Helps' },
  { anchor: 'sales automation vs marketing automation', href: '/blog/sales-automation-vs-marketing-automation', section: 'Where AI Helps' },
  { anchor: 'AI Customer Support', href: '/products/ai-customer-support', section: 'Where AI Helps' },
  { anchor: 'lead generation automation', href: '/solutions/lead-generation-automation', section: 'AI Lead Nurturing' },
  { anchor: 'HubSpot automation', href: '/platforms/hubspot-automation-services', section: 'Built-In Platform AI' },
  { anchor: 'AI SEO automation tools', href: '/products/ai-marketing-automation/ai-seo-automation-tools', section: 'AI Content and Search' },
  { anchor: 'document automation', href: '/solutions/document-automation', section: 'AI Content and Search' },
  { anchor: 'marketing agencies', href: '/industries/ai-automation-for-marketing-agencies', section: 'The Rules' },
  { anchor: 'online stores', href: '/industries/ai-automation-for-ecommerce', section: 'Worked Example' },
  { anchor: 'marketing automation built on HubSpot', href: '/platforms/hubspot-automation-services', section: 'Integrations' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Integrations' },
  { anchor: 'CRM automation', href: '/solutions/crm-automation', section: 'Integrations' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'Not a Fit' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Getting Started' },
] as const;

export const aiMarketingAutomation: ProductPageContent = {
  hero: {
    badge: 'AI Marketing Automation',
    heading: 'AI Marketing Automation That Drafts, Sorts and Reports',
    accentWords: 4,
    subheading:
      'We add AI to the marketing and CRM tools you already use: first drafts your team approves, segments built on rules you can explain, and reports that update themselves. Your team keeps the strategy, the offers and the final word.',
    primaryCta: { text: 'Book a Free Marketing Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-marketing-automation/og.webp',
    imageAlt:
      'AI Marketing Automation by Clickmasters: AI drafts, segments and campaign reports built into your existing marketing and CRM tools, with your team approving every message.',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Drafts your team approves', 'Segments you can explain', 'Built-in platform AI', 'Brand and claim checks', 'Self-updating reports', 'Holdout measurement'],
  },

  intro: {
    eyebrow: 'What It Is',
    heading: 'What Is AI Marketing Automation?',
    paragraphs: [
      'AI marketing automation is marketing automation with a layer of AI that can read, sort and write. The automation decides timing: who receives which message, when, and what happens after they act. The AI does the work in between that used to need a person at a keyboard: drafting an email in your brand voice, tagging a new lead by what they asked about, turning a webinar into social posts, or summarising what last month’s campaigns did.',
      'The journeys, triggers, consent rules and deliverability underneath are the same ones we build in our [marketing automation](/solutions/marketing-automation) work. This page is about the AI layer on top: what it is good at, what it costs in the tools you already pay for, where it goes wrong, and how to keep your team in charge of what goes out under your name. If you want the system view, with workflows, segments, drafting and reporting run as one setup, the [AI marketing automation software](/products/ai-marketing-automation/ai-marketing-automation-software) page goes into that in detail.',
      'Almost every marketing platform now sells AI features, and many teams already pay for some of them. What is usually missing is not another tool but the design: which tasks the AI may do, which sources it may write from, which claims it must never make, who approves what, and how anyone finds out whether it helped. That design is the work we do.',
    ],
    problems: [
      'Every campaign waits on copy, and the same few people write all of it.',
      'An AI writing feature is switched on, but nobody checks its drafts against brand or product facts.',
      'Leads are sorted by hand, or not at all, so follow-up depends on who is in that day.',
      'Open rates still drive decisions, even though many of them are no longer real.',
      'Reporting takes a day of exports, and nobody can say what the automation actually added.',
    ],
  },

  explainer: {
    eyebrow: 'What the AI Actually Does',
    heading: 'What AI Adds to Marketing Automation, and What Stays Rule-Based',
    paragraphs: [
      'Most marketing automation is still, rightly, rules. A form fill adds a tag, a tag starts a sequence, a purchase stops it. Rules are cheap, predictable and easy to audit, and nothing about AI changes that. AI earns its place in the steps where a rule cannot cope with free text or where a person would otherwise write something from scratch. It is the same split we use in all our [AI workflow automation](/services/ai-workflow-automation): rules for anything exact, AI for reading and drafting, people for decisions.',
      'In practice that means four jobs. Reading: working out what a form message, reply or chat is about, and tagging it. Drafting: producing first versions of emails, social posts, landing page copy and ad text from your approved messaging. Summarising: turning campaign data into a short note on what changed. And suggesting: proposing segments, subject lines or send times for a person to accept or reject. None of these jobs needs the AI to send anything on its own.',
      'What stays rule-based matters as much. Consent, unsubscribes, suppression lists, frequency caps, prices, offers and discount codes are never left to a model. A model that writes “20% off” when the offer is 10% creates a real problem with a real customer, so offers are inserted from fields your team controls, not generated.',
    ],
    points: [
      { title: 'Reading', description: 'Free-text form answers, replies and chats are classified by topic and intent, then tagged in your CRM.' },
      { title: 'Drafting', description: 'First versions of emails, posts, landing copy and ad text, written from your approved messaging and product facts.' },
      { title: 'Summarising', description: 'Campaign and journey results turned into a short written note on what changed and where to look.' },
      { title: 'Rules, Not AI', description: 'Consent, unsubscribes, suppression, frequency caps, prices and offers always run on fixed rules and fields.' },
    ],
  },

  features: {
    eyebrow: 'Core Capabilities',
    heading: 'Core Capabilities of Clickmasters AI Marketing Automation',
    intro:
      'Each capability is configured around your audience, brand voice and existing stack, and your team approves anything customer-facing. Email gets its own deep dive on the [AI email automation](/products/ai-marketing-automation/ai-email-automation) page, social content on the [AI social media automation](/products/ai-marketing-automation/ai-social-media-automation) page, and planning whole campaigns across channels on the [AI campaign management software](/products/ai-marketing-automation/ai-campaign-management-software) page.',
    items: [
      { title: 'Brand-Grounded Drafting', description: 'Drafts are written from a brand guide, approved messaging and product facts you maintain, not from the open internet.' },
      { title: 'Claim and Offer Checks', description: 'Drafts are checked for prices, offers, product claims and banned phrases before a person sees them, and flagged where they differ from your fields.' },
      { title: 'Lead and Reply Classification', description: 'Form messages, replies and chats are read, tagged by topic and intent, and routed to the right journey or person.' },
      { title: 'Segments You Can Explain', description: 'Segments built on behaviour and fields you can name, with AI suggestions reviewed before they are used.' },
      { title: 'Content Repurposing', description: 'A webinar, guide or case study turned into email, social and landing page drafts in one approval flow.' },
      { title: 'Approval Workflows', description: 'Every draft lands in a review step with the source material beside it, and nothing is scheduled until it is approved.' },
      { title: 'Self-Updating Reports', description: 'Campaign, journey and segment results reported from live data, with a short AI-written summary on top.' },
      { title: 'Holdout Measurement', description: 'A small group that does not receive a journey, so you can see what the automation added rather than guess.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'How AI Marketing Automation Works, From Brief to Measured Result',
    intro:
      'Each step is a workflow inside your marketing and CRM tools. Fixed rules handle consent and timing, AI handles reading and drafting, and your team approves.',
    steps: [
      { title: 'Ground', description: 'A brand guide, approved messaging, product facts and banned claims are written down once. The AI drafts only from these sources.' },
      { title: 'Capture and Classify', description: 'Leads, replies and customer events arrive from forms, your store and the CRM. Free text is read and tagged, and consent is recorded with each contact.' },
      { title: 'Draft', description: 'For each campaign or journey step, the AI drafts copy from the brief and the approved sources, with prices and offers pulled from fields, not written.' },
      { title: 'Check and Approve', description: 'Drafts are checked for claims, offers and tone, then a named person approves, edits or rejects them. Nothing is scheduled without approval.' },
      { title: 'Send on Rules', description: 'Approved messages go out through your platform on triggers, consent and frequency rules, with unsubscribes and suppression handled automatically.' },
      { title: 'Measure Against a Holdout', description: 'Results are reported from live data and compared with a group that did not receive the journey, and the team decides what to change.' },
    ],
  },

  benefits: {
    eyebrow: 'Business Benefits',
    heading: 'What Marketing Teams Get From It',
    intro:
      'The value is in how the marketing team spends its week. We do not promise open rates, revenue or savings; we agree what to measure before launch and report it honestly afterwards.',
    items: [
      { title: 'Faster First Drafts', description: 'Writers edit a grounded draft instead of starting from a blank page, so approval replaces most of the writing.' },
      { title: 'Fewer Off-Brand Mistakes', description: 'Claim and offer checks catch wrong prices, old products and banned phrases before a person reviews the copy.' },
      { title: 'Leads Sorted on Arrival', description: 'Free-text enquiries are tagged and routed straight away, so follow-up does not depend on who checks the inbox.' },
      { title: 'More From Each Asset', description: 'One webinar or guide becomes a set of emails, posts and pages without being rewritten from scratch each time.' },
      { title: 'Honest Measurement', description: 'Holdout groups show what a journey added, instead of crediting automation with sales that would have happened anyway.' },
      { title: 'Less Reporting Work', description: 'Dashboards update themselves and a short summary says what changed, so the reporting day becomes a reading hour.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'Where AI Helps',
    heading: 'Where AI Helps Your Marketing Team, and Where People Decide',
    paragraphs: [
      'The evidence on personalisation is real but narrower than the claims made for it. In a field experiment published in Marketing Science in 2018, Sahni, Wheeler and Chintagunta found that adding the recipient’s name to an email subject line raised the probability of opening it and of generating a sales lead, and reduced unsubscribes. That is a small, specific change with a measured effect, which is the kind of personalisation worth automating. Large claims about AI multiplying revenue rarely come with an experiment behind them, and we do not repeat them.',
      'So the split is simple. AI reads, sorts, drafts and summarises; people set the strategy, choose the offers, approve every customer-facing word and decide what the numbers mean. When a lead is ready for a conversation, it moves to sales with its history, where the [AI Sales CRM](/products/ai-sales-crm) takes over routing and follow-up. Where that line should sit is covered in [sales automation vs marketing automation](/blog/sales-automation-vs-marketing-automation). When a customer needs help rather than another campaign, the conversation belongs in [AI Customer Support](/products/ai-customer-support), and marketing journeys pause for that contact.',
    ],
    aiDoes: [
      'Reads and tags free-text form answers, replies and chats',
      'Drafts emails, social posts, landing copy and ad text from approved sources',
      'Checks drafts for prices, offers, product claims and banned phrases',
      'Suggests segments, subject lines and send times for review',
      'Repurposes long content into channel-sized drafts',
      'Summarises campaign and journey results in plain language',
    ],
    peopleDo: [
      'Set strategy, positioning, audiences and budgets',
      'Choose offers, prices and discount codes',
      'Approve every customer-facing message before it is scheduled',
      'Decide which segments and journeys to run',
      'Own consent, data protection and brand decisions',
      'Interpret results and decide what to change',
    ],
  },

  spotlight: {
    eyebrow: 'AI Lead Nurturing',
    heading: 'AI Lead Nurturing That Reads What Leads Actually Say',
    paragraphs: [
      'Most nurture sequences treat every lead the same because the only thing the system can read is which form they filled in. The useful information is often in the free-text box: the problem they described, the product they named, the date they mentioned. AI lead nurturing reads that text, tags the lead, and sends it into the journey that matches, so a lead who wrote “we need this before our spring launch” does not get the same six-week drip as one who wrote “just researching”.',
      'Nurture starts where capture ends. The way leads arrive, are matched and recorded is covered by our [lead generation automation](/solutions/lead-generation-automation) work; this page picks up from the moment a lead is in your CRM with consent recorded. Sales-ready signals, such as a pricing page visit after a demo request or a reply that asks for a call, hand the lead to a person with the conversation attached rather than sending another automated email.',
    ],
    points: [
      { title: 'Intent From Free Text', description: 'What a lead wrote is read and tagged, and the tag decides which journey they enter.' },
      { title: 'Replies Stop the Sequence', description: 'A real reply ends the automated sequence and goes to a person, so nobody receives a scripted email after asking a question.' },
      { title: 'Signals, Not Scores Alone', description: 'Hand-offs are triggered by actions you can name, such as a reply or a pricing visit, with any score explained on the record.' },
      { title: 'Context for Sales', description: 'The lead reaches a rep with source, conversation and AI summary, not as a bare name.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Built-In Platform AI',
      heading: 'The AI Your Marketing Platform Already Includes, and How It Is Billed',
      accentWords: 4,
      paragraphs: [
        'Before anything is built, it is worth knowing what you already pay for. Every major marketing platform now includes AI, and each bills for it differently. As of December 2026: HubSpot’s Breeze Assistant is free to use, while its content agent uses HubSpot Credits for each piece it generates, such as a blog post, landing page or email, and credits reset each month without rolling over. Klaviyo includes a monthly allowance for its Composer AI tool on every plan, measured in AI credits, with add-ons for more. Mailchimp offers its generative AI features at no extra cost on Standard and Premium plans, in beta and in selected countries, but not on Free or Essentials. ActiveCampaign includes a monthly pool of AI credits on every plan, with core actions not drawing on it. Brevo includes its Aura AI content generation on all plans, with AI send-time optimisation from Standard and AI segmentation from Professional.',
        'The billing basis matters more than the headline. A credit-per-draft model rewards writing fewer, better briefs; an allowance model means heavy use in one busy month can run out. During the audit we list the AI features your plan includes, estimate what your volume would use, and build a custom AI step only where the built-in one cannot do the job, for example when drafts need product facts from a system the platform cannot reach. Where HubSpot is your system of record, our [HubSpot automation](/platforms/hubspot-automation-services) work covers its workflows and credits in detail.',
      ],
      points: [
        { title: 'HubSpot', description: 'Breeze Assistant free; content agent uses HubSpot Credits per piece generated; credits reset monthly.' },
        { title: 'Klaviyo', description: 'Monthly Composer AI allowance on every plan, measured in AI credits, with paid add-ons.' },
        { title: 'Mailchimp and ActiveCampaign', description: 'Mailchimp generative AI on Standard and Premium at no extra cost; ActiveCampaign a monthly AI credit pool on every plan.' },
        { title: 'Brevo', description: 'Aura AI content generation on all plans; send-time optimisation from Standard; AI segmentation from Professional.' },
      ],
    },
    {
      eyebrow: 'Ad Platform AI',
      heading: 'AI Inside Google Ads and Meta: The Controls Your Team Keeps',
      accentWords: 4,
      paragraphs: [
        'Ad platforms now automate a large part of targeting and creative with their own AI, and some of it is switched on by default. Google’s AI Max for Search campaigns turns on final URL expansion when you opt in, which lets Google choose landing pages; it can be switched off, or limited with URL exclusions, and brand inclusions and exclusions control which brand searches the campaign serves. Performance Max campaigns accept up to 10,000 campaign-level negative keywords and, since 2025, report results by channel. On Meta, Advantage+ creative enhancements such as visual touch-ups and added overlays may be on by default and can be turned off feature by feature, and Meta recommends previewing ads before they go live.',
        'We do not buy media or manage ad budgets. What we do is make sure the inputs your team controls are right: ad copy drafted from the same approved messaging as everything else, brand and URL rules written down and checked, and lead outcomes from your CRM available to send back to the ad platforms where you choose to. The point is that an AI-generated headline or a page the platform picked should never surprise the person who signs off the campaign.',
      ],
      points: [
        { title: 'Google AI Max', description: 'Final URL expansion is on when you opt in; it can be turned off or limited with URL exclusions; brand inclusions and exclusions are available.' },
        { title: 'Performance Max', description: 'Up to 10,000 campaign-level negative keywords, and channel-level performance reporting.' },
        { title: 'Meta Advantage+', description: 'Creative enhancements may be on by default and can be turned off one by one; preview before launch.' },
        { title: 'Our Part', description: 'Approved ad copy, written brand and URL rules, and CRM outcomes ready to share; no media buying.' },
      ],
    },
    {
      eyebrow: 'AI Content and Search',
      heading: 'AI-Written Content and Search: What Google Says',
      accentWords: 3,
      paragraphs: [
        'Using AI to help write web content is not against Google’s rules. Google’s guidance, first published in February 2023, says it rewards helpful content however it is produced. What it penalises is volume without value: in March 2024 Google added a scaled content abuse policy aimed at many pages generated mainly to manipulate rankings, whether by automation, people or both, and its current spam policies give mass AI-generated pages without added value as an example. Google’s own advice is to fact-check and review AI-generated content before publishing.',
        'That shapes how we build content workflows. AI drafts start from your expertise, such as a sales call transcript, a product spec or an interview with your team, so the page says something only you can say. A person checks facts and adds what the draft is missing, and nothing is published in bulk. Search-specific workflows are covered on the [AI SEO automation tools](/products/ai-marketing-automation/ai-seo-automation-tools) page, and generating structured documents such as proposals or datasheets from templates is [document automation](/solutions/document-automation) work.',
      ],
      points: [
        { title: 'Allowed', description: 'AI-assisted content that is accurate, original and helpful, reviewed by a person before it is published.' },
        { title: 'Penalised', description: 'Many low-value pages generated mainly to rank, by AI or by people (scaled content abuse, March 2024).' },
        { title: 'Start From Expertise', description: 'Drafts built from your calls, specs and interviews, so the page carries knowledge only you have.' },
        { title: 'No Bulk Publishing', description: 'Each page is reviewed and published on its own, never generated and pushed live in batches.' },
      ],
    },
    {
      eyebrow: 'The Rules',
      heading: 'Rules for AI Marketing Content: Reviews, Disclosure, Copyright and Profiling',
      accentWords: 4,
      paragraphs: [
        'AI must never write fake reviews or testimonials. The US Federal Trade Commission’s rule on consumer reviews and testimonials took effect on 21 October 2024; it bans fake reviews, including ones attributed to people who do not exist, and the FTC named AI-generated reviews as a concern when it made the rule. The FTC also updated its Endorsement Guides in June 2023, covering how endorsements and influencer posts must disclose their connection to a brand. Our builds draft review requests to real customers; they never draft reviews.',
        'Disclosure rules for AI-generated media are arriving. From 2 August 2026, the EU AI Act requires businesses that use AI to generate or manipulate image, audio or video content that looks like real people, places or events (deep fakes) to disclose that it is artificial, with lighter rules for clearly artistic, satirical or fictional work. In the US, the Copyright Office’s report of 29 January 2025 concluded that purely AI-generated material is not protected by copyright, though human selection, arrangement and changes can be. If owning your marketing assets matters, people need to shape them, which is one more reason the review step exists. This is especially relevant for [marketing agencies](/industries/ai-automation-for-marketing-agencies) producing work for clients.',
        'Segmentation is profiling. Under the GDPR, people have an absolute right to object to direct marketing, including profiling for that purpose, and once they object their data must not be used for it. Consent, unsubscribes and objections are therefore handled by rules, logged, and respected by every AI step that reads contact data. This is general information, not legal advice; your counsel should confirm the rules for your markets.',
      ],
      points: [
        { title: 'No Fake Reviews', description: 'Banned under the FTC rule in force since 21 October 2024; AI drafts review requests, never reviews.' },
        { title: 'Disclose Synthetic Media', description: 'EU AI Act disclosure for realistic AI-generated images, audio and video from 2 August 2026.' },
        { title: 'Copyright Needs People', description: 'Purely AI-generated material is not protected in the US (Copyright Office, January 2025).' },
        { title: 'Objections Are Absolute', description: 'GDPR right to object to direct marketing, including profiling, enforced by rules in every journey.' },
      ],
    },
    {
      eyebrow: 'Measuring What AI Adds',
      heading: 'How to Tell Whether AI Marketing Automation Is Working',
      accentWords: 3,
      paragraphs: [
        'Two things make marketing results easy to misread. The first is opens. Since Apple introduced Mail Privacy Protection in 2021, Apple Mail can load email content privately in the background, so an open recorded for those readers does not show that a person read anything. AI features that choose send times or score engagement from opens inherit that noise, which is why we base decisions on clicks, replies, visits and purchases instead.',
        'The second is that marketing effects are small relative to normal variation in sales. Lewis and Rao, in the Quarterly Journal of Economics in 2015, analysed 25 large advertising field experiments and showed that even big experiments often cannot measure return precisely. The practical answer is a holdout: a small, random group that does not receive a journey, compared with everyone who does. It is not glamorous, but it is the only way to separate what the automation added from what would have happened anyway. Results go into your platform’s own reports or, if you want them in a weekly pack alongside other figures, into our [reporting automation](/solutions/reporting-automation) work.',
      ],
      points: [
        { title: 'Ignore Opens for Decisions', description: 'Apple Mail Privacy Protection makes opens unreliable; use clicks, replies, visits and purchases.' },
        { title: 'Use Holdouts', description: 'A small random group skips each journey, so its effect can be compared rather than assumed.' },
        { title: 'Review the Drafts', description: 'Track how many AI drafts are approved as written, edited or rejected, and why.' },
        { title: 'Agree Measures First', description: 'Measures are set before launch, so success is not redefined after the results arrive.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Worked Example: A Specialty Coffee Roaster With a Three-Person Marketing Team',
      accentWords: 2,
      paragraphs: [
        'This is an illustration, not a client case. A specialty coffee roaster sells online through Shopify and Klaviyo, like many [online stores](/industries/ai-automation-for-ecommerce), and supplies a few cafés. Three people run marketing. Every new coffee needs a product page, a launch email and a week of social posts, and the team writes all of it by hand. Subscribers who write in with brewing questions get the same promotional emails as everyone else.',
        'The first phase covers grounding and drafts. The team writes down its brand voice, approved tasting language, origin facts for each coffee and phrases it never uses, such as health claims. For each new coffee, the AI drafts the product page, launch email and social posts from the roaster’s own tasting notes, with price and any discount pulled from Shopify fields. One person reviews the set against the notes and approves it in one sitting. Klaviyo’s built-in AI allowance covers the drafting volume, so no custom AI step is needed.',
        'The second phase covers reading and measuring. Replies and contact form messages are read and tagged as brewing help, order issues or wholesale interest. Brewing questions get a reply from a person and a pause on promotions for that contact; order issues go to support; wholesale enquiries go to the owner. The launch journey runs with a 10% holdout, and after two launches the team compares purchases between the two groups rather than looking at opens.',
      ],
      points: [
        { title: 'Phase 1', description: 'Brand voice, tasting language and banned claims written down; launch pages, emails and posts drafted from them and approved together.' },
        { title: 'Phase 2', description: 'Replies read and tagged; brewing questions answered by a person; wholesale leads to the owner.' },
        { title: 'Kept With People', description: 'Offers, prices, health and origin claims, wholesale conversations and every final approval.' },
        { title: 'Measured', description: 'Purchases against a 10% holdout, draft approval rates and reply handling time; opens ignored.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When AI Marketing Automation Is Not the Right Project',
      accentWords: 2,
      paragraphs: [
        'AI drafting cannot fix unclear positioning. If your team cannot say who it sells to and why they buy, an AI will produce fluent copy about nothing in particular, and the first job is strategy, which is [AI strategy and advisory](/services/ai-strategy-advisory) work or a conversation with your marketing lead. AI also needs a working base: if consent is not recorded or emails are not reaching inboxes, those come first.',
        'We do not buy media, run ad accounts, generate reviews or testimonials, publish AI content in bulk, write cold outreach to bought or scraped lists, or send AI-written messages without a person approving them. If you send one newsletter a month to a small list, the AI features already in your email platform, used with a simple checklist, may be all you need.',
      ],
      points: [
        { title: 'No Clear Positioning', description: 'Fix the message first; AI only scales what you already know how to say.' },
        { title: 'Media Buying', description: 'Not offered; your team or agency runs ad accounts and budgets.' },
        { title: 'Unreviewed or Bulk Content', description: 'Not offered; every customer-facing draft is approved and published individually.' },
        { title: 'Very Low Volume', description: 'Built-in platform AI and a checklist may be enough; the audit will tell you.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Helps',
    heading: 'Which Marketing Teams Benefit Most',
    items: [
      { title: 'E-commerce Brands', description: 'Product launches, lifecycle emails and review requests drafted from product data, with offers pulled from store fields.' },
      { title: 'SaaS Companies', description: 'Trial and onboarding emails, release notes turned into posts, and replies tagged so product questions reach the right team.' },
      { title: 'B2B Services Firms', description: 'Case studies and webinars repurposed into nurture content, and enquiry text read to route leads to the right partner.' },
      { title: 'Marketing Agencies', description: 'Brand-grounded drafting and approval flows repeated across client accounts, with each client approving its own copy.' },
      { title: 'Education Providers', description: 'Course and event content drafted from approved programme information, with applicant questions passed to admissions staff.' },
      { title: 'Small Marketing Teams', description: 'One or two marketers who need first drafts and reports done faster without lowering the bar on what goes out.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Marketing Platforms and Integrations',
    paragraphs: [
      'AI marketing automation is built on the platforms you already run: HubSpot, Salesforce, Zoho CRM and GoHighLevel for CRM and marketing, and Klaviyo, Mailchimp, ActiveCampaign, Brevo and Marketo for email. If HubSpot is your system of record, see how we approach [marketing automation built on HubSpot](/platforms/hubspot-automation-services). Keeping lifecycle stages and contact data clean in the CRM underneath is part of our [CRM automation](/solutions/crm-automation) work.',
      'Websites and stores such as WordPress, Webflow and Shopify connect through the platforms’ own integrations or through Make, Zapier or [n8n](/platforms/n8n-automation-services), which can be self-hosted where contact data must stay on your servers. AI steps use the platform’s built-in AI where it does the job, or a model you choose with data-use settings agreed during design. What can be connected depends on each tool’s API and plan, and we confirm it during the audit rather than promising it up front.',
    ],
    groups: [
      { label: 'CRM & Marketing Platforms', items: ['HubSpot', 'Salesforce', 'Zoho CRM', 'GoHighLevel'] },
      { label: 'Email Marketing', items: ['Klaviyo', 'Mailchimp', 'ActiveCampaign', 'Brevo', 'Marketo'] },
      { label: 'Websites & Stores', items: ['WordPress', 'Webflow', 'Shopify'] },
      { label: 'Automation Layer', items: ['n8n', 'Make', 'Zapier', 'APIs'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'How We Build It',
    intro:
      'Clickmasters designs, builds and maintains automations, AI steps and integrations for marketing, sales, support and operations teams. For AI marketing automation, that means a few fixed habits.',
    items: [
      { title: 'Sources Before Drafts', description: 'Brand voice, approved messaging, product facts and banned claims are written down before the AI drafts anything.' },
      { title: 'A Person Approves Every Word', description: 'No AI-written message, post or page goes out without a named person approving it.' },
      { title: 'Offers Come From Fields', description: 'Prices, discounts and offer terms are inserted from data your team controls, never generated.' },
      { title: 'Built-In AI First', description: 'We use the AI your platform already includes where it does the job, and say so in the audit.' },
      { title: 'Measured Against a Holdout', description: 'Journeys are judged on what they added compared with a group that did not receive them.' },
      { title: 'Documented Hand-Over', description: 'Workflows, prompts, brand sources and approval rules are documented and handed over in your accounts.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'Getting Started With AI Marketing Automation',
    intro:
      'Nothing is drafted or sent until you have approved the sources, rules and approval points. Where drafts need data from systems your marketing platform cannot reach, the connection is scoped as [data and integration](/services/data-and-integration) work.',
    steps: [
      { title: 'Free Audit', description: 'A no-obligation review of your funnel, platforms, the AI features your plan already includes, consent records and current reporting.' },
      { title: 'Sources and Rules', description: 'Brand voice, approved messaging, product facts, banned claims, approval owners and the measures for success are agreed.' },
      { title: 'Build', description: 'Drafting, classification, approval and reporting steps are built inside your platforms and accounts.' },
      { title: 'Testing', description: 'Drafts are tested against real briefs and past campaigns, and classification against real enquiries, before any contact sees them.' },
      { title: 'Staged Launch', description: 'One journey or campaign type first, with a holdout group, before others are added.' },
      { title: 'Review and Expand', description: 'Draft approval rates and results are reviewed, sources updated, and more journeys added; support terms are set in your quote.' },
    ],
    note: 'After the free audit you receive a written quote listing the scope, platforms, deliverables, usage costs, support terms and a timeline for each stage.',
  },

  cta: {
    bandHeading: 'See where AI would help your marketing, and where it would not',
    heading: 'Faster Marketing Work, With Your Team in Charge of Every Word',
    description:
      'Book a free, no-obligation audit. We will review your funnel, platforms and the AI features you already pay for, show you which marketing tasks are worth handing to AI first, and tell you plainly which should stay with your team.',
    primary: { text: 'Book a Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  related: {
    eyebrow: 'The AI Marketing Automation Suite',
    heading: 'Five Ways to Put AI to Work in Your Marketing Team',
    intro:
      'Start with the marketing work that takes your team the most time. Each product works on its own or alongside the others.',
    items: [
      {
        title: 'AI Marketing Automation Software',
        description: 'The whole marketing system on your existing stack: workflows, segments, drafting and reporting run as one setup.',
        href: '/products/ai-marketing-automation/ai-marketing-automation-software',
      },
      {
        title: 'AI Email Automation',
        description: 'Triggered email workflows with grounded drafts and follow-ups timed to what each contact does.',
        href: '/products/ai-marketing-automation/ai-email-automation',
      },
      {
        title: 'AI Social Media Automation',
        description: 'Social content planned, drafted, repurposed and scheduled through one approval workflow your team controls.',
        href: '/products/ai-marketing-automation/ai-social-media-automation',
      },
      {
        title: 'AI SEO Automation Tools',
        description: 'Search content workflows that start from your expertise, with review before anything is published.',
        href: '/products/ai-marketing-automation/ai-seo-automation-tools',
      },
      {
        title: 'AI Campaign Management Software',
        description: 'Plan, run and monitor multi-channel campaigns with self-updating dashboards and written summaries.',
        href: '/products/ai-marketing-automation/ai-campaign-management-software',
      },
    ],
  },

  faqHeading: 'AI Marketing Automation: Frequently Asked Questions',
  faqSideText: 'Have a question about your own funnel or marketing stack? Book a free audit and we will answer it for your business.',
  faqs: [
    {
      question: 'What is AI marketing automation?',
      answer:
        'It is marketing automation with a layer of AI that reads, sorts and writes. Rules still decide timing, consent and who receives what; AI drafts copy from your approved sources, tags free-text enquiries and summarises results. Clickmasters builds it inside the marketing and CRM tools you already use, with your team approving every customer-facing message.',
    },
    {
      question: 'How is it different from ordinary marketing automation?',
      answer:
        'Ordinary marketing automation runs fixed sequences that a person writes and maintains. The AI layer adds reading free text, drafting first versions and summarising results. The rules underneath stay the same, and anything exact, such as consent, prices and offers, is never left to AI.',
    },
    {
      question: 'Will AI write all of our marketing content?',
      answer:
        'No. AI writes first drafts from your brand guide, approved messaging and product facts, and checks them for wrong prices, offers and banned claims. A named person on your team approves, edits or rejects every draft before anything is scheduled.',
    },
    {
      question: 'Our marketing platform already has AI features. Do we need anything else?',
      answer:
        'Possibly not. HubSpot, Klaviyo, Mailchimp, ActiveCampaign and Brevo all include AI features, and many teams have not configured them. In the audit we list what your plan includes, what your volume would use and what it cannot do, and only build custom steps where the built-in feature falls short.',
    },
    {
      question: 'How do marketing platforms charge for AI?',
      answer:
        'It varies and changes often. As of December 2026, HubSpot’s content agent uses HubSpot Credits per piece generated, Klaviyo and ActiveCampaign include monthly AI credit allowances, Mailchimp includes its AI features on Standard and Premium, and Brevo includes AI content generation on all plans. We estimate your usage during the audit.',
    },
    {
      question: 'Does Google penalise AI-written content?',
      answer:
        'Not for being AI-written. Google says it rewards helpful content however it is produced, but since March 2024 its scaled content abuse policy targets many low-value pages made mainly to rank. We build content workflows that start from your own expertise, with a person checking facts and no bulk publishing.',
    },
    {
      question: 'Can AI write reviews or testimonials for us?',
      answer:
        'No, and we will not build that. The FTC rule on consumer reviews and testimonials, in force since 21 October 2024, bans fake reviews, including AI-generated ones. Our automations ask real customers for reviews after real purchases; they never write reviews.',
    },
    {
      question: 'Do we own content the AI writes?',
      answer:
        'In the US, the Copyright Office concluded in January 2025 that purely AI-generated material is not protected by copyright, though human selection, arrangement and changes can be. Having people shape and edit every draft is good practice for quality and for ownership. Your counsel should advise on your specific case.',
    },
    {
      question: 'Do you manage our Google or Meta ads?',
      answer:
        'No. We do not buy media or run ad accounts. We draft ad copy from your approved messaging, write down the brand and landing page rules your team wants applied to features such as Google AI Max and Meta Advantage+, and can make CRM lead outcomes available for your team or agency to use.',
    },
    {
      question: 'How do you measure whether AI marketing automation works?',
      answer:
        'We agree measures before launch and base them on clicks, replies, visits and purchases rather than opens, which Apple Mail Privacy Protection made unreliable. Each journey runs with a small holdout group that does not receive it, so the result shows what the automation added.',
    },
    {
      question: 'Is it suitable for a small marketing team?',
      answer:
        'Often, yes. A small team can start with one task, such as drafting launch emails from product notes or tagging enquiries, using the AI already in its email platform. If you send one newsletter a month to a small list, a checklist may be enough, and the audit will say so.',
    },
    {
      question: 'How do we get started, and what does it cost?',
      answer:
        'Book a free audit. We review your funnel, platforms, consent records and the AI features you already pay for, agree the first task to automate, and send a written quote covering scope, platforms, deliverables, usage costs, support terms and timeline.',
    },
  ],
};
