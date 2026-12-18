// content/products/ai-marketing-automation/ai-campaign-management-software.ts
// Copy + SEO for /products/ai-marketing-automation/ai-campaign-management-software.
// Rewritten 11 December 2026. Package: content/seo-content/products-ai-campaign-management-software-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Focus is campaign OPERATIONS: one campaign record and ID across tools, UTM naming, briefs and calendars,
//   approvals with a claims and disclosure check, launch checks, cross-channel reporting and attribution limits,
//   built-in campaign AI and where people sign off. Owned elsewhere: the parent owns "AI marketing automation"
//   and the ad-platform AI controls (Google AI Max, Meta Advantage+); ai-marketing-automation-software owns
//   choosing the platform; ai-email-automation owns email sending, deliverability and Apple MPP;
//   ai-social-media-automation owns posting; /solutions/marketing-automation owns journeys.
// - We do not buy media, set bids or manage ad budgets. Ad copy may be drafted for the client's team to place.
// - Vendor facts are dated and sourced (HubSpot, Salesforce Trailhead, Adobe, Wrike, Google). NOT stated
//   (unverified on 11 Dec 2026): Salesforce Customizable Campaign Influence editions, Asana and monday.com AI or
//   approval features, Meta URL parameter macros, EU ePrivacy and DSA details. No prices, no statistics.
// - No testimonials, client names or guarantees. Not legal advice. The worked example is an illustration.
// - Third-party facts were opened on 11 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_CAMPAIGN_MANAGEMENT_SOFTWARE_PATH = '/products/ai-marketing-automation/ai-campaign-management-software';

export const aiCampaignManagementSoftwareSeo: HubSeo = {
  name: 'AI Campaign Management Software',
  path: AI_CAMPAIGN_MANAGEMENT_SOFTWARE_PATH,
  title: 'AI Campaign Management Software, Run Well | Clickmasters',
  description:
    'AI campaign management software explained: one campaign record across tools, UTM naming, approvals with claims checks, launch checks and honest reporting.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Marketing Automation', path: '/products/ai-marketing-automation' },
    { name: 'AI Campaign Management Software', path: AI_CAMPAIGN_MANAGEMENT_SOFTWARE_PATH },
  ],
};

export const aiCampaignManagementSoftwareKeywords = [
  'AI campaign management software',
  'marketing campaign management',
  'campaign management platform',
  'AI campaign planning',
  'campaign brief',
  'campaign workflow management',
  'campaign approval workflow',
  'multi-channel campaign management',
  'UTM naming convention',
  'campaign launch checklist',
  'campaign performance monitoring',
  'marketing campaign reporting',
  'campaign attribution',
  'advertising claims review',
  'how to manage marketing campaigns with AI',
];

// Contextual internal links used in the copy below (all indexable; checked 11 Dec 2026).
export const internalLinks = [
  { anchor: 'AI marketing automation', href: '/products/ai-marketing-automation', section: 'What Is AI Campaign Management Software?' },
  { anchor: 'marketing automation', href: '/solutions/marketing-automation', section: 'What Is AI Campaign Management Software?' },
  { anchor: 'AI marketing automation software', href: '/products/ai-marketing-automation/ai-marketing-automation-software', section: 'One Campaign, One Record, Every Tool' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What We Set Up' },
  { anchor: 'intelligent business automation', href: '/products/general-ai-automation/intelligent-business-automation', section: 'What AI Does in a Campaign and What People Sign Off' },
  { anchor: 'AI email automation', href: '/products/ai-marketing-automation/ai-email-automation', section: 'Multi-Channel Campaign Management Without Drift' },
  { anchor: 'AI social media automation', href: '/products/ai-marketing-automation/ai-social-media-automation', section: 'Multi-Channel Campaign Management Without Drift' },
  { anchor: 'AI SEO automation tools', href: '/products/ai-marketing-automation/ai-seo-automation-tools', section: 'Multi-Channel Campaign Management Without Drift' },
  { anchor: 'reporting automation', href: '/solutions/reporting-automation', section: 'Marketing Campaign Reporting That Holds Up' },
  { anchor: 'AI reporting automation', href: '/services/ai-reporting-automation', section: 'Campaign Attribution: What the Numbers Can and Cannot Say' },
  { anchor: 'AI CRM software', href: '/products/ai-sales-crm/ai-crm-software', section: 'Campaign Attribution: What the Numbers Can and Cannot Say' },
  { anchor: 'lead generation automation', href: '/solutions/lead-generation-automation', section: 'Tracking Consent: A Launch Check, Not an Afterthought' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'Advertising Claims Review in the Approval Step' },
  { anchor: 'AI automation for marketing agencies', href: '/industries/ai-automation-for-marketing-agencies', section: 'Who AI Campaign Management Suits' },
  { anchor: 'HubSpot', href: '/platforms/hubspot-automation-services', section: 'Where Campaign Management Runs' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Where Campaign Management Runs' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Where Campaign Management Runs' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Where Campaign Management Runs' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Set It Up' },
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'How We Set It Up' },
] as const;

export const aiCampaignManagementSoftware: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 4 },

  hero: {
    badge: 'AI Campaign Management',
    heading: 'AI Campaign Management Software That Keeps Every Campaign Accountable',
    accentWords: 4,
    subheading:
      'A campaign lives in many places: a brief, a project board, an email tool, ad platforms, a website and a report. AI can now draft the brief, the emails and the ad copy in minutes. What it cannot do is keep the pieces joined up, check the claims or make the numbers honest. This guide covers the operations that do.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-campaign-management-software/og.webp',
    imageAlt:
      'AI campaign management software explained by Clickmasters: one campaign record, UTM naming, approvals with claims checks, launch checks and cross-channel reporting',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['One campaign ID', 'Briefs that drive work', 'Claims checked', 'Launch checklist', 'Consistent UTMs', 'Honest reporting'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is AI Campaign Management Software?',
    paragraphs: [
      'AI campaign management software is the set of tools a marketing team uses to plan, approve, launch and measure a campaign, with AI helping at each step. In most businesses it is not one product. The campaign record sits in a marketing platform such as HubSpot, Salesforce or Marketo; the work sits in a project tool; the assets are made in design and writing tools; the spend sits in ad platforms; and the results arrive in analytics and the CRM. AI now drafts briefs, emails, landing pages and ad copy, and summarises results.',
      'Marketing campaign management is mostly about the joins. A campaign that is named one way in the ad platform, another in the links and a third in the CRM cannot be reported on. A claim that nobody checked becomes a complaint. A launch that skipped the tracking test produces a month of traffic marked as unassigned. So this page focuses on the operations that make AI drafting safe and reporting meaningful: one campaign record, a naming standard, approvals with a claims check, a launch checklist and reporting with its limits stated.',
      'This page is one part of our [AI marketing automation](/products/ai-marketing-automation) work. Lifecycle journeys such as welcome and win-back series are covered by our [marketing automation](/solutions/marketing-automation) work. We do not buy media, set bids or manage ad budgets.',
    ],
    problems: [
      'The same campaign has three different names across tools.',
      'Reports show traffic as unassigned or direct.',
      'Drafts are approved in chat threads nobody can find.',
      'AI-written claims go live without evidence on file.',
      'Links break or lose their tracking at launch.',
      'Nobody agrees which campaign earned the sale.',
    ],
  },

  explainer: {
    eyebrow: 'The Record',
    heading: 'One Campaign, One Record, Every Tool',
    paragraphs: [
      'Every campaign needs one record that everything else points to, with one ID. Marketing platforms build this in. HubSpot’s Campaigns tool, on Marketing Hub Professional and Enterprise, groups emails, blog posts, landing pages and other assets under one campaign, and only workflows and lists can belong to more than one. Its tracking URLs use the campaign’s own UTM value. Salesforce campaigns can be nested with a parent campaign field, up to five levels deep, though Salesforce notes that three levels works well for many companies. In Marketo, a program represents a single marketing initiative, with channels such as email, webinar or online advertising, and period costs that record the money spent on it each month.',
      'The rest of the stack should carry the same ID. Google Analytics recognises a utm_id parameter for exactly this, the campaign ID used to identify a specific campaign or promotion. We put that ID in the brief, the project board, the link parameters and the CRM campaign, so a lead, a click and a cost can all be traced to the same campaign. Choosing the marketing platform itself is covered on our [AI marketing automation software](/products/ai-marketing-automation/ai-marketing-automation-software) page.',
    ],
    points: [
      { title: 'One ID', description: 'Created once, used everywhere.' },
      { title: 'Platform Record', description: 'HubSpot, Salesforce or Marketo campaign.' },
      { title: 'Linked Assets', description: 'Emails, pages and posts grouped.' },
      { title: 'Costs Recorded', description: 'Spend attached to the campaign.' },
      { title: 'CRM Connected', description: 'Leads and deals traced back.' },
    ],
  },

  features: {
    eyebrow: 'What We Set Up',
    heading: 'What We Set Up',
    intro:
      'We configure the campaign tools you already use and connect the gaps with [AI workflow automation](/services/ai-workflow-automation). AI drafts; a person approves every customer-facing asset before it goes live.',
    items: [
      { title: 'Campaign Records', description: 'One record and ID per campaign.' },
      { title: 'Naming Standard', description: 'UTM and campaign names, enforced.' },
      { title: 'Brief Templates', description: 'Goals, audience, offer and evidence.' },
      { title: 'Approval Stages', description: 'Brand, claims and legal sign-off.' },
      { title: 'AI Drafting', description: 'Copy drafted, edited by people.' },
      { title: 'Launch Checklist', description: 'Links, tracking and consent tested.' },
      { title: 'Campaign Dashboards', description: 'Results by campaign and channel.' },
      { title: 'Wrap-Up Reviews', description: 'What worked, written down.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Campaign, Brief to Wrap-Up',
    intro: 'A product launch campaign across email, social, the website and paid search. This is the path it follows in a typical set-up.',
    steps: [
      { title: 'Brief Approved', description: 'Goal, audience, offer and evidence agreed.' },
      { title: 'Record Created', description: 'Campaign record and ID in the platform.' },
      { title: 'Tasks Generated', description: 'Owners and dates on the project board.' },
      { title: 'Assets Drafted', description: 'AI first drafts, edited by the team.' },
      { title: 'Claims Checked', description: 'Evidence on file for every claim.' },
      { title: 'Links Built', description: 'Tracked links from the naming standard.' },
      { title: 'Launch Tested', description: 'Links, forms and tracking checked live.' },
      { title: 'Results Reviewed', description: 'Dashboard read and lessons recorded.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'What Better Campaign Workflow Management Gives You',
    intro: 'Good campaign workflow management turns AI speed into campaigns you can launch with confidence and report on with a straight face.',
    items: [
      { title: 'Faster Drafts', description: 'First versions in minutes, not days.' },
      { title: 'Cleaner Data', description: 'One name and ID across every tool.' },
      { title: 'Safer Claims', description: 'Evidence checked before launch.' },
      { title: 'Smoother Launches', description: 'Fewer broken links and missing tags.' },
      { title: 'Honest Reports', description: 'Limits of attribution stated.' },
      { title: 'Lessons Kept', description: 'Each campaign improves the next.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'What AI Does in a Campaign and What People Sign Off',
    paragraphs: [
      'Campaign tools now generate a great deal. HubSpot’s campaign assistant, in beta on all plans, generates marketing emails and landing pages with content and writes ad copy. Its newer campaign agent in Marketing Studio, also in beta, plans campaigns from your brief and drafts emails, pages, blog posts, forms and social posts; HubSpot states that each new asset is created as a draft and is not automatically published. Salesforce’s Agentforce in Marketing Cloud Next builds a campaign brief and an email campaign, with the user confirming each step. Adobe’s GenStudio checks content against brand guidelines but states that customers remain responsible for their own legal and accessibility compliance.',
      'That is the right split. AI drafts and checks for consistency; people decide the offer, check the claims, approve the assets and own the budget. Where AI drafts something that will be published, a named person approves it first. How we decide which steps run alone and which need a person is set out on our [intelligent business automation](/products/general-ai-automation/intelligent-business-automation) page.',
    ],
    aiDoes: [
      'Drafts briefs from goals and audience notes',
      'Drafts emails, pages and ad copy',
      'Suggests subject lines and headlines',
      'Checks drafts against brand guidelines',
      'Builds tracked links from the standard',
      'Summarises results for the wrap-up',
    ],
    peopleDo: [
      'Set the goal, offer and budget',
      'Approve every customer-facing asset',
      'Hold evidence for every claim',
      'Decide channels and timing',
      'Read results and decide what changes',
      'Own the relationship with agencies',
    ],
  },

  spotlight: {
    eyebrow: 'Naming',
    heading: 'A UTM Naming Convention Everyone Follows',
    paragraphs: [
      'Cross-channel reporting depends on links being tagged the same way every time. Google Analytics recognises utm_source for the referrer, utm_medium for the marketing medium, utm_campaign for the product, slogan or promotion, utm_content to tell creatives apart and utm_term for paid keywords, plus utm_id for the campaign ID. It also lists utm_source_platform, utm_creative_format and utm_marketing_tactic, though it says the last two are not currently reported. Values are case sensitive: Google’s own example is that utm_source=google is different from utm_source=Google, so one capital letter splits a channel in two.',
      'A UTM naming convention fixes this: lower case only, one separator, a fixed list of sources and mediums, and the campaign ID in every link. We publish the list, build links from it rather than by hand, and check new links against it before launch. For Google Ads, auto-tagging adds a click identifier to each link, and Google states that in Google Analytics 4, auto-tagging takes priority over manual tagging, with no override option. So paid search links follow the auto-tagging route, and the naming standard covers everything else.',
    ],
    points: [
      { title: 'Lower Case', description: 'Values are case sensitive.' },
      { title: 'Fixed Lists', description: 'Agreed sources and mediums.' },
      { title: 'Campaign ID', description: 'utm_id in every link.' },
      { title: 'Built, Not Typed', description: 'Links made from the standard.' },
      { title: 'Auto-Tagging', description: 'Google Ads clicks tracked its own way.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Planning',
      heading: 'AI Campaign Planning and the Campaign Brief',
      accentWords: 3,
      paragraphs: [
        'A campaign brief is the document every later step depends on: the goal, the audience, the offer, the key message, the channels, the dates, the budget, and the evidence behind any claim the campaign will make. AI campaign planning tools can draft one from a few notes. Salesforce’s Agentforce, for example, asks for a brief name and description, a description of the target audience and the key message, then builds from there. A draft brief is a useful start, but its value comes from the conversation it forces: what exactly is the offer, and how will we know whether it worked?',
        'We keep briefs short and structured, so the fields can drive the work. An approved brief creates the campaign record, the tasks on the project board and the calendar entries, each with an owner and a date. The evidence field matters most. If the brief says the product is the fastest, the cheapest or recommended by experts, the proof is attached to the brief before anyone writes a line of copy.',
      ],
      points: [
        { title: 'Goal and Measure', description: 'What success means, in numbers.' },
        { title: 'Audience and Offer', description: 'Who, and what they get.' },
        { title: 'Evidence Field', description: 'Proof for every claim.' },
        { title: 'Drives the Work', description: 'Tasks and dates created from it.' },
      ],
    },
    {
      eyebrow: 'Approvals',
      heading: 'A Campaign Approval Workflow That Leaves a Record',
      accentWords: 4,
      paragraphs: [
        'A campaign approval workflow routes each asset to the right reviewers in the right order and records what each one decided. Work management tools model this in detail. Adobe Workfront lets reviewers approve a proof, approve it with changes they do not need to see again, or require changes and a fresh revision, and its automated workflow moves proofs from stage to stage until final approval. Wrike sets a file to changes required when anyone requests a change and resets the review when a new version is added, which stops an old approval from covering new content.',
        'We set up stages by risk: brand and tone for everything, claims for anything that states a fact about price, performance, health, money or the environment, and legal review for regulated sectors, competitions and comparative advertising. Approvals happen in the tool, not in chat, so the record survives. A new version always goes back through review.',
      ],
      points: [
        { title: 'Staged by Risk', description: 'More reviewers for riskier claims.' },
        { title: 'Decisions Recorded', description: 'Who approved what, and when.' },
        { title: 'New Version, New Review', description: 'No stale approvals.' },
        { title: 'In the Tool', description: 'Not lost in chat threads.' },
      ],
    },
    {
      eyebrow: 'Claims',
      heading: 'Advertising Claims Review in the Approval Step',
      accentWords: 4,
      paragraphs: [
        'AI makes claims easy to write and easy to get wrong. In the US, the FTC’s policy on advertising substantiation says advertisers must have a reasonable basis for claims before they are disseminated, and a claim such as studies show requires the level of support it implies. Its Endorsement Guides, revised in June 2023, say advertisers need reasonable programs to train and monitor influencers and that a disclosure hidden behind a link is not clear and conspicuous. Its rule on consumer reviews and testimonials took effect on 21 October 2024 and allows civil penalties for knowing violations.',
        'In the UK, the CAP Code requires marketers to hold documentary evidence for objective claims before publication, to make clear where reviews were incentivised, and to hold evidence that testimonials are genuine. Since 6 April 2025, the Digital Markets, Competition and Consumers Act 2024 bans fake consumer reviews and reviews that conceal an incentive outright. So advertising claims review is a stage, not a courtesy: every claim is matched to evidence in the brief, every endorsement is checked for disclosure, and AI never writes a review or testimonial. A short policy on what AI may draft is part of our [AI strategy and advisory](/services/ai-strategy-advisory) work. This is not legal advice.',
      ],
      points: [
        { title: 'Evidence First', description: 'Proof held before publication.' },
        { title: 'Disclosures Checked', description: 'Influencer and affiliate posts.' },
        { title: 'Real Reviews Only', description: 'Never written by AI.' },
        { title: 'Record Kept', description: 'Evidence attached to the campaign.' },
      ],
    },
    {
      eyebrow: 'Channels',
      heading: 'Multi-Channel Campaign Management Without Drift',
      accentWords: 4,
      paragraphs: [
        'Multi-channel campaign management means one approved message adapted for each channel, launched on a plan, without each channel drifting into its own version. The risk is that every channel owner rewrites the offer slightly, AI generates a dozen variants, and the terms on the landing page no longer match the ad. We keep one approved message and offer in the brief, generate channel versions from it, and check each version against it before approval.',
        'Each channel still has its own rules. Email has sender requirements and measurement problems covered on our [AI email automation](/products/ai-marketing-automation/ai-email-automation) page. Posting, platform limits and labels for AI content are covered on our [AI social media automation](/products/ai-marketing-automation/ai-social-media-automation) page, and campaign content meant to rank in search is covered on our [AI SEO automation tools](/products/ai-marketing-automation/ai-seo-automation-tools) page. Campaign management sits above them and keeps them in step.',
      ],
      points: [
        { title: 'One Message', description: 'Approved once in the brief.' },
        { title: 'Channel Versions', description: 'Adapted, not reinvented.' },
        { title: 'Terms Match', description: 'Ad, page and email agree.' },
        { title: 'One Calendar', description: 'All channels on one plan.' },
      ],
    },
    {
      eyebrow: 'Launch',
      heading: 'The Campaign Launch Checklist',
      accentWords: 3,
      paragraphs: [
        'Most campaign problems are visible in the first hour, if someone looks. A campaign launch checklist covers the things that break most often. Every link opens the right page and keeps its tracking parameters through any redirect. Forms submit and create records with the campaign ID attached. Prices, dates and terms match across the ad, the page and the email. Disclosures are present on endorsements. The consent banner works and tags fire only as consent allows. Mobile versions display properly.',
        'We run the checklist on the live campaign, not just in preview, and record who checked what. Some checks are automated, such as testing every tracked link and confirming a test form submission reached the CRM. Others are a person reading the page with the brief beside it. A failed check pauses the channel concerned, not the whole campaign.',
      ],
      points: [
        { title: 'Links and Redirects', description: 'Tracking survives every hop.' },
        { title: 'Forms and Records', description: 'Campaign ID reaches the CRM.' },
        { title: 'Terms Consistent', description: 'Same offer everywhere.' },
        { title: 'Consent Working', description: 'Tags respect choices.' },
      ],
    },
    {
      eyebrow: 'Consent',
      heading: 'Tracking Consent: A Launch Check, Not an Afterthought',
      accentWords: 3,
      paragraphs: [
        'Tracking rules shape what a campaign can measure. In the UK, the cookie rules in PECR were rewritten from 5 February 2026 by the Data (Use and Access) Act 2025. Storage used only to collect statistics about how a service is used no longer needs opt-in consent, provided users get clear and comprehensive information and a simple, free way to object. Advertising and cross-site tracking are not in that exception. For traffic from the European Economic Area, Google requires consent signals, through consent mode, for ad personalisation and remarketing, and since March 2024 its Customer Match lists for EEA users need both advertising consent signals granted.',
        'So the consent banner, tag settings and analytics configuration are part of the launch checklist, and reports note where consent limits what can be counted. Where a campaign’s goal is new leads, capture and matching are covered by our [lead generation automation](/solutions/lead-generation-automation) work.',
      ],
      points: [
        { title: 'UK Analytics', description: 'Exempt with information and an opt-out.' },
        { title: 'Ad Tracking', description: 'Still needs consent.' },
        { title: 'EEA Signals', description: 'Consent mode for personalised ads.' },
        { title: 'Gaps Stated', description: 'Reports note what is not counted.' },
      ],
    },
    {
      eyebrow: 'Monitoring',
      heading: 'Campaign Performance Monitoring in the First Days',
      accentWords: 3,
      paragraphs: [
        'Campaign performance monitoring starts the moment a campaign goes live. The first days answer practical questions: is traffic arriving from each channel under the right names, are forms creating records, is any link or page failing, and is spend pacing as planned in the ad platforms your team runs. These are checks against the plan, not judgements on success, which usually needs more time.',
        'We set alerts for the failures that matter, such as a channel sending no tracked traffic, a form producing no records, or unassigned traffic rising, and send them to the campaign owner. AI can summarise the first days in plain language, but the summary is checked against the dashboard before anyone acts on it.',
      ],
      points: [
        { title: 'Traffic Arriving', description: 'Under the right names.' },
        { title: 'Records Created', description: 'Forms reaching the CRM.' },
        { title: 'Failures Alerted', description: 'To the campaign owner.' },
        { title: 'Summaries Checked', description: 'Against the dashboard.' },
      ],
    },
    {
      eyebrow: 'Reporting',
      heading: 'Marketing Campaign Reporting That Holds Up',
      accentWords: 3,
      paragraphs: [
        'Marketing campaign reporting brings together costs, traffic, leads and revenue for each campaign. Platforms help. HubSpot shows traffic to URLs containing the campaign’s UTM parameter, broken down by source, and its campaign revenue report needs a Marketing Hub Professional subscription. Its revenue attribution report, where you choose the attribution models, needs Enterprise. Salesforce and Marketo report on campaign members and program costs. Analytics tools report on everything tagged correctly, which is why the naming standard comes first.',
        'We build one dashboard per campaign with the same layout every time, so campaigns can be compared, and a wrap-up review when each campaign ends: what was planned, what happened, what it cost and what to change. For reporting across many sources, our [reporting automation](/solutions/reporting-automation) work covers the larger build.',
      ],
      points: [
        { title: 'Same Layout', description: 'Campaigns comparable.' },
        { title: 'Costs Included', description: 'Spend beside results.' },
        { title: 'Wrap-Up Review', description: 'Written lessons per campaign.' },
        { title: 'Naming First', description: 'Reports only as good as tags.' },
      ],
    },
    {
      eyebrow: 'Attribution',
      heading: 'Campaign Attribution: What the Numbers Can and Cannot Say',
      accentWords: 2,
      paragraphs: [
        'Campaign attribution assigns credit for a sale or lead to the campaigns that touched it, and every method is a model, not a fact. Google Analytics 4 now offers data-driven attribution, paid and organic last click, and Google paid channels last click; Google states that the first click, linear, time decay and position-based models have not been available since November 2023. Its lookback window is 30 days by default for acquisition events, with seven as an option, and 90 days for other key events, with 30 or 60 as options. A campaign that influences buyers over a longer cycle will be undercounted by any of these.',
        'So we report attribution with its model and window named, compare it with what the CRM shows for the same campaign, and, where the budget allows, test a campaign against a held-out group that did not see it. Reporting work that brings these sources together is part of our [AI reporting automation](/services/ai-reporting-automation) service, and tracing deals back to campaigns inside the CRM is covered on our [AI CRM software](/products/ai-sales-crm/ai-crm-software) page.',
      ],
      points: [
        { title: 'Model Named', description: 'Every number states its method.' },
        { title: 'Window Named', description: 'Long cycles undercounted.' },
        { title: 'CRM Compared', description: 'Two views of the same campaign.' },
        { title: 'Holdouts Where Possible', description: 'The most honest test.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A Furniture Maker’s New Range Launch',
      accentWords: 4,
      paragraphs: [
        'This is an illustration, not a client case. A 60-person furniture manufacturer sells to trade buyers and directly to consumers, using HubSpot, a project board, Google Ads and Meta ads run by an outside agency. Its last launch had campaign names that differed in every tool, half the traffic arrived as unassigned, and an AI-drafted email described a sofa as the most durable on the market with no evidence behind it.',
        'For the new range, one brief sets the goal, audience, offer, budget and evidence, and creates the HubSpot campaign, its ID and the tasks. HubSpot’s AI drafts the emails and landing page; the marketing manager edits them, and the product director signs off every claim against test results attached to the brief. All links are built from a published naming list, the agency follows the same list for paid social, and paid search uses auto-tagging. The launch checklist catches a redirect that stripped tracking from the trade page. Two weeks in, the wrap-up compares HubSpot’s campaign report with the analytics view and notes the attribution window used.',
      ],
      points: [
        { title: 'One Brief', description: 'Created the record and tasks.' },
        { title: 'Claims Signed Off', description: 'Against test results.' },
        { title: 'Agency Aligned', description: 'Same naming list.' },
        { title: 'Redirect Caught', description: 'Before tracking was lost.' },
      ],
    },
    {
      eyebrow: 'Fit',
      heading: 'When You Do Not Need New Campaign Software',
      accentWords: 3,
      paragraphs: [
        'A team running a few campaigns a quarter rarely needs a dedicated campaign management platform. The campaign tool inside its marketing platform, a shared board and a published naming list usually cover it. Buying more software before agreeing a brief template, an approval route and a naming standard tends to add a place for the same confusion to live.',
        'Dedicated work management for marketing earns its place when many people review many assets, agencies need controlled access, or proofs go through several formal stages. We start by fixing the process in the tools you have and recommend new software only when that process clearly needs it.',
      ],
      points: [
        { title: 'Process First', description: 'Brief, approvals and naming.' },
        { title: 'Existing Tools', description: 'Often enough for small teams.' },
        { title: 'Scale Signals', description: 'Many reviewers and agencies.' },
        { title: 'No Upsell', description: 'New software only when needed.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who AI Campaign Management Suits',
    items: [
      { title: 'Marketing Teams', description: 'Several campaigns a quarter across channels.' },
      { title: 'Teams With Agencies', description: 'Outside partners who need one standard.' },
      { title: 'B2B Companies', description: 'Long buying cycles and CRM reporting.' },
      { title: 'Online Retailers', description: 'Frequent promotions and launches.' },
      { title: 'Regulated Sectors', description: 'Claims and disclosures reviewed.' },
      { title: 'Marketing Agencies', description: 'One process across client accounts.' },
    ],
  },

  integrations: {
    eyebrow: 'Tools',
    heading: 'Where Campaign Management Runs',
    paragraphs: [
      'We work inside the platforms you already use, including [HubSpot](/platforms/hubspot-automation-services), Salesforce and Marketo for campaign records, project tools such as Asana, monday.com, Wrike and Adobe Workfront for tasks and proofs, and Google Analytics for reporting. Gaps between tools are connected with [Make](/platforms/make-automation-services), [Zapier](/platforms/zapier-automation-services) or [n8n](/platforms/n8n-automation-services). Agencies get one standard to work to; more on agency set-ups is on our [AI automation for marketing agencies](/industries/ai-automation-for-marketing-agencies) page.',
      'Each connection depends on the systems involved offering an API or integration, which is confirmed during discovery, along with who owns each account.',
    ],
    groups: [
      { label: 'Campaign Records', items: ['HubSpot', 'Salesforce', 'Marketo'] },
      { label: 'Work and Proofing', items: ['Asana', 'monday.com', 'Wrike', 'Adobe Workfront'] },
      { label: 'Channels', items: ['Email platforms', 'Social schedulers', 'Websites', 'Ad platforms'] },
      { label: 'Analytics', items: ['Google Analytics 4', 'CRM reports'] },
      { label: 'Workflow Platforms', items: ['Make', 'Zapier', 'n8n'] },
      { label: 'AI Models', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for Campaign Management',
    intro: 'We make campaigns easier to run and their results easier to trust, in the tools you already pay for.',
    items: [
      { title: 'Process Before Software', description: 'Briefs, approvals and naming first.' },
      { title: 'Claims Taken Seriously', description: 'Evidence checked before launch.' },
      { title: 'Honest Measurement', description: 'Models and limits stated.' },
      { title: 'Yours to Keep', description: 'Standards and set-up in your accounts.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Set It Up',
    intro:
      'It starts with a [free automation audit](/free-automation-audit) of one recent campaign, traced from brief to report. The project then follows the six steps of our [AI process automation services](/services/ai-automation), and you approve every template, stage and standard before it is used.',
    steps: [
      { title: 'Discovery', description: 'A recent campaign traced end to end.' },
      { title: 'Strategy and Mapping', description: 'Brief, stages and naming agreed.' },
      { title: 'Development', description: 'Records, templates and links set up.' },
      { title: 'Testing', description: 'A pilot campaign run with checks.' },
      { title: 'Deployment', description: 'Standards used for every campaign.' },
      { title: 'Monitoring and Improvement', description: 'Wrap-ups feed changes. Scope and terms are agreed per project.' },
    ],
    note: 'Bring one recent campaign’s brief, links and report, and read-only access to your marketing platform.',
  },

  cta: {
    bandHeading: 'Campaigns you can trust',
    heading: 'Run Campaigns That Launch Cleanly and Report Honestly',
    description:
      'Book a free automation audit. We will trace one recent campaign from brief to report and show where names, approvals, claims and tracking broke down.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Campaign Management Software: Common Questions',
  faqSideText: 'Not sure where your campaigns lose time or data? Bring one recent campaign to a free audit.',
  faqs: [
    {
      question: 'What is AI campaign management software?',
      answer:
        'The tools a marketing team uses to plan, approve, launch and measure campaigns, with AI drafting briefs and assets and summarising results. It is usually several connected tools.',
    },
    {
      question: 'Do we need a dedicated campaign management platform?',
      answer:
        'Often not. The campaign tool in your marketing platform, a shared board and a naming standard cover many teams. Dedicated tools help when many people review many assets.',
    },
    {
      question: 'How do we manage marketing campaigns with AI?',
      answer:
        'Let AI draft briefs, copy and summaries, and keep people on the offer, claims, approvals and budget. One campaign record and a naming standard keep it joined up.',
    },
    {
      question: 'Does AI publish campaign content automatically?',
      answer:
        'Not in what we set up. AI drafts are approved by a named person first. Some tools, such as HubSpot’s campaign agent, keep AI assets as drafts by design.',
    },
    {
      question: 'What is a UTM naming convention?',
      answer:
        'An agreed way to tag campaign links: lower case, fixed source and medium lists, one separator and a campaign ID. Values are case sensitive in Google Analytics.',
    },
    {
      question: 'Why is our campaign traffic showing as unassigned?',
      answer:
        'Usually because links were tagged inconsistently or tracking was lost in a redirect. A naming standard and a launch check on live links fix most of it.',
    },
    {
      question: 'Which attribution model should we use?',
      answer:
        'There is no true model. Google Analytics 4 offers data-driven and last-click options. We name the model and window in every report and compare with the CRM.',
    },
    {
      question: 'Who checks the claims in AI-written copy?',
      answer:
        'A named person, against evidence attached to the brief. Advertising rules require a reasonable basis or documentary evidence before a claim is published.',
    },
    {
      question: 'Do you manage our ad spend?',
      answer:
        'No. We do not buy media, set bids or manage budgets. We can draft ad copy for your team or agency and connect ad platform data to reporting.',
    },
    {
      question: 'Do we need cookie consent for campaign tracking?',
      answer:
        'For advertising cookies, yes, in the UK and EU. UK analytics-only cookies no longer need opt-in if people get clear information and a free way to object.',
    },
    {
      question: 'Can our agency work to the same standard?',
      answer:
        'Yes, and it should. We publish the naming list and brief template, and agencies build links and assets from them so reports join up.',
    },
    {
      question: 'How long before a campaign set-up is working?',
      answer:
        'It depends on your tools and how many channels you run. Scope and timing are agreed per project after the free audit.',
    },
  ],
};
