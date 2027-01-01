// content/services/ai-automation.ts
// Pillar page for the "AI Automation" group in the AI Services menu: /services/ai-automation
// Primary keyword: "AI process automation" (not owned by any other page; see
// content/seo-content/ai-automation-seo/05-cannibalization-audit.md). Routes to the six child services.
// Source package: content/seo-content/ai-automation-seo/. Diagrams: scripts/content-images/pages/ai-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names or certifications.
// 18 Dec 2026 (verification brief Stage 12, ticket AIA-05): the cost H2 is now "AI Automation Agency Pricing: What Does
// It Cost?" with how each engagement type is priced and an AI-models/security cost factor. No price ranges: the owner
// has not approved any. Add ranges here only once the owner supplies them. Contextual link to /products/ai-agents-platforms added.
// 30 Dec 2026: page shortened and proof added. The review figures are real output of public/downloads/ai-review-test.mjs.txt (if it changes,
// run it again and update them here, in the FAQ and in the ai-automation-monitoring blog post). The six services were explained four times;
// one table now does it. Merged: "At a glance", approaches table, phase gates, after launch, mistakes, ways to work, "Not a fit", related
// links. Removed: EU AI Act dates, NIST and OWASP ranking detail (not needed on an overview page). Sources re-read 30 Dec 2026.
// 1 Jan 2027: assigned "AI marketing automation" as a secondary keyword. /products/ai-marketing-automation stays the owner, so
// the phrase is kept out of the title and H1 here; the industry page for professional services covers firms.
import { ServiceContent } from '../type';
import { COMPANY_FACTS } from '@/lib/company-facts';

const IMG = '/images/services/ai-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const aiAutomation: ServiceContent = {
  slug: 'ai-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  schema: { serviceType: 'AI process automation', areaServed: ['United States', 'United Kingdom', 'Pakistan'] },
  lastReviewed: '2027-01-01',
  singleTables: true,
  conversion: {
    formIntro: 'No pitch. A free call about one process: what it does, which systems it touches and where it goes wrong.',
    messagePlaceholder: 'Which process? e.g. supplier invoices, new inquiries (optional)',
    barNote: 'Free audit of one process',
    barText: 'Book a Free Audit',
  },
  title: 'AI Process Automation Services | Clickmasters',
  metaDescription:
    'AI process automation and AI marketing automation: workflows, bots, reports and custom AI built in your own tools, with people approving judgment calls.',
  keywords:
    'ai process automation, ai process automation services, ai marketing automation, ai automation, ai workflow automation vs rpa, automate business processes with ai, process automation with ai, ai automation consulting, ai automation services for small businesses, ai process automation consultant',
  sections: [
    // ========== HERO ==========
    // The hero shows only each stat's value, so every value must make sense without its label.
    {
      type: 'hero',
      heading: 'AI Process Automation Services: Workflows, Bots, Reports, Custom AI',
      subheading:
        'We connect the systems your team already uses and take routine work off people\'s hands. Rules handle the predictable steps, AI reads the messy input, and a person approves what needs judgment. Clickmasters plans, builds and looks after it in your own accounts.',
      stats: [
        { label: 'SCOPE', value: 'Six services, from a first plan to ongoing care' },
        { label: 'OWNERSHIP', value: 'Built in tools and accounts you own' },
        { label: 'OVERSIGHT', value: 'A person approves money and judgment calls' },
        { label: 'START', value: 'A free audit of one process' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'Find the service you need', link: '#which-ai-automation-service-do-you-need' },
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'ink',
      heading: 'What AI Process Automation Is, and What It Is Not',
      content: [
        'Most office work is a chain of steps that repeats: an email arrives, someone reads it, updates a record, asks for approval and replies. AI process automation runs that chain in software.',
        '• **Rules** do the fixed steps, such as copying an order into the accounts.\n• **AI** does the reading and drafting, such as finding the total on an invoice.\n• **People** make the decisions, with the facts already prepared.',
        'It is not one product you buy, and it is not a chatbot on a website. Nor does it take over legal, medical, financial or hiring decisions. If you want packaged software, see [AI automation for business](/products/general-ai-automation).',
      ],
      figure: fig(
        'services-map',
        'Map of the six AI process automation services: AI workflow automation for multi-step flows between apps, business process automation for processes across teams, RPA bots for systems without an API, AI reporting automation for scheduled reports, custom AI development for features off-the-shelf tools cannot do, and AI strategy and advisory for choosing what to automate first.',
        1277,
        'Six services, and the job each one does.'
      ),
    },

    // ========== WHICH SERVICE ==========
    {
      type: 'grid',
      eyebrow: 'Which service',
      tone: 'paper',
      heading: 'Which AI Automation Service Do You Need?',
      subheading: 'Start from the problem, not the tool. If two rows fit, the audit tells you which comes first.',
      columns: ['Your problem', 'Service', 'Not yet, if'],
      items: [
        {
          title: 'People copy data between apps all day',
          columns: [
            '[AI workflow automation services](/services/ai-workflow-automation) connect the apps, with AI to read or sort',
            'A setting in one of the apps already does it',
          ],
        },
        {
          title: 'Work stalls between teams and approvals',
          columns: [
            '[Business process automation services](/services/business-process-automation) fix and run the whole process',
            'Nobody owns the process',
          ],
        },
        {
          title: 'A key system has no API',
          columns: [
            '[Robotic process automation (RPA)](/services/robotic-process-automation) uses its screens, as a person would',
            'Its screens change often, or a replacement is planned',
          ],
        },
        {
          title: 'Someone builds the same report every month',
          columns: [
            '[AI reporting automation](/services/ai-reporting-automation) collects, checks and sends it',
            'Nobody acts on the report. Stop making it',
          ],
        },
        {
          title: 'Leads wait, and campaigns are run by hand',
          columns: [
            'AI marketing automation connects your forms, CRM and email platform. [See what it covers](#ai-marketing-automation-what-we-connect-and-automate)',
            'Nobody has agreed what a good lead is',
          ],
        },
        {
          title: 'No ready-made tool does what you need',
          columns: [
            '[Custom AI development](/services/custom-ai-development) builds the feature or internal tool',
            'You have not tried a ready-made tool on real examples',
          ],
        },
        {
          title: 'You do not know where to begin',
          columns: [
            '[AI strategy and advisory](/services/ai-strategy-advisory) ranks your ideas and plans the first build',
            'You already have one obvious process. Start there',
          ],
        },
        {
          title: 'It is about something else',
          columns: [
            'Talking to customers or staff: [AI agents and assistants](/services/ai-agents-and-assistants), such as [chatbots](/services/ai-chatbots) and [voice agents](/services/ai-voice-agents). Leads and sales: [business growth automation](/services/business-growth-automation). Records that disagree: [data and integration](/services/data-and-integration)',
            'You are still comparing. See [all AI services](/services)',
          ],
        },
      ],
    },

    // ========== REVIEW TEST ==========
    // Real output of public/downloads/ai-review-test.mjs.txt (30 Dec 2026, Node 24). 1,000 invented companies x 2,000 invoices, 200 checked.
    // Mistakes caught / wrong money caught: random 9/9; largest 9/43; least sure 41/40; rule then random 56/56; rule then least sure 66/66
    // (most mistakes in 897 companies, most money in 588); rule, then half unsure, half large 63/68.
    {
      type: 'grid',
      eyebrow: 'Our own test',
      tone: 'ink',
      heading: 'Which AI Results Should a Person Check? We Tested Six Ways',
      subheading:
        '"A person checks it" only works if they check the right things. We simulated 1,000 invented companies where AI reads 2,000 invoices and a person has time for one in ten. Every method below checks the same number.',
      columns: ['What the person checks', 'Mistakes caught', 'Wrong money caught'],
      items: [
        {
          title: 'One in ten, at random',
          columns: ['**9%**', '**9%**'],
        },
        {
          title: 'The largest amounts',
          columns: ['**9%.** No better than random', '**43%.** Good for money, blind to small errors'],
        },
        {
          title: 'Those the AI is least sure about',
          columns: ['**41%.** AI can also be sure and wrong', '**40%**'],
        },
        {
          title: 'Those that break a simple rule, then random',
          columns: ['**56%.** For example, the lines do not add up to the total', '**56%**'],
        },
        {
          title: 'Those that break a rule, then the least sure',
          columns: ['**66%.** The best in 897 of 1,000 companies', '**66%**'],
        },
        {
          title: 'Those that break a rule, then half unsure, half large',
          columns: [
            '**63%**',
            '**68%.** We chose the error rates and how honest the AI\'s confidence is, so your figures will differ. [Download the test](/downloads/ai-review-test.mjs.txt) (needs Node)',
          ],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'secondary',
      heading: 'Example: Several Services Working on One Invoice Process',
      // Illustrative example, not a client project. TODO(evidence): replace or supplement with a client-approved
      // case study when one exists; never fill this with an unapproved or invented project.
      visuals: [
        {
          kind: 'run-log',
          title: 'Process trace: one supplier invoice',
          meta: ['Invoice INV-4471 (synthetic)', 'Arrived by email, $2,340', 'Manager approval above $2,000 in this demo'],
          steps: [
            { label: 'Email received', actor: 'Workflow', detail: 'The invoice is saved, and a check finds no earlier copy.', status: 'done' },
            { label: 'Invoice read', actor: 'AI', detail: 'Supplier, date, lines and total are taken from the PDF.', status: 'done' },
            { label: 'Rules checked', actor: 'Rules', detail: 'The lines add up to $2,430, not $2,340, so the invoice is held.', status: 'review' },
            { label: 'Reading corrected', actor: 'Person', detail: 'An accounts clerk compares it with the PDF. The AI had swapped two digits, so the total becomes $2,430.', status: 'done' },
            { label: 'Approval', actor: 'Person', detail: 'The manager sees the invoice, the correction and the budget.', status: 'waiting' },
            { label: 'Bill entered', actor: 'RPA bot', detail: 'The old accounting program has no API, so a bot will type it in.', status: 'skipped' },
          ],
          note: 'Synthetic data for demonstration: the invoice, amounts and limit are invented.',
        },
      ],
      content: [
        'This is an illustration, not a client case. A finance team gets supplier invoices by email and types them into an old accounting program.',
        'A workflow collects each invoice and AI reads it. Rules check the result, and an RPA bot enters it, because the program has no API. At month end, the same data feeds the payables report. Our [invoice automation](/solutions/invoice-automation) page covers this in full.',
        'The rule in step three is the kind that did best in our test. It caught a misread total that looked perfectly normal. See the same idea in [accounting firms](/industries/ai-automation-for-finance-accounting) and [professional services](/industries/ai-automation-for-professional-services).',
      ],
    },

    // ========== MARKETING ==========
    {
      type: 'grid',
      eyebrow: 'Marketing workflows',
      tone: 'ink',
      heading: 'AI Marketing Automation: What We Connect and Automate',
      subheading:
        'The same method applied to marketing: rules decide who gets what and when, AI reads and drafts, and your team approves what customers see. We work in the CRM and email platform you already have.',
      columns: ['Workflow', 'What runs by itself', 'What a person decides'],
      items: [
        {
          title: 'Lead qualification',
          columns: [
            'AI reads the inquiry and notes the need, size and urgency. Rules compare them with [your qualifying questions](/blog/lead-qualification-questions) and route the lead',
            'What counts as a good lead, and any unclear case',
          ],
        },
        {
          title: 'CRM synchronization',
          columns: [
            'Forms, ads and events create or update one contact record, with duplicates and unsubscribes checked. See [CRM automation](/solutions/crm-automation)',
            'Which system is right when two disagree',
          ],
        },
        {
          title: 'Campaign workflows',
          columns: [
            'A brief becomes tasks, drafts, approvals and a launch checklist, so nothing goes out with a missing link or the wrong list',
            'The offer, the audience and the launch',
          ],
        },
        {
          title: 'Email and personalization',
          columns: [
            'AI drafts versions by industry or interest, using only fields you hold. Messages stop when someone replies, buys or opts out',
            'Every new template and claim, before it is sent',
          ],
        },
        {
          title: 'Lead nurturing',
          columns: [
            'People who are not ready to buy get a short series tied to what they asked about. A reply, a price-page visit or a new inquiry alerts sales and pauses the series',
            'What each series says, how often it sends and when to stop',
          ],
        },
        {
          title: 'Segmentation',
          columns: [
            'Rules group contacts by what they bought, asked or did, and update the groups daily',
            'Which groups exist, and who must never be contacted',
          ],
        },
        {
          title: 'Reporting and attribution',
          columns: [
            'Spend, leads and sales are joined in one report, with the first and last source kept on each deal',
            'What the numbers mean and where the budget goes',
          ],
        },
      ],
    },
    {
      type: 'text',
      eyebrow: 'Marketing in practice',
      tone: 'secondary',
      heading: 'Where Marketing Automation Helps, and Where It Does Not',
      content: [
        'The clearest value of AI marketing automation is speed and consistency: an inquiry gets an answer while the person still cares, and follow-up no longer depends on who is in the office.',
        'Take an illustration, not a client case. A training company gets 200 inquiries a month from a web form, two ad accounts and email. Today someone copies them into the CRM twice a week. After the build, each inquiry becomes a record within minutes. AI notes the course and group size, a rule sends groups of ten or more to a salesperson, and the rest receive an approved reply with dates. The manager reviews anything the AI could not place.',
        'Know the limits before you spend money:',
        '• **It cannot fix a weak offer.** AI marketing automation sends the message you have, more often and faster.\n• **Scores need history.** With few past sales, simple rules beat a predictive lead score.\n• **Attribution is a guide.** Blocked cookies, phone calls and word of mouth leave gaps, so treat reports as evidence, not proof.\n• **Permission still applies.** Consent and opt-out rules differ by country, and every workflow checks them before sending.',
        'Agree the measures first: time to first reply, the share of leads that become meetings, unsubscribes and the sales that follow. Opens alone say little.',
        'To go deeper, see our product page on [AI marketing automation](/products/ai-marketing-automation), the [marketing automation workflows](/solutions/marketing-automation) we set up, or how [sales and marketing automation differ](/blog/sales-automation-vs-marketing-automation). Firms that sell advice work differently, with long decisions and partner approval; we cover that under [marketing for professional services firms](/industries/ai-automation-for-professional-services#ai-marketing-automation-for-firms-that-sell-expertise).',
      ],
    },

    // Points and threshold are our own illustration, not a benchmark.
    {
      type: 'grid',
      eyebrow: 'Lead scoring example',
      tone: 'paper',
      heading: 'Example: A Lead Score Your Sales Team Can Check',
      subheading:
        'Start with a score anyone can work out by hand. In this invented example for the same training company, seven points or more goes to a salesperson that day, and the rest join a nurture series.',
      columns: ['Signal', 'Points', 'Where it comes from'],
      items: [
        { title: 'Group of ten or more', columns: ['+7, enough by itself', 'AI reads it from the message, or the form asks'] },
        { title: 'Group of five to nine', columns: ['+3', 'The same'] },
        { title: 'Wants dates within three months', columns: ['+3', 'AI reads it from the message'] },
        { title: 'Uses a company email address', columns: ['+1', 'A rule checks the domain'] },
        { title: 'Viewed the price page twice', columns: ['+2', 'Website tracking, where the visitor has agreed to it'] },
        { title: 'Asks for a job or sells a service', columns: ['Not scored', 'AI flags it, and a person confirms before it leaves the list'] },
      ],
    },
    {
      type: 'text',
      eyebrow: 'Build order',
      tone: 'ink',
      heading: 'The Order We Build Marketing Workflows In',
      content: [
        'AI marketing automation usually disappoints when the sending is built first and the data is fixed later. We work the other way round:',
        '1. **Agree the words.** Marketing and sales write down what counts as a lead, a good lead and a customer.\n2. **Fix the contact record.** Duplicates are merged, and each contact has a source and a consent status.\n3. **Connect one path.** One form, one CRM and one reply, from inquiry to salesperson.\n4. **Add AI where people read or write.** It sorts inquiries and drafts replies, and a person approves each draft at first.\n5. **Test the awkward cases.** A duplicate, an unsubscribed contact, an empty form and a reply that arrives mid-series.\n6. **Compare, then extend.** We set the new figures beside the old ones before adding the next campaign.',
        'Each quarter, compare the scores with real sales. If low scores buy as often as high ones, change the points. For reports, we usually keep two sources on each deal: the first shows what made people aware of you, and the last shows what made them act. When the two disagree, that is useful, not an error.',
      ],
    },

    // ========== SYSTEM LAYERS ==========
    {
      type: 'text',
      eyebrow: 'How it works',
      tone: 'paper',
      heading: 'How an AI Process Automation System Works',
      content: [
        'Every process we build has the same five layers: something starts it, connections move the data, rules and AI do the steps, a person approves, and a log records it all. When something breaks, the layers show you where to look.',
        'It runs on a platform such as [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services). You can [host n8n yourself](https://docs.n8n.io/hosting/) if the workflow data must stay on your servers. Our [comparison of the three](/blog/n8n-vs-zapier-vs-make) covers the trade-offs. For AI steps we choose a model from OpenAI, Anthropic, Google or an open-source project.',
      ],
      figure: fig(
        'system-layers',
        'The five layers of an AI process automation system: 1 triggers such as forms, emails and schedules; 2 connections through APIs, webhooks, RPA or MCP; 3 logic and AI steps with confidence checks; 4 human approval for thresholds, low-confidence items and judgment calls; 5 logging and monitoring with alerts and a named owner.',
        1229
      ),
    },

    // ========== CHOOSING ==========
    {
      type: 'text',
      eyebrow: 'Choosing an approach',
      tone: 'ink',
      heading: 'Rules, RPA, AI or an Agent: Choosing the Right Approach',
      content: [
        'The simplest method that works is the right one. It costs less to build, is easier to test and breaks less often. We ask the questions below for each step, and stop at the first method that fits.',
        '"Do not automate" is a real answer. If a process changes every few weeks or runs a few times a month, a checklist is better. If it is broken, [improve the process first](/products/general-ai-automation/ai-process-optimization).',
        'For the closer calls, read [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) or [BPA vs RPA vs workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation). Where the path really does vary, see [AI agent platforms](/products/ai-agents-platforms).',
      ],
      figure: fig(
        'approach-decision',
        'Decision chain for choosing an automation approach: if the task changes often or runs rarely, do not automate yet; if both systems have an API, use a workflow integration; if the screen is stable but there is no API, use an RPA bot; if inputs are unstructured text or documents, add an AI step with a confidence check; if the path to the goal varies each time, consider an AI agent with approval gates.',
        1337
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Working with us',
      tone: 'secondary',
      heading: 'What Happens From the First Call to Daily Use',
      content: [
        '1. **We look at one process with you.** You hear what is worth automating and what is not.\n2. **You get a written plan.** It names the steps, systems, approvals and price. Nothing is built until you agree.\n3. **We build in your accounts.** You see it work on test data.\n4. **Your team tries to break it.** We add bad files, missing data and a system that is down.\n5. **It goes live in small steps.** A person checks more results at first, and fewer as they prove right.\n6. **Someone on your side owns it.** They get the alerts and the queue of unusual cases.',
        'Automations need care after launch. A field is renamed, a login expires or a supplier changes its invoice layout. You can keep us for this or use your own team, with the guide we leave. Our post on [monitoring AI automations](/blog/ai-automation-monitoring) lists what to watch, and [our process page](/about/our-process) has the full detail.',
      ],
    },

    // ========== RISK ==========
    {
      type: 'text',
      eyebrow: 'Risk & security',
      tone: 'paper',
      heading: 'Risk, Security and Compliance in AI Process Automation',
      content: [
        'Failures are usually quiet: a wrong total nobody checked, or a sync that stopped last week. We design for these risks:',
        '• **AI is sure but wrong.** Rules test each result, and doubtful ones go to a person.\n• **A document tries to instruct the AI.** Hidden text in an email or file can change what a model does. This is called [prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), so each AI step can only do its own small job.\n• **Too much access.** Each connection has its own account with only the rights it needs, never an employee\'s login.\n• **Decisions about people.** [GDPR Article 22](https://www.legislation.gov.uk/eur/2016/679/article/22/adopted) limits decisions made only by automated means that seriously affect someone. In our builds, a person decides.\n• **Silent stops.** Every run is logged, and a failed one alerts its owner.',
        'Compliance with rules such as GDPR or HIPAA depends on your own set-up and is confirmed for each project. This is general information, not legal advice.',
      ],
    },

    // ========== COST ==========
    {
      type: 'grid',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'AI Automation Agency Pricing: What Does It Cost?',
      subheading:
        'We quote each project and do not publish fixed prices, because one request can be a single workflow and the next a programme across several teams. You pay platforms and AI providers directly, with no mark-up from us.',
      columns: ['Type of work', 'How it is priced', 'What raises the price'],
      items: [
        {
          title: 'Free automation audit',
          columns: ['Free, for one process', 'Nothing. You can stop after it'],
        },
        {
          title: 'Assessment and roadmap',
          columns: ['By the number of processes and teams', 'Many people to interview'],
        },
        {
          title: 'One process, built and launched',
          columns: ['By its steps, systems and AI steps', 'Systems with no API, or documents in many layouts'],
        },
        {
          title: 'Several processes or teams',
          columns: ['In phases. You approve each one before the next starts', 'Approvals, exceptions and data that must stay on your servers'],
        },
        {
          title: 'Custom AI or an AI agent',
          columns: ['With testing, permissions and monitoring included', 'A larger model, more test cases or a security review'],
        },
        {
          title: 'Care after launch',
          columns: ['Agreed per project, and optional', 'How often your systems and rules change'],
        },
      ],
    },

    // ========== OPTIONS ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Do It Yourself, Buy Software or Hire an AI Automation Agency?',
      columns: ['Route', 'Right for you if', 'Watch out for'],
      items: [
        {
          title: 'Build it yourself',
          columns: [
            'It is simple, one team uses it and somebody enjoys this work. Use our [step-by-step guide](/blog/how-to-automate-a-business-process)',
            'Error handling is often skipped, and one person holds all the knowledge',
          ],
        },
        {
          title: 'Buy ready-made software',
          columns: ['Your process is common, and you can adapt to the product', 'Your data and rules live in the vendor\'s system'],
        },
        {
          title: 'Hire Clickmasters',
          columns: [
            `The process crosses several systems, needs approvals, and must keep working. We were founded in ${COMPANY_FACTS.foundingYear}, are led by [${COMPANY_FACTS.founder.name}, ${COMPANY_FACTS.founder.jobTitle}](${COMPANY_FACTS.founder.profilePath}), and have ${COMPANY_FACTS.projectsDeliveredText} across all company services, not only automation`,
            'We need time from the people who know the process. We do not train AI models from scratch, and we do not sell software licences',
          ],
        },
        {
          title: 'Hire someone else',
          columns: [
            'You want a local team on site, or a specialist in one platform',
            'Ask every agency the same questions. Our guide to [what an AI automation agency does](/blog/what-is-an-ai-automation-agency) lists them',
          ],
        },
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Process Automation FAQs',
      items: [
        {
          title: 'What is AI process automation?',
          description:
            'It is software that runs a repeating business process from start to finish. Rules move data between systems, AI handles steps that need reading, such as emails and invoices, and people approve what needs judgment.',
        },
        {
          title: 'Do you offer AI automation services for small businesses?',
          description:
            'Yes. A small business usually starts with one process, such as sorting inquiries or entering invoices. The task should repeat often and follow rules someone can explain. If a setting in your current software solves it, we will say so.',
        },
        {
          title: 'What does an AI process automation consultant do?',
          description:
            'A consultant studies how the work is done today, finds the steps worth automating and picks the simplest method for each. AI automation consulting should end with a written plan that you can use with any provider.',
        },
        {
          title: 'What is the difference between AI workflow automation and RPA?',
          description:
            'Workflow automation connects programs through their APIs. RPA uses a bot that clicks and types on the screen, for older programs and portals with no API. A changed screen can break a bot, so we use a direct connection where one exists.',
        },
        {
          title: 'Which business process should we automate first?',
          description:
            'Pick one that repeats often, follows clear rules and causes trouble when it is late or wrong. Common first choices are lead routing, invoices, regular reports and internal approvals. Avoid a process that changes every few weeks.',
        },
        {
          title: 'How do you stop AI mistakes reaching our records?',
          description:
            'We test each AI result with simple rules and send doubtful ones to a person. In our simulation, checking invoices that broke a rule, then those the AI was least sure about, caught 66% of mistakes. Checking the same number at random caught 9%. No method caught everything, so high-risk steps still need every item approved.',
        },
        {
          title: 'Do we need to replace our current software?',
          description:
            'Usually not. We work with your CRM, accounts, help desk and email. We connect through an API where there is one and use a bot where there is not. We confirm this for each system before you commit.',
        },
        {
          title: 'How much do AI automation services cost?',
          description:
            'The price depends on the number of steps and systems, how varied the documents are, the approvals needed and whether you want care after launch. We do not publish fixed prices. After the free audit you get a written quote with the scope, usage costs and support terms, if there is a fit.',
        },
        {
          title: 'How long does an AI automation project take?',
          description:
            'One workflow between two systems with APIs is much quicker than a process across several teams with old software. Getting access and time with the process owner often matters most. We agree the timeline in your proposal, before any build starts.',
        },
        {
          title: 'Is our data safe with AI automation?',
          description:
            'We give each step only the access it needs, keep logins in a secure store and limit what each AI step can do. If data must stay on your servers, n8n can be hosted there and AI steps can use an open-source model. Text sent to an outside AI provider is covered by that provider\'s terms, which we check with you.',
        },
        {
          title: 'Who owns the automations when the project ends?',
          description:
            'You do. They run in your accounts, and you receive the guide and full access. You can keep us for changes, use your own team or move to another provider.',
        },
        {
          title: 'Does your service include AI marketing automation?',
          description:
            'Yes. We connect your forms, CRM, email platform and reports, then add AI where messages need reading or drafting. Your team approves templates, offers and audiences. We do not sell a marketing platform or run your ad accounts.',
        },
        {
          title: 'Is AI process automation the same as an AI agent?',
          description:
            'No. Process automation follows a path you set, with AI in certain steps. An AI agent chooses its own next step, which suits open-ended work but is harder to test and control. We suggest an agent only when the path varies too much to map.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With One Process',
      subheading:
        'Tell us about one process that wastes your team\'s time, from supplier invoices to AI marketing automation. In a free audit we will say what is worth automating, what is not, and which method we would use. If there is a fit, you get a scoped proposal.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
