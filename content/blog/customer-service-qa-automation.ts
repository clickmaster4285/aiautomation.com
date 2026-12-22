// content/blog/customer-service-qa-automation.ts
// Research, keyword ownership and sources: content/seo-content/blog-customer-service-qa-automation-seo/
// (README report and score, 02 competitors and SERP, 03 keywords, 06 evidence, 10 images).
// Uniqueness gate (21 Dec 2026): /blog/ai-sales-call-quality-assurance teaches the full QA method for human SALES calls
// (five results per criterion, critical criteria, evidence records, calibration steps, coaching, CRM fields, reporting).
// The indexed product /products/ai-customer-support/ai-customer-support-software owns "AI quality assurance for customer
// support" and "auto QA scoring" (one short H3). The brief's primary "AI customer support quality assurance" and slug
// ai-customer-support-quality-assurance are a near-duplicate of that product phrase, so the post takes the unused
// "customer service QA automation" (US SERP: Zendesk pages with thin implementation advice, no neutral how-to).
// Angle: support-specific QA after the conversation: calls, chats, emails and bot sessions scored differently; resolution
// checked against repeat contacts; disputes and versioned scorecards; QA program health metrics; findings routed to the
// owner of the cause (coaching, help article, policy, process); QA without surveillance; teams of roughly 5-50 agents.
// The sales post's method is linked, not repeated. Owned phrases above stay out of the title, H1, H2s and keywords.
// Supports /services/custom-ai-development, /services/ai-reporting-automation, /services/business-process-automation.
// Search volume and difficulty: unavailable (no keyword tool in session); nothing estimated.
// Facts only from primary pages read 21 Dec 2026 (see 06-evidence.md). No accuracy, agreement or coverage statistics for
// any tool, and no "2% of conversations" figures. The worked example is fictional and labeled. No links in FAQ answers.
import type { BlogArticle } from './types';

const IMG = '/images/blog/customer-service-qa-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const customerServiceQaAutomation: BlogArticle = {
  slug: 'customer-service-qa-automation',
  title: 'Customer Service QA Automation | Clickmasters',
  metaDescription:
    'Customer service QA automation for calls, chats and email: build the scorecard, calibrate AI against reviewers, handle disputes and fix what scores find.',
  keywords:
    'customer service QA automation, automated customer service quality assurance, AI contact center quality assurance, customer service QA scorecard, automated conversation scoring, QA calibration, customer support quality metrics',
  h1: 'Customer Service QA Automation: Score, Calibrate and Improve',
  excerpt:
    'How growing support teams can score every closed call, chat and email against one scorecard, check AI scores against human reviewers, handle disputes, and turn findings into coaching, help article and process fixes.',
  ogImage: `${IMG}/og.webp`,
  category: 'AI Workflow Automation',
  datePublished: '2026-12-21',
  dateModified: '2026-12-22',
  readMinutes: 15,
  intro: [
    'A support manager reviews a handful of conversations per agent each month, picked more or less at random. One week she notices that three agents gave the same wrong answer about refunds. By then the answer has gone out for weeks, the help article it came from is still wrong, and nobody can say how many customers were affected.',
    'Customer service QA automation reviews every closed conversation instead of a sample. AI scores each call, chat and email against your scorecard and quotes the parts of the conversation that support each score. People check the uncertain and high-risk results, and the patterns go to whoever can fix the cause: an agent, a help article, a policy or a process.',
    'This guide explains how to build that loop for a growing support team. It covers the scorecard, how calls, chats, emails and bot conversations differ, and how to handle wrong or disputed scores. It also covers reports, coaching and process fixes, metrics, and privacy. It is about quality after the conversation; routing new tickets is a separate job, covered in our guide to [support ticket triage automation](/blog/support-ticket-triage-automation).',
  ],
  keyTakeaways: [
    'QA evaluates **how a conversation was handled**. Triage decides where a new one goes. Keep them separate.',
    'Score against a **written, versioned scorecard**, and require a quote from the conversation for every result.',
    '**Calibrate AI scores against human reviewers** before using them, and keep checking a sample.',
    'Give agents **a clear way to dispute a score**, and track how often disputes are upheld.',
    'Send each finding to **whoever owns the cause**. Many quality problems are help articles, policies or processes, not people.',
    'Use scores to **guide coaching**, never as the only basis for pay or disciplinary decisions.',
  ],
  sections: [
    {
      heading: 'Why manual customer service quality assurance struggles to scale',
      blocks: [
        {
          type: 'list',
          items: [
            '**Small samples.** Reviewers can read only a few conversations per agent, so problems in the rest go unseen.',
            '**Inconsistent judgments.** Two reviewers often score the same conversation differently, especially on tone and empathy.',
            '**Late feedback.** An agent hears about a mistake weeks after it happened, when the details are forgotten.',
            '**Repeated issues missed.** A wrong policy answer given by several agents looks like individual errors, not one cause.',
            '**Reviewer time.** Reading, listening and filling in forms takes hours that could go into coaching.',
          ],
        },
        {
          type: 'p',
          text: 'Automation addresses coverage and speed. It does not by itself fix inconsistency: an unclear scorecard produces unclear AI scores, only faster. The scorecard and calibration matter more than the model. The same is true of location audits across a franchise network, covered in our guide to [franchise compliance audit automation](/blog/franchise-compliance-audit-automation).',
        },
      ],
    },
    {
      heading: 'What customer service QA automation does, and what it does not',
      blocks: [
        {
          type: 'p',
          text: 'Four jobs are often mixed up in support operations:',
        },
        {
          type: 'table',
          caption: 'Triage, QA, reporting and coaching',
          head: ['Job', 'Question it answers', 'When'],
          rows: [
            ['Ticket triage', 'Where should this new issue go, and how urgent is it?', 'When the ticket arrives'],
            ['Quality assurance', 'How well was this conversation handled?', 'After it closes'],
            ['Reporting', 'What patterns appear across many conversations?', 'Weekly or monthly'],
            ['Coaching and improvement', 'What will we change, and who does it?', 'After review'],
          ],
        },
        {
          type: 'p',
          text: 'Automated QA completes the scorecard for each conversation, flags specific problems such as a missing verification step or an incorrect answer, and groups results so trends are visible. It does not decide whether an agent is good at their job. AI scores can be wrong, and a person should check them before they lead to any decision about someone.',
        },
      ],
    },
    {
      heading: 'How automated conversation QA works',
      blocks: [
        {
          type: 'figure',
          src: `${IMG}/lifecycle-1920.webp`,
          srcSet: srcSet('lifecycle'),
          alt: 'Customer service QA automation in eight stages: capture, transcribe and redact, score with evidence, check confidence and risk, human review, report patterns, assign each fix to an owner, and measure again, with review triggers and fix owners shown.',
          width: 1920,
          height: 2481,
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Capture** closed conversations from the channels you are allowed to review: calls, chats, emails and bot sessions.',
            '**Transcribe and redact.** Convert calls to text with speaker labels, and remove payment card data and other secrets before anything is stored or scored.',
            '**Score** each conversation against the current scorecard version, with a quote for every result.',
            '**Check confidence and risk.** Failed critical criteria and low-confidence results are set aside for a person.',
            '**Review.** A person confirms or overrides flagged results, handles disputes and scores a random calibration sample.',
            '**Report** results by team, topic, channel and criterion.',
            '**Assign fixes** to the right owner, with a due date.',
            '**Measure again** with the same scorecard, to see whether the fix worked.',
          ],
        },
        {
          type: 'p',
          text: 'Contact center platforms build human review into this loop. Amazon Connect’s documentation on [generative AI performance evaluations](https://docs.aws.amazon.com/connect/latest/adminguide/generative-ai-performance-evaluations.html) states that “AI-generated evaluations are not 100% accurate,” recommends reviewing a sample before acting on them, and advises “keeping a manual evaluation process in place.” Timing matters too: Zendesk’s [autoscoring documentation](https://support.zendesk.com/hc/en-us/articles/7043747123354-Understanding-autoscoring-categories) says text conversations are evaluated “only after a ticket is marked solved or closed,” so a conversation reopened later may need scoring again.',
        },
      ],
    },
    {
      heading: 'What a customer service QA scorecard should measure',
      blocks: [
        {
          type: 'p',
          text: 'Write each criterion as a behavior someone could point to in the conversation. Adapt the list to your business, channels and conversation types; a billing dispute and a password reset should not be scored the same way.',
        },
        {
          type: 'table',
          caption: 'An illustrative support scorecard (adapt it; it is not a standard)',
          head: ['Criterion', 'What the evidence should show', 'Critical?'],
          rows: [
            ['Opening', 'Greets, identifies the customer correctly, verifies identity where required', 'Verification: yes'],
            ['Issue understanding', 'Restates or confirms the actual problem before solving it', 'No'],
            ['Accuracy', 'Information matches current policy, product and help articles', 'Yes'],
            ['Resolution', 'Fixes the issue or sets a specific next step; no repeat contact needed', 'No'],
            ['Clarity', 'Plain explanations, no unexplained jargon, steps in order', 'No'],
            ['Empathy and professionalism', 'Acknowledges impact, stays respectful under pressure', 'No'],
            ['Policy adherence', 'Refunds, credits and exceptions within the rules', 'Yes'],
            ['Escalation', 'Escalates when required, with context, to the right team', 'Yes, where required'],
            ['Closing', 'Confirms the outcome and what happens next', 'No'],
          ],
        },
        {
          type: 'p',
          text: 'Not every criterion applies to every conversation. A customer who leaves after one message did not reach the closing stage. Our guide to [AI sales call quality assurance](/blog/ai-sales-call-quality-assurance) explains how to score “not applicable” and “insufficient evidence” separately and how to treat critical criteria; the same method works for support.',
        },
      ],
    },
    {
      heading: 'How scoring differs for calls, chats, emails and bot conversations',
      blocks: [
        {
          type: 'p',
          text: 'One scorecard can cover several channels, but the evidence looks different in each, and some criteria need channel-specific wording:',
        },
        {
          type: 'table',
          caption: 'Channel differences that change the scorecard',
          head: ['Channel', 'What to watch', 'What AI can miss'],
          rows: [
            ['Phone calls', 'Verification, hold and transfer handling, interruptions', 'Tone of voice if scoring only a transcript; errors in speaker labels'],
            ['Chat', 'Response gaps, handling several chats at once, copy-pasted macros', 'Whether a quick macro actually fitted the question'],
            ['Email', 'Answering every question in a long thread, attachments, follow-up promises', 'Context from earlier messages outside the ticket'],
            ['Bot conversations', 'Correct answers, appropriate handoff to a person, no invented policy', 'Whether the customer gave up rather than got an answer'],
          ],
        },
        {
          type: 'p',
          text: 'Transcript scoring has a limit on calls: Google’s [Quality AI best practices](https://docs.cloud.google.com/contact-center/insights/docs/qai-best-practices) note that it “evaluates conversation transcripts and cannot perform acoustic analysis.” Leave tone-of-voice criteria to human reviewers or a separate audio check. Score bot conversations with their own scorecard: you are judging the bot’s design and content, not a person. Testing a bot before launch is covered in our [AI chatbot testing](/blog/ai-chatbot-testing) guide; QA watches what happens after launch. Phone bots need the same care before launch, covered in [AI voice agent testing](/blog/ai-voice-agent-testing), and our [AI chatbot automation](/services/ai-chatbot-automation) service can feed bot conversations into the same QA reports. For email, capture the whole thread: a [shared inbox automation](/blog/shared-inbox-automation) setup that keeps each conversation in one ticket makes this easier.',
        },
      ],
    },
    {
      heading: 'How to handle inaccurate AI evaluations',
      blocks: [
        {
          type: 'p',
          text: 'Automated scores will sometimes be wrong. The system should make those errors visible and correctable:',
        },
        {
          type: 'list',
          items: [
            '**Calibrate first.** Have trained reviewers score the same set of conversations, agree on the right answers, then compare the AI with them before going live. Google’s [Quality AI setup guide](https://docs.cloud.google.com/gemini-enterprise-cx/insights/qai-setup-guide) describes the same idea: “You calibrate models using example conversations, which consist of conversations, associated questions, and expected answers.” Agreement between reviewers is called [interrater reliability](https://pmc.ncbi.nlm.nih.gov/articles/PMC3900052/); measure it before you measure the AI.',
            '**Use confidence thresholds.** Send low-confidence results to a person instead of publishing them.',
            '**Require evidence.** Every result cites the words it is based on, so a reviewer can check it in seconds.',
            '**Allow overrides.** Reviewers can replace an AI result, with a reason, and the change is logged.',
            '**Keep checking.** Re-score a random human-reviewed sample every month; agreement can drift when products, policies or models change.',
          ],
        },
      ],
      subsections: [
        {
          heading: 'A dispute process agents trust',
          blocks: [
            {
              type: 'p',
              text: 'Agents should be able to dispute any score that affects them. Set a time limit, ask the agent to explain why (Zendesk QA, for example, notes that “You must leave a comment to submit a dispute”), route disputes to a reviewer who did not score the original, record the decision and reason, and tell the agent. Track how many disputes are upheld: a high rate on one criterion usually means the criterion is unclear, not that agents are complaining.',
            },
          ],
        },
        {
          heading: 'Version the scorecard',
          blocks: [
            {
              type: 'p',
              text: 'Give every scorecard a version number and a start date, and store the version with each score. When a criterion changes, scores before and after are not directly comparable, and reports should say so. Re-run calibration after each significant change.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Turning quality scores into useful reports',
      blocks: [
        {
          type: 'p',
          text: 'Individual scores matter less than patterns. Useful QA reports show:',
        },
        {
          type: 'list',
          items: [
            '**Team-level trends** by criterion, not just an average score.',
            '**Recurring complaints** grouped by topic, product or policy.',
            '**Resolution failures,** checked against repeat contacts: a conversation scored “resolved” that brings the same customer back within a set number of days on the same topic was not resolved.',
            '**Knowledge and policy gaps,** where several agents gave the same wrong or inconsistent answer.',
            '**Escalation patterns:** missed escalations, and escalations that were not needed.',
            '**Quality over time,** marked with scorecard versions and process changes.',
          ],
        },
        {
          type: 'p',
          text: 'Build the figures with fixed calculations from the scored data, then let AI draft a short summary of what changed for a manager to review. Our [AI reporting automation](/services/ai-reporting-automation) service builds QA dashboards and recurring reports this way, and our guide on [how to automate business reporting](/blog/how-to-automate-business-reporting) explains the checks that decide whether a report goes out.',
        },
      ],
    },
    {
      heading: 'Building an automated coaching and improvement workflow',
      blocks: [
        {
          type: 'p',
          text: 'A finding is useful only when someone acts on it. Route each type of finding to the person who can fix its cause:',
        },
        {
          type: 'table',
          caption: 'From finding to action',
          head: ['Finding', 'Owner', 'Action'],
          rows: [
            ['One agent misses a step repeatedly', 'Team lead', 'Coaching session using two or three quoted examples'],
            ['Several agents give the same wrong answer', 'Knowledge owner', 'Correct the help article or macro, then notify the team'],
            ['Agents follow a policy customers dispute', 'Policy owner', 'Review the policy; approve or reject a change'],
            ['Customers return about the same issue', 'Process or product team', 'Fix the cause; track repeat contacts'],
          ],
        },
        {
          type: 'p',
          text: '[Business process automation](/services/business-process-automation) runs this as a workflow: it creates the task, assigns the owner and due date, routes policy changes for approval, sends reminders, and closes the loop when the next period’s scores are in. Coaching tasks are reviewed by a team lead before they reach an agent, so a single doubtful score never turns into a coaching session on its own. If the fix is a help article, our guide to [preparing documents for an AI knowledge base](/blog/prepare-documents-for-ai-knowledge-base) covers keeping answers current.',
        },
      ],
    },
    {
      heading: 'Example: QA for a growing support team',
      blocks: [
        {
          type: 'callout',
          title: 'Illustrative example',
          text: 'This company, its team and its process are invented to show the method. It is not a Clickmasters client case, and no results are claimed.',
        },
        {
          type: 'p',
          text: 'A US subscription meal-kit company has 30 support agents handling chat, email and phone, plus a chatbot for order questions. Its two team leads review a few conversations per agent each month.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Scorecard.** The leads write version 1.0 with nine criteria, three of them critical: identity verification for account changes, refund policy, and escalation of food-safety complaints.',
            '**Calibration.** Both leads and a senior agent score the same set of past conversations, agree on answers, and fix two unclear criteria before the AI scores anything.',
            '**Scoring.** Every closed conversation is scored overnight. Calls are transcribed first, with card numbers removed.',
            '**Review.** Critical failures, low-confidence results and a random sample go to a lead each morning. Agents can dispute any score within a week.',
            '**Patterns.** The first monthly report shows that many refund conversations fail “accuracy” for the same reason: a help article still describes an old policy.',
            '**Fix.** The workflow assigns the article to the knowledge owner, who corrects it; the policy owner approves the wording. Agents get a short note rather than individual coaching.',
            '**Measure.** The next month’s report compares that criterion under the same scorecard version, and tracks repeat contacts about refunds.',
          ],
        },
        {
          type: 'callout',
          title: 'Build the QA loop around your help desk',
          text: 'We build the scoring, review and dispute workflows through our [business process automation services](/services/business-process-automation), the dashboards through [AI reporting automation](/services/ai-reporting-automation), and custom evaluation logic through [custom AI development](/services/custom-ai-development) when a help desk’s built-in QA does not fit.',
        },
      ],
    },
    {
      heading: 'Metrics that show whether QA automation works',
      blocks: [
        {
          type: 'p',
          text: 'Measure the QA system itself as well as service quality. Each metric answers one question and has limits:',
        },
        {
          type: 'table',
          caption: 'QA metrics, what they tell you and their limits',
          head: ['Metric', 'How to calculate it', 'Limit'],
          rows: [
            ['Human-review agreement rate', 'Criterion results where AI and reviewer agree ÷ results compared', 'Only as good as the reviewers’ own consistency'],
            ['Evaluation coverage', 'Conversations scored ÷ eligible closed conversations', 'Coverage is not accuracy'],
            ['Reviewer correction rate', 'AI results overridden ÷ AI results reviewed', 'Depends on which results are sent for review'],
            ['Dispute upheld rate', 'Disputes upheld ÷ disputes raised', 'Low dispute volume may mean low trust, not high accuracy'],
            ['Quality score trend', 'Average score per criterion per period, same scorecard version', 'Not comparable across versions'],
            ['Repeat-contact rate', 'Customers contacting again on the same topic within N days ÷ resolved conversations', 'Needs a reliable topic and customer match'],
            ['Escalation rate', 'Conversations escalated ÷ all conversations, with missed escalations counted separately', 'High or low is not good or bad on its own'],
            ['Coaching completion', 'Coaching tasks completed by due date ÷ tasks assigned', 'Completion does not prove improvement'],
          ],
        },
        {
          type: 'p',
          text: 'Start from your own baseline and track trends. Treat any published accuracy figure for a QA tool as that vendor’s claim on its own data, not a result you will get. Watch these numbers the way you would any production AI system; our guide to [AI automation monitoring](/blog/ai-automation-monitoring) covers alerts and drift checks.',
        },
      ],
    },
    {
      heading: 'Privacy, security and responsible monitoring',
      blocks: [
        {
          type: 'p',
          text: 'QA handles recordings, transcripts and judgments about people. This is general information, not legal advice; requirements depend on your states, industry and contracts:',
        },
        {
          type: 'list',
          items: [
            '**Recording consent.** Federal law permits recording when [one party consents](https://www.law.cornell.edu/uscode/text/18/2511), but some states require everyone on the call to agree. Announce recording, and check the rules for every state you serve.',
            '**Payment card data.** The PCI Security Standards Council’s [FAQ on call recordings](https://www.pcisecuritystandards.org/faqs/1210/) says storing card security codes in “any form of digital audio recording” after authorization violates the standard, and that if such data is collected during a call, “every effort must be made to prevent the data from being recorded.” Pause recording or mask card entry, and redact transcripts before scoring.',
            '**Data minimization and redaction.** Score only the channels and fields you need, and redact personal and sensitive data before storage where possible.',
            '**Role-based access.** Agents see their own scores, leads see their teams, and access to raw recordings is limited and logged.',
            '**Retention.** Set how long recordings, transcripts and scores are kept, and delete them on schedule.',
            '**Employee transparency.** Tell agents what is scored, how, and how to dispute it. Publish the scorecard, so every agent can see each criterion and what passing looks like.',
            '**Human oversight.** Use scores to find coaching and process needs. Do not base pay, discipline or dismissal on AI scores alone.',
            '**Secure processing.** Know where transcripts are processed and stored, and what your AI provider may do with them. Our [AI governance framework](/blog/ai-governance-framework-growing-businesses) guide covers vendor, data and approval rules for growing teams.',
          ],
        },
      ],
    },
    {
      heading: 'When custom AI development is worth considering',
      blocks: [
        {
          type: 'p',
          text: 'Start with what your help desk already offers; our guide to [AI customer support software](/products/ai-customer-support/ai-customer-support-software) compares built-in options. Consider a custom build when:',
        },
        {
          type: 'list',
          items: [
            'Your criteria depend on business rules a generic tool cannot check, such as account status or order history.',
            'Conversations live in several systems, such as a phone platform, a help desk and a chat tool, that no single QA product reads.',
            'You need your own review, dispute and versioning workflow, or scores written back to your own systems.',
            'You need a reviewer interface, guardrails or data handling that a packaged tool does not allow.',
          ],
        },
        {
          type: 'p',
          text: 'Our [custom AI development](/services/custom-ai-development) service builds evaluation logic, integrations and review interfaces for these cases, after checking whether an existing tool would do.',
        },
      ],
    },
    {
      heading: 'Getting started with customer service QA automation',
      blocks: [
        {
          type: 'p',
          text: 'Customer service QA automation works when automated scoring, evidence, human calibration and action work together. Start with a clear scorecard and one channel, calibrate before you trust the scores, give agents a fair way to dispute, and send each finding to whoever can fix its cause.',
        },
        {
          type: 'callout',
          title: 'Start with a free automation audit',
          text: 'A [free automation audit](/free-automation-audit) reviews how you check support quality today, which conversations can be scored, the scorecard and review workflow you need, and how results should reach your reports and team leads.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Can AI review every customer service conversation?',
      answer:
        'It can score every conversation you are allowed to review and can access, including calls once transcribed. People should still review critical failures, uncertain results, disputes and a regular random sample.',
    },
    {
      question: 'How does AI score customer support calls?',
      answer:
        'The call is transcribed with speaker labels, sensitive data is removed, and a model compares the transcript with each scorecard criterion, quoting the words that support each result. A transcript alone cannot show tone of voice.',
    },
    {
      question: 'How accurate is automated customer service QA?',
      answer:
        'It depends on your scorecard, data and tool. Measure it yourself by comparing AI results with trained reviewers on the same conversations, and keep checking a sample after launch.',
    },
    {
      question: 'Should managers still review AI-scored conversations?',
      answer:
        'Yes. Managers or QA reviewers should check critical failures, low-confidence results and disputes, and use scores to guide coaching rather than to make decisions about people on their own.',
    },
    {
      question: 'What should a customer service QA scorecard include?',
      answer:
        'Typically opening and verification, issue understanding, accuracy, resolution, clarity, empathy and professionalism, policy adherence, escalation, and closing. Adapt the criteria to your business, channels and conversation types.',
    },
    {
      question: 'Can AI identify recurring customer complaints?',
      answer:
        'Yes. By grouping scored conversations by topic and failed criterion, it can show complaints and errors that repeat across agents, which often point to a help article, policy or process that needs fixing.',
    },
    {
      question: 'Can QA automation work with our existing help desk?',
      answer:
        'Usually. Many help desks offer QA features or an API that exposes closed conversations. What is possible depends on your help desk, plan and data access, so check before choosing a tool or a custom build.',
    },
  ],
  related: [
    { href: '/services/custom-ai-development', label: 'Custom AI development' },
    { href: '/services/ai-reporting-automation', label: 'AI reporting automation' },
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/blog/ai-sales-call-quality-assurance', label: 'AI sales call quality assurance' },
    { href: '/blog/support-ticket-triage-automation', label: 'Support ticket triage automation' },
    { href: '/free-automation-audit', label: 'Free automation audit' },
  ],
  sources: [
    { label: 'Amazon Connect: Generative AI-powered performance evaluations', url: 'https://docs.aws.amazon.com/connect/latest/adminguide/generative-ai-performance-evaluations.html', checked: '2026-12-21' },
    { label: 'Zendesk: Understanding autoscoring categories', url: 'https://support.zendesk.com/hc/en-us/articles/7043747123354-Understanding-autoscoring-categories', checked: '2026-12-21' },
    { label: 'Zendesk: Using Zendesk QA as an agent (disputes)', url: 'https://support.zendesk.com/hc/en-us/articles/7043760283546-Using-Zendesk-QA-as-an-agent', checked: '2026-12-21' },
    { label: 'Google Cloud: Quality AI setup guide', url: 'https://docs.cloud.google.com/gemini-enterprise-cx/insights/qai-setup-guide', checked: '2026-12-21' },
    { label: 'Google Cloud: Quality AI best practices', url: 'https://docs.cloud.google.com/contact-center/insights/docs/qai-best-practices', checked: '2026-12-21' },
    { label: '18 U.S.C. 2511 (Cornell LII)', url: 'https://www.law.cornell.edu/uscode/text/18/2511', checked: '2026-12-21' },
    { label: 'PCI SSC FAQ 1210: card data in call recordings', url: 'https://www.pcisecuritystandards.org/faqs/1210/', checked: '2026-12-21' },
    { label: 'McHugh (2012): Interrater reliability, the kappa statistic', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3900052/', checked: '2026-12-21' },
  ],
};
