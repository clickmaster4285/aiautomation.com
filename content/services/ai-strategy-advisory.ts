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
// Fifth pass (29 Dec 2026): page shortened and proof added. All twelve ideas of the example are shown and scored, the register is
// a free template (public/downloads/ai-opportunity-register-template.csv), and a ranking test was run on it
// (public/downloads/ai-idea-ranking-test.mjs.txt; if it changes, run it again and update the figures here). The test uses equal
// weights because no Clickmasters weighting is documented; do not present any weighting as ours. "At a glance", common mistakes,
// "Not a fit" and the related links were merged into other sections. BCG and other figures not re-verified today were removed.
import { ServiceContent } from '../type';
import { COMPANY_FACTS } from '@/lib/company-facts';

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
  lastReviewed: '2026-12-30',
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
    'ai strategy consulting, ai strategy advisory, ai consulting services, ai consultant, ai consulting companies, ai consulting for small business, ai roadmap consulting, ai use policy, ai governance for small business, ai consulting for small businesses, generative ai consulting, what does an ai consultant do',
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
        { label: 'TEMPLATE', value: 'A scored register of 12 example ideas, free to download' },
      ],
      ctas: [
        { text: 'Request an AI Strategy Consultation', link: '/free-automation-audit', primary: true },
        { text: 'See a worked example', link: '#example-an-ai-strategy-for-a-40-person-accounting-firm' },
      ],
    },

    // ========== WHAT IT INCLUDES ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'ink',
      heading: 'What AI Strategy Consulting Includes',
      content: [
        'An AI strategy for a small or mid-sized business is not a vision statement. It is a decision about which few processes to change first, how, and how you will know it worked. Most of the value comes from the ideas it rules out. Our AI consulting for small businesses and mid-sized companies is built for owners and operations leads with roughly 10 to 500 staff and no in-house AI team.',
        'Our AI consulting services cover two separate decisions, and the line between them is clear:',
        '• **AI strategy and advisory:** what should be done and why. It ends with a roadmap you approve and a written brief for the first project.\n• **AI implementation:** building it. This starts with the first project, which we build or switch on and measure, so the roadmap is tested before you commit to the rest. Later items can be built by us, your own team or another partner.',
        'The team that advises is the team that builds, so every recommendation has to be something we would be willing to build. Depending on the idea, the route may be [AI automation](/services/ai-automation), [AI workflow automation](/services/ai-workflow-automation), [business process automation services](/services/business-process-automation), [robotic process automation](/services/robotic-process-automation), [AI agents and assistants](/services/ai-agents-and-assistants) or [custom AI development](/services/custom-ai-development). It may also be a rule, a setting or nothing.',
      ],
      figure: fig(
        'strategy-anatomy',
        'What AI strategy consulting delivers: an inventory of processes, tools, data and the AI staff already use; each idea scored on value, feasibility, risk and effort; a route chosen for each, from a simple rule or a tool you own to a platform, a custom build or not now; guardrails including an AI use policy, approved tools, data rules and training; a roadmap of the first three projects with a measure and an owner each; and one project built and measured against its baseline.',
        1153,
        'Most of the value comes from the ideas the strategy rules out.'
      ),
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'paper',
      heading: 'Example: An AI Strategy for a 40-Person Accounting Firm',
      // Illustrative example, not a client project. TODO(evidence): replace or supplement with a client-approved
      // case study for this service when one exists; never fill this with an unapproved or invented project.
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
                  "title": "Meeting summaries and routine email drafts",
                  "detail": "Close in score, so a short trial of each decides. An extra licence only if the trial justifies it."
                }
              ]
            },
            {
              "tag": "Rejected",
              "title": "Not now, with the reason",
              "items": [
                {
                  "title": "Public chatbot answering tax questions",
                  "detail": "Advice must stay with qualified staff. Revisit only as an internal tool that drafts answers for staff to check."
                }
              ]
            }
          ],
          "note": "Illustrative deliverable built from the example and register on this page. In a real engagement every entry comes from your own processes and measured baselines."
        }
      ],
      content: [
        'This is an illustration, not a client case. An accounting firm has 40 staff. The partners want to "use AI", several people already paste client emails into a free chat assistant, and the AI features in the firm\'s Microsoft 365 plan are untested.',
        'Interviews and walk-throughs produce twelve ideas. Five questions remove seven of them before any scoring, and the other five are scored. Reading data from bank statements comes first, using a feature in the bookkeeping tool the firm already pays for. The baseline is the hours keyed per month-end, with a stop rule if accuracy is below what staff accept. A one-page AI use policy and a training session deal with the free chat assistant.',
        'The firm ends with a short list, a policy staff can follow and one measured change. Similar patterns apply in [professional services](/industries/ai-automation-for-professional-services) and [law firms](/industries/ai-automation-for-law-firms).',
      ],
    },

    // ========== OPPORTUNITY REGISTER (ILLUSTRATIVE) ==========
    // Same data as public/downloads/ai-opportunity-register-template.csv and ai-idea-ranking-test.mjs.txt. Keep all three in step.
    {
      type: 'grid',
      eyebrow: 'Opportunity register',
      tone: 'secondary',
      heading: 'The Accounting Firm\'s Opportunity Register, Illustrated',
      subheading:
        'All twelve ideas, with invented scores out of 40. Eight factors score 1 to 5 and count equally here. An idea that fails a question is not scored, however attractive it looks.',
      columns: ['Idea', 'What the five questions said', 'Decision and route'],
      items: [
        {
          title: 'Extract data from bank statements and receipts',
          columns: [
            'Passed. Score: **33**',
            '**First project.** The bookkeeping tool\'s own feature plus a small workflow',
          ],
        },
        {
          title: 'Summarize client meetings',
          columns: [
            'Passed. Score: **31**',
            '**Trial.** Meeting notes feature in tools the firm owns, with client consent',
          ],
        },
        {
          title: 'Draft replies to routine client emails',
          columns: [
            'Passed. Score: **30**',
            '**Trial.** AI drafting in the firm\'s office suite; every draft reviewed',
          ],
        },
        {
          title: 'Suggest categories for the firm\'s own expenses',
          columns: [
            'Passed. Score: **30**',
            '**Later.** A feature in the accounting tool; a person confirms',
          ],
        },
        {
          title: 'Draft commentary on monthly figures',
          columns: [
            'Passed. Score: **27**',
            '**Later.** AI drafts from final figures only; a manager edits',
          ],
        },
        {
          title: 'Remind clients about missing documents',
          columns: [
            'A rule is enough, so no AI',
            '**Do now.** Scheduled reminders in the practice software, no AI',
          ],
        },
        {
          title: 'Standard engagement letters',
          columns: [
            'A rule is enough, so no AI',
            '**Do now.** Templates and required fields in the current system, no AI',
          ],
        },
        {
          title: 'Search past advice',
          columns: [
            'The data is missing or scattered',
            '**Parked.** Sort and tidy the documents first, then a knowledge assistant',
          ],
        },
        {
          title: 'Predict which clients will leave',
          columns: [
            'The data is missing or scattered',
            '**Parked.** Record why clients leave first',
          ],
        },
        {
          title: 'Screen job applications',
          columns: [
            'Too rare to be worth it',
            '**Dropped.** None: a few hires a year',
          ],
        },
        {
          title: 'Public chatbot answering tax questions',
          columns: [
            'A wrong answer could do harm, so a person must decide',
            '**Rejected.** None in public; perhaps drafts for staff to check',
          ],
        },
        {
          title: 'Prepare tax returns with no review',
          columns: [
            'A wrong answer could do harm, so a person must decide',
            '**Rejected.** None without a qualified reviewer',
          ],
        },
        {
          title: 'Use it for your own ideas',
          columns: [
            'The same ideas with every score, baseline, success metric and stop rule. The seven that failed a question are scored there too, to show why a total alone can mislead',
            '[Download the register as a spreadsheet](/downloads/ai-opportunity-register-template.csv) (CSV)',
          ],
        },
      ],
    },

    // ========== RANKING TEST ==========
    // Real output of public/downloads/ai-idea-ranking-test.mjs.txt (run 29 Dec 2026, Node 24): 96.8%; 54.0% and 92.2%; second place 25.9,
    // 22.2 and 21.9% (24.7% for the top idea itself); 46.4 + 14.1 = 60.5% for reminders and engagement letters.
    {
      type: 'grid',
      eyebrow: 'We tested it',
      tone: 'ink',
      heading: 'Can You Trust a Scored List of AI Ideas? We Tested One',
      subheading:
        'Scores look exact, but they are opinions. So we ranked the firm\'s ideas 10,000 times for each question below, with the inputs changed at random each time. The firm and scores are invented; the point is how a ranked list behaves.',
      columns: ['What we changed', 'What happened', 'What it means for you'],
      items: [
        {
          title: 'How much each factor counts, from half to double',
          columns: [
            'The top idea stayed first in **97%** of rounds',
            'Do not spend a workshop arguing about weights',
          ],
        },
        {
          title: 'Every score, by up to one point',
          columns: [
            'The top idea stayed first in only **54%** of rounds, but in the top three in 92%',
            'Trust the short list more than the exact order, and measure before you commit',
          ],
        },
        {
          title: 'Weights and scores together',
          columns: [
            'Three ideas each took second place in **22% to 26%** of rounds',
            'Close scores need a short trial, not a longer debate',
          ],
        },
        {
          title: 'Skipping the five questions and scoring all twelve',
          columns: [
            'An idea that needs no AI came first in **60%** of rounds',
            'Ask whether a rule is enough before you compare AI ideas. [Read and run the code](/downloads/ai-idea-ranking-test.mjs.txt)',
          ],
        },
      ],
    },

    // ========== SCORING ==========
    {
      type: 'text',
      eyebrow: 'Scoring ideas',
      tone: 'paper',
      heading: 'How We Decide Which AI Ideas Are Worth Doing',
      content: [
        'Every idea goes through the same five questions, in this order. Most leave the list at the first two, and that is a good result. Those that remain are compared on eight factors, using your own volumes, costs and systems rather than industry averages:',
        '• **Value and effort:** the time, cost or errors affected, against set-up, testing and training.\n• **Feasibility and data:** whether current tools can do the task reliably, and whether the data exists and may be used.\n• **Integration and risk:** how many systems are involved, and the harm a wrong output could do.\n• **Time to benefit and ownership:** how soon a result can be measured, and who will keep it running.',
        'Each idea then gets the simplest route that works. AI is not the default answer, and value figures are written down with their assumptions and tested in the first project. We do not promise a return on investment.',
        'To score your own processes first, use our [AI readiness assessment checklist](/blog/ai-readiness-assessment-checklist) of 25 questions. If the choice is between a fixed workflow and an agent, see [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation); for the numbers, see [workflow automation ROI](/blog/workflow-automation-roi).',
      ],
      figure: fig(
        'readiness-questions',
        'Five questions asked of every AI idea: if the task is rare or worth little, leave it for now; if a rule or a feature you own could do it, automate without AI; if the data it needs is missing or scattered, fix the data first; if a wrong answer could harm someone, keep a person deciding with AI drafting; and if a tool you already pay for does it, switch it on and measure, building only the gap.',
        1321
      ),
    },

    // ========== DELIVERABLES ==========
    {
      type: 'grid',
      eyebrow: 'Deliverables',
      tone: 'secondary',
      heading: 'What You Receive From an AI Strategy Engagement',
      subheading:
        'Documents your team can use without us, and one working result. Value and cost figures are estimates with their assumptions written down.',
      columns: ['Deliverable', 'What it contains'],
      items: [
        {
          title: 'Opportunity register',
          columns: [
            'Every idea we looked at, with its scores, route, decision and the reason it was kept or dropped',
          ],
        },
        {
          title: 'Readiness and data review',
          columns: [
            'For the short list: where the data sits, its quality and access, and which systems need connecting. If the data is not ready, [data and integration](/services/data-and-integration) work comes first',
          ],
        },
        {
          title: 'Roadmap and business case',
          columns: [
            'The first three projects in order, each with a route, owner, cost range, baseline, success metric and stop rule. See our [AI implementation roadmap](/blog/ai-implementation-roadmap)',
          ],
        },
        {
          title: 'Tool recommendations',
          columns: [
            'What to switch on in tools you already pay for, what to buy and what to build, with the trade-offs',
          ],
        },
        {
          title: 'First-project brief',
          columns: [
            'Scope, users, data, measure and acceptance test. Our guide shows how to write [a one-page AI project brief](/blog/how-to-scope-an-ai-project)',
          ],
        },
        {
          title: 'AI use policy and training',
          columns: [
            'Approved tools, data rules, how AI output is checked, and a practical session for the people affected',
          ],
        },
        {
          title: 'First project',
          columns: [
            'One roadmap item built or switched on, measured against its baseline and documented',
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
      subheading: 'Four situations where a short strategy engagement helps most.',
      items: [
        {
          title: 'Owners Who Know They Should Act',
          description: 'You want a clear answer on what is worth doing with AI in your business, and what is not.',
          icon: 'Target',
        },
        {
          title: 'Teams Already Using AI Informally',
          description: 'Staff already use chat assistants with company data. You need approved tools, a policy and training.',
          icon: 'Users',
        },
        {
          title: 'Stalled Pilots and Tool Choices',
          description: 'A pilot or license did not deliver, or you are comparing vendors and want a view from people who build but do not resell.',
          icon: 'GitBranch',
        },
        {
          title: 'Regulated or Sensitive Work',
          description: 'Finance, legal, healthcare and HR teams that need AI to fit data protection and sector rules from the start.',
          icon: 'BookOpen',
          link: '/industries/ai-automation-for-finance-accounting',
        },
      ],
    },

    // ========== PROCESS AND PHASE GATES ==========
    {
      type: 'grid',
      eyebrow: 'Our process',
      tone: 'ink',
      heading: 'How an AI Strategy Engagement Works, From Discovery to a Measured First Project',
      subheading:
        'We look at how work is actually done, and each phase ends with a decision you approve. The timeline depends on your size and availability, so it is set in your proposal.',
      columns: ['Phase', 'What happens', 'What you approve'],
      items: [
        {
          title: 'Discovery',
          columns: [
            'Interviews with owners and the people who do the work, and an inventory of tools, data and the AI staff already use, approved or not',
            'The scope, the teams involved and what success means',
          ],
        },
        {
          title: 'Assessment',
          columns: [
            'Each idea run through the five questions and eight factors; readiness and data checked for the short list',
            'A short list you agree with',
          ],
        },
        {
          title: 'Roadmap',
          columns: [
            'Routes chosen, value and costs estimated, and the first three projects put in order',
            'The roadmap and the first-project brief, in writing',
          ],
        },
        {
          title: 'Guardrails',
          columns: [
            'Policy, approved tools and data rules written with you, legal questions listed for your advisers, and training delivered',
            'The policy, adopted and shared with staff',
          ],
        },
        {
          title: 'First project',
          columns: [
            'One roadmap item built or switched on and run against its baseline',
            'The measured result, and a named owner',
          ],
        },
        {
          title: 'Review',
          columns: [
            'Lessons reviewed, the roadmap updated and the next item chosen',
            'The next item, or a decision to stop',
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
        'Using AI is not the same as getting value from it. Use is growing fast in the official surveys, which ask different questions and should not be compared with each other:',
        '• **European Union:** 32.5% of enterprises with 10 or more employees used AI in 2026, up from 20.0% in 2025 ([Eurostat, December 2026](https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261215-2)).\n• **United Kingdom:** around 35% of businesses with 10 or more employees reported using AI, up from around 12% in late 2023 ([ONS, 2026](https://www.ons.gov.uk/businessindustryandtrade/business/businessservices/articles/artificialintelligenceinukbusinesses/2023to2026)).\n• **United States:** 24.6% of employer businesses had used AI in a business function in the previous two weeks, from 2 to 15 November 2026 ([US Census Bureau](https://www.census.gov/hfp/btos/data)).',
        'Research on results shows AI helps on the right tasks and hurts on the wrong ones. Among 5,172 customer support agents, access to an AI assistant raised issues resolved per hour by 15% on average ([Quarterly Journal of Economics, 2025](https://academic.oup.com/qje/article/140/2/889/7990658)). In an experiment with 758 consultants, people using AI on suitable tasks finished 12.2% more of them, 25.1% faster. On a task chosen to be outside what the AI did well, they were 19% less likely to reach a correct answer ([Organization Science, 2026](https://doi.org/10.1287/orsc.2025.21838)).',
        'That second finding is the case for strategy before tools: the difference only shows when you measure. Staff also move faster than the business. In a 2024 survey by Microsoft and LinkedIn, 75% of knowledge workers said they used AI at work, and many brought their own tools ([Work Trend Index](https://www.microsoft.com/en-us/worklab/work-trend-index/ai-at-work-is-here-now-comes-the-hard-part)). You may also see "80% of AI projects fail". We do not rely on it: RAND, the usual source, introduces it with "by some estimates" ([RAND, 2024](https://www.rand.org/pubs/research_reports/RRA2680-1.html)).',
      ],
    },

    // ========== GOVERNANCE ==========
    {
      type: 'text',
      eyebrow: 'Governance',
      tone: 'secondary',
      heading: 'AI Governance, Policy and Training for Small Businesses',
      content: [
        'A small business does not need a committee. It needs a short policy people follow, business accounts on approved tools, clear rules about which data may go into them, a list of the AI systems in use with an owner for each, and practical training. We build these with you, in proportion to your size and risk. For the full method, see our guide to building an [AI governance framework](/blog/ai-governance-framework-growing-businesses).',
        'Legal duties that may apply, depending on where you operate and what the AI does:',
        '• **EU AI Act, Article 4:** businesses that use AI systems must "take measures to support the development of AI literacy" of their staff. The current text does not require a specific level of literacy ([AI Act Service Desk](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4), [Commission Q&A](https://digital-strategy.ec.europa.eu/en/node/13629)).\n• **GDPR and UK GDPR:** you need a lawful basis and a processor contract with providers that handle personal data for you. Processing likely to result in a high risk to people needs an impact assessment first ([Article 35](https://www.legislation.gov.uk/eur/2016/679/article/35), [EDPB guide for small businesses](https://www.edpb.europa.eu/sme-data-protection-guide/be-compliant_en)).\n• **Hiring in New York City:** automated employment decision tools need a bias audit within one year before use, a published summary and at least 10 business days\' notice ([NYC DCWP](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page)).\n• **Colorado:** SB 26-189 sets rules for automated decision-making in areas such as employment, lending and housing from 1 January 2027 ([Colorado General Assembly](https://leg.colorado.gov/bills/SB26-189)).',
        'As voluntary references we use the [NIST AI Risk Management Framework 1.0](https://www.nist.gov/itl/ai-risk-management-framework), which has a [draft update](https://www.nist.gov/itl/si-risk-management-framework/si-ai-rmf-development) open for comment until 8 February 2027, and the structure of ISO/IEC 42001. We do not claim certification.',
        'We are not lawyers, and this is not legal advice. Our role is to raise the questions early and take them to the right adviser. Sources on this page were checked on 29 December 2026, except the US Census figure, last checked on 17 December.',
      ],
    },

    // ========== AFTER ==========
    {
      type: 'text',
      eyebrow: 'Measuring it',
      tone: 'ink',
      heading: 'How to Tell If Your AI Strategy Is Working',
      content: [
        'Strategies end up on a shelf for three reasons: licenses are bought before anyone picks a process, pilots start with no measure, and staff are left without a policy. These are the signs that yours is working:',
        '• **Projects have baselines,** such as hours per month-end or error rate, measured before work starts.\n• **Stop rules are used.** At least some ideas are parked when the evidence says so.\n• **Approved tools are used,** and unapproved use falls.\n• **Owners act.** Each item has a named person who reports the measure.\n• **Spend matches value.** Unused licenses are cancelled.\n• **The roadmap changes** after each project, with what was learned.',
        'Regular measures are easier to keep up when they collect themselves; see [AI reporting automation](/services/ai-reporting-automation) and [AI process optimization](/products/general-ai-automation/ai-process-optimization).',
      ],
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What AI Strategy Consulting Services Cost',
      content: [
        'We do not publish fixed prices, because one engagement covers a single team of ten and another covers several departments with sensitive data. Every proposal ties the fee to concrete deliverables. We do not sell open-ended advisory retainers. What moves the cost:',
        '• **Size and number of teams.** More teams mean more interviews and ideas to score.\n• **State of your data and systems.** Scattered data needs more investigation.\n• **Sensitivity.** Personal, financial or health data adds data protection work.\n• **The first project.** Switching on a feature you own costs far less than a build.\n• **Training.** The number of people and sessions.',
        'The cheapest way to start is the [free AI strategy audit](/free-automation-audit), a 30-minute call. We tell you whether a strategy engagement is worth it or whether one obvious project should simply be done.',
      ],
    },

    // ========== QUESTIONS TO ASK ==========
    {
      type: 'grid',
      eyebrow: 'Before you hire',
      tone: 'secondary',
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

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'ink',
      heading: 'Large Consultancy, Software Vendor, Freelancer or Clickmasters',
      subheading:
        'AI consulting companies, vendors and freelancers suit different buyers. Four common sources of AI advice, compared.',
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
          title: 'Clickmasters',
          columns: [
            `Advice from the team that builds, no resale of AI tools, and a measured first project in accounts you own. Founded in ${COMPANY_FACTS.foundingYear} and led by [${COMPANY_FACTS.founder.name}, ${COMPANY_FACTS.founder.jobTitle}](${COMPANY_FACTS.founder.profilePath}), with ${COMPANY_FACTS.projectsDeliveredText} across all company services, not only AI strategy`,
            'Sized for small and mid-sized businesses. Needs time from your owners and the people who do the work',
          ],
        },
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'text',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us, and When You Need Someone Else',
      content: [
        'Every engagement starts with the free AI strategy audit. Scope and terms are agreed per project:',
        '• **AI opportunity assessment:** discovery and assessment only. It ends at the ranked register.\n• **Strategy and first project:** all six phases, ending when the first project is measured and the roadmap updated.\n• **AI policy and training:** approved tools, a use policy, data rules and practical training.\n• **Pilot review:** a stalled pilot or license reviewed, ending in a fix, switch or stop recommendation.\n• **Later roadmap items:** built through the relevant service, such as [AI agent development](/services/ai-agent-development), [AI knowledge assistants](/services/ai-knowledge-assistants), [AI chatbot development](/services/ai-chatbots) or [AI integration services](/products/general-ai-automation/ai-integration-services).',
        'We are probably not the right partner if:',
        '• **You need a transformation program** across many countries and business units. That is a job for a large consultancy.\n• **The decision is already made.** Skip strategy and go straight to the build.\n• **You want a report without any decision.** Our engagements end with choices, owners and a measured project.\n• **You need legal advice,** or AI to replace professional judgment without review.',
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
          title: 'What does an AI consultant do for a small business?',
          description:
            'An AI consultant looks at how your team works, lists where AI could help and rules out the ideas that are not worth it. You should end up with a short ranked list, a suggested tool or build for each idea, rules for staff and one first project with a way to measure it.',
        },
        {
          title: 'Does this include generative AI consulting?',
          description:
            'Yes. Generative AI means tools that write, summarize or answer, such as chat assistants. The strategy covers which of these your staff may use, for what work and with which data, and where a plain rule or ordinary software would do the job better.',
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
          title: 'Are you vendor-neutral?',
          description:
            'We do not resell AI tools, and we recommend the simplest route that works, including features in licences you already hold. We build on several platforms and models, and say which ones we use and why. If we ever had a referral arrangement with a vendor on your shortlist, we would tell you in the proposal.',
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
        {
          title: 'Do you use a fixed formula to rank AI ideas?',
          description:
            'No. The factors are always the same, but how much each one counts is agreed with you, because a firm with sensitive data and a firm short of time will not weigh risk and effort alike. The order of close ideas should not be trusted too far either, as our test on this page shows, so we settle those with a short trial.',
        },
        {
          title: 'Can we use the opportunity register without hiring you?',
          description:
            'Yes. The template on this page is free to download and needs no sign-up. Replace the example rows with your own ideas, ask the five questions first, then score what is left with the people who do the work. If two ideas come out close, measure both before you choose.',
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
