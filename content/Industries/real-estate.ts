// content/Industries/real-estate.ts
// Industry page: /industries/ai-automation-for-real-estate (route app/industries/[slug]/page.tsx, pillar template).
// Primary keyword: "AI automation for real estate", with "AI for real estate", "real estate business automation",
// "automation for real estate agents", "AI automation for real estate agents", "property management automation" and
// "automation for property managers". The product child /products/industry-specific-ai-automation/ai-real-estate-automation
// owns "real estate automation software", "AI real estate automation", "real estate CRM automation", "transaction
// coordination automation", "showing scheduling automation" and "brokerage back-office automation", and walks one deal
// from enquiry to past-client nurture. This page is the sector view: where work piles up for agents, brokerages and
// property managers, what to automate first by business type, the 2024 buyer-agreement rules, consent for calls and
// texts, fair housing, wire fraud, listing data and photo rules, rentals, and the UK. Link to the product child, do not
// target its terms. The /solutions/*/for-real-estate pages are noindexed. See content/seo-content/real-estate-industry-seo/05.
// Source package: content/seo-content/real-estate-industry-seo/. Diagrams: scripts/content-images/pages/real-estate-industry.mjs
// Scope rules shared with the product page: automations are built on the client's existing CRM and tools, in its own
// accounts; connections only "where each system offers an API or integration, confirmed during discovery". Agents
// approve offers, documents, prices and client commitments. Automation does NOT decide on tenant applications, set
// prices or rents, give legal or tax advice, send or change wire instructions, or contact people who have not asked to
// be contacted. Licensing, disclosure and fair housing obligations remain with the brokerage or property manager.
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results, partner
// status or certifications. Laws, rules and platform facts are dated and sourced in file 06; re-check them.
import { ServiceContent } from '../type';

const IMG = '/images/industries/ai-automation-for-real-estate';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const realEstate: ServiceContent = {
  slug: 'real-estate',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'AI Automation for Real Estate Businesses | Clickmasters',
  metaDescription:
    'AI automation for real estate: where work piles up for agents, brokerages and property managers, what to automate first, and the rules that shape it.',
  keywords:
    'ai automation for real estate, ai for real estate, real estate business automation, automation for real estate agents, ai automation for real estate agents, property management automation, automation for property managers',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Automation for Real Estate: What to Automate, What Agents Keep',
      subheading:
        'Real estate runs on fast replies and careful paperwork. Enquiries arrive at all hours, showings need booking, agreements need signing before a tour, deadlines run once a contract is signed, and rentals bring a steady stream of applications, maintenance requests and renewals. We help real estate businesses find where that work piles up, automate the repeatable steps in the CRM and tools they already use, and keep every price, offer and decision about a person with a licensed professional.',
      stats: [
        { label: 'SALES', value: 'Enquiries, showings, agreements and deadlines tracked' },
        { label: 'RENTALS', value: 'Applications, maintenance and renewals moving' },
        { label: 'THE LINE', value: 'No pricing, tenant decisions or wire instructions automated' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See Real Estate Automation Software', link: '/products/industry-specific-ai-automation/ai-real-estate-automation' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Automation for Real Estate at a Glance',
      content: [
        '• **What it covers:** the repeatable work around a sale or a tenancy: answering and routing enquiries, booking showings, buyer agreements, transaction checklists and document collection, listing admin, rental applications, maintenance requests, renewals and owner reporting.\n• **Who it suits:** agent teams, brokerages and property management companies whose people spend hours re-keying, chasing and answering the same questions. As an AI automation agency for real estate teams, we build and look after the automations, so nobody on your team has to configure the tools.\n• **What it never does:** set a price or a rent, decide on a tenant application, give legal or tax advice, send or change wire instructions, or contact people who have not asked to hear from you.\n• **What shapes it:** the 2024 buyer-agreement rules, consent rules for calls and texts, fair housing law, consumer report rules for tenant screening, MLS data licences, state rules on edited listing photos, and wire fraud.\n• **How it starts:** a free audit of where enquiries and deals wait, which systems hold the data and which steps need a licensed person.',
      ],
    },

    // ========== WHERE THE WORK PILES UP ==========
    {
      type: 'text',
      eyebrow: 'Where the work is',
      tone: 'paper',
      heading: 'Where Work Piles Up in a Real Estate Business',
      content: [
        'Ask a team lead where the day goes and the answer is usually "following up". Looked at closely, the work sits in two streams that run side by side in many businesses: sales, where each deal has a start and an end, and rentals, where the same property and the same people come back month after month.',
        '• **Sales.** An enquiry arrives from a portal, the website, a sign call or a referral, and someone has to respond. The lead is routed to an agent. A showing is booked and confirmed. A written buyer agreement is signed before the tour. Once an offer is accepted, contract dates become deadlines, documents are requested and chased, and the closing is coordinated with the lender, title or escrow and the other agent.\n• **Rentals.** Viewing requests arrive for every vacancy. Applications are collected and screened. Leases are signed and move-in is scheduled. Maintenance requests come in at all hours and need triage, vendors and updates. Renewals and rent changes have notice periods. Owners expect regular statements.',
        'Both streams grow with the number of listings, leads and doors, not with the number of people. Much of the work is moving the same facts from one system to another and reminding someone that something is due. That part automates well. The judgement in the middle, about price, negotiation, a person\'s application or a dispute, is the part it should never touch.',
      ],
      figure: fig(
        'deal-anatomy',
        'Where work piles up in a real estate business. Sales: an enquiry arrives and is answered and logged; the lead is routed by your rules; a showing is booked and confirmed; a written buyer agreement is signed before the tour, with terms set by the agent; and once under contract, deadlines, documents and closing are tracked. Rentals: viewing requests are answered and booked; applications are collected and screened, with a person deciding; leases are signed and move-in scheduled; maintenance requests are triaged and sent to vendors; and renewals and owner statements are prepared on schedule. Prices, rents, offers, tenant decisions and wire instructions stay with licensed people.',
        1269,
        'The two streams real estate work collects in. Automation helps most where the same step repeats for every lead, deal or door.'
      ),
    },

    // ========== WHAT WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'What we automate',
      tone: 'secondary',
      heading: 'What We Automate for Real Estate Businesses',
      subheading:
        'Starting points, not packages. Each one is scoped to your CRM, lead sources and policies during the audit.',
      items: [
        {
          title: 'Enquiry Response and Routing',
          description:
            'Portal, website and call enquiries logged once, answered quickly and routed by area, price band, language or rotation, with a person picking up the conversation.',
          icon: 'MessageSquare',
          link: '/solutions/lead-generation-automation',
        },
        {
          title: 'Showings and Viewings',
          description:
            'Buyers and renters book against real availability, with confirmations, reminders and access instructions sent to everyone involved.',
          icon: 'CalendarCheck',
          link: '/solutions/appointment-booking-automation',
        },
        {
          title: 'Buyer Agreements',
          description:
            'The agreement for the agent to complete sent for signature when a showing is requested, and the tour confirmed only once it is signed.',
          icon: 'FileText',
          link: '/solutions/document-automation',
        },
        {
          title: 'Transaction Checklists',
          description:
            'Contract dates turned into tasks and reminders, missing documents requested and chased, and each milestone signed off by the coordinator.',
          icon: 'GitBranch',
          link: '/products/industry-specific-ai-automation/ai-real-estate-automation',
        },
        {
          title: 'Maintenance Requests',
          description:
            'Requests collected with photos, sorted by urgency, sent to the right vendor and tracked, with tenants and owners kept updated.',
          icon: 'Headphones',
          link: '/solutions/customer-support-automation',
        },
        {
          title: 'Renewals and Owner Reporting',
          description:
            'Renewal and notice dates tracked, letters drafted for review, and owner statements and portfolio reports assembled on schedule.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
      ],
    },

    // ========== BY BUSINESS TYPE ==========
    {
      type: 'grid',
      eyebrow: 'By business type',
      tone: 'paper',
      heading: 'Real Estate Automation Examples by Business Type',
      subheading:
        'What to automate depends on how you earn. These are the patterns we see most often. For one deal step by step, see real estate automation software.',
      columns: ['Business type', 'Where the time goes', 'Automate first', 'Keep with a person'],
      items: [
        {
          title: 'Solo agent or small team',
          columns: [
            'Replying to every lead, booking showings, chasing paperwork',
            'Enquiry logging and replies, showing booking, buyer agreement sending',
            'Advice, pricing, negotiation and every client conversation that matters',
          ],
        },
        {
          title: 'Growing team or brokerage',
          columns: [
            'Lead routing between agents, CRM hygiene, compliance file reviews',
            'Routing rules, CRM updates, missing-document checks before closing',
            'Agent supervision, compliance decisions and disputes',
          ],
        },
        {
          title: 'Transaction coordinators',
          columns: [
            'Tracking dates and documents across many deals at once',
            'Deadline tasks from contract dates, document requests and status updates',
            'Reading the contract, signing off milestones, anything about money',
          ],
        },
        {
          title: 'Residential property managers',
          columns: [
            'Viewing requests, applications, maintenance, renewals',
            'Viewing booking, application completeness checks, maintenance triage',
            'Application decisions, rent setting, notices to quit, disputes',
          ],
        },
        {
          title: 'Short-term and vacation rentals',
          columns: [
            'Guest messages, turnovers, cleaning and access codes',
            'Message templates, turnover scheduling, cleaner and vendor tasks',
            'Refunds, damage claims and guest complaints',
          ],
        },
        {
          title: 'Commercial and investment teams',
          columns: [
            'Deal pipelines, document rooms, investor and tenant reporting',
            'Deal stage updates, document requests, report assembly',
            'Valuations, terms and investor communications',
          ],
        },
        {
          title: 'New-build and development sales',
          columns: [
            'High enquiry volume at launch, reservation paperwork, buyer updates',
            'Enquiry handling, appointment booking, reservation document checklists',
            'Prices, incentives and contract changes',
          ],
        },
      ],
    },

    // ========== THE LINE ==========
    {
      type: 'text',
      eyebrow: 'The line',
      tone: 'ink',
      heading: 'What Automation Should Never Decide in Real Estate',
      content: [
        'Real estate automation goes wrong when it drifts from moving information to making decisions. The line is easy to state and worth writing into every project:',
        '• **Price and terms.** Automation can assemble comparable sales, draft a listing description or prepare a renewal letter. The agent or property manager sets the price, the rent and the terms.\n• **Offers and negotiation.** Automation can track that an offer arrived and remind someone to respond. It does not respond on anyone\'s behalf.\n• **Decisions about people.** Automation can check that a rental application is complete and that a screening report has arrived. A person applies your written criteria and decides, and handles any notice the law requires.\n• **Money movement.** Automation never sends, changes or confirms wire or payment instructions. Those are verified by phone with a known number, by a person.\n• **Advice.** Questions about the law, tax, financing or a contract go to the licensed professional who can answer them.',
        'Everything else, from logging a lead to reminding a buyer that an inspection deadline is tomorrow, is fair game. Most of the hours are there.',
      ],
    },

    // ========== WHAT TO AUTOMATE FIRST ==========
    {
      type: 'text',
      eyebrow: 'Choosing where to start',
      tone: 'paper',
      heading: 'What to Automate First: Follow the Waiting and the Re-Keying',
      content: [
        'The best first project is rarely the most exciting one. It is the step people repeat most, with clear rules, data you already hold and no judgement inside it. Six signals point to it. Score your business against all six; where several land on the same process, start there.',
        'For most sales teams the answer is enquiry response and routing, because leads arrive at all hours and every hour of waiting costs conversations. For property managers it is usually maintenance intake or viewing requests, because volume is high and the questions repeat. If the data behind that step is messy, such as lead sources named five different ways in the CRM, we clean it up first. Automating a messy process just makes the mess faster.',
      ],
      figure: fig(
        'first-automation',
        'Six signals for choosing what to automate first in a real estate business. Leads waiting for a reply suggest immediate logging, acknowledgement and routing. Re-keying lead and deal details into several systems suggests a connection between them. Back-and-forth messages to book showings suggest self-booking against real availability. Chasing documents for each deal suggests automated requests and reminders from a checklist. Repeat tenant and owner questions suggest answers from approved content with a person on hand. Maintenance requests arriving by phone, email and text suggest one intake form with triage and vendor tasks.',
        1201
      ),
    },

    // ========== BUYER AGREEMENTS ==========
    {
      type: 'text',
      eyebrow: 'Since August 2024',
      tone: 'secondary',
      heading: 'Buyer Agreements and Offers of Compensation: What Changed in 2024',
      content: [
        'The practice changes from the National Association of REALTORS® settlement took effect on 17 August 2024. Two of them changed the workflow for every buyer-side agent who is an MLS participant or works with one:',
        '• **A written agreement before touring.** Agents working with buyers must have a written agreement in place before touring a home, in person or live virtually, unless state law requires one even earlier. The agreement must state the agent\'s compensation as an objective amount or rate, not an open-ended range, and the agent cannot receive more from any source than the agreement allows.\n• **No offers of compensation on the MLS.** Listing brokers can still offer compensation to buyer brokers with the seller\'s approval, but not through the MLS.',
        'For automation, the first change matters most. A showing request should trigger the right agreement, filled in by the agent with the agreed terms, and the tour confirmation should wait until it is signed. Automation tracks which buyers have a signed agreement and flags any showing booked without one. It never fills in compensation terms itself: those are negotiated between agent and buyer.',
        'NAR also introduced its Multiple Listing Options for Sellers policy on 25 March 2025, which added a delayed-marketing option with a signed seller disclosure. Where a brokerage uses it, automation can make sure the disclosure is on file before a listing\'s marketing starts. State rules and your MLS\'s own rules can go further, so we confirm both for each project.',
      ],
    },

    // ========== LEADS, CALLS AND TEXTS ==========
    {
      type: 'text',
      eyebrow: 'Leads, calls and texts',
      tone: 'paper',
      heading: 'Speed to Lead Without Breaking Consent Rules',
      content: [
        'Fast replies matter in real estate, and so does how you reach people. The rules on calls and texts are strict, and real estate is a frequent target of complaints. We build around them:',
        '• **Inbound only.** We automate replies to people who contacted you or asked to hear from you. We do not build cold texting, cold calling, scraped lists or bought-lead outreach.\n• **Consent recorded where it is given.** Website and portal forms capture consent for calls and texts in plain words, and the record travels with the lead into the CRM.\n• **AI voices count as artificial voices.** The FCC ruled on 8 February 2024 that AI-generated voices fall under the TCPA\'s rules for artificial or prerecorded voices, so an AI calling agent needs the same prior consent. AI voice agents work best answering calls people make to you.\n• **Opt-outs honoured everywhere.** A "stop" reply or a request by any reasonable means ends messages in every tool, not just the one it arrived in. The FCC\'s consent revocation rules took effect in April 2025 and were amended again in November 2026.\n• **Sending hours and frequency.** Messages respect local time, and follow-up sequences stop when the person replies or books.\n• **Email.** Marketing email carries a working unsubscribe and a postal address, as CAN-SPAM requires, and bulk senders meet the Gmail and Yahoo authentication rules.',
        'In January 2025 a federal appeals court struck down the FCC\'s proposed rule that consent must be given to one seller at a time. That did not loosen the underlying consent rules, and some states have their own. If your leads come from a portal or a lead vendor, the consent belongs to that source, and we check what it covers before any automated message goes out.',
      ],
    },

    // ========== FAIR HOUSING AND SCREENING ==========
    {
      type: 'text',
      eyebrow: 'Fair housing and screening',
      tone: 'ink',
      heading: 'Fair Housing, Tenant Screening and Where AI Needs Care',
      content: [
        'The [Fair Housing Act](https://www.law.cornell.edu/uscode/text/42/3604) bars discrimination in selling, renting and advertising housing because of race, color, religion, sex, disability, familial status or national origin, and many states and cities add more protected groups. Automation does not change any of that. It can make it easier to get wrong at scale, so we design for it:',
        '• **Same answer for everyone.** Chatbots and replies answer from approved content and give every enquirer the same information about availability, price and requirements. They never steer people toward or away from areas.\n• **Ad targeting.** In 2022 the US Department of Justice settled a case with Meta over how its ad delivery system showed housing ads, and Meta changed its system as a result. We do not build housing ad targeting by personal characteristics.\n• **Screening decisions stay with people.** Automation can check that an application is complete and that the screening report has arrived. A person applies your written criteria consistently. In 2024 a class action over an algorithmic tenant screening score, Louis v. SafeRent, settled with the company agreeing to change how its scores are used for applicants with housing vouchers.\n• **Consumer report rules.** When a decision is based even partly on a tenant screening report, including a demand for a co-signer or higher deposit, the Fair Credit Reporting Act requires an adverse action notice naming the screening company and explaining the applicant\'s rights. Automation can make sure the notice is prepared and sent; a person makes the decision behind it.',
        'HUD issued guidance in 2024 on applying the Fair Housing Act to tenant screening and to advertising on digital platforms. It withdrew a set of fair housing guidance documents in 2025, including the advertising guidance. The Act itself and its regulations are unchanged, and so is the risk.',
      ],
    },

    // ========== WIRE FRAUD ==========
    {
      type: 'text',
      eyebrow: 'Wire fraud',
      tone: 'secondary',
      heading: 'Wire Fraud: Why Automation Never Sends Payment Instructions',
      content: [
        'Real estate closings move large sums by wire, which makes them a favourite target for business email compromise: a criminal gets into an email thread, or imitates one, and sends "updated" wiring instructions just before closing. The FBI\'s 2024 Internet Crime Report recorded about $174 million in reported losses from real estate fraud that year, and business email compromise as one of the costliest crimes overall.',
        'Automation can make this worse if it is careless, for example by sending deal updates with payment details, or by trusting an email that says the instructions have changed. Our rules:',
        '• **No payment instructions in automated messages.** Clients get one standing warning early on: we will never send wiring instructions by email or text, and any change must be confirmed by phone with a number they already have.\n• **Changes go to a person.** Any message mentioning new bank details is flagged and routed to a person, never acted on.\n• **Least access.** Each automation sees only the fields it needs, and connections use their own accounts with logs.',
        'Title, escrow and closing attorneys own the instructions themselves. Automation supports their process; it does not replace it.',
      ],
    },

    // ========== LISTING DATA AND PHOTOS ==========
    {
      type: 'text',
      eyebrow: 'Listings and data',
      tone: 'paper',
      heading: 'Listing Data, MLS Rules and AI-Edited Photos',
      content: [
        'Listing data comes with licence terms, and AI makes it easy to break them without noticing:',
        '• **MLS data feeds.** MLSs deliver data through the RESO Web API, which replaced the older RETS standard. What you may display, where and how often it must be refreshed are set by your MLS\'s licence and IDX rules, not by the API. We build within the feed you are licensed for and keep private fields, such as agent-only remarks, out of anything public.\n• **AI listing descriptions.** Drafts from your listing data save time, but an agent checks every claim before it is published. AI is good at adding features a property does not have.\n• **Edited photos.** California\'s AB 723, in force from 1 January 2026, requires agents to disclose digitally altered listing photos, such as virtual staging, and to give access to the unaltered images. Where we automate listing publishing, the disclosure and the link to the originals are part of the checklist.\n• **Clear Cooperation.** Under NAR\'s Clear Cooperation Policy, a publicly marketed listing must be submitted to the MLS within one business day. Automation that publishes listings to websites or social media follows the same rule.',
      ],
    },

    // ========== RENTALS ==========
    {
      type: 'text',
      eyebrow: 'Property management',
      tone: 'secondary',
      heading: 'Property Management Automation: Applications, Maintenance and Renewals',
      content: [
        'Property management is where real estate automation pays back most steadily, because the same work comes round every month. Three areas matter most:',
        '• **Applications.** One application link per vacancy, completeness checks, document requests, screening ordered with the applicant\'s authorisation, and a queue for the person who decides. Every applicant is assessed against the same written criteria, and the decision and any adverse action notice are logged.\n• **Maintenance.** One intake form collects the problem, photos, access details and urgency. Emergencies such as no heat, a gas smell or flooding go straight to a person by phone, never into a queue. Routine requests become vendor work orders, with updates to the tenant and owner and the invoice matched when the job is done.\n• **Renewals and notices.** Lease end dates and local notice periods drive reminders well ahead of time. Renewal letters and rent change notices are drafted for review, because the rules on notice length, rent increases and wording vary by state and city.',
        'Most property managers run on a property management platform such as AppFolio, Buildium, Yardi or Rent Manager. We connect to what you use, where it offers an API or integration, confirmed during discovery, and we do not replace it.',
      ],
    },

    // ========== UK ==========
    {
      type: 'text',
      eyebrow: 'Outside the United States',
      tone: 'paper',
      heading: 'Real Estate Automation in the UK',
      content: [
        'The same design works in the UK, with different rules:',
        '• **Material information.** National Trading Standards guidance, completed on 30 November 2023, sets out the material information property listings should include, from council tax band or rent and tenure to utilities, parking and flood risk. Automation can check that listings have every required field before they go live.\n• **Renters\' Rights Act 2025.** In England, the main reforms began on 1 May 2026: fixed-term tenancies became periodic, section 21 "no fault" evictions ended for new notices, and adverts must state an asking rent with no bidding above it. Templates, reminders and listing checks need updating to match.\n• **Data and marketing.** UK GDPR applies to tenant and buyer data, and the Privacy and Electronic Communications Regulations govern marketing texts and emails.',
        'As in the US, a person approves each consequential step, and the agent remains responsible for the work.',
      ],
    },

    // ========== TOOLS ==========
    {
      type: 'grid',
      eyebrow: 'Your systems',
      tone: 'secondary',
      heading: 'Real Estate Automation Tools: What Each Is Good For',
      subheading:
        'We build on the tools you already run. Connections depend on what each system offers, confirmed during discovery.',
      columns: ['Tool', 'Good for', 'Watch out for'],
      items: [
        {
          title: 'Real estate CRMs (Follow Up Boss and similar)',
          columns: [
            'Lead intake from portals, routing, action plans and agent tasks',
            'New leads should come in through the lead event route so built-in automations fire; webhooks need owner access',
          ],
        },
        {
          title: 'General CRMs (HubSpot, Salesforce)',
          columns: [
            'Larger brokerages with custom pipelines, reporting and other teams on the same system',
            'Real estate fields and deal stages have to be designed; workflow limits depend on the plan',
          ],
        },
        {
          title: 'All-in-one platforms (GoHighLevel)',
          columns: [
            'Small teams wanting CRM, texting, calendars and forms in one place',
            'US texting needs A2P 10DLC registration; templates copied between accounts need care',
          ],
        },
        {
          title: 'Property management platforms',
          columns: [
            'The system of record for units, tenants, leases, maintenance and owner accounting',
            'API access varies by product and plan; some actions are only possible inside the platform',
          ],
        },
        {
          title: 'Transaction and e-signature tools',
          columns: [
            'Agreements, disclosures and compliance file review',
            'Templates must match your state forms and brokerage policy; agents complete the terms',
          ],
        },
        {
          title: 'Zapier, Make and n8n',
          columns: [
            'Joining tools that have no direct connection, and routing documents and notifications',
            'Every connection is another place data lives; keep access tight and log each run',
          ],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'paper',
      heading: 'Example: A Brokerage With a Rental Division Fixing Enquiries and Maintenance',
      content: [
        'An illustration, not a client case. A brokerage of 20 agents also manages a few hundred rental homes. Sales leads arrive from portals, the website and sign calls, and land in three inboxes. Agents claim leads in a group chat, so some get two replies and some get none. Showings are booked by text, and buyer agreements are sometimes signed at the door. On the rental side, maintenance requests arrive by phone, email and text, and the office manager keeps a spreadsheet of open jobs.',
        '• **Audit.** Nobody could say how many leads went unanswered last month, and maintenance jobs had no single list of what was open.\n• **Fix the data.** Lead sources, areas and agent rosters are cleaned up in the CRM, and consent wording is added to every form.\n• **Enquiries.** Every source flows into the CRM through its proper route. Leads get an immediate acknowledgement and are routed by area and rotation, with escalation if the agent does not respond.\n• **Showings.** Buyers book against the agent\'s availability. The booking triggers the buyer agreement for the agent to complete, and the tour is confirmed once it is signed.\n• **Maintenance.** One form for tenants, with emergency instructions at the top. Requests are sorted by urgency, routine jobs become work orders in the property management platform, and tenants and owners get updates.\n• **Launch.** Maintenance goes first, because it has the clearest rules. Sales follows once the routing rules have been tested with the team.',
        'The agents still advise, price and negotiate, and the property manager still decides who rents and how disputes are handled. What changes is that every lead gets a reply and an owner, no tour happens without a signed agreement, and every maintenance job is on one list.',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'How We Automate Real Estate Work: Six Phases, Each With a Gate',
      content: [
        'Every project follows the same six phases. Each one ends with a gate you sign off before the next begins. Nothing messages a real lead, buyer or tenant until consent, wording and routing are approved, and timelines are agreed in the proposal.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a real estate automation project with the gate after each: discovery maps lead sources, systems, deal and rental steps and the decisions that need a licensed person (gate: first process agreed); design sets data flow, routing, consent, message wording and approvals (gate: the broker or manager approves); build works in your accounts with test leads and test units (gate: runs on test cases); testing covers past deals, edge cases, opt-outs and failures (gate: agents and staff sign off); launch starts with one team, office or property group alongside the old process (gate: named owner and alerts on); and monitoring tracks response times, errors, opt-outs and running costs.',
        1127
      ),
    },

    // ========== MISTAKES ==========
    {
      type: 'text',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three Real Estate Automation Mistakes That Cost Trust',
      content: [
        'Most real estate automation problems we see come from three habits. Each is easy to avoid at the start and expensive to fix once clients or regulators notice.',
      ],
      figure: fig(
        'failure-modes',
        'Three common real estate automation mistakes: texting every lead in the database, including bought or old leads without consent, avoided by messaging only people who asked to hear from you, recording consent at the source and honouring every opt-out across all tools; letting a chatbot answer differently depending on who asks, or steer people toward areas, avoided by answering everyone from the same approved content and routing anything about suitability to an agent; and putting payment details in automated deal updates, avoided by never sending wiring instructions automatically and routing any message about changed bank details to a person.',
        944
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Real Estate Automation Costs',
      content: [
        'We do not publish fixed prices, because one team needs a single lead-routing workflow and another needs enquiries, showings, transaction checklists and maintenance across several offices. Every proposal ties the fee to concrete deliverables: the audit, the design, the build, testing, launch and any support after launch.',
        'What moves the cost:',
        '• **Lead sources and systems.** A CRM and property management platform with usable APIs are simpler than inboxes, spreadsheets and portal emails.\n• **Number of teams, offices and property types.** Each has its own routing, templates and rules.\n• **Messaging.** Texting brings registration, consent records and usage costs; voice agents bring call costs.\n• **AI steps.** Answering questions and drafting messages add review steps and model costs.\n• **Support after launch.** Monitoring and changes as rules, forms and systems change.',
        'Running costs depend on your tools: CRM and platform plans, e-signature, phone and text usage and AI model usage. Most real estate CRMs charge per user. We estimate running costs as part of the design. The simplest way to find out is the [free automation audit](/free-automation-audit).',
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
        '• **You want cold outreach.** We do not build cold texting, cold calling, scraped lists or bought-lead campaigns.\n• **You want AI to price homes or decide on tenants.** Valuations, rents and application decisions stay with licensed people.\n• **You need a CRM or property management platform chosen or migrated.** We connect to your systems; we do not replace them.\n• **You need a website, IDX search or portal built.** We connect to them, but building them is specialist work.\n• **You want to automate payments or wire instructions.** We build reminders and reports around money, not the money movement.',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'paper',
      heading: 'Related Real Estate Products, Solutions and Services',
      content: [
        '• **For one deal step by step:** [real estate automation software](/products/industry-specific-ai-automation/ai-real-estate-automation) and [industry-specific AI solutions](/products/industry-specific-ai-automation).\n• **Leads and clients:** [lead generation automation](/solutions/lead-generation-automation), [appointment booking automation](/solutions/appointment-booking-automation), [AI chatbots](/solutions/ai-chatbots), [AI voice agents](/solutions/ai-voice-agents) and [CRM automation](/solutions/crm-automation).\n• **Documents, service and reporting:** [document automation](/solutions/document-automation), [customer support automation](/solutions/customer-support-automation) and [reporting automation](/solutions/reporting-automation).\n• **Platforms:** [HubSpot automation services](/platforms/hubspot-automation-services), [GoHighLevel automation services](/platforms/gohighlevel-automation-services) and [Zapier automation services](/platforms/zapier-automation-services).\n• **Planning:** [data and integration services](/services/data-and-integration) and [AI strategy and advisory](/services/ai-strategy-advisory) for AI policy and governance.\n• **Guides and examples:** [finding where inbound leads go unanswered](/blog/inbound-lead-funnel-audit), and our [AI receptionist reference build](/case-studies/ai-receptionist-lead-response-automation), which shows how missed calls are answered and booked for a service business.',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Automation for Real Estate FAQs',
      items: [
        {
          title: 'What is AI automation for real estate?',
          description:
            'It is the use of rules and AI to handle repeatable work in a real estate business: logging and answering enquiries, routing leads, booking showings, sending buyer agreements, tracking contract deadlines and documents, handling rental applications and maintenance requests, and preparing renewals and owner reports. Rules do the exact work, AI reads and drafts, and licensed people make every decision.',
        },
        {
          title: 'What should a real estate business automate first?',
          description:
            'Usually the step people repeat most, with clear rules, existing data and no judgement inside it. For sales teams that is often enquiry response and routing. For property managers it is often maintenance intake or viewing requests. If the data behind the step is messy, such as lead sources named differently in the CRM, it is cleaned up first.',
        },
        {
          title: 'Will automation replace real estate agents?',
          description:
            'No. Automation takes over the logging, chasing, booking and reminding. Agents still advise clients, price homes, negotiate offers and handle every conversation that needs judgement. The aim is for agents to spend more of their day with clients who are ready to move, and less of it copying details between systems.',
        },
        {
          title: 'How does automation handle written buyer agreements?',
          description:
            'Since 17 August 2024, agents working with buyers need a written agreement before touring a home, unless state law requires one earlier. Automation can send the agreement when a showing is requested, hold the tour confirmation until it is signed and flag showings booked without one. The agent completes the compensation terms; automation never fills them in.',
        },
        {
          title: 'Can we text and call every lead automatically?',
          description:
            'Only people who asked to hear from you, with consent recorded. The FCC treats AI-generated voices as artificial voices, so AI calls need prior consent too. Opt-outs must be honoured across every tool. We build replies to inbound enquiries and follow-up for people who opted in, and we do not build cold texting or calling.',
        },
        {
          title: 'Is AI tenant screening allowed?',
          description:
            'Screening itself is legal, but the Fair Housing Act and the Fair Credit Reporting Act still apply, and algorithmic screening scores have been challenged in court. We automate the process around screening: completeness checks, ordering reports with authorisation, queues and adverse action notices. A person applies your written criteria and makes every decision.',
        },
        {
          title: 'How do you avoid fair housing problems with chatbots and ads?',
          description:
            'Chatbots answer every enquirer from the same approved content about availability, price and requirements, and never steer people toward or away from areas. Anything about whether a property suits someone goes to an agent. We do not build housing ad targeting by personal characteristics, and message templates are reviewed before launch.',
        },
        {
          title: 'How do you protect clients from wire fraud?',
          description:
            'Automation never sends, changes or confirms wiring or payment instructions. Clients get a standing warning that instructions will never arrive by email or text and that any change must be confirmed by phone with a known number. Any message mentioning new bank details is flagged and routed to a person instead of being acted on.',
        },
        {
          title: 'Can AI write listing descriptions?',
          description:
            'It can draft them from your listing data, and an agent checks every claim before publishing, because AI can add features a property does not have. Listing data must stay within your MLS licence and IDX rules. In California, digitally altered listing photos must be disclosed from 1 January 2026, so that disclosure becomes part of the publishing checklist.',
        },
        {
          title: 'Do you work with property management companies?',
          description:
            'Yes. Common projects are viewing booking, application completeness checks and queues, maintenance intake and triage with vendor work orders, renewal and notice reminders, and owner statements. Emergencies go straight to a person by phone. We connect to your property management platform where it offers an API or integration, confirmed during discovery.',
        },
        {
          title: 'How much does real estate automation cost?',
          description:
            'It depends on your lead sources and systems, the number of teams, offices and property types, any texting or voice, AI steps and the support you want after launch. We do not publish fixed prices; the free automation audit ends with a scoped proposal if there is a fit. You pay your own CRM, platform, phone, text and AI costs directly.',
        },
        {
          title: 'Do you work with real estate businesses outside the US?',
          description:
            'Yes, within local rules. In the UK, Trading Standards guidance sets out the material information listings should include, the Renters\' Rights Act changed tenancies and rental adverts in England from 1 May 2026, and UK GDPR and PECR cover data and marketing messages. The same design applies: a person approves each consequential step.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Where Your Leads and Deals Wait the Longest',
      subheading:
        'Book a free automation audit. We look at your enquiries, showings, agreements, transactions and rentals, then tell you what to automate first, what to fix before automating, which consent and fair housing points to check and what it will cost to run. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
