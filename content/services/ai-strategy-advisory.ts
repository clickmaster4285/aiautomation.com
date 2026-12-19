// content/services/ai-strategy-advisory.ts
// Service page: /services/ai-strategy-advisory (landing page for the AI Strategy & Development category).
// Primary keyword cluster: "AI strategy consulting / advisory", "AI consulting services", "AI consultant",
// "AI consulting companies" (see content/solution-index.ts). Old URLs /services/ai-consulting and
// /ai-strategy-development redirect here (next.config.ts). Build work belongs to the service pages it links to.
// See content/seo-content/ai-strategy-advisory-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/ai-strategy-advisory-seo/. Diagrams: scripts/content-images/pages/ai-strategy-advisory.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or
// time-saved promises. The old "500+ projects / 120+ clients" stats were never approved and have been removed.
// Third-party statistics and legal facts are dated and sourced in file 06; re-check them before relying on them.
// Fourth pass (17 Dec 2026): reports/ai-strategy-advisory/. Statistics and legal facts re-verified on primary sources
// with links on the page; process told once (phase table); illustrative opportunity register; one free-audit name.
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
  ogImageAlt:
    'AI Strategy Consulting from Clickmasters AI Automation: ranked AI opportunities, a roadmap, an AI use policy and one first project measured against a baseline.',
  schema: { serviceType: 'AI strategy consulting', areaServed: ['United States', 'United Kingdom', 'Pakistan'] },
  lastReviewed: '2026-12-19',
  singleTables: true,
  leadOffer: 'AI strategy audit',
  conversion: {
    "formIntro": "No pitch. A free 30-minute call about the AI ideas you are weighing, the tools you already pay for and how your team uses AI today.",
    "messagePlaceholder": "What are you weighing? e.g. where to start, which tools to allow (optional)",
    "barNote": "Free 30-minute AI strategy audit",
    "barText": "Request a Consultation"
  },
  title: 'AI Strategy Consulting & Advisory Services | Clickmasters',
  metaDescription:
    'AI strategy consulting for small and mid-sized businesses: ranked AI opportunities, tool choices, an AI use policy, a roadmap and a measured first project.',
  keywords:
    'ai strategy consulting, ai strategy advisory, ai consulting services, ai consultant, ai consulting companies, ai consulting for small business, ai roadmap consulting, ai use policy, ai governance for small business',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Strategy Consulting: Find Where AI Pays Off, Then Prove It',
      subheading:
        'AI strategy consulting helps you decide where AI is worth using in your business, which tools fit, what rules your team needs, and what to do first. Clickmasters gives small and mid-sized businesses a ranked list of opportunities from their own processes, a route and a measure for each, an AI use policy, and one first project built and measured by the same team.',
      stats: [
        { label: 'YOU GET', value: 'Ranked opportunities, a roadmap and an AI policy' },
        { label: 'ROUTES', value: 'Rule, tool you own, platform or custom build' },
        { label: 'PROOF', value: 'One first project, measured against a baseline' },
        { label: 'START', value: 'Free AI strategy audit: a 30-minute call' },
      ],
      ctas: [
        { text: 'Request an AI Strategy Consultation', link: '/free-automation-audit', primary: true },
        { text: 'See a worked example', link: '#example-an-ai-strategy-for-a-40-person-accounting-firm' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Strategy Consulting at a Glance',
      content: [
        '• **What it is:** a short, structured engagement that turns "we should be doing something with AI" into a ranked list of specific processes, a route for each and a first project.\n• **Who it is for:** owners, managing directors and operations leads of businesses with roughly 10 to 500 staff, without an in-house AI team.\n• **What you receive:** an opportunity register, a readiness and data review, a roadmap with a business case for each item, tool and route recommendations, an AI use policy and training, and one first project built and measured.\n• **What makes it different:** the team that advises is the team that builds, so every recommendation has to be something we would be willing to build, and we tell you when the answer is a rule, a setting or nothing.\n• **Where it fits:** the planning step before [AI automation](/services/ai-automation) and [custom AI development](/services/custom-ai-development). Start with a [free AI strategy audit](/free-automation-audit).\n• **The free audit:** a 30-minute call about one process or the AI ideas you are weighing, with a straight answer on what is worth doing, including "nothing yet". A scoped proposal follows only if there is a fit.',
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
        'Our AI strategy and advisory services decide what should be done and why. Implementation is building it. The two are separate decisions, and the engagement makes the line between them clear:',
        '• **AI strategy and advisory:** finding and scoring opportunities, checking readiness and data, estimating value and cost, choosing tools and routes, setting guardrails, and agreeing a roadmap with a measure for each item. This part ends with a roadmap you approve and a written brief for the first project.\n• **AI implementation:** building, integrating, deploying and supporting the chosen solution. In our engagement it starts with the first project, which we build or switch on and measure, so the roadmap is tested before you commit to the rest. Later items can be built by us, by your own team or by another partner.',
        'The six phases, what you receive from each and what you approve before the next are set out in our process below.',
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
      subheading:
        'Documents your team can use without us, and one working result. Value and cost figures in them are estimates with their assumptions written down, tested against a baseline in the first project.',
      columns: ['Deliverable', 'What it contains', 'Why it matters'],
      items: [
        {
          title: 'Opportunity register',
          columns: [
            'Every idea we looked at, scored on the eight factors below, with its route, the reason it was kept or dropped, and a decision: proceed, investigate or reject',
            'Stops the same ideas being debated again, and shows why others were ruled out',
          ],
        },
        {
          title: 'Readiness and data review',
          columns: [
            'For the shortlisted ideas: where the data sits, its quality and access, the systems that would need connecting, and who would own the result',
            'Finds the blockers before money is spent on a build',
          ],
        },
        {
          title: 'Business case per roadmap item',
          columns: [
            'Estimated value from your own volumes, time and costs, set-up and running costs, and the assumptions behind each figure',
            'Makes the trade-off explicit. It is an estimate to test, not a promised return',
          ],
        },
        {
          title: 'Tool and route recommendations',
          columns: [
            'What to switch on in tools you already pay for, what to buy, and what to build, with the vendors compared and the trade-offs',
            'Avoids paying twice for the same capability',
          ],
        },
        {
          title: 'Roadmap',
          columns: [
            'The first three projects in order, each with a route, owner, cost range, baseline, success metric and stop rule',
            'Turns "do AI" into decisions someone owns',
          ],
        },
        {
          title: 'First-project brief',
          columns: [
            'Scope, users, data, baseline, success metric, stop rule and acceptance test for the first project',
            'Defines what done means before anything is built',
          ],
        },
        {
          title: 'AI use policy and risk notes',
          columns: [
            'Approved tools, what data may and may not go into them, who approves new tools, how AI output is checked, and the legal or sector questions to take to your advisers',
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
            'One roadmap item built or switched on, measured against its baseline and documented. This is where implementation starts',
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
      // Illustrative example, not a client project. TODO(evidence): replace or supplement with a client-approved
      // case study for this service when one exists; never fill this with an unapproved or invented project.
      example: {
        "label": "Illustrative example",
        "situation": "An accounting firm with 40 staff whose partners want to use AI, and where staff already paste client emails into a free chat assistant.",
        "challenge": "There is no agreed list of where AI would help, no rule on which tools staff may use with client data, and the AI features in the firm’s Microsoft 365 plan are untested.",
        "approach": "Interviews and walk-throughs, twelve ideas scored, a route chosen for each, a one-page AI use policy, and one first project measured against a baseline.",
        "systems": [
          "Microsoft 365",
          "Bookkeeping software with an extraction feature",
          "Practice management software",
          "Client email",
          "A free chat assistant in unapproved use"
        ],
        "checks": [
          "Every idea scored on value, effort, risk and data before any tool is chosen",
          "Baselines measured during discovery, such as hours keyed per month-end",
          "A stop rule if extraction accuracy is below what staff accept",
          "A tool trial before any extra licence is bought",
          "Legal and professional questions listed for the firm’s own advisers"
        ],
        "benefits": [
          "A short, ranked list instead of a slide deck",
          "Clear rules on which AI tools staff may use with client data",
          "One measured change before any further spending",
          "Rejected ideas recorded with the reason, so they are not reopened without new facts"
        ],
        "oversight": [
          "Tax advice stays with qualified staff, so the client chatbot idea was rejected",
          "Every AI draft is reviewed before it is sent",
          "The measured result decides the next step, including stopping",
          "Legal opinions come from the firm’s lawyers, not from us"
        ]
      },
      visuals: [
        {
          "kind": "roadmap",
          "title": "Roadmap one-pager: the accounting firm example",
          "lanes": [
            {
              "tag": "Do first",
              "title": "First project and guardrails",
              "items": [
                {
                  "title": "Bank statement and receipt extraction",
                  "detail": "The bookkeeping tool’s own feature plus a small workflow. Baseline: hours keyed per month-end. Stop rule on accuracy."
                },
                {
                  "title": "AI use policy and training",
                  "detail": "One page: approved tools, no client data anywhere else, every AI draft reviewed before it is sent."
                }
              ]
            },
            {
              "tag": "Quick wins",
              "title": "No AI needed",
              "items": [
                {
                  "title": "Missing-document reminders",
                  "detail": "Scheduled reminders in the practice management software."
                },
                {
                  "title": "Engagement letter templates",
                  "detail": "Templates and required fields in the current system, set up by the firm itself."
                }
              ]
            },
            {
              "tag": "Investigate",
              "title": "Trial before buying",
              "items": [
                {
                  "title": "Drafts of routine client emails",
                  "detail": "A short trial of the AI drafting in the firm’s office suite. An extra licence only if the trial justifies it."
                }
              ]
            },
            {
              "tag": "Rejected",
              "title": "Not now, with the reason",
              "items": [
                {
                  "title": "Public chatbot answering tax questions",
                  "detail": "High risk, and advice must stay with qualified staff. Revisit only as an internal tool that drafts answers for staff to check."
                }
              ]
            }
          ],
          "note": "Illustrative deliverable built from the example and register on this page. In a real engagement every entry comes from your own processes and measured baselines."
        }
      ],
      content: [
        'This example is an illustration, not a client case. Take an accounting firm with 40 staff. Partners want to "use AI", several staff already paste client emails into a free chat assistant, and the firm pays for Microsoft 365 but has not switched on any AI features.',
        '1. **Inventory:** interviews and walk-throughs cover onboarding, bookkeeping, month-end, tax returns and client email. The free chat assistant use is found and logged.\n2. **Score:** twelve ideas are scored. Drafting replies to routine client emails and extracting data from bank statements and receipts score highest. An AI tax-advice chatbot for clients is dropped: high risk, and advice must stay with qualified staff.\n3. **Routes:** document extraction goes to an existing bookkeeping tool\'s feature plus a small workflow; email drafting is tested with the AI features in the firm\'s Microsoft 365 plan, and an extra licence is bought only if the trial justifies it; nothing is custom-built yet.\n4. **Guardrails:** a one-page AI use policy bans client data in unapproved tools, names the approved ones and says every AI draft is reviewed before it is sent. A training session covers it.\n5. **Roadmap and measure:** document extraction is first, with the current hours per month-end as the baseline and a stop rule if accuracy is below what staff accept.\n6. **First result:** the extraction workflow runs for one month-end, and the measured result decides the next step.',
        'The firm ends with a short list, a policy staff actually follow, and one measured change, instead of a slide deck. Similar patterns apply in [professional services](/industries/ai-automation-for-professional-services) and [law firms](/industries/ai-automation-for-law-firms).',
      ],
    },

    // ========== OPPORTUNITY REGISTER (ILLUSTRATIVE) ==========
    {
      type: 'grid',
      eyebrow: 'Opportunity register',
      tone: 'secondary',
      heading: 'The Accounting Firm\'s Opportunity Register, Illustrated',
      subheading:
        'Five of the firm\'s twelve ideas, as the register records them. All entries are illustrative; in a real engagement each baseline is measured during discovery.',
      columns: ['Business problem', 'Proposed route', 'Expected benefit', 'Effort', 'Risk', 'Baseline', 'Success metric', 'Decision'],
      items: [
        {
          title: 'Keying bank statements and receipts at month-end',
          columns: [
            'Third-party AI: the extraction feature in the bookkeeping tool the firm already licenses, plus a small workflow',
            'Fewer staff hours per month-end and a faster close',
            'Low: the feature is licensed; set-up, testing and a review step',
            'Medium: wrong figures posted. Low-confidence items go to a person, and client data stays in the approved tool',
            'Hours spent keying data, timed over one month-end',
            'Hours per month-end and the share of entries corrected',
            'Proceed as the first project',
          ],
        },
        {
          title: 'Routine client email replies',
          columns: [
            'Existing software: AI drafting in the firm\'s office suite, tested in a short trial before any extra licence',
            'Less time on routine replies and more consistent wording',
            'Low: configuration and a review rule in the policy',
            'Medium: wrong or confidential content sent. Every draft is reviewed before sending',
            'Time spent on routine replies, sampled over two weeks',
            'Time per reply and the share of drafts sent with minor edits',
            'Investigate: second on the roadmap, after the trial',
          ],
        },
        {
          title: 'Chasing clients for missing documents',
          columns: [
            'Rule-based automation: scheduled reminders in the practice management software, with no AI',
            'Fewer manual chasers, and documents arriving earlier',
            'Low',
            'Low: reminders reach the wrong person if contact details are out of date',
            'Reminders sent by hand per month, and days to receive documents',
            'Days from request to documents received',
            'Proceed as a quick win',
          ],
        },
        {
          title: 'Inconsistent engagement letters',
          columns: [
            'Existing software configuration: templates and required fields in the current system',
            'Fewer corrections and consistent terms',
            'Low',
            'Low',
            'Letters returned for correction per quarter',
            'The same count one quarter later',
            'Proceed, done by the firm itself',
          ],
        },
        {
          title: 'Clients asking tax questions out of hours',
          columns: [
            'A public AI chatbot giving tax answers',
            'Faster answers for clients',
            'Medium to high',
            'High: incorrect advice reaching clients, and advice must stay with qualified staff',
            'Out-of-hours questions per month',
            'None set',
            'Reject. Revisit only as an internal tool that drafts answers for staff to check',
          ],
        },
      ],
    },

    // ========== EVIDENCE ==========
    {
      type: 'text',
      eyebrow: 'Why it matters',
      tone: 'paper',
      heading: 'Why Most AI Efforts Stall, and What the Evidence Says',
      content: [
        'AI use in businesses is growing fast, but using AI is not the same as getting value from it. The official adoption figures, each measured in its own way:',
        '• **European Union:** Eurostat reports that 32.5% of EU enterprises with 10 or more employees used at least one AI technology in 2026, up from 20.0% in 2025 and 13.5% in 2024. The share was 28.8% for small enterprises (10 to 49 staff) and 70.8% for large ones (250 or more), in its annual survey of enterprise ICT use ([Eurostat, 15 December 2026](https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261215-2)).\n• **United States:** in the Census Bureau\'s Business Trends and Outlook Survey, 24.6% of employer businesses said they had used AI in a business function in the previous two weeks (2 to 15 November 2026), from 23.2% of firms with one to four employees to 38.7% of firms with 250 or more ([US Census Bureau](https://www.census.gov/hfp/btos/data)).\n• **United Kingdom:** the Office for National Statistics estimates that around 35% of businesses with 10 or more employees used at least one AI technology in June 2026, up from around 12% in late 2023 ([ONS, July 2026](https://www.ons.gov.uk/businessindustryandtrade/business/businessservices/articles/artificialintelligenceinukbusinesses/2023to2026)).',
        'These surveys count whether a business uses AI at all, not whether it pays off, and their questions and populations differ, so they should not be compared with each other. Value is a separate question. In BCG\'s survey of 1,330 senior executives, published in September 2026, almost half of companies were generating value from AI, which leaves the other half still waiting for it ([BCG, 2026](https://www.bcg.com/press/30september2026-ai-starting-to-pay-off-companies-generate-value)).',
        'Staff often move faster than the business. In Microsoft and LinkedIn\'s 2024 Work Trend Index, a survey of 31,000 knowledge workers in 31 markets, 75% said they used generative AI at work, and 78% of those users brought their own AI tools ([Microsoft, May 2024](https://www.microsoft.com/en-us/worklab/work-trend-index/ai-at-work-is-here-now-comes-the-hard-part)). That is why our inventory always includes the AI people already use, and why a use policy comes before the first project.',
        'The research on results points the same way: AI helps on the right tasks and hurts on the wrong ones. In a study of 5,172 customer support agents at one company, published in the Quarterly Journal of Economics in 2025, access to an AI assistant raised issues resolved per hour by 15% on average and by about 30% for novice and lower-skilled agents ([QJE](https://academic.oup.com/qje/article/140/2/889/7990658)). In a pre-registered experiment with 758 BCG consultants, run in 2023 and published in Organization Science in 2026, those using AI on tasks suited to it completed 12.2% more tasks, 25.1% more quickly and at significantly higher quality. On a task chosen to be outside what the AI did well, they were 19% less likely to reach a correct answer than consultants without AI ([Organization Science](https://doi.org/10.1287/orsc.2025.21838)).',
        'That second finding is the case for strategy before tools: the same AI that speeds up one task makes another worse, and the difference only shows when you measure. You may also see claims that "95% of AI pilots fail" or "80% of AI projects fail". We do not rely on them: they describe other organisations, measured in other ways, and RAND, the source usually given for the second, introduces it with "by some estimates" ([RAND, 2024](https://www.rand.org/pubs/research_reports/RRA2680-1.html)). A baseline and a measure for your own processes are worth more than either.',
      ],
    },

    // ========== SCORING ==========
    {
      type: 'text',
      eyebrow: 'Scoring ideas',
      tone: 'secondary',
      heading: 'How We Decide Which AI Ideas Are Worth Doing',
      content: [
        'Every idea goes through the same five questions, in this order. Most ideas leave the list at the first two, and that is a good result: it saves money and keeps attention on the few that matter. The ones that remain are prioritised on eight factors, using your own volumes, costs and systems rather than industry averages:',
        '• **Business value:** the time, cost, errors or revenue affected, estimated from your volumes.\n• **Feasibility:** whether current tools and models can do the task reliably enough.\n• **Data readiness:** whether the data exists, is good enough, and can be used lawfully for this purpose.\n• **Integration complexity:** how many systems the solution must read from or write to.\n• **Implementation effort:** the set-up, build, testing and training needed.\n• **Risk:** the harm a wrong output could do, plus data protection, security and sector rules.\n• **Time to measurable benefit:** how soon a result can be measured against the baseline.\n• **Ownership and operational readiness:** whether someone will own the result, check its output and keep it running.',
        'AI is not the default answer. Each idea gets the simplest route that works: a setting in software you already have, a rule-based automation, [workflow automation](/services/ai-workflow-automation) across your systems, a third-party AI product, [custom AI development](/services/custom-ai-development), or no change. "Does a tool you already pay for do it?" often finds AI features already included in licences you hold. Value estimates are assumptions, written down with the volumes and costs behind them, and the first project tests them against a baseline. We do not promise a return on investment.',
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

    // ========== PROCESS AND PHASE GATES ==========
    {
      type: 'grid',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How an AI Strategy Engagement Works, From Discovery to a Measured First Project',
      subheading:
        'We look at how work is actually done, not how the process document says it is done, and each phase ends with a decision you approve. How long each phase takes depends on your size, teams and availability, so the timeline is set in your proposal.',
      columns: ['Phase', 'What happens', 'What you receive', 'What you approve before the next phase'],
      items: [
        {
          title: 'Discovery',
          columns: [
            'Interviews with owners and the people who do the work, process walk-throughs, and an inventory of tools, data and the AI staff already use, approved or not',
            'A list of the processes and ideas in scope, and of the AI already in use',
            'The scope, the teams involved and what success means for you',
          ],
        },
        {
          title: 'Assessment',
          columns: [
            'Each idea run through the five questions and prioritised on the eight factors; readiness and data checked for the shortlist',
            'The opportunity register and the readiness and data review',
            'A shortlist you agree with',
          ],
        },
        {
          title: 'Roadmap',
          columns: [
            'Routes chosen, value and costs estimated, and the first three projects put in order',
            'The roadmap, a business case per item, tool and route recommendations, and the first-project brief',
            'The roadmap and the first-project brief, in writing',
          ],
        },
        {
          title: 'Guardrails',
          columns: [
            'Policy, approved tools and data rules written with you, legal and sector questions listed for your advisers, and training delivered',
            'The AI use policy, risk notes and a training session',
            'The policy, adopted and shared with staff',
          ],
        },
        {
          title: 'First project',
          columns: [
            'One roadmap item built or switched on and run against its baseline. This is where implementation starts',
            'A working result, its measured outcome and documentation',
            'The measured result, and a named owner',
          ],
        },
        {
          title: 'Review',
          columns: [
            'Results and lessons reviewed, the roadmap updated and the next item chosen',
            'An updated roadmap',
            'The next item, or a decision to stop. Further work is scoped and agreed per project',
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
        'Good practice we recommend and build with you, not legal requirements in themselves:',
        '• **AI use policy:** one or two pages. It covers which tools are approved, what data must never go into them, when a person must review AI output before it is used, and who to ask.\n• **Approved tools and accounts:** business accounts with suitable data terms instead of personal free accounts, set up and owned by the business.\n• **Data rules:** which customer, staff and financial data may be processed, where, and for how long, aligned with your existing [data and integration](/services/data-and-integration) set-up.\n• **Practical training:** a session for the people affected, covering what the tools do well, where they fail, how to check output and what the policy says.\n• **A register:** a simple list of the AI systems in use, their owner, the data they touch and when they were last reviewed.',
        'Legal duties that may apply, depending on where you operate, what the AI does and whose data it uses:',
        '• **EU AI Act, Article 4 (AI literacy):** a business that uses an AI system in its work is a "deployer", and providers and deployers must "take measures to support the development of AI literacy" of their staff and others operating AI on their behalf, taking into account their knowledge, the context and the people affected. The duty has applied since 2 February 2025. Regulation (EU) 2026/1744, in force since 27 July 2026, softened it and states that no specific level of literacy has to be guaranteed. What is proportionate differs between a team using a chat assistant and a business building AI into its products, so one generic course or policy is not automatically enough ([AI Act Service Desk](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4), [European Commission Q&A](https://digital-strategy.ec.europa.eu/en/node/13629)).\n• **GDPR and UK GDPR, Article 35:** a data protection impact assessment is required before processing that is likely to result in a high risk to people\'s rights, judged on its nature, scope, context and purposes, and always in the cases the article lists, such as systematic automated evaluation of people with legal or similarly significant effects. Regulators treat innovative technology as one risk indicator, so many AI uses of personal data will need one, but it is decided case by case ([Article 35](https://www.legislation.gov.uk/eur/2016/679/article/35), [EDPB guide for small businesses](https://www.edpb.europa.eu/sme-data-protection-guide/be-compliant_en)).\n• **Personal data in general:** each use needs a lawful basis (Article 6), only the data the purpose needs should be used (Article 5(1)(c)), and a provider that processes personal data for you needs a processor contract (Article 28). As the controller, your business carries these duties. Decisions based solely on automated processing with legal or similarly significant effects on people are restricted by Article 22 in the EU, and by Articles 22A to 22D in the UK since 5 February 2026.\n• **AI in hiring in New York City:** Local Law 144 requires employers and employment agencies that use an automated employment decision tool for candidates or employees in the city to have it bias-audited within one year before use, publish a summary of the results, and notify candidates at least 10 business days before use ([NYC Department of Consumer and Worker Protection](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page)).\n• **Colorado:** SB 26-189, signed on 14 May 2026, replaces the Colorado AI Act with rules for developers and deployers of automated decision-making technology used in consequential decisions, such as employment, housing, lending, insurance and health care. It applies to decisions made from 1 January 2027. A federal lawsuit challenged the earlier law, and how it affects the new one is unresolved ([Colorado General Assembly](https://leg.colorado.gov/bills/SB26-189)).',
        'Voluntary frameworks we use as references, without claiming certification:',
        '• **NIST AI Risk Management Framework 1.0:** a voluntary US framework published in 2023, organised into four functions, Govern, Map, Measure and Manage, with a Generative AI Profile (NIST AI 600-1, July 2024). On 9 December 2026 NIST released an initial public draft of an update (NIST SP 2400-101), open for comment until 8 February 2027. Until a final version is published, 1.0 remains the current framework ([NIST](https://www.nist.gov/itl/ai-risk-management-framework), [draft update](https://www.nist.gov/itl/si-risk-management-framework/si-ai-rmf-development)).\n• **ISO/IEC 42001:2023:** the international standard for an AI management system, which organisations can choose to be certified against by independent certification bodies. Most small businesses do not need certification, but its structure is a useful checklist.',
        'We are not lawyers, and this is not legal advice. Following these recommendations does not by itself make AI use compliant. Our role is to make sure the questions are asked early, documented and taken to the right adviser, and that the [AI agents and assistants](/services/ai-agents-and-assistants) or automations we recommend are designed with these rules in mind. Sources checked on 17 December 2026.',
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
        'Reviews after the first project are part of our process, and scope and terms are agreed per project. Documents, configurations and accounts are handed over to you under the terms of your contract.',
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
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'What AI Strategy Consulting Services Cost',
      content: [
        'We do not publish fixed prices, because one engagement covers a single team of ten and another covers several departments with sensitive data. Every proposal ties the fee to concrete deliverables: the assessment, the roadmap, the policy and training, and the first project. We do not sell open-ended advisory retainers that bill monthly and ship nothing.',
        'What moves the cost:',
        '• **Size and number of teams.** More teams mean more interviews, processes and ideas to score.\n• **State of your data and systems.** Scattered data or systems without integrations need more investigation.\n• **Sensitivity.** Personal, financial or health data adds data protection work to the policy and the routes.\n• **The first project.** Switching on a feature you already own costs far less than a build.\n• **Training.** The number of people and sessions.',
        'The cheapest way to start is the [free AI strategy audit](/free-automation-audit), a 30-minute call. We look at one process or the AI ideas you are weighing, tell you whether a strategy engagement is worth it or whether one obvious project should simply be done, and send a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on AI Strategy',
      subheading: 'Every engagement starts with the free AI strategy audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Where it ends', 'Best for'],
      items: [
        {
          title: 'Free AI strategy audit',
          columns: [
            'A 30-minute call about one process or the AI ideas you are weighing',
            'A straight answer on the call, and a scoped proposal if there is a fit',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'AI opportunity assessment',
          columns: [
            'Discovery and assessment: the opportunity register, with readiness notes and a route for each idea',
            'At the ranked register, with no roadmap or build',
            'Businesses that want a clear list before committing',
          ],
        },
        {
          title: 'Strategy and first project',
          columns: [
            'All six phases: register, roadmap and business cases, policy, training and one first project',
            'After the first project is measured and the roadmap updated',
            'Businesses ready to act on the result',
          ],
        },
        {
          title: 'AI policy and training',
          columns: [
            'Approved tools, an AI use policy, data rules and practical training',
            'When the policy is adopted and the training delivered',
            'Teams already using AI informally',
          ],
        },
        {
          title: 'Pilot review',
          columns: [
            'A review of a stalled pilot or licence: what happened and what it showed',
            'At a fix, switch or stop recommendation',
            'Companies whose first AI attempt did not deliver',
          ],
        },
        {
          title: 'Later roadmap items',
          columns: [
            'Implementation of the next items through the relevant build service, by the same team',
            'Scoped and agreed per project',
            'Businesses that want the team that advised to keep building',
          ],
        },
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'ink',
      heading: 'When You Need a Large Consultancy, a Lawyer or No Strategy Yet',
      content: [
        'We would rather say no early than write a strategy nobody uses. We are probably not the right partner if:',
        '• **You need an enterprise AI transformation programme** across many countries and business units, with change management at scale. That is a job for a large consultancy.\n• **You want a report without any decision.** Our engagements end with choices, owners and a measured first project.\n• **The decision is already made.** If you know exactly which process to automate, skip strategy and go straight to the build, starting with the [free AI strategy audit](/free-automation-audit).\n• **You need legal advice.** We design AI use to fit data protection and sector rules, but legal opinions come from your lawyers.\n• **You want AI to replace professional judgment** in advice, diagnosis or decisions about people without review.',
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
        '• **Building what the strategy recommends:** [AI automation](/services/ai-automation), [AI workflow automation services](/services/ai-workflow-automation), [business process automation services](/services/business-process-automation), [robotic process automation](/services/robotic-process-automation) and [AI reporting automation](/services/ai-reporting-automation).\n• **AI agents and assistants:** [AI agents and assistants](/services/ai-agents-and-assistants), [AI agent development services](/services/ai-agent-development), [AI knowledge assistants](/services/ai-knowledge-assistants) and [AI chatbot development](/services/ai-chatbots).\n• **Custom and data work:** [custom AI development](/services/custom-ai-development), [data and integration](/services/data-and-integration), [AI integration services](/products/general-ai-automation/ai-integration-services) and [AI process optimization](/products/general-ai-automation/ai-process-optimization).\n• **Guides:** [AI implementation roadmap](/blog/ai-implementation-roadmap), how to write [a one-page AI project brief](/blog/how-to-scope-an-ai-project), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) and [workflow automation ROI](/blog/workflow-automation-roi).',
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
            'Each idea first goes through five questions. Those that pass are prioritised on eight factors, including value, data readiness, risk and time to measurable benefit, using your own volumes and costs. The answer can be AI, a rule, a setting in software you already have, or no change.',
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
            'Yes. The advisory part ends with a roadmap you approve and a brief for the first project; implementation starts with that project, which we build or switch on and measure within the engagement. After that, you can continue with us on the next roadmap items, do them in-house using the documents we hand over, or use another partner. The roadmap, policy, configurations and accounts are handed over to you.',
        },
        {
          title: 'How much do AI strategy consulting services cost?',
          description:
            'Cost depends on the number of teams, the state of your data and systems, how sensitive the data is, the first project and training. We do not publish fixed prices, and we do not sell open-ended retainers. The free AI strategy audit ends with a scoped proposal if there is a fit.',
        },
        {
          title: 'What happens in the free AI strategy audit?',
          description:
            'It is a free 30-minute call with no obligation, booked through our free audit page. We walk through one process or the short list of AI ideas you are weighing. Bring a rough description of the work, how often it happens, the main tools you pay for and how staff use AI today. On the call you get a straight answer: a strategy engagement, one obvious project, a simpler fix, or nothing yet. If AI is not the right answer, we say so. If there is a fit, a written scoped proposal follows.',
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
        'Book a free AI strategy audit: a 30-minute call about one process or the AI ideas you are weighing, the tools you already pay for and how your team uses AI today. You get a straight answer on whether a strategy engagement is worth it, whether one obvious project should simply be done, or whether nothing is worth doing yet. If there is a fit, a scoped proposal follows. There is no obligation to go further.',
      cta: {
        text: 'Book a Free AI Strategy Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
