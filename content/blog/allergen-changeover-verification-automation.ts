// content/blog/allergen-changeover-verification-automation.ts
// Research, keyword evidence, competitor notes, overlap check and sources:
// content/seo-content/blog-allergen-changeover-verification-automation-seo/README.md
// Images: hand-written SVG in public/images/blog/allergen-changeover-verification-automation/. No ogImage yet, so the site's default
// share image is used; scripts/content-images/pages/blog-allergen-changeover-verification-automation.mjs renders og.webp.
// Primary keyword: "allergen changeover" (Google US autocomplete, with "allergen changeover procedure"). "allergen changeover
// automation" returns nothing there. No volume, difficulty or CPC was available; none is stated.
// Angle: one record that ties the previous run, the next run, the cleaning evidence and the release decision together, and what happens
// to it when the schedule changes or a check fails.
// Boundaries: manufacturing-production-rescheduling-automation owns when to make what, manufacturing-nonconformance-capa-automation owns
// investigations and CAPA. Not a labeling, HACCP or general allergen program guide.
// Legal wording: 21 CFR 117 is regulation. FDA Chapter 11 is a DRAFT and Appendix 10 is seafood HACCP guidance; both are nonbinding.
// Part 117 does not require validation of allergen controls (117.160(c)). FDA does not require a swab at every changeover. Keep these
// distinctions when editing.
// Scenario companies and results are fictional and labeled. No cleaning times, temperatures or concentrations. No links in FAQ answers.
import type { BlogArticle } from './types';

const FDA_CH11 = 'https://www.fda.gov/media/172318/download';
const FDA_APP10 = 'https://www.fda.gov/media/129671/download';
const FDA_ALLERGIES = 'https://www.fda.gov/food/food-labeling-nutrition/food-allergies';
const CFR = 'https://www.law.cornell.edu/cfr/text/21';
const FDE = 'https://www.fooddrinkeurope.eu/wp-content/uploads/2022/04/FoodDrinkEuropes-Guidance-on-Food-Allergen-Management-for-Food-Manufacturers-2022.pdf';
const RECALLS = 'https://pubmed.ncbi.nlm.nih.gov/36940660/';
const HOOK = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7711776/';

const IMG = '/images/blog/allergen-changeover-verification-automation';

export const allergenChangeoverVerificationAutomation: BlogArticle = {
  slug: 'allergen-changeover-verification-automation',
  title: 'Allergen Changeover Automation Guide | Clickmasters',
  metaDescription:
    'Allergen changeover automation links schedules, cleaning, checks and QA release. An 11-stage workflow with failed-check handling, examples and FDA notes.',
  keywords:
    'allergen changeover, allergen changeover procedure, allergen changeover automation, allergen cleaning verification, allergen cleaning validation, allergen cleaning procedure, allergen cross-contact prevention, allergen control program, allergen control in food manufacturing, pre-operational inspection',
  banner: {
    src: `${IMG}/banner.svg`,
    alt: 'A fully ticked cleaning checklist, the three problems a review finds behind it, and a changeover record that keeps the line on hold',
    width: 1280,
    height: 420,
  },
  h1: 'Allergen Changeover Automation: Cleaning Verification Before Restart',
  excerpt:
    'A signed cleaning checklist does not show that a line is ready. An 11-stage allergen changeover workflow: product profiles, approved procedures, verification evidence, failed checks and QA release.',
  category: 'Business Process Automation',
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
  readMinutes: 18,
  intro: [
    'The cleaning checklist for Line 2 is signed, and every box is ticked. Then a supervisor looks closer. The planner changed the next product at noon, so the crew cleaned for a different changeover. One swab has no result. A roll of labels from the last run is still on the machine. Operators are waiting, and someone asks, "Can we start?"',
    'The checklist shows that cleaning took place. The restart depends on a harder question: **did this cleaning meet the approved criteria for this changeover?** The answer is spread across the schedule, the recipe, the cleaning procedure and the test results.',
    'This guide shows how to connect them, from the end of one run to an authorized start of the next. It supports your food safety plan and does not replace it. Software can show that evidence is missing. It cannot declare a line safe.',
  ],
  keyTakeaways: [
    '**Cleaned is not released.** Keep "cleaning complete", "verified" and "released" as separate statuses.',
    '**Tie each record to two runs.** If the previous or next run changes, the changeover must be assessed again.',
    '**Hold by default.** Missing data or a failed connection keeps the line stopped.',
    '**Match the test to the question.** ATP and general protein tests do not identify a specific allergen.',
    '**A qualified person releases the line.** Neither rules nor AI approve a restart.',
  ],
  sections: [
    {
      heading: 'What is an allergen changeover?',
      blocks: [
        {
          type: 'p',
          text: `An allergen changeover is the work that prepares a shared production line when the next product has a different allergen profile from the last one. The profile is the set of food allergen sources "present or absent in a food" ([FDA draft Chapter 11](${FDA_CH11})). The aim is to prevent **allergen cross-contact**, which is the unintentional incorporation of an allergen into a food.`,
        },
        {
          type: 'p',
          text: `US law names nine major food allergens: milk, eggs, fish, crustacean shellfish, tree nuts, peanuts, wheat, soybeans and sesame ([FDA](${FDA_ALLERGIES})). Washing equipment is only part of the job. A changeover also covers open ingredients, scoops and dust, rework from earlier runs, and old labels and packaging.`,
        },
        {
          type: 'p',
          text: 'The form of the allergen matters as well:',
        },
        {
          type: 'list',
          items: [
            '**Milk to no milk.** Liquid residue may be cleaned in place, where nobody can see inside the pipe.',
            '**Peanut to no peanut.** A fragment in a corner can be missed by a swab taken somewhere else.',
            `**Wheat to gluten-free.** Flour dust settles away from the line. The gluten-free claim also has its own limit, below 20 ppm ([21 CFR 101.91](${CFR}/101.91)). That is not a general allergen limit.`,
          ],
        },
        {
          type: 'p',
          text: `In fact, FDA has not set an amount of a major allergen that may be present without being declared ([FDA draft Chapter 11](${FDA_CH11})). No federal number can serve as your pass mark. Your food safety team has to define and justify the criteria.`,
        },
      ],
    },
    {
      heading: 'Why scheduling alone cannot prevent cross-contact',
      blocks: [
        {
          type: 'p',
          text: 'Good sequencing helps. FDA’s draft guidance suggests running foods with the fewest allergens first and grouping products with the same profile. One of its worked examples shows both the value and the weakness of this approach.',
        },
        {
          type: 'p',
          text: `A dessert maker runs sorbet, then ice cream, then custard, then custard with almonds. Each product contains the allergens of the one before it, so general cleaning is judged adequate between them. The allergen clean comes after the almond custard. **If that order changes, an allergen clean is needed whenever the previous product has an allergen that the next one lacks** ([FDA draft Chapter 11](${FDA_CH11})).`,
        },
        {
          type: 'p',
          text: 'So the cleaning decision depends on the sequence, and one rush order can undo it. In another example from the same guidance, the root cause was that "a complete clean was not conducted during an out-of-sequence changeover". A schedule also cannot see a substituted ingredient or added rework. [Production rescheduling](/blog/manufacturing-production-rescheduling-automation) decides what runs next. The changeover workflow must then ask whether the cleaning still fits.',
        },
      ],
    },
    {
      heading: 'Cleaning, monitoring, verification and validation',
      blocks: [
        {
          type: 'table',
          caption: 'Four activities and what each one shows',
          head: ['Activity', 'Question it answers', 'Example', 'What it does not show'],
          rows: [
            ['Cleaning', 'Was residue removed?', 'Disassemble, wash, rinse or vacuum under the approved procedure', 'That anyone checked the result'],
            ['Monitoring', 'Is the control being carried out as planned?', 'A supervisor observes the steps, or a system records a clean-in-place (CIP) cycle', 'That the procedure works for this allergen'],
            ['Verification', 'Was the control carried out correctly, and consistently over time?', 'Inspection, swabs and record review', 'That the procedure was suitable in the first place'],
            ['Validation', 'Can this procedure control the hazard at all?', 'A study of the hardest product and equipment to clean, with a suitable allergen test', 'That today’s crew followed it'],
          ],
        },
        {
          type: 'p',
          text: 'One activity can play two roles. FDA’s draft guidance says a visual check may be used for monitoring or for verification. Record which role it has in your plan, so that nobody counts it twice.',
        },
      ],
      subsections: [
        {
          heading: 'What is required, and by whom',
          blocks: [
            {
              type: 'list',
              items: [
                `**Federal regulation.** Facilities covered by the preventive controls rule need written allergen controls that prevent cross-contact and ensure correct labels ([21 CFR 117.135](${CFR}/117.135)). The rule does **not** require those controls to be validated ([21 CFR 117.160](${CFR}/117.160)).`,
                `**FDA guidance.** It is nonbinding, and Chapter 11 is still a draft. It describes allergen-specific testing as a periodic activity, not as a requirement at every changeover. FDA’s seafood guidance goes further and recommends basing allergen cleaning on validation studies ([FDA Appendix 10](${FDA_APP10})).`,
                `**Industry guidance.** FoodDrinkEurope treats documented, validated cleaning as essential ([FoodDrinkEurope, 2022](${FDE})). It is written for European manufacturers and is not US law.`,
                '**Customers and certification schemes.** They may expect validation or specific tests. Check the current code and specifications.',
                '**Your own plan.** Your preventive controls qualified individual (PCQI) prepares or oversees the plan that sets what your facility does.',
              ],
            },
            {
              type: 'p',
              text: `Other rules can apply to certain small businesses, seafood ([21 CFR 117.5](${CFR}/117.5)) and USDA-inspected plants. Confirm which ones cover you.`,
            },
          ],
        },
      ],
    },
    {
      heading: 'The allergen changeover procedure in 11 stages',
      blocks: [
        {
          type: 'figure',
          src: `${IMG}/workflow.svg`,
          mobile: { src: `${IMG}/workflow-mobile.svg`, width: 400, height: 2866 },
          alt: 'Allergen changeover workflow: twelve steps from the previous product to restart, with a separate path for failed checks. 1 Previous product and allergen profile; if it is missing or outdated, hold and ask QA. 2 Next product and allergen profile; if the schedule or recipe changes, reassess. 3 Changeover risk assessment, decided by QA; without an approved rule for this pair, QA decides first. 4 Approved cleaning procedure; an expired or wrong version must not be used. 5 Sanitation task execution by the sanitation team; a skipped step is reported. 6 Parameter capture; a missing or out-of-range value is flagged and never filled in. 7 Pre-operational inspection; residue or old packaging fails the check. 8 Verification evidence; the wrong test, lot or location is not accepted. 9 Pass or fail decision by QA; a pass goes to step 11 and a fail goes to step 10. 10 Corrective action, with restart blocked: failed check, record deviation, corrective cleaning or investigation, reassessment, then authorized review. 11 Authorized quality review by a named reviewer; without a recorded release, the line stays on hold. 12 Production restart. Any schedule, recipe or line change returns to step 1.',
          width: 960,
          height: 3154,
          caption: 'What happens on the line, in 12 steps. The red panel is the path for a failed check. The stages below explain how to run it, so their numbers differ.',
        },
      ],
      subsections: [
        {
          heading: 'Stage 1: identify the previous and next products',
          blocks: [
            {
              type: 'p',
              text: 'Start with two production runs, not two product names. For each run, the workflow pulls the recipe version, allergen profile, line, rework and substituted ingredients. The previous run must show what was **actually used**, because the batch record can differ from the planned recipe. If a profile is missing or out of date, the workflow stops and asks QA.',
            },
          ],
        },
        {
          heading: 'Stage 2: assess the changeover requirements',
          blocks: [
            {
              type: 'p',
              text: 'Compare the two profiles. Which allergens are in the previous product but not in the next one? Those are the carry-over concerns.',
            },
            {
              type: 'table',
              caption: 'Example profile comparison (fictional)',
              head: ['Previous run', 'Next run', 'Carry-over concern', 'Workflow response'],
              rows: [
                ['Wheat, milk, egg', 'Wheat, milk', 'Egg', 'Apply the approved rule for egg on this line'],
                ['Wheat, milk', 'Wheat, milk, egg', 'None from the previous recipe', 'Apply the approved rule. Labels and rework still need checks'],
                ['Peanut, milk', 'Milk, with an unconfirmed flavoring', 'Peanut, and an incomplete profile', 'Hold until QA confirms the ingredient'],
              ],
            },
            {
              type: 'p',
              text: 'The comparison only finds the right rule. QA writes that rule, based on the equipment, the form of the allergen and the cleaning method. If no approved rule exists for the pair, a qualified person decides.',
            },
          ],
        },
        {
          heading: 'Stage 3: create the changeover work order',
          blocks: [
            {
              type: 'p',
              text: 'One work order holds both run numbers, the line, the allergens of concern, the procedure version, the required checks, the owners and the status. **Because it names both runs, it cannot be reused for another pair.**',
            },
          ],
        },
        {
          heading: 'Stage 4: schedule and coordinate sanitation',
          blocks: [
            {
              type: 'p',
              text: 'The workflow reserves the cleaning window and confirms that the crew, tools and test kits are available. It can also check that each person’s [training](/blog/employee-training-compliance-automation) is current. If the schedule, recipe or line changes, the changeover returns to stage 1, even when cleaning has already begun.',
            },
          ],
        },
        {
          heading: 'Stage 5: guide the approved cleaning procedure',
          blocks: [
            {
              type: 'p',
              text: 'The crew sees only the current approved procedure for this line and changeover. It names the disassembly points, tools, order of steps and hard-to-clean areas. Agents, concentrations, temperatures and times come from **your** procedure, never from a software template or an article.',
            },
            {
              type: 'p',
              text: `Method matters. Cleaning designed for microbes may not be adequate for allergens, and FDA’s seafood guidance advises against compressed air ([FDA Appendix 10](${FDA_APP10})), which can spread residue to clean areas. If a step cannot be done as written, the crew reports it and does not improvise.`,
            },
          ],
        },
        {
          heading: 'Stage 6: capture cleaning parameters',
          blocks: [
            {
              type: 'p',
              text: 'Values can come from digital forms, CIP systems or sensors. Each one needs a time, a unit and a source, and is compared with the approved range. A missing or out-of-range value is flagged. It is never estimated or copied from the last run. Include the instrument’s [calibration status](/blog/equipment-calibration-management-automation) in the check.',
            },
          ],
        },
        {
          heading: 'Stage 7: perform the pre-operational inspection',
          blocks: [
            {
              type: 'p',
              text: `Timing is the detail most checklists miss. FDA’s seafood guidance describes visual checks while the equipment is **still disassembled** ([FDA Appendix 10](${FDA_APP10})). Once a filler is closed, its gaskets and valves are out of sight. Make the inspection a gate before reassembly, done by a trained person who did not do the cleaning where possible.`,
            },
            {
              type: 'p',
              text: '**Visibly clean does not mean allergen-free.** It means that no residue was seen in the places someone looked.',
            },
            {
              type: 'p',
              text: `Then clear the line: remove old labels, packaging, ingredients and rework, and confirm the labels for the next run. This step deserves as much attention as the swab. FDA researchers studied food recalls from fiscal years 2013 to 2019. The wrong label or the wrong package caused 25.3% of major allergen recalls with a known root cause ([Sharma and others, 2023](${RECALLS})).`,
            },
          ],
        },
        {
          heading: 'Stage 8: collect verification evidence',
          blocks: [
            {
              type: 'p',
              text: 'Your procedure states which evidence is needed, from where and how often. The workflow requests it and checks that each result belongs to this changeover, sampling point and test lot.',
            },
            {
              type: 'table',
              caption: 'Evidence types and their limits',
              head: ['Evidence', 'What it can tell you', 'What it cannot tell you'],
              rows: [
                ['Visual inspection', 'Whether residue is visible at the points checked', 'Whether invisible residue remains'],
                ['ATP swab', 'Whether organic residue may remain on that spot', 'Which allergen is present, or that none is'],
                ['General protein swab', 'Whether protein may remain on that spot', 'Which protein it is'],
                ['Allergen-specific swab', 'Whether the target allergen was detected there, down to the test’s limit', 'The condition of other spots, or other allergens'],
                ['Rinse water or flush material test', 'What was carried out of closed equipment', 'Residue that did not dissolve or move'],
                ['First product test', 'Whether the sample contains the allergen', 'Uneven contamination elsewhere in the batch'],
                ['Cleaning parameters', 'Whether the cycle ran as specified', 'That every surface was reached'],
              ],
            },
            {
              type: 'p',
              text: `ATP causes the most confusion. FDA’s draft guidance calls it "non-specific" and notes that it may not be sensitive enough for a particular allergenic protein ([FDA draft Chapter 11](${FDA_CH11})). The seafood guidance does not recommend ATP swabs **alone**. They can still help when your own validation work supports them.`,
            },
            {
              type: 'p',
              text: `Allergen strips have a less familiar weakness. In some designs, a very **large** amount of allergen can overload the strip and weaken the test line, which may look like a negative. This is called the hook effect ([research on lateral flow tests](${HOOK})). Inspect before you swab, never swab visible residue and call the result a pass, and ask the kit maker how overload appears. Also confirm that the kit works with your food, surfaces and cleaning chemicals.`,
            },
          ],
        },
        {
          heading: 'Stage 9: handle failed verification',
          blocks: [
            {
              type: 'p',
              text: 'On paper, it is easy to wipe the spot, swab again and record only the pass. A controlled workflow does this instead:',
            },
            {
              type: 'list',
              ordered: true,
              items: [
                '**Block the restart.** The status becomes "on hold", and nobody on the line can clear it.',
                '**Record the deviation.** Keep the original result, location, time, test lot and name.',
                '**Notify and route.** QA leads. Sanitation, maintenance or the PCQI join as your procedure says.',
                '**Correct or investigate.** Follow the approved procedure, which may mean more disassembly and a full reclean.',
                '**Reassess.** Repeat the inspection and the same test at the failed point, plus any others QA names.',
                '**Review.** An authorized person decides with both the failed and the later results in view.',
              ],
            },
            {
              type: 'p',
              text: `QA then answers three questions. **Is this a correction or a corrective action?** A correction fixes the immediate problem in time. A corrective action also reduces the chance of a repeat when necessary, evaluates affected food and keeps unsafe food out of commerce ([21 CFR 117.150](${CFR}/117.150)). In FDA’s draft examples, fully rerunning a CIP cycle that missed its temperature is a correction. An allergen found by a test kit on a cleaned surface leads to corrective action.`,
            },
            {
              type: 'p',
              text: '**Which lots are affected?** FDA’s draft guidance recommends considering all lots made "from cleanup to cleanup". That is easy to answer when every changeover is linked to its runs, and slow when it is not.',
            },
            {
              type: 'p',
              text: `**Did people miss a step, or did the procedure fail?** Retraining suits the first case. It does nothing for the second. If a control proves ineffective, the relevant part of the food safety plan must be reanalyzed ([21 CFR 117.170](${CFR}/117.170)). Send repeated or unexplained failures to your [nonconformance and CAPA workflow](/blog/manufacturing-nonconformance-capa-automation).`,
            },
          ],
        },
        {
          heading: 'Stage 10: quality review and release',
          blocks: [
            {
              type: 'p',
              text: 'The workflow confirms that the record is complete. **Complete does not mean safe**, so the reviewer still judges the evidence. Name the people who may release a line, and a deputy for each shift. Use statuses that cannot be confused:',
            },
            {
              type: 'table',
              caption: 'Example changeover statuses',
              head: ['Status', 'Meaning', 'Can the line start?'],
              rows: [
                ['Cleaning complete', 'The crew has finished its steps', 'No'],
                ['Awaiting verification', 'Inspection or test results are outstanding', 'No'],
                ['Failed: on hold', 'A check failed, or evidence is missing', 'No'],
                ['Ready for review', 'The record is complete', 'No'],
                ['Released', 'A named person approved this pair of runs', 'Yes, for the named next run only'],
                ['Void: reassess', 'The schedule, recipe or line changed', 'No'],
              ],
            },
            {
              type: 'p',
              text: `The hold before restart is a control that your own program sets. Federal review deadlines are slower: a PCQI must review monitoring and corrective action records, or oversee that review, generally within seven working days ([21 CFR 117.165](${CFR}/117.165)). By then, the next run may already have shipped.`,
            },
          ],
        },
        {
          heading: 'Stage 11: retain records and improve',
          blocks: [
            {
              type: 'p',
              text: `Required records must hold actual values and observations, be made at the time of the activity, and show who did it and when ([21 CFR 117.305](${CFR}/117.305)). They must generally be kept for at least two years ([21 CFR 117.315](${CFR}/117.315)). Link each changeover to the lot codes on both sides, then look for patterns. If the same gasket fails three times, you need a better procedure or a different part, not another reminder.`,
            },
          ],
        },
      ],
    },
    {
      heading: 'Four allergen changeover examples',
      blocks: [
        {
          type: 'callout',
          title: 'These scenarios are hypothetical',
          text: 'They show how the workflow behaves. They are not Clickmasters customers, projects or results, and they are not cleaning instructions.',
        },
      ],
      subsections: [
        {
          heading: 'Scenario A: dairy to non-dairy in a bakery',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** a dairy-free roll follows a butter roll on the same mixer and divider.',
                '**Data:** both recipe versions and profiles, the equipment list and the staged labels.',
                '**Workflow:** flags milk and selects the approved dairy cleaning procedure.',
                '**People:** planner, sanitation crew, inspector and QA reviewer.',
                '**Evidence:** completed steps, inspection findings, milk-specific swabs and label clearance.',
                '**Decision:** the inspector finds dough under the divider guard. The check fails, and the area is cleaned and inspected again.',
                '**Disposition:** QA releases the line. The record keeps the first finding as well as the second.',
              ],
            },
          ],
        },
        {
          heading: 'Scenario B: peanut to a product without peanut',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** a plain chocolate bar follows a peanut cluster.',
                '**Data:** the batch record, the form of the peanut (pieces and paste) and rework held near the line.',
                '**Workflow:** opens the peanut work order and blocks the peanut rework from the next run.',
                '**People:** sanitation crew, maintenance technician, QA technician and QA manager.',
                '**Evidence:** photos of the opened equipment, a visual check for pieces and peanut-specific results.',
                '**Decision:** is a negative swab enough? QA says no, because pieces can sit between swab points. The opened equipment must also pass inspection.',
                '**Disposition:** released after both pass. The rework is tagged for suitable peanut products only.',
              ],
            },
          ],
        },
        {
          heading: 'Scenario C: a last-minute schedule change',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** a rush order moves a dairy-free bar ahead of a milk chocolate bar. The line was just cleaned for the milk product.',
                '**Data:** the new next run, its profile and the cleaning already done.',
                '**Workflow:** the work order becomes "void: reassess". It stays in history but **cannot release the new pair**.',
                '**People:** planner, sanitation lead and QA.',
                '**Evidence:** a new comparison that flags milk, and a new work order.',
                '**Decision:** can the earlier cleaning count? QA finds that two disassembly steps in the dairy-free procedure were not done.',
                '**Disposition:** the full procedure is carried out, and the planner sees the real restart time at once.',
              ],
            },
          ],
        },
        {
          heading: 'Scenario D: a failed verification result',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** an egg-specific swab is positive at a filler valve after a custard run. The next product has no egg.',
                '**Data:** the result, location, test lot, cleaning record and recent results for that valve.',
                '**Workflow:** blocks the restart, opens a deviation and notifies QA, sanitation and maintenance.',
                '**People:** QA manager, PCQI, maintenance technician and sanitation crew.',
                '**Evidence:** the original positive, an inspection of the opened valve, the reclean record and new swabs.',
                '**Decision:** why did it fail? The crew followed the procedure, but it never told them to remove one gasket. Retraining would not have helped.',
                '**Disposition:** the line is released after the valve passes and QA reviews the record. The procedure is revised, and the PCQI evaluates earlier lots separately.',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'What to automate and what people must control',
      blocks: [
        {
          type: 'table',
          caption: 'Automation, AI assistance and human control',
          head: ['Automate with rules', 'AI can assist, with review', 'Qualified people decide'],
          rows: [
            ['Compare allergen profiles', 'Read allergen statements in supplier documents', 'Hazard analysis and changeover rules'],
            ['Create and assign work orders', 'Summarize a long changeover record', 'Cleaning procedures and acceptance criteria'],
            ['Flag missing or out-of-range values', 'Group similar past deviations', 'Correction or corrective action'],
            ['Keep the line on hold', 'Draft a deviation description', 'Release and product disposition'],
          ],
        },
        {
          type: 'p',
          text: 'Supplier documents need care, because one missed "contains" line changes the whole assessment. Have a person confirm each value, and [measure extraction accuracy](/blog/document-extraction-accuracy) before you rely on it. **AI must never declare a line safe or authorize a restart.**',
        },
      ],
    },
    {
      heading: 'Architecture: the systems behind a changeover',
      blocks: [
        {
          type: 'table',
          caption: 'A typical split of data ownership. Yours may differ.',
          head: ['System', 'Gives the workflow'],
          rows: [
            ['ERP and scheduling', 'Previous run, next run and any change to them'],
            ['Recipe and ingredient database', 'Recipe versions and allergen profiles'],
            ['MES or batch records', 'Ingredients actually used, rework and lot codes'],
            ['Sanitation management and CIP', 'Steps completed and cycle values'],
            ['Document management', 'The current approved procedure'],
            ['LIMS or test records', 'Samples and results'],
            ['QMS', 'Deviations and CAPA status'],
          ],
        },
        {
          type: 'p',
          text: 'Each fact has one owner. The workflow reads from these systems and stores the changeover record and its decisions. Link by run number, recipe version, line and sample ID. A product name is not enough, because a recipe can change while its name stays the same. If a connection fails, the line stays on hold. Our [data and integration services](/services/data-and-integration) cover this work.',
        },
        {
          type: 'p',
          text: 'Check your current software first. Many food safety systems already handle checklists and swab records. A separate workflow makes sense when the gap lies **between** systems, such as a schedule change that never reaches sanitation.',
        },
      ],
    },
    {
      heading: 'Security, governance and audit trail',
      blocks: [
        {
          type: 'list',
          items: [
            '**Access by role.** Crews record work, inspectors record findings, and only named people release a line.',
            '**Locked criteria.** Changing a limit or procedure needs approval, a reason and a new version.',
            '**No quiet edits.** A correction keeps the old value, new value, name, time and reason. Late entries are flagged.',
            '**Controlled ingredient data.** A new supplier or ingredient triggers a review of the changeover rules that depend on it.',
            '**Traceable tests.** Store the kit type, lot, expiry date, location and person with each result.',
            '**Visible overrides.** If your procedure allows one, it needs a named authority and a written reason. Report every use.',
          ],
        },
        {
          type: 'p',
          text: `Electronic records are allowed. Records kept under Part 117 are generally exempt from FDA’s electronic records rule, Part 11, unless another requirement makes it apply ([21 CFR 117.305](${CFR}/117.305)).`,
        },
      ],
    },
    {
      heading: 'KPIs for allergen changeovers',
      blocks: [
        {
          type: 'p',
          text: 'We give no benchmarks, because lines and products differ too much. Compare each type of changeover with its own history.',
        },
        {
          type: 'table',
          caption: 'Measures and their limits',
          head: ['KPI', 'How to calculate it', 'Read it with care'],
          rows: [
            ['Changeover time', 'End of the last run to release', 'Shorter is not automatically better'],
            ['Procedure completion', 'Steps recorded ÷ steps required', 'Shows records, not cleaning quality'],
            ['Verification completion', 'Checks done ÷ checks required', 'Says nothing about the results'],
            ['Failed verification rate', 'Failed checks ÷ checks done', 'A very low rate may mean weak testing'],
            ['Repeat cleaning', 'Changeovers recleaned ÷ all changeovers', 'Split by line and equipment part'],
            ['Missing evidence', 'Missing items ÷ items required', 'Count before the reviewer chases them'],
            ['Restart delay', 'Planned start to actual start', 'Separate waiting from extra cleaning'],
            ['Corrective action closure', 'Opened to verified closed', 'Fast closure without evidence is a warning'],
            ['Repeated failures', 'Failures at a known point ÷ all failures', 'Points to procedure or equipment design'],
          ],
        },
        {
          type: 'p',
          text: 'Never reward speed alone. If time falls while failures or missing evidence rise, people are rushing. [AI reporting automation](/services/ai-reporting-automation) can show these measures side by side.',
        },
      ],
    },
    {
      heading: 'Common allergen changeover mistakes',
      blocks: [
        {
          type: 'list',
          items: [
            '**Using one checklist for every changeover.** Select it by line, allergen and product pair.',
            '**Trusting old recipe or supplier data.** Link each run to its recipe version and current specifications.',
            '**Copying generic cleaning parameters.** Use only the values in your approved procedure.',
            '**Treating an ATP pass as proof of allergen removal.** Write down what each test can and cannot show.',
            '**Inspecting after reassembly.** Look while the hard-to-clean parts are still open.',
            '**Changing the schedule without a new assessment.** Void the old work order automatically.',
            '**Closing a failure with "retrained operator" every time.** Ask whether the procedure itself works.',
            '**Treating a digital checklist as proof.** Check the line as well as the record.',
          ],
        },
      ],
    },
    {
      heading: 'How to implement allergen changeover automation',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Map the current process.** Follow several real changeovers, including one that went wrong. Note who decides, and from what information.',
            '**Standardize records.** Agree on run, recipe, line and procedure identifiers, statuses and required fields.',
            '**Connect the systems.** Start with read-only access to the schedule and allergen profiles.',
            '**Digitize coordination.** Create work orders, assign tasks and show the current procedure.',
            '**Add verification and exceptions.** Connect test results, block failed checks and route deviations.',
            '**Add traceability and reporting.** Link records to lots and track repeated failures.',
          ],
        },
        {
          type: 'p',
          text: 'Use procedures that your food safety team has already approved. Automating a weak one only repeats it faster. Pilot on one line beside the paper record, and test the awkward cases on purpose: a schedule change during cleaning, a missing result and a lost connection. Each should end with the line on hold.',
        },
      ],
    },
    {
      heading: 'How Clickmasters can help',
      blocks: [
        {
          type: 'p',
          text: 'Clickmasters builds workflows that connect the systems, documents and approvals a business already uses. For allergen changeovers, that can mean the changeover record, schedule-change alerts, evidence requests, deviation routing and reporting. We do not write cleaning procedures, set acceptance limits, validate cleaning or release lines. Those stay with your food safety team.',
        },
        {
          type: 'p',
          text: 'The company was founded in 2022 and has delivered more than 1,000 projects across different kinds of automation. They were not specifically allergen or food safety projects. This work fits our [business process automation services](/services/business-process-automation) and [document automation](/solutions/document-automation).',
        },
        {
          type: 'callout',
          title: 'Start with one difficult changeover',
          text: 'Bring its timeline to a [free automation audit](/free-automation-audit): who was told what, when, and where the record had gaps. Please leave out confidential recipes. We will show you which checks your current tools can handle and where a connected workflow would help.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is an allergen changeover?',
      answer:
        'It is the work that prepares a shared production line when the next product has a different allergen profile. It includes cleaning, rework control, label clearance, inspection, verification and a decision to restart.',
    },
    {
      question: 'Why is allergen cleaning verification important?',
      answer:
        'Finishing the cleaning steps does not show that they worked. Verification provides evidence that the procedure was followed and its criteria were met, while there is still time to correct a problem.',
    },
    {
      question: 'What is the difference between cleaning validation and verification?',
      answer:
        'Validation asks whether a procedure is capable of controlling the allergen. Verification asks whether it was carried out correctly and still works in daily use. US preventive controls rules do not require validation of allergen controls, but customers, certification schemes or your own plan may.',
    },
    {
      question: 'Can allergen changeover records be automated?',
      answer:
        'Yes, in large part. A workflow can create the record, pull run and recipe data, collect parameters and test results, and flag gaps. People still inspect the equipment, enter honest observations and review the evidence.',
    },
    {
      question: 'What should an allergen changeover checklist contain?',
      answer:
        'Include the previous and next runs, the allergens of concern, the line, and the procedure with its version. Add disassembly points, cleaning steps, actual parameters, inspection findings, label and rework clearance, test results, deviations, names, times and the release decision.',
    },
    {
      question: 'Can ATP testing confirm allergen removal?',
      answer:
        'Not by itself. ATP indicates general organic residue and does not identify an allergen, so a low reading does not show that an allergen is absent. It can support a cleaning check when your own validation work shows that it is suitable.',
    },
    {
      question: 'What should happen when cleaning verification fails?',
      answer:
        'Keep the line on hold, record the result and notify QA. Follow the approved corrective procedure, then inspect and test again. Keep the failed result with the new one, consider whether earlier product could be affected, and let an authorized person decide.',
    },
    {
      question: 'Can production scheduling reduce allergen changeover risk?',
      answer:
        'Yes. Running products with fewer allergens first and grouping similar profiles can reduce the number of difficult changeovers. It does not replace cleaning or verification, and any change to the sequence needs a new assessment.',
    },
    {
      question: 'How can software connect sanitation records with production runs?',
      answer:
        'Give every changeover one record that stores the previous and next run numbers, then link the cleaning tasks, test samples and release decision to it. If a result is questioned later, you can find the lots made before and after it.',
    },
    {
      question: 'Can AI approve an allergen changeover automatically?',
      answer:
        'It should not. AI can summarize records and point out evidence that seems to be missing. It cannot see residue that nobody tested for, and it cannot take responsibility. Release should stay with a qualified, authorized person.',
    },
  ],
  related: [
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/solutions/document-automation', label: 'Document automation' },
    { href: '/blog/manufacturing-production-rescheduling-automation', label: 'Manufacturing production rescheduling' },
    { href: '/blog/manufacturing-nonconformance-capa-automation', label: 'Nonconformance and CAPA workflow' },
    { href: '/blog/equipment-calibration-management-automation', label: 'Equipment calibration management' },
  ],
  sources: [
    { label: 'FDA: Draft guidance for industry, Chapter 11: Food Allergen Program (draft, nonbinding)', url: FDA_CH11, checked: '2027-01-01' },
    { label: 'FDA: Fish and Fishery Products guidance, Appendix 10: allergen cross-contact controls (2019, nonbinding)', url: FDA_APP10, checked: '2027-01-01' },
    { label: 'FDA: Food allergies', url: FDA_ALLERGIES, checked: '2027-01-01' },
    { label: '21 CFR 101.91, Gluten-free labeling of food', url: `${CFR}/101.91`, checked: '2027-01-01' },
    { label: '21 CFR 117.5, Exemptions', url: `${CFR}/117.5`, checked: '2027-01-01' },
    { label: '21 CFR 117.135, Preventive controls', url: `${CFR}/117.135`, checked: '2027-01-01' },
    { label: '21 CFR 117.150, Corrective actions and corrections', url: `${CFR}/117.150`, checked: '2027-01-01' },
    { label: '21 CFR 117.160, Validation', url: `${CFR}/117.160`, checked: '2027-01-01' },
    { label: '21 CFR 117.165, Verification of implementation and effectiveness', url: `${CFR}/117.165`, checked: '2027-01-01' },
    { label: '21 CFR 117.170, Reanalysis', url: `${CFR}/117.170`, checked: '2027-01-01' },
    { label: '21 CFR 117.305, General requirements applying to records', url: `${CFR}/117.305`, checked: '2027-01-01' },
    { label: '21 CFR 117.315, Requirements for record retention', url: `${CFR}/117.315`, checked: '2027-01-01' },
    { label: 'FoodDrinkEurope: Guidance on Food Allergen Management, version 2 (March 2022)', url: FDE, checked: '2027-01-01' },
    { label: 'Sharma and others: Recalls Associated with Food Allergens and Gluten, fiscal years 2013 to 2019 (J Food Prot, 2023)', url: RECALLS, checked: '2027-01-01' },
    { label: 'Unraveling the Hook Effect: high antigen concentration in lateral flow immunoassays (Analytical Chemistry)', url: HOOK, checked: '2027-01-01' },
  ],
};
