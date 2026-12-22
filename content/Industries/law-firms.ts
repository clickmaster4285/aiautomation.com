// content/Industries/law-firms.ts
// Industry page: /industries/ai-automation-for-law-firms (route app/industries/[slug]/page.tsx, pillar template).
// Primary keyword: "AI automation for law firms", with "law firm automation", "AI for law firms", "law practice
// automation", "law office automation" and "automation for law firms". The product child
// /products/industry-specific-ai-automation/ai-legal-automation owns "legal workflow automation" and "AI legal
// automation" and walks the matter lifecycle step by step; contract review belongs to the AI Contract Analysis page.
// This page is the sector view: where admin work piles up across firms, examples by practice area, the line between
// admin automation and the practice of law, the ethics rules and court decisions that shape AI use, trust money,
// confidentiality and vendors. Link to the product child, do not target its terms. The /solutions/*/for-law-firms
// pages are noindexed. See content/seo-content/law-firms-industry-seo/05.
// Source package: content/seo-content/law-firms-industry-seo/. Diagrams: scripts/content-images/pages/law-firms-industry.mjs
// Scope rules shared with the product page: automation does NOT give legal advice, decide whether to take a matter,
// clear conflicts, decide terms or scope, calculate court deadlines, move client money or sign anything. Lawyers
// review all legal output and make every legal decision. Confidentiality phrasing (keep): "We design with
// confidentiality in mind; your professional obligations on client confidentiality and data handling are a shared
// responsibility that depends on your specific setup and is confirmed for your project." Practice management,
// document management and e-signature connections only where the system offers an API or integration, confirmed
// during discovery; no practice-management system is named as a standard integration.
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results, partner
// status or certifications. Ethics opinions, cases and platform facts are dated and sourced in file 06; re-check them.
import { ServiceContent } from '../type';

const IMG = '/images/industries/ai-automation-for-law-firms';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const lawFirms: ServiceContent = {
  slug: 'law-firms',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'AI Automation for Law Firms | Clickmasters',
  metaDescription:
    'AI automation for law firms: where admin work piles up, what to automate first by practice area, and the ethics rules on AI, conflicts and client money.',
  keywords:
    'ai automation for law firms, law firm automation, ai for law firms, law practice automation, law office automation, automation for law firms, law firm ai automation',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Automation for Law Firms: What to Automate, What Lawyers Keep',
      subheading:
        'Every matter carries a layer of administration: enquiries to answer, intake to collect, conflicts to prepare, engagement letters to send, deadlines to watch, documents to assemble, time to record and clients to update. Most of it repeats from matter to matter. We help law firms find where that work piles up, automate the administrative steps in the systems they already use, and keep every legal judgement with the lawyers.',
      stats: [
        { label: 'BEFORE THE MATTER', value: 'Enquiries, intake, conflicts and engagement handled in order' },
        { label: 'DURING THE MATTER', value: 'Deadlines, documents, updates and billing tracked' },
        { label: 'THE LINE', value: 'No legal advice, conflict decisions or client money moved' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See Legal Workflow Automation', link: '/products/industry-specific-ai-automation/ai-legal-automation' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Automation for Law Firms at a Glance',
      content: [
        '• **What it covers:** the administrative work around legal work: enquiries and intake, conflict check preparation, engagement letters, matter opening, deadline reminders, document assembly from your templates, client updates, time capture and billing administration.\n• **Who it suits:** small and mid-sized firms, high-volume practice groups and in-house legal teams whose lawyers and staff spend hours re-keying, chasing and formatting.\n• **What it never does:** give legal advice, decide whether to take a matter, clear a conflict, calculate court deadlines, move client money or sign anything.\n• **What shapes it:** the rules of professional conduct on competence, confidentiality, supervision and fees, ABA Formal Opinion 512 and state bar guidance on generative AI, court orders on AI in filings, and the trust accounting rules.\n• **How it starts:** a free audit of where time goes, which systems hold the data and which steps need a lawyer.',
      ],
    },

    // ========== WHERE THE WORK PILES UP ==========
    {
      type: 'text',
      eyebrow: 'Where the work is',
      tone: 'paper',
      heading: 'Where Administrative Work Piles Up in a Law Firm',
      content: [
        'Ask a managing partner where the non-billable hours go and the answer is usually "intake" or "admin". Looked at closely, the work sits in two places: getting a client in the door, and running the matter once they are.',
        '• **Getting the client.** An enquiry arrives by web form, phone or email and someone has to respond. Intake details are collected, often twice. Names are gathered for the conflict check. An engagement letter is drafted, sent, chased and countersigned. The matter is opened in the practice management system, a folder is created and the first tasks are set.\n• **Running the matter.** Deadlines are docketed and reminders sent. Standard documents are assembled from templates and the matter\'s details. Clients ask what is happening. Time is recorded, often late. Invoices are drafted, reviewed and chased. At the end, the file is closed and retained under the firm\'s policy.',
        'The pattern is the same as in any professional service: this work grows with the number of matters, not with the number of lawyers, and much of it is moving the same facts from one place to another. That part automates well. The judgement in the middle, about the law, the client and the strategy, is the part it should never touch.',
      ],
      figure: fig(
        'matter-anatomy',
        'Where administrative work piles up in a law firm. Getting the client: an enquiry arrives and is answered; intake details are collected once; names are prepared for the conflict check; an engagement letter is drafted from the firm\'s template and sent for signature; and the matter is opened with its folder and first tasks. Running the matter: docketed deadlines trigger reminders; standard documents are assembled from templates; clients receive status updates; time is captured and invoices drafted for review; and the file is closed and retained under policy. Legal advice, conflict decisions, deadline calculation and client money stay with lawyers and authorized staff.',
        1269,
        'The two places law firm admin work collects. Automation helps most where the same step repeats for every matter.'
      ),
    },

    // ========== WHAT WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'What we automate',
      tone: 'secondary',
      heading: 'What We Automate for Law Firms',
      subheading:
        'Starting points, not packages. Each one is scoped to your systems, practice areas and policies during the audit.',
      items: [
        {
          title: 'Enquiry Response and Intake',
          description:
            'Enquiries answered and logged, intake forms that ask only what the conflict check and first review need, and routing to the right practice group.',
          icon: 'Users',
          link: '/products/industry-specific-ai-automation/ai-legal-automation',
        },
        {
          title: 'Conflict Check Preparation',
          description:
            'Party names, related entities and former names gathered and formatted so the search is ready to run. The responsible person makes the call.',
          icon: 'UserCheck',
        },
        {
          title: 'Engagement and Matter Opening',
          description:
            'Engagement letters drafted from your templates for lawyer review, sent for signature, and the matter, folder and first tasks created once signed.',
          icon: 'FileText',
          link: '/solutions/document-automation',
        },
        {
          title: 'Deadline Reminders',
          description:
            'Dates your lawyers or docketing software have entered turned into reminders, escalations and a weekly view of what is due, so nothing relies on one inbox.',
          icon: 'CalendarCheck',
        },
        {
          title: 'Client Updates',
          description:
            'Routine status updates drafted from matter milestones and sent after review, with anything substantive routed to the responsible lawyer.',
          icon: 'MessageSquare',
        },
        {
          title: 'Time, Billing and Reporting',
          description:
            'Prompts for missing time entries, invoice drafts for the billing partner to approve, payment reminders and reports on work in progress.',
          icon: 'Receipt',
          link: '/solutions/invoice-automation',
        },
      ],
    },

    // ========== BY PRACTICE AREA ==========
    {
      type: 'grid',
      eyebrow: 'By practice area',
      tone: 'paper',
      heading: 'Law Firm Automation Examples by Practice Area',
      subheading:
        'What to automate depends on the work. These are the patterns we see most often. For the matter lifecycle step by step, see legal workflow automation.',
      columns: ['Practice area', 'Where the time goes', 'Automate first', 'Keep with a lawyer'],
      items: [
        {
          title: 'Personal injury',
          columns: [
            'High enquiry volume, medical records requests, limitation dates',
            'Enquiry logging, intake forms, records request tracking and chasing',
            'Whether to take the case, case value, settlement advice',
          ],
        },
        {
          title: 'Family law',
          columns: [
            'Sensitive intake, document collection, frequent client questions',
            'Short intake with no case detail before conflicts, document checklists, status updates',
            'Every conversation about the case, children or settlement',
          ],
        },
        {
          title: 'Immigration',
          columns: [
            'Long document lists, form preparation, status checking',
            'Document checklists and chasing, form data collection, case status tracking',
            'Eligibility, strategy and anything filed with the government',
          ],
        },
        {
          title: 'Estate planning',
          columns: [
            'Questionnaires, repeat drafting, signing ceremonies',
            'Questionnaires that feed templates, signing appointment booking, reminders',
            'Advice on the plan, capacity questions, execution formalities',
          ],
        },
        {
          title: 'Real estate and conveyancing',
          columns: [
            'Milestone chasing, many parties, identity and funds checks',
            'Milestone updates to all parties, document requests, task lists by stage',
            'Title issues, funds release, verifying payment instructions',
          ],
        },
        {
          title: 'Litigation and employment',
          columns: [
            'Deadlines, document volume, client and witness updates',
            'Reminders from docketed dates, document intake and labelling, updates',
            'Deadline calculation, pleadings, research and every filing',
          ],
        },
        {
          title: 'In-house legal teams',
          columns: [
            'Requests from the business by email and chat, contract queues',
            'A single request form, triage by type, status visibility for requesters',
            'Legal advice, risk decisions and contract terms',
          ],
        },
      ],
    },

    // ========== THE LINE ==========
    {
      type: 'text',
      eyebrow: 'The line',
      tone: 'ink',
      heading: 'Where the Line Sits Between Admin Automation and the Practice of Law',
      content: [
        'Every law firm automation project starts by drawing one line: which steps are administrative, and which involve legal judgement. Our work stays on the administrative side. A workflow can collect intake answers, format names for a conflict search, fill a template, send a reminder, chase a signature or list which invoices are overdue. It does not tell anyone what their legal position is, recommend a course of action, decide whether the firm takes a matter, clear a conflict or decide what goes in a filing.',
        'That line matters most where the firm meets the public. A website chatbot or AI phone agent that answers a prospective client\'s legal question is not saving time; it is risking unauthorized practice and a prospective-client relationship the firm did not mean to create. The public has seen where that leads: in January 2025 the US Federal Trade Commission finalized an order against DoNotPay over claims that its service could stand in for a human lawyer. Our intake and chat tools collect facts, explain the firm\'s process, book consultations and hand everything substantive to a person.',
        'Drawing the line early also makes the automation simpler and safer. Administrative steps have clear rules, clear owners and outcomes you can check. That is what makes them worth automating. For the step-by-step version of who approves what, see [legal workflow automation](/products/industry-specific-ai-automation/ai-legal-automation).',
      ],
    },

    // ========== WHAT TO AUTOMATE FIRST ==========
    {
      type: 'text',
      eyebrow: 'Choosing where to start',
      tone: 'paper',
      heading: 'What to Automate First: Follow the Re-Keying and the Chasing',
      content: [
        'The best first automation in a law firm is rarely the most ambitious one. It is the step people repeat most often, with clear rules, data that already exists, and no legal judgement inside it. We look for six signals in the audit.',
        '• **Re-keying.** If client and party details are typed into the intake form, the conflicts database, the engagement letter and the practice management system separately, a connection usually comes first.\n• **Chasing.** If staff spend hours chasing signed engagement letters, client documents or unpaid invoices, automated requests and reminders free that time.\n• **Slow enquiry response.** If enquiries wait until someone is free, logging and acknowledging them straight away, with a booking link, keeps the firm in the running.\n• **Deadlines in one inbox.** If reminders depend on one person\'s calendar, reminders and escalations from the docketed date reduce that risk.\n• **Repeat drafting.** If the same letters and standard documents are retyped for each matter, template assembly from matter data turns drafting into review.\n• **Late time entries.** If time is reconstructed at month end, prompts for missing entries and simple capture help, with the lawyer still writing the entry.',
        'Where several signals point to the same process, that is where we start. If the data is not ready, for example matter types named differently by each practice group, we fix that first.',
      ],
      figure: fig(
        'first-automation',
        'Six signals for choosing what to automate first in a law firm. Re-keying client and party details into several systems suggests a connection between them. Chasing engagement letters, documents and invoices suggests automated requests and reminders. Slow enquiry response suggests immediate logging, acknowledgement and booking. Deadlines kept in one person\'s inbox suggest reminders and escalations from the docketed date. Repeat drafting of standard letters and documents suggests template assembly for lawyer review. Late time entries suggest prompts for missing time, with the lawyer writing the entry.',
        1133,
        'Score your firm against these six. Where several point to the same process, start there.'
      ),
    },

    // ========== INTAKE, CONFLICTS AND ENGAGEMENT ==========
    {
      type: 'text',
      eyebrow: 'Intake and conflicts',
      tone: 'secondary',
      heading: 'Intake, Conflict Checks and Engagement Letters: Collect Less, Decide Nothing',
      content: [
        'Intake is the most common first project, and it has a rule that shapes the design. Under ABA Model Rule 1.18, information from a prospective client is confidential even if the firm never takes the matter, and if it is significantly harmful it can stop the firm acting against that person later. ABA Formal Opinion 510 says that one reasonable measure to avoid that problem is limiting the information sought at the start to what is needed to decide whether to take the matter. Open-ended intake that invites people to tell their whole story works against the firm.',
        'So we build intake in two stages:',
        '• **Before the conflict check.** The form asks for names, contact details, the other parties and a short, neutral description of the matter type. It tells people not to send details of their case yet.\n• **The check itself.** Names, related entities and former names are formatted and passed to your conflicts search, or into a queue for the person who runs it. That person reviews the results and decides. Nothing is cleared automatically.\n• **After clearance.** The full intake questionnaire goes out, the answers flow into the matter record, and an engagement letter is drafted from your template.\n• **Engagement.** A lawyer reviews and approves the letter before it is sent for signature. Under Model Rule 1.5, the scope and basis of the fee should be communicated, preferably in writing, and contingent fee agreements must be in writing and signed by the client. The workflow makes sure the right template is used and nothing is opened before it is signed.',
        'Once the letter is signed, the matter can be opened in one pass: matter record, folder structure, first tasks and the welcome message. That is the step-by-step territory of [legal workflow automation](/products/industry-specific-ai-automation/ai-legal-automation), and documents are covered under [document automation](/solutions/document-automation). For the stage-by-stage version, with the conflict gate, name matching and exceptions, see our guide to the [law firm client intake process](/blog/law-firm-client-intake-matter-opening-automation).',
      ],
    },

    // ========== DEADLINES ==========
    {
      type: 'text',
      eyebrow: 'Deadlines and docketing',
      tone: 'paper',
      heading: 'Deadlines and Docketing: Reminders Around the Calendar, Not Instead of It',
      content: [
        'A missed deadline is among the most serious errors a firm can make, so firms often ask whether automation can handle docketing. Our answer is careful. Calculating a court deadline depends on court rules, local rules, service methods and holidays, and it is legal work. Firms do it with lawyers and staff trained in docketing, often with rules-based court calendaring software built for the purpose. We do not build deadline calculators.',
        'What automation does well is make sure a date, once entered by the right person, cannot be missed:',
        '• **Reminders and escalations.** Each docketed date triggers reminders to the responsible lawyer and a backup, with an escalation if nobody acknowledges it.\n• **One view of what is due.** A weekly list of deadlines by lawyer and practice group, built from the calendar of record.\n• **Gaps flagged.** New matters with no deadlines entered after a set period, or deadlines with no owner, are flagged for review.\n• **No second calendar.** Reminders read from your calendar of record. A copy that can drift out of step is how dates get missed.',
      ],
    },

    // ========== GENERATIVE AI ETHICS ==========
    {
      type: 'text',
      eyebrow: 'Ethics rules on AI',
      tone: 'ink',
      heading: 'Generative AI in Law Firms: What ABA Opinion 512 and State Bars Require',
      content: [
        'If a workflow uses generative AI to read, summarize or draft, the professional conduct rules apply to it as they apply to any other tool. The most complete guidance is ABA Formal Opinion 512, issued on 29 July 2024. It does not create new rules. It applies the existing Model Rules to generative AI:',
        '• **Competence (Rule 1.1).** Lawyers need a reasonable understanding of the capabilities and limits of the specific AI tool they use. Comment 8 to Rule 1.1 has, since 2012, included keeping up with the benefits and risks of relevant technology.\n• **Confidentiality (Rule 1.6).** Before client information goes into an AI tool, the lawyer must understand how the tool uses and keeps it. Rule 1.6(c) requires reasonable efforts to prevent unauthorized disclosure. Some uses need the client\'s informed consent.\n• **Communication (Rule 1.4).** In some situations the client should be told how AI is used on their matter.\n• **Candor to the court (Rules 3.1, 3.3 and 8.4(c)).** Everything filed must be checked, including citations.\n• **Supervision (Rules 5.1 and 5.3).** Firms need policies and training for lawyers and staff, and must supervise outside vendors and tools.\n• **Fees (Rule 1.5).** Lawyers billing hourly bill for time actually spent, not time AI saved, and general overhead is not passed on as an AI charge without agreement.',
        'State bars say much the same. The State Bar of California issued practical guidance on 16 November 2023 and revised it in 2026. The Florida Bar approved Advisory Opinion 24-1 on 19 January 2024, recommending informed consent before confidential information goes into a third-party AI tool. Texas issued [Opinion 705](https://www.legalethicstexas.com/resources/opinions/opinion-705/) in February 2025. Check your own jurisdiction\'s rules; they differ in detail.',
        'For automation design, this means four things. AI steps use providers whose data terms the firm has reviewed. Each AI step has a named person who checks the output. Prompts and outputs are logged. And the firm\'s AI policy, which the rules effectively require, says which tools may see client information. We can help with that policy through [AI strategy and advisory](/services/ai-strategy-advisory).',
      ],
    },

    // ========== COURTS AND CITATIONS ==========
    {
      type: 'text',
      eyebrow: 'What courts have said',
      tone: 'secondary',
      heading: 'Fake Citations, Court Orders and Why We Keep AI Out of Legal Research',
      content: [
        'The best-known AI failures in law are not automation failures. They are research failures. In Mata v. Avianca (S.D.N.Y., 22 June 2023), lawyers filed a brief citing cases that ChatGPT had invented, and the court imposed a $5,000 sanction. Soon after, Judge Brantley Starr of the Northern District of Texas required lawyers to certify either that no generative AI was used in a filing or that a human checked any AI-drafted text, and other judges have since issued their own orders. In England, the Divisional Court in [Ayinde v Haringey](https://caselaw.nationalarchives.gov.uk/ewhc/admin/2025/1383) ([2025] EWHC 1383 (Admin), 6 June 2025) said freely available generative AI tools are not capable of reliable legal research and referred lawyers to their regulators.',
        'Specialist tools are better but not perfect. A Stanford study published in the Journal of Empirical Legal Studies in 2025 found that AI legal research tools from leading legal publishers still produced incorrect or unsupported answers in more than one query in six.',
        'That is why the automation we build stays away from legal research and legal argument. Document assembly fills your own templates and clause library with matter facts, so the output is your firm\'s language. Where AI summarizes a long document for a reviewer, the summary is labelled as such and the reviewer reads the source. Nothing an automation produces goes to a court or a client as legal work without a lawyer reviewing it.',
      ],
    },

    // ========== MONEY AND BILLING ==========
    {
      type: 'text',
      eyebrow: 'Client money and billing',
      tone: 'paper',
      heading: 'Trust Accounts, Time Capture and Billing: Where Automation Stops',
      content: [
        'Client money has the strictest rules in a law firm. Under Model Rule 1.15 and each state\'s trust accounting rules, client funds are held separately and every movement is recorded and reconciled. In England and Wales, the SRA Accounts Rules play the same role. Our rule is simple: automation never moves client money. It can prepare reports, flag a matter whose trust balance is low against upcoming costs, and remind the responsible person that a reconciliation is due. Payments, transfers and reconciliations are approved and carried out by the people responsible for them, in the firm\'s accounting system.',
        'Payment fraud is the other reason. Changed bank details in an email are a well-known route for diverting funds in property and settlement matters. Workflows that touch payment instructions send any change to a person, who verifies it through a known channel before anything happens.',
        'Billing administration is different, and it automates well. Prompts for missing time entries, invoice drafts assembled from recorded time for the billing partner to approve, payment reminders and reports on unbilled work and debtors save hours each month. The billing partner approves every invoice. See [invoice automation](/solutions/invoice-automation) and [reporting automation](/solutions/reporting-automation).',
      ],
    },

    // ========== CONFIDENTIALITY AND VENDORS ==========
    {
      type: 'text',
      eyebrow: 'Confidentiality and vendors',
      tone: 'ink',
      heading: 'Client Confidentiality, Ethical Walls and the Tools in the Middle',
      content: [
        'Law firm automation passes client information through tools: forms, automation platforms, AI models, e-signature and phone providers. Each one is a place where information could be kept, used or seen by the wrong person. The design follows from that.',
        '• **Vendor terms first.** For each tool we check what it keeps, for how long, where, and whether it uses customer data to train models. Tools whose terms the firm will not accept stay away from client information.\n• **Matter-level access.** Automations see only the matters and fields they need. Where the firm runs ethical walls, workflows respect them; a screened lawyer does not receive reminders, summaries or updates on a walled matter.\n• **Minimum detail in messages.** A reminder says a deadline is due on a matter, not what the case is about. Notifications to phones and chat apps carry the least detail that works.\n• **Self-hosting where needed.** Tools such as [n8n](/platforms/n8n-automation-services) can run on servers the firm controls, which keeps client information inside its environment. That brings its own duties: patching, backups and access control.\n• **A record of every step.** Each automation logs what it did, so the firm can show what happened on a matter.',
        'We design with confidentiality in mind; your professional obligations on client confidentiality and data handling are a shared responsibility that depends on your specific setup and is confirmed for your project. We do not give legal or ethics advice; your firm\'s general counsel, ethics partner or advisers make those calls.',
      ],
    },

    // ========== MARKETING AND OUTREACH ==========
    {
      type: 'text',
      eyebrow: 'Marketing and outreach',
      tone: 'secondary',
      heading: 'Enquiries, Calls and Texts: Respond Fast, Never Solicit',
      content: [
        'Speed matters with enquiries, and automation helps a firm answer every one. It also has to stay inside the rules on lawyer advertising and solicitation.',
        '• **Respond, do not solicit.** Under Model Rule 7.3, as amended in 2018, lawyers may not seek paid work through live person-to-person contact with someone who has not asked for it, apart from narrow exceptions. States vary, and some still follow the older rule. We only build contact with people who have contacted the firm.\n• **Calls and texts.** Texts and automated calls to enquirers need the right consent under the US Telephone Consumer Protection Act, and AI-generated voices count as artificial voices under the FCC\'s 2024 ruling. Opt-outs are honored and recorded.\n• **Say what it is.** Chat and voice tools tell people they are talking to an automated assistant and do not give legal advice. See [AI chatbots](/solutions/ai-chatbots) and [AI voice agents](/solutions/ai-voice-agents).\n• **Advertising rules apply.** Automated follow-up emails are communications about the lawyer\'s services, so the firm\'s marketing rules apply to them too.',
      ],
    },

    // ========== UK ==========
    {
      type: 'text',
      eyebrow: 'Outside the United States',
      tone: 'paper',
      heading: 'Law Firm Automation in the UK',
      content: [
        'In England and Wales, the Solicitors Regulation Authority sets the rules, and it has shown how it thinks about AI. On 6 May 2025 it authorized Garfield.Law, the first law firm offering regulated services through an AI system, with conditions: the system must not propose case law, it takes a step only when the client approves it, and named solicitors remain accountable for the firm meeting professional standards. The same principles apply to ordinary automation: a person approves each consequential step, and the solicitors stay responsible.',
        'Client money is governed by the SRA Accounts Rules, and client data by UK GDPR, which expects a lawful basis, data processing agreements with vendors, and an impact assessment for new high-risk processing. The Ayinde judgment makes clear that responsibility for anything put before a court sits with the lawyer, whatever tool produced it.',
      ],
    },

    // ========== TOOLS ==========
    {
      type: 'grid',
      eyebrow: 'Your systems',
      tone: 'secondary',
      heading: 'Law Firm Automation Tools: What Each Is Good For',
      subheading:
        'Most firms already pay for systems that can automate part of this work. We use what you have before adding anything. Checked December 2026.',
      columns: ['Tool', 'Good for', 'Watch out for'],
      items: [
        {
          title: 'Practice management systems',
          columns: [
            'Matters, contacts, tasks, time and billing; many offer an API. Clio, for example, publishes an API with webhooks',
            'What each system exposes and allows; Clio webhooks expire and must be renewed',
          ],
        },
        {
          title: 'Document management systems',
          columns: [
            'Folders, versions, templates and permissions per matter',
            'Integration options vary by vendor and plan; ethical walls must carry over',
          ],
        },
        {
          title: 'Docketing and court calendaring',
          columns: [
            'Calculating court deadlines from rules, kept by trained staff',
            'Reminders must read from this calendar, not a copy of it',
          ],
        },
        {
          title: 'E-signature tools',
          columns: [
            'Engagement letters and routine documents signed and returned',
            'Which documents your jurisdiction allows to be signed electronically',
          ],
        },
        {
          title: 'Automation platforms',
          columns: [
            'Joining systems that have no built-in connection, with logs and retries',
            'Where client data is processed and kept; n8n can be self-hosted',
          ],
        },
        {
          title: 'AI models',
          columns: [
            'Reading, sorting and summarizing documents and drafting for review',
            'Data retention, training on inputs and eligible features differ by provider',
          ],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'paper',
      heading: 'Example: A Family and Estate Planning Firm Fixing Intake to Engagement',
      content: [
        'An illustration, not a client case. A firm of eight lawyers handles family law and estate planning. Enquiries arrive by web form, phone and email. A paralegal types each one into a spreadsheet, runs the conflict search by hand, then retypes the details into the practice management system once the client signs. Engagement letters are edited from an old Word file, and some go out with the wrong fee terms. Prospective family law clients often write long emails about their situation before anyone has checked for conflicts.',
        '• **Audit.** Each new client was typed in four times, and nobody could say how many enquiries were waiting.\n• **Fix the data.** Matter types, fee arrangements and required fields are agreed for both practice areas.\n• **Short first form.** Enquiries from every channel land in one queue. The first form asks only for names, contact details, other parties and matter type, and asks people not to send case details yet.\n• **Conflict preparation.** Names and related parties are formatted for the search. The paralegal runs it and a lawyer decides.\n• **Engagement.** Once cleared, the full questionnaire goes out, and the engagement letter is drafted from the template for that matter type and fee arrangement. A lawyer approves it before it is sent for signature.\n• **Matter opening.** Once signed, the matter record, folder and first tasks are created in one pass.\n• **Launch.** Estate planning goes first, because it has the most repeatable documents. Family law follows once the team is happy.',
        'The lawyers still decide whether to take each matter, what it should cost and what the letter says. What changes is that every enquiry is answered, nobody retypes a client four times, and no family law client sends their story before the firm knows it can act.',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'How We Automate Law Firm Admin: Six Phases, Each With a Gate',
      content: [
        'Every project follows the same six phases. Each one ends with a gate you sign off before the next begins. Nothing touches live client information until vendor terms, access and wording are approved, and timelines are agreed in the proposal.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a law firm automation project with the gate after each: discovery maps where time goes, the systems involved and the steps that need a lawyer (gate: first process agreed); design sets the data flow, vendor terms, approvals, ethical walls and wording (gate: the responsible partner approves); build works in your systems with test matters (gate: runs on test cases); testing uses past matters, edge cases and failures (gate: lawyers and staff sign off); launch starts with one practice group alongside the old process (gate: named owner and alerts on); and monitoring tracks errors, hand-offs, access and costs.',
        1127
      ),
    },

    // ========== MISTAKES ==========
    {
      type: 'text',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three Law Firm Automation Mistakes That Create Ethics Problems',
      content: [
        'Most law firm automation problems we see come from three habits. Each is easy to avoid at the start and expensive to discover later.',
      ],
      figure: fig(
        'failure-modes',
        'Three common law firm automation mistakes: putting client information into an AI tool before checking its data terms, avoided by reviewing what each vendor keeps and whether it trains on inputs, and keeping a written AI policy; letting an intake chatbot answer legal questions or collect the whole story before conflicts are checked, avoided by asking only what the conflict check needs and routing anything substantive to a lawyer; and building reminders from a copy of the calendar, avoided by reading every reminder from the calendar of record and flagging matters with no deadlines entered.',
        944
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Law Firm Automation Costs',
      content: [
        'We do not publish fixed prices, because one firm needs a single intake workflow and another needs intake, engagement, matter opening and billing across several practice groups. Every proposal ties the fee to concrete deliverables: the audit, the design, the build, testing, launch and any support after launch.',
        'What moves the cost:',
        '• **System access.** A practice management system with a usable API is simpler than exports, shared drives and email.\n• **Number of practice areas and matter types.** Each has its own intake questions, templates and fee arrangements.\n• **Templates.** Clean, current templates are quick to automate; ten versions of the same letter need consolidating first.\n• **AI steps.** Reading documents and drafting messages add review steps and model costs.\n• **Support after launch.** Monitoring and changes as rules, templates and systems change.',
        'Running costs depend on your tools: platform plans, e-signature, phone and text usage and AI model usage. We estimate them as part of the design. The simplest way to find out is the [free automation audit](/free-automation-audit).',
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
        '• **You want AI legal research or brief writing.** Those are specialist products with their own vendors and verification duties.\n• **You need contract review at scale.** See [AI contract analysis](/products/ai-document-data-intelligence/ai-contract-analysis) for that.\n• **You need a practice management system chosen, implemented or migrated.** We connect to your systems; we do not replace them.\n• **You want deadline calculation or trust accounting automated.** We build reminders and reports around them, not the calculations or the money movements.\n• **You want a chatbot that gives legal advice, or outreach to people who have not contacted you.** We build neither.',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'paper',
      heading: 'Related Legal Products, Solutions and Services',
      content: [
        '• **For the matter lifecycle:** [legal workflow automation](/products/industry-specific-ai-automation/ai-legal-automation), [AI contract analysis](/products/ai-document-data-intelligence/ai-contract-analysis) and [industry-specific AI solutions](/products/industry-specific-ai-automation).\n• **Clients and enquiries:** [appointment booking automation](/solutions/appointment-booking-automation), [AI chatbots](/solutions/ai-chatbots), [AI voice agents](/solutions/ai-voice-agents) and [CRM automation](/solutions/crm-automation).\n• **Documents and money:** [document automation](/solutions/document-automation), [invoice automation](/solutions/invoice-automation) and [reporting automation](/solutions/reporting-automation).\n• **Knowledge and planning:** [AI knowledge assistants](/services/ai-knowledge-assistants) for answers from your own precedents, [data and integration services](/services/data-and-integration), and [AI strategy and advisory](/services/ai-strategy-advisory) for AI policy and governance.\n• **Guides and examples:** [intake qualification questions](/blog/lead-qualification-questions), [contract obligation tracking](/blog/contract-obligation-tracking), and our [AI receptionist reference build](/case-studies/ai-receptionist-lead-response-automation), which shows how missed calls are answered and booked for a service business.',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Automation for Law Firms FAQs',
      items: [
        {
          title: 'What is AI automation for law firms?',
          description:
            'It is the use of rules and AI to handle repetitive administrative work around legal work: answering and logging enquiries, collecting intake, preparing conflict searches, drafting engagement letters from templates, opening matters, sending deadline reminders, assembling standard documents and drafting invoices. Rules do the exact work, AI reads and drafts, and lawyers keep every legal decision.',
        },
        {
          title: 'What should a law firm automate first?',
          description:
            'Usually the step people repeat most, with clear rules, existing data and no legal judgement inside it. Common first choices are enquiry logging and intake, conflict check preparation, engagement letters and matter opening, and reminders from docketed deadlines. If the data behind that step is messy, such as matter types named differently by each team, it is cleaned up first.',
        },
        {
          title: 'Is it ethical for lawyers to use AI automation?',
          description:
            'Yes, within the rules. ABA Formal Opinion 512 (July 2024) and state bar guidance from California, Florida and Texas allow generative AI, provided lawyers understand the tool, protect client confidentiality, check the output, supervise staff and vendors, and bill fairly. Rules differ by jurisdiction, so firms should check their own and keep a written AI policy.',
        },
        {
          title: 'Can automation give legal advice to prospective clients?',
          description:
            'It should not, and ours does not. Intake forms, chatbots and voice agents collect facts, explain the firm\'s process and book consultations. Anything that needs a legal answer goes to a lawyer. Letting a tool answer legal questions risks unauthorized practice and creates a prospective-client relationship the firm may not want.',
        },
        {
          title: 'How should intake work with conflict checks?',
          description:
            'In two stages. ABA Formal Opinion 510 suggests limiting what a firm asks prospective clients to what it needs to decide whether to take the matter. So the first form collects names, contact details, other parties and matter type only. The conflict search runs, a person decides, and only then does the full questionnaire go out.',
        },
        {
          title: 'Can automation clear conflicts of interest?',
          description:
            'No. Automation can gather and format party names, related entities and former names, run them through your conflicts search or queue them for the person who does, and present the results. The person responsible for conflicts reviews them and decides. Nothing is cleared automatically.',
        },
        {
          title: 'Can you automate legal deadlines and docketing?',
          description:
            'We automate around them. Calculating a court deadline is legal work done by trained staff, often with rules-based calendaring software, and we do not build calculators. Once a date is docketed, automation sends reminders to the responsible lawyer and a backup, escalates if nobody acknowledges it, and flags new matters with no deadlines entered.',
        },
        {
          title: 'What about AI and fake case citations?',
          description:
            'Courts have sanctioned lawyers for filing AI-invented cases, starting with Mata v. Avianca in 2023, and some judges require certification that AI-drafted text was checked. We keep AI out of legal research. Document assembly uses your own templates and clauses, and nothing goes to a court or client as legal work without a lawyer reviewing it.',
        },
        {
          title: 'Is client confidentiality protected?',
          description:
            'We check each vendor\'s data terms, limit every automation to the matters and fields it needs, respect ethical walls, keep detail out of notifications and log every step. Self-hosting is an option. We design with confidentiality in mind; your professional obligations are a shared responsibility that depends on your setup and is confirmed for your project.',
        },
        {
          title: 'Can automation handle trust account money?',
          description:
            'No. Automation never moves client money. It can report trust balances, flag matters where funds are low against upcoming costs and remind the responsible person that a reconciliation is due. Payments, transfers and reconciliations are approved and carried out by the people responsible, in your accounting system.',
        },
        {
          title: 'How much does law firm automation cost?',
          description:
            'It depends on how reachable your systems are, the number of practice areas and matter types, the state of your templates, any AI steps and the support you want after launch. We do not publish fixed prices; the free automation audit ends with a scoped proposal if there is a fit. You pay your own platform, e-signature, phone and AI costs directly.',
        },
        {
          title: 'Do you work with law firms outside the US?',
          description:
            'Yes, within local rules. In England and Wales, the Solicitors Regulation Authority sets the standards, client money falls under the SRA Accounts Rules and client data under UK GDPR. The same design applies: a person approves each consequential step, and the solicitors remain responsible for the work.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Where Your Firm Loses the Most Time to Admin',
      subheading:
        'Book a free automation audit. We look at your enquiries, intake, conflicts, engagement letters, deadlines and billing, then tell you what to automate first, what to fix before automating, which vendor terms to check and what it will cost to run. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
