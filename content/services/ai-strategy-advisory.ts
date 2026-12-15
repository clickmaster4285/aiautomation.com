// content/services/ai-strategy-advisory.ts
// Service page: /services/ai-strategy-advisory (landing page for the AI Strategy & Development category).
// Primary keyword cluster: "AI strategy consulting / advisory", "AI consulting services", "AI consultant",
// "AI consulting companies" (see content/solution-index.ts). Old URLs /services/ai-consulting and
// /ai-strategy-development redirect here (next.config.ts). Build work belongs to the service pages it links to.
// See seo-content/ai-strategy-advisory-seo/05-cannibalization-audit.md.
// Source package: seo-content/ai-strategy-advisory-seo/. Diagrams: scripts/content-images/pages/ai-strategy-advisory.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or
// time-saved promises. The old "500+ projects / 120+ clients" stats were never approved and have been removed.
// Third-party statistics and legal facts are dated and sourced in file 06; re-check them before relying on them.
import { ServiceContent } from '../type';

const IMG = '/images/services/ai-strategy-advisory';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const aiStrategyAdvisory: ServiceContent = {
  slug: 'ai-strategy-advisory',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'AI Strategy Consulting & Advisory Services | Clickmasters',
  metaDescription:
    'AI consulting services for small and mid-sized businesses: where AI pays off, which tools fit, an AI use policy and one measured first project.',
  keywords:
    'ai strategy consulting, ai strategy advisory, ai consulting services, ai consultant, ai consulting companies, ai consulting for small business, ai roadmap consulting, ai use policy, ai governance for small business',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Strategy Consulting: Find Where AI Pays Off, Then Prove It With One Project',
      subheading:
        'AI strategy consulting helps you decide where AI is worth using in your business, which tools fit, what rules your team needs, and what to do first. Clickmasters gives small and mid-sized businesses a ranked list of opportunities from their own processes, a route and a measure for each, an AI use policy, and one first project built and measured by the same team.',
      stats: [
        { label: 'YOU GET', value: 'Ranked opportunities, a roadmap and an AI policy' },
        { label: 'ROUTES', value: 'Rule, tool you own, platform or custom build' },
        { label: 'PROOF', value: 'One first project, measured against a baseline' },
        { label: 'START', value: 'Free audit before any engagement' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See our AI automation services', link: '/services/ai-automation' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Strategy Consulting at a Glance',
      content: [
        '• **What it is:** a short, structured engagement that turns "we should be doing something with AI" into a ranked list of specific processes, a route for each and a first project.\n• **Who it is for:** owners, managing directors and operations leads of businesses with roughly 10 to 500 staff, without an in-house AI team.\n• **What you receive:** an opportunity register, a roadmap, tool and route recommendations, an AI use policy, a training session, and a measured first project.\n• **What makes it different:** the team that advises is the team that builds, so every recommendation has to be something we would be willing to build, and we tell you when the answer is a rule, a setting or nothing.\n• **Where it fits:** the planning step before [AI automation](/services/ai-automation) and [custom AI development](/services/custom-ai-development). Start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT INCLUDES ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What AI Strategy Consulting Includes',
      content: [
        'An AI strategy for a small or mid-sized business is not a vision statement. It is a decision about which few processes are worth changing first, how, and how you will know it worked. Most of the value comes from the ideas it rules out.',
        'Our AI strategy consulting covers six steps:',
        '• **Inventory:** we walk through how work actually gets done, the tools and data you already have, and the AI your staff are already using, approved or not.\n• **Score:** each idea is rated on value, feasibility, risk and effort, using your volumes and your systems rather than industry averages.\n• **Choose the route:** for each shortlisted idea, the simplest route that works: a rule-based workflow, a feature in a tool you already pay for, a platform, a custom build, or "not now".\n• **Guardrails:** a short AI use policy, a list of approved tools, rules for company and personal data, and practical training for the people who will use it.\n• **Roadmap:** the first three projects in order, each with an owner, a cost range, a measure and a stop rule.\n• **First result:** one project built or switched on and measured against its baseline, so the roadmap is tested before you commit to the rest.',
        'The routes link to the rest of our work: [AI workflow automation](/services/ai-workflow-automation) and [business process automation services](/services/business-process-automation) for rule-based steps, [AI agents and assistants](/services/ai-agents-and-assistants) where judgment is needed, [data and integration](/services/data-and-integration) when the data is not ready, and [custom AI development](/services/custom-ai-development) when nothing off the shelf fits.',
      ],
      figure: fig(
        'strategy-anatomy',
        'What AI strategy consulting delivers: an inventory of processes, tools, data and the AI staff already use; each idea scored on value, feasibility, risk and effort; a route chosen for each, from a simple rule or a tool you own to a platform, a custom build or not now; guardrails including an AI use policy, approved tools, data rules and training; a roadmap of the first three projects with a measure and an owner each; and one project built and measured against its baseline.',
        1153,
        'Most of the value comes from the ideas the strategy rules out.'
      ),
    },

    // ========== DELIVERABLES ==========
    {
      type: 'grid',
      eyebrow: 'Deliverables',
      tone: 'secondary',
      heading: 'What You Receive From an AI Strategy Engagement',
      subheading: 'Every engagement ends with documents your team can use without us, and one working result.',
      columns: ['Deliverable', 'What it contains', 'Why it matters'],
      items: [
        {
          title: 'Opportunity register',
          columns: [
            'Every idea we looked at, with its score on value, feasibility, risk and effort, and the reason it was kept or dropped',
            'Stops the same ideas being debated again, and shows why others were ruled out',
          ],
        },
        {
          title: 'Roadmap',
          columns: [
            'The first three projects in order, each with a route, owner, cost range, measure, baseline and stop rule',
            'Turns "do AI" into decisions someone owns',
          ],
        },
        {
          title: 'Tool and route recommendations',
          columns: [
            'What to switch on in tools you already pay for, what to buy, and what to build, with the trade-offs',
            'Avoids paying twice for the same capability',
          ],
        },
        {
          title: 'AI use policy',
          columns: [
            'Approved tools, what data may and may not go into them, who approves new tools, and how AI output is checked',
            'Lets staff use AI safely instead of quietly',
          ],
        },
        {
          title: 'Training session',
          columns: [
            'Practical training for the people affected, on the approved tools, the policy and the first project',
            'Adoption depends on people, not licences',
          ],
        },
        {
          title: 'First project',
          columns: [
            'One roadmap item built or switched on, measured against its baseline and documented',
            'Tests the roadmap with real evidence before you commit to the rest',
          ],
        },
      ],
    },

    // ========== WHO IT'S FOR ==========
    {
      type: 'features',
      eyebrow: 'Who it is for',
      tone: 'paper',
      heading: 'Who Our AI Strategy Consulting Is For',
      subheading:
        'Most clients come to us in one of these situations.',
      items: [
        {
          title: 'Owners Who Know They Should Act',
          description:
            'You keep hearing about AI, competitors talk about it, and you want a clear answer on what is worth doing in your business, and what is not.',
          icon: 'Target',
        },
        {
          title: 'Teams Already Using AI Informally',
          description:
            'Staff already use chat assistants with company data. You need approved tools, a policy and training before something goes wrong.',
          icon: 'Users',
        },
        {
          title: 'Companies With a Stalled Pilot',
          description:
            'A pilot or licence did not deliver. We review what happened, keep what worked and decide whether to fix, switch or stop.',
          icon: 'GitBranch',
        },
        {
          title: 'Operations Leads Choosing Tools',
          description:
            'You are comparing platforms or vendors and want a view from someone who builds on them but does not resell them.',
          icon: 'Layers',
          link: '/products/general-ai-automation/ai-integration-services',
        },
        {
          title: 'Regulated or Sensitive Work',
          description:
            'Finance, legal, healthcare and HR teams that need AI use to fit data protection and sector rules from the start.',
          icon: 'BookOpen',
          link: '/industries/ai-automation-for-finance-accounting',
        },
        {
          title: 'Businesses Planning a Bigger Build',
          description:
            'Before a custom AI project, a short strategy engagement checks that the problem, data and measure are clear.',
          icon: 'Code',
          link: '/services/custom-ai-development',
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: An AI Strategy for a 40-Person Accounting Firm',
      content: [
        'Take an accounting firm with 40 staff. Partners want to "use AI", several staff already paste client emails into a free chat assistant, and the firm pays for Microsoft 365 but has not switched on any AI features.',
        '1. **Inventory:** interviews and walk-throughs cover onboarding, bookkeeping, month-end, tax returns and client email. The free chat assistant use is found and logged.\n2. **Score:** twelve ideas are scored. Drafting replies to routine client emails and extracting data from bank statements and receipts score highest. An AI tax-advice chatbot for clients is dropped: high risk, and advice must stay with qualified staff.\n3. **Routes:** document extraction goes to an existing bookkeeping tool\'s feature plus a small workflow; email drafting uses the AI built into the Microsoft licence the firm already has; nothing is custom-built yet.\n4. **Guardrails:** a one-page AI use policy bans client data in unapproved tools, names the approved ones and says every AI draft is reviewed before it is sent. A training session covers it.\n5. **Roadmap and measure:** document extraction is first, with the current hours per month-end as the baseline and a stop rule if accuracy is below what staff accept.\n6. **First result:** the extraction workflow runs for one month-end, and the measured result decides the next step.',
        'The firm ends with a short list, a policy staff actually follow, and one measured change, instead of a slide deck. Similar patterns apply in [professional services](/industries/ai-automation-for-professional-services) and [law firms](/industries/ai-automation-for-law-firms). This example is an illustration, not a client case.',
      ],
    },

    // ========== EVIDENCE ==========
    {
      type: 'text',
      eyebrow: 'Why it matters',
      tone: 'paper',
      heading: 'Why Most AI Efforts Stall, and What the Evidence Says',
      content: [
        'AI use in small businesses is growing, but it is still far from universal, and the gap between using AI and getting value from it is wide. The official figures:',
        '• **United States:** the Census Bureau\'s Business Trends and Outlook Survey put the national share of firms using AI in any business function at 19.8% (data to 3 May 2026). It was 37% for firms with 250 or more employees, and under 20% for firms with four or fewer.\n• **European Union:** Eurostat reports that 20.0% of EU enterprises with 10 or more employees used AI in 2025, up from 13.5% in 2024. The rate was 17% for small enterprises and 55% for large ones.\n• **United Kingdom:** the Office for National Statistics reports that the share of businesses with 10 or more employees using at least one AI technology rose from around 12% to around 35% between late 2023 and mid-2026.',
        'Staff often move faster than the business. In Microsoft and LinkedIn\'s 2024 Work Trend Index, a survey of about 31,000 knowledge workers, 75% said they used AI at work, and 78% of those users brought their own AI tools. That is why our inventory always includes the AI people already use, and why a use policy comes before the first project.',
        'The research on results points the same way: AI helps on the right tasks and hurts on the wrong ones. In a study of customer support agents at one company, published in the Quarterly Journal of Economics in 2025, access to an AI assistant raised issues resolved per hour by 14% on average and by 34% for novice and lower-skilled agents. In a pre-registered Harvard Business School study of 758 BCG consultants (2023), those using AI on tasks suited to it completed 12.2% more tasks, 25.1% faster and at higher quality. On a task chosen to be outside what the AI did well, they were 19 percentage points less likely to reach a correct answer than consultants without AI.',
        'That second finding is the case for strategy before tools: the same AI that speeds up one task makes another worse, and the difference only shows when you measure. You may also see claims that "95% of AI pilots fail" or "80% of AI projects fail". We do not rely on them. The first comes from a preliminary report based on interviews and conference surveys, and the second is quoted by its source as "by some estimates". A baseline and a measure for your own processes are worth more than either.',
      ],
    },

    // ========== SCORING ==========
    {
      type: 'text',
      eyebrow: 'Scoring ideas',
      tone: 'secondary',
      heading: 'How We Decide Which AI Ideas Are Worth Doing',
      content: [
        'Every idea goes through the same five questions, in this order. Most ideas leave the list at the first two, and that is a good result: it saves money and keeps attention on the few that matter. The ones that remain are scored on value, feasibility, risk and effort, with your own volumes and costs.',
        'Two questions often surprise clients. "Could a rule do it?" sends many ideas to plain [workflow automation](/services/ai-workflow-automation), which is cheaper and more predictable than AI. And "Does a tool you already pay for do it?" often finds AI features already included in licences you hold.',
        'If you want to score your own processes first, our [AI readiness assessment checklist](/blog/ai-readiness-assessment-checklist) sets out 25 questions, the scoring and the four gates we use.',
      ],
      figure: fig(
        'readiness-questions',
        'Five questions asked of every AI idea: if the task is rare or worth little, leave it for now; if a rule or a feature you own could do it, automate without AI; if the data it needs is missing or scattered, fix the data first; if a wrong answer could harm someone, keep a person deciding with AI drafting; and if a tool you already pay for does it, switch it on and measure, building only the gap.',
        1321
      ),
    },

    // ========== QUESTIONS TO ASK ==========
    {
      type: 'grid',
      eyebrow: 'Before you hire',
      tone: 'ink',
      heading: 'Questions to Ask an AI Consultant Before You Hire',
      subheading: 'Ask these of any AI consultant, including us. The answers tell you more than a portfolio.',
      columns: ['Question', 'A good answer', 'A warning sign'],
      items: [
        {
          title: 'Do you build what you recommend?',
          columns: [
            'Yes, or they can name who will, and their roadmap includes cost ranges a builder would stand behind',
            'Recommendations nobody has priced or built',
          ],
        },
        {
          title: 'Do you earn from the tools you recommend?',
          columns: [
            'A clear answer on resale margins, referral fees or partnerships',
            'One platform recommended for every problem',
          ],
        },
        {
          title: 'Will you tell us not to use AI?',
          columns: [
            'Yes, with examples of ideas ruled out and why',
            'Every idea turns into a project',
          ],
        },
        {
          title: 'What exactly do we receive?',
          columns: [
            'Named documents, a first project and a measure for each recommendation',
            '"Insights", "transformation" and no list of deliverables',
          ],
        },
        {
          title: 'How will you handle our data?',
          columns: [
            'Which tools see it, what is kept, and who can access it, in writing',
            'Your data pasted into whatever tool is convenient',
          ],
        },
        {
          title: 'Who owns the result?',
          columns: [
            'You own the documents, configurations, code and accounts',
            'Systems that only run in the consultant\'s accounts',
          ],
        },
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How an AI Strategy Engagement Works: Six Phases, Each With a Gate',
      content: [
        'AI strategy follows the same published process as all our work, with each phase ending in a gate you approve. Two things matter most here. We look at how work is actually done, not how the process document says it is done. And the engagement does not end with a roadmap: it ends with one item built or switched on and measured, so the plan is tested with evidence.',
        'How long each phase takes depends on the size of the business, how many teams are involved and how quickly people and systems are available, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an AI strategy engagement with the gate after each: discovery (interviews, process walk-throughs, tool and data inventory), assessment (ideas scored, shortlist agreed), roadmap (sequence, route, cost range, owner and measure, which you approve), guardrails (AI use policy, approved tools, data rules and training adopted), a first project built or switched on against a baseline, and a review that updates the roadmap.',
        1163
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'secondary',
      heading: 'What Each Phase Delivers',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'Interviews with owners and the people who do the work, process walk-throughs, and an inventory of tools, data and current AI use',
            'Agreement on scope, teams and what success means for you',
          ],
        },
        {
          title: '2. Assessment',
          columns: [
            'Each idea run through the five questions and scored on value, feasibility, risk and effort',
            'A shortlist you agree with',
          ],
        },
        {
          title: '3. Roadmap',
          columns: [
            'The first three projects in order, with route, owner, cost range, measure, baseline and stop rule',
            'You approve the roadmap in writing',
          ],
        },
        {
          title: '4. Guardrails',
          columns: [
            'AI use policy, approved tools, data rules and a training session for the people affected',
            'The policy is adopted and shared with staff',
          ],
        },
        {
          title: '5. First project',
          columns: [
            'One roadmap item built or switched on and run against its baseline. Documentation handed over',
            'A measured result and a named owner',
          ],
        },
        {
          title: '6. Review',
          columns: [
            'Results and lessons reviewed, the roadmap updated, and the next item chosen. Scope and terms are agreed per project',
            'A decision on the next item, or a stop',
          ],
        },
      ],
    },

    // ========== GOVERNANCE ==========
    {
      type: 'text',
      eyebrow: 'Governance',
      tone: 'ink',
      heading: 'AI Governance, Policy and Training for Small Businesses',
      content: [
        'Governance for a small business does not need a committee. It needs a short policy people follow, a list of approved tools, clear rules about data, and training. We build these with you and keep them proportionate to your size and risk. For the full method, with a register template, risk tiers and a 30-day starting plan, see our guide to building an [AI governance framework](/blog/ai-governance-framework-growing-businesses).',
        '• **AI use policy:** one or two pages. It covers which tools are approved, what data must never go into them, when a person must review AI output before it is used, and who to ask.\n• **Approved tools and accounts:** business accounts with suitable data terms instead of personal free accounts, set up and owned by the business.\n• **Data rules:** which customer, staff and financial data may be processed, where, and for how long, aligned with your existing [data and integration](/services/data-and-integration) set-up.\n• **Training (AI literacy):** a practical session for the people affected, covering what the tools do well, where they fail, how to check output and what the policy says.\n• **A register:** a simple list of the AI systems in use, their owner, the data they touch and when they were last reviewed.',
        'Several frameworks and rules shape this work. We use them as references and do not claim certification:',
        '• **NIST AI Risk Management Framework:** a voluntary US framework (version 1.0, January 2023) organised into four functions, Govern, Map, Measure and Manage, with a Generative AI Profile (NIST AI 600-1, July 2024). NIST says version 1.0 is being revised.\n• **ISO/IEC 42001:** the international standard for an AI management system, which organisations can be certified against. Most small businesses do not need certification, but its structure is a useful checklist.\n• **EU AI Act, Article 4 (AI literacy):** as amended by Regulation (EU) 2026/1744 (in force 27 July 2026), providers and deployers of AI systems must "take measures to support the development of AI literacy" of their staff and others using AI systems on their behalf. The amendment softened the duty but did not remove it, and it applies to businesses that use AI, not only to those that build it.\n• **GDPR and UK GDPR, Article 35:** processing that uses new technologies and is likely to result in a high risk to people\'s rights needs a data protection impact assessment before it starts. Many AI uses involving personal data meet that test, so we flag them for an assessment early.\n• **AI in hiring:** New York City\'s Local Law 144 requires a bias audit and candidate notice before automated employment decision tools are used. Colorado\'s new automated decision-making law (SB 26-189) is due to take most effect on 1 January 2027, subject to a pending court challenge. If AI touches hiring or other consequential decisions, we recommend legal advice.',
        'We are not lawyers, and this is not legal advice. Our role is to make sure the questions are asked early, documented and taken to the right adviser, and that the [AI agents and assistants](/services/ai-agents-and-assistants) or automations we recommend are designed with these rules in mind.',
      ],
    },

    // ========== AFTER ==========
    {
      type: 'text',
      eyebrow: 'Measuring it',
      tone: 'paper',
      heading: 'How to Tell If Your AI Strategy Is Working',
      content: [
        'A strategy is working when decisions get made and measured, not when the deck is finished. These are the signs we review with clients:',
        '• **Projects have baselines.** Each roadmap item has a before-figure, such as hours per month-end, response time or error rate, measured before work starts.\n• **Stop rules are used.** At least some ideas are stopped or parked when the evidence says so.\n• **Approved tools are used.** Staff use the approved tools for the tasks in the policy, and unapproved use falls.\n• **Owners act.** Each item has a named owner who reports the measure, not just the consultant.\n• **Spend matches value.** Licences and usage are reviewed against the measured results, and unused licences are cancelled.\n• **The roadmap changes.** It is updated after each project with what was learned.',
        'Reviews after the first project are part of our process, and scope and terms are agreed per project. All documents, configurations and accounts belong to you.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'secondary',
      heading: 'Three Common AI Strategy Mistakes and How to Avoid Them',
      subheading: 'These are the reasons AI strategies end up as shelfware.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Starting with the tool',
          columns: [
            'Licences are bought first, then people look for something to use them on',
            'Start from processes and a measure, and choose tools last',
          ],
        },
        {
          title: 'Pilots with no measure',
          columns: [
            'Pilots never scale and never stop, because nobody agreed what success looks like',
            'A baseline, a target and a stop rule before any pilot starts',
          ],
        },
        {
          title: 'Ignoring people and policy',
          columns: [
            'Staff use unapproved tools with company data, or ignore the new ones',
            'A short AI use policy, approved tools and practical training',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common AI strategy mistakes: starting with the tool, avoided by starting from processes and a measure and choosing tools last; pilots with no measure, avoided with a baseline, a target and a stop rule before any pilot; and ignoring people and policy, avoided with a short AI use policy, approved tools and practical training.',
        944
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'What AI Strategy Consulting Costs',
      content: [
        'We do not publish fixed prices, because one engagement covers a single team of ten and another covers several departments with sensitive data. Every proposal ties the fee to concrete deliverables: the assessment, the roadmap, the policy and training, and the first project. We do not sell open-ended advisory retainers that bill monthly and ship nothing.',
        'What moves the cost:',
        '• **Size and number of teams.** More teams mean more interviews, processes and ideas to score.\n• **State of your data and systems.** Scattered data or systems without integrations need more investigation.\n• **Sensitivity.** Personal, financial or health data adds data protection work to the policy and the routes.\n• **The first project.** Switching on a feature you already own costs far less than a build.\n• **Training.** The number of people and sessions.',
        'The cheapest way to start is the [free automation audit](/free-automation-audit). We look at your processes and current tools, tell you whether a strategy engagement is worth it or whether one obvious project should simply be done, and give you a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on AI Strategy',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of your processes and tools, with a plain answer on strategy engagement, one project, or neither',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'AI opportunity assessment',
          columns: [
            'Inventory, scoring and a ranked opportunity register with routes',
            'Businesses that want a clear list before committing',
          ],
        },
        {
          title: 'Strategy and first project',
          columns: [
            'All six phases: register, roadmap, policy, training and one measured first project',
            'Businesses ready to act on the result',
          ],
        },
        {
          title: 'AI policy and training',
          columns: [
            'Approved tools, an AI use policy, data rules and practical training',
            'Teams already using AI informally',
          ],
        },
        {
          title: 'Pilot review',
          columns: [
            'A review of a stalled pilot or licence, with a fix, switch or stop recommendation',
            'Companies whose first AI attempt did not deliver',
          ],
        },
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'ink',
      heading: 'When We Are Not the Right Fit',
      content: [
        'We would rather say no early than write a strategy nobody uses. We are probably not the right partner if:',
        '• **You need an enterprise transformation programme** across many countries and business units, with change management at scale. That is a job for a large consultancy.\n• **You want a report without any decision.** Our engagements end with choices, owners and a measured first project.\n• **The decision is already made.** If you know exactly which process to automate, skip strategy and go straight to the build, starting with the [free automation audit](/free-automation-audit).\n• **You need legal advice.** We design AI use to fit data protection and sector rules, but legal opinions come from your lawyers.\n• **You want AI to replace professional judgment** in advice, diagnosis or decisions about people without review.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Large Consultancy, Software Vendor, Freelancer or Clickmasters',
      subheading: 'Four common sources of AI advice, compared on the points buyers ask about most.',
      columns: ['Option', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Large consultancy',
          columns: [
            'Deep benchmarks, change management and board-level credibility',
            'Priced and staffed for large enterprises; implementation is often a separate contract',
          ],
        },
        {
          title: 'Software vendor',
          columns: [
            'Free advice and quick set-up of its own product',
            'Every answer tends to involve its own product',
          ],
        },
        {
          title: 'Freelance AI consultant',
          columns: [
            'Affordable and flexible, often strong on one tool',
            'Ask about breadth across tools, data protection and who builds the result',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Advice from the team that builds, vendor-neutral routes, a policy and a measured first project, in accounts you own',
            'Sized for small and mid-sized businesses, not global programmes. Needs time from your owners and the people who do the work',
          ],
        },
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related Services and Guides',
      content: [
        '• **Building what the strategy recommends:** [AI automation](/services/ai-automation), [AI workflow automation](/services/ai-workflow-automation), [business process automation services](/services/business-process-automation), [robotic process automation](/services/robotic-process-automation) and [AI reporting automation](/services/ai-reporting-automation).\n• **AI agents and assistants:** [AI agents and assistants](/services/ai-agents-and-assistants), [AI agent development](/services/ai-agent-development), [AI knowledge assistants](/services/ai-knowledge-assistants) and [AI chatbot development](/services/ai-chatbots).\n• **Custom and data work:** [custom AI development](/services/custom-ai-development), [data and integration](/services/data-and-integration), [AI integration services](/products/general-ai-automation/ai-integration-services) and [AI process optimization](/products/general-ai-automation/ai-process-optimization).\n• **Guides:** [AI implementation roadmap](/blog/ai-implementation-roadmap), how to write [a one-page AI project brief](/blog/how-to-scope-an-ai-project), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) and [workflow automation ROI](/blog/workflow-automation-roi).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Strategy Consulting FAQs',
      items: [
        {
          title: 'What is AI strategy consulting?',
          description:
            'AI strategy consulting helps a business decide where AI is worth using, which tools or builds fit, what rules staff need and what to do first. For a small or mid-sized business, the result should be a short ranked list of processes, a route and measure for each, an AI use policy and a first project, not a general report.',
        },
        {
          title: 'What do AI consulting services include?',
          description:
            'Ours include an inventory of processes, tools, data and current AI use; scoring of each idea on value, feasibility, risk and effort; a roadmap of the first three projects; tool and route recommendations; an AI use policy with approved tools and data rules; a training session; and one first project built and measured.',
        },
        {
          title: 'Do small businesses need an AI strategy?',
          description:
            'They need a short one. Without it, small businesses tend to buy tools before knowing what to use them for, or staff use free tools with company data. A focused engagement gives a few clear decisions and a policy, and often shows that some ideas need a simple rule or a feature you already pay for, not AI.',
        },
        {
          title: 'Do you run AI readiness assessments?',
          description:
            'Yes, as part of a strategy engagement. We score each process you are considering with your team, using evidence rather than opinion, and the result is an order of work: one measured pilot, the fix that unblocks the next idea, and the policy you need. You can also run the checklist yourself first and bring the results to the free audit.',
        },
        {
          title: 'How do you decide which AI ideas to pursue?',
          description:
            'Every idea goes through five questions: is it frequent and valuable enough, could a rule or existing feature do it, is the data ready, could a wrong answer harm someone, and does a tool you already pay for do it. The remaining ideas are scored on value, feasibility, risk and effort using your own volumes and costs.',
        },
        {
          title: 'Are you vendor-neutral?',
          description:
            'We do not resell AI tools, and we recommend the simplest route that works, including features in licences you already hold. We build on several platforms and models, and say which ones we use and why. If we ever had a referral arrangement with a vendor on your shortlist, we would tell you in the proposal.',
        },
        {
          title: 'Do we need an AI use policy?',
          description:
            'If your staff use AI tools at work, yes. A short policy names approved tools, says what data may and may not go into them, who approves new tools, and how AI output is checked before it is used. It protects client and company data and lets staff use AI openly instead of quietly.',
        },
        {
          title: 'What is the difference between an AI consultant and an AI developer?',
          description:
            'A consultant decides what should be done and why; a developer builds it. Problems start when the two are separated: recommendations nobody has priced, or builds nobody checked were worth doing. Our team does both, so the roadmap includes cost ranges we would stand behind and the first project is built by the same people.',
        },
        {
          title: 'Can you implement the strategy as well?',
          description:
            'Yes. The engagement ends with one project built or switched on and measured. After that, you can continue with us on the next roadmap items, do them in-house using the documents we hand over, or use another partner. You own the roadmap, policy, configurations and accounts.',
        },
        {
          title: 'How much does AI strategy consulting cost?',
          description:
            'Cost depends on the number of teams, the state of your data and systems, how sensitive the data is, the first project and training. We do not publish fixed prices, and we do not sell open-ended retainers. The free automation audit ends with a scoped proposal if there is a fit.',
        },
        {
          title: 'How long does an AI strategy engagement take?',
          description:
            'It depends on the size of the business, the number of teams and how quickly people and systems are available. It is designed to be short, with the first project included so results arrive within the engagement rather than after it. The timeline is agreed in your proposal.',
        },
        {
          title: 'What if the answer is that we should not use AI?',
          description:
            'Then that is the answer, and it is a useful one. Many ideas are better served by a simple workflow, a setting in a tool you already pay for, better data or no change at all. The opportunity register records why each idea was dropped, so the same debate does not have to happen again.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Get an Honest Read on Where AI Pays Off in Your Business',
      subheading:
        'Book a free automation audit. We look at how work gets done, the tools you already pay for and how your team uses AI today, then send back whether a strategy engagement is worth it, which one or two projects look strongest, and a scoped proposal. If one obvious project should simply be done, or nothing is worth doing yet, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
