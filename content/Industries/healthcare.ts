// content/Industries/healthcare.ts
// Industry page: /industries/ai-automation-for-healthcare (route app/industries/[slug]/page.tsx, pillar template).
// Primary keyword: "AI automation for healthcare", with "ai automation healthcare", "healthcare automation",
// "healthcare administrative automation", "AI for healthcare administration", "healthcare revenue cycle automation"
// and "AI for healthcare organizations". The product child /products/industry-specific-ai-automation/ai-healthcare-automation
// owns "medical practice automation", "AI healthcare automation", "clinic AI automation" and "GP practice workflow
// automation": it is the front-desk, practice-level page. This page is the sector view: where admin work piles up
// across healthcare organisations, the line between admin and clinical work, prior authorization and records
// requests, the rules that shape automation (HIPAA, CMS, state AI laws, TCPA) and vendor agreements. Link to the
// product child, do not target its terms. The /solutions/*/for-healthcare pages are noindexed.
// See content/seo-content/healthcare-industry-seo/05.
// Source package: content/seo-content/healthcare-industry-seo/. Diagrams: scripts/content-images/pages/healthcare-industry.mjs
// Scope rules shared with the product pages: administrative and operational work only. The automation does not
// diagnose, triage, advise on care, decide coverage or medical necessity, or answer clinical questions; those go
// to staff and clinicians. Compliance phrasing only: we design with privacy in mind; formal compliance such as HIPAA
// is a shared responsibility that depends on your setup, agreements and processes. Never "HIPAA-compliant" or any
// certification claim. EHR and practice systems connect only where they offer an API or integration, confirmed
// during discovery; no named EHR is promised as standard.
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results,
// partner status or certifications. Laws and platform facts are dated and sourced in file 06; re-check them.
import { ServiceContent } from '../type';

const IMG = '/images/industries/ai-automation-for-healthcare';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const healthcare: ServiceContent = {
  slug: 'healthcare',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'AI Automation for Healthcare Organizations | Clickmasters',
  metaDescription:
    'AI automation for healthcare: where admin work piles up, what to automate first, where the clinical line sits, and the HIPAA, CMS and state rules.',
  keywords:
    'ai automation for healthcare, ai automation healthcare, healthcare automation, healthcare administrative automation, ai for healthcare administration, healthcare revenue cycle automation, prior authorization automation, ai for healthcare organizations',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Automation for Healthcare: What to Automate First, and the Limits',
      subheading:
        'Behind every visit sits a stack of administrative work: referrals to log, intake to chase, coverage to check, authorizations to prepare, claims to follow up and records requests to answer. Most of it repeats, much of it is done by phone and fax, and all of it touches sensitive data. We help healthcare organizations find where that work piles up, automate the administrative steps, and keep every clinical and coverage decision with qualified people.',
      stats: [
        { label: 'FRONT OFFICE', value: 'Referrals, intake and reminders handled in order' },
        { label: 'BACK OFFICE', value: 'Authorizations, claims and records requests tracked' },
        { label: 'THE LINE', value: 'No diagnosis, triage or coverage decisions' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See Medical Practice Automation', link: '/products/industry-specific-ai-automation/ai-healthcare-automation' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Automation for Healthcare at a Glance',
      content: [
        '• **What it covers:** the administrative work around care: referrals, intake, scheduling and reminders, eligibility preparation, prior authorization packets, claim and denial follow-up, records requests and reporting.\n• **Who it suits:** practices, clinic groups, specialty and therapy providers, billing teams and digital health companies whose staff spend their days on phones, portals, faxes and re-keying.\n• **What it never does:** diagnose, triage symptoms, advise patients on care, or decide medical necessity or coverage. Those stay with clinicians and authorized staff.\n• **What shapes it:** HIPAA and your vendor agreements, CMS prior authorization rules, state laws on AI in patient communications, and the rules on calls and texts to patients.\n• **How it starts:** a free audit of where staff time goes, which systems hold the data and what each workflow truly needs to see.',
      ],
    },

    // ========== WHERE THE WORK PILES UP ==========
    {
      type: 'text',
      eyebrow: 'Where the work is',
      tone: 'paper',
      heading: 'Where Administrative Work Piles Up in Healthcare',
      content: [
        'Ask a practice manager where the time goes and the answer is usually "the phones" or "the paperwork". Looked at closely, the work sits in two places: along the patient journey, and in the back office that pays for it.',
        '• **Along the patient journey.** A referral arrives by fax or portal and someone logs it. The patient is called to book, sent intake forms and chased when they are not returned. Coverage details are checked before the visit. Reminders go out, and someone calls the patients who do not confirm. After the visit come follow-up instructions, results notices and the next booking.\n• **In the back office.** Some services need prior authorization, which means gathering notes, forms and codes into a packet and tracking it with the payer. Claims are submitted, checked, denied, corrected and appealed. Patients ask for copies of their records, which have legal deadlines. Managers want to know how many referrals are waiting, how many visits were missed and which claims are stuck. Our guide to [closed-loop referral management](/blog/patient-referral-management-automation) follows one referral through all of these steps.',
        'The common thread is that this work grows with patient volume, not with the number of people available to do it, and much of it is copying information from one place to another. That is the part automation handles well. The judgement calls in the middle, about care, coverage and anything sensitive, are the part it should never touch.',
      ],
      figure: fig(
        'admin-anatomy',
        'Where administrative work piles up in healthcare. Along the patient journey: a referral arrives and is logged; the patient is booked; intake forms are sent and chased; coverage is checked before the visit; and reminders and follow-ups go out. In the back office: prior authorization packets are prepared and tracked; claims are submitted and checked; denials are sorted and worked; records requests are answered within legal deadlines; and reports show what is waiting. Diagnosis, triage, care advice and coverage decisions stay with clinicians and authorized staff.',
        1269,
        'The two places healthcare admin work collects. Automation helps most where the same step repeats for every patient.'
      ),
    },

    // ========== WHAT WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'What we automate',
      tone: 'secondary',
      heading: 'What We Automate for Healthcare Organizations',
      subheading:
        'Starting points, not packages. Each one is scoped to your systems, your payers and your policies during the audit.',
      items: [
        {
          title: 'Referral and Document Intake',
          description:
            'Faxes, scanned referrals and uploaded forms read, labelled and queued to the right patient and team, with staff confirming before anything is filed.',
          icon: 'FileText',
          link: '/solutions/document-automation',
        },
        {
          title: 'Scheduling and Reminders',
          description:
            'Booking requests, confirmations, reminders and rebooking for missed visits, within the rules on calls and texts to patients.',
          icon: 'CalendarCheck',
          link: '/solutions/appointment-booking-automation',
        },
        {
          title: 'Eligibility Preparation',
          description:
            'Coverage details collected at intake and checked for gaps before the visit, so staff verify problems early instead of after a denial.',
          icon: 'UserCheck',
        },
        {
          title: 'Prior Authorization Packets',
          description:
            'Required forms, notes and codes gathered into one packet for staff to review and submit, with status tracked and deadlines flagged.',
          icon: 'Layers',
        },
        {
          title: 'Claims and Denial Queues',
          description:
            'Claim status collected where access allows, and denials sorted by reason and routed to the right person with the documents likely needed.',
          icon: 'Receipt',
        },
        {
          title: 'Records Requests and Reporting',
          description:
            'Access requests logged with their legal due dates, and reports on referrals waiting, missed visits and stuck claims built from your own data.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
      ],
    },

    // ========== BY ORGANIZATION ==========
    {
      type: 'grid',
      eyebrow: 'By organization',
      tone: 'paper',
      heading: 'Healthcare Automation Examples by Type of Organization',
      subheading:
        'What to automate depends on how the organization runs today. These are the patterns we see most often. For front-desk workflows in a single practice, see medical practice automation.',
      columns: ['Organization', 'Where the time goes', 'Automate first', 'Keep with a person'],
      items: [
        {
          title: 'Primary care and family practices',
          columns: [
            'Phones, same-day rebooking, annual recalls and results notices',
            'Booking requests, reminders and recall lists from the schedule',
            'Clinical questions, results that need a conversation, urgent symptoms',
          ],
        },
        {
          title: 'Specialty clinics',
          columns: [
            'Referrals by fax, missing documents, prior authorization for procedures',
            'Referral intake, document checklists and authorization packets',
            'Medical necessity, peer-to-peer reviews and scheduling of complex cases',
          ],
        },
        {
          title: 'Dental, vision and therapy providers',
          columns: [
            'Recurring visits, plan-of-care follow-up and insurance details',
            'Visit series booking, attendance follow-up and benefit detail collection',
            'Treatment plans, progress decisions and payment disputes',
          ],
        },
        {
          title: 'Behavioral health',
          columns: [
            'Intake paperwork, waitlists and sensitive scheduling',
            'Intake forms, waitlist updates and reminders with minimal detail',
            'Every therapeutic conversation; AI does not deliver therapy',
          ],
        },
        {
          title: 'Multi-location groups',
          columns: [
            'Different processes at each site and no shared view of the backlog',
            'One intake and referral process across sites, and central reporting',
            'Staffing decisions and site-specific clinical protocols',
          ],
        },
        {
          title: 'Billing and revenue cycle teams',
          columns: [
            'Claim status calls, denial follow-up and patient balance questions',
            'Status collection, denial queues by reason, balance reminders',
            'Coding decisions, appeals strategy and payment plans',
          ],
        },
      ],
    },

    // ========== THE LINE ==========
    {
      type: 'text',
      eyebrow: 'The line',
      tone: 'ink',
      heading: 'Where the Line Sits Between Admin Automation and Clinical Decisions',
      content: [
        'Every healthcare automation project starts by drawing one line: which steps are administrative, and which involve clinical judgement or a coverage decision. Our work stays on the administrative side. A workflow can collect documents, check that a form is complete, chase a missing signature, prepare a packet or list which claims have been waiting too long. It does not diagnose, triage symptoms, recommend treatment, decide what a payer should cover or answer clinical questions. When a patient message contains anything clinical, it goes to a person.',
        'This is not only good practice. The rules are moving the same way:',
        '• **California AB 3030** (in force since 1 January 2025) requires health facilities, clinics and physician offices that use generative AI to write patient communications about clinical information to say so, and to tell the patient how to reach a person. Messages a licensed provider reads and reviews before they are sent are exempt.\n• **Texas SB 1188** (in force since 1 September 2025) allows practitioners to use AI for diagnostic purposes only within their licence, requires them to review records created with AI, and requires them to disclose that use to patients.\n• **Illinois HB 1806** (signed in August 2025) bars AI from providing therapy or making therapeutic decisions, while allowing it for administrative support such as scheduling and billing.\n• **The FDA** updated its guidance on clinical decision support software in January 2026. Software that supports clinical decisions can be a regulated medical device unless it meets the guidance criteria. We do not build that kind of software.',
        'Drawing the line early also makes the automation simpler and safer. Administrative steps have clear rules, clear owners and outcomes you can check. That is what makes them worth automating.',
      ],
    },

    // ========== WHAT TO AUTOMATE FIRST ==========
    {
      type: 'text',
      eyebrow: 'Choosing where to start',
      tone: 'paper',
      heading: 'What to Automate First: Follow the Re-Keying and the Chasing',
      content: [
        'The best first automation in a healthcare organization is rarely the most ambitious one. It is the step staff repeat most often, with clear rules, data that already exists, and no clinical judgement inside it. We look for six signals in the audit.',
        '• **Re-keying.** If staff type the same patient, referral or insurance details into two or three systems, a connection usually comes first.\n• **Chasing.** If people spend hours calling patients for forms, or payers for status, automated requests and status collection free that time.\n• **Fax and paper intake.** If referrals and records arrive by fax and someone sorts them by hand, document reading with staff confirmation is often the quickest win.\n• **Deadlines tracked from memory.** Records requests, authorization expiry dates and appeal windows tracked in someone\'s head are a risk, not just a cost.\n• **Unanswered calls.** If calls about booking and directions go to voicemail when the front desk is busy, administrative call handling can help, with anything clinical routed to staff.\n• **Missing reports.** If nobody can say how many referrals are waiting or which claims are stuck, reporting from your own systems shows where to go next.',
        'Where several signals point to the same process, that is where we start. If the data is not ready, for example referrals that are logged in three different ways, we fix that first. Automation built on messy data only spreads the mess faster.',
      ],
      figure: fig(
        'first-automation',
        'Six signals for choosing what to automate first in a healthcare organization. Re-keying the same details into several systems suggests a connection between them. Chasing patients for forms or payers for status suggests automated requests and status collection. Fax and paper intake suggests document reading with staff confirmation. Deadlines tracked from memory, such as records requests and authorization expiry dates, suggest tracked due dates and alerts. Unanswered administrative calls suggest call handling that routes anything clinical to staff. Missing reports suggest reporting built from your own systems.',
        1269,
        'Score your organization against these six. Where several point to the same process, start there.'
      ),
    },

    // ========== PRIOR AUTH AND REVENUE CYCLE ==========
    {
      type: 'text',
      eyebrow: 'Prior authorization and claims',
      tone: 'secondary',
      heading: 'Prior Authorization and Revenue Cycle Automation: Preparing the Work, Not Making the Decision',
      content: [
        'Prior authorization is where administrative work and payer rules meet most painfully. Staff gather clinical notes, forms and codes, submit them through a portal, fax or phone line, then track the request until a decision arrives. The rules on the payer side are changing. Under the CMS Interoperability and Prior Authorization final rule (CMS-0057-F, January 2024), Medicare Advantage organizations, state Medicaid and CHIP programs and some other payers must send decisions within 72 hours for expedited requests and seven calendar days for standard requests from January 2026, and must give a specific reason when they deny. Their Prior Authorization APIs are due from January 2027. The rule does not cover every plan, so many requests will still run through portals and fax for some time.',
        'Automation helps on the provider side without touching the decision:',
        '• **Know when it is needed.** Orders are checked against each payer\'s list of services that need authorization, and staff see the flag before the visit is booked.\n• **Build the packet.** Required forms, notes and codes are gathered into one packet for staff to review. AI can summarize long documents for the reviewer, but a clinician or authorized staff member decides what is sent and whether it supports the request.\n• **Track it.** Each request has a status, a due date and an owner. Requests that pass the expected decision time are flagged instead of being found weeks later.\n• **Work the denials.** Denials are sorted by reason, matched to the documents likely needed, and routed to the right person for correction or appeal.',
        'The same approach runs through the rest of the revenue cycle: eligibility gaps flagged before the visit, claim status collected where payer portals or clearinghouse reports allow, and patient balance reminders sent with a clear route to a person for disputes. Coding decisions and appeals strategy stay with your billing team.',
      ],
    },

    // ========== RECORDS REQUESTS AND DATA SHARING ==========
    {
      type: 'text',
      eyebrow: 'Records and data sharing',
      tone: 'paper',
      heading: 'Records Requests, Information Sharing and EHR Connections',
      content: [
        'Records requests are a good example of a deadline that automation keeps reliably. Under HIPAA, a covered entity must act on a patient\'s request for access to their records within 30 calendar days, with one extension of up to 30 more days if the patient is told the reason and the new date. HHS calls 30 days an outer limit and encourages faster responses. A workflow can log each request, verify identity through your normal process, set the due date, assign an owner and warn before the deadline. Staff still decide what is released.',
        'Information sharing has its own rules. The 21st Century Cures Act prohibits information blocking, and since a 2024 HHS rule, healthcare providers found to have committed it can face disincentives in Medicare programs. Automation should make sharing easier, not create new places where requests get stuck.',
        'The good news for automation is that EHR data is more reachable than it used to be. Certified EHR developers had to provide standardized FHIR-based APIs for patient and population data by 31 December 2022. In practice, what your EHR exposes, what it charges and what your contract allows still varies, so we confirm every connection during discovery. Where there is no usable API, we look at secure exports, interfaces your vendor offers, or document-based steps with staff confirmation. For connecting systems in general, see [data and integration services](/services/data-and-integration).',
      ],
    },

    // ========== HIPAA AND VENDORS ==========
    {
      type: 'text',
      eyebrow: 'HIPAA, vendors and tracking',
      tone: 'ink',
      heading: 'HIPAA, Business Associate Agreements and the Tools in the Middle',
      content: [
        'Healthcare automation passes patient information through tools: automation platforms, AI models, phone and text providers, form builders. Under HIPAA, a vendor that creates, receives, keeps or sends protected health information for a covered entity is generally a business associate and needs a business associate agreement (BAA). That one rule decides a lot of the design.',
        '• **Not every tool signs a BAA.** Zapier, for example, [says it does not sign BAAs](https://zapier.com/blog/is-zapier-hipaa-compliant/), so protected health information should be kept out of Zapier workflows entirely. Other platforms offer a BAA only on certain plans or products. We check each tool\'s current position before it touches patient data.\n• **AI models need the right setup.** OpenAI, for example, offers a BAA for its API, but HIPAA use depends on the account being set up with zero data retention or modified abuse monitoring, and only listed features are eligible. Other model providers have their own terms.\n• **Self-hosting is an option.** Tools such as [n8n](/platforms/n8n-automation-services) can run on servers you control, which keeps patient data inside your environment. That brings its own duties: patching, backups and access control.\n• **Minimum necessary.** Each workflow sees only the fields it needs. An internal alert can say "referral waiting for Dr Lee" without the diagnosis.\n• **Tracking on your website.** HHS guidance on online tracking technologies was partly vacated by a federal court in June 2024, for public pages that need no login. The rest of the guidance remains, so tracking on patient portals and pages behind a login still needs care.',
        'A few other rules are worth knowing. Since 29 July 2024, the FTC\'s Health Breach Notification Rule clearly covers health apps and connected devices that are not covered by HIPAA. Organizations holding substance use disorder treatment records had to comply with the updated 42 CFR Part 2 rule by 16 February 2026. And HHS proposed a major update to the HIPAA Security Rule in January 2025; as of December 2026 it has not been finalized, so the current rule still applies.',
        'We design with privacy in mind; formal compliance such as HIPAA is a shared responsibility that depends on your setup, agreements and processes, and is confirmed for your organization with your own compliance lead or advisers. We do not give legal advice.',
      ],
    },

    // ========== PATIENT MESSAGES ==========
    {
      type: 'text',
      eyebrow: 'Calls and texts to patients',
      tone: 'secondary',
      heading: 'Reminders, Calls and Texts to Patients Within the Rules',
      content: [
        'Reminders are often the first thing a healthcare organization automates, and they come with their own rules in the United States.',
        '• **The healthcare exemption.** Under the Telephone Consumer Protection Act, the FCC exempts certain healthcare calls and texts to mobile numbers from prior express consent, under conditions. They include appointment and exam confirmations and reminders, wellness checkups, pre-registration and pre-operative instructions, lab results and similar care messages. The messages must be free to the patient, go only to the number the patient provided, name the provider, be limited in how often they are sent, and honor opt-outs. Billing, account and marketing messages are not covered.\n• **Opt-outs.** A patient who replies STOP stops getting the messages. The workflow records it and staff can see it.\n• **Minimum detail.** A reminder says when and where, not why. Sensitive services, such as behavioral health or reproductive care, need extra care with wording.\n• **AI-written messages.** Where generative AI drafts patient messages about clinical information, California\'s AB 3030 disclaimer rules apply unless a licensed provider reviews the message first. Our default is that AI drafts are reviewed before they are sent.',
        'For calls, an AI voice agent can handle booking, directions and opening hours when the front desk is busy, and transfer anything clinical or urgent to a person. See [AI voice agents](/solutions/ai-voice-agents) for how that works, and [appointment booking automation](/solutions/appointment-booking-automation) for scheduling. For the full reminder workflow, from the patient’s reply to a refilled slot, read our guide to [reducing healthcare appointment no-shows](/blog/healthcare-appointment-no-show-reduction).',
      ],
    },

    // ========== AI IN CLINICAL NOTES ==========
    {
      type: 'text',
      eyebrow: 'What the evidence says',
      tone: 'paper',
      heading: 'What the Evidence Says About AI in Healthcare Paperwork',
      content: [
        'Much of the excitement about AI in healthcare is about clinical documentation: tools that listen to a visit and draft the note. These are clinical tools, chosen and governed by clinicians, and we do not build them. But the best evidence so far is a useful guide to what AI can and cannot do with healthcare paperwork in general.',
        'In a randomized trial published in NEJM AI in December 2025, 238 outpatient physicians in 14 specialties were assigned to one of two AI scribe tools or to usual care. One tool reduced time spent writing notes by close to 10% compared with usual care. Both showed possible improvements in burnout measures, which the authors said need confirming in larger trials, and the authors noted occasional inaccuracies that need ongoing vigilance.',
        'The lesson for administrative automation is the same: AI is good at reading, sorting and drafting, the gains are real but modest, and a person checks the output before it matters. That is how we design every AI step. Where a rule can do the job exactly, such as a due date, a routing decision or a status check, we use a rule instead of AI.',
      ],
    },

    // ========== OUTSIDE THE US ==========
    {
      type: 'text',
      eyebrow: 'Outside the United States',
      tone: 'secondary',
      heading: 'Healthcare Automation in the UK and EU',
      content: [
        'Under UK and EU data protection law, health data is special category data. Processing it needs a lawful basis and an additional condition under Article 9, and a data protection impact assessment is usually expected for new processing at scale. Patient data should stay with processors under contract, and international transfers need their own safeguards.',
        'Under the EU AI Act, AI that is part of a regulated medical device counts as high-risk. Following the 2026 amendments in Regulation (EU) 2026/1744, those obligations apply from 2 August 2028. Administrative automation that makes no clinical decisions is generally outside that category, but the transparency rules for AI that talks to people still apply, and organizations using AI must take measures to support their staff\'s AI literacy.',
        'Organizations that work with the NHS have additional requirements, such as the Data Security and Protection Toolkit, which we work within rather than around.',
      ],
    },

    // ========== TOOLS ==========
    {
      type: 'grid',
      eyebrow: 'Your systems',
      tone: 'paper',
      heading: 'Healthcare Automation Tools: What Each Is Good For',
      subheading:
        'Most organizations already pay for systems that can automate part of this work. We use what you have before adding anything. Checked December 2026.',
      columns: ['Tool', 'Good for', 'Watch out for'],
      items: [
        {
          title: 'EHR and practice management systems',
          columns: [
            'Built-in reminders, scheduling rules, FHIR APIs and vendor interfaces',
            'What each vendor exposes, charges and allows under your contract',
          ],
        },
        {
          title: 'Clearinghouses and payer portals',
          columns: [
            'Eligibility checks, claim status and remittance data',
            'Portal access rules; some payers allow only manual use',
          ],
        },
        {
          title: 'Phone and text platforms',
          columns: [
            'Reminders, two-way texts and call handling',
            'A BAA is often available only on certain products or plans',
          ],
        },
        {
          title: 'Automation platforms',
          columns: [
            'Joining systems that have no built-in connection, with logs and retries',
            'BAA position varies; Zapier does not sign one. n8n can be self-hosted',
          ],
        },
        {
          title: 'AI models',
          columns: [
            'Reading documents, sorting messages and drafting for review',
            'BAA terms, data retention settings and eligible features differ by provider',
          ],
        },
        {
          title: 'Document and fax intake tools',
          columns: [
            'Reading referrals, forms and records into structured fields',
            'Accuracy on handwriting and poor scans; staff confirm before filing',
          ],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'secondary',
      heading: 'Example: A Specialty Group Clearing Its Referral and Authorization Backlog',
      content: [
        'An illustration, not a client case. A specialty group with four locations receives most referrals by fax. Each site logs them differently, procedures often need prior authorization, and patients regularly arrive for visits that have not been authorized yet. The billing team spends much of its week on payer portals and hold music.',
        '• **Audit.** Referrals were being typed into the practice management system by hand at each site, and authorization requests were tracked in a shared spreadsheet that only one person understood.\n• **Fix the data.** One referral process is agreed for all four sites, with the same required fields and the same statuses.\n• **Referral intake.** Incoming faxes are read, matched to the patient or flagged as new, and queued for staff to confirm. Missing documents trigger a request to the referring office.\n• **Authorization tracking.** When a booked procedure needs authorization for that payer, a packet is assembled for staff review. Each request gets a status, an owner and a due date, and requests past the expected decision time are flagged.\n• **Reporting.** A weekly view shows referrals waiting, requests pending by payer, and visits at risk because authorization is not in place.\n• **Launch.** One site goes first while the others keep the old process. The rest follow once staff are happy with it.',
        'Clinicians still decide what is clinically necessary, and staff still submit, call and appeal. What changes is that nothing waits in a fax tray or a spreadsheet, and the team sees problems days before the patient arrives.',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How We Automate Healthcare Admin: Six Phases, Each With a Gate',
      content: [
        'Every project follows the same six phases. Each one ends with a gate you sign off before the next begins. Nothing touches live patient data until vendor agreements, access and wording are approved, and timelines are agreed in the proposal.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a healthcare automation project with the gate after each: discovery maps where staff time goes, the systems involved and the data each step needs (gate: first process agreed); design sets the data flow, vendor agreements, approvals and message wording (gate: your compliance lead approves); build works in your systems with test data (gate: runs on test cases); testing uses past cases, edge cases and failures (gate: your staff sign off); launch starts with one site or team alongside the old process (gate: named owner and alerts on); and monitoring tracks errors, hand-offs, access and costs.',
        1127
      ),
    },

    // ========== MISTAKES ==========
    {
      type: 'text',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three Healthcare Automation Mistakes That Put Patients and Data at Risk',
      content: [
        'Most healthcare automation problems we see come from three habits. Each is easy to avoid at the start and expensive to discover later.',
      ],
      figure: fig(
        'failure-modes',
        'Three common healthcare automation mistakes: sending patient data through a tool with no business associate agreement, avoided by checking every vendor before it touches protected health information and keeping data out of tools that will not sign one; letting automation answer clinical questions or make coverage judgements, avoided by routing anything clinical to staff and keeping decisions with qualified people; and automating a process each site runs differently, avoided by agreeing one process and its required fields first and launching at one site.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Healthcare Automation Costs',
      content: [
        'We do not publish fixed prices, because one organization needs a single reminder workflow and another needs referral intake, authorization tracking and reporting across several sites. Every proposal ties the fee to concrete deliverables: the audit, the design, the build, testing, launch and any support after launch.',
        'What moves the cost:',
        '• **System access.** A modern EHR with a usable API is simpler than portals, faxes and exports.\n• **Vendor agreements.** Moving to tools that will sign a BAA, or self-hosting, can change the design.\n• **Number of processes, sites and payers.** One clinic and two payers is simpler than four sites and a dozen payers.\n• **AI steps.** Reading documents and drafting messages add review steps and model costs.\n• **Support after launch.** Monitoring and changes as payer rules and systems change.',
        'Running costs depend on your tools: platform plans, phone and text usage, AI model usage and any EHR interface fees. We estimate them as part of the design. The simplest way to find out is the [free automation audit](/free-automation-audit).',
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
        '• **You need clinical software.** Diagnosis, triage, clinical decision support, AI scribes and symptom checkers are clinical tools with their own rules and vendors.\n• **You need an EHR chosen, implemented or migrated.** We connect to your systems; we do not replace them.\n• **You need billing or coding outsourced.** We automate the work around your billing team; we do not do the billing.\n• **You want AI to talk to patients about their care without a person.** We route clinical conversations to staff by design.\n• **You want patient data in tools that will not sign a BAA.** We will suggest a different design instead.',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'paper',
      heading: 'Related Healthcare Products, Solutions and Services',
      content: [
        '• **For a single practice:** [medical practice automation](/products/industry-specific-ai-automation/ai-healthcare-automation) and [industry-specific AI solutions](/products/industry-specific-ai-automation).\n• **Patient contact:** [appointment booking automation](/solutions/appointment-booking-automation), [AI voice agents](/solutions/ai-voice-agents), [AI chatbots](/solutions/ai-chatbots) and [customer support automation](/solutions/customer-support-automation).\n• **Documents and data:** [document automation](/solutions/document-automation), [AI document processing software](/products/ai-document-data-intelligence/ai-document-processing-software), [reporting automation](/solutions/reporting-automation) and [data and integration services](/services/data-and-integration).\n• **Platforms and planning:** [n8n automation services](/platforms/n8n-automation-services) for self-hosting, and [AI strategy and advisory](/services/ai-strategy-advisory) for governance.\n• **Guides and examples:** [testing a phone agent before it takes patient calls](/blog/ai-voice-agent-testing), and our [AI receptionist reference build](/case-studies/ai-receptionist-lead-response-automation), which shows how missed calls are answered and booked for a service business.',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Automation for Healthcare FAQs',
      items: [
        {
          title: 'What is AI automation for healthcare?',
          description:
            'It is the use of rules and AI to handle repetitive administrative work around care: logging referrals, sending intake forms and reminders, preparing eligibility and prior authorization paperwork, tracking claims and denials, and answering records requests on time. Rules do the exact work, AI reads and drafts, and staff and clinicians keep every clinical and coverage decision.',
        },
        {
          title: 'What should a healthcare organization automate first?',
          description:
            'Usually the step staff repeat most, with clear rules, existing data and no clinical judgement inside it. Common first choices are referral and fax intake, reminders and rebooking, and tracking authorization requests or records requests against their due dates. If the data behind that step is messy, it is cleaned up first.',
        },
        {
          title: 'Does the automation make clinical decisions?',
          description:
            'No. It does not diagnose, triage symptoms, recommend treatment, decide medical necessity or answer clinical questions. Anything clinical in a patient message or call is routed to staff. State laws in California, Texas and Illinois and FDA guidance on clinical decision support all point the same way.',
        },
        {
          title: 'Can you automate prior authorization?',
          description:
            'We automate the paperwork around it: flagging which services need authorization for each payer, gathering forms and notes into a packet for staff to review, tracking each request with a due date and an owner, and sorting denials by reason. A clinician or authorized staff member decides what is submitted, and the payer makes the decision.',
        },
        {
          title: 'What did the CMS prior authorization rule change?',
          description:
            'The CMS Interoperability and Prior Authorization final rule requires Medicare Advantage organizations, Medicaid and CHIP programs and some other payers to decide expedited requests within 72 hours and standard requests within seven calendar days from January 2026, and to give a specific reason for denials. Their Prior Authorization APIs are due from January 2027. It does not cover every plan.',
        },
        {
          title: 'Is healthcare automation HIPAA compliant?',
          description:
            'Compliance depends on the whole setup, not on one tool. Every vendor that handles protected health information needs a business associate agreement, each workflow should see only the data it needs, and access should be controlled and logged. We design with privacy in mind; formal HIPAA compliance is a shared responsibility confirmed with your own compliance lead or advisers.',
        },
        {
          title: 'Can we use Zapier or ChatGPT with patient data?',
          description:
            'Zapier says it does not sign business associate agreements, so patient data should stay out of Zapier workflows. OpenAI offers a business associate agreement for its API, but only with specific data retention settings and eligible features; consumer chat apps are a different matter. We check each tool\'s current terms before it touches patient data.',
        },
        {
          title: 'Can automation connect to our EHR?',
          description:
            'Often, yes. Certified EHRs have had to offer standardized FHIR-based APIs since the end of 2022, and many vendors offer other interfaces. What your EHR exposes, charges and allows under your contract varies, so we confirm each connection during discovery. Where there is no usable API, we look at secure exports or document-based steps with staff confirmation.',
        },
        {
          title: 'Can we text patients appointment reminders?',
          description:
            'Usually, yes. The FCC exempts certain healthcare calls and texts, including appointment reminders and lab results, from prior consent rules, under conditions such as being free to the patient, going only to the number the patient gave, naming the provider, limiting frequency and honoring opt-outs. Billing and marketing messages are not covered. Reminders should also keep clinical detail to a minimum.',
        },
        {
          title: 'Can AI write messages to patients?',
          description:
            'It can draft them. Our default is that a person reviews any AI-drafted message about clinical information before it is sent. In California, AB 3030 requires a disclaimer and contact instructions on AI-generated clinical communications unless a licensed provider has reviewed them, so review first is the simpler rule.',
        },
        {
          title: 'How much does healthcare automation cost?',
          description:
            'It depends on how reachable your systems are, the vendor agreements involved, the number of processes, sites and payers, any AI steps and the support you want after launch. We do not publish fixed prices; the free automation audit ends with a scoped proposal if there is a fit. You pay your own platform, phone, AI and interface costs directly.',
        },
        {
          title: 'Do you work with healthcare organizations outside the US?',
          description:
            'Yes, within local rules. In the UK and EU, health data is special category data under data protection law, so processing needs an extra legal condition and usually an impact assessment. AI inside regulated medical devices is high-risk under the EU AI Act, which is outside our scope; administrative automation still follows the Act\'s transparency and AI literacy rules.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Where Your Staff Lose the Most Time to Paperwork',
      subheading:
        'Book a free automation audit. We look at your referrals, intake, authorizations, claims and systems, then tell you what to automate first, what to fix before automating, which vendor agreements you need and what it will cost to run. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
