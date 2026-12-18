// content/products/industry-specific-ai-automation/ai-real-estate-automation.ts
// Copy + SEO for /products/industry-specific-ai-automation/ai-real-estate-automation.
// Rewritten 9 December 2026. Package: content/seo-content/products-ai-real-estate-automation-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Angle: the software side of real estate automation for sales brokerages and teams. What the CRM,
//   transaction, showing and e-signature tools already automate, how they connect (APIs, webhooks), what we
//   build between them, and one buyer deal from enquiry to past-client nurture. The sector view, property
//   management and the full rules belong to /industries/ai-automation-for-real-estate; link there instead of
//   repeating its detail.
// - Policies already stated on the site and reused here: inbound only (no cold texting or calling, no scraped
//   or bought lists); consent recorded where it is given; tour confirmation waits for a signed buyer agreement;
//   automation never sends, changes or confirms payment instructions; agents set price and terms and approve
//   offers, documents and client-facing messages; the same answer for every enquirer.
// - Vendor facts (Follow Up Boss, Dotloop, SkySlope, DocuSign, ShowingTime, RESO, Lofty, BoldTrail) and rules
//   (NAR, Fair Housing Act, 47 CFR 64.1200, CAN-SPAM, NTSELAT, Renters' Rights Act, FBI IC3) were opened on their
//   primary pages on 9 December 2026 and are listed in the package's 06 file and in content/products/sources.ts.
//   Re-check the vendor rows before 1 March 2027. Not used because the primary page could not be opened:
//   California AB 723, FCC 24-17, Zillow's CRM lead-delivery page, "formerly Chime/kvCORE".
// - Core systems connect only "where they offer an API or integration, confirmed during discovery".
// - No statistics, prices, testimonials, client names or guarantees about Clickmasters. The worked example is
//   labelled as an illustration. Monitoring after launch: "scope and terms are agreed per project". The brokerage
//   owns automations, accounts and documentation and pays platform and AI usage costs directly.
//
// Keyword ownership: this page owns "real estate automation software" and the deal-stage software terms in
// `aiRealEstateAutomationKeywords`. "AI automation for real estate" belongs to the industry page and
// "industry-specific AI solutions" to the parent; neither is used in this page's title or headings.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. howItWorks/benefits/whyUs intros and every point or item description are plain text.
// Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_REAL_ESTATE_AUTOMATION_PATH = '/products/industry-specific-ai-automation/ai-real-estate-automation';

export const aiRealEstateAutomationSeo: HubSeo = {
  name: 'AI Real Estate Automation',
  path: AI_REAL_ESTATE_AUTOMATION_PATH,
  title: 'Real Estate Automation Software on Your CRM | Clickmasters',
  description:
    'Real estate automation software built on the CRM you already use: lead follow-up, showings, transaction checklists and nurture, with agents approving.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'Industry-Specific AI Automation', path: '/products/industry-specific-ai-automation' },
    { name: 'AI Real Estate Automation', path: AI_REAL_ESTATE_AUTOMATION_PATH },
  ],
};

export const aiRealEstateAutomationKeywords = [
  'real estate automation software',
  'AI real estate automation',
  'real estate CRM automation',
  'Follow Up Boss automation',
  'transaction coordination automation',
  'showing scheduling automation',
  'real estate lead follow-up automation',
  'brokerage back-office automation',
  'real estate workflow automation',
  'real estate AI assistant',
  'automate real estate with your existing CRM',
  'real estate automation vs real estate CRM',
  'can real estate agents be automated',
  'can AI write a real estate listing',
  'how to automate transaction coordination',
];

// Contextual internal links used in the copy below (all indexable; checked 9 Dec 2026).
export const internalLinks = [
  { anchor: 'industry-specific automation', href: '/products/industry-specific-ai-automation', section: 'What Is Real Estate Automation Software?' },
  { anchor: 'AI automation for real estate businesses', href: '/industries/ai-automation-for-real-estate', section: 'What Is Real Estate Automation Software?' },
  { anchor: 'AI CRM software', href: '/products/ai-sales-crm/ai-crm-software', section: 'Three Layers of Real Estate Software' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Three Layers of Real Estate Software' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Three Layers of Real Estate Software' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Three Layers of Real Estate Software' },
  { anchor: 'how n8n, Zapier and Make compare', href: '/blog/n8n-vs-zapier-vs-make', section: 'Three Layers of Real Estate Software' },
  { anchor: 'AI lead management software', href: '/products/ai-sales-crm/ai-lead-management-software', section: 'What We Automate Across the Deal' },
  { anchor: 'appointment booking automation', href: '/solutions/appointment-booking-automation', section: 'What We Automate Across the Deal' },
  { anchor: 'AI receptionist case study', href: '/case-studies/ai-receptionist-lead-response-automation', section: 'Where AI Helps and Where Agents Decide' },
  { anchor: 'AI voice agents', href: '/services/ai-voice-agents', section: 'Where AI Helps and Where Agents Decide' },
  { anchor: 'AI chatbots', href: '/services/ai-chatbots', section: 'Where AI Helps and Where Agents Decide' },
  { anchor: 'CRM automation', href: '/solutions/crm-automation', section: 'Follow Up Boss Automation and Other Real Estate CRMs' },
  { anchor: 'HubSpot', href: '/platforms/hubspot-automation-services', section: 'Follow Up Boss Automation and Other Real Estate CRMs' },
  { anchor: 'GoHighLevel', href: '/platforms/gohighlevel-automation-services', section: 'Follow Up Boss Automation and Other Real Estate CRMs' },
  { anchor: 'document automation', href: '/solutions/document-automation', section: 'Transaction Coordination Automation' },
  { anchor: 'AI data extraction', href: '/products/ai-document-data-intelligence/ai-data-extraction-software', section: 'Transaction Coordination Automation' },
  { anchor: 'rules for real estate automation in full', href: '/industries/ai-automation-for-real-estate', section: 'Rules That Change How It Is Built' },
  { anchor: 'payment controls for finance teams', href: '/products/ai-finance-accounting', section: 'Wire Fraud and Payment Details' },
  { anchor: 'lead generation automation', href: '/solutions/lead-generation-automation', section: 'Clean Data Before Automation' },
  { anchor: 'AI email automation', href: '/products/ai-marketing-automation/ai-email-automation', section: 'Example: A 12-Agent Team' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Technologies and Integrations' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How a Real Estate Automation Project Runs' },
] as const;

export const aiRealEstateAutomation: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 4 },

  hero: {
    badge: 'AI Real Estate Automation',
    heading: 'Real Estate Automation Software That Runs on Your Existing CRM',
    accentWords: 3,
    subheading:
      'Most brokerages already pay for a CRM, a transaction tool, a showing service and e-signature. The work that slips is what happens between them. Clickmasters builds real estate automation software inside those accounts, so every lead gets a reply, every showing and deadline is tracked, and agents approve what goes to clients.',
    primaryCta: { text: 'Book a Free Real Estate Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-real-estate-automation/og.webp',
    imageAlt:
      'Real estate automation software by Clickmasters: one buyer deal moving from enquiry to showing, offer, transaction checklist, closing and past-client nurture on the brokerage’s existing CRM',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Lead intake and routing', 'Showing requests', 'Buyer agreement checks', 'Transaction deadlines', 'Document chasing', 'Past-client nurture'],
  },

  intro: {
    eyebrow: 'What It Is',
    heading: 'What Is Real Estate Automation Software?',
    paragraphs: [
      'Real estate automation software is the set of rules, workflows and AI assistants that move a lead or a deal from one step to the next without someone re-typing it. It captures an enquiry and logs it in the CRM, sends the first reply, books a showing against real availability, turns contract dates into tasks, chases missing documents and keeps past clients in touch after closing. Some of it is built into the tools a brokerage already uses. The rest is the connective work between those tools, which is where most deals lose time.',
      'This page covers the software side for sales brokerages and teams: what your CRM and transaction tools already automate, how they connect, what we build between them, and one buyer deal traced from first enquiry to past-client nurture. It is one of our sector pages for [industry-specific automation](/products/industry-specific-ai-automation). For the sector as a whole, including property management, the UK market and the rules in more depth, read [AI automation for real estate businesses](/industries/ai-automation-for-real-estate).',
      'We are an automation agency, not a real estate software vendor. We do not sell a CRM or replace your transaction platform. We build in your accounts, around the systems your agents already know, and hand over the workflows and documentation.',
    ],
    problems: [
      'Leads arrive from portals, the website, sign calls and referrals, and each source lands somewhere different.',
      'The same buyer exists three times in the CRM, under three spellings and two lead sources.',
      'Showing requests turn into long text threads between buyers, agents and sellers.',
      'Contract dates live in a spreadsheet, and documents are chased one email at a time.',
      'The CRM, the transaction tool and the e-signature tool disagree about where each deal stands.',
      'Past clients hear nothing after closing, even though referrals start there.',
    ],
  },

  explainer: {
    eyebrow: 'Your Stack',
    heading: 'Three Layers of Real Estate Software, and Where the Gaps Are',
    paragraphs: [
      'A typical brokerage runs on three layers. The first is the CRM, which holds contacts and the pipeline and already has its own automation. Follow Up Boss, for example, has automations that act when a chosen event or condition happens, and it includes AI features such as smart summaries, suggested tasks and smart messages with no additional charge, as of December 2026. Lofty offers a Sales Agent that captures and qualifies leads and books appointments, listed as an add-on, and BoldTrail offers Concierge AI, which texts and qualifies new leads and alerts an agent when a person needs to step in. If you are choosing a CRM rather than automating one, our page on [AI CRM software](/products/ai-sales-crm/ai-crm-software) sets out what to compare.',
      'The second layer is the deal tools: a transaction management platform such as Dotloop or SkySlope, an e-signature tool such as DocuSign, and a showing service such as ShowingTime. Each does its own job well. The third layer is the connective work between all of them: the workflows that pass a lead, a date or a signed document from one system to the next. That layer is usually missing, and it is what we build, using [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services), [n8n](/platforms/n8n-automation-services) or code, depending on volume, cost and who will maintain it. Our comparison of [how n8n, Zapier and Make compare](/blog/n8n-vs-zapier-vs-make) explains that choice.',
      'So when you automate real estate with your existing CRM, the first question is never which new app to buy. It is what each layer already does, what it is switched off or half set up, and which hand-offs between layers still depend on someone remembering.',
    ],
    points: [
      { title: 'Layer 1: The CRM', description: 'Contacts, pipeline stages, built-in automations and, increasingly, built-in AI for summaries and follow-up.' },
      { title: 'Layer 2: Deal Tools', description: 'Transaction management, e-signature and showing services, each holding part of the deal.' },
      { title: 'Layer 3: The Connections', description: 'Workflows that pass leads, dates, documents and status between the first two layers.' },
      { title: 'Use What You Pay For', description: 'Built-in automation and AI are set up first; we build only what they cannot do.' },
      { title: 'You Own the Result', description: 'Automations, accounts and documentation belong to your brokerage.' },
    ],
  },

  features: {
    eyebrow: 'What We Automate',
    heading: 'What We Automate Across the Deal',
    intro:
      'Each area is a building block, scoped per brokerage. Most teams start with lead intake and routing, which is where [AI lead management software](/products/ai-sales-crm/ai-lead-management-software) and good CRM rules overlap, then add showing scheduling automation, using the same pattern as our [appointment booking automation](/solutions/appointment-booking-automation), and then the transaction stages.',
    items: [
      { title: 'Lead Intake and De-Duplication', description: 'Every source lands in the CRM once, matched to any existing contact, with the source named the same way every time.' },
      { title: 'Routing and First Reply', description: 'Leads are assigned by your rules, such as area, price band or rotation, and get a first reply from approved templates.' },
      { title: 'Showing Requests', description: 'Buyers pick from real availability; the tour is confirmed only once a signed buyer agreement is on file.' },
      { title: 'CRM Updates', description: 'Showings, notes, stage changes and signed documents are written back so the pipeline matches reality.' },
      { title: 'Transaction Checklists', description: 'Contract dates become tasks and reminders, and each milestone waits for the coordinator to sign it off.' },
      { title: 'Document Intake', description: 'Incoming documents are filed to the right deal, with key fields extracted for a person to confirm.' },
      { title: 'Listing Admin', description: 'Draft descriptions from your listing data for the agent to check, and status kept consistent across systems.' },
      { title: 'Past-Client Nurture', description: 'Closing anniversaries and check-ins on messages your team approves, with opt-outs honoured everywhere.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Buyer Deal, From Enquiry to Past-Client Nurture',
    intro:
      'This is how a single buyer deal moves through a connected set of real estate automation software. The triggers, rules and approval points are mapped with your team and approved before anything is built.',
    steps: [
      { title: 'Enquiry', description: 'A portal or website enquiry arrives. The contact is created or matched in the CRM, the source and any consent are recorded, and a first reply goes out from an approved template.' },
      { title: 'Qualification and Routing', description: 'A few questions capture timeline, financing status and areas. The lead is assigned by your rules, and the agent is alerted with a short summary.' },
      { title: 'Buyer Agreement', description: 'When the buyer asks to tour, the agent sends the written buyer agreement with the terms they set. The automation tracks whether it is signed.' },
      { title: 'Showing', description: 'The buyer picks a time from real availability. The confirmation waits for the signed agreement, and reminders go to everyone involved.' },
      { title: 'Offer and Contract', description: 'The agent negotiates and approves every document. Once the contract is signed, the key dates are read into a transaction checklist.' },
      { title: 'Transaction to Closing', description: 'Deadlines create tasks and reminders, missing documents are requested, and the coordinator signs off each milestone through to closing.' },
      { title: 'Past-Client Nurture', description: 'After closing, the client moves into a nurture sequence your team approves, such as a check-in on the purchase anniversary.' },
    ],
  },

  benefits: {
    eyebrow: 'Benefits',
    heading: 'What Changes for Agents, Coordinators and Brokers',
    intro: 'Routine admin moves into the background, so people spend their time on clients and decisions.',
    items: [
      { title: 'No Lead Sits Unlogged', description: 'Every enquiry is in the CRM with its source, whoever is busy when it arrives.' },
      { title: 'One Record per Client', description: 'Duplicates are matched on arrival, so agents stop working the same buyer twice.' },
      { title: 'Deadlines in One Place', description: 'Coordinators see every date and missing document without digging through email.' },
      { title: 'A Pipeline Brokers Can Trust', description: 'Stages are updated from real events, so reports reflect the real state of each deal.' },
      { title: 'Past Clients Stay in Touch', description: 'Approved check-ins after closing keep referral conversations open.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'Where AI Helps and Where Agents Decide',
    paragraphs: [
      'AI is useful in real estate where it reads and drafts. It can summarise a long text thread before an agent calls back, answer common questions about a listing from your own listing data, pull dates from a contract for a coordinator to check, and draft a listing description from the facts the agent has entered. For calls, an AI receptionist can answer, take details and book, as in our [AI receptionist case study](/case-studies/ai-receptionist-lead-response-automation). Our [AI voice agents](/services/ai-voice-agents) and [AI chatbots](/services/ai-chatbots) pages explain how those assistants are built and limited.',
      'Can real estate agents be automated? The admin around them can. The judgment cannot. Agents set price and terms, negotiate, approve offers and documents, and decide what to say to a client when something goes wrong. Coordinators sign off milestones. AI drafts are checked by a person before they go out, because AI is good at adding a feature a property does not have.',
    ],
    aiDoes: [
      'Logs and matches each enquiry and sends the approved first reply',
      'Asks qualification questions and summarises the answers for the agent',
      'Answers common listing questions from your listing data',
      'Books showings once the buyer agreement is signed',
      'Reads contract dates into a checklist for the coordinator to confirm',
      'Drafts listing descriptions and nurture messages for review',
    ],
    peopleDo: [
      'Set price, terms and buyer agreement compensation',
      'Negotiate and approve every offer and document',
      'Sign off each transaction milestone',
      'Check AI drafts before anything is published or sent',
      'Confirm any payment or wiring detail by phone',
    ],
  },

  spotlight: {
    eyebrow: 'Your CRM',
    heading: 'Follow Up Boss Automation and Other Real Estate CRMs',
    paragraphs: [
      'Real estate CRM automation starts with how leads enter the CRM. In Follow Up Boss, the documented route for other systems to send leads is the events endpoint of its API, which Follow Up Boss describes as the only correct option for sending leads and their activity. It also matters for automation: Follow Up Boss automations are triggered only by certain event types, namely Registration, Property Inquiry, Seller Inquiry and General Inquiry. A website form that creates contacts another way can leave your automations silent, which is one of the first things we check.',
      'Going the other way, Follow Up Boss sends webhooks when people, stages, notes, tasks, appointments and deals change, so a signed document or a stage change can trigger work elsewhere. Only the account owner can create, change or delete webhooks, and each connected system may register at most two per event. Follow Up Boss has also marked its older Action Plans API for deprecation as part of its Automations 2.0 rollout, with no date set as of December 2026. Anything we build on Action Plans gets a note to move it when the migration path is published.',
      'Many brokerages run on general CRMs instead. The same principles apply to [HubSpot](/platforms/hubspot-automation-services), Salesforce, [GoHighLevel](/platforms/gohighlevel-automation-services), Zoho and Pipedrive: leads enter through one documented route, duplicates are matched on arrival, and the CRM stays the record of truth. Our page on [CRM automation](/solutions/crm-automation) covers that work across industries.',
    ],
    points: [
      { title: 'One Way In', description: 'Leads enter through the CRM’s documented route, so built-in automations fire as designed.' },
      { title: 'Events Out', description: 'Webhooks from the CRM start work in the transaction, showing and e-signature tools.' },
      { title: 'Owner-Held Access', description: 'Webhooks and API keys are created under the brokerage’s own accounts and documented.' },
      { title: 'Watch the Roadmap', description: 'Features marked for deprecation are noted at handover so they can be moved in time.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Transactions',
      heading: 'Transaction Coordination Automation: Dates, Documents and Sign-Offs',
      accentWords: 3,
      paragraphs: [
        'How do you automate transaction coordination? Turn the contract into a checklist the first time it is signed, then let events move the checklist forward. The contract dates (inspection, appraisal, financing, closing) become tasks with reminders. Each required document has a slot; when a document arrives it is filed to the deal, and the slot turns green only after the coordinator confirms it. This is the same pattern as our [document automation](/solutions/document-automation) work, and reading dates and names from a PDF is a job for [AI data extraction](/products/ai-document-data-intelligence/ai-data-extraction-software) with a person confirming the result.',
        'The transaction tools differ in how open they are. Dotloop publishes a public API for loops, documents and participants, with registration required, loop access limited to individual profiles, and webhooks available to API clients by request. SkySlope offers transaction management APIs that can create listings and transactions from CRM data and update SkySlope from back-office systems, set up through its customer success team, with keys that carry the same access as the user who holds them. DocuSign Connect sends a notification when an envelope is completed, which is the usual trigger for the next step. ShowingTime connects to MLS listings through a schedule-a-showing button and offers an availability API for websites; we found no general public API for showings on its own site.',
        'Those limits shape the design. Where a tool has no API for a step, the workflow stops at a task for a person rather than forcing a fragile workaround. Every limit is confirmed during discovery, before a plan is approved.',
      ],
      points: [
        { title: 'Dates to Tasks', description: 'Inspection, appraisal, financing and closing dates become tasks and reminders on the deal.' },
        { title: 'A Slot per Document', description: 'Each required document has a place, filed automatically and confirmed by the coordinator.' },
        { title: 'Signed Means Next Step', description: 'A completed envelope moves the checklist forward and updates the CRM stage.' },
        { title: 'Manual Where Needed', description: 'Steps a tool cannot automate become clear tasks for a person, not workarounds.' },
      ],
    },
    {
      eyebrow: 'Rules',
      heading: 'Rules That Change How Real Estate Automation Is Built',
      accentWords: 3,
      paragraphs: [
        'A few rules change the design of the software itself, not just the wording of messages. Our page on [rules for real estate automation in full](/industries/ai-automation-for-real-estate) goes further; these are the ones that show up in the build.',
        'In the US, the National Association of REALTORS® practice changes took effect on 17 August 2024. Agents working with buyers must have a written agreement before touring a home, for both in-person and live virtual tours, and offers of compensation are no longer allowed on MLS platforms. That is why our showing workflow waits for a signed agreement before confirming a tour, and why compensation never goes into fields that feed the MLS.',
        'Calls and texts need care. The FCC’s rules under 47 CFR 64.1200 require prior express written consent for telemarketing calls to mobile numbers made with an autodialer or an artificial or prerecorded voice, and the rule was amended as recently as October 2026. We automate replies to people who contacted you, record consent where it is given, and check what a portal’s or lead vendor’s consent covers before any automated marketing message goes out. Marketing emails follow CAN-SPAM, which requires a valid physical postal address and a clear way to opt out.',
        'Can AI write a real estate listing? It can draft one, and an agent must check it. The Fair Housing Act makes it unlawful to publish any notice, statement or advertisement for the sale or rental of a dwelling that indicates a preference, limitation or discrimination based on race, color, religion, sex, handicap, familial status or national origin. A drafting tool can slip phrases into copy that no agent would write. In the UK, National Trading Standards published its full material information guidance for sales and lettings listings on 30 November 2023, and the Renters’ Rights Act’s new tenancy regime started on 1 May 2026, after which landlords and agents may not ask for, encourage or accept offers above the advertised rent. Listing and enquiry workflows for UK teams are built around both.',
      ],
      points: [
        { title: 'Agreement Before Tour', description: 'Tour confirmations wait for a signed written buyer agreement.' },
        { title: 'Consent on Record', description: 'Consent is captured where it is given and travels with the lead.' },
        { title: 'Same Answer for Everyone', description: 'Assistants answer from approved content and never steer people by area.' },
        { title: 'Drafts Are Checked', description: 'Every AI listing description or ad is reviewed by an agent before publishing.' },
      ],
    },
    {
      eyebrow: 'Wire Fraud',
      heading: 'Wire Fraud and Payment Details: What Automation Never Touches',
      accentWords: 3,
      paragraphs: [
        'Closings move large sums by wire, which makes them a target. The FBI’s Internet Crime Complaint Center recorded 12,368 real estate fraud complaints in 2025 and $275,110,419 in reported losses. Its advice on business email compromise is to verify payment changes in person or through a known telephone number.',
        'Automation can make that risk worse if it is careless, so our rule is fixed: automated messages never send, change or confirm wiring or payment instructions. Clients get one standing warning early in the deal that any change must be confirmed by phone on a number they already have, and any message that mentions new bank details goes to a person. Title, escrow and closing attorneys own the instructions. The same thinking sits behind our [payment controls for finance teams](/products/ai-finance-accounting).',
      ],
      points: [
        { title: 'No Payment Details', description: 'Automated messages never include, change or confirm wiring instructions.' },
        { title: 'One Standing Warning', description: 'Clients are told early that changes are confirmed only by phone.' },
        { title: 'Flagged to a Person', description: 'Any message mentioning new bank details is routed to a person, not acted on.' },
      ],
    },
    {
      eyebrow: 'Data',
      heading: 'Clean Data Before Automation',
      accentWords: 2,
      paragraphs: [
        'Real estate workflow automation is only as good as the records it runs on. The usual problems are the same in most brokerages: one buyer saved three times, lead sources named five different ways, stages that mean different things to different agents, and two systems that update each other in a loop. Automating that mess just makes it faster.',
        'So the first build week often goes on the data: a matching rule for duplicates, one name per lead source, written stage definitions and a clear owner for each field when two systems share it. The same groundwork underpins our [lead generation automation](/solutions/lead-generation-automation), because routing and reporting both depend on it. Every workflow also logs its failures, so a lead that could not be created raises an alert instead of disappearing.',
      ],
      points: [
        { title: 'Match on Arrival', description: 'A written rule decides when two records are the same person.' },
        { title: 'One Name per Source', description: 'Lead sources are named consistently so routing and reports work.' },
        { title: 'One Owner per Field', description: 'When two systems share a field, one of them is the record.' },
        { title: 'Failures Are Loud', description: 'Errors raise an alert to a named person instead of failing silently.' },
      ],
    },
    {
      eyebrow: 'Illustration',
      heading: 'Example: A 12-Agent Team on Follow Up Boss and Dotloop',
      accentWords: 3,
      paragraphs: [
        'This is an illustration of a typical project, not a client result. A 12-agent residential team uses Follow Up Boss as its CRM, Dotloop for transactions, DocuSign for some forms, a website with an IDX search and two portals as lead sources. Its broker’s complaints: duplicate contacts, leads created by the website form that never triggered automations, showings booked before buyer agreements were signed, and a transaction coordinator copying dates from contracts into a spreadsheet.',
        'The project would run in three stages. First, website and portal leads are moved onto the Follow Up Boss events route with the right event types, duplicates are merged under a written rule, and lead sources are renamed consistently. Second, showing requests check for a signed buyer agreement, and a Follow Up Boss webhook on a stage change creates the loop in Dotloop through its API, if the team’s profile has API access. Third, signed contracts trigger a checklist with dates read for the coordinator to confirm, and closed deals move into an anniversary nurture written with our [AI email automation](/products/ai-marketing-automation/ai-email-automation) approach. Each stage goes live only after the team has tested it on real deals.',
      ],
      points: [
        { title: 'Stage 1: Intake', description: 'Leads on the documented route, duplicates merged, sources renamed.' },
        { title: 'Stage 2: Showings and Loops', description: 'Agreement check before tours; stage changes create the transaction loop.' },
        { title: 'Stage 3: Checklist and Nurture', description: 'Dates read for the coordinator to confirm; closed clients into nurture.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When Real Estate Automation Software Is Not the Right Fit',
      accentWords: 3,
      paragraphs: [
        'Some requests we turn down, and it is better to say so up front. We do not build cold texting, cold calling or outreach to scraped or bought lists. We do not build automated valuations that set a price, tenant screening decisions, or ad targeting by personal characteristics. We do not replace your CRM, your MLS or your transaction platform, and we do not move or send money.',
        'If your team closes a handful of deals a year and your CRM’s built-in automations already cover follow-up, you may not need anything built: switching on what you already pay for is the better first step, and the audit will say so.',
      ],
      points: [
        { title: 'No Cold Outreach', description: 'No cold texts or calls, and no scraped or bought lists.' },
        { title: 'No Automated Decisions About People', description: 'No screening decisions, pricing decisions or targeting by personal characteristics.' },
        { title: 'No Replacement Platforms', description: 'Your CRM, MLS access and transaction platform stay in place.' },
        { title: 'No Money Movement', description: 'Payments and wiring stay with title, escrow and your finance team.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who Real Estate Automation Software Is For',
    items: [
      { title: 'Brokers and Owners', description: 'Owners who want brokerage back-office automation on the tools they already pay for.' },
      { title: 'Team Leads', description: 'Leads who want every enquiry logged, routed and answered by rules they set.' },
      { title: 'Agents', description: 'Agents who want less copying between systems and more time with clients.' },
      { title: 'Transaction Coordinators', description: 'Coordinators tracking dates and documents across many open deals.' },
      { title: 'Operations Managers', description: 'Staff who keep the CRM, transaction tool and reports in step.' },
      { title: 'UK Sales and Lettings Agents', description: 'Agencies working to material information guidance and the Renters’ Rights Act.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Technologies and Integrations',
    paragraphs: [
      'We build on your existing stack. CRMs, transaction platforms, showing services, e-signature tools, lead sources and calendars are connected where each system offers an API or integration, confirmed during discovery. MLS data comes through the feed your MLS licenses to you; RESO describes the RESO Web API as the modern way to transport real estate data and the older RETS standard as deprecated and no longer supported by RESO.',
      'AI models draft replies, summarise conversations and extract document fields, and messages run through Twilio for SMS and calls, Gmail or Outlook for email, and Slack or Microsoft Teams for internal alerts. Where the connections between systems get complex, our [data and integration](/services/data-and-integration) service covers the design.',
    ],
    groups: [
      { label: 'CRMs', items: ['Follow Up Boss', 'HubSpot', 'Salesforce', 'GoHighLevel', 'Zoho', 'Pipedrive'] },
      { label: 'Deal Tools (Where an API Exists)', items: ['Dotloop', 'SkySlope', 'DocuSign', 'ShowingTime'] },
      { label: 'Automation Platforms', items: ['Zapier', 'Make', 'n8n'] },
      { label: 'Communication', items: ['Twilio', 'Gmail', 'Outlook', 'Slack', 'Microsoft Teams'] },
      { label: 'AI Models', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini'] },
      { label: 'Data', items: ['RESO Web API feeds', 'Airtable', 'SQL databases', 'Webhooks'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Brokerages Work With Clickmasters',
    intro: 'We automate the systems your team already uses, with agents and coordinators kept in charge of the deal.',
    items: [
      { title: 'Built-In First', description: 'We set up what your CRM and deal tools already include before building anything new.' },
      { title: 'Agents Stay in Charge', description: 'Offers, documents, terms and client commitments are always approved by a person.' },
      { title: 'Rules in the Design', description: 'Buyer agreements, consent and payment safety are built into the workflow, not left to memory.' },
      { title: 'You Own the Result', description: 'Automations, accounts and documentation belong to your brokerage.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How a Real Estate Automation Project Runs',
    intro:
      'Every project follows our six published steps, and you approve the plan before we build. It starts with a [free automation audit](/free-automation-audit) of how leads arrive, how deals move and where your systems disagree.',
    steps: [
      { title: 'Discovery', description: 'We review lead sources, CRM set-up, deal tools and data quality, and confirm which systems offer an API.' },
      { title: 'Strategy and Mapping', description: 'We map triggers, rules, approval points and the record of truth for each field, stage by stage.' },
      { title: 'Development', description: 'We build in your CRM and automation accounts, starting with one stage, usually intake.' },
      { title: 'Testing', description: 'We test real scenarios: duplicates, unsigned agreements, cancelled showings, late documents and failed connections.' },
      { title: 'Deployment', description: 'The workflows go live in your environment, with documentation and access handed to your team.' },
      { title: 'Monitoring and Improvement', description: 'Monitoring and improvement after launch is part of our process; scope and terms are agreed per project.' },
    ],
    note: 'The free audit looks at your current process and tools, with no obligation to proceed.',
  },

  cta: {
    bandHeading: 'Not sure which stage to automate first?',
    heading: 'Book a Free Real Estate Automation Audit',
    description:
      'We look at how leads, showings and transactions move through your CRM and deal tools today, show you where work waits or gets re-typed, and tell you what to automate first and what your tools already do.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'Real Estate Automation Software: Common Questions',
  faqSideText: 'Not sure whether to switch on what your CRM already has or build something new? Book a free audit and we will look at it with you.',
  faqs: [
    {
      question: 'What is real estate automation software?',
      answer:
        'It is the set of rules, workflows and AI assistants that move leads and deals from one step to the next without manual re-typing: logging enquiries, routing and replying, booking showings, tracking contract dates, chasing documents and keeping past clients in touch. Part of it is built into your CRM and deal tools; the rest is the connections between them.',
    },
    {
      question: 'Is real estate automation software different from a real estate CRM?',
      answer:
        'A CRM holds your contacts and pipeline and usually includes some automation of its own. Real estate automation software is broader: it covers what happens across the CRM, the transaction platform, the showing service, e-signature and your lead sources. Most brokerages need their CRM set up well first, then connections between the tools.',
    },
    {
      question: 'Do we need to buy new software to automate?',
      answer:
        'Usually not. Most brokerages already pay for a CRM with automations, and often for built-in AI features. We set those up first and build connections only where the tools cannot do the job themselves, inside your own accounts.',
    },
    {
      question: 'Does it work with Follow Up Boss?',
      answer:
        'Yes, where your account’s API access allows it. Leads are sent through the Follow Up Boss events endpoint with the right event types so your automations fire, and Follow Up Boss webhooks, which only the account owner can create, start work in other tools when a person, stage or deal changes.',
    },
    {
      question: 'Can real estate agents be automated?',
      answer:
        'The admin around agents can be: logging, routing, reminders, document chasing and record updates. The work that makes a deal, such as advising clients, setting terms, negotiating and approving documents, stays with agents. Automation gives them more time for it.',
    },
    {
      question: 'How do you automate transaction coordination?',
      answer:
        'Turn the signed contract into a checklist: key dates become tasks and reminders, each required document has a slot, and a completed e-signature envelope moves the checklist forward. The coordinator confirms dates read from documents and signs off each milestone.',
    },
    {
      question: 'Can AI write a real estate listing?',
      answer:
        'AI can draft a description from the facts your agent enters, and an agent must check it before it is published. AI sometimes adds features a property does not have, and listing copy must not indicate any preference or limitation based on a protected class under the Fair Housing Act.',
    },
    {
      question: 'Can AI reply to new leads straight away?',
      answer:
        'Yes, for people who contacted you. An assistant can send an approved first reply, ask a few qualification questions and book a showing or hand over to an agent. We do not build cold outreach, and consent for calls and texts is recorded where it is given.',
    },
    {
      question: 'How do you handle buyer agreements before showings?',
      answer:
        'Since 17 August 2024, NAR’s practice changes require a written agreement with a buyer before touring a home, in person or live virtually. Our showing workflow tracks whether the agreement is signed and confirms the tour only once it is. The agent sets the terms; automation never fills them in.',
    },
    {
      question: 'How do you protect clients from wire fraud?',
      answer:
        'Automated messages never send, change or confirm payment or wiring instructions. Clients are told early that any change must be confirmed by phone on a number they already have, and any message that mentions new bank details is routed to a person.',
    },
    {
      question: 'Do you work with UK estate and letting agents?',
      answer:
        'Yes. Workflows for UK teams are built around National Trading Standards’ material information guidance for listings and the Renters’ Rights Act rules in force since 1 May 2026, including the ban on accepting offers above the advertised rent.',
    },
    {
      question: 'Who owns the automations, and who pays for the tools?',
      answer:
        'Your brokerage owns the automations, accounts and documentation. You pay your CRM, deal tool, platform and AI usage costs directly to the providers.',
    },
  ],
};
