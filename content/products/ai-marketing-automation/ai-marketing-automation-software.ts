// content/products/ai-marketing-automation/ai-marketing-automation-software.ts
// Copy + SEO for /products/ai-marketing-automation/ai-marketing-automation-software.
// Rewritten 10 December 2026. Package: seo-content/products-ai-marketing-automation-software-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Focus is the SOFTWARE decision and running it: kinds of marketing automation software, AI features and the data
//   they need, CRM sync, billing by contacts, permissions, migration and data export, contracts and data rights.
//   Owned elsewhere: the parent owns "AI marketing automation", the AI layer and built-in AI billing; the
//   /solutions/marketing-automation hub owns marketing automation services, B2B, lifecycle and journeys; siblings own
//   email, social, SEO and campaign management.
// - Same controls as the parent: AI drafts and suggestions are reviewed by a person before sending or publishing.
// - Vendor facts are dated and sourced (HubSpot, Salesforce, Adobe Marketo Engage, Klaviyo, Mailchimp, ActiveCampaign,
//   Zoho). NOT stated (unverified on 10 Dec 2026): Salesforce and Marketo billing basis, Brevo features and billing,
//   ActiveCampaign help-centre details, HubSpot import limits, an official Breeze rename, ICO guidance, FTC 2020/2023
//   blog posts. No vendor prices.
// - No statistics, percentages, testimonials, client names, guarantees. Not legal advice. The worked example is an
//   illustration.
// - Third-party facts were opened on 10 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_MARKETING_AUTOMATION_SOFTWARE_PATH = '/products/ai-marketing-automation/ai-marketing-automation-software';

export const aiMarketingAutomationSoftwareSeo: HubSeo = {
  name: 'AI Marketing Automation Software',
  path: AI_MARKETING_AUTOMATION_SOFTWARE_PATH,
  title: 'Choosing AI Marketing Automation Software | Clickmasters',
  description:
    'How to choose AI marketing automation software: AI features and the data they need, CRM sync, billing by contacts, user permissions, migration and data export.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Marketing Automation', path: '/products/ai-marketing-automation' },
    { name: 'AI Marketing Automation Software', path: AI_MARKETING_AUTOMATION_SOFTWARE_PATH },
  ],
};

export const aiMarketingAutomationSoftwareKeywords = [
  'AI marketing automation software',
  'marketing automation software',
  'how to choose marketing automation software',
  'marketing automation software comparison',
  'marketing automation selection criteria',
  'AI features in marketing automation software',
  'marketing automation for existing CRM',
  'CRM sync for marketing automation',
  'marketing automation billing by contacts',
  'marketing automation user permissions',
  'marketing operations automation',
  'marketing automation software migration',
  'switching marketing automation software',
  'exporting data from marketing automation software',
  'marketing automation data processing agreement',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI marketing automation', href: '/products/ai-marketing-automation', section: 'What Is AI Marketing Automation Software?' },
  { anchor: 'marketing automation', href: '/solutions/marketing-automation', section: 'What Is AI Marketing Automation Software?' },
  { anchor: 'AI email automation', href: '/products/ai-marketing-automation/ai-email-automation', section: 'How to Choose Marketing Automation Software' },
  { anchor: 'AI social media automation', href: '/products/ai-marketing-automation/ai-social-media-automation', section: 'How to Choose Marketing Automation Software' },
  { anchor: 'AI campaign management software', href: '/products/ai-marketing-automation/ai-campaign-management-software', section: 'How to Choose Marketing Automation Software' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What We Do Around the Software' },
  { anchor: 'intelligent business automation', href: '/products/general-ai-automation/intelligent-business-automation', section: 'What the Software Does and What People Keep' },
  { anchor: 'AI SEO automation tools', href: '/products/ai-marketing-automation/ai-seo-automation-tools', section: 'AI Features in Marketing Automation Software' },
  { anchor: 'AI CRM software', href: '/products/ai-sales-crm/ai-crm-software', section: 'CRM Sync for Marketing Automation' },
  { anchor: 'CRM automation', href: '/solutions/crm-automation', section: 'CRM Sync for Marketing Automation' },
  { anchor: 'AI automation for marketing agencies', href: '/industries/ai-automation-for-marketing-agencies', section: 'Marketing Automation User Permissions' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'Contracts, Consent and Data Rights' },
  { anchor: 'reporting automation', href: '/solutions/reporting-automation', section: 'Marketing Operations Automation After Launch' },
  { anchor: 'HubSpot', href: '/platforms/hubspot-automation-services', section: 'Software We Work With' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Software We Work With' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Software We Work With' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Software We Work With' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Help You Choose' },
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'How We Help You Choose' },
] as const;

export const aiMarketingAutomationSoftware: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 4 },

  hero: {
    badge: 'AI Marketing Automation Software',
    heading: 'AI Marketing Automation Software, Chosen and Run Well',
    accentWords: 4,
    subheading:
      'Every major marketing automation tool now advertises AI. The differences that matter sit underneath: what each AI feature needs to work, how the tool syncs with your CRM, how it counts contacts for billing, who can do what, and how hard it is to leave. This guide compares them using each vendor’s own documentation.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-marketing-automation-software/og.webp',
    imageAlt:
      'AI marketing automation software explained by Clickmasters: AI features and their data needs, CRM sync, billing by contacts, user permissions, migration and data export',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['AI features checked', 'CRM sync tested', 'Contacts counted', 'Permissions set', 'Exit planned', 'Contracts read'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is AI Marketing Automation Software?',
    paragraphs: [
      'AI marketing automation software is the system a marketing team uses to store contacts, build segments, send emails and other messages on triggers, run forms and landing pages, and report on results, now with AI built in to draft content, predict behaviour and, increasingly, run tasks through agents. HubSpot Marketing Hub, Salesforce Marketing Cloud, Adobe Marketo Engage, Klaviyo, Mailchimp, ActiveCampaign, Brevo and Zoho Marketing Automation are common examples.',
      'Choosing marketing automation software used to be a question of features. Today most tools cover the basics, and many AI features look alike in a demo. The decision now turns on fit: whether the AI features have enough of your data to work, whether the sync with your CRM behaves as you expect, how the vendor counts contacts, and what it costs in time to move in or out.',
      'This page covers the software itself. What AI adds to marketing, and how built-in AI is billed, is on our [AI marketing automation](/products/ai-marketing-automation) page; journeys, lifecycle programmes and the team behind them are covered by our [marketing automation](/solutions/marketing-automation) work.',
    ],
    problems: [
      'The tool was chosen from a demo and half its features go unused.',
      'AI features are switched on but have too little data to work.',
      'Marketing and CRM records disagree after every sync.',
      'The contact bill keeps rising with contacts nobody emails.',
      'Everyone has admin rights and nobody knows who changed what.',
      'Leaving the current tool looks too painful to consider.',
    ],
  },

  explainer: {
    eyebrow: 'Choosing',
    heading: 'How to Choose Marketing Automation Software',
    paragraphs: [
      'Good marketing automation selection criteria start with your situation, not a feature list. Where do your contacts and sales records live? A team on Salesforce or Microsoft Dynamics needs a tool with a proven sync to that CRM. An online shop needs one that reads orders and products. A business already using HubSpot’s CRM may find its marketing tools the simplest fit. Then consider who will run it, how many contacts you will market to, which channels you need, and whether your data is enough for the AI features you are paying for.',
      'A useful marketing automation software comparison looks at five things side by side: the CRM connection and how often it syncs, the AI features and their data minimums, the billing basis, user roles and permissions, and data export. Channel-specific work sits on its own pages: [AI email automation](/products/ai-marketing-automation/ai-email-automation) for triggered email, [AI social media automation](/products/ai-marketing-automation/ai-social-media-automation) for social posting, and [AI campaign management software](/products/ai-marketing-automation/ai-campaign-management-software) for planning and running campaigns across channels.',
    ],
    points: [
      { title: 'CRM Fit', description: 'Where contacts and sales records live.' },
      { title: 'Data for AI', description: 'Enough history for the features you buy.' },
      { title: 'Billing Basis', description: 'How contacts and sends are counted.' },
      { title: 'Roles and Permissions', description: 'Who can send, publish and change.' },
      { title: 'Exit Route', description: 'What you can take with you.' },
    ],
  },

  features: {
    eyebrow: 'What We Do',
    heading: 'What We Do Around the Software',
    intro:
      'We are not tied to any vendor. We help you choose, set up or tidy the tool, and connect it to your other systems with [AI workflow automation](/services/ai-workflow-automation) where its own integrations stop.',
    items: [
      { title: 'Selection', description: 'A short list matched to your CRM, data and team.' },
      { title: 'AI Readiness', description: 'Which AI features your data can support.' },
      { title: 'CRM Sync Set-Up', description: 'Fields, rules and timing agreed and tested.' },
      { title: 'Contact Clean-Up', description: 'Billable contacts reduced to those you market to.' },
      { title: 'Roles and Permissions', description: 'Least access for each person and agency.' },
      { title: 'Migration', description: 'Contacts, consent and history moved with checks.' },
      { title: 'Naming and Governance', description: 'Conventions so the account stays usable.' },
      { title: 'Exit Plan', description: 'Exports tested before you need them.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'From Shortlist to Live Software',
    intro: 'The path we follow when a team is choosing or switching marketing automation software.',
    steps: [
      { title: 'Current State', description: 'Tools, contacts, CRM, consent records and pain points.' },
      { title: 'Requirements', description: 'Must-haves agreed with marketing, sales and IT.' },
      { title: 'Shortlist', description: 'Two or three tools that fit the CRM and data.' },
      { title: 'Trial on Real Data', description: 'Sync and AI features tested with a sample.' },
      { title: 'Contract Check', description: 'Billing basis, data terms and export confirmed.' },
      { title: 'Migration Plan', description: 'What moves, what is rebuilt, what is retired.' },
      { title: 'Build and Test', description: 'Forms, segments, flows and sync checked.' },
      { title: 'Launch and Review', description: 'Old tool kept read-only until checks pass.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'What the Right Marketing Automation Software Gives You',
    intro: 'The right marketing automation software is the one your team uses fully, your data supports and you could leave if you had to.',
    items: [
      { title: 'Features That Work', description: 'AI with enough data to be useful.' },
      { title: 'One View of Contacts', description: 'Marketing and sales records agree.' },
      { title: 'Predictable Bills', description: 'Only contacts you market to counted.' },
      { title: 'Safer Accounts', description: 'Clear roles and approvals for sending.' },
      { title: 'Less Lock-In', description: 'Data you can export and move.' },
      { title: 'Faster Teams', description: 'A tidy account people can find their way around.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'What the Software Does and What People Keep',
    paragraphs: [
      'Marketing automation software now goes beyond drafting. Klaviyo describes its Marketing Agent as an autonomous AI agent embedded in Klaviyo, while stating that every campaign it generates is reviewed and launched by you. Salesforce says AI agents in Marketing Cloud Next work autonomously to handle routine tasks. HubSpot requires a Professional or Enterprise subscription for agentic workflows and some HubSpot-built agents. The more a tool can do on its own, the more the settings around review matter. Our approach to rules, checks and approvals is set out on our [intelligent business automation](/products/general-ai-automation/intelligent-business-automation) page.',
      'People keep the decisions that affect your brand and your contacts’ rights: what is sent and to whom, claims about products and prices, who may receive marketing at all, and any use of personal data for profiling. AI drafts, predicts and suggests; a named person approves anything that goes out.',
    ],
    aiDoes: [
      'Drafts emails, pages and subject lines',
      'Predicts lifetime value and churn risk',
      'Suggests segments and send times',
      'Builds draft campaigns and workflows',
      'Summarises results and trends',
      'Answers questions about the account',
    ],
    peopleDo: [
      'Approve every send and publication',
      'Check product claims and prices',
      'Decide who may receive marketing',
      'Set data and consent rules',
      'Choose and change the software',
      'Own the CRM and its fields',
    ],
  },

  spotlight: {
    eyebrow: 'AI Features',
    heading: 'AI Features in Marketing Automation Software',
    paragraphs: [
      'AI features in marketing automation software fall into three groups: writing help, predictions and agents. Writing help is the most widely available. Mailchimp’s Write with AI, for example, works like a copywriter and editor for your content, but its help page lists it as a beta feature on the Standard plan or higher, for accounts based in Australia, Canada, the United Kingdom or the United States. Zoho’s Zia helps write landing page copy. Adobe renamed Marketo AI as Coworker for Marketo Engage in its August 2026 release, and made an MCP server available so outside AI assistants can work with the account. ActiveCampaign opened its Active Intelligence features to all plans in October 2025.',
      'Predictions depend on your data. Klaviyo’s predictive analytics, which estimate lifetime value, churn risk and the expected date of the next order, need at least 500 customers who have placed an order, at least 180 days of order history with orders in the last 30 days, and some customers with three or more orders. A young shop will not meet that, however good the software. Agents are the newest group and are often metered separately: HubSpot says HubSpot Credits are required for certain usage-based features, and by default those features pause when credits run out. Content for search has its own tools, covered on our [AI SEO automation tools](/products/ai-marketing-automation/ai-seo-automation-tools) page.',
    ],
    points: [
      { title: 'Writing Help', description: 'Check plan, region and beta status.' },
      { title: 'Predictions', description: 'Check your data meets the minimums.' },
      { title: 'Agents', description: 'Check how they are metered and reviewed.' },
      { title: 'Renamed Often', description: 'Feature names change; check the docs.' },
      { title: 'Off by Choice', description: 'Features you will not use, left off.' },
    ],
  },

  extras: [
    {
      eyebrow: 'CRM',
      heading: 'CRM Sync for Marketing Automation',
      accentWords: 5,
      paragraphs: [
        'For most B2B teams, marketing automation for an existing CRM succeeds or fails on the sync. The vendors document very different behaviour. HubSpot checks its Salesforce connection approximately every 15 minutes, syncs only contacts in an inclusion segment you define, and warns that large imports may take several hours to conserve Salesforce API calls. Salesforce’s Account Engagement connector is created in a paused state, so records do not sync until it is unpaused, and then checks for changes about every two minutes. Marketo syncs from Salesforce, waits five minutes and syncs again, only syncs the fields its Salesforce sync user can access, and fails a record if the data format is wrong or required fields are missing. Marketo’s sync with Microsoft Dynamics runs in batches rather than in real time.',
        'So CRM sync for marketing automation needs decisions before it is switched on: which records sync, which system wins for each field, what happens to duplicates, and which user the sync runs as. We write these down as a field map, test it on a sample and check the sync error log weekly after launch. More on keeping the CRM itself clean is on our [AI CRM software](/products/ai-sales-crm/ai-crm-software) page, and workflows between the two systems are part of our [CRM automation](/solutions/crm-automation) work.',
      ],
      points: [
        { title: 'Which Records', description: 'Inclusion rules agreed first.' },
        { title: 'Which System Wins', description: 'Field by field, written down.' },
        { title: 'Sync User', description: 'Its access decides what syncs.' },
        { title: 'Errors Watched', description: 'Sync failures reviewed weekly.' },
      ],
    },
    {
      eyebrow: 'Billing',
      heading: 'Marketing Automation Billing by Contacts',
      accentWords: 5,
      paragraphs: [
        'Marketing automation billing by contacts sounds simple until you read how each vendor counts. Mailchimp says subscribed, non-subscribed and unsubscribed contacts all count toward your contact limit, and your tier also includes a set number of monthly sends. Klaviyo counts every profile that can be emailed, regardless of consent status, while a phone number alone does not make a profile count, and deleted profiles cannot be recovered. HubSpot lets you mark which contacts are marketing contacts and pay only for those, with imported contacts set as non-marketing by default and form submitters set as marketing by default. Zoho Marketing Automation stops new contacts entering at your plan limit and disables active syncs that import contacts.',
        'The practical steps are the same in every tool: know which contacts you actually market to, archive or reclassify the rest according to the vendor’s own rules, and check what happens at your limit, since several vendors upgrade you automatically. Deleting contacts to save money can also delete consent and unsubscribe history you need to keep, so we check before removing anything. We do not quote vendor prices, which change often; we compare billing bases on your own contact numbers.',
      ],
      points: [
        { title: 'Who Counts', description: 'Unsubscribed contacts may still be billed.' },
        { title: 'Marketing vs Not', description: 'Some tools bill only contacts you market to.' },
        { title: 'At the Limit', description: 'Automatic upgrades or blocked imports.' },
        { title: 'Keep Opt-Outs', description: 'Never delete the record of an unsubscribe.' },
      ],
    },
    {
      eyebrow: 'Access',
      heading: 'Marketing Automation User Permissions',
      accentWords: 4,
      paragraphs: [
        'A marketing account that everyone can send from is a risk to your brand and your contacts. Marketing automation user permissions are worth setting up properly from the start. HubSpot sets permissions per user, including a separate switch for marketing tools and an AI tab that controls who can use its assistant and who can create and activate agents. Only a Super Admin can make another user a Super Admin. Klaviyo allows unlimited custom roles on all plans, with access levels from view only to edit and publish, set product area by product area.',
        'We set roles so that most people can draft but only a few can send or publish, AI agent creation is limited to the people who will review it, and exports of contact data are restricted. Agencies and freelancers get their own named logins with access that ends when their work does, never a shared password. Agencies running many client accounts have their own needs, covered on our [AI automation for marketing agencies](/industries/ai-automation-for-marketing-agencies) page.',
      ],
      points: [
        { title: 'Draft vs Send', description: 'Few people can send or publish.' },
        { title: 'Agent Builders', description: 'Only those who will review them.' },
        { title: 'Exports Limited', description: 'Contact data downloads restricted.' },
        { title: 'Named Logins', description: 'No shared passwords, ever.' },
      ],
    },
    {
      eyebrow: 'Moving',
      heading: 'Marketing Automation Software Migration',
      accentWords: 4,
      paragraphs: [
        'Switching marketing automation software is mostly a data and rebuilding job. Contacts and their properties move by import, but history often does not move cleanly. HubSpot, for example, says existing emails, meetings, notes and tasks cannot be updated via import, however you import them. Automations, templates, forms and segments are usually rebuilt rather than moved, which is a chance to retire the ones nobody uses. Integrations need checking too: Adobe stopped accepting a common way of authenticating Marketo REST API calls after 31 August 2026, so older connections built that way stop working.',
        'A safe marketing automation software migration keeps three things intact: consent and unsubscribe status, so nobody who opted out is emailed again; sending reputation, by warming up a new sending domain or address gradually; and reporting, by exporting old results before the old account closes. We run old and new tools side by side for a short period, with the old one read-only, and compare counts before switching off.',
      ],
      points: [
        { title: 'Consent Moves First', description: 'Opt-outs carried over and checked.' },
        { title: 'Rebuild, Don’t Copy', description: 'Retire unused automations on the way.' },
        { title: 'Integrations Checked', description: 'Old authentication methods updated.' },
        { title: 'Old Data Kept', description: 'Reports exported before closing.' },
      ],
    },
    {
      eyebrow: 'Leaving',
      heading: 'Exporting Data From Marketing Automation Software',
      accentWords: 6,
      paragraphs: [
        'The best time to plan for exporting data from marketing automation software is before you sign. Ask what can be exported in a standard format: contacts and properties, consent and unsubscribe records with dates, activity history, email content and templates, and reports. Check how long data stays available after the contract ends, and whether exports have limits on size or frequency. We test a full export during the trial, not years later.',
        'The law gives individuals a related right. Under the GDPR, people can receive personal data they provided in a structured, commonly used and machine-readable format and have it moved to another controller where technically feasible. That is a right for the individual, not the business, but software that supports it well usually exports cleanly for you too.',
      ],
      points: [
        { title: 'Test an Export', description: 'During the trial, not at the end.' },
        { title: 'Consent With Dates', description: 'Proof of opt-in and opt-out.' },
        { title: 'Content and Reports', description: 'Templates and results saved.' },
        { title: 'After the Contract', description: 'How long data stays available.' },
      ],
    },
    {
      eyebrow: 'Contracts',
      heading: 'Contracts, Consent and Data Rights',
      accentWords: 5,
      paragraphs: [
        'Your marketing automation vendor processes personal data for you, so you need a marketing automation data processing agreement with it. Under the GDPR, processing by a processor must be governed by a contract that sets out the subject matter, duration, nature and purpose of the processing, the types of personal data and the obligations of the controller, and the processor may act only on your documented instructions. Read what the vendor’s terms say about using your data to train its AI as part of the same review.',
        'The software must also support the rules you send under. Consent must be as easy to withdraw as to give. People can object at any time to direct marketing, including profiling related to it, and must then be removed from it. In the UK, PECR allows email marketing to existing customers about similar products without fresh consent only if they were given a simple way to refuse. In California, businesses must honour opt-out preference signals for sale or sharing of personal information. And under the EU AI Act, people must be told when they interact with an AI system, from 2 August 2026. The FTC has said there is no AI exemption from the laws on the books. A short AI and data policy for the marketing team is part of our [AI strategy and advisory](/services/ai-strategy-advisory) work. This is not legal advice.',
      ],
      points: [
        { title: 'Processing Agreement', description: 'Signed and filed for every tool.' },
        { title: 'AI Training Terms', description: 'What the vendor may do with your data.' },
        { title: 'Easy Opt-Out', description: 'As easy to leave as to join.' },
        { title: 'Objections Honoured', description: 'Including profiling for marketing.' },
      ],
    },
    {
      eyebrow: 'Operations',
      heading: 'Marketing Operations Automation After Launch',
      accentWords: 4,
      paragraphs: [
        'Marketing operations automation keeps the account usable after launch. Accounts fill up quickly: HubSpot, for example, allows up to 300 workflows on Professional subscriptions and 1,000 on Enterprise, and teams reach those limits faster than they expect. We set naming conventions for campaigns, lists, workflows and assets, a quarterly review that retires unused automations, and alerts for sync errors, bounces and unsubscribe spikes.',
        'Reporting is the other half. Most tools report well on their own channels and poorly across them, so we connect results to the CRM and to a simple dashboard that shows pipeline or revenue from marketing alongside channel results. Automated reports for leadership are part of our [reporting automation](/solutions/reporting-automation) work.',
      ],
      points: [
        { title: 'Naming Rules', description: 'Everything findable by name.' },
        { title: 'Quarterly Clean-Up', description: 'Unused automations retired.' },
        { title: 'Alerts', description: 'Sync errors and spikes flagged.' },
        { title: 'Joined-Up Reports', description: 'Marketing results in the CRM.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A Training Provider Moving Platforms',
      accentWords: 4,
      paragraphs: [
        'This is an illustration, not a client case. A professional training provider with 30 staff sells courses to companies. Its sales team uses Salesforce; marketing sends newsletters and course announcements from a separate email tool that does not talk to Salesforce. Sales cannot see who has engaged with marketing, and the email tool bills for many contacts who have unsubscribed.',
        'After a short requirements session, the shortlist is Salesforce’s own marketing products and HubSpot with its Salesforce connector. Both are trialled with a sample of contacts to test the sync, field ownership and duplicate handling. The team chooses on sync behaviour and ease of use for a three-person marketing team. Before migrating, contacts are split into those still marketed to and those kept only for their unsubscribe record. Consent and opt-outs are imported first and checked. Workflows are rebuilt from a short list of the ones still needed, the new sending domain is warmed up over several weeks, and a full export is tested before the contract is signed. The old tool stays read-only for a month.',
      ],
      points: [
        { title: 'Trial on Real Data', description: 'Sync tested before choosing.' },
        { title: 'Contacts Split', description: 'Marketable vs kept for opt-outs.' },
        { title: 'Consent First', description: 'Opt-outs imported and checked.' },
        { title: 'Exit Tested', description: 'Export checked before signing.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who This Guide Suits',
    items: [
      { title: 'Teams Choosing a Tool', description: 'First-time buyers of marketing automation software.' },
      { title: 'Teams Switching', description: 'Outgrown, overpaying or unhappy with sync.' },
      { title: 'Marketing Operations', description: 'People who run the account day to day.' },
      { title: 'Sales and CRM Owners', description: 'Those who need marketing data in the CRM.' },
      { title: 'Online Shops', description: 'Teams relying on order data for AI predictions.' },
      { title: 'Data Protection Leads', description: 'People checking contracts and consent.' },
    ],
  },

  integrations: {
    eyebrow: 'Tools',
    heading: 'Software We Work With',
    paragraphs: [
      'We work with the main marketing automation software, including [HubSpot](/platforms/hubspot-automation-services) Marketing Hub, Salesforce Marketing Cloud and Account Engagement, Adobe Marketo Engage, Klaviyo, Mailchimp, ActiveCampaign, Brevo and Zoho Marketing Automation, and with the CRMs they sync to. Where the software’s own integrations stop, we connect it to other systems with [Make](/platforms/make-automation-services), [Zapier](/platforms/zapier-automation-services) or [n8n](/platforms/n8n-automation-services).',
      'We have no reseller arrangements, so recommendations are based on fit. Each integration depends on the systems involved offering an API or connector, which is confirmed during discovery.',
    ],
    groups: [
      { label: 'Marketing Software', items: ['HubSpot', 'Salesforce Marketing Cloud', 'Marketo Engage', 'Klaviyo', 'Mailchimp', 'ActiveCampaign'] },
      { label: 'CRMs', items: ['Salesforce', 'HubSpot CRM', 'Microsoft Dynamics', 'Zoho CRM'] },
      { label: 'Commerce', items: ['Shopify', 'WooCommerce'] },
      { label: 'Workflow Platforms', items: ['Make', 'Zapier', 'n8n', 'Power Automate'] },
      { label: 'Reporting', items: ['Looker Studio', 'Power BI', 'Spreadsheets'] },
      { label: 'AI Models', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for Marketing Automation Software',
    intro: 'We help you choose and run the software on fit, with your data and your exit protected.',
    items: [
      { title: 'Vendor-Neutral', description: 'No reseller deals behind our advice.' },
      { title: 'Tested on Your Data', description: 'Sync and AI features trialled, not assumed.' },
      { title: 'Consent Protected', description: 'Opt-outs carried safely through every change.' },
      { title: 'Yours to Keep', description: 'Accounts, settings and documentation in your name.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Help You Choose',
    intro:
      'It starts with a [free automation audit](/free-automation-audit) of your current tools, contacts, CRM and consent records. The project then follows the six steps of our [AI process automation services](/services/ai-automation), and you approve the shortlist, the migration plan and every change to live sending.',
    steps: [
      { title: 'Discovery', description: 'Tools, contacts, CRM, consent and team.' },
      { title: 'Strategy and Mapping', description: 'Requirements, shortlist and field map.' },
      { title: 'Development', description: 'Set-up, sync, roles and rebuilt workflows.' },
      { title: 'Testing', description: 'Sync, consent and exports checked on samples.' },
      { title: 'Deployment', description: 'Switch-over with the old tool read-only.' },
      { title: 'Monitoring and Improvement', description: 'Sync errors, limits and clean-ups reviewed. Scope and terms are agreed per project.' },
    ],
    note: 'Bring your current plan details, contact counts and CRM name to the audit.',
  },

  cta: {
    bandHeading: 'Software that fits',
    heading: 'Choose Marketing Software You Will Actually Use',
    description:
      'Book a free automation audit. We will review your current tools, CRM and contacts, and show which marketing automation software fits, what its AI can do with your data, and what moving would involve.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Marketing Automation Software: Common Questions',
  faqSideText: 'Not sure whether to switch or stay? Bring your plan details to a free audit.',
  faqs: [
    {
      question: 'What is AI marketing automation software?',
      answer:
        'The system a marketing team uses to store contacts, segment, send messages on triggers and report, with AI built in to draft content, predict behaviour and run some tasks through agents.',
    },
    {
      question: 'How do we choose marketing automation software?',
      answer:
        'Start with your CRM and data, then compare sync behaviour, AI features and their data needs, billing basis, permissions and data export. Trial the shortlist on a sample of real contacts.',
    },
    {
      question: 'Do the AI features work for small businesses?',
      answer:
        'Writing help usually does. Predictions often need a minimum of customers and order history; Klaviyo, for example, needs at least 500 customers who have ordered. Check the minimums before paying for them.',
    },
    {
      question: 'Which software works best with Salesforce?',
      answer:
        'Salesforce’s own marketing products, HubSpot and Marketo all sync with Salesforce, with different timing and rules. We trial the sync on a sample before recommending one.',
    },
    {
      question: 'Why is our contact bill so high?',
      answer:
        'Some tools count unsubscribed and inactive contacts. Reclassifying or archiving contacts by the vendor’s own rules usually helps, but never delete the record of an opt-out.',
    },
    {
      question: 'Is switching marketing automation software hard?',
      answer:
        'It is mostly data and rebuilding work. Contacts and consent move by import; automations, forms and templates are usually rebuilt. Running both tools briefly side by side reduces risk.',
    },
    {
      question: 'Will unsubscribed contacts be emailed after a migration?',
      answer:
        'Not if consent and opt-outs are imported first and checked against the old tool before any sending starts, which is how we run every migration.',
    },
    {
      question: 'Can AI agents send campaigns on their own?',
      answer:
        'Some tools allow agents to build and run tasks. In what we set up, a named person reviews and approves anything sent to customers.',
    },
    {
      question: 'Do we need a data processing agreement?',
      answer:
        'Yes. Under the GDPR the vendor processes personal data for you, so a contract setting out the processing and the vendor’s obligations is required. Check its AI training terms at the same time.',
    },
    {
      question: 'Can we get our data out if we leave?',
      answer:
        'Usually, but formats and completeness vary. Test a full export of contacts, consent records, content and reports during the trial, before you sign.',
    },
    {
      question: 'Who should have access to the account?',
      answer:
        'Most people can draft; a few can send or publish. Agencies get named logins with access that ends with their work, and contact exports are restricted.',
    },
    {
      question: 'Do you resell any marketing software?',
      answer:
        'No. We have no reseller arrangements, so our recommendations are based on fit with your CRM, data and team.',
    },
  ],
};
