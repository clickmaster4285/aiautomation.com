// content/blog/ai-implementation-roadmap.ts
// Research, keyword ownership and sources: AI_IMPLEMENTATION_BLOG_SEO_AUDIT.md (repo root, 15 Dec 2026).
// Primary keyword: "AI implementation roadmap" (with "AI implementation plan", "how to implement AI in business",
// "AI implementation strategy", "AI adoption roadmap", "AI integration for business", "AI proof of concept",
// "moving AI into production").
// Supports four services in order: /services/ai-strategy-advisory -> /services/data-and-integration ->
// /services/custom-ai-development -> /services/ai-workflow-automation.
// Keyword boundaries (owned elsewhere, anchor text or body only, never in title, H1, H2s or keywords):
//   "AI pilot to production" (/products/general-ai-automation/enterprise-ai-automation-solutions),
//   "AI readiness assessment" (/blog/ai-readiness-assessment-checklist), "how to scope an AI project"
//   (/blog/how-to-scope-an-ai-project), "build vs buy AI" and "custom AI development" (/services/custom-ai-development),
//   "AI agent proof of concept" (/products/ai-agents-platforms/ai-agent-development), "shadow mode"
//   (/blog/ai-agent-evaluation-checklist), bare "AI workflow automation" (/solutions/ai-workflow-automation).
// Do not repeat: the readiness post's 25 questions or scoring bands, the scope post's ten-section brief or cost formula,
// the custom AI service's five-route table and three mistakes, the strategy service's five questions and adoption
// statistics, or the ROI post's formula.
// No failure-rate statistics: the widely quoted figures could not be verified on primary sources (Gartner blocks
// fetches). The worked example (a fictional 60-person home-services company) is illustrative, not a client case.
// Rules: no Clickmasters prices, durations, statistics, clients or results. No links in FAQ answers.
import type { BlogArticle } from './types';

const IMG = '/images/blog/ai-implementation-roadmap';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const aiImplementationRoadmap: BlogArticle = {
  slug: 'ai-implementation-roadmap',
  title: 'AI Implementation Roadmap for Growing Firms | Clickmasters',
  metaDescription:
    'An AI implementation roadmap for growing businesses: four stages from first idea to live workflow, each with an exit gate, plus a production checklist.',
  keywords:
    'ai implementation roadmap, ai implementation plan, how to implement ai in business, ai implementation strategy, ai adoption roadmap, ai proof of concept, moving ai into production',
  h1: 'AI Implementation Roadmap: From Experiment to Everyday Operations',
  excerpt:
    'A four-stage AI implementation roadmap for businesses without an AI team: decide, connect, build and prove, then run. Each stage ends with a gate, and the guide lists what a working prototype still needs before people can rely on it.',
  ogImage: `${IMG}/og.webp`,
  category: 'AI Strategy',
  datePublished: '2026-12-15',
  dateModified: '2026-12-15',
  readMinutes: 13,
  intro: [
    'Most growing businesses have already experimented with AI. Someone uses a chat assistant to draft emails, a manager tried a tool that summarizes calls, and a prototype once read a batch of invoices impressively well. What is usually missing is the step after that: AI doing a real job inside a real process, every day, with someone accountable for it.',
    'This guide answers a practical version of "how to implement AI in business" by setting out an AI implementation roadmap for that step. It is written for owners, operations leads and department heads in US businesses of roughly 10 to 500 people who do not have an in-house AI team. It follows one use case through four stages, says what must be true before each stage ends, and lists the work a prototype still needs before your team can depend on it.',
  ],
  keyTakeaways: [
    'Run an AI implementation roadmap **one use case at a time**, in four stages: decide, connect, build and prove, run.',
    'Each stage ends with a **gate**: a short list of things that must be true before the next stage starts.',
    'A prototype that works is not finished. Production also needs **live data, permissions, an exception path, logging, cost limits and an off switch**.',
    'Put AI into the workflow in **steps of trust**: suggest first, then act with approval, then act alone only on low-risk cases.',
    'Judge it on the **workflow**, not the model: time per case, correction rate, exceptions and cost per completed task, against the baseline.',
  ],
  sections: [
    {
      heading: 'The AI implementation roadmap in four stages',
      blocks: [
        {
          type: 'p',
          text: 'An AI implementation roadmap is the ordered plan that takes one business problem from idea to a system people rely on. Some call it an AI adoption roadmap; the job is the same. For a business without an AI team, four stages are enough. Each answers one question, and each ends with a gate: the evidence that has to exist before more money is spent.',
        },
        {
          type: 'table',
          caption: 'The four stages of an AI implementation plan',
          head: ['Stage', 'The question it answers', 'Exit gate: what must be true', 'Who usually owns it'],
          rows: [
            ['1. Decide', 'Which problem is worth solving, and is AI the right tool for it?', 'A written problem statement, a measured baseline, a named owner and a stop rule', 'The owner or the head of the affected team'],
            ['2. Connect', 'Can the system reach the data it needs and put results where work happens?', 'Working access to live data, agreed permissions and a design for writing results back', 'Operations, with whoever administers the systems'],
            ['3. Build and prove', 'Does the chosen route pass a test on real cases, and is it safe to run?', 'The pass mark met on held-back examples and the production checklist completed', 'The builder, signed off by the process owner'],
            ['4. Run', 'Is it part of the daily workflow, watched, measured and owned?', 'Live with a review step, monitoring and a run owner, and compared with the baseline', 'The process owner, as run owner'],
          ],
        },
        {
          type: 'figure',
          src: `${IMG}/roadmap-1920.webp`,
          srcSet: srcSet('roadmap'),
          alt: 'The AI implementation roadmap in four stages: decide (gate: problem statement, baseline, owner, stop rule), connect (gate: live data access, permissions, write-back design), build and prove (gate: pass mark met, production checklist done) and run (gate: run owner, monitoring, results against the baseline). A failed gate sends the use case back a stage.',
          width: 1920,
          height: 2498,
        },
        {
          type: 'p',
          text: 'The stages overlap in practice. Data work often starts while the use case is still being agreed, and a failed test in Stage 3 can send you back to Stage 2 for better data or to Stage 1 for a different problem. That is the roadmap working, not failing. The gates exist so that going back is cheap.',
        },
      ],
    },
    {
      heading: 'Why AI pilots stall before they reach everyday work',
      blocks: [
        {
          type: 'p',
          text: 'A pilot is built to answer "can this work?" Production has to answer "can we rely on it every day?" The two run in very different conditions. Google Cloud’s [guidance on machine learning operations](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning) puts it directly: "the real challenge isn’t building an ML model, the challenge is building an integrated ML system and to continuously operate it in production." The same page notes that "only a small fraction of a real-world ML system is composed of the ML code."',
        },
        {
          type: 'table',
          caption: 'What a pilot usually has, and what production needs instead',
          head: ['In the pilot', 'In production'],
          rows: [
            ['A sample of data someone prepared by hand', 'Live data from the systems of record, as messy and as current as it really is'],
            ['The builder nearby to fix mistakes quietly', 'An exception queue and a named person who handles what the AI cannot'],
            ['A few willing testers', 'The whole team, including people who did not ask for it'],
            ['Results copied and pasted by hand', 'Output written into the system where the work happens, with a record of who approved it'],
            ['No limits on access or spend', 'Permissions set to the minimum, plus cost limits and alerts'],
            ['Judged on a good demo', 'Judged against a baseline on examples it has never seen'],
            ['Nobody responsible once it is built', 'A run owner, monitoring and a way to switch it off'],
          ],
        },
        {
          type: 'p',
          text: 'You will often see percentages claiming that most AI pilots fail. We do not repeat them, because we could not check them against their primary sources. The table is the more useful diagnosis. Moving AI into production means replacing each left-hand item with the right-hand one, and every row is work a roadmap can plan for and a pilot usually skips.',
        },
      ],
    },
    {
      heading: 'Stage 1: Decide which problem is worth solving with AI',
      blocks: [
        {
          type: 'p',
          text: 'Start from a problem in a process, not from a tool. "We want to use AI" is not a use case. "Our two dispatchers spend most of each morning reading service requests and keying them into the scheduling system, and about one booking in ten goes out with a wrong detail" is. It names the process, the people and something you can measure. If the process is not written down yet, map it first; our guide on [how to automate a business process](/blog/how-to-automate-a-business-process) covers that step.',
        },
        {
          type: 'p',
          text: 'With more ideas than capacity, sort them by value and by how feasible they are with your data and systems today.',
        },
        {
          type: 'table',
          caption: 'Prioritizing AI use cases by value and feasibility',
          head: ['', 'Feasible now', 'Not feasible yet'],
          rows: [
            ['**High value**', 'Your first project. Take it into Stage 2.', 'Find the single blocker, usually data access or an undocumented process, and fix that first.'],
            ['**Low value**', 'Often solvable with a plain rule or a feature you already pay for. Do it cheaply or leave it.', 'Park it and revisit it next year.'],
          ],
        },
      ],
      subsections: [
        {
          heading: 'Check readiness before you commit',
          blocks: [
            {
              type: 'p',
              text: 'Before the first project is confirmed, check whether that specific process is ready: whether someone owns it, whether the data can be reached and whether a person will review risky output. Our [AI readiness assessment checklist](/blog/ai-readiness-assessment-checklist) scores a process on 25 questions with four blocking gates, and is designed to be used in-house.',
            },
          ],
        },
        {
          heading: 'What Stage 1 must produce',
          blocks: [
            {
              type: 'list',
              items: [
                '**A problem statement** in one sentence that the process owner agrees with.',
                '**A baseline:** volume, time per case and error rate today, measured rather than guessed.',
                '**A named owner** with the authority to change the process and to stop the project.',
                '**A stop rule:** the result that would end the project, agreed before anything is built.',
              ],
            },
            {
              type: 'p',
              text: 'These fit on one page, and our guide on [writing a one-page AI project brief](/blog/how-to-scope-an-ai-project) shows how to turn them into something developers can price. If you would rather have help choosing, our [AI strategy and advisory service](/services/ai-strategy-advisory) works through your ideas with your team and ends with a roadmap and one measured first project.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Stage 2: Get the data and systems ready',
      blocks: [
        {
          type: 'p',
          text: 'Once the problem is chosen, the next question is mechanical: can a system reach what the task needs, and put the result where people work? This connecting work, the core of AI integration for a business, is often a larger job than the AI itself. Answer these questions for the one use case you chose:',
        },
        {
          type: 'table',
          caption: 'Data and integration questions for one AI use case',
          head: ['Question', 'What a good answer looks like'],
          rows: [
            ['Where does each input live?', 'Named systems: the shared inbox, the web form, the CRM, the document store'],
            ['How can a system reach it?', 'An API, a webhook or a scheduled export that your current plan includes, not copying by hand'],
            ['Is it current and complete enough?', 'A spot check of real records, with the gaps written down'],
            ['Who may see what?', 'The same access rules as the staff who do the task today'],
            ['Where must the output go?', 'The system of record or the queue where the next person picks it up'],
            ['What happens when a source is down?', 'The work waits or goes back to the manual route, and someone is told'],
          ],
        },
      ],
      subsections: [
        {
          heading: 'Read first, write later',
          blocks: [
            {
              type: 'p',
              text: 'Reading from a system is low risk. Writing into a system of record, such as creating a job, changing a customer record or posting a bill, is where real damage can happen. Design the write path deliberately: check values before they are written, make sure a retry cannot create a duplicate, and keep a record of every change. Start with the AI writing drafts that a person confirms, and let it write directly only once it has earned that.',
            },
          ],
        },
        {
          heading: 'Choose how the systems connect',
          blocks: [
            {
              type: 'p',
              text: 'The options range from a connector your software already offers, through an integration platform such as Zapier, Make or n8n, to custom code against the APIs. The right one depends on volume, how often the systems change and who will maintain it. Our [data and integration services](/services/data-and-integration) cover this connecting work, including when not integrating at all is the better choice. If the use case spans your CRM and your accounting or ERP system, the guide to [CRM and ERP integration](/blog/crm-erp-integration) covers the decisions involved. Where the AI must read records and write results back, our page on [connecting AI models to business systems](/products/general-ai-automation/ai-integration-services) explains the safeguards. If the inputs are documents and policies, [prepare the documents](/blog/prepare-documents-for-ai-knowledge-base) before any AI reads them. And if a system has no API at all, see which [processes suit RPA](/blog/processes-suitable-for-rpa), which works through the screen instead.',
            },
            {
              type: 'p',
              text: '**Stage 2 gate:** the use case runs against live data through a working connection, the permissions are agreed with each system’s owner, and the write-back is designed even if it is not yet switched on.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Stage 3: Choose a route, prove it on real cases, then harden it',
      blocks: [
        {
          type: 'p',
          text: 'Decide how the AI part will be delivered, test it on your own examples, then make it safe to run.',
        },
      ],
      subsections: [
        {
          heading: 'Pick the lightest route that can pass the test',
          blocks: [
            {
              type: 'p',
              text: 'The routes run from light to heavy: switch on an AI feature you already pay for, buy a specialist tool, connect a model to your existing systems, or build a custom application. Start light and move up only when you have a reason. Four questions usually supply that reason:',
            },
            {
              type: 'list',
              ordered: true,
              items: [
                'Does the task depend on your own documents or records, which an off-the-shelf tool cannot see?',
                'Must the output be written into your systems, following your rules?',
                'Did the lighter options fail your test cases, not just a demo?',
                'Do you need to own the code, the prompts and the test set, for example because the process is a core part of how you compete?',
              ],
            },
            {
              type: 'p',
              text: 'Each "yes" pushes you one step toward building. If all four are "no", buy or switch on. Also decide whether the task needs fixed steps with one AI step inside them, or a system that chooses its own steps; the difference between [AI agents and workflow automation](/blog/ai-agents-vs-workflow-automation) changes how much testing and approval you need. If it has to choose its own steps, our page on [building a custom AI agent](/services/ai-agent-development) sets out cost levels and approval limits. Our [custom AI development](/services/custom-ai-development) page compares the routes in more detail and explains when a custom application is worth it.',
            },
          ],
        },
        {
          heading: 'Prove it with a small test before the full build',
          blocks: [
            {
              type: 'p',
              text: 'An AI proof of concept tests the chosen route on real, past examples where you already know the right answer. Microsoft’s [Cloud Adoption Framework](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/plan) says a proof of concept "helps reduce implementation risk by validating technical feasibility and business value before full-scale development", and advises: "Start with internal, non-customer-facing projects to limit risk and test your approach."',
            },
            {
              type: 'p',
              text: 'Keep part of the examples back so the builder cannot tune against them, score the prototype against the pass mark you set in Stage 1, and apply the stop rule honestly. For systems that take actions on their own, our [AI agent evaluation checklist](/blog/ai-agent-evaluation-checklist) covers the pre-launch tests in detail, and for assistants that answer from your documents, see [RAG evaluation](/blog/rag-evaluation).',
            },
          ],
        },
        {
          heading: 'Production hardening: what a working prototype still needs',
          blocks: [
            {
              type: 'p',
              text: 'A prototype that passes the test is still not a system people can depend on. This checklist closes the gap:',
            },
            {
              type: 'list',
              items: [
                '**Failure handling.** If the model or a connected system is down, the case waits, retries without duplicating, or returns to the manual route.',
                '**Unusual inputs.** Empty, unreadable or off-topic inputs go to a person, not a guess.',
                '**Minimum permissions.** The OWASP Top 10 for LLM Applications (2025 edition) lists ["Excessive Agency"](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) and says its root cause "is typically one or more of: excessive functionality; excessive permissions; excessive autonomy." Its advice is to "Limit the permissions that LLM extensions are granted to other systems to the minimum necessary" and to "require a human to approve high-impact actions before they are taken."',
                '**Prompt injection.** OWASP’s first entry, [prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), describes a vulnerability that "occurs when user prompts alter the LLM’s behavior or output in unintended ways." Treat text from emails, forms and documents as data, not instructions, and never put passwords or keys in prompts.',
                '**Logging.** Record input, output, model and prompt version, and who approved each action.',
                '**Re-testing.** Fix the model version, keep prompts under version control, and re-run the test set after any change.',
                '**Cost limits.** Track cost per completed task, with a monthly ceiling and an alert.',
                '**An off switch.** The [NIST AI Risk Management Framework](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) asks that mechanisms be in place "to supersede, disengage, or deactivate AI systems that demonstrate performance or outcomes inconsistent with intended use." In practice: one setting that sends every case back to the manual route.',
              ],
            },
            {
              type: 'p',
              text: '**Stage 3 gate:** the pass mark is met on held-back examples, every item on the checklist is done or deliberately ruled out, and the process owner has signed off. Hardening is part of every build on our [custom AI applications service](/services/custom-ai-development), where each of the six phases ends in a gate.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Stage 4: Put AI into the workflow and run it',
      blocks: [
        {
          type: 'p',
          text: 'The AI step is rarely the whole job. A typical workflow has a trigger (an email arrives), a gathering step (look up the customer), the AI step (classify the request and pull out the details), a check (does a person need to see this?), an action (create the job) and a record (log what happened). The AI only adds value when the steps around it work too.',
        },
      ],
      subsections: [
        {
          heading: 'Roll out in steps of trust',
          blocks: [
            {
              type: 'table',
              caption: 'Three levels of trust for an AI step in a workflow',
              head: ['Level', 'The AI does', 'People do', 'Move up when'],
              rows: [
                ['1. Suggest', 'Drafts, classifies or extracts; nothing is sent or written', 'Review every output and correct it', 'The correction rate stays below the agreed mark on live work'],
                ['2. Act with approval', 'Prepares the action, such as a draft job or a reply', 'Approve or reject each action with one click', 'Approvals are routine and rejections are rare and understood'],
                ['3. Act on low-risk cases', 'Completes routine cases on its own', 'Handle exceptions and review a regular sample', 'Stay here; high-impact actions keep a human approval'],
              ],
            },
            {
              type: 'figure',
              src: `${IMG}/trust-levels-1920.webp`,
              srcSet: srcSet('trust-levels'),
              alt: 'Three steps of trust for an AI step: suggest (people review every output), act with approval (people approve each action) and act on low-risk cases (people handle exceptions and check a sample). Payments, refunds and contract changes always keep a human approval.',
              width: 1920,
              height: 1844,
            },
            {
              type: 'p',
              text: 'Before Level 1, you can also run the AI silently alongside the current process and compare its output with what people did. At every level, cases the AI cannot handle go to a named queue that someone checks daily, not to an inbox nobody owns.',
            },
          ],
        },
        {
          heading: 'Name a run owner',
          blocks: [
            {
              type: 'p',
              text: 'NIST’s framework asks for policies that "define and differentiate roles and responsibilities for human-AI configurations and oversight of AI systems." In a growing business that usually means one person, often the process owner from Stage 1, who:',
            },
            {
              type: 'list',
              items: [
                'reviews the measures every week and the exception queue every day;',
                'approves changes to prompts, rules and connected systems;',
                'makes sure the test set is re-run after any change to the model or the data;',
                'can switch the AI step off, and knows how.',
              ],
            },
            {
              type: 'p',
              text: 'Our [AI workflow automation services](/services/ai-workflow-automation) design, build and run workflows like these on Zapier, Make, n8n or code, with the approval steps, exception queues and monitoring built in.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Measuring an AI implementation: ROI and operating metrics',
      blocks: [
        {
          type: 'p',
          text: 'Accuracy on a test set tells you the model works. It does not tell you the business is better off. Measure the workflow against the Stage 1 baseline, in five groups:',
        },
        {
          type: 'table',
          caption: 'What to measure once AI is live',
          head: ['Group', 'Examples', 'Why it matters'],
          rows: [
            ['Business outcome', 'Time per case, cases handled per week, response time to customers', 'The reason the project exists'],
            ['Quality', 'Correction rate, errors found later, complaints', 'Saved time can be lost to rework'],
            ['Operations', 'Exception rate, failed or retried runs, delays', 'Shows whether the system is healthy'],
            ['Cost', 'Model and platform cost per completed task, review hours', 'Running costs grow with volume'],
            ['Adoption', 'Share of cases going through the new route, workarounds people use', 'A tool nobody uses saves nothing'],
          ],
        },
        {
          type: 'p',
          text: 'Watch for drift. Inputs change, suppliers change their document layouts and models are updated. Where the work is reading documents, see how to measure [document extraction accuracy](/blog/document-extraction-accuracy) field by field. Google’s MLOps guidance recommends that you "monitor the online performance of your model to send notifications or roll back when values deviate from your expectations", and NIST notes that "AI systems should be tested before their deployment and regularly while in operation." Re-run the test set on a schedule as well as after changes. To turn the measures into a payback figure, use our guide to [workflow automation ROI](/blog/workflow-automation-roi).',
        },
      ],
    },
    {
      heading: 'Governance and human oversight at each stage',
      blocks: [
        {
          type: 'p',
          text: 'Governance does not need a committee in a 50-person business, but it does need to happen at the right moments. The NIST AI Risk Management Framework, a voluntary US framework, organizes the work into four functions: govern, map, measure and manage. They line up with the roadmap like this:',
        },
        {
          type: 'table',
          caption: 'Where the NIST AI RMF functions fall in the roadmap',
          head: ['NIST function', 'In plain terms', 'Where it happens in the roadmap'],
          rows: [
            ['Govern', 'Policies, roles and accountability', 'Before Stage 1 and throughout: an AI use policy, a register of AI systems, the run owner'],
            ['Map', 'Understand the context and the risks', 'Stages 1 and 2: the problem, the data, who is affected and the cost of a wrong answer'],
            ['Measure', 'Test and track performance', 'Stages 3 and 4: the held-back test, then live measures'],
            ['Manage', 'Act on what you find', 'Stage 4: fix, roll back or switch off, and record why'],
          ],
        },
        {
          type: 'p',
          text: 'Two rules cover much of it: read each AI provider’s business data terms before real data goes in (where it is processed, how long it is kept, whether it trains models), and keep a person approving any output that affects money, contracts, health or someone’s rights. Personal data rules depend on your sector and your customers’ locations, so take legal advice where they apply. For the register, risk tiers, usage rules and vendor checks that sit around every project, see our [AI governance framework](/blog/ai-governance-framework-growing-businesses) guide.',
        },
      ],
    },
    {
      heading: 'Worked example: an AI implementation roadmap for service requests',
      blocks: [
        {
          type: 'callout',
          title: 'Illustrative example, not a client case',
          text: 'The company, its numbers and its choices are fictional. They show how the stages and gates fit together.',
        },
        {
          type: 'p',
          text: 'A 60-person heating and plumbing company receives service requests by email and through a web form. Two dispatchers read each one, look up the customer and key a job into the field service software. The owner wants to "use AI" and has three ideas: request intake, quoting from photos, and a phone assistant.',
        },
        {
          type: 'table',
          caption: 'One use case through the four stages (illustrative)',
          head: ['Stage', 'What happens', 'Gate passed'],
          rows: [
            ['1. Decide', 'Request intake goes first: high volume, a clear right answer, data already in the inbox. Photo quoting is parked: no past examples with known answers. Baseline: minutes per request and the share of jobs booked with a wrong detail.', 'Problem statement, baseline, the operations manager as owner, and a stop rule: stop if the pass mark is not met after two rounds'],
            ['2. Connect', 'Inbox and form are read through existing connections. The field service software’s API is on the current plan, so the AI can create draft jobs for a dispatcher to confirm. Customer lookup is read-only.', 'Live data flowing, permissions agreed, write-back limited to draft jobs'],
            ['3. Build and prove', 'The software’s own AI feature does not read email, so a model is connected through a workflow platform and tested on 150 past requests, 50 held back. Unreadable requests and anything mentioning a gas or water leak go straight to a dispatcher.', 'Pass mark met on the held-back 50, hardening checklist completed'],
            ['4. Run', 'Level 1 first: the AI fills in each draft and dispatchers correct it. Once the correction rate holds below the agreed mark, it moves to Level 2. Emergencies never leave human hands.', 'Run owner named, weekly measures against the baseline'],
          ],
        },
        {
          type: 'p',
          text: 'The other two ideas wait: quoting from photos until there are enough examples, and the phone assistant until intake has a track record. One use case in production is worth more than three in pilot.',
        },
      ],
    },
    {
      heading: 'Common AI implementation mistakes',
      blocks: [
        {
          type: 'list',
          items: [
            '**Treating pilot data as proof.** A hand-picked sample hides the duplicates, blanks and odd formats in live data. Test on live data before the Stage 2 gate.',
            '**Write access too early.** Let the AI read and draft before it writes into a system of record.',
            '**No exception path.** Every case the AI cannot handle becomes someone’s surprise unless it has a queue and an owner.',
            '**Measuring the model, not the workflow.** High accuracy means little if people still re-check everything or the case takes as long.',
            '**Starting the second use case too soon.** Wait until the first has a run owner and stable measures.',
            '**Assets in someone else’s account.** Prompts, test sets, workflow configurations and API keys should sit in company accounts, not with one employee or contractor.',
          ],
        },
      ],
    },
    {
      heading: 'When to bring in outside help',
      blocks: [
        {
          type: 'p',
          text: 'Plenty of this roadmap can be done in-house. Switching on a feature you already pay for, or a simple workflow that drafts and never writes, rarely needs outside help. Outside help earns its cost when the AI will write into a system of record, when customers will see its output, when sensitive or regulated data is involved, or when nobody inside has the time to run Stages 2 to 4 properly.',
        },
        {
          type: 'p',
          text: 'If you use more than one supplier, write down the hand-offs between them: a strategy that ignores the data, or a build with no run owner, is where projects stall.',
        },
        {
          type: 'callout',
          title: 'Talk through your first use case',
          text: 'Book a [free automation audit](/free-automation-audit): a 30-minute call with no obligation. We map one workflow with you and give you a straight answer on where AI fits and what stage you are at, with a scoped proposal if there is a fit.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is an AI implementation roadmap?',
      answer:
        'It is an ordered plan for taking a business problem from idea to an AI system people rely on every day. A practical version has four stages, deciding on the problem, connecting the data and systems, building and proving the solution, and running it in the workflow, with a gate at the end of each stage.',
    },
    {
      question: 'How long does AI implementation take?',
      answer:
        'It depends mostly on the data and integration work, not the AI. Switching on a feature you already own can take days. A use case that reads from and writes into several systems takes longer, and the run stage never really ends. Estimate per use case, after Stage 2, rather than for a whole program up front.',
    },
    {
      question: 'What is the difference between an AI strategy and an AI implementation roadmap?',
      answer:
        'A strategy decides where AI is worth using and in what order, across the business. A roadmap takes each chosen use case through the stages to production. The strategy produces the list; the roadmap delivers it one use case at a time.',
    },
    {
      question: 'What is the difference between an AI pilot and production?',
      answer:
        'A pilot tests whether an approach can work, usually on prepared data with a few willing users. Production means the business depends on it: live data, the whole team, permissions, an exception path, monitoring, cost limits, a run owner and a way to switch it off.',
    },
    {
      question: 'Do small businesses need an AI implementation plan?',
      answer:
        'A short one, yes. Small businesses have less room for a failed project, so the gates matter more, not less. One page per use case, covering the problem, baseline, owner, data, test, pass mark and stop rule, is enough.',
    },
    {
      question: 'What is an AI proof of concept?',
      answer:
        'A small, time-limited test of one approach on real past examples with known right answers. It is scored against a pass mark agreed in advance and ends in a decision to continue, change the approach or stop. It is not the finished system: production hardening and workflow integration come after it.',
    },
    {
      question: 'Who should own AI in a growing business?',
      answer:
        'Each AI system needs one run owner, usually the person who owns the process it supports, not the IT contact or the supplier. Across the business, someone senior should keep the AI use policy and a register of the AI systems in use.',
    },
    {
      question: 'What does AI implementation cost?',
      answer:
        'There are two bills: the build, which is mainly the data, integration and testing work, and the running cost, which includes model and platform fees, review time and maintenance. Ask for both separately, and track the cost per completed task once the system is live.',
    },
  ],
  related: [
    { href: '/services/ai-strategy-advisory', label: 'AI strategy and advisory' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/services/custom-ai-development', label: 'Custom AI development' },
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/blog/ai-readiness-assessment-checklist', label: 'AI readiness assessment checklist' },
    { href: '/blog/how-to-scope-an-ai-project', label: 'How to scope an AI project' },
  ],
  sources: [
    { label: 'Google Cloud: MLOps: Continuous delivery and automation pipelines in machine learning', url: 'https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning', checked: '2026-12-15' },
    { label: 'Microsoft Learn: Cloud Adoption Framework, AI strategy and planning (Create AI proof of concepts)', url: 'https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/plan', checked: '2026-12-15' },
    { label: 'NIST AIRC: AI RMF 1.0 Core (Govern 3.2, Measure 2.4, Manage 2.4)', url: 'https://airc.nist.gov/airmf-resources/airmf/5-sec-core/', checked: '2026-12-15' },
    { label: 'OWASP: LLM01:2025 Prompt Injection', url: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/', checked: '2026-12-15' },
    { label: 'OWASP: LLM06:2025 Excessive Agency', url: 'https://genai.owasp.org/llmrisk/llm062025-excessive-agency/', checked: '2026-12-15' },
  ],
};
