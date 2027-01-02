// content/Solutions/ai-agents.ts
// Solution hub: /solutions/ai-agents, rendered with the pillar template (`pillar` below; see
// app/solutions/[service]/page.tsx). Child pages: /solutions/ai-agents/for-<industry> (noindex).
// Primary keyword: "ai agents" (bare, informational), angled on examples and use cases by department and industry,
// what is and is not an agent, how to choose the first task and what the research says: "ai agent examples",
// "ai agents use cases", "examples of ai agents in business", "ai agent vs workflow", "agent washing".
// Not targeted here (link, do not target): "AI agent development (services/company)" (/services/ai-agent-development),
// "AI agents for business" (/products/ai-agents-platforms), "AI agent platform", "autonomous AI agents",
// "enterprise AI agents", "multi-agent systems" (their /products/ai-agents-platforms/* pages), workflow examples
// (/solutions/ai-workflow-automation), chat (/solutions/ai-chatbots), phone (/solutions/ai-voice-agents).
// See content/seo-content/ai-agents-solution-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/ai-agents-solution-seo/. Diagrams: scripts/content-images/pages/ai-agents-solution.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or guarantees.
// Laws, platform features and research figures are dated and sourced in file 06; re-check them before relying on them.
import type { ServiceContent, SolutionPageContent } from '@/content/type';

const IMG = '/images/solutions/ai-agents';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

const TITLE = 'AI Agents: Examples and Use Cases | Clickmasters';
const DESCRIPTION =
  'AI agents explained with examples by department and industry, how they differ from workflows and chatbots, how to choose the first task, and the rules.';

const pillar: ServiceContent = {
  slug: 'ai-agents',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: TITLE,
  metaDescription: DESCRIPTION,
  keywords:
    'ai agents, ai agent examples, ai agents use cases, examples of ai agents in business, ai agent vs chatbot, agent washing, what are ai agents, ai agents for small business',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Agents: Worked Examples, Use Cases and How to Choose the First Task',
      subheading:
        'An AI agent is given a goal and a set of tools, and decides its own next step until the task is finished or it needs a person. That is what separates it from a chatbot, which answers, and a workflow, which follows the path you drew. This page shows what AI agents do well in each department and industry, how to tell a real agent from a relabelled one, how to choose the first task, and what the research says about how reliable they are.',
      stats: [
        { label: 'WHAT', value: 'Software that chooses its next step towards a goal' },
        { label: 'BEST FOR', value: 'Varied tasks across a few systems' },
        { label: 'CONTROL', value: 'Approval on anything risky' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],                                                                                                                                                                     
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See AI agent development', link: '/services/ai-agent-development' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Agents at a Glance',
      content: [
        '• **What they are:** software that uses a language model to decide the next step of a task and tools to carry it out, such as looking up a record, drafting an email or updating a system.\n• **Common examples:** preparing for sales meetings, handling returns and exceptions, reconciling supplier statements, chasing late purchase orders, processing access requests and checking incoming contracts against a playbook.\n• **How they differ:** a workflow follows a fixed path, a chatbot holds a conversation, and an agent chooses its own path within the limits you set.\n• **How to choose the first task:** look for varied inputs, several tools, a clear finish line, a result someone can check, mistakes that can be undone and enough volume.\n• **What people keep:** payments, decisions about people, anything that cannot be undone and anything the agent is unsure about.\n• **If you want one built:** see our [AI agent development service](/services/ai-agent-development) or start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== HOW THEY WORK ==========
    {
      type: 'text',
      eyebrow: 'How they work',
      tone: 'paper',
      heading: 'How AI Agents Work: A Loop Towards a Goal',
      content: [
        'Most business automation is a workflow: a trigger starts it, the same steps run every time, and a rule picks between a few set branches. That is the right design whenever the steps are known. An AI agent works differently. It is given a goal, such as "get this return resolved within policy", and a short list of tools. It then repeats a simple loop:',
        '• **Decide.** The language model reads the task and what it knows so far and picks the next step.\n• **Use a tool.** It calls one of the tools it was given, for example "look up order", "check returns policy" or "draft reply". Each tool has narrow permissions set by you, not by the model.\n• **Check.** It reads the result. If the task is not finished, it goes round again with the new information.\n• **Finish or hand over.** It stops when the finish line is reached, when an action needs approval, or when it is unsure, and passes the case to a person with a summary of what it found.',
        'Anthropic\'s guide ["Building effective agents"](https://www.anthropic.com/research/building-effective-agents) (December 2024) draws the same line: workflows are "systems where LLMs and tools are orchestrated through predefined code paths", while agents "dynamically direct their own processes and tool usage". It also advises starting with the simplest design that works. Many tasks sold as agents are better built as [AI workflow automation](/solutions/ai-workflow-automation), and we say so in the audit.',
      ],
      figure: fig(
        'agent-loop',
        'How an AI agent differs from a workflow. A workflow follows a fixed path: a trigger such as a form, email or record change starts it, the same steps run every time, a rule picks one of the set branches and it ends where you decided. An AI agent works in a loop towards a goal: it is given a task with a clear finish line, the model decides the next step, it uses a tool to look something up, draft or update within limits, checks the result and repeats until the task is done or it hands over to a person. Around every agent sit guardrails: narrow tools, its own credentials, approval on risky actions, limits, a log of every step and a stop switch.',
        1259,
        'A workflow follows the path you drew. An agent chooses its next step, inside guardrails you set.'
      ),
    },

    // ========== IS IT AN AGENT ==========
    {
      type: 'grid',
      eyebrow: 'Is it an agent?',
      tone: 'secondary',
      heading: 'Is It Really an AI Agent? Agents Compared With Chatbots, Assistants and Bots',
      subheading:
        'Many products are now called agents. The simplest test is who decides the next step: a person, a fixed script or the model.',
      columns: ['What it is', 'What it does', 'Who decides the next step'],
      items: [
        {
          title: 'Chatbot',
          columns: [
            'Holds a conversation and answers questions, sometimes with a few fixed actions',
            'The customer asks; the chatbot answers. See [AI chatbots](/solutions/ai-chatbots)',
          ],
        },
        {
          title: 'AI assistant or copilot',
          columns: [
            'Helps a person write, summarise or search inside an app',
            'The person, every time; nothing happens without them',
          ],
        },
        {
          title: 'Workflow with an AI step',
          columns: [
            'Runs fixed steps and uses AI to read, sort or draft at one point',
            'The path you drew; the AI fills in one step',
          ],
        },
        {
          title: 'RPA bot',
          columns: [
            'Clicks and types through screens exactly as recorded',
            'The script; it breaks when the screen changes',
          ],
        },
        {
          title: 'AI agent',
          columns: [
            'Pursues a goal by choosing tools and steps until the task is done or a person is needed',
            'The model, within the tools, permissions and approval points you set',
          ],
        },
      ],
    },
    {
      type: 'text',
      eyebrow: 'Agent washing',
      tone: 'paper',
      heading: 'What Agent Washing Is and How to Spot It',
      content: [
        'In June 2025 Gartner named the problem "agent washing": existing chatbots, AI assistants and robotic process automation tools rebranded as agents without real agent capabilities. Gartner estimated that only about 130 of the thousands of vendors claiming agentic AI were real. Before buying or building, ask to see three things on your own examples:',
        '• **It chooses.** Give it a case the demo did not cover and watch it pick different tools or steps, rather than follow a script.\n• **It acts through tools you control.** Each tool, its permissions and the approval points are listed in writing.\n• **It shows its work.** Every step, tool call and result is logged so a person can see why it did what it did.',
        'If a product cannot do these three, it may still be useful, but it is a chatbot, an assistant or a workflow, and should be priced and judged as one.',
      ],
    },

    // ========== EXAMPLES BY DEPARTMENT ==========
    {
      type: 'grid',
      eyebrow: 'Examples',
      tone: 'ink',
      heading: 'AI Agent Examples by Department',
      subheading:
        'Tasks we see in audits where the inputs vary enough to need an agent, with what the agent does and where a person decides.',
      columns: ['Department and task', 'What the agent does', 'What stays with a person'],
      items: [
        {
          title: 'Sales: meeting preparation',
          columns: [
            'Before each call, reads the CRM history, recent emails and the company\'s public pages, and writes a one-page brief with open questions',
            'What to say and what to offer. See [sales automation](/solutions/sales-automation)',
          ],
        },
        {
          title: 'Customer service: returns and exceptions',
          columns: [
            'Reads the request, checks the order, delivery and returns policy, and prepares the resolution: label, replacement or refund',
            'Refunds above a limit, complaints and anything outside policy',
          ],
        },
        {
          title: 'Finance: supplier statement checks',
          columns: [
            'Matches each line of a supplier statement to the ledger, finds missing or duplicate invoices and drafts a query to the supplier',
            'Posting entries and approving payments. See [invoice automation](/solutions/invoice-automation)',
          ],
        },
        {
          title: 'Operations: purchase order chasing',
          columns: [
            'Finds overdue orders, emails suppliers for a date, reads the replies, updates the expected date and flags orders at risk',
            'Switching suppliers, changing quantities or paying for faster delivery',
          ],
        },
        {
          title: 'IT: access requests',
          columns: [
            'Reads the request, checks the person\'s role and the access policy, opens the ticket and prepares the change',
            'Admin and sensitive access, always approved by a named person',
          ],
        },
        {
          title: 'HR: interview scheduling',
          columns: [
            'Finds times that suit the panel and the candidate, books rooms or links and sends instructions',
            'Who is shortlisted and hired. The agent never scores or ranks candidates',
          ],
        },
        {
          title: 'Legal: contract intake',
          columns: [
            'Compares an incoming contract with your playbook, lists clauses that differ and drafts a summary for the reviewer',
            'Whether to accept, negotiate or refuse. The agent gives no legal advice',
          ],
        },
        {
          title: 'Marketing: market and competitor research',
          columns: [
            'Collects public pages, pricing and announcements on a schedule, notes what changed and drafts a brief',
            'Conclusions, positioning and anything published',
          ],
        },
      ],
    },

    // ========== BY INDUSTRY ==========
    {
      type: 'grid',
      eyebrow: 'By industry',
      tone: 'secondary',
      heading: 'AI Agent Use Cases by Industry',
      subheading: 'The same loop, with different tools and different lines the agent must not cross.',
      columns: ['Industry', 'Example agent', 'Where a person decides'],
      items: [
        {
          title: 'E-commerce',
          columns: [
            'Late-delivery follow-up, returns, stock discrepancies between the store and the warehouse. See [AI automation for e-commerce](/industries/ai-automation-for-ecommerce)',
            'Refunds above a limit, goodwill gestures and fraud concerns',
          ],
        },
        {
          title: 'Logistics and distribution',
          columns: [
            'Reading carrier updates, chasing proof of delivery, preparing claims for damaged or missing goods',
            'Accepting liability and settling claims',
          ],
        },
        {
          title: 'Accounting firms',
          columns: [
            'Chasing missing client documents, checking what has arrived against a checklist, preparing the file for review. See [finance and accounting](/industries/ai-automation-for-finance-accounting)',
            'Every figure that goes to a tax authority, and all advice',
          ],
        },
        {
          title: 'Law firms',
          columns: [
            'New matter intake, conflict-check preparation, first comparison of documents against a template. See [law firms](/industries/ai-automation-for-law-firms)',
            'Conflict decisions, advice and anything sent to a court or the other side',
          ],
        },
        {
          title: 'Healthcare administration',
          columns: [
            'Referral intake, insurance paperwork and appointment follow-ups, with no clinical judgement. See [healthcare](/industries/ai-automation-for-healthcare)',
            'Anything clinical, and every decision about care',
          ],
        },
        {
          title: 'Real estate',
          columns: [
            'Maintenance request triage, contractor scheduling, tenancy document checks. See [real estate](/industries/ai-automation-for-real-estate)',
            'Costs above a limit, disputes and decisions about tenants',
          ],
        },
        {
          title: 'SaaS',
          columns: [
            'Trial and onboarding follow-up, billing exceptions, first-line technical triage with logs attached. See [SaaS](/industries/ai-automation-for-saas)',
            'Credits, contract changes and escalations from key accounts',
          ],
        },
      ],
    },

    // ========== GENERAL-PURPOSE VS BUILT-IN ==========
    {
      type: 'text',
      eyebrow: 'Two kinds',
      tone: 'paper',
      heading: 'General-Purpose Agents vs Agents Built Into Your Systems',
      content: [
        'There are two quite different things called AI agents today, and most businesses end up using both:',
        '• **General-purpose agents for individuals.** Tools such as ChatGPT agent, launched by OpenAI on 17 July 2025, can browse, fill in forms and work across files for one person. OpenAI says it asks for permission before taking actions "of consequence" and that the user can take over or stop it at any time. They are useful for one-off research and admin, but they act with the user\'s own access and are not designed to run a business process unattended.\n• **Agents built into your systems.** These run a defined task for the business, such as returns or access requests, with their own credentials, a fixed set of tools, approval points and a log. They are built on platforms such as Microsoft Copilot Studio or Salesforce Agentforce, on workflow tools, or as custom code. This is what the rest of this page is about.',
        'Before building, check what you already pay for. If your team works in Microsoft 365, Google Workspace, Salesforce or HubSpot, the agent features included there may cover a simple task. A custom agent makes sense when the task spans several systems, needs rules a platform cannot express or must keep data in your own cloud account. Our [AI agent platform](/products/ai-agents-platforms/ai-agent-platform) page explains the parts of an agent stack in more detail.',
      ],
    },

    // ========== CHOOSING ==========
    {
      type: 'text',
      eyebrow: 'Choosing a task',
      tone: 'secondary',
      heading: 'How to Choose the First Task for an AI Agent: Six Signs',
      content: [
        'Start with a list of tasks where people spend time reading, looking things up in several systems and deciding what to do next. Then score each candidate on six signs and start where most of the middle column is true. If most of the right-hand column is true, a fixed workflow, better reporting or a person is the better answer.',
        'A good first task is narrow. "Handle customer service" is not a task; "resolve return requests within policy for orders under a set value" is. The narrower the goal, the shorter the list of tools, the easier the testing and the sooner you can tell whether it works. The tools, tests and logging you build for it carry over to the next task.',
      ],
      figure: fig(
        'task-fit',
        'Six signs a task suits an AI agent. Inputs vary: suits an agent if emails, documents and requests differ every time, better without one if every case fits the same form. Several tools: suits an agent if the task needs look-ups and updates in a few systems, not if it is one system and one action. Clear finish line: suits an agent if you can say exactly when the task is done, not if success is a matter of opinion. Checkable result: suits an agent if a person or a rule can check the output quickly, not if errors only show up months later. Reversible: suits an agent if a wrong step can be spotted and undone, not if it moves money or cannot be undone. Enough volume: suits an agent if it happens daily and takes real time, not if it happens a few times a month.',
        1201
      ),
    },

    // ========== PREPARE ==========
    {
      type: 'text',
      eyebrow: 'Before you build',
      tone: 'paper',
      heading: 'What to Prepare Before an AI Agent Starts Work',
      content: [
        'An agent is only as good as the instructions, tools and limits it is given. Most of this preparation is a business decision, not a technical one, and it is agreed with the people who do the task today:',
        '• **The goal and the finish line.** One sentence on what the agent is for, and exactly what "done" looks like.\n• **Real examples.** A set of past cases, including the messy ones: missing details, two requests in one message, angry customers, attachments that will not open.\n• **The tool list.** Every system the agent may use, and for each one whether it may only read, create drafts for a person, or act.\n• **Approval points.** Which actions always wait for a named person, such as payments, refunds above a value, anything sent outside the company or anything that cannot be undone.\n• **Limits.** Caps on how many actions, messages or how much spend per hour or per case, so a mistake cannot repeat a thousand times.\n• **Hand-over rules.** When the agent stops and who receives the case, with what summary.\n• **An owner.** A named person who reviews the log, approves changes and can switch it off.\n• **A baseline.** How long the task takes today, how often it goes wrong and what it costs, so the result can be measured honestly.',
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'secondary',
      heading: 'Example: A Late-Delivery Agent for an Online Retailer',
      content: [
        'Take an online retailer that ships through two carriers. Every morning someone checks which parcels have stopped moving, looks each one up on the carrier\'s site, decides whether to wait, chase or replace, and emails the customer. On a busy week this takes most of a day, and customers often ask before the shop tells them.',
        '1. **Find the cases:** each morning the agent pulls orders whose tracking has not moved for longer than the limit the shop sets.\n2. **Investigate:** for each one it reads the carrier events, the order, the customer\'s history and any messages already exchanged.\n3. **Decide the next step within the rules:** a delay the carrier has explained gets a short update to the customer; a parcel the carrier treats as lost gets a replacement or refund prepared; an address problem gets a message asking the customer to confirm.\n4. **Act within limits:** updates are sent from approved templates, first as drafts a person approves and later automatically once the log shows they are right; carrier claims are prepared, not submitted.\n5. **Wait for approval:** every replacement and refund waits for a named person, with the facts attached.\n6. **Hand over:** customers who have complained before, high-value orders and anything unusual go straight to the team with a summary.\n7. **Log and review:** every step and tool call is logged, and each week the owner reviews overrides and changes the rules where needed.',
        'The team spends its time on decisions and difficult customers instead of tracking pages, and nothing that costs money happens without a person. This example is an illustration, not a client case. Similar patterns suit [customer support automation](/solutions/customer-support-automation), [AI e-commerce automation](/products/ai-ecommerce-automation) and [business process automation](/solutions/business-process-automation) across departments.',
      ],
    },

    // ========== BY PLATFORM ==========
    {
      type: 'grid',
      eyebrow: 'By platform',
      tone: 'ink',
      heading: 'Where AI Agents Are Built and How Each Bills',
      subheading:
        'Billing bases as published in December 2026. The platform, the language model and any messaging or phone charges are often billed separately, so check every part.',
      columns: ['Platform', 'What it is', 'How it bills'],
      items: [
        {
          title: 'ChatGPT agent, Claude and Gemini Enterprise',
          columns: [
            'General-purpose agents for individual staff, working with their own access',
            'Per user per month, with usage limits that vary by plan',
          ],
        },
        {
          title: 'Microsoft Copilot Studio',
          columns: [
            'Agents built inside Microsoft 365 and Power Platform',
            'Copilot Credits consumed per action, bought in packs or pay-as-you-go',
          ],
        },
        {
          title: 'Salesforce Agentforce',
          columns: [
            'Agents that work on data and processes inside Salesforce',
            'Per conversation, or Flex Credits consumed per action, plus user add-ons',
          ],
        },
        {
          title: 'HubSpot agents',
          columns: [
            'Agents for marketing, sales and service inside HubSpot',
            'HubSpot Credits consumed per use, with credits included in some plans',
          ],
        },
        {
          title: 'Zapier, Make and n8n',
          columns: [
            'Workflow tools that now include agent steps. See [n8n](/platforms/n8n-automation-services), [Make](/platforms/make-automation-services) and [Zapier](/platforms/zapier-automation-services)',
            'Activities, credits or executions per run, on top of the plan',
          ],
        },
        {
          title: 'Custom agent on OpenAI, Anthropic or Google models',
          columns: [
            'An agent built in code with your own tools, permissions and logs',
            'Per token in and out, plus hosting and the build itself',
          ],
        },
      ],
    },

    // ========== EVIDENCE ==========
    {
      type: 'text',
      eyebrow: 'The evidence',
      tone: 'secondary',
      heading: 'What Research Says About How Reliable AI Agents Are',
      content: [
        'Agents are improving quickly, and they still fail often on long or unfamiliar tasks. The better sources agree on both points:',
        '• **They handle longer tasks every year.** In March 2025 the research group METR measured how long a task can be, timed by how long it takes a skilled person, before leading models complete it half the time. That length had doubled roughly every seven months since 2019, and METR\'s later updates suggest the pace has not slowed. "Half the time" is the important part: the same models fail the rest.\n• **Office work is still hard for them.** TheAgentCompany, a benchmark from Carnegie Mellon University first published in December 2024, gives agents 175 realistic tasks inside a simulated software company, with colleagues to message and internal tools to use. The best agent at launch finished 24% of tasks; the best in the latest version of the paper finished 30.3%.\n• **Running something unsupervised goes wrong in surprising ways.** In Anthropic\'s Project Vend, published in June 2025, a Claude model ran a small office shop for about a month. Anthropic concluded it "made too many mistakes to run the shop successfully", including selling at a loss and handing out discounts. A second phase, reported in December 2025 with better tools, did much better, but still not flawlessly.\n• **Adoption is wide but shallow.** In McKinsey\'s State of AI survey published in November 2025, 23% of respondents said their organisation was scaling an agentic AI system somewhere, and a further 39% were experimenting. In any single business function, no more than 10% were scaling agents.\n• **Many projects will be stopped.** In June 2025 Gartner predicted that over 40% of agentic AI projects will be cancelled by the end of 2027 because of rising costs, unclear business value or weak risk controls.',
        'The practical lesson: pick narrow tasks, keep a person approving anything risky, test with many real cases rather than one demo, and widen the agent\'s limits only when the log shows it is ready.',
        'You will see figures such as "agents cut costs by 50%" or "agents resolve 80% of tasks" quoted widely. We could not find independent sources for them, and results depend heavily on the task, so we do not use them. In the audit we look at your own tasks.',
      ],
    },

    // ========== RULES ==========
    {
      type: 'text',
      eyebrow: 'Rules and standards',
      tone: 'ink',
      heading: 'Laws, Standards and Protocols That Apply to AI Agents',
      content: [
        'An agent acts with your company\'s credentials, so in law and in practice its actions are your company\'s actions. In Moffatt v. Air Canada (2024), a Canadian tribunal held the airline responsible for wrong information from its website chatbot; the same reasoning applies at least as strongly to an agent that takes actions. The rules and standards our clients meet most often, as of December 2026:',
        '• **Decisions about people.** GDPR Article 22 gives people the right not to be subject to a decision based solely on automated processing that has legal or similarly significant effects. In the UK, the Data (Use and Access) Act 2025 replaced this with new Articles 22A to 22D from 5 February 2026, which allow more automated decisions but require safeguards, including the right to human intervention and to contest the decision. Our agents prepare such decisions for a person; they do not make them.\n• **EU AI Act.** Staff who use or oversee AI systems need a sufficient level of AI literacy (Article 4, from 2 February 2025). People must be told when they are interacting with an AI system unless it is obvious (Article 50, from 2 August 2026). High-risk uses, such as hiring and credit, carry human oversight duties (Article 14) whose dates have been postponed, so we check the current dates for each project.\n• **Risk frameworks.** The voluntary NIST AI Risk Management Framework (January 2023) and its Generative AI Profile, NIST AI 600-1 (July 2024), and the certifiable ISO/IEC 42001:2023 management system standard give a common structure for owning, measuring and managing AI risk. Larger clients often ask for agents to fit one of them.\n• **Security.** In December 2025 OWASP published a Top 10 for Agentic Applications, led by goal hijacking, tool misuse and abuse of identity and privileges. Our [AI agent development services](/services/ai-agent-development) page sets out the controls we use against each.\n• **Open protocols.** The Model Context Protocol (MCP), which connects agents to tools and data, was donated by Anthropic to the Agentic AI Foundation under the Linux Foundation on 9 December 2025. Google\'s Agent2Agent protocol (A2A), for agents talking to other agents, moved to the Linux Foundation on 23 June 2025. Open protocols make it easier to change vendors, but a tool reached through MCP still needs its own permissions and approval points.',
        'We do not provide legal advice. Your legal adviser confirms the rules for your sector and countries.',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'From First Task to Live Agent: Six Phases, Each With a Gate',
      content: [
        'AI agents follow the same published process as all our work, from audit to production. Two things matter most here. Before building, you approve the goal, the finish line, every tool and its permission, the approval points, the limits and the hand-over rules. And at launch, the agent starts in draft mode, where a person approves each action, and its limits are widened only when the log shows it is ready.',
        'How long each phase takes depends on the task, the number of systems, how easy they are to connect and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an AI agent project with the gate after each: discovery collects real examples of the task, the systems, the exceptions and today\'s baseline; strategy and design set the goal, finish line, tools, permissions, approvals, limits and hand-over, approved in writing; development builds the agent, its tools and logs in your accounts with its own credentials until it passes the test set; testing runs real, messy and hostile cases several times and checks every tool call until your team signs off; deployment starts in draft mode with a person approving each action before limits widen; and monitoring tracks completed tasks, overrides, hand-overs, cost per task and errors.',
        1127
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for an AI Agent',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We collect real examples of the task with the people who do it, and map the systems, exceptions and today\'s baseline',
            'Agreement on the first task and how success is measured',
          ],
        },
        {
          title: '2. Strategy and design',
          columns: [
            'We write the goal, finish line, tool list with permissions, approval points, limits and hand-over rules',
            'You approve them in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build the agent, its tools and its log in accounts your business owns, with its own credentials',
            'The agent passes the agreed test set',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Each real, messy and hostile case is run several times, and every tool call is checked, not just the final result',
            'Your team signs off after reviewing the results',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Live in draft mode first, with a person approving each action, then limits widen step by step',
            'A named owner, working alerts and a tested stop switch',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review the log, overrides, hand-overs and cost per task, and adjust tools, rules and limits. Scope and terms are agreed per project',
            'Regular review and the next task',
          ],
        },
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'paper',
      heading: 'After Launch: Measuring Whether an AI Agent Pays Its Way',
      content: [
        'An agent can look busy and still cost more than it saves. These are the measures we review with clients, against the baseline recorded at the start:',
        '• **Finished tasks:** cases taken from start to finish line without a person, by type of case.\n• **Overrides:** drafts or actions a person changed or rejected, and why. This is the clearest sign of what to fix next.\n• **Hand-overs:** how often and why the agent stopped, and whether the person had what they needed.\n• **Cost per finished task:** platform, model and review time, compared with the cost before.\n• **Time to finish:** from the case arriving to the finish line, compared with the baseline.\n• **Errors and near misses:** problems found in review or by customers, and what changed as a result.',
        'Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. You pay your software and model providers directly.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Where AI Agent Projects Go Wrong: Three Mistakes to Avoid',
      subheading: 'These are the reasons agent projects stall, cost more than expected or are quietly switched off.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Buying the label, not the agent',
          columns: [
            'A chatbot or a fixed script is sold as an "agent" and cannot do the task',
            'Ask to see it choose tools on your real cases, with the log of each step',
          ],
        },
        {
          title: 'Nobody owns its decisions',
          columns: [
            'Overrides and errors pile up, and no one changes the rules or the limits',
            'A named owner who reviews the log, approves changes and can stop it',
          ],
        },
        {
          title: 'Counting activity, not results',
          columns: [
            'Tasks touched look impressive while the cost per finished task climbs',
            'Measure finished tasks, overrides and cost per task against a baseline',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three mistakes that stall AI agent projects: buying the label, not the agent, where a chatbot or fixed script is sold as an agent, avoided by asking to see it choose tools on your real cases with a log of each step; nobody owning its decisions, so overrides and errors pile up, avoided with a named owner who reviews the log, approves changes and can stop it; and counting activity instead of results, avoided by measuring finished tasks, overrides and cost per task against a baseline.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Drives the Cost of an AI Agent',
      content: [
        'We do not publish fixed prices, because one project is an agent preparing drafts from two systems and another acts across several systems with strict approval rules. Every proposal ties the fee to concrete deliverables. Software and model usage are paid by you directly to each provider, with no mark-up.',
        'What moves the cost:',
        '• **The number of tools.** Each system the agent reads or updates needs its own connection, permissions and tests.\n• **How systems can be reached.** A clean API is quick; systems without one need integration work first.\n• **How much it may do alone.** Draft-only agents are simpler than agents that act, which need more limits, approvals and testing.\n• **The variety of cases.** More kinds of case mean a bigger test set and more review.\n• **Rules and risk.** Personal data, money and regulated sectors need stricter controls and records.\n• **Running costs.** Platform fees and model usage grow with every step the agent takes, so a long loop costs more than a short one.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at the task, the systems and real cases, tell you whether an agent, a workflow or neither is the right answer, and give you a scoped proposal if there is a fit. For how we build them, see [AI agent development services](/services/ai-agent-development).',
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'ink',
      heading: 'When an AI Agent Is the Wrong Answer',
      content: [
        'We would rather say no early than build an agent that has to be switched off. An AI agent is probably not right if:\n• **The steps never change.** A fixed workflow is cheaper, faster and easier to check. See [AI workflow automation](/solutions/ai-workflow-automation).\n• **The task is mostly a conversation.** Answering customers is a job for [AI chatbots](/solutions/ai-chatbots) or, on the phone, [AI voice agents](/solutions/ai-voice-agents).\n• **The process itself is unclear.** If people disagree on how it should run, map and agree it first with [business process automation](/solutions/business-process-automation).\n• **Every action is high-stakes.** If nearly every step moves money or affects someone\'s rights, an agent would wait for approval so often that it adds little.\n• **You want it fully unsupervised from day one.** We start in draft mode and widen limits with evidence.',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related Solutions and Guides',
      content: [
        '• **Having one built:** [AI agent development services](/services/ai-agent-development), [AI agents and assistants](/services/ai-agents-and-assistants), [AI knowledge assistants](/services/ai-knowledge-assistants) and [custom AI development](/services/custom-ai-development).\n• **Going deeper:** [AI agents for business](/products/ai-agents-platforms), [AI agent platform](/products/ai-agents-platforms/ai-agent-platform), [autonomous AI agents](/products/ai-agents-platforms/autonomous-ai-agents), [enterprise AI agents](/products/ai-agents-platforms/enterprise-ai-agents) and [multi-agent systems](/products/ai-agents-platforms/multi-agent-systems).\n• **Related solutions:** [AI workflow automation](/solutions/ai-workflow-automation), [AI chatbots](/solutions/ai-chatbots), [AI voice agents](/solutions/ai-voice-agents), [customer support automation](/solutions/customer-support-automation) and [business process automation](/solutions/business-process-automation).\n• **Guides:** [AI agents vs AI assistants](/blog/ai-agents-vs-ai-assistants), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) and [setting AI agent permissions and approvals](/blog/ai-agent-approval-workflows).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Agents FAQs',
      items: [
        {
          title: 'What are AI agents?',
          description:
            'AI agents are software that pursue a goal by deciding their own next step and using tools to carry it out, such as looking up a record, drafting a message or updating a system. They repeat this loop until the task is finished, an action needs approval, or they are unsure and hand the case to a person.',
        },
        {
          title: 'What are some examples of AI agents in business?',
          description:
            'Common examples are preparing briefs before sales meetings, resolving return requests within policy, checking supplier statements against the ledger, chasing overdue purchase orders, preparing access requests in IT, scheduling interviews and comparing incoming contracts with a playbook. In each case a person still makes the decisions that matter.',
        },
        {
          title: 'What is the difference between an AI agent and a workflow?',
          description:
            'A workflow follows a fixed path you designed, with rules choosing between set branches. An AI agent is given a goal and tools and chooses its own next step. Workflows are cheaper and easier to check when the steps are known; agents suit tasks where the inputs and the right steps vary from case to case.',
        },
        {
          title: 'What is the difference between an AI agent and a chatbot or AI assistant?',
          description:
            'A chatbot holds a conversation and answers questions. An AI assistant or copilot helps a person who stays in control of every step. An AI agent works towards a goal on its own, using tools to take actions within limits, and only involves a person for approvals, exceptions or hand-over.',
        },
        {
          title: 'What is agent washing?',
          description:
            'Agent washing is Gartner\'s term for rebranding existing chatbots, assistants or robotic process automation tools as AI agents without real agent capabilities. To check, give the product a case its demo did not cover and see whether it chooses different steps, acts through tools you control and logs every step.',
        },
        {
          title: 'Which task should an AI agent start with?',
          description:
            'Choose a narrow task where the inputs vary, several systems are involved, the finish line is clear, the result can be checked quickly, mistakes can be undone and the volume justifies the work. Resolving routine return requests or chasing overdue purchase orders are typical first tasks.',
        },
        {
          title: 'How reliable are AI agents today?',
          description:
            'They are improving fast but are not yet dependable on long, unfamiliar tasks. Research from METR found leading models complete tasks of a given length only half the time, and on Carnegie Mellon\'s TheAgentCompany benchmark the best agent in the latest paper finished about 30% of realistic office tasks. Narrow tasks, approvals and repeated testing close most of the gap.',
        },
        {
          title: 'Do AI agents need to be supervised?',
          description:
            'Yes. Every agent should have a named owner, a log of every step, limits on what it can do, approval points for risky actions and a stop switch. We start agents in draft mode, where a person approves each action, and widen their limits only when the log shows they are ready.',
        },
        {
          title: 'Can AI agents make decisions about people?',
          description:
            'They should not make significant decisions about people on their own. GDPR Article 22 and the UK\'s new Articles 22A to 22D give people rights around decisions based solely on automated processing, including human intervention. Our agents can prepare such decisions, but a person makes them.',
        },
        {
          title: 'What are MCP and A2A?',
          description:
            'They are open protocols for agents. The Model Context Protocol (MCP) connects an agent to tools and data, and was donated to the Agentic AI Foundation under the Linux Foundation in December 2025. Agent2Agent (A2A) lets agents from different vendors work together and moved to the Linux Foundation in June 2025. Tools reached through them still need their own permissions.',
        },
        {
          title: 'Can we use ChatGPT agent or Copilot instead of a custom agent?',
          description:
            'For one person\'s research and admin, often yes. For a business process that runs every day, you need its own credentials, a fixed set of tools, approval points and a log. Agent features in Microsoft, Salesforce, Google or HubSpot may cover simple tasks; a custom agent suits tasks that span several systems or need rules a platform cannot express.',
        },
        {
          title: 'How much do AI agents cost?',
          description:
            'It depends on the number of tools, how the systems can be reached, how much the agent may do alone, the variety of cases and the rules for your sector. Platforms bill per user, per credit, per conversation, per run or per token. We do not publish fixed prices; every proposal ties the fee to concrete deliverables after a free audit, and software is paid by you directly to each provider.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find the First Task Worth Giving to an AI Agent',
      subheading:
        'Book a free automation audit. We look at the tasks your team spends time on and the systems involved, score each one on the six signs, then send back whether an agent, a workflow or neither is the right answer, what the agent would be allowed to do and a scoped proposal. If an agent is not the answer, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};

/** /solutions/ai-agents: hub entry for the /solutions cards, sitemap and metadata; the page renders `pillar`. */
export const aiAgents: SolutionPageContent = {
  url: '/solutions/ai-agents',
  titleTag: TITLE,
  metaDescription: DESCRIPTION,
  primaryKeyword: 'ai agents',
  sections: {},
  relatedSolutions: [
    { slug: 'ai-workflow-automation', title: 'AI Workflow Automation', description: 'Fixed workflows across your apps with AI steps for reading and drafting, and people approving what matters.' },
    { slug: 'ai-chatbots', title: 'AI Chatbots', description: 'Written conversations on your website and messaging channels, answered from content you approve.' },
    { slug: 'business-process-automation', title: 'Business Process Automation', description: 'Complete processes across teams and systems, from request to record, with approvals kept.' },
  ],
  page: { schema: { name: 'AI Agents', serviceType: 'AI Agent' }, blocks: [] },
  pillar,
};
