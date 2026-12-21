// content/Industries/marketing-agencies.ts
// Industry page: /industries/ai-automation-for-marketing-agencies (route app/industries/[slug]/page.tsx, pillar template).
// Audience: marketing agencies as an industry: PPC and paid social, SEO and content, social media, creative and
// design, full-service and white-label agencies. Primary keyword: "AI automation for marketing agencies", with
// "marketing agency automation", "agency automation", "AI for marketing agencies", "agency operations automation",
// "digital agency workflow automation" and, as a secondary term, "gohighlevel for agencies" (agreed with the
// GoHighLevel platform page, content/seo-content/go-highlevel-automation-seo/05).
// Other pages keep their terms and are linked from here: "marketing automation services / agency / consultant" ->
// /solutions/marketing-automation (never use "marketing automation agency" here); client report building ->
// /services/ai-reporting-automation and /solutions/reporting-automation; AI marketing software, social, SEO and
// campaign tools -> /products/ai-marketing-automation/*; consultancies and other firms ->
// /industries/ai-automation-for-professional-services. See content/seo-content/marketing-agencies-industry-seo/05.
// Scope rules (same as the other industry pages): automation is built in the agency's existing ad, analytics,
// project, CRM, reporting and finance tools, in its own accounts and its clients' accounts through each platform's
// own access controls; connections only "where each system offers an API or integration, confirmed during
// discovery". NOT Clickmasters features: strategy, creative direction, changing live bids or budgets without a
// person, publishing AI content unreviewed, cold outreach, sending or approving payments, guaranteed results.
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results, partner
// status or certifications. Laws, rules and platform facts are dated and sourced in file 06; re-check them.
// 19 Dec 2026: Search Console query "ai automations for digital marketing agencies" worked in (about 8 visible uses).
import { ServiceContent } from '../type';

const IMG = '/images/industries/ai-automation-for-marketing-agencies';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const marketingAgencies: ServiceContent = {
  slug: 'marketing-agencies',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'AI Automation for Marketing Agencies | Clickmasters',
  metaDescription:
    'AI automation for marketing agencies: onboarding, platform access, approvals, reporting and retainers automated, strategy and creative kept with people.',
  keywords:
    'ai automation for marketing agencies, marketing agency automation, agency automation, ai for marketing agencies, agency operations automation, digital agency workflow automation, gohighlevel for agencies',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Automation for Marketing Agencies, Around the Client Work',
      subheading:
        'An agency sells strategy, creative and optimisation, but much of the week goes on the work around it: chasing platform access, collecting feedback, checking launches, compiling reports and watching retainers. We help agencies find where hours leak, automate the repeatable steps in the tools they already run, and keep strategy, creative judgement, spend decisions and anything that moves money with people.',
      stats: [
        { label: 'ONBOARD', value: 'Access and briefs collected once' },
        { label: 'DELIVER', value: 'Approvals with owners and dates' },
        { label: 'REPORT', value: 'Checked data, person-written story' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See Reporting Automation', link: '/solutions/reporting-automation' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Automation for Marketing Agencies at a Glance',
      content: [
        '• **In short:** AI automations for digital marketing agencies take over the repeatable work around each client, in the tools the agency already runs.\n• **What it covers:** the repeatable work around each client: onboarding and platform access, briefs, review and approval of work, launch checks, budget pacing, reporting, retainer tracking, invoicing and offboarding.\n• **Who it suits:** PPC and paid social agencies, SEO and content agencies, social media agencies, creative studios, full-service agencies and white-label partners. Consultancies and other firms have their own page.\n• **What it never does:** set strategy, publish AI-written work or tell a client something without a person approving it, change live budgets on its own, contact people who never asked to hear from you, or send, approve or redirect a payment.\n• **What shapes it:** each ad and analytics platform\'s access rules, the FTC\'s rules on endorsements and reviews, AI labelling rules, client contracts and data protection law.\n• **How it starts:** a free audit of one client journey, from signed contract to the first monthly report, showing where hours leak and which steps need a person.',
      ],
    },

    // ========== WHERE THE WORK PILES UP ==========
    {
      type: 'text',
      eyebrow: 'Where the work is',
      tone: 'paper',
      heading: 'Where Work Piles Up in a Marketing Agency',
      content: [
        'Agency margin is set by how many hours each retainer really costs, and much of the overrun is not the work the client pays for. Agencies of every type repeat the same pattern for every client, which is what makes it worth automating. It sits in two halves:',
        '• **Onboarding and delivery.** A contract is signed and someone sends access requests for the ad accounts, analytics, Search Console, the website and the CRM, then chases them for a week. The brief arrives in pieces. Work goes out for review, feedback comes back by email, chat and comments on three versions, and nobody is sure which one the client approved.\n• **Running, reporting and offboarding.** Campaigns launch with a wrong link or missing tracking that someone finds later. Budgets are checked when someone remembers. At month end the team exports data from every platform and pastes it into a deck. Hours run past the retainer unnoticed. When a client leaves, former staff and the agency itself are often still in the client\'s accounts months later.',
        'None of that is strategy or creative. It repeats, it follows rules and it has a clear definition of done, which is where AI automations for digital marketing agencies remove hours without touching the work that wins and keeps clients.',
      ],
      figure: fig(
        'agency-workload',
        'Where work piles up in a marketing agency. Onboarding and delivery: a signed contract starts onboarding; access requests to each platform are tracked; the brief collects goals, assets and owners; drafts move through reviewers and a person approves them; and the client sign-off is logged. Running, reporting and offboarding: links, tracking and budgets are checked before launch; spend is compared with plan daily; report data is checked and a summary drafted for a person to finish; hours are compared with the retainer with alerts; and at offboarding access is removed and files returned. Strategy, creative judgement, spend decisions, what clients are told and anything that moves money stay with people.',
        1269,
        'The two halves of every client relationship. Automation helps most where the same step repeats for every client.'
      ),
    },

    // ========== WHAT WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'What we automate',
      tone: 'secondary',
      heading: 'What We Automate for Marketing Agencies',
      subheading:
        'Starting points, not packages: the AI automations for digital marketing agencies that repeat with every client. Each one is scoped to your services, clients and tools during the audit.',
      items: [
        {
          title: 'Client Onboarding and Access',
          description:
            'A signed contract triggers the checklist: access requests per platform, the brief form, folders, the kickoff booking and reminders until every item is in.',
          icon: 'UserCheck',
          link: '/solutions/business-process-automation',
        },
        {
          title: 'Briefs, Reviews and Approvals',
          description:
            'Work moves through a set review path with owners and due dates, and the client\'s approval of each version is logged in one place.',
          icon: 'FileText',
          link: '/solutions/document-automation',
        },
        {
          title: 'Launch Checks and Budget Pacing',
          description:
            'Pre-launch checks of links, tracking and budgets, then daily pacing and anomaly alerts so problems reach your team before the client sees them.',
          icon: 'Target',
          link: '/solutions/ai-workflow-automation',
        },
        {
          title: 'Client Reporting',
          description:
            'Scheduled data pulls and checks across platforms into one report per client, with a draft summary the account manager edits and sends.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
        {
          title: 'Lead Hand-off to Clients',
          description:
            'Leads from campaigns checked, de-duplicated and delivered into each client\'s CRM, so you can show what happened to every lead.',
          icon: 'Users',
          link: '/solutions/lead-generation-automation',
        },
        {
          title: 'Retainers, Invoicing and Offboarding',
          description:
            'Hours against each retainer with mid-month alerts, invoice drafts for review, and an offboarding checklist that removes access.',
          icon: 'Receipt',
          link: '/solutions/invoice-automation',
        },
      ],
    },

    // ========== BY AGENCY TYPE ==========
    {
      type: 'grid',
      eyebrow: 'By agency type',
      tone: 'paper',
      heading: 'Marketing Agency Automation Examples by Agency Type',
      subheading:
        'The right AI automations for digital marketing agencies depend on what you sell and how you bill. These are the patterns we see most often.',
      columns: ['Agency type', 'Where the time goes', 'Automate first', 'Keep with a person'],
      items: [
        {
          title: 'PPC and paid social',
          columns: [
            'Account access, launch checks, pacing and weekly reporting',
            'Access checklists, pre-launch checks, daily pacing alerts, report data pulls',
            'Bids, budgets, targeting and what the client is told about results',
          ],
        },
        {
          title: 'SEO and content',
          columns: [
            'Briefs, drafts in review, publishing checks and rank and traffic reports',
            'Brief templates, review paths with due dates, publishing checklists, report packs',
            'Topic strategy, final edits and anything published under the client\'s name',
          ],
        },
        {
          title: 'Social media',
          columns: [
            'Content calendars, client approvals, comments and monthly reports',
            'Approval requests with deadlines, scheduled posts only after sign-off, report data',
            'Replies to customers, anything sensitive and every creator or influencer agreement',
          ],
        },
        {
          title: 'Creative and design studio',
          columns: [
            'Briefs, rounds of feedback, versions and asset delivery',
            'Brief intake, feedback collection against a round limit, file naming and delivery',
            'The creative, the number of rounds a client gets and scope changes',
          ],
        },
        {
          title: 'Full-service agency',
          columns: [
            'Handovers between teams and one report covering every channel',
            'A single client record, cross-team task creation, combined report data',
            'Account strategy, priorities between channels and client conversations',
          ],
        },
        {
          title: 'White-label partner',
          columns: [
            'Work for other agencies\' clients under their brand',
            'Intake from partner agencies, branded report templates, status updates',
            'What reaches the end client and how the partner agency is billed',
          ],
        },
      ],
    },

    // ========== THE LINE ==========
    {
      type: 'text',
      eyebrow: 'The line',
      tone: 'ink',
      heading: 'What Automation Should Never Decide in an Agency',
      content: [
        'Agency automation goes wrong when it drifts from preparing work to speaking for the agency or its clients. Clients pay for judgement and they hold the agency to what it publishes and promises. The line is worth writing into every project:',
        '• **Strategy and spend.** Automation can check pacing, flag anomalies and prepare a recommendation. Changing bids, budgets, targeting or channel mix in a live account is a person\'s decision, unless the client has agreed a specific rule in writing, such as pausing an ad with a broken link.\n• **Published work.** AI can draft copy, outlines, captions and report summaries. Nothing is published under a client\'s name, and nothing is sent to a client, until a named person has reviewed it.\n• **What clients are told.** Reports are assembled automatically, but the story about results, causes and next steps is written or approved by the account lead.\n• **Outreach.** Automation follows up with people who asked to hear from you or your clients. It does not send cold email, scrape lists or run automated messages from social accounts.\n• **Payments and bank details.** Automation never sends, approves or redirects a payment, including media spend top-ups. A request to change bank details, from a client, supplier or freelancer, always goes to a person to verify by phone on a number already on file.',
        'Everything else, from chasing an access request to warning that a retainer is at 80% of its hours, is fair game. Most of the hours are there.',
      ],
    },

    // ========== WHAT TO AUTOMATE FIRST ==========
    {
      type: 'text',
      eyebrow: 'Choosing where to start',
      tone: 'paper',
      heading: 'What to Automate First: Start Where Hours Leak',
      content: [
        'Of all the AI automations for digital marketing agencies, the best first project is the step your team repeats for every client, with clear rules, data you already hold and no judgement inside it. Six signals point to it. Score your agency against all six; where several land on the same process, start there.',
        'Agencies that add clients often usually start with onboarding and access, because it repeats with every new contract. Agencies with stable rosters usually start with reporting, launch checks or retainer tracking, because that is where hours disappear every month. If the process behind a step is not agreed, such as every account manager running approvals their own way, we agree one first. Automating an inconsistent process just makes the inconsistency faster.',
      ],
      figure: fig(
        'first-automation',
        'Six signals for choosing what to automate first in a marketing agency. New clients waiting days for platform access suggest an access checklist with reminders per platform. Approvals buried in email threads suggest a review path with owners, due dates and a logged sign-off. Month end spent exporting and pasting suggests scheduled data pulls and checks, with a person writing the story. Wrong links, tracking or budgets found after launch suggest a pre-launch checklist that runs every time. Retainers overrunning unnoticed suggest hours-against-retainer alerts mid-month. Former clients and staff still in accounts suggest an offboarding checklist that removes access.',
        1269
      ),
    },

    // ========== ACCESS ==========
    {
      type: 'text',
      eyebrow: 'Platform access',
      tone: 'secondary',
      heading: 'Client Access: Partner Permissions, Not Shared Passwords',
      content: [
        'Access is where agency automation starts and where it most often goes wrong. Every platform has its own way for a business to give an agency access, and automation should use those, never a shared login. What we build around, as of December 2026:',
        '• **Meta.** A client with full control of its business portfolio adds the agency as a partner using the agency\'s portfolio ID and chooses which assets to share and at what level, from full control to specific tasks such as managing ads. Meta\'s agency guidance says clients should own the assets that capture their data, such as Pages and the pixel.\n• **Google Analytics.** Users are added at account or property level with roles from Viewer to Administrator. Users can only be deleted at account level, which is why offboarding needs someone with account-level Administrator access on the client side.\n• **Google Ads API.** Google retired developer tokens on 9 September 2026. API access levels now belong to the Google Cloud project used to create the OAuth credentials, so any reporting or pacing tool that calls the API needs a project with the right access level, applied for in Cloud Console.\n• **Everything else.** Search Console, tag managers, CMSs, CRMs and email platforms each have user roles. We list every platform per client and the role the agency needs, nothing more.',
        'An onboarding flow then sends each request, checks when access has arrived, and reminds the client until it has. The same list drives offboarding: when a contract ends, every access is removed or handed back, and the client confirms. A record of who had access to what, and when, is worth having the day a client asks.',
      ],
    },

    // ========== REPORTING AND QA ==========
    {
      type: 'text',
      eyebrow: 'Running accounts',
      tone: 'paper',
      heading: 'Launch Checks, Budget Pacing and Client Reporting',
      content: [
        'Once accounts are live, hours leak in three places: errors found after launch, budgets checked too late, and reports compiled by hand. This is where agency automation pays back most visibly, and where it needs the firmest limits:',
        '• **Launch checks.** Before a campaign goes live, a checklist runs every time: landing pages return a page, links carry the agreed tracking parameters, conversion tracking fires, budgets and dates match the plan and the right audiences are attached. Failures go to the person launching it, before the client sees them.\n• **Pacing and anomalies.** Spend is compared with the monthly plan each day, and alerts go out when spend, cost per lead, conversions or tracking move outside their normal range. Pausing or changing anything is a person\'s decision unless the client has agreed a rule in writing.\n• **Reporting.** Data is pulled on schedule, checked for missing days and totals that do not match the platform, and assembled into each client\'s report. AI can draft a summary of what changed; the account manager edits it and sends it. Attribution differs between platforms, and Meta stopped returning its 7-day and 28-day view windows through its Ads Insights API on 12 January 2026, so reports say which windows they use.',
        'Our [reporting automation](/solutions/reporting-automation) page covers how to design reports that people read, and our [AI reporting automation service](/services/ai-reporting-automation) covers building agency client reports in depth.',
      ],
    },

    // ========== AI CONTENT AND THE LAW ==========
    {
      type: 'text',
      eyebrow: 'Content rules',
      tone: 'ink',
      heading: 'AI Content, Endorsements and Reviews: The Rules That Shape the Build',
      content: [
        'Agencies publish for clients, so the rules on what can be published fall on both. Automation that drafts or schedules content has to be built around them. What we design around, as of December 2026:',
        '• **Endorsements and influencers.** The FTC updated its Endorsement Guides in June 2023, with specific guidance for influencers on disclosing material connections. Brands are expected to monitor the people who promote them, and a platform\'s built-in disclosure tool is not always enough on its own.\n• **Reviews.** The FTC\'s [rule on consumer reviews and testimonials](https://www.law.cornell.edu/cfr/text/16/part-465) took effect on 21 October 2024, banning fake reviews, including AI-written ones, and buying reviews on condition that they are positive. Automation can send review requests to genuine customers. It never writes reviews.\n• **Enforcement can change.** In September 2024 the FTC brought a case against Rytr, an AI tool that generated reviews and testimonials, and finalised an order in December 2024. In December 2025 the FTC set that order aside. The rules on fake reviews still stand; the target of enforcement moved. That is why we date every rule we build around.\n• **AI labels.** Under the EU AI Act, from 2 August 2026, anyone who publishes AI-generated or manipulated images, audio or video that resemble real people, places or events must disclose that it is artificial. Google Ads requires election advertisers to tick a box for altered or synthetic content and, from July 2026, lets advertisers add AI labels to image and video ads.\n• **Who owns AI output.** The US Copyright Office\'s report of 29 January 2025 concluded that purely AI-generated material is not protected by copyright, and that prompts alone are not enough. Human selection, arrangement and editing can be. Client contracts should say who owns what, and AI-heavy work may be harder to protect.',
        'Our content workflows are built so that a named person approves every piece before it is published or sent, endorsement disclosures are checked before scheduling, and AI-generated media is labelled where the rules require it. Your agency\'s lawyer confirms how these rules apply to your clients and markets.',
      ],
    },

    // ========== DATA ==========
    {
      type: 'text',
      eyebrow: 'Client data',
      tone: 'secondary',
      heading: 'Client Data, Contracts and AI Tools',
      content: [
        'An agency holds its clients\' customer lists, ad accounts, analytics and plans. Contracts often say where that data may go. Every automation adds a place it can go, so the rules come first:',
        '• **Processor terms.** When an agency handles personal data for a client, such as a customer list for an audience upload, it usually acts as a processor under GDPR and needs a contract with the client that covers it. Each tool the agency adds is a further processor that the client may need to know about.\n• **AI under business terms.** Client material only goes to AI services under business terms that do not use it for training, with retention settings checked, and only where the client\'s contract allows it.\n• **Only what each step needs.** A report needs totals, not customer records. Each tool receives the fields its step needs, and nothing more.\n• **Email rules.** Where an agency sends email for clients, Gmail\'s and Yahoo\'s rules for bulk senders since February 2024 require authentication, one-click unsubscribe and low spam rates, so lifecycle and nurture work runs on properly set-up domains. Our [marketing automation](/solutions/marketing-automation) page covers this in depth.\n• **White-label work.** When you work under another agency\'s brand, its client contract usually governs where data goes. We check both contracts.',
        'Your agency\'s data protection lead or lawyer confirms the position. We build to that decision and document which data goes where for each client.',
      ],
    },

    // ========== TOOLS ==========
    {
      type: 'grid',
      eyebrow: 'Your systems',
      tone: 'paper',
      heading: 'Agency Automation Tools: What Each Is Good For',
      subheading:
        'We build AI automations for digital marketing agencies on the tools you already run. Connections depend on what each system offers, confirmed during discovery. Billing bases as published by vendors in December 2026.',
      columns: ['Tool', 'Good for', 'Watch out for'],
      items: [
        {
          title: 'Agency reporting (AgencyAnalytics, DashThis)',
          columns: [
            'Branded client dashboards and reports from many platforms',
            'AgencyAnalytics bills per client; DashThis per dashboard. Check connectors for your channels',
          ],
        },
        {
          title: 'Looker Studio and spreadsheets',
          columns: [
            'Flexible reports and custom calculations',
            'Connectors and data checks need maintaining; reports break quietly',
          ],
        },
        {
          title: 'Project tools (ClickUp, Asana, Monday, Teamwork)',
          columns: [
            'Tasks, approvals, time and client portals',
            'Priced per user by plan; check which plans include automations and API access',
          ],
        },
        {
          title: 'CRMs (HubSpot, GoHighLevel, Pipedrive)',
          columns: [
            'Your own new business, and lead delivery for clients',
            'Decide whose account holds each client\'s leads before building',
          ],
        },
        {
          title: 'Finance tools (Xero, QuickBooks Online)',
          columns: [
            'Invoices from retainers, hours and media fees',
            'Invoices are drafted for review, never sent unchecked',
          ],
        },
        {
          title: 'Zapier, Make and n8n',
          columns: [
            'Joining tools that have no direct connection, alerts and internal workflows',
            'Each is another place client data passes through; check it against client contracts',
          ],
        },
      ],
    },

    // ========== GOHIGHLEVEL ==========
    {
      type: 'text',
      eyebrow: 'Resold platforms',
      tone: 'secondary',
      heading: 'GoHighLevel for Agencies and Other Resold CRMs',
      content: [
        'Many agencies run a CRM for their clients, most often GoHighLevel, with a template copied into each client\'s account. That works well until the template drifts, one client\'s changes are overwritten by an update, or messaging rules are missed. Our [GoHighLevel automation services](/platforms/gohighlevel-automation-services) page covers templates, US text-message registration and passing usage costs on to clients in depth.',
        'For agencies on [HubSpot](/platforms/hubspot-automation-services), or joining tools through [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services), the platform pages cover what each is good for and where each goes wrong.',
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'paper',
      heading: 'Example: A 20-Person Paid Media Agency Fixing Onboarding, Approvals and Offboarding',
      content: [
        'An illustration, not a client case. A 20-person agency runs paid search and paid social for about 30 clients on monthly retainers. New clients take days to give access, and campaigns often start late. Creative goes to clients by email, feedback comes back in three places, and twice a version the client never approved went live. When clients leave, nobody removes the agency\'s access, and two former staff still had access to a client\'s ad account months after leaving.',
        '• **Audit.** The agency had no list of which platforms each client used, three different approval habits across account managers, and no offboarding step at all.\n• **Agree the process.** One platform and role list per service, one approval path with a named client approver, and a written rule that nothing launches without a logged approval.\n• **Onboarding.** Signing the contract creates the client in the project tool, sends each access request with instructions for that platform, and reminds the client every two working days until each one is confirmed. Kickoff is booked once access is in.\n• **Approvals.** Creative and copy go to the client through the project tool\'s review feature with a due date. The approved version is locked, and the launch checklist will not pass without it.\n• **Launch checks.** Links, tracking parameters, conversion tracking and budgets are checked before go-live, with failures sent to the person launching.\n• **Pacing.** Daily alerts when spend runs ahead of plan or conversions stop. Account managers decide what to change.\n• **Offboarding.** Ending a contract, or a staff member leaving, starts a checklist that removes or hands back every access on the platform list, with the client confirming.\n• **Data check.** Before launch, the agency checks its client contracts and keeps customer lists out of every tool except the ad platforms themselves.\n• **Launch.** Five clients go first, alongside the old process for a month, before the rest follow.',
        'Account managers still plan, decide and talk to clients. What changes is that nobody chases access by hand, every launched version was approved, and access ends when the relationship does.',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'How We Automate an Agency: Six Phases, Each With a Gate',
      content: [
        'Every project follows the same six phases. Each one ends with a gate you sign off before the next begins. Nothing reaches a client or the public until access rules, wording and approvals are agreed, and timelines are set in the proposal.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a marketing agency automation project with the gate after each: discovery maps services, the client journey, platforms, access and approvals (gate: first process agreed); design sets shared parts, per-client settings, wording and reviews (gate: the agency lead approves); build works in your accounts with a test client and test campaigns (gate: runs on test cases); testing uses real past clients, missing data, rejections and failures (gate: account leads sign off); launch starts with one team or a few clients beside the old way (gate: named owner and alerts on); and monitoring tracks errors, edits to drafts, waiting times and running costs.',
        1127
      ),
    },

    // ========== MISTAKES ==========
    {
      type: 'text',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three Automation Mistakes Marketing Agencies Make',
      content: [
        'Most problems we see in agency automation come from three habits. Each is easy to avoid at the start and expensive to fix once clients have seen the result.',
      ],
      figure: fig(
        'failure-modes',
        'Three common marketing agency automation mistakes: sharing logins instead of using platform partner access, so access outlives the contract and nobody can say who changed what, avoided by partner access and roles with the client owning its assets; sending AI drafts unreviewed, so errors, missing disclosures or unlabelled AI media reach the public, avoided by a named person approving everything a client or the public sees; and forcing one rigid template on every client, so each account needs workarounds and the automation is dropped, avoided by shared parts set up per client with a named owner.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Marketing Agency Automation Costs',
      content: [
        'We do not publish fixed prices, because one agency needs a single onboarding flow and another needs onboarding, approvals, launch checks, reporting and retainer tracking across several service lines. Every proposal ties the fee to concrete deliverables: the audit, the design, the build, testing, launch and any support after launch.',
        'What moves the cost:',
        '• **Platforms and clients.** How many ad, analytics and client platforms are involved, and how much each client\'s setup differs.\n• **Services.** How many service lines and approval habits need agreeing.\n• **API access.** Some reporting and pacing needs API access that has to be applied for, such as a Google Cloud project with the right Google Ads API access level.\n• **AI steps.** Summaries and drafts add review steps, testing and model costs.\n• **Support after launch.** Monitoring and changes as platforms, connectors and clients change.',
        'Running costs depend on your tools: reporting tools billed per client or per dashboard, project tool seats, workflow tool usage and AI usage. We estimate running costs as part of the design. The simplest way to find out is the [free automation audit](/free-automation-audit).',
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
        '• **You want automated cold outreach.** We do not build cold email, scraped lists or automated social messaging, for your agency or for clients.\n• **You want AI to publish without review.** Drafts help; a named person approves every piece.\n• **You want bids and budgets changed automatically without agreed rules.** We build alerts and recommendations; people change live accounts.\n• **You want marketing done for you.** We automate the agency\'s operations. Campaign strategy, creative and media buying stay with your team. If you want marketing automation set up for your own business, see our [marketing automation](/solutions/marketing-automation) page.\n• **You need a full data platform.** Building and running a data warehouse is a larger project; our [data and integration services](/services/data-and-integration) cover that separately.',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'paper',
      heading: 'Related Industries, Solutions and Services',
      content: [
        '• **Other industries:** [AI automation for professional services](/industries/ai-automation-for-professional-services) for consultancies and other firms, [AI automation for e-commerce](/industries/ai-automation-for-ecommerce) and [AI automation for SaaS companies](/industries/ai-automation-for-saas), two of the most common agency client types.\n• **Solutions:** [reporting automation](/solutions/reporting-automation), [lead generation automation](/solutions/lead-generation-automation), [business process automation](/solutions/business-process-automation), [CRM automation](/solutions/crm-automation) and [invoice automation](/solutions/invoice-automation).\n• **AI marketing tools:** [AI marketing automation](/products/ai-marketing-automation), [AI social media automation](/products/ai-marketing-automation/ai-social-media-automation), [AI SEO automation tools](/products/ai-marketing-automation/ai-seo-automation-tools) and [AI campaign management software](/products/ai-marketing-automation/ai-campaign-management-software).\n• **Planning:** [AI strategy and advisory](/services/ai-strategy-advisory) for an agency AI policy, and [AI knowledge assistants](/services/ai-knowledge-assistants) for answers from your own playbooks and past work.\n• **Guides:** [automating client reporting](/blog/how-to-automate-business-reporting).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Automation for Marketing Agencies FAQs',
      items: [
        {
          title: 'What is AI automation for marketing agencies?',
          description:
            'It is the use of rules and AI to handle the repeatable work around each client: onboarding and platform access, briefs, reviews and approvals, launch checks, budget pacing, reporting, retainer tracking, invoicing and offboarding. Rules do the exact work, AI drafts and summarises, and people set strategy, approve creative and decide what clients are told. Agencies often call these AI automations for digital marketing agencies, or simply agency automations.',
        },
        {
          title: 'What should a marketing agency automate first?',
          description:
            'Usually the step where hours leak most. Agencies that add clients often start with onboarding and access requests. Agencies with stable rosters usually start with reporting, launch checks or retainer tracking. The free audit scores your agency against six signals to find the starting point.',
        },
        {
          title: 'Which AI automations for digital marketing agencies save the most time?',
          description:
            'Usually the ones that repeat for every client: platform access requests at onboarding, review and approval paths, pre-launch checks of links, tracking and budgets, scheduled report data pulls with a person writing the summary, hours-against-retainer alerts and access removal at offboarding. Which one saves the most in your agency depends on where your hours leak, which the free audit measures.',
        },
        {
          title: 'Will AI write our client reports?',
          description:
            'It can draft the summary from checked data. The account manager edits it, adds recommendations and sends it. Reports are never sent to clients without a person reviewing them, and each report says which attribution windows it uses.',
        },
        {
          title: 'Can automation change bids and budgets?',
          description:
            'We build alerts and recommendations, not autopilots. Changes to live bids, budgets and targeting are made by a person, unless the client has agreed a specific rule in writing, such as pausing an ad whose landing page is broken.',
        },
        {
          title: 'How should agencies get access to client ad accounts?',
          description:
            'Through each platform\'s own partner and user permissions, never shared passwords. On Meta, the client adds the agency as a partner and chooses which assets to share. In Google Analytics, users are added at account or property level with a role. The same list of platforms and roles drives offboarding.',
        },
        {
          title: 'Do the FTC rules on endorsements and reviews apply to agencies?',
          description:
            'They apply to the advertisers and, in many cases, the agencies that create or place the content. The FTC updated its Endorsement Guides in June 2023 and its rule banning fake reviews took effect on 21 October 2024. Our workflows check disclosures before scheduling and never write reviews.',
        },
        {
          title: 'Do AI-generated ads need a label?',
          description:
            'Sometimes. Under the EU AI Act, from 2 August 2026, AI-generated or manipulated images, audio or video resembling real people or events must be disclosed. Google Ads requires election advertisers to declare synthetic content. We build labelling into the approval step where it applies, and your lawyer confirms the rules for your markets.',
        },
        {
          title: 'Does this work for white-label agencies?',
          description:
            'Yes. Intake from partner agencies, branded report templates and status updates can all be automated. The partner agency\'s client contract usually governs where data may go, so we check both contracts before choosing tools.',
        },
        {
          title: 'Do you build cold outreach for agencies?',
          description:
            'No. We automate follow-up with people who asked to hear from you or your clients, such as enquiries and form fills. We do not build cold email, scraped lists or automated messaging from social accounts.',
        },
        {
          title: 'Which tools do you work with?',
          description:
            'Usually the ones you already run: Google Ads, Meta, LinkedIn and TikTok, Google Analytics, Search Console and Looker Studio, AgencyAnalytics or DashThis, ClickUp, Asana, Monday or Teamwork, HubSpot, GoHighLevel or Pipedrive, Xero or QuickBooks Online, and Zapier, Make or n8n. Connections are confirmed during discovery.',
        },
        {
          title: 'How much does agency automation cost?',
          description:
            'It depends on how many platforms and clients are involved, how much client setups differ, any API access that needs applying for, AI steps and the support you want after launch. We do not publish fixed prices; the free audit ends with a scoped proposal if there is a fit. You pay your own software and usage costs directly.',
        },
        {
          title: 'Is this different from marketing automation?',
          description:
            'Yes. Marketing automation runs a business\'s own email, nurture and lifecycle campaigns. Agency automation runs the agency itself: onboarding, access, approvals, reporting, retainers and offboarding across many clients. We cover marketing automation on its own page.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Sell the Strategy. Automate the Admin.',
      subheading:
        'Book a free automation audit. We follow one client journey from signed contract to first monthly report, then tell you what to automate first, which access and approval rules to agree, which content rules apply and what it will cost to run. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
