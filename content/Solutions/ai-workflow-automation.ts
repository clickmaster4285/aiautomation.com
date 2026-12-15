// content/Solutions/ai-workflow-automation.ts
// Solution hub: /solutions/ai-workflow-automation, rendered with the pillar template (`pillar` below; see
// app/solutions/[service]/page.tsx). Child pages: /solutions/ai-workflow-automation/with-zapier, with-n8n, with-hubspot,
// with-salesforce and for-<industry> (noindex).
// Primary keyword: "AI workflow automation" (bare, informational), angled on examples and use cases: "AI workflow automation
// examples", "AI workflow automation use cases", "how AI workflow automation works", AI steps inside rule-based workflows.
// Not targeted here (link, do not target): "AI workflow automation services" (/services/ai-workflow-automation),
// "AI workflow automation software" (/products/ai-workflow-business-process-automation/ai-workflow-automation-software),
// "intelligent process automation", "AI task automation", business process automation and RPA (their own pages).
// See seo-content/ai-workflow-automation-solution-seo/05-cannibalization-audit.md.
// Source package: seo-content/ai-workflow-automation-solution-seo/. Diagrams: scripts/content-images/pages/ai-workflow-automation-solution.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or guarantees.
// Laws, platform features and research figures are dated and sourced in file 06; re-check them before relying on them.
import type { ServiceContent, SolutionPageContent } from '@/content/type';

const IMG = '/images/solutions/ai-workflow-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

const TITLE = 'AI Workflow Automation Examples and Use Cases | Clickmasters';
const DESCRIPTION =
  'AI workflow automation explained with real examples by team: what AI steps do, where rules are better, where a person decides, and how to test it safely.';

const pillar: ServiceContent = {
  slug: 'ai-workflow-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: TITLE,
  metaDescription: DESCRIPTION,
  keywords:
    'ai workflow automation, ai workflow automation examples, ai workflow automation use cases, ai in workflow automation, ai workflows for business, ai inbox triage, ai document intake, human in the loop automation, zapier ai workflows, n8n ai workflows',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Workflow Automation: Real Examples of Where AI Helps and Where Rules Win',
      subheading:
        'AI workflow automation adds AI steps to an ordinary automated workflow so it can handle what rules cannot: reading a free-text email, pulling the fields out of an invoice, summarising a call or drafting a reply. Rules still do everything that must be exact, such as moving data, applying prices and sending approved messages, and a person decides wherever a mistake would matter. This page shows how that works, with examples by team, and how to test it before you trust it.',
      stats: [
        { label: 'WHAT', value: 'AI steps that read, classify, extract, summarise and draft' },
        { label: 'TOOLS', value: 'Zapier, Make, n8n, HubSpot, Salesforce, Power Automate' },
        { label: 'CONTROL', value: 'Checked outputs; a person on anything high-stakes' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See AI workflow automation services', link: '/services/ai-workflow-automation' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Workflow Automation at a Glance',
      content: [
        '• **What it is:** an automated workflow with one or more AI steps, used only where the input varies too much for rules.\n• **Common use cases:** shared inbox triage, enquiry qualification, document and invoice intake, call and meeting notes into the CRM, ticket routing and first drafts of replies.\n• **What stays as rules:** moving data, calculations, prices, dates, permissions and anything sent without review.\n• **Where people decide:** money, customers\' rights, hiring, health and anything the AI is unsure about.\n• **How it is kept safe:** AI output is checked against a fixed format, tested on your own past examples and sampled after launch.\n• **Where it runs:** on [Zapier](/solutions/ai-workflow-automation/with-zapier), Make, [n8n](/solutions/ai-workflow-automation/with-n8n), [HubSpot](/solutions/ai-workflow-automation/with-hubspot), [Salesforce](/solutions/ai-workflow-automation/with-salesforce) or Power Automate.\n• **If you want it built:** see our [AI workflow automation services](/services/ai-workflow-automation) or start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== HOW IT WORKS ==========
    {
      type: 'text',
      eyebrow: 'How it works',
      tone: 'paper',
      heading: 'How AI Workflow Automation Works: Rules, AI Steps and People',
      content: [
        'A traditional automated workflow follows fixed rules: when a form is submitted, create a contact, assign an owner, send a confirmation. It breaks when the input is free text, a scanned document or a message that could mean several things. AI workflow automation keeps those rules and adds an AI step at the point where something has to be read and understood. Every run follows the same shape:',
        '• **Each run.** A trigger arrives: an email, form, file or event. An AI step reads it, picks a category from a fixed list and extracts the fields the next steps need. Rules check that output: is every required field present, is the category one of the allowed ones, does the order number exist? Anything unclear or high-stakes goes to a person. Then rules do the rest: update the CRM or help desk, create the task, send the approved reply.\n• **Around the runs.** Every input, output and decision is logged. Alerts fire on errors, unusual volume and AI cost. A person checks a sample of the items handled automatically. Corrections feed back into the rules, prompts and examples, and a fixed test set is re-run before any change goes live.',
        'The AI does the reading. The workflow provides structure, controls and an audit trail. People keep the decisions that matter.',
      ],
      figure: fig(
        'workflow-anatomy',
        'How an AI workflow combines rules, AI steps and people. Each run: a trigger such as an email, form, file or event arrives; AI reads it, classifies it and extracts the fields; rules check the output and thresholds; unclear or high-stakes items go to a person to review; and rules update systems and send replies. Around the runs: every input, output and decision is logged; alerts fire on errors, volume and AI cost; people check a sample of items handled automatically; corrections feed rules, prompts and examples; and a fixed test set is re-run before any change goes live.',
        1229,
        'AI reads what varies, rules do what must be exact, and a person decides where a mistake would matter.'
      ),
    },

    // ========== WHAT AI STEPS DO ==========
    {
      type: 'features',
      eyebrow: 'What AI steps do',
      tone: 'secondary',
      heading: 'Six Things an AI Step Can Do in a Workflow',
      subheading:
        'Almost every useful AI workflow uses one or more of these. Each one returns a fixed set of fields that the rest of the workflow can check.',
      items: [
        {
          title: 'Classify',
          description:
            'Decide what an email, ticket or form is about, from a fixed list of categories, with the reason attached.',
          icon: 'GitBranch',
          link: '/solutions/customer-support-automation',
        },
        {
          title: 'Extract',
          description:
            'Pull names, dates, amounts, order numbers and line items out of emails, PDFs and scans into named fields.',
          icon: 'FileText',
          link: '/solutions/document-automation',
        },
        {
          title: 'Summarise',
          description:
            'Turn a call, meeting, long thread or ticket history into a short summary and a list of actions for the record.',
          icon: 'BookOpen',
          link: '/solutions/crm-automation',
        },
        {
          title: 'Draft',
          description:
            'Write a first reply, recap or update from approved information, for a person to edit and send.',
          icon: 'MessageSquare',
          link: '/products/ai-workflow-business-process-automation/ai-task-automation',
        },
        {
          title: 'Match',
          description:
            'Find the customer, order, supplier or past case an item belongs to when names and references do not match exactly.',
          icon: 'Database',
          link: '/solutions/invoice-automation',
        },
        {
          title: 'Prioritise',
          description:
            'Flag urgency, sentiment or risk so rules can route the item to the right queue and the right person first.',
          icon: 'Target',
          link: '/products/ai-workflow-business-process-automation/ai-workflow-automation-software',
        },
      ],
    },

    // ========== EXAMPLES BY TEAM ==========
    {
      type: 'grid',
      eyebrow: 'Examples',
      tone: 'ink',
      heading: 'AI Workflow Automation Examples by Team',
      subheading: 'Common use cases from our audits, with what the AI does, what rules do and where a person decides.',
      columns: ['Team and workflow', 'AI step', 'Rules do', 'A person decides'],
      items: [
        {
          title: 'Support: shared inbox',
          columns: [
            'Reads each email, picks the topic and urgency, extracts the order number and drafts a reply',
            'Create the ticket, link the order, route to the right queue',
            'Agents edit and send replies; unclear emails go to a person first',
          ],
        },
        {
          title: 'Sales: new enquiry',
          columns: [
            'Summarises what the enquirer needs and checks it against your qualifying questions',
            'Create the contact and deal, assign the owner, book the follow-up task',
            'The rep decides whether and how to respond',
          ],
        },
        {
          title: 'Finance: supplier invoices',
          columns: [
            'Extracts supplier, invoice number, amounts and line items from the PDF',
            'Match to the purchase order, check totals, post the draft bill',
            'Mismatches and anything above a limit go to finance to approve',
          ],
        },
        {
          title: 'Operations: delivery exceptions',
          columns: [
            'Reads carrier emails and notes, classifies the problem and the affected order',
            'Update the order, alert the account owner, start the right checklist',
            'Ops decides on refunds, reshipments and what the customer is told',
          ],
        },
        {
          title: 'Professional services: new matter or client intake',
          columns: [
            'Extracts the parties, deadlines and request type from the intake form or email',
            'Run the conflict search, create the record, request missing documents',
            'A fee earner reviews the conflict result and accepts the work',
          ],
        },
        {
          title: 'Management: meetings and calls',
          columns: [
            'Summarises the call and lists decisions, owners and dates',
            'Write the summary to the CRM or project, create the tasks',
            'The meeting owner checks the actions before they are sent',
          ],
        },
        {
          title: 'HR: job applications',
          columns: [
            'Extracts experience and skills into a standard summary; no scoring of candidates',
            'File the application, acknowledge it, schedule the review',
            'People make every shortlisting and rejection decision',
          ],
        },
      ],
    },

    // ========== WHAT AN AI STEP RETURNS ==========
    {
      type: 'text',
      eyebrow: 'Inside an AI step',
      tone: 'paper',
      heading: 'What an AI Step Returns, and How the Workflow Checks It',
      content: [
        'The difference between an AI workflow you can trust and one you cannot is what happens between the AI step and the next action. We never let free text from a model drive an action directly. Instead:',
        '• **A fixed format.** The AI step must return named fields, for example category, order number, amount, urgency and a one-line reason, in a format the workflow can read. Most AI providers can now enforce this format.\n• **A fixed list of answers.** Categories, queues and actions come from a list you approve. An answer outside the list is treated as "unsure".\n• **Checks against your systems.** Rules confirm that the order exists, the customer matches, the amounts add up and required fields are filled.\n• **Review thresholds set on your own examples.** We run the step over real past items with known right answers and set the point at which items go to a person from those results, not from the model\'s own sense of how sure it is.\n• **A reason on every decision.** The AI\'s reason is stored with the item so reviewers and auditors can see why it went where it did.\n• **Fallbacks.** If the AI service is slow or down, items wait in a queue or go to a person; nothing is dropped and nothing is guessed.',
        'If you are choosing between platforms for these steps, our guide to [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make) compares them.',
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'secondary',
      heading: 'Example: AI Triage for a Shared Inbox at a 25-Person Wholesaler',
      content: [
        'Take a wholesaler with twenty-five staff and one shared inbox for orders, delivery questions, returns, invoices and supplier messages. One person reads every email each morning and forwards it, and anything that arrives while they are away waits.',
        '1. **Trigger:** each new email starts the workflow.\n2. **Read:** an AI step picks one category from a fixed list (new order, delivery question, return, invoice query, supplier, other), extracts the customer, order number and amounts, rates urgency and gives a one-line reason.\n3. **Check:** rules confirm the order number exists and belongs to that customer. A missing or mismatched order number, an answer outside the list or a category with poor test results sends the email to a person.\n4. **Route:** rules create the ticket or order task in the right queue, link the customer and order, and flag urgent items.\n5. **Draft:** for delivery questions, a reply is drafted from the live order status for the team member to check and send. Nothing goes to a customer without a person.\n6. **Learn:** each week a sample of auto-routed emails is checked; mistakes are added to the test set and the rules or prompt are adjusted.',
        'The inbox is sorted the moment mail arrives, people still answer every customer, and the team can see why each email went where it did. This example is an illustration, not a client case. The same pattern suits [e-commerce](/industries/ai-automation-for-ecommerce), [professional services](/industries/ai-automation-for-professional-services) and [finance teams](/industries/ai-automation-for-finance-accounting).',
      ],
    },

    // ========== BY PLATFORM ==========
    {
      type: 'grid',
      eyebrow: 'By platform',
      tone: 'paper',
      heading: 'AI Steps in Zapier, Make, n8n, HubSpot, Salesforce and Power Automate',
      subheading:
        'Our rule: add AI steps to the platform you already use. How each one bills for AI matters as much as its features. Details below are as published in December 2026 and depend on your plan.',
      columns: ['Platform', 'How AI steps work', 'How AI usage is billed', 'Worth knowing'],
      items: [
        {
          title: 'Zapier',
          columns: [
            'AI by Zapier steps sit inside a Zap; Zapier Agents have been folded into the same AI step',
            'Since 15 June 2026, AI steps cost 1, 3 or 5 tasks depending on the model tier chosen, and tool calls add to that. Triggers, filters and paths do not count as tasks',
            'New AI steps default to the middle tier, so check the tier on every step. See [Zapier workflow automation with AI](/solutions/ai-workflow-automation/with-zapier)',
          ],
        },
        {
          title: 'Make',
          columns: [
            'AI modules and Make AI Agents within a scenario, with your own AI provider key or Make\'s',
            'Make bills in credits, which replaced operations on 27 August 2025. With Make\'s AI provider, credits vary with the amount of text processed and the model',
            'Using your own provider key on paid plans separates AI cost from Make\'s bill',
          ],
        },
        {
          title: 'n8n',
          columns: [
            'An AI Agent node and AI nodes, with the option to wait for a person\'s approval before an AI tool runs',
            'n8n\'s cloud plans charge per workflow execution, however many steps it has; AI provider usage is paid separately',
            'Can be self-hosted for data control, under n8n\'s Sustainable Use License rather than an open-source licence. See [n8n workflow automation with AI](/solutions/ai-workflow-automation/with-n8n)',
          ],
        },
        {
          title: 'HubSpot',
          columns: [
            'AI actions inside HubSpot workflows, such as summarising a record',
            'AI workflow actions need a Professional or Enterprise hub and use HubSpot Credits; if credits run out, the action fails',
            'Watch credit use alongside other AI features. See [HubSpot workflow automation with AI](/solutions/ai-workflow-automation/with-hubspot)',
          ],
        },
        {
          title: 'Salesforce',
          columns: [
            'Prompt Builder templates can be called as actions in Flow; Agentforce adds agent actions',
            'Agentforce usage is billed in Flex Credits per action; check how your edition bills prompts run from Flow',
            'Needs Prompt Builder enabled and the right permissions. See [Salesforce workflow automation with AI](/solutions/ai-workflow-automation/with-salesforce)',
          ],
        },
        {
          title: 'Power Automate',
          columns: [
            'The "Run a prompt" action in a flow, with "Start and wait for an approval" for human review',
            'AI Builder add-on and seeded credits reached end of life on 1 November 2026 (existing credits honoured to contract end) and are being replaced by Copilot Credits; if neither is available, AI actions fail',
            'Check which credits your Microsoft licence includes before relying on AI actions',
          ],
        },
        {
          title: 'Custom code',
          columns: [
            'Direct calls to OpenAI, Anthropic, Google or other providers from your own service',
            'You pay the AI provider directly for usage, plus hosting',
            'Most control over data, format checks and testing; needs someone to maintain it',
          ],
        },
      ],
    },

    // ========== EVIDENCE ==========
    {
      type: 'text',
      eyebrow: 'The evidence',
      tone: 'secondary',
      heading: 'What Research Says About AI in Everyday Work',
      content: [
        'Three findings explain both why AI steps are worth adding and why they need controls:',
        '• **AI helps most on well-defined, repetitive work.** In a study of 5,172 customer support agents published in the Quarterly Journal of Economics in 2025, Brynjolfsson, Li and Raymond found that access to an AI assistant increased issues resolved per hour by 15% on average, and by about 30% for less experienced workers.\n• **AI makes people worse on tasks it cannot do well.** In a pre-registered experiment with 758 Boston Consulting Group consultants, published as a Harvard Business School working paper in 2023, Dell\'Acqua and colleagues found that on tasks inside AI\'s capabilities, consultants using AI completed 12.2% more tasks, 25.1% faster and at more than 40% higher quality. On a task outside them, consultants using AI were 19 percentage points less likely to get the right answer. Knowing which steps are which is the whole job.\n• **Autonomy without controls gets cancelled.** In June 2025, Gartner predicted that over 40% of agentic AI projects will be cancelled by the end of 2027, because of escalating costs, unclear business value or inadequate risk controls.',
        'So we put AI at the steps where it reads and drafts, keep rules and people around it, and test it on your own examples before it acts.',
        'You will see bigger claims quoted everywhere, such as "AI automation saves 40% of time" or "95% of AI pilots fail". We could not trace the first to any study, and the second measures something narrower than the headline suggests, so we do not use them. In the audit we measure your own figures.',
      ],
    },

    // ========== WORKFLOW VS AGENT ==========
    {
      type: 'text',
      eyebrow: 'Workflow or agent?',
      tone: 'paper',
      heading: 'AI Workflow or AI Agent: Which Does the Job Need?',
      content: [
        'An AI workflow follows steps you defined, with AI at a few of them. An AI agent is given a goal and a set of tools and decides its own steps. Agents are useful when the path genuinely changes from case to case, such as researching an account or working through a multi-step support request. But they are harder to test, harder to explain and more exposed to manipulation, because the model chooses what to do next.',
        'Most business processes we see in audits have a known path with a few points that need reading, which is exactly what a workflow handles well. Our rule: use a workflow when you can draw the steps, and consider an agent only for the part you cannot, inside the same controls. Read more in [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) or see [AI agents](/solutions/ai-agents).',
      ],
    },

    // ========== RISK AND LAW ==========
    {
      type: 'text',
      eyebrow: 'Security and law',
      tone: 'ink',
      heading: 'Security, Data and the Law: Rules for AI Steps in Workflows',
      content: [
        'An AI step reads whatever arrives, including emails and files written by strangers, and often handles personal data. The risks and rules most businesses doing this meet, as of December 2026:',
        '• **Prompt injection.** The OWASP Top 10 for LLM applications, updated in August 2026, ranks prompt injection first: instructions hidden in an email or file can change what the AI does, and OWASP says it is unclear whether there is a fool-proof way to prevent it. "Excessive agency", giving AI more functions, permissions or autonomy than it needs, is now third, and OWASP recommends a person approves high-impact actions.\n• **Correct format is not correct content.** OpenAI, Anthropic and Google can now force AI output into a fixed format, but all three warn that the values inside can still be wrong, so each one must be checked.\n• **AI\'s stated confidence is unreliable.** Research presented at ICLR 2024 found that when language models say how confident they are, they tend to be overconfident, so review thresholds come from testing, not from the model.\n• **Decisions about people.** Under GDPR Article 22, people have the right not to be subject to a decision based solely on automated processing that has legal or similarly significant effects, and to human intervention. In the UK, the Data (Use and Access) Act 2025 replaced that article with new Articles 22A to 22D from 5 February 2026, with safeguards including the right to a human review and to contest the decision.\n• **EU AI Act.** Since 2 February 2025, organisations using AI must support their staff\'s AI literacy, a duty softened by the 2026 amendments. Transparency duties for AI that interacts with people or generates content apply from 2 August 2026, and the high-risk rules, which cover AI used in hiring, now apply from 2 December 2027.\n• **AI provider terms.** Which provider, which region, whether your data is kept or used for training, and whether a data processing agreement is in place are settled before any personal data is sent.',
        'Our defaults: AI output never triggers an action without format and system checks, AI steps get only the permissions they need, decisions about people stay with people, and your legal adviser confirms the rules for your markets. We do not provide legal advice.',
      ],
    },

    // ========== READINESS ==========
    {
      type: 'text',
      eyebrow: 'Is it ready?',
      tone: 'secondary',
      heading: 'Is a Workflow Ready for AI? Five Questions',
      content: [
        'Adding AI to a workflow that does not need it makes it slower, costlier and less predictable. We ask these questions in the audit, in this order, before recommending anything.',
        'If the process spans several teams and approvals, it may need [business process automation services](/services/business-process-automation) rather than a single workflow, and if the only way into a system is its screen, [robotic process automation](/services/robotic-process-automation).',
      ],
      figure: fig(
        'readiness-questions',
        'Five questions before adding AI to a workflow: if the inputs always follow the same format, use plain rules rather than AI; if a wrong answer would cost money, safety or trust, keep a person approving; if there are no past examples with known right answers, collect them first because nothing can be tested without them; if the workflow handles personal or sensitive data, check provider data terms, region, retention and the law; and if it is only a handful of items a week, a template or checklist will do.',
        1321
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'From Example Set to Live Workflow: Six Phases, Each With a Gate',
      content: [
        'AI workflows follow the same published process as all our work, with one addition: a test set. In discovery we collect real past examples with the right answers. The workflow must pass that set before it is tested by your team, and it is re-run before every later change. At launch, the workflow usually runs in "shadow" first, making its decisions alongside the person without acting, or with every item reviewed, before it is trusted to act on its own.',
        'How long each phase takes depends on the number of inputs, systems and AI steps, the examples available and how quickly access and approvals are given, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an AI workflow project with the gate after each: discovery of inputs, volumes, systems, decisions and real past examples; strategy and design of AI steps, rules, review thresholds, the test set and data terms, approved by the process owner; development of the workflow, prompts and checks in your accounts until it passes the test set; testing on past examples, edge cases, bad inputs and outages (team signs off); deployment in shadow mode or with every item reviewed before automation; and monitoring of accuracy on samples, review rate, errors and AI cost.',
        1127
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for an AI Workflow',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We review the inputs, volumes, systems, who decides what today, and collect real past examples with the right answers',
            'Agreement on the first workflow and how accuracy is measured',
          ],
        },
        {
          title: '2. Strategy and design',
          columns: [
            'We define which steps are rules, AI or people, the output format, allowed answers, review thresholds, the test set and data terms',
            'The process owner approves in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build the workflow, prompts, checks, logs and alerts in accounts your business owns',
            'The workflow passes the agreed test set',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Past examples, edge cases, bad and hostile inputs, missing data and an AI service outage',
            'Your team signs off on routing, drafts and review rules',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Shadow mode or review of every item first, then automation category by category as results allow',
            'A named owner, working alerts and a review queue',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review sampled accuracy, review rate, corrections, errors and AI cost. Scope and terms are agreed per project',
            'Regular review and the next workflow',
          ],
        },
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'paper',
      heading: 'After Launch: How to Tell If an AI Workflow Is Working',
      content: [
        'Inputs change, AI models are updated and new categories appear, so an AI workflow needs watching in a way a plain rule does not. These are the measures we review with clients, against your own figures from before launch:',
        '• **Sampled accuracy:** of the items handled automatically, how many a person would have handled the same way.\n• **Review rate:** the share of items sent to a person, and whether it is falling as the workflow improves.\n• **Corrections:** what reviewers change, which becomes the next set of test examples.\n• **Time to handle:** how long items wait before someone or something acts on them.\n• **Errors and fallbacks:** failed runs, AI service time-outs and items stuck in a queue.\n• **AI and platform cost:** usage per item, so a change in volume or model does not surprise you.',
        'Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. You pay your workflow platform and AI providers directly.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three Common AI Workflow Mistakes and How to Avoid Them',
      subheading: 'These are the reasons AI workflows do the wrong thing confidently, or break without anyone noticing.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Trusting the model\'s own confidence',
          columns: [
            'The AI sounds sure and is wrong, and nothing goes to review',
            'Review thresholds set on your own labelled examples, plus checks on the output',
          ],
        },
        {
          title: 'Letting AI output act unchecked',
          columns: [
            'An email or file tells the AI to do something, and the workflow does it',
            'Output checked against a fixed format, a fixed list of allowed actions, and approval for anything involving money',
          ],
        },
        {
          title: 'No test set',
          columns: [
            'A prompt or model change quietly breaks cases that used to work',
            'A fixed set of past examples re-run before every change goes live',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common AI workflow mistakes: trusting the model\'s own confidence, avoided with review thresholds set on your own labelled examples and checks on the output; letting AI output act unchecked, avoided by checking output against a schema, a fixed list of allowed actions and approval for anything involving money; and having no test set, avoided by re-running a fixed set of past examples before every change goes live.',
        977
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Drives the Cost of AI Workflow Automation',
      content: [
        'There are two kinds of cost: building the workflow once, and running it every day. We do not publish fixed prices for the build, because one project is a single inbox on Zapier and another is document intake across several systems with strict data rules. Every proposal ties the fee to concrete deliverables. Running costs are paid by you directly to each provider, with no mark-up.',
        'What moves the cost:',
        '• **Number of AI steps and categories.** Each needs examples, tests and review rules.\n• **Inputs.** Clean emails are simpler than scanned documents, handwriting or several languages.\n• **Systems.** Each CRM, help desk, ERP or document store to read from or write to adds connection work.\n• **Data rules.** Personal or sensitive data can mean specific AI providers, regions or self-hosting.\n• **Running volume.** Workflow platforms charge per task, operation, credit or execution, and AI providers per amount of text processed, so volume drives the monthly bill.\n• **Review and monitoring.** Review queues, sampling and dashboards add set-up and pay back in trust.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at the workflow, the inputs and your tools, tell you whether AI is needed at all, and give you a scoped proposal if there is a fit. For how we run these projects, see [AI workflow automation services](/services/ai-workflow-automation).',
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'ink',
      heading: 'When AI Workflow Automation Is the Wrong Answer',
      content: [
        'We would rather say no early than add AI where it does not belong. AI workflow automation is probably not right if:\n• **The inputs are already structured.** Forms with fixed fields, system events and spreadsheets are handled better and more cheaply by plain rules.\n• **You want AI to make final decisions about people.** Hiring, credit, insurance, health or access decisions stay with people, and the law may require it.\n• **You want it to act without anyone watching.** If nobody will own the review queue and alerts, mistakes will build up unseen.\n• **The volume is tiny.** A few items a week rarely pays back the build and testing.\n• **You need a fully autonomous agent.** We build agents only inside the same controls; see [AI agents](/solutions/ai-agents).',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Plain Rules, AI Steps, RPA or an AI Agent: Which Fits the Workflow?',
      subheading: 'Four ways to automate a workflow, compared on what each handles well and where it struggles.',
      columns: ['Approach', 'Best for', 'Where it struggles'],
      items: [
        {
          title: 'Plain rules',
          columns: [
            'Structured inputs, exact steps, data moved between apps with APIs',
            'Free text, documents and anything that needs reading',
          ],
        },
        {
          title: 'Rules plus AI steps',
          columns: [
            'Known steps where a few points need reading, classifying or drafting',
            'Needs examples, output checks and someone to own review',
          ],
        },
        {
          title: 'Robotic process automation (RPA)',
          columns: [
            'Systems with no API, where the only way in is the screen',
            'Breaks when screens change; still needs AI or people for unstructured input',
          ],
        },
        {
          title: 'AI agent',
          columns: [
            'Goals where the path really varies case by case',
            'Harder to test, explain and protect; needs tight limits on what it can do',
          ],
        },
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related Solutions and Guides',
      content: [
        '• **AI workflows by platform:** [Zapier](/solutions/ai-workflow-automation/with-zapier), [n8n](/solutions/ai-workflow-automation/with-n8n), [HubSpot](/solutions/ai-workflow-automation/with-hubspot) and [Salesforce](/solutions/ai-workflow-automation/with-salesforce).\n• **Having it built:** [AI workflow automation services](/services/ai-workflow-automation), [business process automation services](/services/business-process-automation) and [robotic process automation](/services/robotic-process-automation).\n• **Software:** [AI workflow and business process automation](/products/ai-workflow-business-process-automation), [AI workflow automation software](/products/ai-workflow-business-process-automation/ai-workflow-automation-software), [AI task automation](/products/ai-workflow-business-process-automation/ai-task-automation) and [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation).\n• **Use cases in depth:** [customer support automation](/solutions/customer-support-automation), [document automation](/solutions/document-automation), [invoice automation](/solutions/invoice-automation), [CRM automation](/solutions/crm-automation) and [AI agents](/solutions/ai-agents).\n• **Platforms and guides:** [Zapier automation](/platforms/zapier-automation-services), [Make automation](/platforms/make-automation-services), [n8n automation](/platforms/n8n-automation-services), [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) and [workflow automation ROI](/blog/workflow-automation-roi).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Workflow Automation FAQs',
      items: [
        {
          title: 'What is AI workflow automation?',
          description:
            'AI workflow automation is an automated workflow with one or more AI steps that read, classify, extract, summarise or draft, used where the input varies too much for fixed rules. Rules still handle the exact steps, such as moving data and sending approved messages, and people decide where a mistake would matter.',
        },
        {
          title: 'How is it different from regular workflow automation?',
          description:
            'Regular workflow automation follows fixed rules and needs structured input, such as form fields or system events. AI workflow automation adds steps that can read free text, documents and messages, then hands a fixed set of fields back to the rules. Most of a good AI workflow is still plain rules.',
        },
        {
          title: 'What are some examples of AI workflow automation?',
          description:
            'Common examples are sorting a shared inbox and drafting replies, qualifying new enquiries, pulling data from supplier invoices and matching them to orders, summarising calls into the CRM, routing support tickets, handling delivery exceptions and summarising job applications for a person to review.',
        },
        {
          title: 'Which steps should stay as rules rather than AI?',
          description:
            'Anything that must be exact: moving values between systems, calculations, prices, dates, permissions and messages sent without review. AI adds cost and a chance of error there for no gain. Use AI only where something has to be read or written in natural language.',
        },
        {
          title: 'How accurate are AI steps?',
          description:
            'It depends on the task and your inputs, so we measure it rather than assume it. We run each AI step over real past examples with known right answers, set review thresholds from those results and sample items after launch. The AI\'s own statement of how sure it is is not a reliable guide.',
        },
        {
          title: 'When does a person need to review what the AI does?',
          description:
            'Always for decisions about money, customers\' rights, hiring, health or access, for anything sent to a customer until it has been proven, and for any item the checks flag as unclear. Review can be reduced category by category as sampled accuracy shows it is safe, and it can always be put back.',
        },
        {
          title: 'What happens when the AI gets something wrong or the service is down?',
          description:
            'Wrong or unclear answers are caught by format and system checks and sent to a person, and every decision is logged with the AI\'s reason. If the AI service is slow or unavailable, items wait in a queue or go to a person, so nothing is dropped or guessed. Mistakes found in review become new test examples.',
        },
        {
          title: 'Is it safe to send our data to an AI provider?',
          description:
            'It can be, with the right set-up. Before any personal data is sent, we agree which provider and region to use, whether data is kept or used for training, and whether a data processing agreement is in place. Sensitive workflows can use stricter providers, redaction or self-hosted tools.',
        },
        {
          title: 'Zapier, Make or n8n: which is best for AI workflows?',
          description:
            'Each works. Zapier is quickest to start and bills AI steps in tasks by model tier. Make suits visual, branching scenarios and bills in credits. n8n bills per execution and can be self-hosted for data control. The best choice is usually the one you already use, unless its billing or data rules rule it out.',
        },
        {
          title: 'What is the difference between an AI workflow and an AI agent?',
          description:
            'An AI workflow follows steps you defined, with AI at a few of them. An AI agent is given a goal and tools and decides its own steps. Workflows are easier to test, explain and secure, so we use them when the steps can be drawn, and agents only for the parts that genuinely vary, inside the same controls.',
        },
        {
          title: 'What does AI workflow automation cost to run?',
          description:
            'Running costs come from the workflow platform, which charges per task, operation, credit or execution, and the AI provider, which charges for the amount of text processed. Both rise with volume and model choice. You pay providers directly. The build is quoted per project after a free audit.',
        },
        {
          title: 'Is AI workflow automation worth it for a small business?',
          description:
            'Often, if a few people spend real time each week reading and sorting emails, documents or requests. If inputs are already structured or volumes are a handful a week, plain rules or a checklist are cheaper. The audit tells you which applies.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Out Which of Your Workflows Needs AI, and Which Does Not',
      subheading:
        'Book a free automation audit. We look at the workflow, the inputs and your tools, find where people spend time reading and sorting, then send back which steps should be rules, AI or people, how to test it, and a scoped proposal. If AI is not needed, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};

/** /solutions/ai-workflow-automation: hub entry for the /solutions cards, sitemap and metadata; the page renders `pillar`. */
export const aiWorkflowAutomation: SolutionPageContent = {
  url: '/solutions/ai-workflow-automation',
  titleTag: TITLE,
  metaDescription: DESCRIPTION,
  primaryKeyword: 'ai workflow automation',
  sections: {},
  relatedSolutions: [
    { slug: 'business-process-automation', title: 'Business Process Automation', description: 'Processes that cross teams and systems, with approvals, hand-offs and controls built in.' },
    { slug: 'document-automation', title: 'Document Automation', description: 'Generate, route and file documents from your own data and templates, with review where it counts.' },
    { slug: 'customer-support-automation', title: 'Customer Support Automation', description: 'Ticket routing, replies and handoffs built into your help desk, with agents on every judgement call.' },
  ],
  page: { schema: { name: 'AI Workflow Automation', serviceType: 'AI Workflow Automation' }, blocks: [] },
  pillar,
};
