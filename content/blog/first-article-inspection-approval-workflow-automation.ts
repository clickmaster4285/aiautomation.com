// content/blog/first-article-inspection-approval-workflow-automation.ts
// Research, keyword map, competitor notes, overlap check and sources:
// content/seo-content/blog-first-article-inspection-approval-workflow-automation-seo/README.md
// Images: hand-written SVG in public/images/blog/first-article-inspection-approval-workflow-automation/. No ogImage yet, so the site's
// default share image is used; scripts/content-images/pages/blog-first-article-inspection-approval-workflow-automation.mjs renders og.webp.
// Primary keyword: "first article inspection" (Google US autocomplete, with report, checklist, requirements, process and software
// variants). "first article inspection automation" returns nothing there. No volume, difficulty or CPC was available; none is stated.
// Angle: the workflow around the report, from trigger to authorized disposition. Not an AS9102 form guide or a software comparison.
// Boundaries: manufacturing-nonconformance-capa-automation owns failures, engineering-change-order-management-automation owns the
// change itself, equipment-calibration-management-automation owns gauges, supplier-quality-incident-scar-automation owns SCARs.
// AS9102C is paywalled and was not read in full. Statements about it come from SAE, IAQG, and the Boeing and L3Harris supplier documents
// that quote it; those PDFs were read on 1 Jan 2027. See README section 6.
// Scenario companies, parts and values are fictional and labeled. No links in FAQ answers.
import type { BlogArticle } from './types';

const SAE = 'https://saemobilus.sae.org/standards/as9102c-aerospace-series-first-article-inspection-requirements';
const IAQG_CHANGES = 'https://iaqg.org/wp-content/uploads/2019/10/9102_Changes_07112023.pdf';
// Quality Progress (ASQ), Nov 2022, by a member of the 9102 writing team. Hosted by IAQG, and written before Rev C was released.
const QP_2022 = 'https://iaqg.org/wp-content/uploads/2019/10/qp1122standardissues.pdf';
const IA9100_NEWS = 'https://iaqg.org/ia-9100/';
const IA9100_CHANGES = 'https://iaqg.org/wp-content/uploads/2019/10/IA9100-Key-Changes-Clause-View.pdf';
const IAQG_FAQ = 'https://iaqg.org/wp-content/uploads/2019/10/9102-FAQ.pdf';
const BOEING = 'https://www.boeingsuppliers.com/content/dam/boeing/boeingsuppliers/boeing-suppliers/portal/doingbiz_redesign/pdf/14_FAI_Planning_Requirements_Rev_A.pdf';
const LM_RMS = 'https://www.lockheedmartin.com/content/dam/lockheed-martin/eo/documents/suppliers/rms/rms-quality-fai-092026.pdf';
const L3HARRIS = 'https://www.l3harris.com/sites/default/files/2024-12/Supplier%20FAI%20Requirement_QA-01.1.1.pdf';
const FAR_3 = 'https://www.acquisition.gov/far/52.209-3';
const ITAR = 'https://www.law.cornell.edu/cfr/text/22/120.33';
const AIAG = 'https://www.aiag.org/training-and-resources/manuals/details/PPAP-4';
const ONEFACTORY = 'https://www.1factory.com/quality-academy/guide-first-article.html';
const QM_2019 = 'https://www.qualitymag.com/articles/95613-how-to-create-an-as9102-first-article-inspection-report';
const QM_2021 = 'https://www.qualitymag.com/articles/96602-how-to-simplify-your-as9102-first-article-inspection-process';
const IDEAGEN = 'https://www.ideagen.com/thought-leadership/blog/first-article-inspection-report';
const NET_INSPECT = 'https://www.net-inspect.com/solutions/first-article-inspection-software/';

const IMG = '/images/blog/first-article-inspection-approval-workflow-automation';

export const firstArticleInspectionApprovalWorkflowAutomation: BlogArticle = {
  slug: 'first-article-inspection-approval-workflow-automation',
  title: 'First Article Inspection Automation Guide | Clickmasters',
  metaDescription:
    'First article inspection automation connects drawings, measurements, reviews and approvals. A 12-step FAI workflow with AS9102 Rev C notes and examples.',
  keywords:
    'first article inspection, first article inspection automation, AS9102 first article inspection, first article inspection report, first article inspection process, first article inspection requirements, first article inspection checklist, first article inspection software, FAI approval workflow, FAI vs PPAP',
  banner: {
    src: `${IMG}/banner.svg`,
    alt: 'Three completed inspection forms, the three problems a review finds in them, and an approval record that is still on hold',
    width: 1280,
    height: 420,
  },
  h1: 'First Article Inspection Automation: From Trigger to Approval',
  excerpt:
    'A completed report is not an approved one. A 12-step workflow for first article inspection: triggers, drawing revisions, measurement evidence, exceptions, customer review and release.',
  category: 'Business Process Automation',
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
  readMinutes: 23,
  intro: [
    'The first article report for a new bracket is finished, and all three forms are filled in. Then quality opens the file. The ballooned drawing is revision C, but the order calls for revision D. Characteristic 14 has no result. One gauge was past its calibration date when it was used. The machine is set up and waiting, and nobody is sure who can release the job.',
    'The measuring may have been excellent. The trouble is everything around it: which drawing, whose evidence, which exceptions and whose signature. Software already exists to balloon drawings and fill in forms. This guide covers the rest of the **first article inspection** workflow, from the event that triggers it to a recorded decision that production can rely on.',
    'One limit applies throughout. Automation can show that a file is complete and consistent. It cannot decide that a part conforms. That judgment stays with qualified people.',
  ],
  keyTakeaways: [
    '**Complete is not conforming.** A file can have every field filled in and still describe a part that fails.',
    '**Lock the revision first.** The order, drawing, ballooned copy, program and results must all point to the same one.',
    '**Store triggers per customer.** The same two-year production gap can mean an evaluation for one customer and a full new inspection for another.',
    '**Give every exception an owner.** A missing result, a failed result and a wrong revision go to different people.',
    '**Release follows a named decision.** The workflow passes that decision on. It never makes it.',
  ],
  sections: [
    {
      heading: 'What is first article inspection?',
      blocks: [
        {
          type: 'p',
          text: `First article inspection (FAI) is a complete, documented check that a part made by the planned production process meets its design requirements. It tests the process through the part. The article is "not necessarily the first part produced", but it does come from the first production run ([Quality Magazine](${QM_2021})). Development and prototype parts that are not meant for production use are not part of that run ([IAQG FAQ, 2015](${IAQG_FAQ})).`,
        },
        {
          type: 'p',
          text: `In aerospace and defense, the usual reference is AS9102. The current revision is **AS9102C, published in June 2023** ([SAE](${SAE})). Many guides online still describe Rev B. Other industries carry out first article inspections too, under customer formats or their own procedures.`,
        },
      ],
      subsections: [
        {
          heading: 'When is a first article inspection required?',
          blocks: [
            {
              type: 'p',
              text: 'The answer comes from four places, and they can disagree. Record which one applies to each job:',
            },
            {
              type: 'table',
              caption: 'Where an FAI requirement comes from',
              head: ['Source', 'Typical triggers', 'Who confirms'],
              rows: [
                ['AS9102, when the contract calls it up', 'First production run. Then an evaluation after a change in design, source, process, inspection method, tooling, materials, location or machine program; an event that could harm the process; corrective action on an earlier FAI; or a two-year gap in production', 'A cross-functional team led by quality'],
                ['Customer requirements', 'Extra triggers, stricter rules, or submission for approval', 'Quality, from the purchase order and quality clauses'],
                ['Contract or regulation', 'First article approval clauses in US government contracts', 'Contracts and quality'],
                ['Your own procedure', 'New machine, long gap, repeated defects', 'Quality manager'],
              ],
            },
            {
              type: 'p',
              text: `The production gap shows why a single rule is not enough. Boeing’s supplier guidance, which quotes AS9102C, describes a documented evaluation of the characteristics that may be affected. It leads to a full FAI, a partial one or a recorded decision that none is needed ([Boeing](${BOEING})). Lockheed Martin’s Rotary and Mission Systems guidelines remove that choice and require a new full FAI after two years ([Lockheed Martin RMS](${LM_RMS})).`,
            },
          ],
        },
      ],
    },
    {
      heading: 'FAI vs PPAP vs routine inspection',
      blocks: [
        {
          type: 'table',
          caption: 'Five activities that are often confused',
          head: ['Activity', 'Question it answers', 'When', 'Main output'],
          rows: [
            ['First article inspection', 'Can the planned process make a part that meets every design requirement?', 'First production run, and after certain changes', 'First article inspection report (FAIR)'],
            ['PPAP', 'Can the supplier do that consistently, at production rate?', 'Before production approval, mainly automotive', 'PPAP file and warrant'],
            ['In-process inspection', 'Is the process still under control?', 'During every run', 'Checks at set points'],
            ['Final inspection', 'Can this lot be accepted?', 'Before shipment', 'Acceptance record'],
            ['Nonconformance management', 'What do we do with a part that failed?', 'When something fails', 'Nonconformance report and disposition'],
          ],
        },
        {
          type: 'p',
          text: `The Production Part Approval Process (PPAP) is broader. AIAG says it exists to ensure that design and specification requirements "are consistently met" ([AIAG](${AIAG})), so it adds items such as process capability studies, control plans and failure mode analysis. One FAI guide calls the FAI a subset of PPAP ([1factory](${ONEFACTORY})). A dimensional report does not satisfy a PPAP request, and a PPAP file does not automatically satisfy an AS9102 clause. Ask the customer which one the order requires.`,
        },
        {
          type: 'p',
          text: `FAI does not replace the other rows either. IAQG, the group behind the standard, says Rev C clarifies that an FAI is not a product acceptance document ([IAQG change summary](${IAQG_CHANGES})), so later lots still need their normal inspection. A failed characteristic goes to your [nonconformance and CAPA workflow](/blog/manufacturing-nonconformance-capa-automation), which investigates causes. The FAI record only links to it.`,
        },
      ],
    },
    {
      heading: 'What an AS9102 first article inspection report contains',
      blocks: [
        {
          type: 'table',
          caption: 'The three AS9102 forms, and what a workflow can check',
          head: ['Form', 'Accounts for', 'Typical evidence', 'Completeness check'],
          rows: [
            ['Form 1: Part Number Accountability', 'The part, its revision, and the detail parts or subassemblies in it', 'Bill of materials, lower-level FAI records', 'Is every listed component linked to its record?'],
            ['Form 2: Product Accountability', 'Materials, special processes and functional tests, where the design calls for them', 'Material certificates, process certificates, test reports', 'Does each specification have a certificate, from a customer-approved source where one is required?'],
            ['Form 3: Characteristic Accountability', 'Every design characteristic, with its requirement and result', 'Measurements, gauge or tool reference, nonconformance number', 'Does each characteristic have a result, unit and method?'],
          ],
        },
        {
          type: 'p',
          text: `Each characteristic gets a number. On a ballooned drawing, the same number sits beside the dimension or note, and it "must correspond to the characteristic numbers on form 3" ([Quality Magazine](${QM_2019})). Under Rev B, IAQG said a ballooned drawing was common but not required ([IAQG FAQ, 2015](${IAQG_FAQ})). Rev C added definitions for ballooned documents, and some customers insist on one. L3Harris, for example, requires a ballooned document in the package ([L3Harris](${L3HARRIS})).`,
        },
      ],
      subsections: [
        {
          heading: 'What changed in AS9102 Rev C',
          blocks: [
            {
              type: 'p',
              text: `These changes from Rev B affect a workflow most ([IAQG change summary](${IAQG_CHANGES})):`,
            },
            {
              type: 'list',
              items: [
                '**Sign-off sits on Form 1 only.** Forms 2 and 3 no longer have signature and date fields.',
                `**Two sign-offs are required.** One person verifies the report, and another reviews and approves it. The second "should not be the same individual" as the first ([L3Harris](${L3HARRIS})).`,
                '**"Complete" or "not complete" is gone from the form.** Form 1 now asks whether the report contains a documented nonconformance.',
                '**Every report needs an identifier.** The FAIR identifier is now required on all three forms.',
                '**One-off orders are no longer exempt.** Rev B excluded unique single production runs, so old trigger rules may skip jobs that now need an FAI.',
                '**Planning and change evaluation need a documented process.** Software revisions must be verified too, where the part contains software.',
              ],
            },
            {
              type: 'p',
              text: 'This is a summary from public sources, not the standard. Buy AS9102C before you build forms or rules from it, and check which revision your contract names.',
            },
            {
              type: 'p',
              text: `A related standard has just changed. IAQG announced IA9100:2026, the successor to AS9100, on December 18, 2026, and expects to issue its transition plan in 2027 ([IAQG](${IA9100_NEWS})). An early IAQG summary of the draft said its production process verification clause was restructured to show that it is "more than FAI" ([IAQG, 2023](${IA9100_CHANGES})). Check the published text before you change your procedure.`,
            },
          ],
        },
      ],
    },
    {
      heading: 'Why first article inspections get stuck',
      blocks: [
        {
          type: 'list',
          items: [
            '**Revisions drift.** Engineering has released D, the inspection plan was built from C, and both files are named "final".',
            '**Data is typed twice.** Results go from a printout to a spreadsheet to a form, and each step can add an error.',
            '**Evidence arrives late.** The plating certificate is still with the processor when the report is due.',
            '**Nobody owns the gap.** Inspection thinks quality is chasing the certificate. Quality thinks purchasing is.',
            '**Customer comments live in email.** A correction is requested, made and never linked to the report.',
            '**Release is informal.** Someone hears "looks good" and starts the run.',
          ],
        },
        {
          type: 'p',
          text: 'Spreadsheets and email can carry one FAI. Across twenty open parts and several customers, they cannot tell you what is missing today, who has it or which version was approved.',
        },
      ],
    },
    {
      heading: 'The first article inspection process in 12 automated steps',
      blocks: [
        {
          type: 'figure',
          src: `${IMG}/workflow.svg`,
          mobile: { src: `${IMG}/workflow-mobile.svg`, width: 400, height: 2672 },
          alt: 'First article inspection workflow: twelve steps from trigger to stored record, each with its exception. 1 FAI trigger, confirmed by a person; if no FAI is needed, record who decided and why. 2 Record creation, automated; if an identifier is missing, do not open the record. 3 Source document collection, where AI may extract data; a missing document gets an owner and a date. 4 Revision validation, automated; on a mismatch, stop and ask engineering. 5 Inspection planning, by a quality engineer; a characteristic without a method goes back to planning. 6 Measurement collection, by an inspector; a missing result or expired gauge is flagged. 7 FAIR package assembly, automated; an incomplete package is not sent to review. 8 Quality review, by a reviewer; questions go to a named expert. 9 Exception resolution, by qualified people; a failed result opens a nonconformance. 10 Customer review where required, by the customer; comments become tasks. 11 Authorized disposition, by a named authority; without a decision, production stays on hold. 12 Traceable record storage: drawing, results, decisions and versions. A later change or production gap returns to step 1.',
          width: 960,
          height: 2890,
          caption: 'The FAI approval workflow, with the exception for each step.',
        },
      ],
      subsections: [
        {
          heading: 'Steps 1 and 2: confirm the trigger and open the record',
          blocks: [
            {
              type: 'p',
              text: `Events in other systems suggest an FAI: a new part number in the ERP, a released [engineering change order](/blog/engineering-change-order-management-automation), a new routing or machine program, a move to another plant, or a customer request. The workflow looks up the rules for that customer and contract, then asks the right people to decide on a full FAI, a partial one or none. After a change, that is a job for more than one person: a member of the Rev C writing team describes a multidisciplinary review of whether the change invalidates the earlier FAI ([Quality Progress, 2022](${QP_2022})). So collect input from engineering, manufacturing and quality, and record one named decision. "None" also needs a reason and a name.`,
            },
            {
              type: 'p',
              text: 'The record then pulls its fields from the source systems: part number, description, customer, purchase order, production order, site, supplier, responsible engineer, quality owner, due date and **the drawing revision required by the order**. Without a part number, a revision and an owner, it should not open.',
            },
          ],
        },
        {
          heading: 'Steps 3 and 4: collect documents and validate the revision',
          blocks: [
            {
              type: 'p',
              text: 'The workflow builds a document list for the part and requests each item from its owner: drawing or model, specifications, bill of materials, routing, material certificates, special process records, customer requirements and earlier FAI records. Each request has a due date and a reminder. Where the customer requires approved sources, it also checks the supplier on each certificate against the current approved list.',
            },
            {
              type: 'p',
              text: 'It then compares identifiers. The revision on the order, the released drawing, the ballooned copy, the inspection program and the report must match. If they do not, work stops and engineering decides. A difference may be legitimate, for example when an order still calls for the older revision. That is why the rule is "match the order" and not "use the latest".',
            },
            {
              type: 'p',
              text: 'AI can read a part number or heat number from a scanned certificate, but treat the result as a draft until someone checks it. Our guide to [document extraction accuracy](/blog/document-extraction-accuracy) explains how to test this. Interpreting a complex drawing needs specialized tools and a qualified reviewer.',
            },
          ],
        },
        {
          heading: 'Steps 5 and 6: plan the inspection and collect results',
          blocks: [
            {
              type: 'p',
              text: `Inspection planning software identifies and numbers the characteristics. A quality engineer checks the list, including the drawing notes and any model features that are not on the drawing, and sets a method for each item. Build the list from the design and not from the routing: Boeing warns that using manufacturing planning as the source of requirements does not meet AS9102 ([Boeing](${BOEING})).`,
            },
            {
              type: 'p',
              text: `The workflow stores the plan with its revision, assigns an inspector and confirms that the part, equipment and gauges are ready. It should also block self-inspection. IAQG’s FAQ for Rev B says the person who verifies a characteristic cannot be the one who produced it ([IAQG FAQ, 2015](${IAQG_FAQ})), so compare the inspector with the operator on the production order.`,
            },
            {
              type: 'p',
              text: `Results can come from a coordinate measuring machine (CMM), digital gauges, inspection software or an approved spreadsheet. Import them where you can. Ideagen and Net-Inspect, for example, both describe importing CMM data into their FAI tools ([Ideagen](${IDEAGEN}), [Net-Inspect](${NET_INSPECT})). Each result needs the part or serial number, characteristic number, value, unit, gauge ID and inspector. Here is what automatic checks can catch on a fictional bracket, and where each problem should go:`,
            },
            {
              type: 'table',
              caption: 'Example result checks (fictional)',
              head: ['What arrives', 'What the check finds', 'Goes to'],
              rows: [
                ['Characteristic 14: blank', 'Missing result', 'Inspector, to measure it'],
                ['Characteristic 22: 12.78 mm, required 12.70 ± 0.05 mm', 'Outside tolerance by 0.03 mm', 'Quality, to open a nonconformance'],
                ['Characteristic 27: 0.499, no unit, drawing in mm', 'Unit missing or wrong', 'Inspector. Do not convert automatically'],
                ['Characteristic 29: "Pass", but the drawing gives a dimension and tolerance', 'Measured value missing', 'Inspector, unless a go/no-go gauge was planned or the value is in a linked report'],
                ['Characteristic 31: gauge G-207, calibration expired a week earlier', 'Measurement in doubt', 'Quality, to decide on remeasurement'],
                ['Characteristic 45: not in the plan', 'Wrong identifier or wrong plan', 'Quality engineer'],
              ],
            },
            {
              type: 'p',
              text: `AS9102C requires results in the units on the drawing or model unless the customer approves otherwise, and Boeing lists "Pass" in place of a measured value among common FAI errors ([Boeing](${BOEING})). The gauge check needs live status, which is one reason to keep [calibration records](/blog/equipment-calibration-management-automation) connected. A passing check means only that the record is complete. It does not show that the part was measured the right way.`,
            },
          ],
        },
        {
          heading: 'Steps 7 to 9: assemble, review and resolve exceptions',
          blocks: [
            {
              type: 'p',
              text: 'The workflow gathers the forms, ballooned drawing, results, certificates, test reports and nonconformance references into one package. If something is missing, it says what and who has it, and holds the package. Reviewers should spend their time on judgment, not on hunting for files.',
            },
            {
              type: 'table',
              caption: 'Exception routing',
              head: ['Exception', 'Decided by', 'Closed when'],
              rows: [
                ['Missing document', 'Document owner supplies it', 'The correct document is attached and checked'],
                ['Revision mismatch', 'Engineering', 'The right revision is confirmed, and affected results are reviewed'],
                ['Unclear requirement', 'Design or manufacturing engineering, or the customer', 'A written answer is attached'],
                ['Result outside tolerance', 'The people your nonconformance procedure authorizes', 'The disposition is recorded and the FAI impact is decided'],
                ['Doubtful measurement', 'Quality engineering', 'The feature is measured again, or the decision is justified'],
              ],
            },
            {
              type: 'p',
              text: `A disposition for the part does not finish the FAI. Suppose the customer accepts a bore that is 0.03 mm too large. That part has an answer, but the process still has not shown that it can meet the drawing. AS9102C calls for corrective action and then a partial or full FAI that covers at least the corrected characteristics ([Boeing](${BOEING})). L3Harris asks for that follow-up "regardless" of how it dispositions the part ([L3Harris](${L3HARRIS})). So the workflow should open the follow-up FAI at once, link it to the corrective action and schedule it for the next production run after the fix.`,
            },
          ],
        },
        {
          heading: 'Step 10: customer review, where it is required',
          blocks: [
            {
              type: 'p',
              text: `Customers differ. Some want the report kept on file, and some review only certain parts. L3Harris, when it requests an FAI, requires an approved report before parts ship ([L3Harris](${L3HARRIS})). Store the rule with the customer or contract. When a submission is needed, the workflow prepares the package in the required format, records what was sent and when, turns each comment into a task, and stores the reply as evidence. Silence is not approval. An unanswered submission stays "awaiting customer" and is followed up.`,
            },
            {
              type: 'p',
              text: `US government contracts can have their own process, separate from AS9102. Under FAR 52.209-3, the contracting officer gives written notice of "conditional approval, approval, or disapproval". Before approval, buying materials or starting the remaining quantity is generally "at the sole risk of the Contractor" ([FAR 52.209-3](${FAR_3})). Because a conditional approval states further actions, it needs its own status and task list.`,
            },
          ],
        },
        {
          heading: 'Steps 11 and 12: control release and keep the record',
          blocks: [
            {
              type: 'p',
              text: 'An authorized person records the disposition. Only then does the workflow pass the status to the ERP or manufacturing execution system (MES). Give each status one meaning, and adapt this example to your procedure:',
            },
            {
              type: 'table',
              caption: 'Example FAI statuses and their effect on production',
              head: ['Status', 'Meaning', 'Series production'],
              rows: [
                ['Open', 'Evidence is being collected', 'On hold'],
                ['In review', 'The package is complete, and the decision is pending', 'On hold'],
                ['Awaiting customer', 'Submitted, with no recorded reply', 'On hold, unless the contract and an authorized person allow otherwise'],
                ['Nonconformance open', 'A characteristic failed. The part may have a disposition, but the corrected process is not verified yet', 'On hold, unless authorized people and the customer agree to written controls'],
                ['Approved with conditions', 'Specific actions remain', 'Only within the written conditions'],
                ['Approved', 'An authorized decision is recorded', 'May be released under your procedure'],
                ['Rejected', 'Correction and a new FAI decision are needed', 'On hold'],
              ],
            },
            {
              type: 'p',
              text: 'If the connection fails or a status is missing, the default must be "on hold".',
            },
            {
              type: 'p',
              text: 'Finally, lock the package. Keep the exact drawing file used, serial numbers, results, certificates, reviewers, submissions, customer replies and related nonconformances. When the part is ordered again in three years, or the design changes, this baseline shows which characteristics are still covered and which need a partial FAI.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Four first article inspection workflow examples',
      blocks: [
        {
          type: 'callout',
          title: 'These scenarios are hypothetical',
          text: 'They show how the workflow behaves. They are not Clickmasters customers, projects or results.',
        },
      ],
      subsections: [
        {
          heading: 'Scenario A: a new aerospace component',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** the first production order for a machined hinge fitting. The contract calls up AS9102.',
                '**Information collected:** order, drawing revision A, material and anodizing specifications, routing and customer clauses.',
                '**Workflow:** opens the record, requests the certificates, assigns the inspector and holds the package until the anodizing certificate arrives.',
                '**People:** manufacturing engineer, inspector, quality engineer and quality manager.',
                '**Evidence:** three forms, ballooned drawing, CMM results, and material and process certificates.',
                '**Decision point:** does the customer need to approve it? The clause says yes.',
                '**Disposition:** approved internally, submitted, and released only after the customer’s approval is on file.',
              ],
            },
          ],
        },
        {
          heading: 'Scenario B: an engineering drawing revision',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** a change order releases revision D, which moves one hole and tightens one tolerance.',
                '**Information collected:** the change record, both revisions, the approved FAI for revision C and the affected open orders.',
                '**Workflow:** marks the revision C plan as not valid for revision D orders, and lists the characteristics that changed.',
                '**People:** design engineer, manufacturing engineer, quality engineer and production planner.',
                '**Evidence:** the evaluation, new results for the affected characteristics and a link to the earlier FAI.',
                '**Decision point:** full or partial? The team checks the customer’s rules. The manufacturing engineer points out that the moved hole needs a new fixture, which locates other features too. The quality engineer records the decision.',
                '**Disposition:** a partial FAI covering the two changed features and everything located by the new fixture, approved against revision D.',
              ],
            },
          ],
        },
        {
          heading: 'Scenario C: missing measurement evidence',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** the completeness check finds 62 characteristics in the plan and 59 results.',
                '**Information collected:** the three missing numbers, their methods, the assigned inspector and the location of the part.',
                '**Workflow:** returns only those three items to the inspector and tells the quality engineer why the package is on hold.',
                '**People:** inspector and quality engineer.',
                '**Evidence:** two new measurements, and a thread gauge result that had been written on paper.',
                '**Decision point:** is the paper record acceptable? The quality engineer asks for a new check because no gauge ID was written down.',
                '**Disposition:** the package moves to review with 62 traceable results.',
              ],
            },
          ],
        },
        {
          heading: 'Scenario D: a supplier first article package',
          blocks: [
            {
              type: 'list',
              items: [
                '**Trigger:** a supplier uploads an FAI package for a cast housing.',
                '**Information collected:** purchase order, required revision, the supplier’s forms, certificates and declared nonconformances.',
                '**Workflow:** checks completeness, and finds a heat-treatment certificate for a different lot. It sends one clear request back to the supplier.',
                '**People:** supplier quality engineer, design engineer for one question, and the buyer for information.',
                '**Evidence:** the corrected certificate, the written answer and the review comments.',
                '**Decision point:** does the corrected certificate match the lot, and should the buyer’s own inspector verify selected dimensions?',
                '**Disposition:** approved for this part, revision and supplier site. A later move to another site triggers a new evaluation.',
              ],
            },
            {
              type: 'p',
              text: 'If the same supplier keeps sending incomplete packages, treat that as a supplier problem. A serious or repeated one may justify a [supplier corrective action request](/blog/supplier-quality-incident-scar-automation).',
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
            ['Create the record and assign tasks', 'Read part, lot and heat numbers from certificates', 'What a drawing requirement means'],
            ['Compare revisions and identifiers', 'Suggest which specification a certificate covers', 'Whether a measurement is valid'],
            ['Detect missing results and documents', 'Summarize what is still missing', 'Nonconformance and deviation decisions'],
            ['Schedule, remind and escalate', 'List differences between two drawing revisions', 'Full, partial or no FAI'],
            ['Route reviews and track submissions', 'Draft a reply to a customer comment', 'Approval and production release'],
          ],
        },
        {
          type: 'p',
          text: 'Check every AI-extracted value against the source document before it enters the record, and keep a link to the page it came from. If the model cannot find a heat number, the right output is "not found", never a likely guess.',
        },
      ],
    },
    {
      heading: 'Architecture: connecting ERP, PLM, MES, QMS and CMM data',
      blocks: [
        {
          type: 'p',
          text: 'Let each system keep the data it owns. The workflow stores links, statuses and decisions, so that it does not become another place where drawings go out of date.',
        },
        {
          type: 'table',
          caption: 'A typical split of data ownership. Yours may differ.',
          head: ['System', 'Authoritative for', 'Gives the FAI workflow'],
          rows: [
            ['ERP', 'Parts, customer and purchase orders, suppliers', 'Order, revision required, due date'],
            ['PLM, CAD or model-based definition', 'Design data and released revisions', 'Drawing or model, and change events'],
            ['MES', 'Routing and production status', 'When the first article is ready'],
            ['CMM and inspection software', 'Characteristics and measured values', 'Results and balloon references'],
            ['QMS', 'Nonconformances, calibration status and approvals', 'Dispositions and gauge status'],
            ['Document system or supplier portal', 'Certificates and submitted packages', 'Evidence links'],
          ],
        },
        {
          type: 'p',
          text: 'Use one key everywhere: part number, revision, production order and, where used, serial number. A part number alone will mix revisions. Connections can be APIs, scheduled file transfers or monitored folders, depending on what each system supports. Our [data and integration services](/services/data-and-integration) cover this kind of work.',
        },
        {
          type: 'p',
          text: 'Check what you own first. Specialist FAI software may already handle ballooning, forms, review comments and customer submission, and many quality systems include approvals. Add a separate workflow when the gaps lie between systems: triggers from engineering, certificates from suppliers, or release status in the ERP.',
        },
      ],
    },
    {
      heading: 'Security, quality governance and audit trail',
      blocks: [
        {
          type: 'list',
          items: [
            '**Access by role.** Inspectors enter results, reviewers comment, and only named approvers record a disposition.',
            '**Separation of duties.** The system should prevent one person from both verifying and approving the same report.',
            '**Preserve the exact source file.** A link to "the current drawing" will show something else next year. Store the revision that was used, along with the results.',
            '**Correct without erasing.** A changed result keeps the old value, the new value, the reason and the name.',
            '**Reopen on change.** If evidence changes after approval, the approval no longer applies until someone reviews it again.',
            '**Control changes to the rules.** Editing a trigger or an approval route is a quality change, so it needs review and a version.',
            '**Separate suppliers.** One supplier must never see another’s drawings, results or comments.',
            '**Retention.** Take the period from the contract and your quality system, not from a software default.',
          ],
        },
        {
          type: 'p',
          text: `Defense work needs one more check. The ITAR definition of technical data includes blueprints, drawings and plans required to make defense articles ([22 CFR 120.33](${ITAR})). Before such a drawing goes to a cloud service, an AI model or an outside contractor, ask your export compliance lead whether that is allowed.`,
        },
      ],
    },
    {
      heading: 'KPIs for the FAI workflow',
      blocks: [
        {
          type: 'p',
          text: 'We give no benchmarks, because part complexity changes these numbers more than any software does. Compare similar parts with your own history.',
        },
        {
          type: 'table',
          caption: 'Eleven measures and how to read them',
          head: ['KPI', 'How to calculate it', 'What it tells you'],
          rows: [
            ['Package preparation time', 'Record opened to package complete', 'Where evidence is slow to arrive'],
            ['Inspection to review time', 'Last result to first quality review', 'Waiting, not work'],
            ['First-pass completeness', 'Packages complete at first check ÷ all packages', 'Quality of planning and handoffs'],
            ['Missing-evidence rate', 'Missing items ÷ items required', 'Which document types cause delay'],
            ['Approval cycle time', 'Submission to recorded decision, internal and customer separately', 'Whose queue is the constraint'],
            ['Revision-related errors', 'Mismatches found, before and after approval', 'After approval, each one is serious'],
            ['Outstanding review tasks', 'Open tasks, with the age of the oldest', 'Reviewer workload'],
            ['FAIs with an open nonconformance', 'Number open, with the age of the oldest', 'Processes that are not yet proven'],
            ['Traceability completeness', 'Records with every link working ÷ records sampled', 'Audit readiness'],
            ['Repeat findings', 'Findings seen on an earlier FAI ÷ all findings', 'Corrective actions that did not hold'],
            ['Supplier completeness', 'Complete supplier packages ÷ packages received', 'Which suppliers need clearer requirements'],
          ],
        },
        {
          type: 'p',
          text: 'Do not reward speed alone. A falling approval time combined with rising revision errors means that reviews have become shallow. [AI reporting automation](/services/ai-reporting-automation) can build this view from the workflow record.',
        },
      ],
    },
    {
      heading: 'Common FAI automation mistakes',
      blocks: [
        {
          type: 'table',
          caption: 'Ten mistakes and what to do instead',
          head: ['Mistake', 'Do this instead'],
          rows: [
            ['Automating forms on top of poor data', 'Fix part numbers, revisions and ownership first'],
            ['Working from an obsolete revision', 'Block the package until it matches the order'],
            ['Treating all customers alike', 'Store triggers and approval rules per customer'],
            ['Confusing FAI with PPAP', 'Confirm the required submission when the order arrives'],
            ['Reading "complete" as "conforming"', 'Show the two as separate statuses'],
            ['Ignoring calibration status', 'Check the gauge on the date it was used'],
            ['Letting AI interpret requirements', 'Limit it to drafts that a person confirms'],
            ['Sending approvals to the wrong person', 'Keep an approver list by customer, part type and site'],
            ['Starting production on a verbal yes', 'Hold until a decision is recorded'],
            ['Keeping the report but not the evidence', 'Lock the full package, including the drawing used'],
          ],
        },
      ],
    },
    {
      heading: 'How to implement FAI workflow automation',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Map the current process.** Follow three recent FAIs from trigger to release. Note every wait, handoff and return.',
            '**Standardize the record.** Agree on identifiers, required fields, document lists, statuses and owners.',
            '**Connect the source systems.** Begin with read-only access to orders and released revisions.',
            '**Automate coordination.** Add record creation, evidence requests, reminders and review routing.',
            '**Add validation and exceptions.** Check for missing results, units, gauges and mismatched revisions.',
            '**Add traceability and reporting.** Lock approved packages, then pass the release status to production systems.',
          ],
        },
        {
          type: 'p',
          text: 'Pilot with one customer and one part family, alongside your current method, until both give the same answer. Leave AI extraction until the end. Without controlled revisions and clear ownership, it only delivers uncertain data faster.',
        },
      ],
    },
    {
      heading: 'How Clickmasters can help',
      blocks: [
        {
          type: 'p',
          text: 'Clickmasters designs workflows that connect the systems, documents, approvals and reports a business already has. For first article inspection, we can build the record, the evidence requests, the revision and completeness checks, the review routing and the status reporting around your existing ERP, quality and inspection tools. We do not sell metrology or ballooning software, interpret drawings or approve parts. Those stay with your team.',
        },
        {
          type: 'p',
          text: 'The company was founded in 2022 and has delivered more than 1,000 projects across different kinds of automation. They were not specifically aerospace or AS9102 projects. This work fits our [business process automation services](/services/business-process-automation) and [document automation](/solutions/document-automation).',
        },
        {
          type: 'callout',
          title: 'Start with one delayed FAI',
          text: 'Bring its timeline to a [free automation audit](/free-automation-audit). Dates and handoffs are enough, so please leave out drawings and controlled technical data. We will show you where the package waited, which checks your current tools can handle and where a connected workflow would help.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is first article inspection?',
      answer:
        'It is a complete, documented check of a part from the first production run against its design requirements. The aim is to show that the planned production process can make a conforming part. It covers materials, special processes and tests where they apply, as well as dimensions.',
    },
    {
      question: 'What is an AS9102 first article inspection report?',
      answer:
        'It is the documented result of a first article inspection that follows AS9102, the aerospace standard. It identifies the part, accounts for its materials, processes and tests, and lists each design characteristic with its result. The current revision is AS9102C, published in June 2023.',
    },
    {
      question: 'What are AS9102 Forms 1, 2 and 3 used for?',
      answer:
        'Form 1 identifies the part and the components in it, and carries the sign-offs under Rev C. Form 2 accounts for materials, special processes and functional tests. Form 3 lists every design characteristic with its requirement and the inspection result.',
    },
    {
      question: 'When is a first article inspection required?',
      answer:
        'Usually for the first production run of a new part. Changes to design, process, tooling, source, materials or location, and long gaps in production, call for an evaluation that may lead to a full or partial inspection. Your contract and customer requirements decide, and they can be stricter than the standard.',
    },
    {
      question: 'What is the difference between FAI and PPAP?',
      answer:
        'An FAI shows that the planned process can make a part that meets the design. PPAP, used mainly in automotive, also looks at whether the process can do so consistently at production rate, and it requires more documents. They are not interchangeable, so confirm which one the customer wants.',
    },
    {
      question: 'Can first article inspection reports be automated?',
      answer:
        'Much of the preparation can. Specialist software can balloon drawings, import measurements and fill in forms. A workflow can collect certificates, check revisions, find missing results and route approvals. People still need to confirm the characteristics, judge the measurements and approve the report.',
    },
    {
      question: 'How does drawing revision control affect FAI?',
      answer:
        'The report is valid only for the revision it was inspected against. If the plan, program or ballooned drawing uses a different one, some results may not apply. Match every document to the revision on the order, and keep a copy of the exact drawing that was used.',
    },
    {
      question: 'Can inspection measurement data be imported automatically?',
      answer:
        'Often, yes. Many CMM and inspection programs can export results for import into FAI software or a workflow. Each value must match the right part, characteristic number, unit and gauge. Flag unmatched values for a person instead of guessing where they belong.',
    },
    {
      question: 'Who is responsible for approving a first article inspection?',
      answer:
        'The organization that performs the inspection names authorized people to verify and approve the report, and these should be different people. The customer also approves it when the contract requires that. Software can route the request and record the decision, but it should not approve.',
    },
    {
      question: 'Can workflow automation replace quality inspection?',
      answer:
        'No. It can organize documents, tasks, checks and approvals around the inspection. It cannot confirm that a part was measured correctly, interpret an unclear requirement or accept a deviation. Those need calibrated equipment, qualified people and the right authority.',
    },
  ],
  related: [
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/solutions/document-automation', label: 'Document automation' },
    { href: '/blog/manufacturing-nonconformance-capa-automation', label: 'Nonconformance and CAPA workflow' },
    { href: '/blog/engineering-change-order-management-automation', label: 'Engineering change order automation' },
    { href: '/blog/equipment-calibration-management-automation', label: 'Equipment calibration management' },
  ],
  sources: [
    { label: 'SAE International: AS9102C, First Article Inspection Requirements', url: SAE, checked: '2027-01-01' },
    { label: 'IAQG: 9102 summary of changes, Rev B to Rev C', url: IAQG_CHANGES, checked: '2027-01-01' },
    { label: 'Quality Progress: Flight Worthy, changes to AS9102 (November 2022, before release)', url: QP_2022, checked: '2027-01-01' },
    { label: 'IAQG: 9102B frequently asked questions (2015, previous revision)', url: IAQG_FAQ, checked: '2027-01-01' },
    { label: 'Boeing: FAI planning requirements for suppliers', url: BOEING, checked: '2027-01-01' },
    { label: 'Lockheed Martin RMS: Supplier first article inspection guidelines', url: LM_RMS, checked: '2027-01-01' },
    { label: 'L3Harris: Supplier first article inspection requirements, QA-01.1.1 (2024)', url: L3HARRIS, checked: '2027-01-01' },
    { label: 'IAQG: IA9100:2026 announcement', url: IA9100_NEWS, checked: '2027-01-01' },
    { label: 'IAQG: IA9100 key change summary (November 2023 draft)', url: IA9100_CHANGES, checked: '2027-01-01' },
    { label: 'FAR 52.209-3, First Article Approval: Contractor Testing', url: FAR_3, checked: '2027-01-01' },
    { label: '22 CFR 120.33, Technical data (ITAR)', url: ITAR, checked: '2027-01-01' },
    { label: 'AIAG: Production Part Approval Process manual', url: AIAG, checked: '2027-01-01' },
    { label: '1factory: First article inspections', url: ONEFACTORY, checked: '2027-01-01' },
    { label: 'Quality Magazine: How to create an AS9102 report (2019, Rev B)', url: QM_2019, checked: '2027-01-01' },
    { label: 'Quality Magazine: How to simplify your AS9102 process (2021)', url: QM_2021, checked: '2027-01-01' },
    { label: 'Ideagen: First article inspection software', url: IDEAGEN, checked: '2027-01-01' },
    { label: 'Net-Inspect: First article inspection software', url: NET_INSPECT, checked: '2027-01-01' },
  ],
};
