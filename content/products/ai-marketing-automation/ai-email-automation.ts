// content/products/ai-marketing-automation/ai-email-automation.ts
// Copy + SEO for /products/ai-marketing-automation/ai-email-automation.
// Rewritten 10 December 2026. Package: content/seo-content/products-ai-email-automation-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Focus is AI inside automated email: triggered workflows, AI subject lines and copy, send time optimization,
//   AI segments and predictions (with their data minimums), follow-ups, Apple Mail Privacy Protection, deliverability
//   requirements, consent and review before send. Owned elsewhere: the parent owns "AI marketing automation"; the
//   /solutions/marketing-automation hub owns lifecycle and journey strategy (welcome, abandoned cart, win-back);
//   ai-marketing-automation-software owns choosing the tool; ai-sales-automation-software owns sales sequences;
//   ai-sales-assistant owns "AI follow-up emails" drafted for reps.
// - Same controls as the parent: AI-drafted email content is reviewed by a person before it is sent.
// - Vendor facts are dated and sourced (Klaviyo, Mailchimp, HubSpot, Salesforce Trailhead, Apple). NOT stated
//   (unverified on 10 Dec 2026): ActiveCampaign and Brevo features, Mailchimp Content Optimizer, Einstein Engagement
//   Frequency minimums, a Microsoft rejection date, Mailchimp's 48-hour scheduling note. No vendor prices, no fines.
// - No statistics, open or click rates, testimonials, client names, guarantees. Not legal advice. The worked example
//   is an illustration.
// - Third-party facts were opened on 10 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_EMAIL_AUTOMATION_PATH = '/products/ai-marketing-automation/ai-email-automation';

export const aiEmailAutomationSeo: HubSeo = {
  name: 'AI Email Automation',
  path: AI_EMAIL_AUTOMATION_PATH,
  title: 'AI Email Automation That Earns the Inbox | Clickmasters',
  description:
    'AI email automation explained: triggered workflows, AI subject lines, send time optimization, predictions and their data needs, deliverability, consent.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Marketing Automation', path: '/products/ai-marketing-automation' },
    { name: 'AI Email Automation', path: AI_EMAIL_AUTOMATION_PATH },
  ],
};

export const aiEmailAutomationKeywords = [
  'AI email automation',
  'automated email workflows',
  'AI email marketing',
  'behavior-triggered emails',
  'email sequence automation',
  'automated follow-up emails',
  'how to automate email follow-ups',
  'AI subject line generation',
  'AI email personalization',
  'email segmentation with AI',
  'send time optimization',
  'Apple Mail Privacy Protection',
  'email deliverability requirements',
  'one-click unsubscribe',
  'human review before send',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI marketing automation', href: '/products/ai-marketing-automation', section: 'What Is AI Email Automation?' },
  { anchor: 'marketing automation', href: '/solutions/marketing-automation', section: 'What Is AI Email Automation?' },
  { anchor: 'AI marketing automation software', href: '/products/ai-marketing-automation/ai-marketing-automation-software', section: 'Automated Email Workflows: Where AI Fits' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What We Set Up' },
  { anchor: 'intelligent business automation', href: '/products/general-ai-automation/intelligent-business-automation', section: 'What AI Does and What People Keep' },
  { anchor: 'AI e-commerce automation software', href: '/products/ai-ecommerce-automation/ai-ecommerce-automation-software', section: 'Behavior-Triggered Emails' },
  { anchor: 'AI sales automation software', href: '/products/ai-sales-crm/ai-sales-automation-software', section: 'Email Sequence Automation and Follow-Ups' },
  { anchor: 'AI sales assistant', href: '/products/ai-sales-crm/ai-sales-assistant', section: 'Email Sequence Automation and Follow-Ups' },
  { anchor: 'AI customer service automation', href: '/products/ai-customer-support/ai-customer-service-automation', section: 'Email Deliverability Requirements' },
  { anchor: 'AI campaign management software', href: '/products/ai-marketing-automation/ai-campaign-management-software', section: 'Measuring Email After Apple Mail Privacy Protection' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'Consent and the Rules for AI-Written Email' },
  { anchor: 'AI automation for SaaS', href: '/industries/ai-automation-for-saas', section: 'Example: A Software Company’s Trial Emails' },
  { anchor: 'HubSpot', href: '/platforms/hubspot-automation-services', section: 'Where the Email Automation Runs' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Where the Email Automation Runs' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Where the Email Automation Runs' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Where the Email Automation Runs' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Set It Up' },
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'How We Set It Up' },
] as const;

export const aiEmailAutomation: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 4 },

  hero: {
    badge: 'AI Email Automation',
    heading: 'AI Email Automation That Earns Its Place in the Inbox',
    accentWords: 4,
    subheading:
      'Email tools now write subject lines, pick send times, build segments and predict who will buy next. Each feature has data it needs and limits it does not advertise, and none of it helps if mail lands in spam. This guide explains what the AI does, what it needs, and the sender rules and review steps that keep automated email working.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-email-automation/og.webp',
    imageAlt:
      'AI email automation explained by Clickmasters: triggered workflows, AI subject lines, send time optimization, AI segments and predictions, deliverability requirements and review before send',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Triggered workflows', 'AI subject lines', 'Send time tested', 'Segments checked', 'Sender rules met', 'Reviewed before send'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is AI Email Automation?',
    paragraphs: [
      'AI email automation is the use of AI inside automated email: messages sent on triggers and schedules, with AI helping to write them, choose who gets them and decide when they arrive. In practice it covers four kinds of feature. Writing help drafts subject lines and body copy. Send time optimization picks a delivery time for each person. AI segmentation turns a plain-language description into an audience. Predictions estimate who is likely to buy again, and when.',
      'The automation itself is not new. What AI email marketing adds is speed and a degree of personalization, but every feature depends on data and every message still depends on deliverability. A brilliant subject line in a spam folder does nothing. So this page covers the AI features and the plumbing around them: what each feature needs, the rules mailbox providers now enforce, and the review steps we keep.',
      'This page is one part of our [AI marketing automation](/products/ai-marketing-automation) work. The strategy behind lifecycle programmes, such as welcome series and win-back journeys, is covered by our [marketing automation](/solutions/marketing-automation) work.',
    ],
    problems: [
      'Emails go out at one time for everyone, wherever they are.',
      'AI features are switched on but the list is too small for them.',
      'Open rates look healthy, but sales do not follow.',
      'Follow-ups keep going after someone has replied.',
      'Gmail and Outlook started filtering mail into spam.',
      'Nobody checks AI-written copy before it goes out.',
    ],
  },

  explainer: {
    eyebrow: 'Workflows',
    heading: 'Automated Email Workflows: Where AI Fits',
    paragraphs: [
      'Automated email workflows have three parts: a trigger, such as a sign-up, a purchase or a page visit; rules about who qualifies and what happens next; and the messages themselves. AI helps most with the messages and the timing, a little with the rules, and not at all with the trigger, which is ordinary data. That is why a weak workflow is rarely fixed by adding AI. A workflow with the wrong trigger or missing exit rules sends the wrong email faster.',
      'The documentation also shows how much depends on your list. Klaviyo’s Smart Send Time requires that you can send campaigns to an audience of 12,000 people or more. Its predictions only switch on once a store has 500 or more paying customers, 180 days of order history including orders from the last month, and a group of repeat buyers with three or more orders each. HubSpot’s per-contact send time needs a Marketing Hub Enterprise subscription. Mailchimp’s send time optimization needs enough data from your sent emails, without giving a number. Choosing the tool in the first place is covered on our [AI marketing automation software](/products/ai-marketing-automation/ai-marketing-automation-software) page.',
    ],
    points: [
      { title: 'Trigger', description: 'The event that starts the email.' },
      { title: 'Rules', description: 'Who qualifies, who exits, what comes next.' },
      { title: 'Message', description: 'Where AI drafting helps most.' },
      { title: 'Timing', description: 'Where send time AI may help.' },
      { title: 'Data', description: 'What decides whether AI works at all.' },
    ],
  },

  features: {
    eyebrow: 'What We Set Up',
    heading: 'What We Set Up',
    intro:
      'We configure the email AI your platform already includes and connect missing data with [AI workflow automation](/services/ai-workflow-automation). Every AI-written email is reviewed by a person before it is sent.',
    items: [
      { title: 'Triggered Workflows', description: 'Sign-up, purchase and behaviour triggers with exit rules.' },
      { title: 'Follow-Up Rules', description: 'Stop on reply, booking or purchase.' },
      { title: 'AI Drafting', description: 'Subject lines and copy drafted, edited by people.' },
      { title: 'Send Time Tests', description: 'Run where the list is big enough.' },
      { title: 'AI Segments Checked', description: 'Consent and exclusions confirmed.' },
      { title: 'Sender Set-Up', description: 'SPF, DKIM, DMARC and one-click unsubscribe.' },
      { title: 'Click-Based Reporting', description: 'Results not distorted by automatic opens.' },
      { title: 'Review Steps', description: 'Approval before any new email goes live.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Triggered Email, Step by Step',
    intro: 'A new customer makes a first purchase. This is the path for the follow-up email in a typical set-up.',
    steps: [
      { title: 'Event Received', description: 'The order reaches the email platform.' },
      { title: 'Consent Checked', description: 'Marketing permission confirmed, or a service-only email.' },
      { title: 'Rules Applied', description: 'Exclusions such as refunds or recent complaints.' },
      { title: 'Content Chosen', description: 'An approved, AI-drafted template personalised with order data.' },
      { title: 'Timing Set', description: 'A fixed delay, or a send time the platform predicts.' },
      { title: 'Sent and Signed', description: 'Authenticated mail with one-click unsubscribe.' },
      { title: 'Exit Checked', description: 'A reply or repeat purchase stops the next email.' },
      { title: 'Results Read', description: 'Clicks and purchases, not just opens.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'What AI Email Personalization Gives You',
    intro: 'Done carefully, AI email personalization and automation give you timely, relevant email without more hours from the team.',
    items: [
      { title: 'Timely Emails', description: 'Sent when something happens, not on a schedule.' },
      { title: 'Less Writing Time', description: 'Drafts and subject line options in seconds.' },
      { title: 'Better Timing', description: 'Delivery times tested, where data allows.' },
      { title: 'Sharper Audiences', description: 'Segments described in plain language, then checked.' },
      { title: 'Fewer Annoyed Contacts', description: 'Follow-ups stop when people respond.' },
      { title: 'Reliable Delivery', description: 'Sender requirements met before scaling up.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'What AI Does and What People Keep',
    paragraphs: [
      'The email platforms are consistent on one point: generative AI suggests and a person decides. Klaviyo’s subject line assistant suggests up to three options from a short description. HubSpot generates subject line and preview text suggestions and tells users to verify the accuracy of the output, especially any statistics or facts. Mailchimp’s Write with AI asks you to review its suggestions before adding them to your content, and Klaviyo says you are still responsible for the final definition of any segment its AI builds. Send time features are different: once you switch them on for a send, they act automatically. Our approach to deciding which steps run on their own and which need a person is set out on our [intelligent business automation](/products/general-ai-automation/intelligent-business-automation) page.',
      'Human review before send is the rule in everything we set up. A person approves every new template and every change to AI-drafted copy, checks claims about prices, stock, health or money, and decides who may receive marketing at all.',
    ],
    aiDoes: [
      'Drafts subject lines and preview text',
      'Drafts and rewrites email copy',
      'Builds segments from plain language',
      'Predicts lifetime value and next order',
      'Tests and chooses send times',
      'Summarises campaign results',
    ],
    peopleDo: [
      'Approve every new or changed email',
      'Check claims about prices and products',
      'Decide who may receive marketing',
      'Set exit and suppression rules',
      'Handle replies and complaints',
      'Own sender reputation and settings',
    ],
  },

  spotlight: {
    eyebrow: 'Timing',
    heading: 'Send Time Optimization, Explained',
    paragraphs: [
      'Send time optimization predicts when each person is most likely to engage and delivers then. The methods differ. Klaviyo runs a test: an exploratory phase sends across all 24 hours of the day, and a focused phase then sends each recipient one email at the recommended time, two hours before it or two hours after it. HubSpot calculates each contact’s best time from their opens and clicks over the past 90 days, lets you set a sending range of up to seven days, and sends contacts without enough engagement data at the start of the range. Salesforce’s Einstein Send Time Optimization uses 90 days of engagement data and can take up to 72 hours to activate. Mailchimp’s version is not available for automated emails, only for one-off campaigns.',
      'Two cautions apply. Most of these models learn from opens, and opens are now unreliable, as the section on Apple Mail Privacy Protection explains. And for triggered emails, the trigger is usually the best timing signal: an order confirmation or a reply to a question belongs right away, not at a predicted hour. We use send time optimization on newsletters and campaigns with large enough lists, and test it against a fixed send time before trusting it.',
    ],
    points: [
      { title: 'Test or Model', description: 'Some tools test; others predict per person.' },
      { title: 'Data Needed', description: 'Large lists and recent engagement.' },
      { title: 'Campaigns, Not Triggers', description: 'Event emails go when the event happens.' },
      { title: 'Opens Distorted', description: 'Click data matters more.' },
      { title: 'Tested Against Fixed', description: 'Proof before reliance.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Writing',
      heading: 'AI Subject Line Generation and Copy',
      accentWords: 4,
      paragraphs: [
        'AI subject line generation is the most common AI email feature and the easiest to use well. HubSpot offers it on all products and plans, producing two suggestions at a time based on the email’s content, with a limited number of regenerations. Klaviyo’s assistant needs a description of at least three words and suggests up to three options, with a daily generation limit. Mailchimp’s Write with AI, still in beta, is limited to Standard and higher plans and to accounts whose primary address is in the US, UK, Canada or Australia, and it refuses to write about alcohol, tobacco, weapons, cannabis, vaping, health or financial advice.',
        'We use AI drafts as a starting point, then edit for your voice and facts. Subject lines are tested against each other on clicks, not opens, and never promise what the email does not deliver. A short list of words and claims the brand never uses keeps drafts consistent.',
      ],
      points: [
        { title: 'Options, Not Answers', description: 'Two or three drafts to choose from.' },
        { title: 'Edited for Voice', description: 'Brand wording applied by people.' },
        { title: 'Facts Checked', description: 'Prices, dates and claims verified.' },
        { title: 'Tested on Clicks', description: 'Not on automatic opens.' },
      ],
    },
    {
      eyebrow: 'Audiences',
      heading: 'Email Segmentation With AI',
      accentWords: 3,
      paragraphs: [
        'Email segmentation with AI lets you describe an audience in plain language and have the platform build the rules. Klaviyo’s Segments AI converts normal phrases and sentences into a segment, needs a paid account, is not available for accounts hosted in the EU, and states that you are still responsible for the final segment definition. Predictions add another layer: Klaviyo calculates predicted lifetime value, churn risk and expected date of next order once you meet its data thresholds, and Mailchimp predicts lifetime value and demographics for contacts once a store is connected and at least one campaign has been sent.',
        'The risk with AI-built segments is what they leave out. A segment that looks right may miss a consent condition or include people who should be suppressed. We read every AI-built segment’s rules before use, check that marketing consent is part of it, and compare the count with what we expect. Predicted gender and age are not used to target or exclude people in what we build.',
      ],
      points: [
        { title: 'Read the Rules', description: 'Every AI-built segment checked.' },
        { title: 'Consent Included', description: 'Permission is always a condition.' },
        { title: 'Counts Compared', description: 'Size checked against expectations.' },
        { title: 'No Demographic Guessing', description: 'Predicted age and gender not used to target.' },
      ],
    },
    {
      eyebrow: 'Triggers',
      heading: 'Behavior-Triggered Emails',
      accentWords: 3,
      paragraphs: [
        'Behavior-triggered emails are sent because someone did something: signed up, bought, viewed a product, started a trial or stopped using a feature. They tend to be the most useful emails a business sends, because they answer a moment the person created. The work is in the data. The email platform needs the event, the right customer and the details to personalise the message, which often means connecting a shop, a booking system or a product database.',
        'Every triggered workflow needs exit rules as well as entry rules. Someone who buys should leave a browse reminder; someone who complains should leave a promotional series; someone who unsubscribes from marketing should still get their receipt. We map these before building. For online shops, the connections between the store, the email tool and other systems are covered on our [AI e-commerce automation software](/products/ai-ecommerce-automation/ai-ecommerce-automation-software) page.',
      ],
      points: [
        { title: 'Clean Events', description: 'The right action, person and details.' },
        { title: 'Entry Rules', description: 'Who qualifies for the email.' },
        { title: 'Exit Rules', description: 'Who leaves, and when.' },
        { title: 'Service Still Sent', description: 'Receipts reach people who opted out of marketing.' },
      ],
    },
    {
      eyebrow: 'Follow-Ups',
      heading: 'Email Sequence Automation and Follow-Ups',
      accentWords: 5,
      paragraphs: [
        'Email sequence automation sends a series of messages over time, and the most important rule is when to stop. HubSpot’s sequences, which send one-to-one sales emails from a rep’s own inbox, automatically unenrol a contact who replies or books a meeting. They are also capped at 500 emails a day for Professional seats and 1,000 for Enterprise seats, on a rolling 24 hours, on top of whatever limits the email provider sets. Marketing workflows, by contrast, send from the platform’s servers to many people at once.',
        'So how to automate email follow-ups depends on who they come from. Automated follow-up emails from marketing stop on a purchase, a booking or an unsubscribe. Sales follow-ups from a person’s inbox stop on any reply, and are covered on our [AI sales automation software](/products/ai-sales-crm/ai-sales-automation-software) page. One-off follow-ups a rep drafts with AI after a call are covered on our [AI sales assistant](/products/ai-sales-crm/ai-sales-assistant) page.',
      ],
      points: [
        { title: 'Stop on Reply', description: 'Any reply ends the sequence.' },
        { title: 'Stop on Action', description: 'Purchase or booking ends it too.' },
        { title: 'Daily Limits', description: 'Inbox sending is capped.' },
        { title: 'Right Sender', description: 'Marketing or a person, chosen on purpose.' },
      ],
    },
    {
      eyebrow: 'Deliverability',
      heading: 'Email Deliverability Requirements',
      accentWords: 3,
      paragraphs: [
        'Since February 2024, Google has required anyone sending more than 5,000 messages a day to Gmail accounts to set up SPF, DKIM and DMARC email authentication, support one-click unsubscribe on marketing messages with a visible unsubscribe link, and keep spam rates below 0.10%, never reaching 0.30%. Google’s FAQ says unsubscribe requests should be honoured within 48 hours, and that it began ramping up enforcement on non-compliant traffic from November 2025. Yahoo set similar requirements from February 2024, asks senders to honour unsubscribes within 2 days, and highly recommends the RFC 8058 method. Microsoft began sending non-compliant mail from high-volume senders to Outlook.com junk folders on 5 May 2025.',
        'One-click unsubscribe is defined in RFC 8058, which requires a specific header and a DKIM signature that covers it. Most email platforms handle this for marketing mail, but custom sending from a CRM or an app may not. We check authentication on every sending domain, separate marketing from service mail, and watch spam rates before increasing volume. Service messages such as order updates follow different rules, covered on our [AI customer service automation](/products/ai-customer-support/ai-customer-service-automation) page.',
      ],
      points: [
        { title: 'SPF, DKIM, DMARC', description: 'Set up on every sending domain.' },
        { title: 'One-Click Unsubscribe', description: 'Header and visible link both present.' },
        { title: 'Spam Rate Watched', description: 'Kept well below the limits.' },
        { title: 'Fast Opt-Outs', description: 'Honoured within the providers’ timelines.' },
      ],
    },
    {
      eyebrow: 'Measuring',
      heading: 'Measuring Email After Apple Mail Privacy Protection',
      accentWords: 4,
      paragraphs: [
        'Apple Mail Privacy Protection downloads remote content in the background by default, which includes the tracking pixel that counts an open. Klaviyo says it has no way of distinguishing between a true human open and an automated open when the protection is enabled. Mailchimp says emails in Apple Mail are reported as opened regardless of the contact’s activity, and that clicks and purchases are stronger signs of engagement. Mailchimp also notes knock-on effects: automations triggered by opens reach more people, resends to non-openers miss Apple Mail users, and open-based tests may be inaccurate.',
        'We measure automated email on clicks, replies, purchases, bookings and unsubscribes, and rebuild any workflow that branches on opens. Send time and engagement models that learn from opens are treated with caution. Measuring email alongside other channels in a campaign is covered on our [AI campaign management software](/products/ai-marketing-automation/ai-campaign-management-software) page.',
      ],
      points: [
        { title: 'Opens Inflated', description: 'Automatic opens counted as real.' },
        { title: 'Clicks and Purchases', description: 'The signals we report on.' },
        { title: 'No Open Branches', description: 'Workflows rebuilt on clicks.' },
        { title: 'Models With Care', description: 'Open-trained AI treated cautiously.' },
      ],
    },
    {
      eyebrow: 'Rules',
      heading: 'Consent and the Rules for AI-Written Email',
      accentWords: 6,
      paragraphs: [
        'AI does not change the consent rules for email; it makes them easier to break at scale. In the US, CAN-SPAM requires a valid physical postal address in commercial email and opt-outs honoured within 10 business days. In the UK, PECR allows marketing email without fresh consent only to existing customers, about similar products, and only where each person was offered an easy, free way to opt out when their details were collected and in every message since. Under the GDPR, anyone may object to their data being used for direct marketing, and to profiling connected with it, and from then on it may not be used for that marketing.',
        'Content rules apply too. The FTC’s rule on consumer reviews and testimonials, effective 21 October 2024, prohibits fake reviews, and the FTC has said AI-generated reviews are covered, so AI is never used to write testimonials for an email. Under the EU AI Act, AI-generated text published to inform the public on matters of public interest must be disclosed unless it has had human review and someone holds editorial responsibility; ordinary marketing email is rarely that kind of text, and our review step covers it either way. A short policy on what AI may and may not write is part of our [AI strategy and advisory](/services/ai-strategy-advisory) work. This is not legal advice.',
      ],
      points: [
        { title: 'Consent Checked', description: 'In every segment and workflow.' },
        { title: 'Address and Opt-Out', description: 'In every commercial email.' },
        { title: 'Objections Honoured', description: 'Including profiling for marketing.' },
        { title: 'No AI Testimonials', description: 'Reviews only from real customers.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A Software Company’s Trial Emails',
      accentWords: 4,
      paragraphs: [
        'This is an illustration, not a client case. A business software company offers a 14-day free trial and uses HubSpot. Every trial user gets the same five emails on fixed days, whatever they do in the product, and the sales team follows up by hand. Several sales emails go to people who have already bought.',
        'The trial emails are rebuilt as behavior-triggered emails: product events, such as connecting a data source or inviting a colleague, are sent to HubSpot, and each email depends on what the person has and has not done. AI drafts the first versions of each email and subject line; the product marketer edits them and the head of marketing approves. Anyone who buys leaves the trial series at once, and sales sequences stop on any reply. Authentication is checked on the marketing and sales sending domains, and reporting moves from opens to activation and purchases. Send time optimization is left off for the trial series, because the event itself is the right time. More on software companies is on our [AI automation for SaaS](/industries/ai-automation-for-saas) page.',
      ],
      points: [
        { title: 'Events, Not Days', description: 'Emails follow what users do.' },
        { title: 'Drafted, Then Approved', description: 'AI first drafts, people final.' },
        { title: 'Buyers Exit', description: 'No sales emails after purchase.' },
        { title: 'Activation Measured', description: 'Not opens.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who AI Email Marketing Suits',
    items: [
      { title: 'Online Shops', description: 'Order and browsing events driving email.' },
      { title: 'Software Companies', description: 'Trials, onboarding and product usage.' },
      { title: 'Service Businesses', description: 'Bookings, follow-ups and reminders.' },
      { title: 'Small Marketing Teams', description: 'More email without more hours.' },
      { title: 'Growing Senders', description: 'Teams approaching provider sending limits.' },
      { title: 'Regulated Sectors', description: 'Teams that need every send reviewed.' },
    ],
  },

  integrations: {
    eyebrow: 'Tools',
    heading: 'Where the Email Automation Runs',
    paragraphs: [
      'We work inside the email platform you already use, including [HubSpot](/platforms/hubspot-automation-services), Klaviyo, Mailchimp, ActiveCampaign, Brevo and Salesforce Marketing Cloud, and use its own AI first. Where events or data live elsewhere, such as a product database, booking tool or shop, we connect them with [Make](/platforms/make-automation-services), [Zapier](/platforms/zapier-automation-services) or [n8n](/platforms/n8n-automation-services).',
      'Each connection depends on the systems involved offering an API or integration, which is confirmed during discovery, along with your sending domains and authentication.',
    ],
    groups: [
      { label: 'Email Platforms', items: ['HubSpot', 'Klaviyo', 'Mailchimp', 'ActiveCampaign', 'Brevo', 'Salesforce Marketing Cloud'] },
      { label: 'Event Sources', items: ['Shopify', 'WooCommerce', 'Product databases', 'Booking tools'] },
      { label: 'CRMs', items: ['HubSpot CRM', 'Salesforce', 'Pipedrive'] },
      { label: 'Workflow Platforms', items: ['Make', 'Zapier', 'n8n'] },
      { label: 'Deliverability', items: ['Google Postmaster Tools', 'DMARC reports'] },
      { label: 'AI Models', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for Email Automation',
    intro: 'We build email that people are glad to get, sent from domains mailbox providers trust.',
    items: [
      { title: 'Data Before AI', description: 'Triggers and lists fixed first.' },
      { title: 'Reviewed Before Send', description: 'People approve every AI-drafted email.' },
      { title: 'Deliverability Built In', description: 'Sender requirements checked on every domain.' },
      { title: 'Yours to Keep', description: 'Workflows and settings in your accounts.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Set It Up',
    intro:
      'It starts with a [free automation audit](/free-automation-audit) of your email platform, sending domains, lists and current workflows. The project then follows the six steps of our [AI process automation services](/services/ai-automation), and you approve every email and workflow before it goes live.',
    steps: [
      { title: 'Discovery', description: 'Platform, domains, lists, consent and workflows.' },
      { title: 'Strategy and Mapping', description: 'Triggers, exits and AI features agreed.' },
      { title: 'Development', description: 'Workflows, templates and data connections built.' },
      { title: 'Testing', description: 'Test sends, authentication and exit rules checked.' },
      { title: 'Deployment', description: 'One workflow live first, volume increased gradually.' },
      { title: 'Monitoring and Improvement', description: 'Clicks, spam rates and unsubscribes reviewed. Scope and terms are agreed per project.' },
    ],
    note: 'Bring your email platform login details for a read-only review and a list of your current automated emails.',
  },

  cta: {
    bandHeading: 'Email that arrives',
    heading: 'Make Your Automated Email Smarter and Safer',
    description:
      'Book a free automation audit. We will review your email platform, sending domains and workflows, and show which AI features your data can support and what to fix first.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Email Automation: Common Questions',
  faqSideText: 'Not sure which AI email features your list can support? Bring your list size and platform to a free audit.',
  faqs: [
    {
      question: 'What is AI email automation?',
      answer:
        'Automated email with AI helping to write messages, choose audiences, predict behaviour and pick send times. The triggers and rules are ordinary automation; AI improves the content and timing.',
    },
    {
      question: 'Does AI send emails without anyone checking?',
      answer:
        'Not in what we set up. AI drafts subject lines and copy, and a person approves every new or changed email. Send time features choose delivery times automatically once switched on.',
    },
    {
      question: 'Is our list big enough for AI features?',
      answer:
        'It depends on the feature. Klaviyo’s Smart Send Time needs an audience of 12,000 or more, and its predictions need at least 500 customers who have ordered. Writing help works at any size.',
    },
    {
      question: 'Does send time optimization work for triggered emails?',
      answer:
        'Usually not, and some tools do not offer it there. A triggered email’s best time is usually right after the event. We use it for newsletters and campaigns.',
    },
    {
      question: 'Why are our open rates so high?',
      answer:
        'Apple Mail Privacy Protection loads emails in the background, which can count as opens. Clicks, replies and purchases are better measures.',
    },
    {
      question: 'How do we automate email follow-ups?',
      answer:
        'Set a trigger, a short series and clear stop rules: a reply, booking, purchase or unsubscribe ends it. Sales follow-ups from a person’s inbox should stop on any reply.',
    },
    {
      question: 'What do Gmail and Yahoo require from senders?',
      answer:
        'Bulk senders need SPF, DKIM and DMARC, one-click unsubscribe on marketing mail, low spam rates and quick handling of unsubscribes. Microsoft has similar rules for Outlook.com.',
    },
    {
      question: 'Can AI build our segments?',
      answer:
        'Some platforms build segments from plain language. We read the rules of every AI-built segment and confirm marketing consent is included before using it.',
    },
    {
      question: 'Do we need to say an email was written by AI?',
      answer:
        'Ordinary marketing email rarely needs a label, and human review covers most rules. AI is never used to write testimonials or reviews.',
    },
    {
      question: 'Can we email past customers without consent?',
      answer:
        'In the UK, only about similar products, and only if they were given a simple way to refuse when their details were collected and in every email. Rules differ elsewhere.',
    },
    {
      question: 'Which email platform is best for AI features?',
      answer:
        'The one your data supports. Feature lists look alike; the differences are data minimums, plan requirements and how well the platform connects to your shop or CRM.',
    },
    {
      question: 'Will AI replace our email marketer?',
      answer:
        'No. It speeds up drafting, testing and segmenting, but people still decide the message, check the facts and own the relationship with subscribers.',
    },
  ],
};
