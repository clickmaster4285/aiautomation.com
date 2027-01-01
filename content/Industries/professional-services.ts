// content/Industries/professional-services.ts
// Industry page: /industries/ai-automation-for-professional-services (route app/industries/[slug]/page.tsx, pillar template).
// Audience: professional services firms as an industry: consultancies, engineering and architecture practices,
// IT services and managed service providers (MSPs), recruitment agencies and other firms that sell expertise by the
// hour, day or project. Primary keyword: "AI automation for professional services", with "AI automation for professional
// services firms", "professional services automation", "AI for professional services", "consulting firm automation",
// "engineering and architecture firm automation", "MSP automation" and "recruitment agency automation".
// Sector pages keep their own terms and are linked from here: accounting firms ->
// /industries/ai-automation-for-finance-accounting, law firms -> /industries/ai-automation-for-law-firms, marketing
// agencies -> /industries/ai-automation-for-marketing-agencies. Recruitment software terms stay with
// /products/ai-hr-recruitment/*. "PSA software" is a product category we build around, not something we sell.
// See content/seo-content/professional-services-industry-seo/05.
// Scope rules (same as the other industry pages): automation is built in the firm's existing CRM, proposal, project,
// time, PSA, finance and document tools, in its own accounts; connections only "where each system offers an API or
// integration, confirmed during discovery". NOT Clickmasters features: sending or executing payments, advice to the
// firm's clients, hiring decisions, candidate scoring or rejection, choosing or migrating a PSA, guaranteed
// utilisation or revenue. Drafts (proposals, invoices, reports) are reviewed before they reach a client.
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results, partner
// status or certifications. Laws, rules and platform facts are dated and sourced in file 06; re-check them.
// 1 Jan 2027: assigned "AI marketing automation" as a secondary keyword, covered only as it applies to firms (long
// decisions, referrals, partner approval, confidentiality). General workflows stay on /services/ai-automation and the
// product owner page /products/ai-marketing-automation; do not repeat them here.
import { ServiceContent } from '../type';

const IMG = '/images/industries/ai-automation-for-professional-services';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const professionalServices: ServiceContent = {
  slug: 'professional-services',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'AI Automation for Professional Services Firms | Clickmasters',
  metaDescription:
    'AI automation for professional services firms: marketing follow-up, proposals, onboarding, time and invoicing automated, with advice kept with people.',
  keywords:
    'ai automation for professional services, ai marketing automation, ai automation for professional services firms, professional services automation, ai for professional services, consulting firm automation, engineering firm automation, architecture firm automation, msp automation, recruitment agency automation',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Automation for Professional Services Firms, Around Client Work',
      subheading:
        'A services firm sells expertise, but much of the week goes on the work around it: proposals rebuilt from the last one, slow starts, chased timesheets, unbilled changes and late invoices. We help firms find where hours leak, automate the repeatable steps in the tools they already run, and keep advice, scope and price decisions, hiring decisions and anything that moves money with people.',
      stats: [
        { label: 'WIN', value: 'Proposals drafted from approved clauses' },
        { label: 'DELIVER', value: 'Kickoff, time and changes kept moving' },
        { label: 'BILL', value: 'Invoice drafts from approved time' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See Business Process Automation', link: '/solutions/business-process-automation' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Automation for Professional Services at a Glance',
      content: [
        '• **What it covers:** the repeatable work around each client engagement: enquiries, proposals and statements of work, onboarding, resourcing requests, kickoff, time capture, change requests, status reports, invoicing and close-out.\n• **Before the engagement:** AI marketing automation for the slow part of winning work: enquiries, referrals, event follow-up and staying in touch.\n• **Who it suits:** consultancies, engineering and architecture practices, IT services firms and managed service providers, recruitment agencies and other firms that bill by the hour, day, project or retainer. Accounting firms, law firms and marketing agencies have their own pages, linked below.\n• **What it never does:** give advice to your clients, commit scope or price without a person, decide who is hired, score or reject candidates, or send, approve or redirect a payment.\n• **What shapes it:** client contracts and confidentiality, GDPR, worker status rules for contractors, rules on automated hiring tools, and the security expectations clients write into their contracts.\n• **How it starts:** a free audit of one client journey, from first conversation to final invoice, showing where hours leak and which steps need a person.',
      ],
    },

    // ========== WHERE THE WORK PILES UP ==========
    {
      type: 'text',
      eyebrow: 'Where the work is',
      tone: 'paper',
      heading: 'Where Work Piles Up in a Professional Services Firm',
      content: [
        'Professional services firms all sell the same thing in different forms: people\'s time and judgement, applied to a client\'s problem. The admin around that time follows a pattern most firms repeat for every engagement, which is what makes it worth automating. It sits in two halves:',
        '• **Winning and starting work.** An enquiry arrives and someone qualifies it. A proposal is written, often by copying the last one and editing names, scope and rates. Once it is signed, the client is set up in several systems, people are found for the work, and a kickoff is arranged with access, folders and dates.\n• **Delivering and billing.** People record time, usually late. Clients ask for extra work that nobody writes down. Partners and clients ask for status. At month end someone compiles time into invoices, fixes the gaps and chases approvals. When the engagement ends, the files and lessons scatter.',
        'SPI Research\'s 2026 Professional Services Maturity Benchmark, drawn from 509 organisations surveyed in 2025, put average billable utilisation at 66.4%, the lowest in the survey\'s history. Utilisation has many causes, and automation does not fix pricing or sales. But a good share of the non-billable hours in most firms is the admin above: work that repeats, follows rules and needs no expertise.',
      ],
      figure: fig(
        'firm-workload',
        'Where work piles up in a professional services firm. Winning and starting work: the enquiry is logged once with an owner; the proposal is drafted from approved clauses and a person approves it; once the contract is signed, set-up starts; resourcing matches skills and dates and a person decides; and kickoff arranges access, folders and dates. Delivering and billing: time is captured and gaps flagged; changes are logged against the scope and a person agrees them; status reports come from live data; invoice drafts are reviewed before sending; and at close-out lessons and files are kept. Advice, scope and price decisions, hiring decisions and anything that moves money stay with people.',
        1269,
        'The two halves of an engagement. Automation helps most where the same step repeats for every client.'
      ),
    },

    // ========== WHAT WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'What we automate',
      tone: 'secondary',
      heading: 'What We Automate for Professional Services Firms',
      subheading:
        'Starting points, not packages. Each one is scoped to your services, contracts and tools during the audit.',
      items: [
        {
          title: 'Proposals and Statements of Work',
          description:
            'Drafts assembled from an approved library of scope clauses, rates and terms, sent for partner review and e-signature.',
          icon: 'FileText',
          link: '/solutions/document-automation',
        },
        {
          title: 'Client Onboarding and Kickoff',
          description:
            'A signed contract triggers the client record, project, folders, access requests and kickoff booking, each with an owner.',
          icon: 'UserCheck',
          link: '/solutions/business-process-automation',
        },
        {
          title: 'Time Capture and Change Requests',
          description:
            'Reminders and gap flags for missing time, and a change log tied to the statement of work so extra work is agreed before it is done.',
          icon: 'CalendarCheck',
          link: '/solutions/ai-workflow-automation',
        },
        {
          title: 'Invoicing From Approved Time',
          description:
            'Invoice drafts built from approved time, expenses and milestones, reviewed by the engagement lead before they go out.',
          icon: 'Receipt',
          link: '/solutions/invoice-automation',
        },
        {
          title: 'Status Reports and Client Updates',
          description:
            'Weekly or monthly reports assembled from your project and time records, with a person adding the commentary.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
        {
          title: 'Internal Knowledge',
          description:
            'Answers from your own methods, templates and past deliverables, within each person\'s access, so staff stop asking around.',
          icon: 'BookOpen',
          link: '/services/ai-knowledge-assistants',
        },
      ],
    },

    // ========== BY FIRM TYPE ==========
    {
      type: 'grid',
      eyebrow: 'By firm type',
      tone: 'paper',
      heading: 'Professional Services Automation Examples by Firm Type',
      subheading:
        'What to automate depends on how you sell and bill. These are the patterns we see most often.',
      columns: ['Firm type', 'Where the time goes', 'Automate first', 'Keep with a person'],
      items: [
        {
          title: 'Management and strategy consultancy',
          columns: [
            'Proposals, staffing requests and weekly client reporting',
            'Proposal drafts from a clause library, staffing request forms, report packs from live data',
            'The recommendations, pricing, staffing choices and what the client is told',
          ],
        },
        {
          title: 'Engineering and architecture practice',
          columns: [
            'Fee proposals, drawing and document issue, fee tracking by project stage',
            'Proposals by project stage, document issue logs and transmittals, fee-to-date alerts',
            'Design decisions, professional sign-off and anything certified or stamped',
          ],
        },
        {
          title: 'IT services and managed service provider',
          columns: [
            'Tickets, onboarding new client users, contract renewals and billing for usage',
            'Ticket triage and routing, user set-up checklists, renewal reminders, usage-based invoice drafts',
            'Security decisions, access approvals, changes to client systems and pricing',
          ],
        },
        {
          title: 'Recruitment agency',
          columns: [
            'Job intake, interview scheduling, compliance documents, timesheets for contractors',
            'Job intake forms, scheduling, document collection and expiry reminders, timesheet approval chasing',
            'Shortlists, every hiring or rejection decision, and pay rates',
          ],
        },
        {
          title: 'Research, training and specialist firms',
          columns: [
            'Bookings, materials, feedback forms and certificates',
            'Booking and joining instructions, feedback collection and summary, certificate issue',
            'Content, assessment judgements and client advice',
          ],
        },
        {
          title: 'Accounting firms, law firms and marketing agencies',
          columns: [
            'Each has sector rules on confidentiality, money and outreach',
            'See our sector pages for accounting firms, law firms and marketing agencies',
            'The professional judgements each sector\'s rules reserve for people',
          ],
        },
      ],
    },

    // ========== THE LINE ==========
    {
      type: 'text',
      eyebrow: 'The line',
      tone: 'ink',
      heading: 'What Automation Should Never Decide in a Services Firm',
      content: [
        'Professional services automation goes wrong when it drifts from preparing work to making commitments. Clients pay for judgement, and they hold the firm to what it promises. The line is worth writing into every project:',
        '• **Advice and deliverables.** Automation can collect inputs, draft a report skeleton and pull figures from your systems. What the firm recommends, and what goes in a deliverable, is decided and reviewed by a qualified person.\n• **Scope and price.** Automation can draft a proposal from approved clauses and rates and flag work that is outside the agreed scope. Changing scope, quoting a price, agreeing a discount or accepting a change request is a person\'s decision.\n• **People decisions.** Automation can collect availability and skills and show who might fit a project. Who is staffed, hired, promoted or let go is decided by people. In recruitment, automation never scores, ranks or rejects candidates.\n• **Payments and bank details.** Automation never sends, approves or redirects a payment. A request to change bank details, from a client, supplier or contractor, always goes to a person to verify by phone on a number already on file.\n• **Client systems.** For IT services firms and MSPs, automation can raise and route tickets and prepare changes. Changes to a client\'s systems and access go through the client\'s and the firm\'s change approval.',
        'Everything else, from logging an enquiry to reminding a consultant that Tuesday\'s time is missing, is fair game. Most of the hours are there.',
      ],
    },

    // ========== WHAT TO AUTOMATE FIRST ==========
    {
      type: 'text',
      eyebrow: 'Choosing where to start',
      tone: 'paper',
      heading: 'What to Automate First: Start Where Hours Leak',
      content: [
        'The best first project is the step your team repeats for every engagement, with clear rules, data you already hold and no judgement inside it. Six signals point to it. Score your firm against all six; where several land on the same process, start there.',
        'For firms that sell many small engagements, the answer is often proposals and onboarding, because they repeat most. For firms with long projects, it is usually time capture, change requests and invoicing, because that is where billable work goes unbilled. If the process behind the step is not agreed, such as every partner writing scope a different way, we agree one first. Automating an inconsistent process just makes the inconsistency faster. Our guide on [how to automate a business process](/blog/how-to-automate-a-business-process) walks a firm’s client onboarding through every step, from the first notes to a tested, monitored automation.',
      ],
      figure: fig(
        'first-automation',
        'Six signals for choosing what to automate first in a professional services firm. Proposals that start from the last one sent suggest drafts from an approved clause and rate library. Signed work that waits days for access and set-up suggests a kickoff checklist triggered by the signature. Timesheets chased every week suggest reminders and gap flags from calendars and tasks. Extra work done but never agreed or billed suggests a change log tied to the statement of work. Billing that waits for someone to compile time suggests invoice drafts from approved time for review. Clients and partners asking where things are suggests status reports from the project record.',
        1235
      ),
    },

    // ========== MARKETING ==========
    {
      type: 'text',
      eyebrow: 'Marketing',
      tone: 'ink',
      heading: 'AI Marketing Automation for Firms That Sell Expertise',
      content: [
        'A firm rarely wins work from one email. A buyer meets a partner at an event, reads two articles, goes quiet for eight months and calls when a problem becomes urgent. AI marketing automation helps a firm stay present through that gap without asking partners to remember everyone.',
        'That makes it different from marketing a product. Fewer people are involved, each one matters more, and a clumsy automated message can cost a relationship that took years to build. Four rules shape what we set up:',
        '• **The relationship has an owner.** Every contact is linked to the partner or consultant who knows them. Nothing goes to a key client or referrer without that person seeing it.\n• **Expertise comes from people.** AI can turn a partner\'s talk or notes into a draft article and short posts. The partner corrects it and puts their name to it, or it is not published.\n• **Client work is confidential.** Case studies, client names and project details are used only with written permission. AI tools never get client files to "find something to write about".\n• **Permission is checked first.** Business addresses are not exempt everywhere. In the UK, the [Information Commissioner\'s Office](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/) treats sole traders and some partnerships like individuals for marketing email. Your own professional body may add advertising rules.',
        'If contact records are out of date, we start there: our guide to [keeping CRM data clean](/blog/crm-data-quality-automation) explains how. For lead scoring, campaigns and reporting in any business, see [our wider AI automation services](/services/ai-automation).',
      ],
    },
    {
      type: 'grid',
      eyebrow: 'Marketing workflows',
      tone: 'paper',
      heading: 'Marketing Workflows for a Professional Services Firm',
      subheading:
        'Five places where AI marketing automation fits the way firms win work. Each runs in your CRM, calendar and email platform.',
      columns: ['Moment', 'What is automated', 'What stays with a partner'],
      items: [
        {
          title: 'A new enquiry arrives',
          columns: [
            'AI sorts it by service line, sector and urgency, looks for an existing relationship and flags names for your conflict check. The right partner gets a summary, and the person gets a reply with a booking link',
            'Whether to take the meeting, the conflict decision and any view on the problem',
          ],
        },
        {
          title: 'Someone refers a client',
          columns: [
            'The referrer is recorded on the opportunity, a thank-you is drafted, and a reminder is set to tell them what happened',
            'The thank-you itself, and how much can be shared',
          ],
        },
        {
          title: 'An event or webinar ends',
          columns: [
            'Attendees are matched to contacts and grouped by role and interest. Each group gets a follow-up with the material they came for',
            'Personal notes to the people a partner spoke to',
          ],
        },
        {
          title: 'A proposal goes quiet',
          columns: [
            'After an agreed time, the partner gets a reminder with the history and a suggested next message',
            'Whether to call, wait or close it. Nothing is sent automatically',
          ],
        },
        {
          title: 'An engagement closes',
          columns: [
            'A feedback request goes out, and a check-in is booked for six months later. Permission for a case study is requested and recorded',
            'What the firm asks for, and what it publishes',
          ],
        },
      ],
    },
    {
      type: 'grid',
      eyebrow: 'Who you write to',
      tone: 'ink',
      heading: 'Five Contact Groups, and How to Treat Each One',
      subheading:
        'Most firms hold one mailing list and send it everything. Splitting it by relationship matters more than splitting it by industry.',
      columns: ['Group', 'What automation can do', 'What to avoid'],
      items: [
        {
          title: 'Current clients',
          columns: [
            'Tell the engagement lead about a renewal date, a new contact or a change in the client\'s business',
            'Sales emails that the engagement lead has not seen',
          ],
        },
        {
          title: 'Past clients',
          columns: [
            'Remind the partner who led the work to check in, with a summary of what was done and when',
            'Treating them as new leads. They know you already',
          ],
        },
        {
          title: 'Referrers',
          columns: [
            'Record who sent whom, and prompt a thank-you and an update',
            'Sharing anything about the client they introduced without permission',
          ],
        },
        {
          title: 'People who asked but did not buy',
          columns: [
            'Send an occasional article on the problem they described, and alert the partner if they return',
            'Weekly emails. Long decisions need patience, not volume',
          ],
        },
        {
          title: 'Former staff',
          columns: [
            'Keep details current and invite them to events, where they have agreed to hear from you',
            'Assuming that a leaver wants to stay on the list',
          ],
        },
      ],
    },
    {
      type: 'text',
      eyebrow: 'Partner approval',
      tone: 'paper',
      heading: 'Getting Partner Approval Without Creating a Queue',
      content: [
        'Approval is where marketing in a firm usually stops. An article waits three weeks for a partner who is busy with a client, and the event it was about has passed. The answer is not to skip the partner. It is to ask less of them, and to ask in time:',
        '• **Sort by risk.** An event invitation in approved wording needs one check. A case study, a view on new regulation or a message to a key client needs the partner every time.\n• **Show only what matters.** The partner sees the draft, who will receive it and the two claims that need checking, not the whole campaign.\n• **Set a deadline and a deputy.** After two working days, a reminder goes out; after four, a named deputy is asked. Silence never counts as approval.\n• **Keep the record.** The approved version, the approver and the date are saved, which helps if a client or your professional body asks.',
        'Start with one practice group and one moment, such as event follow-up. Once two or three partners trust it, the others are easier to convince.',
      ],
    },
    {
      type: 'text',
      eyebrow: 'Measuring marketing',
      tone: 'secondary',
      heading: 'How a Firm Can Tell Whether Its Marketing Works',
      content: [
        'Clicks and opens say little when a sale takes a year. Judge AI marketing automation by the work it leads to, and record three things on each opportunity: where the person first heard of you, what prompted them to call, and who referred them. The second often has to be asked, so make it a question in the first meeting.',
        'An illustration, not a client case: a 25-person engineering practice finds that its newsletter produces few direct enquiries. But nine of its last twenty new clients had read it before a referrer mentioned the firm. The practice keeps the newsletter, sends it less often and puts the time into thanking referrers.',
        'Useful measures are enquiries by service line, time to first reply, meetings held, proposals sent and fees won by source. Do not read too much into small numbers: with thirty new clients a year, one good month proves nothing. If referrals already fill your order book, you may not need AI marketing automation at all, and proposals or billing are a better first project.',
      ],
    },

    // ========== PROPOSALS AND ONBOARDING ==========
    {
      type: 'text',
      eyebrow: 'Winning work',
      tone: 'ink',
      heading: 'Proposals, Statements of Work and Onboarding',
      content: [
        'Winning and starting work is usually the first place a firm feels the difference, because it happens for every client and every engagement:',
        '• **One enquiry record.** Enquiries from the website, email and referrals land in your CRM once, with an owner and a next step. Our [CRM automation](/solutions/crm-automation) page covers this in depth.\n• **A clause and rate library.** Scope descriptions, assumptions, exclusions, rates and terms are agreed once and kept current by a named owner. Proposals and statements of work are assembled from that library, not from the last proposal sent.\n• **AI drafting.** AI can draft the client-specific parts, such as the background and objectives, from discovery notes. A partner reviews every proposal before it goes out, and anything outside the library is flagged for attention.\n• **Signature to set-up.** When the contract is signed, the client record, project, budget, folders and access requests are created, the resourcing request goes to the people who staff projects, and the kickoff is booked once the essentials are in.\n• **Contractors and suppliers.** Where the firm brings in contractors, their documents, insurance and agreements are collected and tracked with expiry reminders. Status decisions stay with people, covered below.',
        'The outcome is a start that does not depend on who sold the work. Clients get one clear request for what they need to provide, instead of five emails from five people.',
      ],
    },

    // ========== DELIVERY AND BILLING ==========
    {
      type: 'text',
      eyebrow: 'Delivering and billing',
      tone: 'paper',
      heading: 'Time Capture, Change Requests and Invoicing',
      content: [
        'Once work starts, the hours leak in three places: time that is never recorded, extra work that is never agreed, and invoices that wait for someone to compile them. This is where automation pays back most directly, and where it needs the firmest limits:',
        '• **Time capture.** Reminders go out when time is missing, and calendars, tickets and tasks can suggest entries for people to confirm. Automation does not invent time. Every entry is the person\'s own, and approvals follow your rules.\n• **Change requests.** When work is logged against a task outside the statement of work, or a client asks for something new, a change request is raised against the agreed scope. The engagement lead decides whether it is in scope, a change, or goodwill, and the client agrees changes in writing before work starts.\n• **Budget alerts.** Fees and hours to date are compared with the budget for each project or stage, and the lead is told before the budget runs out, not after.\n• **Invoice drafts.** Drafts are built from approved time, expenses, milestones or retainers, in your finance or PSA tool. The engagement lead reviews each draft before it is sent. Nothing is sent straight from raw timesheets.\n• **Status reports.** Reports are assembled from the project and time records on a schedule, with a person adding the commentary that clients actually read.',
        'Automation does not make billing perfect. It removes compiling and chasing so the people who own the client relationship spend their time on the review.',
      ],
    },

    // ========== CONTRACTORS, HIRING AND THE LAW ==========
    {
      type: 'text',
      eyebrow: 'People rules',
      tone: 'ink',
      heading: 'Contractors, Recruitment and Automated Hiring Tools: The Rules That Shape the Build',
      content: [
        'Many services firms use contractors, and many hire constantly. Both are areas where the law limits what automation should do. What we design around, as of December 2026:',
        '• **UK: off-payroll working (IR35).** Since 6 April 2021, medium and large private-sector clients that engage contractors through their own companies must decide each contractor\'s employment status for tax and give them a status determination statement. The small company thresholds rose for financial years starting from April 2025, which will take some clients out of scope in later tax years. Automation can collect the information, track statements and send reminders. The status decision stays with the client and its advisers.\n• **US: worker classification.** The Department of Labor stopped applying its 2024 independent contractor rule in enforcement in May 2025, and finalised a replacement rule in November 2026, due to take effect in January 2027. State laws can be stricter. Automation keeps the paperwork in order; classification is decided by the firm and its counsel.\n• **New York City: automated hiring tools.** Since 5 July 2023, [Local Law 144](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page) has required employers and employment agencies using automated tools to substantially assist hiring or promotion decisions to have a bias audit within the past year, publish a summary and give candidates at least 10 business days\' notice.\n• **EU: AI in recruitment.** The EU AI Act lists AI used to recruit, select or evaluate candidates and workers as high-risk. After the Digital Omnibus, Regulation (EU) 2026/1744, those obligations apply from 2 December 2027.\n• **UK and EU: GDPR.** Article 22 restricts decisions based solely on automated processing that have significant effects, such as rejecting an applicant, with the UK\'s rules amended by the Data (Use and Access) Act 2025. In November 2024 the ICO published audit findings on AI recruitment tools, with nearly 300 recommendations, including collecting less data and explaining processing to candidates.',
        'Our recruitment automation is built so that no candidate is scored, ranked or rejected by a tool. Scheduling, document collection, reminders and summaries for a recruiter are in scope. For recruitment software itself, see our [AI recruitment software](/products/ai-hr-recruitment/ai-recruitment-software) page.',
      ],
    },

    // ========== CONFIDENTIALITY AND SECURITY ==========
    {
      type: 'text',
      eyebrow: 'Data and confidentiality',
      tone: 'secondary',
      heading: 'Client Confidentiality, AI Tools and Security Expectations',
      content: [
        'A services firm holds its clients\' plans, systems, data and problems. Contracts and non-disclosure agreements usually say where that material may go. Every automation adds a place it can go, so the rules come first:',
        '• **Client contracts first.** Some clients forbid AI tools, offshore processing or particular subprocessors. We check the firm\'s standard terms and its larger client contracts before choosing tools.\n• **AI under business terms.** Client material only goes to AI services under business terms that do not use it for training, with retention settings checked, and only where client contracts allow it.\n• **Only what each step needs.** Each tool receives the fields a step needs, with a processing contract and a retention period, as GDPR requires for personal data.\n• **Access follows the engagement.** Internal assistants answer only from material each person can already open, so one client\'s files are not surfaced to people outside that engagement.\n• **Security questionnaires.** Larger clients often expect certification such as ISO/IEC 27001. All certificates to the 2013 edition expired or were withdrawn by 31 October 2025, so certified firms are now on the 2022 edition. Automation can draft questionnaire answers from an approved library, and a named person reviews every answer before it is sent.',
        'Your firm\'s compliance lead or counsel confirms how these rules apply to you. We build to that decision and document which data goes where.',
      ],
    },

    // ========== TOOLS ==========
    {
      type: 'grid',
      eyebrow: 'Your systems',
      tone: 'paper',
      heading: 'Professional Services Automation Tools: What Each Is Good For',
      subheading:
        'We build on the tools you already run. Connections depend on what each system offers, confirmed during discovery. Billing bases as published by vendors in December 2026.',
      columns: ['Tool', 'Good for', 'Watch out for'],
      items: [
        {
          title: 'PSA platforms (Kantata, Accelo, Productive)',
          columns: [
            'Projects, resourcing, time, budgets and invoicing in one place',
            'Usually priced per user by plan; check which modules and API access your plan includes',
          ],
        },
        {
          title: 'MSP platforms (HaloPSA, ConnectWise)',
          columns: [
            'Tickets, contracts, assets and recurring billing for IT services',
            'Priced per technician or user; changes to client systems need their own approvals',
          ],
        },
        {
          title: 'Recruitment CRMs (Bullhorn and similar)',
          columns: [
            'Jobs, candidates, placements and contractor timesheets',
            'Hiring decisions stay with people; check rules on automated hiring tools where you recruit',
          ],
        },
        {
          title: 'CRMs (HubSpot, Salesforce, Pipedrive)',
          columns: [
            'Enquiries, opportunities, proposals and the hand-off to delivery',
            'Agree which system owns the client record once work is signed',
          ],
        },
        {
          title: 'Finance tools (Xero, QuickBooks Online, NetSuite)',
          columns: [
            'Invoices, payments received and revenue reporting',
            'API limits apply; invoices are drafted for review, never sent unchecked',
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

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'secondary',
      heading: 'Example: A 40-Person Consultancy Fixing Starts and Billing',
      content: [
        'An illustration, not a client case. A 40-person operations consultancy runs fixed-fee and time-and-materials engagements for mid-size companies. Proposals are copied from the last similar one. After signature, the delivery lead emails five colleagues to set things up, and work often starts before the project exists in the time system. Consultants log time on Fridays, if at all. Extra requests are handled informally, and at month end the finance lead spends days compiling invoices and asking leads what can be billed.',
        '• **Audit.** The firm had three versions of its standard scope, no single list of open engagements and no record of agreed changes.\n• **Agree the process.** One clause and rate library with a named owner, one system of record for projects and time (the PSA), and a written rule that changes are agreed before work starts.\n• **Proposals.** Drafts are assembled from the library in the CRM, AI drafts the background from discovery notes, and a partner approves every proposal before it is sent for e-signature.\n• **Signature to set-up.** Signing creates the project, budget and folders in the PSA, sends the resourcing request and books the kickoff once the client\'s access is confirmed.\n• **Time.** Consultants get a reminder when the day\'s time is missing, with suggested entries from their calendar to confirm or delete.\n• **Changes.** Time logged outside the agreed scope raises a change request for the engagement lead, who decides and, where needed, sends the client a short change note to sign.\n• **Billing.** Invoice drafts are built from approved time and milestones and go to each engagement lead for review before finance sends them.\n• **Data check.** Before launch, the firm checks its largest client contracts for limits on AI tools and switches off AI drafting for the two clients whose contracts forbid it.\n• **Launch.** One practice area goes first, alongside the old process for a month, before the rest of the firm follows.',
        'Consultants still advise, leads still decide scope and partners still approve proposals. What changes is that nobody rebuilds a proposal from memory, and month end stops being a hunt for unbilled time.',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How We Automate a Services Firm: Six Phases, Each With a Gate',
      content: [
        'Every project follows the same six phases. Each one ends with a gate you sign off before the next begins. Nothing reaches a client or an invoice until the data rules, wording and approvals are agreed, and timelines are set in the proposal.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a professional services automation project with the gate after each: discovery maps services, the client journey, systems, contracts and approvals (gate: first process agreed); design sets data flow, templates, wording, approvals and access (gate: a partner approves); build works in your accounts with test clients and test projects (gate: runs on test cases); testing uses real past engagements, changes, gaps and failures (gate: team leads sign off); launch starts with one team, service line or client group (gate: named owner and alerts on); and monitoring tracks errors, waiting times, edits to drafts and running costs.',
        1127
      ),
    },

    // ========== MISTAKES ==========
    {
      type: 'text',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three Automation Mistakes Professional Services Firms Make',
      content: [
        'Most problems we see in professional services automation come from three habits. Each is easy to avoid at the start and expensive to fix once clients have seen the result.',
      ],
      figure: fig(
        'failure-modes',
        'Three common professional services automation mistakes: drafting proposals from stale ones, so old scope, rates and promises reach new clients, avoided by an approved clause and rate library with partner sign-off; invoicing straight from timesheets, so wrong bills go out and lead to write-offs and disputes, avoided by drafting from approved time for the engagement lead to review; and putting client data into any AI tool, so confidential material lands where contracts never allowed it, avoided by checking client contracts and each tool\'s data terms first.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Professional Services Automation Costs',
      content: [
        'We do not publish fixed prices, because one firm needs a single onboarding flow and another needs proposals, onboarding, time, changes and invoicing connected across several practices. Every proposal ties the fee to concrete deliverables: the audit, the design, the build, testing, launch and any support after launch.',
        'What moves the cost:',
        '• **Systems.** A PSA or CRM with good APIs is simpler than spreadsheets, shared drives and email.\n• **Services and variation.** How many service lines, templates and billing models need agreeing, and how much they differ between practices.\n• **Data rules.** Client contract checks, where data may be stored and extra review steps add design work, especially across countries.\n• **AI steps.** Proposal drafting, time suggestions and summaries add review steps, testing and model costs.\n• **Support after launch.** Monitoring and changes as rates, templates and tools change.',
        'Running costs depend on your tools: PSA and CRM seats, finance and API usage, AI usage and workflow tool usage. We estimate running costs as part of the design. The simplest way to find out is the [free automation audit](/free-automation-audit).',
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
        '• **You want a PSA chosen or migrated.** We automate around the systems you run. Selecting and moving to a new platform is specialist work.\n• **You want automation to advise your clients or produce deliverables unreviewed.** Drafts help; a qualified person owns every deliverable.\n• **You want candidates screened or rejected automatically.** We automate the admin around hiring, not the decisions.\n• **You want automation to pay contractors or suppliers.** Payments stay in your existing approved process. We automate the preparation and approval steps around them.\n• **You need a full data platform.** Building and running a data warehouse is a larger project; our [data and integration services](/services/data-and-integration) cover that separately.',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'paper',
      heading: 'Related Industries, Solutions and Services',
      content: [
        '• **Sector pages:** [AI automation for accounting firms](/industries/ai-automation-for-finance-accounting), [AI automation for law firms](/industries/ai-automation-for-law-firms), [AI automation for marketing agencies](/industries/ai-automation-for-marketing-agencies) and [AI automation for SaaS companies](/industries/ai-automation-for-saas).\n• **Solutions:** [business process automation](/solutions/business-process-automation), [document automation](/solutions/document-automation), [CRM automation](/solutions/crm-automation), [invoice automation](/solutions/invoice-automation), [reporting automation](/solutions/reporting-automation) and [appointment booking automation](/solutions/appointment-booking-automation).\n• **Marketing and leads:** [marketing tools that draft, sort and report](/products/ai-marketing-automation), [AI lead generation](/services/ai-lead-generation) and our guide to [B2B lead routing](/blog/b2b-lead-routing).\n• **Recruitment and HR:** [AI recruitment software](/products/ai-hr-recruitment/ai-recruitment-software), [AI interview scheduling software](/products/ai-hr-recruitment/ai-interview-scheduling-software) and [AI HR automation](/products/ai-hr-recruitment/ai-hr-automation).\n• **Platforms:** [HubSpot automation services](/platforms/hubspot-automation-services), [Zapier automation services](/platforms/zapier-automation-services), [Make automation services](/platforms/make-automation-services) and [n8n automation services](/platforms/n8n-automation-services).\n• **Planning:** [AI strategy and advisory](/services/ai-strategy-advisory) for AI policy and governance, and [AI knowledge assistants](/services/ai-knowledge-assistants) for answers from your own methods and past work.',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Automation for Professional Services FAQs',
      items: [
        {
          title: 'What is AI automation for professional services?',
          description:
            'It is the use of rules and AI to handle the repeatable work around each engagement: enquiries, proposals and statements of work, onboarding, kickoff, time capture, change requests, status reports, invoicing and close-out. Rules do the exact work, AI reads and drafts, and people give advice, decide scope and price, and approve what reaches clients.',
        },
        {
          title: 'What should a professional services firm automate first?',
          description:
            'Usually the step where hours leak most. Firms with many small engagements often start with proposals and onboarding. Firms with long projects usually start with time capture, change requests and invoicing, because that is where billable work goes unbilled. The free audit scores your firm against six signals to find the starting point.',
        },
        {
          title: 'Is this the same as PSA software?',
          description:
            'No. Professional services automation (PSA) software is a category of tools for projects, resourcing, time and billing. We do not sell a PSA. We automate around the one you run, or around your CRM, project and finance tools if you have no PSA, connecting the steps between them.',
        },
        {
          title: 'Can AI write our proposals?',
          description:
            'It can draft them. Proposals are assembled from an approved library of scope clauses, rates and terms, and AI can draft the client-specific background from discovery notes. A partner reviews every proposal before it is sent, and anything outside the library is flagged. Scope and price are always a person\'s decision.',
        },
        {
          title: 'How do professional services firms use AI marketing automation?',
          description:
            'Mostly to reply to enquiries quickly, follow up after events, look after referrers and remind partners about quiet proposals. AI sorts enquiries and drafts messages and articles. Partners approve what is published and decide how to handle each relationship.',
        },
        {
          title: 'How does automation help with utilisation?',
          description:
            'Indirectly. It removes admin such as compiling time, rebuilding proposals and chasing set-up, and it flags missing time and unagreed changes so billable work is recorded and billed. It does not fix pricing, sales or staffing. SPI Research reported average billable utilisation of 66.4% in 2025, the lowest in its survey history.',
        },
        {
          title: 'Can you automate invoicing from timesheets?',
          description:
            'We automate invoice drafts from approved time, expenses, milestones or retainers in your finance or PSA tool. The engagement lead reviews each draft before it is sent. Nothing goes to a client straight from raw timesheets, and automation never sends or approves payments.',
        },
        {
          title: 'Do you automate recruitment for agencies?',
          description:
            'We automate the admin around it: job intake, interview scheduling, document collection and expiry reminders, contractor timesheet chasing and summaries for recruiters. No candidate is scored, ranked or rejected by a tool. Rules such as New York City Local Law 144 and the EU AI Act apply to automated hiring tools.',
        },
        {
          title: 'How do IR35 and contractor rules affect automation?',
          description:
            'Automation can collect contractor information, track status determination statements and send reminders. In the UK, medium and large private-sector clients have made status decisions since 6 April 2021. In the US, worker classification is decided under federal and state rules. In both cases the decision stays with the firm and its advisers.',
        },
        {
          title: 'Is client data safe in AI tools?',
          description:
            'Only if the tool and the client contract allow it. We check your client contracts and non-disclosure agreements first, use AI services under business terms that do not train on your data, send each tool only the fields it needs and keep access tied to each engagement. Your compliance lead or counsel confirms the position.',
        },
        {
          title: 'Which tools do you work with?',
          description:
            'Usually the ones you already run: PSA platforms such as Kantata, Accelo and Productive, MSP platforms such as HaloPSA and ConnectWise, recruitment CRMs such as Bullhorn, CRMs such as HubSpot and Salesforce, finance tools such as Xero and QuickBooks Online, and Zapier, Make or n8n. Connections are confirmed during discovery.',
        },
        {
          title: 'How much does professional services automation cost?',
          description:
            'It depends on your systems, how many service lines and billing models need agreeing, data rules, any AI steps and the support you want after launch. We do not publish fixed prices; the free automation audit ends with a scoped proposal if there is a fit. You pay your own software, API and AI usage costs directly.',
        },
        {
          title: 'Do you work with accounting firms, law firms and agencies?',
          description:
            'Yes, and each has its own page, because each sector has its own rules on confidentiality, client money and outreach. This page covers consultancies, engineering and architecture practices, IT services firms and MSPs, recruitment agencies and other firms that sell expertise by time or project.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Where Hours Leak in Your Firm',
      subheading:
        'Book a free automation audit. We follow one client journey from first conversation to final invoice, then tell you whether to start with AI marketing automation, proposals or billing, what to agree before automating, which contract and data rules to check and what it will cost to run. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
