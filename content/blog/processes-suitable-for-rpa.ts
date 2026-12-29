// content/blog/processes-suitable-for-rpa.ts
// Research, keyword ownership and sources: content/seo-content/blog-processes-suitable-for-rpa-seo/README.md (12 Dec 2026).
// Primary keyword: "processes suitable for RPA", with "how to identify processes for RPA", "which processes to automate
// with RPA", "RPA process assessment", "RPA feasibility assessment"; "business process suitability for RPA", "RPA
// automation opportunities", "RPA candidate assessment" and "RPA ROI assessment" in body copy only.
// Supports /services/robotic-process-automation. Do NOT repeat: the service page's five-question figure, use-case grid by
// department, attended vs unattended section, implementation stages, three mistakes or RPA cost formulas; the solutions
// hub's six factors; the ROI post's method. No "RPA vs" in any heading. Do not use "automation opportunity assessment"
// or "which tasks to automate first" as phrases (product pages own them).
// The freight forwarder example and every number in it are illustrative, not a client case. No prices, statistics,
// client names or results for Clickmasters. Third-party facts and quotes are in `sources`, opened 12 Dec 2026.
// No links inside FAQ answers. The older Automation Hub "On Hold" rule is deliberately not used.
// 19 Dec 2026: Search Console query "rpa is not suitable for processes that are consistent" is answered as a myth (the
// statement is false). Never present it as advice. About 7 visible uses, all inside the correction.
import type { BlogArticle } from './types';

const IMG = '/images/blog/processes-suitable-for-rpa';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const processesSuitableForRpa: BlogArticle = {
  slug: 'processes-suitable-for-rpa',
  title: 'Processes Suitable for RPA: How to Choose | Clickmasters',
  metaDescription:
    'Find processes suitable for RPA: rule out API and terms issues first, then score seven factors, with a worked example, ROI inputs and what to avoid.',
  keywords:
    'processes suitable for rpa, how to identify processes for rpa, which processes to automate with rpa, rpa process assessment, rpa feasibility assessment, business process suitability for rpa, rpa candidate assessment',
  h1: 'How to Identify Processes Suitable for RPA: Seven Factors',
  excerpt:
    'Which processes are suitable for RPA? Pass three gates first (API, site terms, a change coming), then score seven factors from 1 to 3. A worked example scores four tasks at an illustrative freight forwarder.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Process Automation',
  datePublished: '2026-12-12',
  dateModified: '2026-12-21',
  readMinutes: 14,
  intro: [
    'Most lists of processes suitable for RPA say the same thing: repetitive, rule-based, high volume. That is true, but it is not enough to pick a task. Two tasks can both be repetitive and rule-based, and one will run for years while the other breaks every month, because the screens it works on keep changing or because half its cases need a person anyway.',
    'This guide gives a small or mid-sized business a way to decide which processes to automate with RPA before paying for a bot. You rule out tasks that should never get one, score what is left on seven factors, and rank the results against the hours each task takes. A worked example scores four tasks at an illustrative freight forwarder. If you would rather have someone do this with you, that assessment is the first stage of our [robotic process automation services](/services/robotic-process-automation).',
  ],
  keyTakeaways: [
    'A process is suitable for RPA when a person does the same **screen work** by fixed rules, from **structured digital input**, in systems with **no usable API**, often enough to be worth a bot.',
    'Pass **three gates** before scoring: is there an API or import, do the site’s terms allow bots, and is a major change coming?',
    'Score **seven factors** from 1 to 3: volume, clear rules, structured input, exception rate, screen stability, number of applications and the cost of a mistake.',
    '**The score ranks, it does not predict.** Plot it against hours a month and start with the task that is both high-scoring and worth the time.',
    'Estimate the return with **RPA’s own costs** included: the license, a machine, fixes after screen changes and the time people still spend on exceptions.',
    'If most cases need a judgment call, or the input is varied PDFs and emails, a bot alone is the **wrong tool**.',
    '**Consistency is a requirement, not a drawback.** The claim that RPA is not suitable for processes that are consistent is backwards: inconsistent processes are the poor fit.',
  ],
  sections: [
    {
      heading: 'Processes suitable for RPA: the short answer',
      blocks: [
        {
          type: 'p',
          text: 'A process is suitable for RPA when a bot can do the screen work a person does now, the same way every time, and when no better route exists. In practice that means seven things are true:',
        },
        {
          type: 'list',
          items: [
            'The work happens on screens: typing, copying, clicking, downloading.',
            'The system has **no usable API, import or built-in feature** for that operation.',
            'The rules are fixed and written down, or could be.',
            'The input is **digital and structured**: spreadsheets, forms, fields, files with the same layout.',
            'The screens it touches **rarely change**.',
            'It runs **often enough** to be worth building and maintaining a bot.',
            'Few cases are **exceptions** that a person must handle anyway, and the site’s terms allow automated access.',
          ],
        },
        {
          type: 'figure',
          src: `${IMG}/gates-1920.webp`,
          srcSet: srcSet('gates'),
          alt: 'Gates first, then a score: candidate screen tasks pass three gates. If an API, import or vendor feature exists, integrate instead. If the site’s terms forbid bots, do not automate access. If a major change is coming, wait. Tasks that pass are scored on seven factors from 1 to 3 and the shortlist is ranked by score and hours a month.',
          width: 1920,
          height: 2678,
        },
        {
          type: 'p',
          text: 'This is a narrower question than choosing [which process to automate first](/solutions/business-process-automation). That choice is about a whole business process and its owner. This guide scores a single screen task for a bot, which is often one step inside that process.',
        },
      ],
    },
    {
      heading: 'What makes a process suitable for RPA',
      blocks: [
        {
          type: 'p',
          text: 'RPA works through the same screens a person uses. Microsoft’s training puts it simply: "RPA enables the automation of applications that don’t have an API that can be used for such automation tasks." Its desktop flows can automate "legacy applications, such as terminal emulators, modern web and desktop applications, Excel files, and folders", working through "application UI elements, images, or coordinates".',
        },
        {
          type: 'p',
          text: 'That has a consequence most checklists skip. Whether a process is suitable for RPA depends as much on the **screens and inputs** as on the process itself. A stable, rule-based task in a desktop application that has not changed in years is a good fit. The same task on a website that is redesigned twice a year is a maintenance job. The same task fed by scanned PDFs in ten layouts needs something to read them first. So judge the task, the screens and the input together. Our page on [desktop task automation for older systems](/products/ai-workflow-business-process-automation/ai-task-automation) covers what a desktop flow can and cannot reach.',
        },
      ],
    },
    {
      heading: 'Three gates to pass before you score anything',
      blocks: [
        {
          type: 'p',
          text: 'Some tasks score well on every factor and should still never get a bot. Check these three first. A task that fails a gate leaves the list, or goes to a different route, before you spend time scoring it.',
        },
      ],
      subsections: [
        {
          heading: 'Is there an API, an import or a vendor feature?',
          blocks: [
            {
              type: 'p',
              text: 'Microsoft sets out the order of preference for Power Automate: "If a connector isn’t available, you can create a custom connector if the service has a modern REST API. If an API isn’t available, then Power Automate for desktop flows are available." In other words, the bot comes last. An [API integration](/services/data-and-integration) is faster and does not break when a button moves. So is a bulk import, a scheduled export or a feature the vendor already ships. Check the system’s settings and documentation, and ask the vendor in writing.',
            },
            {
              type: 'p',
              text: 'A partial API does not settle it. Microsoft adds that desktop flows can be used "where an API is available, but the API doesn’t expose all operations that are available in the application’s UI." In that case, integrate the operations the API covers and score only the rest. The full comparison of the two approaches is in [BPA vs RPA vs workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation), and if the systems are your CRM and ERP, start with [connecting your CRM and ERP](/blog/crm-erp-integration).',
            },
          ],
        },
        {
          heading: 'Do the site’s terms allow automated access?',
          blocks: [
            {
              type: 'p',
              text: 'For portals and websites you do not own, read the terms of use before anything else. Some forbid bots outright. LinkedIn’s User Agreement, for example, says members must not "Use bots or other unauthorized automated methods to access the Services …". If a portal’s terms prohibit automated access, the task fails this gate however well it scores. Where the terms are unclear, ask the portal owner in writing, or ask whether they offer an API or a file feed instead. This is a practical check, not legal advice.',
            },
          ],
        },
        {
          heading: 'Is a major change coming?',
          blocks: [
            {
              type: 'p',
              text: 'A system being replaced, a portal being redesigned or a process being reorganized will undo the build. Wait until the change lands, or automate the new version. If the process itself is the problem (extra approvals, duplicate entry, steps nobody needs), [fix the process before you automate it](/products/general-ai-automation/ai-process-optimization). A bot that copies a bad process makes the bad process faster.',
            },
            {
              type: 'p',
              text: 'These gates are a written version of [the five questions we ask before building a bot](/services/robotic-process-automation). Tasks that pass all three go on to the score.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Seven factors that decide whether RPA fits',
      blocks: [
        {
          type: 'p',
          text: 'Business process suitability for RPA comes down to two questions: can a bot do this reliably, and is it worth it? The seven factors below cover both. Score each from 1 (poor fit) to 3 (good fit).',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Volume and frequency.** How many items, how often. A task done twice a month rarely repays the build and upkeep; one done every day usually can. MuleSoft’s documentation puts the cost side simply: "A process is costly if either one manual execution takes a lot of time or if it is carried out very often."',
            '**Clear rules.** Could you write every decision as "if this, then that"? If the person doing it says "it depends" more than now and then, score it low.',
            '**Structured, digital input.** Spreadsheets, form fields and files with a fixed layout score high. Scanned paper, free-text emails and PDFs in many layouts score low, because something has to read them first.',
            '**Exception rate.** How many cases end up with a person anyway. UiPath [defines a business exception](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/business-exception-vs-application-exception) as "an error rooted in the fact that certain data which the automation project depends on is incomplete or missing". Retrying will not fix those, so every one still costs a person’s time. Count them on real past items rather than guessing.',
            '**Screen and application stability.** How often the screens change. Desktop applications that update once a year score high; websites that are redesigned often score low. MuleSoft’s documentation is blunt: "You can only automate a process if it always runs predictably, that is, if it is stable."',
            '**Number of applications and screens.** Each extra application is another login, another set of screens and another thing that can change. Two applications score high; five or more score low.',
            '**Cost of a mistake.** What happens if the bot enters a wrong value. A wrong internal field that someone will spot scores high; a wrong payment, filing or customer-facing figure scores low unless a person reviews it first.',
          ],
        },
        {
          type: 'p',
          text: 'The vendors’ own assessment tools look at similar inputs. UiPath’s Automation Hub scores feasibility from "Process Stability" and "Applications Stability", and automation potential from how structured the input data is, "Process Variability" and whether "The input has a high level of digitization". SS&C Blue Prism’s Process Assessment Tool assesses "automation readiness and potential business value". Automation Anywhere’s shorter test asks four questions: "Is the process repetitive?" "Is it high-volume?" "Is it a rule-based process?" "Is it prone to human error?" The seven factors here also score the exception rate and the stability of each screen separately, because those two drive most of the upkeep once a bot is live.',
        },
      ],
      subsections: [
        {
          heading: 'Does it need a person at the keyboard?',
          blocks: [
            {
              type: 'p',
              text: 'This does not change the score, but it changes the build. A task a person starts and watches on their own computer (attended) is usually quicker to set up and easier to supervise. A task that runs on a schedule with nobody signed in (unattended) needs a machine where no one is using the session while it runs, and closer monitoring. For a first bot, attended is usually the safer start.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Good candidates for RPA',
      blocks: [
        {
          type: 'p',
          text: 'Good RPA automation opportunities share a shape: a person copies structured data from one place and types it into an older system, by fixed rules, many times a week. Examples that often fit:',
        },
        {
          type: 'list',
          items: [
            '**Rate or price sheets** received as spreadsheets and keyed into a legacy desktop system with no import.',
            '**Status look-ups** on a few portals, typed into your own records, where each portal’s terms allow automated access and no feed exists.',
            '**Bulk record corrections** in an application that only lets you edit one record at a time.',
            '**Scheduled report downloads** from a vendor portal, renamed and filed in the right folder.',
            '**Data entry into a terminal or "green screen" application** that has no other way in.',
          ],
        },
        {
          type: 'p',
          text: 'Each passes the gates, has structured input and few exceptions, and touches screens that rarely change. If the same data can travel through an API, it belongs in an integration instead.',
        },
      ],
    },
    {
      heading: 'Processes not to automate with RPA',
      blocks: [
        {
          type: 'p',
          text: 'These are the red flags. One is enough to rule a task out, or to send it to a different route.',
        },
        {
          type: 'list',
          items: [
            '**An API, import or vendor feature exists.** Use it. A bot on top of a system that can be connected directly costs more to run and breaks more often.',
            '**The site’s terms forbid automated access.** Ask for an API or a feed, or keep the task manual.',
            '**Each case needs a judgment call.** Approving credit, deciding a claim, choosing a supplier. A bot follows rules; it cannot weigh a case. Support the person with the information instead.',
            '**The input is unstructured.** Varied PDFs, scans and free-text emails need an AI step to read them and a person to check the result first. That is [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing), with a bot only for the final entry if the target system has no API.',
            '**It happens rarely.** A task done a few times a month seldom pays back the build, the license and the upkeep.',
            '**The process or system is about to change.** Wait.',
            '**A mistake is expensive and nobody reviews it.** Add a review step, or leave it with people.',
            '**The screens change often, or the application runs on a virtual desktop the bot cannot read.** Expect frequent fixes; test the environment before committing. In [our test of 12 screen changes](/services/robotic-process-automation#what-happens-to-an-rpa-bot-when-the-screen-changes-we-tested-it), a bot that did not check its work saved 55 of 240 orders wrongly.',
          ],
        },
        {
          type: 'p',
          text: 'Tasks that mix rules, reading and judgment are often better handled by [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation), where AI reads, rules decide what they can, and people take the rest.',
        },
      ],
      subsections: [
        {
          heading: 'Myth: "RPA is not suitable for processes that are consistent"',
          blocks: [
            {
              type: 'p',
              text: 'You may come across the statement "RPA is not suitable for processes that are consistent", sometimes as a true-or-false question about RPA. It is false, and it has things the wrong way round. Consistency is what makes a process suitable for RPA. A bot repeats the same clicks and keystrokes in the same order, so it works best when the rules, the input layout and the screens stay the same from one case to the next. MuleSoft’s documentation, quoted above, says "You can only automate a process if it always runs predictably, that is, if it is stable."',
            },
            {
              type: 'p',
              text: 'The accurate version is the opposite: RPA is not suitable for processes that are inconsistent, where the rules change from case to case, the input arrives in many layouts or the screens are redesigned often. So if you are asked whether RPA is not suitable for processes that are consistent, the answer is no. And if someone tells you that RPA is not suitable for processes that are consistent, ask what they mean: a consistent task can still be a poor investment if it is rare (factor 1) or has an API that does the job better (gate 1), but consistency itself is never the reason to rule a task out.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How to score and prioritize RPA candidates',
      blocks: [
        {
          type: 'p',
          text: 'An RPA process assessment does not need software. A sheet with one row per task, the three gates and the seven factors is enough for a first pass. The point is to compare tasks on the same terms, not to produce a precise number.',
        },
      ],
      subsections: [
        {
          heading: 'A simple scoring sheet for an RPA feasibility assessment',
          blocks: [
            {
              type: 'p',
              text: 'Mark each gate pass or fail. Score the seven factors 1, 2 or 3, for a total out of 21. Break ties on the cost of a mistake: the safer task goes first.',
            },
            {
              type: 'table',
              caption: 'Scoring sheet: one row per factor, 1 = poor fit, 3 = good fit',
              head: ['Factor', 'Scores 1', 'Scores 2', 'Scores 3'],
              rows: [
                ['Volume and frequency', 'A few times a month', 'Weekly, or monthly in bulk', 'Daily, or hundreds of items'],
                ['Clear rules', '"It depends" on most cases', 'Rules with some judgment', 'Every step can be written down'],
                ['Structured, digital input', 'Scans, free text, varied PDFs', 'Mostly structured, some cleanup', 'Spreadsheets, forms, fixed fields'],
                ['Exception rate', 'Many cases need a person', 'Some cases need a person', 'Few cases need a person'],
                ['Screen stability', 'Screens change often', 'Occasional updates', 'Rarely changes'],
                ['Applications and screens', 'Five or more applications', 'Three or four', 'One or two'],
                ['Cost of a mistake', 'Money, filings or customers affected', 'Visible but fixable', 'Internal and easy to spot'],
              ],
            },
            {
              type: 'p',
              text: 'This is a ranking aid, not a forecast. Vendor tools work the same way. UiPath’s Automation Hub, for example, rates an idea’s ease of implementation "Easy" if the result is between 65% and 100%, "Medium" between 35% and 65% and "Difficult" below 35%. MuleSoft lets you set each criterion to between 2 and 5 levels, where "The higher the level, the better the rating for the process automation’s feasibility respectively benefits." Whichever scale you use, the same person should score every task, ideally with the person who does the work.',
            },
          ],
        },
        {
          heading: 'Worked example: four candidates at a freight forwarder',
          blocks: [
            {
              type: 'callout',
              title: 'Illustrative example, not a client case',
              text: 'A 50-person freight forwarder runs an older Windows freight system with no API and no import for rates. Staff work from carrier websites, spreadsheets and supplier PDFs. Four tasks are proposed for a bot. Every name, number and score below is illustrative.',
            },
            {
              type: 'table',
              caption: 'Gates, scores (1 to 3) and totals out of 21 for the four candidates',
              head: ['Candidate', 'Gates', 'Vol.', 'Rules', 'Input', 'Exc.', 'Stable', 'Apps', 'Mistake', 'Total'],
              rows: [
                ['A. Monthly carrier rate sheets keyed into the freight system', 'Pass', '2', '3', '3', '3', '3', '3', '2', '**19**'],
                ['B. Container status look-ups on four carrier sites', 'Partly: two carriers offer an API, one forbids bots', '3', '3', '3', '2', '1', '1', '2', '**15**'],
                ['C. Customs data from supplier invoice PDFs (email, PDF viewer, customs filing app)', 'Pass', '3', '2', '1', '1', '3', '2', '1', '**13**'],
                ['D. Approving customer credit limits', 'Pass', '1', '1', '2', '1', '3', '2', '1', '**11**'],
              ],
            },
            {
              type: 'list',
              items: [
                '**A builds first.** Structured spreadsheets, one stable desktop system, few exceptions. A person checks a sample of rates after each run, because a wrong rate would show on a quote. It can start as an attended bot.',
                '**B splits.** The two carriers with tracking APIs are integrated, not botted. The carrier whose terms forbid bots stays manual. The last carrier’s site could take a bot later, but its pages are redesigned often, so it waits behind A.',
                '**C needs a reading step.** The PDFs vary by supplier and a wrong customs value has a real cost. AI reads the invoice, a person checks each value, and only then does a bot enter it. Build after A has proven out.',
                '**D is not RPA.** Every case is a judgment call. The better project is putting the customer’s payment history and exposure in front of the person who decides.',
              ],
            },
            {
              type: 'p',
              text: 'If you run a logistics business, our page on [AI logistics automation](/products/industry-specific-ai-automation/ai-logistics-automation) covers the wider picture beyond bots.',
            },
          ],
        },
        {
          heading: 'Score against hours: what to build first',
          blocks: [
            {
              type: 'p',
              text: 'A high score says a bot can do the task well; it does not say the task is worth doing. Put each candidate on two axes: its score, and the hours people spend on it each month. Build first where both are high. The biggest process is not always the best first bot, as candidate C shows.',
            },
            {
              type: 'figure',
              src: `${IMG}/matrix-1920.webp`,
              srcSet: srcSet('matrix'),
              alt: 'Score against hours, illustrative example: candidate A scores 19 of 21 at about 16 hours a month and sits in the build first quadrant. B scores 15 at about 20 hours and C scores 13 at about 30 hours; both sit in the change the route or the input first quadrant. D scores 11 at about 6 hours and sits in leave with people.',
              width: 1920,
              height: 2316,
            },
          ],
        },
      ],
    },
    {
      heading: 'Estimate the return per candidate',
      blocks: [
        {
          type: 'p',
          text: 'Once a task scores well, an RPA ROI assessment asks whether the hours saved outweigh what the bot costs to build and keep running. The method is the same as for any automation, set out in [how to calculate automation ROI](/blog/workflow-automation-roi). What differs for RPA is the cost side, which has lines a workflow tool does not:',
        },
        {
          type: 'list',
          items: [
            '**The license.** Per user, per bot or per run, depending on the platform. Check the vendor’s current pricing page, because plans change.',
            '**A machine** for unattended runs, physical or virtual, that is free of signed-in users while the bot runs.',
            '**Fixes after screen changes.** Every application or portal update can break a step. Budget time for it every year, not just once.',
            '**Time on exceptions.** The cases the bot sends to a person still take that person’s time.',
            '**The build itself**, spread over the years you expect the bot to run.',
          ],
        },
        {
          type: 'callout',
          title: 'Illustrative arithmetic for candidate A (your figures go here)',
          text: 'Say keying the rate sheets takes 16 hours a month, about 192 hours a year. After the bot, a person spends about 2 hours a month checking a sample and handling rejected rows, about 24 hours a year. That frees about 168 hours a year. Multiply by your own loaded hourly cost, then set it against the license, the build, a machine if it runs unattended, and the hours you expect to spend on fixes. If the answer is close, the task is not ready.',
        },
      ],
    },
    {
      heading: 'What happens after you pick a candidate',
      blocks: [
        {
          type: 'p',
          text: 'Picking the task is the start of the build, not the end of the assessment. Before anyone builds:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Record the task with the person who does it**, step by step, including the odd cases and what they do when something looks wrong.',
            '**Collect 20 to 30 real past items** as a test set, including the awkward ones. They become the bot’s acceptance test.',
            '**Agree the exception route and its owner**: where a case goes when the bot stops, and who clears it.',
            '**Decide attended or unattended**, and where the bot will run.',
          ],
        },
        {
          type: 'p',
          text: 'From there the work moves into design, build, testing and monitoring. Our [RPA consulting and implementation](/services/robotic-process-automation) page sets out each stage, with what we do, what you provide and what you get. For the general method that applies to any automation, see [how to automate a business process](/blog/how-to-automate-a-business-process).',
        },
      ],
    },
    {
      heading: 'Where to go next',
      blocks: [
        {
          type: 'list',
          items: [
            'Want a second opinion on your list? We can [assess your RPA opportunities](/services/robotic-process-automation) task by task and tell you which to bot, which to integrate and which to leave with people.',
            'Ready to build? Our [custom RPA development](/services/robotic-process-automation) covers consulting, development, implementation and managed support, so bots are monitored and fixed when screens change.',
            'If the bigger problem is the process rather than one task, see our [business process automation services](/services/business-process-automation) or our wider [AI process automation services](/services/ai-automation).',
            'Not sure where to start? A [free automation audit](/free-automation-audit) maps one workflow and shows where the time goes.',
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What processes are suitable for RPA?',
      answer:
        'Rule-based screen work done from structured digital input, in systems with no usable API or import, on screens that rarely change, often enough to repay the build. Typical examples are keying spreadsheet data into an older desktop system, downloading reports from a portal and making bulk record changes one screen at a time.',
    },
    {
      question: 'How do you identify processes for RPA?',
      answer:
        'List the screen tasks people repeat each week. Remove any that have an API or import, any on sites whose terms forbid bots, and any where a major change is coming. Score the rest from 1 to 3 on volume, clear rules, structured input, exception rate, screen stability, number of applications and the cost of a mistake, then compare the scores with the hours each task takes.',
    },
    {
      question: 'What is an RPA feasibility assessment?',
      answer:
        'A check on whether a bot can do a task reliably: whether an API exists, whether the terms allow automated access, how stable the screens are, how structured the input is and how many cases end up as exceptions. It is separate from the value question, which asks whether the hours saved are worth the cost.',
    },
    {
      question: 'Which processes should not be automated with RPA?',
      answer:
        'Tasks where an API or import exists, sites whose terms forbid automated access, work that needs a judgment call on each case, rare tasks, processes about to change, and tasks fed by varied documents or free text unless an AI reading step and a person checking it come first.',
    },
    {
      question: 'Is it true that RPA is not suitable for processes that are consistent?',
      answer:
        'No. The statement that RPA is not suitable for processes that are consistent is false. Consistent, rule-based work on stable screens is what RPA does best. RPA is a poor fit for inconsistent processes: changing rules, varied input layouts, frequent screen changes or a judgment call on each case.',
    },
    {
      question: 'Should I use RPA or an API integration?',
      answer:
        'Use the API whenever it covers the operation you need, because it is faster and does not break when a screen changes. Use RPA for the operations the API does not expose, or where there is no API at all. Many tasks end up as a mix of both.',
    },
    {
      question: 'How many exceptions are too many for RPA?',
      answer:
        'There is no published threshold. The test is practical: if people would still handle a large share of cases by hand, the saving shrinks and the bot adds a hand-off. Run 20 to 30 real past items through the rules on paper and count how many a bot could not finish.',
    },
    {
      question: 'Is RPA worth it for a single task?',
      answer:
        'It can be, if the task passes the gates, scores well and takes enough hours each month. A small business often starts with one attended bot on one older desktop system. If the answer depends on optimistic numbers, keep the task manual for now.',
    },
    {
      question: 'How do you prioritize RPA candidates?',
      answer:
        'Score each task on the same factors, then compare the score with the hours people spend on it each month. Start with the task that is high on both, not the biggest process. Break ties on the cost of a mistake, so the safer task goes first.',
    },
  ],
  related: [
    { href: '/services/robotic-process-automation', label: 'Robotic process automation services' },
    { href: '/blog/bpa-vs-rpa-vs-workflow-automation', label: 'BPA vs RPA vs workflow automation' },
    { href: '/solutions/business-process-automation', label: 'Business process automation' },
    { href: '/blog/workflow-automation-roi', label: 'Workflow automation ROI' },
    { href: '/blog/how-to-automate-a-business-process', label: 'How to automate a business process' },
    { href: '/free-automation-audit', label: 'Free automation audit' },
  ],
  sources: [
    { label: 'Microsoft Learn: Introduction to robotic process automation (training)', url: 'https://learn.microsoft.com/en-us/training/modules/robotic-process-automation/1-introduction', checked: '2026-12-12' },
    { label: 'Microsoft Learn: Introduction to desktop flows', url: 'https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction', checked: '2026-12-12' },
    { label: 'UiPath Automation Hub: Detailed assessment algorithm', url: 'https://docs.uipath.com/automation-hub/automation-cloud/latest/user-guide/information-about-the-detailed-assessment-algorithm', checked: '2026-12-12' },
    { label: 'UiPath Orchestrator: Business exception vs application exception', url: 'https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/business-exception-vs-application-exception', checked: '2026-12-12' },
    { label: 'MuleSoft RPA Manager: Considering which processes to automate', url: 'https://docs.mulesoft.com/rpa-manager/processevaluation-consider', checked: '2026-12-12' },
    { label: 'MuleSoft RPA Manager: Configuring process evaluations', url: 'https://docs.mulesoft.com/rpa-manager/processevaluation-configure', checked: '2026-12-12' },
    { label: 'SS&C Blue Prism: About the Process Assessment Tool', url: 'https://documentation.blueprism.com/pat/en-us/pat-about.htm', checked: '2026-12-12' },
    { label: 'Automation Anywhere: Discovering what to automate with RPA', url: 'https://www.automationanywhere.com/company/blog/rpa-thought-leadership/discovering-what-to-automate-with-rpa', checked: '2026-12-12' },
    { label: 'LinkedIn User Agreement (section 8.2)', url: 'https://www.linkedin.com/legal/user-agreement', checked: '2026-12-12' },
  ],
};
