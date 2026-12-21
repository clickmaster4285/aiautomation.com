// content/blog/ai-readiness-assessment-checklist.ts
// Research, keyword ownership and sources: content/seo-content/blog-ai-readiness-assessment-checklist-seo/README.md and fact-check-2026-12-15.md (15 Dec 2026).
// Primary keyword: "AI readiness assessment" (with "AI readiness checklist for business", "business AI readiness
// assessment", "AI adoption readiness", "AI implementation readiness", "AI data readiness assessment",
// "preparing a business for AI adoption").
// Supports /services/ai-strategy-advisory, the commercial owner of "AI strategy consulting services". This post owns
// the informational "AI readiness assessment" query; the service page links here instead of targeting it.
// ISO/IEC 42001 is deliberately not cited (iso.org could not be opened to verify). UK and EU references are kept as
// named examples with US context; the EU AI Act scope sentence (Art. 2) explains when Art. 4 reaches US businesses.
// Do not re-target: ROI maths (/blog/workflow-automation-roi), pre-launch testing (/blog/ai-agent-evaluation-checklist),
// rule-based task scoring (/blog/processes-suitable-for-rpa), process steps (/blog/how-to-automate-a-business-process).
// The scoring bands are Clickmasters' working method, not a validated industry benchmark; the page says so.
// The worked example (Fenwick Supplies) is fictional and labelled as such.
// Rules: no prices, durations, statistics, client names or results for Clickmasters. No legal advice. No links in FAQs.
// Third-party facts are in `sources`, re-verified 15 Dec 2026.
import type { BlogArticle } from './types';

const IMG = '/images/blog/ai-readiness-assessment-checklist';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const aiReadinessAssessmentChecklist: BlogArticle = {
  slug: 'ai-readiness-assessment-checklist',
  title: 'AI Readiness Assessment: 25 Questions to Ask | Clickmasters',
  metaDescription:
    'An AI readiness assessment checklist for growing businesses: 25 questions in five areas, a scoring method, readiness levels and a worked example.',
  keywords:
    'ai readiness assessment, ai readiness checklist for business, business ai readiness assessment, ai adoption readiness, ai implementation readiness, ai data readiness assessment, preparing a business for ai adoption',
  h1: 'AI Readiness Assessment Checklist: 25 Questions Before Investing in AI',
  excerpt:
    'A practical AI readiness assessment: 25 questions in five areas, scored per process, with four blocking checks, plain readiness levels and a fully worked example.',
  ogImage: `${IMG}/og.webp`,
  category: 'AI Strategy',
  datePublished: '2026-12-15',
  dateModified: '2026-12-21',
  readMinutes: 14,
  intro: [
    'AI money is often lost before anything is built. A business buys licenses before it knows what they are for, starts a pilot on data nobody can reach, or puts a chatbot in front of customers before anyone has decided who checks its answers. None of these is a technology problem. Each one would have shown up in an hour of honest questions.',
    'This guide gives you those questions. It explains what an AI readiness assessment is, the eight things it has to look at, a checklist of 25 questions in five areas, a simple way to score them, what the scores mean, and a fully worked example. It is written for owners and operations leads of businesses with roughly 10 to 500 staff, without an in-house AI team.',
  ],
  keyTakeaways: [
    'An **AI readiness assessment** checks whether a specific process is ready for AI, and what to fix first if it is not. It is a decision tool, not a grade for the company.',
    '**Score each process separately.** A business can be ready for AI in invoice handling and nowhere near ready in forecasting.',
    'Ask **25 questions in five areas**: business and strategy, data and technology, operations, people and skills, and security and governance.',
    'Score each answer **0, 1 or 2**, and give a 2 only when you can show the evidence: a number, a document or a named person.',
    'Four questions are **gates**: a named owner, data you can reach, a person checking risky output, and a lawful basis for personal data. A zero on any gate stops the project, whatever the total.',
    'The result should be an order of work: **one pilot, one fix and one policy**, not a maturity label.',
  ],
  sections: [
    {
      heading: 'What is an AI readiness assessment?',
      blocks: [
        {
          type: 'p',
          text: 'An AI readiness assessment is a structured check of whether a business, and more usefully a specific process inside it, is ready to use AI: whether the problem is worth solving, whether the data exists and can be reached, whether the systems connect, whether people and policies are in place, and what could go wrong. It ends with a decision for each process: go ahead with a pilot, fix something first, or leave it.',
        },
        {
          type: 'p',
          text: 'It is not the same as an AI maturity model. A maturity model gives the whole organization a level, which is useful for a board report and of little use on Monday morning. A business AI readiness assessment done well is narrower and more practical: it scores the processes you are actually considering, so the low scores point straight at the work to do.',
        },
        {
          type: 'p',
          text: 'The idea of checking context before building is not new. The NIST AI Risk Management Framework (AI RMF 1.0), a voluntary US framework published in January 2023, organizes AI risk work into four functions: Govern, Map, Measure and Manage. NIST released a draft update for public comment in December 2026; version 1.0 remains the published framework. It notes that, once the Govern outcomes are in place, "most users of the AI RMF would start with the MAP function", the step that "establishes the context to frame risks related to an AI system". NIST adds that after Map, users "should have sufficient contextual knowledge about AI system impacts to inform an initial go/no-go decision". A readiness assessment does the same job, sized for a smaller business.',
        },
        {
          type: 'figure',
          src: `${IMG}/model-1920.webp`,
          srcSet: srcSet('model'),
          alt: 'How the AI readiness assessment works: for each process, 25 questions in five areas (business and strategy, data and technology, operations, people and skills, security and governance) are each scored 0, 1 or 2, giving up to 10 per area and 50 in total. Four gate questions are checked separately: a named owner, data you can reach, a person checking risky output, and a lawful basis for personal data. A zero on any gate means blocked. Otherwise the total gives one of three levels: below 25 build the foundations, 25 to 37 fix the weakest area then pilot, 38 or more ready for a measured pilot.',
          width: 1920,
          height: 2720,
        },
      ],
    },
    {
      heading: 'Business objectives and strategic alignment',
      blocks: [
        {
          type: 'p',
          text: 'Start with the problem, not the technology. The UK Government’s AI Playbook, published in February 2025 and written for the public sector, puts it plainly for any organization: identifying uses for AI "must be led by business and user needs, pain points and inefficiencies, not what the technology can do." If you cannot describe the problem in one sentence, with the process it sits in and the people who feel it, the assessment stops here.',
        },
        {
          type: 'p',
          text: 'Then ask what success would be worth. You do not need a full business case yet, but you need a baseline: how often the work happens, how long it takes and how often it goes wrong today. Our guide to [workflow automation ROI](/blog/workflow-automation-roi) shows how to measure that baseline and test a value estimate. Two more points belong here: someone with the authority to change the process must own the project, and someone must have checked whether a simpler, non-AI route would do. NIST’s framework makes a similar point when it discusses how to reduce an AI system’s potential impacts, listing "viable non-AI alternative systems, approaches, or methods" alongside the resources needed to manage AI risks.',
        },
      ],
    },
    {
      heading: 'Existing workflows and process maturity',
      blocks: [
        {
          type: 'p',
          text: 'AI does not fix a process nobody understands. Before scoring a process, write down how it actually runs, including the exceptions, rather than how the procedure document says it runs. A process that is about to be redesigned, merged or replaced by a new system is a poor candidate, however attractive the idea.',
        },
        {
          type: 'p',
          text: 'Volume matters too. A task done twice a month rarely repays the work of automating it. A task done hundreds of times a week with a clear input and output often does, and may not need AI at all: many such tasks are better handled by [business process automation](/services/business-process-automation) with fixed rules. If you want a step-by-step method for mapping and simplifying the process first, see [how to automate a business process](/blog/how-to-automate-a-business-process).',
        },
      ],
    },
    {
      heading: 'Data quality, accessibility and ownership',
      blocks: [
        {
          type: 'p',
          text: 'This is where many AI ideas stall, and it is the heart of an AI data readiness assessment. The UK AI Playbook notes that "AI systems heavily rely on the quality and quantity of data to drive accuracy." Four separate questions hide inside "is our data ready?":',
        },
        {
          type: 'list',
          items: [
            '**Does it exist** in a form a system can read? Knowledge that lives only in someone’s head, or in scanned paper with no index, does not count yet. Our guide on [how to prepare documents for an AI knowledge base](/blog/prepare-documents-for-ai-knowledge-base) covers fixing that for document-heavy processes.',
            '**Can it be reached?** Through an API, a scheduled export or a database connection, with the system owner’s permission. Data locked in an old system with no export is a blocker, not a detail.',
            '**Is it good enough?** Accurate, complete and current enough for the task. You should know roughly how often the source is wrong.',
            '**Who owns it, and who may see what?** Each source needs an owner, and the AI must respect the same access rules as the people using it.',
          ],
        },
        {
          type: 'p',
          text: 'If the answers are weak, the next project is a data project, not an AI project. That is often the right call: connecting and cleaning the data helps every later use, AI or not.',
        },
      ],
    },
    {
      heading: 'Infrastructure and software integrations',
      blocks: [
        {
          type: 'p',
          text: 'List the systems the process touches: the CRM, the accounting package, the inbox, the shared drive, the line-of-business system. For each, find out whether it offers an API or webhooks, whether your current plan includes API access, and who administers it. Systems with good integrations make AI cheap to connect. Systems without them may need [robotic process automation](/services/robotic-process-automation) to work through the screen, which is slower and more fragile.',
        },
        {
          type: 'p',
          text: 'Check what you already pay for as well. Some of the software you already license may include AI features. Switching one on and measuring it can be a better first step than building anything, and it belongs in the assessment before any new purchase.',
        },
      ],
    },
    {
      heading: 'Team skills and organizational readiness',
      blocks: [
        {
          type: 'p',
          text: 'AI projects succeed or fail with the people who use them. Skills are a common blocker. In the UK, the Office for National Statistics reported in July 2026 that, among businesses with 10 or more employees that report barriers to AI adoption, a lack of expertise is "one of the most cited barriers". For AI adoption readiness, three things matter: the people who do the work today are involved early, staff understand what the tools do well and where they fail, and someone will run the system after launch.',
        },
        {
          type: 'p',
          text: 'Training can also be a legal duty. Under [Article 4 of the EU AI Act](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4), as amended in 2026, deployers as well as providers must "take measures to support the development of AI literacy" of staff who operate or use AI systems on their behalf. The Act can reach US businesses too: Article 2 covers deployers located in the EU, and providers and deployers elsewhere "where the output produced by the AI system is used in the Union". Find out, too, which AI tools staff already use. Informal use with company data happens in many businesses, and the assessment is the moment to bring it into the open.',
        },
      ],
    },
    {
      heading: 'Security, privacy and governance',
      blocks: [
        {
          type: 'p',
          text: 'At this stage, governance means three documents you can point to: an AI use policy that lists approved tools and the data staff must keep out of them, a note of where data goes when each AI tool processes it, and a register of AI systems with an owner for each. NIST’s framework asks for a similar record: "Mechanisms are in place to inventory AI systems".',
        },
        {
          type: 'p',
          text: 'Personal data needs particular care, and the rules depend on where your customers and staff are. In the US, sector laws such as HIPAA for health data set their own conditions. If you handle data on people in the EU or the UK, Article 35 of the GDPR requires the controller to assess the impact on personal data before processing that is "likely to result in a high risk to the rights and freedoms of natural persons", in particular when it uses new technologies. AI uses involving customer or staff data may meet that test, so flag them early and take advice. Nothing in this guide is legal advice.',
        },
      ],
    },
    {
      heading: 'AI use-case feasibility',
      blocks: [
        {
          type: 'p',
          text: 'Feasibility asks whether AI can do this task well enough, with this data, at an acceptable risk. The most important question is what a wrong answer would cost. A wrong draft that a person reviews costs a minute. A wrong figure sent to a customer, or a wrong decision about a person, can cost far more. NIST’s framework asks organizations to define "processes for human oversight", and the UK AI Playbook calls for "ensuring that humans validate any high-risk decisions influenced by AI".',
        },
        {
          type: 'p',
          text: 'Decide too how you will test it. A readiness assessment does not test anything, but it should confirm that you can build a set of real examples with known right answers before launch. If the AI will take actions on its own, such as updating records or sending messages (the line between [AI agents and workflow automation](/blog/ai-agents-vs-workflow-automation)), decide now which actions it may take without approval and how a mistake would be undone. When you get there, our [AI agent evaluation checklist](/blog/ai-agent-evaluation-checklist) covers the pre-launch tests in detail.',
        },
      ],
    },
    {
      heading: 'Budget, implementation and operating costs',
      blocks: [
        {
          type: 'p',
          text: 'AI implementation readiness includes money and time, and the running costs matter as much as the build. Every AI call costs something, every reviewed output costs staff time, and every connected system needs maintenance when it changes. Budget also for the parts that are not software: the time of the people who do the work today, training, and a few weeks of closer monitoring after launch.',
        },
        {
          type: 'p',
          text: 'A good test is to halve the expected saving. If the idea still pays back, it is worth piloting. If it only works on the best case, it is not ready. The [ROI guide](/blog/workflow-automation-roi) walks through the running costs most estimates leave out.',
        },
      ],
    },
    {
      heading: 'The 25-question AI readiness checklist',
      blocks: [
        {
          type: 'p',
          text: 'Answer the questions for one process at a time. The four gate questions are marked; the next section explains how to score them. Each question notes the evidence that earns a full score.',
        },
      ],
      subsections: [
        {
          heading: 'Business and strategic readiness (questions 1 to 5)',
          blocks: [
            {
              type: 'table',
              caption: 'Business and strategic readiness',
              head: ['#', 'Question', 'Evidence for a 2'],
              rows: [
                ['1', 'Can you state the problem in one sentence, naming the process and who it affects?', 'A written problem statement the process owner agrees with'],
                ['2', 'Do you have a measured baseline: volume, handling time and error rate?', 'Figures from your systems or a timed sample, not estimates'],
                ['3', 'Does the value estimate still work if the saving is half what you expect?', 'A simple calculation at 50% of the expected benefit'],
                ['4 (gate)', 'Is there a named owner with authority to change the process and to stop the project?', 'A person, named in writing, who agrees'],
                ['5', 'Have you checked a non-AI route: a rule, a setting, or a feature you already pay for?', 'A note of what was checked and why it falls short'],
              ],
            },
          ],
        },
        {
          heading: 'Data and technology readiness (questions 6 to 10)',
          blocks: [
            {
              type: 'table',
              caption: 'Data and technology readiness',
              head: ['#', 'Question', 'Evidence for a 2'],
              rows: [
                ['6', 'Does the data the task needs exist in a form a system can read?', 'A sample of real records or documents'],
                ['7 (gate)', 'Can that data be reached by API, export or connection, with the system owner’s permission?', 'A working export or API call, and the owner’s agreement'],
                ['8', 'Do you know how accurate, complete and current the data is?', 'A spot check of a sample, with the error rate written down'],
                ['9', 'Does every data source have an owner, and do you know who is allowed to see what?', 'A list of sources, owners and access rules'],
                ['10', 'Do the systems involved have usable integrations, and does your plan include them?', 'API or webhook documentation, checked against your license'],
              ],
            },
          ],
        },
        {
          heading: 'Operational readiness (questions 11 to 15)',
          blocks: [
            {
              type: 'table',
              caption: 'Operational readiness',
              head: ['#', 'Question', 'Evidence for a 2'],
              rows: [
                ['11', 'Is the process written down as it actually runs, including exceptions?', 'A process map checked with the people who do the work'],
                ['12', 'Will the process stay broadly the same for the next year?', 'No planned system change or redesign that affects it'],
                ['13', 'Is there enough volume and repetition to justify the work?', 'Monthly volumes from question 2'],
                ['14 (gate)', 'If a wrong output could cause harm, is there a point where a person checks or approves it, and a route for cases the AI cannot handle?', 'The review step and the hand-off route, written into the process'],
                ['15', 'Do you know how you will test it before launch and watch it afterwards?', 'A plan for a test set of real examples and a named person who reviews results'],
              ],
            },
          ],
        },
        {
          heading: 'People and skills readiness (questions 16 to 20)',
          blocks: [
            {
              type: 'table',
              caption: 'People and skills readiness',
              head: ['#', 'Question', 'Evidence for a 2'],
              rows: [
                ['16', 'Have the people who do the work today been told and involved?', 'They have seen the idea and their concerns are recorded'],
                ['17', 'Do the people affected understand what AI tools do well, where they fail and how to check output?', 'Training delivered or booked'],
                ['18', 'Do you know which AI tools staff already use, approved or not?', 'A short survey or inventory'],
                ['19', 'Is someone responsible for running the system day to day after launch?', 'A named person with time allocated, or a support arrangement'],
                ['20', 'Is time set aside for training and changing how people work, not only for the build?', 'Time in the plan, agreed with team leads'],
              ],
            },
          ],
        },
        {
          heading: 'Security and governance readiness (questions 21 to 25)',
          blocks: [
            {
              type: 'table',
              caption: 'Security and governance readiness',
              head: ['#', 'Question', 'Evidence for a 2'],
              rows: [
                ['21', 'Do you have an AI use policy that names approved tools and the data that must not go into them?', 'A policy staff have received'],
                ['22 (gate)', 'If personal data is involved, have you identified the lawful basis and whether a data protection impact assessment is needed?', 'A recorded decision, and the assessment if one is needed'],
                ['23', 'Do you know what a wrong answer would cost, and is that within what the business accepts?', 'A short written risk note, agreed by the owner'],
                ['24', 'Do you know where the data goes: which supplier processes it, where, for how long, and whether it is used for training?', 'The supplier’s data terms, read and filed'],
                ['25', 'Is there a register of AI systems in use, with an owner and a review date for each?', 'The register, with this process added'],
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'How to score an AI readiness assessment',
      blocks: [
        {
          type: 'p',
          text: 'Score each question for one process:',
        },
        {
          type: 'list',
          items: [
            '**0:** no, or nobody knows.',
            '**1:** partly, or yes but without evidence.',
            '**2:** yes, and you can show the evidence listed in the checklist.',
          ],
        },
        {
          type: 'p',
          text: 'The evidence rule is what makes the score honest. A "yes" that nobody can back with a number, a document or a name scores 1. Add the five scores in each area to get a mark out of 10, and the five areas to get a total out of 50.',
        },
        {
          type: 'p',
          text: 'Then check the four gates: questions 4, 7, 14 and 22. A zero on any gate means the process is blocked, whatever the total. A high score elsewhere cannot make up for having no owner, no access to the data, no one checking risky output, or no lawful basis for personal data. Question 14 is a gate only where a wrong output could cause harm; for low-risk drafts, score it like any other question.',
        },
        {
          type: 'table',
          caption: 'Readiness levels (our working bands, not an industry benchmark)',
          head: ['Result', 'What it means', 'What to do next'],
          rows: [
            ['Blocked: any gate scores 0', 'Something essential is missing', 'Fix the gate first. Do not start a pilot'],
            ['Below 25', 'Not ready for AI on this process yet', 'Build the foundations: the process, the data or the policy. Re-score afterwards'],
            ['25 to 37', 'Promising, with a clear weak spot', 'Fix the weakest area (any area scoring 4 or less), then run a small pilot'],
            ['38 to 50', 'Ready for a measured pilot', 'Pilot with a baseline, a target and a stop rule'],
          ],
        },
        {
          type: 'p',
          text: 'These bands are a working method for sorting processes into an order of work, not a validated industry benchmark, and two processes with the same total can need very different next steps. Read the area scores as well as the total: the lowest area usually tells you what to do next.',
        },
      ],
      subsections: [
        {
          heading: 'Worked example: three processes at a 60-person distributor',
          blocks: [
            {
              type: 'callout',
              title: 'Illustrative example',
              text: 'Fenwick Supplies is a fictional company. The scores below are invented to show the method; they are not a client case.',
            },
            {
              type: 'p',
              text: 'Fenwick Supplies is a 60-person wholesale distributor. The managing director wants to "use AI" and has three ideas: extracting data from supplier invoices, drafting replies to customer order-status emails, and forecasting stock demand. The operations lead scores each one with the checklist.',
            },
            {
              type: 'table',
              caption: 'Fenwick Supplies: readiness scores by process (illustrative)',
              head: ['Process', 'Business', 'Data and technology', 'Operations', 'People', 'Security and governance', 'Total', 'Gates', 'Result'],
              rows: [
                ['Supplier invoice extraction', '9', '8', '8', '6', '8', '39', 'All passed', 'Ready for a measured pilot'],
                ['Order-status email drafts', '8', '6', '6', '5', '4', '29', 'All passed (22 scored 1)', 'Fix governance, then pilot'],
                ['Stock demand forecasting', '7', '3', '5', '4', '7', '26', 'Question 7 scored 0', 'Blocked: fix data access'],
              ],
            },
            {
              type: 'list',
              items: [
                '**Invoice extraction (39):** the accounts team counts invoices every month, a supplier-invoice sample is easy to pull, and the accounting system has an API. People scores lowest because training has not been booked yet. It goes first, as a pilot whose baseline is the number of invoices keyed each week and the share that need correcting after entry.',
                '**Email drafts (29):** a good idea with a governance gap. The sales desk has been trying an AI writing add-on in their browsers without anyone approving it (question 18), there is no AI use policy (question 21), and the need for a data protection impact assessment has been noted but not decided (question 22 scores 1). The policy and that decision come before any pilot.',
                '**Demand forecasting (26):** two years of sales history sit in an old order system with no export (question 7 scores 0). Whatever the total, this is blocked. The useful next project is getting the data out, which is [data and integration](/services/data-and-integration) work, not AI.',
              ],
            },
            {
              type: 'figure',
              src: `${IMG}/example-1920.webp`,
              srcSet: srcSet('example'),
              alt: 'Fictional worked example, Fenwick Supplies, scores out of 50: supplier invoice extraction scores 39 with all gates passed and is ready for a measured pilot; order-status email drafts score 29 with all gates passed but a weak governance area of 4 out of 10, so governance is fixed first and then piloted; stock demand forecasting scores 26 but question 7, data access, scores 0, so it is blocked until the data can be exported.',
              width: 1920,
              height: 1790,
            },
            {
              type: 'p',
              text: 'Notice that the forecasting idea, the one the managing director was most excited about, ends up third. That is a common pattern. The assessment does not say the idea is bad; it says what has to happen before it can work.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Turning the scores into an order of work',
      blocks: [
        {
          type: 'p',
          text: 'Turn the scores into an order of work. A simple roadmap for preparing a business for AI adoption has three tracks running side by side:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**One pilot.** The highest-scoring process with no blocked gates. Give it a baseline, a target, an owner and a stop rule before work starts; our guide on [how to scope an AI project](/blog/how-to-scope-an-ai-project) turns these into a one-page brief.',
            '**One fix.** The most valuable blocked or low-scoring process, and the single thing holding it back: an export, a process map, a policy or a decision.',
            '**One policy.** An AI use policy, approved tools and short training for everyone, because informal AI use does not wait for the roadmap.',
          ],
        },
        {
          type: 'p',
          text: 'Then choose the simplest route for the pilot. Rule-based steps suit [AI workflow automation](/services/ai-workflow-automation). Work that needs judgment across several steps may suit an agent, which our [AI agent development](/services/ai-agent-development) team builds and tests. When nothing off the shelf fits, [custom AI development](/services/custom-ai-development) is the last route, not the first. Re-score each process after the pilot and after each fix; the scores should move, and the roadmap should change with them.',
        },
        {
          type: 'p',
          text: 'NIST’s framework describes the decision at the end of this stage well: a determination of "whether the AI system achieves its intended purposes and stated objectives and whether its development or deployment should proceed." A good readiness assessment makes that decision easy to take, because the baseline and the stop rule were agreed before anything was built. For the stages that follow a ready score, from connecting live data to running the system day to day, see our [AI implementation roadmap](/blog/ai-implementation-roadmap).',
        },
      ],
    },
    {
      heading: 'Conclusion and next steps',
      blocks: [
        {
          type: 'p',
          text: 'An AI readiness assessment is worth doing because it is cheap compared with a failed pilot. Score each process you are considering, take the gates seriously, and let the lowest area tell you what to do next. Often the result is one idea that is ready now, one that needs a fix, and a policy you should have written already.',
        },
        {
          type: 'p',
          text: 'If you would like help, our [AI strategy consulting](/services/ai-strategy-advisory) service runs this assessment with your team, process by process, and ends with a roadmap and one measured first project. You can also start with a [free automation audit](/free-automation-audit), where we look at your processes and tell you whether a strategy engagement is worth it or whether one project should simply be done.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is an AI readiness assessment?',
      answer:
        'It is a structured check of whether a business, and each process you are considering, is ready to use AI. It looks at the business case, the data and systems, the process itself, the people involved, and security and governance, and ends with a decision for each process: pilot, fix first, or leave it.',
    },
    {
      question: 'Is an AI readiness assessment the same as an AI maturity model?',
      answer:
        'No. A maturity model gives the whole organization a level. A readiness assessment scores specific processes so that the low scores point to the work needed. The two can be used together, but the assessment is the one that tells you what to do next.',
    },
    {
      question: 'Does a small business need an AI readiness assessment?',
      answer:
        'A short one, yes. Small businesses have less room for a failed pilot, and staff often use free AI tools with company data before anyone has written a policy. Scoring two or three processes with a checklist like this one does not need a large project.',
    },
    {
      question: 'How long does an AI readiness assessment take?',
      answer:
        'It depends on how many processes you score and how easy it is to gather the evidence. Answering the questions is quick; finding the baseline figures, testing a data export and reading supplier terms take longer, and that evidence is what makes the score useful.',
    },
    {
      question: 'What should we do if we score low?',
      answer:
        'Treat it as a to-do list. A low score in one area points to a specific fix, such as mapping the process, getting data out of a system or writing a policy. Fix the weakest area or the failed gate, then score the process again.',
    },
    {
      question: 'Can we do the assessment ourselves?',
      answer:
        'Yes. The checklist is designed to be used in-house. An outside view helps most when the business is too close to its own processes, when there is disagreement about which ideas matter, or when nobody has time to gather the evidence.',
    },
    {
      question: 'How often should we repeat it?',
      answer:
        'Re-score a process after each pilot or fix, when the process or its systems change, and when you consider a new AI tool. A yearly review of the whole list keeps it current as tools and rules change.',
    },
    {
      question: 'Does the assessment cover legal compliance?',
      answer:
        'It flags the questions that need legal input, such as personal data, data protection impact assessments and AI rules in your sector, but it is not legal advice. Take those points to your legal adviser before a pilot starts.',
    },
  ],
  related: [
    { href: '/services/ai-strategy-advisory', label: 'AI strategy consulting services' },
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/services/custom-ai-development', label: 'Custom AI development' },
    { href: '/blog/workflow-automation-roi', label: 'Workflow automation ROI' },
    { href: '/blog/ai-agent-evaluation-checklist', label: 'AI agent evaluation checklist' },
    { href: '/free-automation-audit', label: 'Free automation audit' },
  ],
  sources: [
    { label: 'NIST: Artificial Intelligence Risk Management Framework (AI RMF 1.0), NIST AI 100-1', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf', checked: '2026-12-15' },
    { label: 'NIST: AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework', checked: '2026-12-15' },
    { label: 'UK Government: AI Playbook for the UK Government', url: 'https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government/artificial-intelligence-playbook-for-the-uk-government-html', checked: '2026-12-15' },
    { label: 'European Commission AI Act Service Desk: Article 4, AI literacy', url: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4', checked: '2026-12-15' },
    { label: 'European Commission AI Act Service Desk: Article 2, Scope', url: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-2', checked: '2026-12-15' },
    { label: 'legislation.gov.uk: GDPR Article 35, Data protection impact assessment', url: 'https://www.legislation.gov.uk/eur/2016/679/article/35', checked: '2026-12-15' },
    { label: 'Office for National Statistics: Artificial intelligence in UK businesses, 2023 to 2026', url: 'https://www.ons.gov.uk/businessindustryandtrade/business/businessservices/articles/artificialintelligenceinukbusinesses/2023to2026', checked: '2026-12-15' },
  ],
};
