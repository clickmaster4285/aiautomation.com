// content/blog/retail-planogram-compliance-automation.ts
// Research, keyword map, competitor notes, overlap check and sources:
// content/seo-content/blog-retail-planogram-compliance-automation-seo/README.md
// Images: hand-written SVG in public/images/blog/retail-planogram-compliance-automation/. No ogImage yet, so the site's default share
// image is used; scripts/content-images/pages/blog-retail-planogram-compliance-automation.mjs renders og.webp.
// Primary keyword: "planogram compliance" (with "planogram compliance automation"). Google US autocomplete suggests "planogram compliance
// ai", "... computer vision", "... in retail" and "... meaning"; it returned nothing for "retail shelf image recognition".
// No volume, difficulty or CPC was available; none is stated.
// Angle: the work after the shelf photo (right version, missing product vs stockout, task, proof of the fix). Not a software ranking.
// Boundaries: /blog/franchise-compliance-audit-automation owns general location audits; /blog/retail-store-opening-closing-automation owns
// daily store checklists; /blog/retail-price-change-approval-automation owns prices and shelf labels;
// /blog/inventory-discrepancy-resolution-automation owns stock record errors.
// The shelf example, scenarios, store names and IDs are fictional and labeled. No links in FAQ answers.
import type { BlogArticle } from './types';

const SCI_REPORTS = 'https://www.nature.com/articles/s41598-025-27773-5';
const MSOM = 'https://pubsonline.informs.org/doi/10.1287/msom.2022.0291';
const PHYS = 'https://phys.org/news/2024-07-iot-sensors-tattle-neglect-promo.html';
const BACKROOM = 'https://www.mdpi.com/2071-1050/13/17/9490';
const HBS_IRI = 'https://www.hbs.edu/faculty/Pages/item.aspx?num=30461';
const AWS_METRICS = 'https://docs.aws.amazon.com/rekognition/latest/customlabels-dg/im-metrics-use.html';
const AWS_DETECT = 'https://docs.aws.amazon.com/rekognition/latest/customlabels-dg/detecting-custom-labels.html';
const AZ_PRODUCT = 'https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/overview-image-analysis';
const AZ_PLANOGRAM = 'https://learn.microsoft.com/en-us/answers/questions/2074041/is-planogram-compliance-api-going-to-be-deprecated';
const AZ_CUSTOM = 'https://learn.microsoft.com/en-us/azure/ai-services/custom-vision-service/overview';
const ROBOFLOW = 'https://roboflow.com/blog/planogram-compliance-detection';

const IMG = '/images/blog/retail-planogram-compliance-automation';

export const retailPlanogramComplianceAutomation: BlogArticle = {
  slug: 'retail-planogram-compliance-automation',
  title: 'Planogram Compliance Automation for Retail | Clickmasters',
  metaDescription:
    'Planogram compliance automation, step by step: check shelf photos against the right plan, tell stockouts from misplaced products, and verify every fix.',
  keywords:
    'planogram compliance, planogram compliance automation, retail planogram compliance, planogram compliance software, planogram compliance AI, planogram compliance computer vision, planogram audit, shelf audit, planogram execution, planogram vs realogram, planogram example, planogram compliance vs on-shelf availability',
  banner: {
    src: `${IMG}/banner.svg`,
    alt: 'Approved planogram beside a shelf photo with one product missing and two swapped',
    width: 1280,
    height: 420,
  },
  h1: 'Retail Planogram Compliance Automation: Shelf Audit to Verified Fix',
  excerpt:
    'Shelf photos can show what is wrong, but they do not fix it. A 14-stage planogram compliance workflow: use the right version, tell a stockout from a misplaced product, assign the fix, and prove it with a new photo. Includes a worked scoring example and a shelf audit checklist.',
  category: 'AI Workflow Automation',
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
  readMinutes: 32,
  intro: [
    'Head office approves a planogram, sends it to 200 stores and marks the reset complete. On the shelf, something else happens. One store has no stock of a new product and fills the gap with its neighbor. Another is still using last season’s layout. A third builds the promotional display a week late.',
    'Researchers measured that last problem. They tracked nearly 15,000 promotional displays from one large US retailer with sensors. About 29% never reached the sales floor, and the rest were out for only 62% of the planned time ([Zeng, Agarwal and Stamatopoulos, 2024](' + MSOM + ')). Just 2% went up and came down on schedule ([Phys.org summary](' + PHYS + ')). That is one chain in 2017 and 2018, and it covers displays rather than regular shelves. Still, it shows how far a plan and a store can drift apart.',
    '**Planogram compliance automation** closes that gap. It sends each store the right layout, checks shelf photos against it, works out why something is wrong, gives the fix to a named person, and looks again afterward. This guide covers the whole process for retail operations, merchandising and category managers, and for the consumer brands whose products sit on those shelves.',
  ],
  keyTakeaways: [
    '**A completed audit is not a compliant shelf.** Count a problem as solved only when new evidence shows the correct layout.',
    '**Check the planogram version first.** Auditing against an old layout creates false violations in every store.',
    '**A missing product is not always a stockout.** It may be in the stockroom, on another shelf, or only hidden from the camera.',
    '**One percentage hides the problem.** In our example, the same photo scores 100% or 33%, depending on the definition.',
    '**Image recognition finds; workflow fixes.** You need both, plus a person for uncertain results.',
    '**Never penalize a store** on the basis of an unconfirmed AI result.',
  ],
  sections: [
    {
      heading: 'What is a planogram?',
      blocks: [
        {
          type: 'p',
          text: 'A planogram is a diagram that shows where each product belongs on a shelf or display. Merchandising or category teams create it, and stores build the shelf to match. A typical one sets out:',
        },
        {
          type: 'list',
          items: [
            '**Position:** the fixture, the section (or bay), the shelf row, and the order from left to right.',
            '**Facings:** how many units of a product sit side by side at the front. Units stacked behind do not count as extra facings.',
            '**Space allocation:** how much of the shelf each product, brand or category gets.',
            '**Adjacency:** which products sit next to each other, such as filters beside coffee.',
            '**Display requirements:** signs, trays, and which way the pack faces.',
            '**Promotional placements:** end caps and seasonal displays, with start and end dates.',
          ],
        },
        {
          type: 'p',
          text: 'One layout rarely suits every store. A small city shop may have three bays where a suburban store has eight. Assortments differ by region, and a supplier agreement may promise extra space in some stores only. Category rules vary too: wine may be grouped by region, and baby food by age. So most chains keep **store-specific planograms**, or one version for each group of similar stores.',
        },
      ],
      subsections: [
        {
          heading: 'Planogram example: one shelf, planned and actual',
          blocks: [
            {
              type: 'figure',
              src: `${IMG}/shelf-example.svg`,
              alt: 'Planogram example, planned and actual: an illustrative coffee shelf with six products and 14 facings. The approved planogram runs from left to right: product A with 3 facings, B with 2, C with 3, D with 2, E with 2 and F with 2. The shelf photo shows no gaps, but three problems: C and D are swapped, E is missing, and F has spread into the space for E with 4 facings. The same photo gives five different scores. Facings filled: 14 of 14, 100%. Products present: 5 of 6, 83%. Correct number of facings: 4 of 6 products, 67%. In the planned position: 3 of 6 products, 50%. Everything correct: 2 of 6 products, 33%.',
              width: 960,
              height: 1180,
              caption: 'An invented shelf. It looks full, and only two of its six products are right.',
            },
            {
              type: 'p',
              text: 'The layout as planned is the **planogram**. The shelf as it was found in the photo is often called the **realogram**. Compliance is the comparison between the two.',
            },
          ],
        },
      ],
    },
    {
      heading: 'What is planogram compliance in retail?',
      blocks: [
        {
          type: 'p',
          text: 'Planogram compliance is how closely a real shelf matches the approved layout for that store on that date. The differences fall into a few types, and they do not matter equally:',
        },
        {
          type: 'table',
          caption: 'Common discrepancies and why they matter',
          head: ['What you see', 'What may be behind it', 'Why it matters'],
          rows: [
            ['Product missing from its place', 'No stock, not restocked, or delisted', 'Shoppers cannot buy it. Often the most urgent type'],
            ['Product in the wrong position', 'Old layout used, or a rushed restock', 'Harder to find; may break a supplier agreement'],
            ['Product in the wrong section', 'Returned to the wrong place', 'Close to missing, because few shoppers will look there'],
            ['Too few or too many facings', 'A neighbor spread into a gap', 'Popular items sell out sooner; the gap is hidden'],
            ['Unauthorized substitution', 'Staff filled an empty space', 'The shelf looks full while the real problem is hidden'],
            ['Promotional display not installed', 'Materials late or missing', 'The promotion is paid for, but shoppers do not see it'],
            ['Whole arrangement differs', 'Wrong or outdated version', 'Usually a planning problem, not a store problem'],
            ['Right place, wrong orientation', 'Quick restocking', 'Usually minor, unless the label or a safety text is hidden'],
          ],
        },
      ],
      subsections: [
        {
          heading: 'How to measure planogram compliance',
          blocks: [
            {
              type: 'p',
              text: 'There is no single standard formula. The guides we read divide by facings, by positions or by checklist items, so two vendors can score the same shelf differently. Here is the coffee shelf from the picture, scored five ways:',
            },
            {
              type: 'table',
              caption: 'One shelf photo, five scores (illustrative)',
              head: ['Measure', 'Formula', 'Result', 'What it misses'],
              rows: [
                ['Facings filled', 'Facings on the shelf ÷ facings planned', '14 ÷ 14 = 100%', 'Wrong products in the spaces'],
                ['Product presence', 'Planned products seen ÷ products planned', '5 ÷ 6 = 83%', 'Products in the wrong place'],
                ['Facing accuracy', 'Products with the exact facings ÷ products planned', '4 ÷ 6 = 67%', 'Order on the shelf'],
                ['Placement accuracy', 'Products in the planned position ÷ products planned', '3 ÷ 6 = 50%', 'Number of facings'],
                ['Fully correct products', 'Products with everything right ÷ products planned', '2 ÷ 6 = 33%', 'Which part is wrong'],
              ],
            },
            {
              type: 'p',
              text: 'None of these is wrong. Problems start when a report says "compliance: 83%" and nobody knows which one it is. Pick your definitions, write them down, and use the same ones in every store. Some guides divide placement by the products present (3 ÷ 5 = 60%), so that a missing item is not counted twice. That works too, as long as everybody does it.',
            },
            {
              type: 'p',
              text: '**What is a good score?** We found published "typical" figures from 40% to over 90%. They came from vendors and rarely linked to a study we could check. Measure your own stores for a few weeks and improve on that.',
            },
            {
              type: 'p',
              text: 'Settle three rules before the first score, because each one changes the result:',
            },
            {
              type: 'list',
              items: [
                '**Score the shelf as found.** Take the audit photo before anyone fixes anything. If staff tidy first, you measure the tidying.',
                '**Report hidden positions separately.** If 10 of 100 positions cannot be seen, say "90 checked, 10 not visible." Do not count them as right or wrong.',
                '**Write down the tolerance.** Decide whether 2 facings instead of 3 is a failure, and for which products.',
              ],
            },
          ],
        },
        {
          heading: 'Planogram compliance vs on-shelf availability',
          blocks: [
            {
              type: 'p',
              text: '**On-shelf availability** asks whether shoppers can buy the product. **Planogram compliance** asks whether it is where the plan says. The two can move apart. If all six coffees are on the shelf in the wrong order, availability is 100% and placement is poor. If five are perfectly placed and one is sold out, placement looks good and shoppers still leave without the sixth.',
            },
            {
              type: 'p',
              text: 'Report both, because different people fix them. Store or merchandising teams correct a layout. Replenishment solves missing stock. One blended score hides which team should act.',
            },
          ],
        },
        {
          heading: 'How often should you audit planogram compliance?',
          blocks: [
            {
              type: 'p',
              text: 'We found no independent standard. Vendor guides suggest anything from weekly to monthly, and most agree on a check after every reset. Let change and value set the pace:',
            },
            {
              type: 'table',
              caption: 'A starting schedule to adjust with your own results',
              head: ['When', 'Which stores', 'Why'],
              rows: [
                ['Once the reset deadline has passed', 'Every store that received the new layout', 'Catches wrong versions and missing fixtures early'],
                ['First day of a promotion', 'Every store in the campaign', 'A late display cannot win back its lost days'],
                ['Between resets, often', 'Fast-moving categories and high-sales stores', 'These shelves change most and matter most'],
                ['Between resets, less often', 'A rotating sample of the other stores', 'Shows slow drift without auditing everything'],
                ['Every cycle', 'A few random stores that passed', 'Tests whether the good scores are real'],
              ],
            },
            {
              type: 'p',
              text: 'Two things make a sample misleading. One is choosing stores that are easy to reach. The other is letting people check only their own work. Mix regions, store sizes and formats, and have someone from outside the store review part of the photos. If a category passes several times in a row, audit it less. If it keeps failing, find the cause before you add more audits.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Why manual planogram audits break down',
      blocks: [
        {
          type: 'p',
          text: 'A store manager with a printed layout can check one bay well. The trouble comes with scale:',
        },
        {
          type: 'list',
          items: [
            '**Nobody knows which version is current.** The store printed the layout in March, and it changed in April.',
            '**Photos disappear into chat groups.** They carry no bay number, and nobody can find them a month later.',
            '**Scores depend on the person.** One manager marks a shelf "mostly fine," and another fails it.',
            '**Products are named loosely.** "The blue one is missing" does not identify a SKU, so someone has to call the store.',
            '**Results are typed in again.** Head office sees them days later, when the shelf has already changed.',
            '**Findings have no owner.** The report lists 40 problems and assigns none.',
            '**"Fixed" means someone said so.** No new photo is taken, and the same issue returns on the next visit.',
          ],
        },
        {
          type: 'p',
          text: 'Multiply that by 200 stores and 30 categories, and head office has thousands of photos but cannot answer a simple question: which shelves are wrong today, and who is fixing them?',
        },
      ],
    },
    {
      heading: 'The automated planogram compliance workflow in 14 stages',
      blocks: [
        {
          type: 'figure',
          src: `${IMG}/workflow.svg`,
          alt: 'Automated retail planogram compliance and corrective action workflow: thirteen steps from approved planogram to closure, with an exception path. 1 Approved planogram, approved by a person; if no version is valid for the store, the audit stops. 2 Store audit assignment, automated; an audit that is not started is escalated. 3 Shelf image capture by the store team; a blocked shelf is postponed with a reason. 4 Image quality check, automated; a poor image is retaken and the store is not scored. 5 Product recognition by computer vision; an uncertain match goes to a person. 6 Planogram comparison by rules; if nearly everything differs, suspect the version. 7 Discrepancy classification by rules; anything that fits no category goes to a reviewer. 8 Inventory context check; a product that is not in stock becomes a replenishment case, not a store fault. 9 Corrective task assignment, automated; if the owner is away, the task is reassigned. 10 Store correction by the store team; overdue work is escalated. 11 Follow-up image by the store team; an old photo or the wrong bay is rejected. 12 Compliance verification by computer vision and a reviewer; if it is still wrong, the same task reopens. 13 Closure and reporting. The exception path covers poor image quality, uncertain recognition, product unavailable, wrong planogram version, correction not completed and verification failure. Finding a problem is not fixing it, and done is not verified.',
          width: 960,
          height: 3600,
          caption: 'From approved planogram to verified closure. Each red line leads to the exception path.',
        },
        {
          type: 'p',
          text: 'The tables below describe 14 stages, so the numbers differ slightly from the diagram. For each stage they show what starts it, what it needs, what automation does, where a person decides, and what to keep as evidence.',
        },
      ],
      subsections: [
        {
          heading: 'Stages 1 to 3: the right plan and a usable photo',
          blocks: [
            {
              type: 'table',
              caption: 'Version control, scheduling and image capture',
              head: ['Stage', 'Starts when', 'Needs', 'Automation does', 'Person decides', 'Keep'],
              rows: [
                ['1. Planogram collection and version control', 'A layout is approved or changed', 'Planogram ID, version, store, category, fixture, effective date, product list', 'Publishes the right version to each store and retires the old one', 'Merchandising approves the layout', 'Every version, with its dates'],
                ['2. Audit scheduling', 'A date, reset or campaign arrives', 'Store list, region, category, priority, audit frequency', 'Creates and assigns the audit tasks', 'Which stores and categories come first', 'Who was asked, and when'],
                ['3. Shelf image capture', 'The store opens the task', 'Store and bay ID, photo instructions', 'Guides the photo, adds the time and location, checks quality', 'Store reports a blocked shelf', 'Original photo and its details'],
              ],
            },
            {
              type: 'p',
              text: '**Match by date, not by "latest."** A store photographed on Friday must be compared with the version in force on Friday, even if a new one starts on Monday. If one store suddenly fails on nearly every product, check the version before you contact the store.',
            },
            {
              type: 'p',
              text: '**Set photo rules that staff can follow.** Stand square to the shelf. Include the full height of the bay. Avoid glare from cooler doors. For a long shelf, take overlapping photos from left to right. Keep shoppers and staff out of the picture. Ask for a live photo, not one from the gallery.',
            },
            {
              type: 'p',
              text: '**Treat a bad photo as a bad photo.** If the image is blurred, dark or cut off, ask for another one while the employee is still at the shelf. Do not score it. An unreadable image says nothing about the store’s compliance.',
            },
          ],
        },
        {
          heading: 'Stages 4 to 6: from photo to finding',
          blocks: [
            {
              type: 'table',
              caption: 'Recognition, comparison and classification',
              head: ['Stage', 'Starts when', 'Needs', 'Automation does', 'Person decides', 'Keep'],
              rows: [
                ['4. Product recognition and shelf analysis', 'A photo passes the quality check', 'Reference images for each product', 'Finds shelf rows, products, positions and facings', 'Names products the model does not know', 'Result, confidence and model version'],
                ['5. Planogram comparison', 'Recognition finishes', 'The version valid on the photo date', 'Lists missing, moved, extra and unauthorized products', 'Results below the confidence limit', 'Planned and observed, side by side'],
                ['6. Discrepancy classification', 'A difference is confirmed', 'Category rules', 'Labels it as placement, facings, missing, possible stockout, substitution, display, image problem or uncertain', 'Anything that fits no label', 'Label and the rule used'],
              ],
            },
            {
              type: 'p',
              text: 'Several techniques share this work. **Object detection** draws a box around each product. **Image classification** decides which product is in the box. **Segmentation** separates the shelf rows or outlines items. **OCR** reads text such as a size or a shelf label. **Barcode scanning** can settle a doubtful case, if the barcode faces the camera. Software then arranges the results into rows and compares them with the plan.',
            },
            {
              type: 'p',
              text: '**Ask what the photo is compared with.** Some demos never use your planogram. One published tutorial explains that "rather than comparing against a predefined layout document, the system audits general shelf organization" ([Roboflow](' + ROBOFLOW + ')). That can spot gaps and mess. It cannot tell you that your coffee is in the wrong order.',
            },
            {
              type: 'p',
              text: '**Let confidence choose the route.** A clear result on a simple case can pass automatically. A doubtful one goes to a reviewer. High-impact findings, such as a missing product in a paid display, can go to a reviewer even when the model is sure.',
            },
          ],
        },
        {
          heading: 'Stages 7 and 8: add the business context',
          blocks: [
            {
              type: 'table',
              caption: 'Data checks and scoring',
              head: ['Stage', 'Starts when', 'Needs', 'Automation does', 'Person decides', 'Keep'],
              rows: [
                ['7. Inventory and product data check', 'A finding could have a stock or data cause', 'Store stock, SKU, store assortment, recent deliveries and sales, approved substitutes', 'Confirms the product should be there, and whether the store has it', 'Conflicting records', 'The stock record used, with its time'],
                ['8. Compliance scoring and priority', 'Findings are confirmed', 'Your score definitions, priority products, campaign dates', 'Calculates each part of the score and ranks the findings', 'The weights and priorities', 'Score, its parts and the rules in force'],
              ],
            },
            {
              type: 'p',
              text: 'Stage 7 prevents bad tasks. An approved substitute is not a violation. A product that this store does not carry is a planogram error, not a store error. For a product that is simply not there, use the decision table in the next section.',
            },
            {
              type: 'p',
              text: 'In stage 8, always show the parts behind the number: presence, placement, facings, promotional execution and priority products. Rank by effect, not by count. One missing best seller deserves attention before six packs that face the wrong way.',
            },
          ],
        },
        {
          heading: 'Stages 9 to 12: from task to verified fix',
          blocks: [
            {
              type: 'table',
              caption: 'Assignment, escalation, correction and verification',
              head: ['Stage', 'Starts when', 'Needs', 'Automation does', 'Person decides', 'Keep'],
              rows: [
                ['9. Corrective-action creation', 'A finding needs action', 'Shelf location, product ID, expected and observed position, photo', 'Creates one task with the fix, owner, priority and due date', 'Findings to accept as they are', 'The task and its source finding'],
                ['10. Notification and escalation', 'A task is created, or its due date nears', 'Shift schedule, backup owner, escalation rules', 'Notifies, reminds, reassigns, then tells the regional manager', 'Extensions, and how to solve blockers', 'Each reminder and handover'],
                ['11. Correction and follow-up evidence', 'The store starts the fix', 'Clear instructions, and the stock or materials', 'Asks for a new photo of the same bay', 'Store fixes it, or says why it cannot', 'New photo, name and time'],
                ['12. Verification and closure', 'New evidence arrives', 'The planogram version now in force', 'Compares the new photo, then closes or reopens the task', 'Uncertain or high-priority results', 'Before, after, result and verifier'],
              ],
            },
            {
              type: 'p',
              text: 'A useful task leaves no questions: "Bay 3, shelf 2. Swap Dark Roast and Breakfast Blend. Dark Roast goes third from the left with 3 facings. Due today at 4 p.m. Photo attached." "Fix coffee shelf" is not a task.',
            },
            {
              type: 'p',
              text: '**The cause decides the owner.** The store manager owns placement and facings. Replenishment owns missing stock. Merchandising owns a layout that does not fit the fixture, and the product data team owns a wrong code or size. In some categories, a supplier or distributor fills the shelf, so agree in advance who receives those tasks.',
            },
            {
              type: 'p',
              text: '**The completion button is not proof.** It moves the task to "waiting for verification," nothing more. The new photo must be taken after the task was created, show the same bay, and pass the same comparison. If it fails, reopen the same task so the history stays together. If it fails twice, stop sending reminders and find out why.',
            },
          ],
        },
        {
          heading: 'Stages 13 and 14: report, then fix the cause',
          blocks: [
            {
              type: 'table',
              caption: 'Reporting and improvement',
              head: ['Stage', 'Starts when', 'Needs', 'Automation does', 'Person decides', 'Keep'],
              rows: [
                ['13. Management reporting', 'Daily or weekly', 'Findings, tasks and verification results', 'Shows stores, regions, categories, overdue work, open displays and repeat errors', 'Where to send help', 'The report and its definitions'],
                ['14. Continuous improvement', 'The same problem repeats', 'Closed findings by cause, product and store', 'Groups repeats and opens an improvement task', 'What to change', 'The change, and whether repeats fell'],
              ],
            },
            {
              type: 'p',
              text: 'Look at how a problem is spread. If one store fails on many products, it may need training or staff. If many stores fail on the same product, suspect the planogram: the instructions are confusing, the pack does not fit the space, or the size in the product master data is wrong. Our guide to [automated data quality monitoring](/blog/automated-data-quality-monitoring) covers that last cause.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Missing from the shelf: stockout or something else?',
      blocks: [
        {
          type: 'p',
          text: 'A camera can report that a product is not visible. It cannot say why. In one well-known study, 25% of the out-of-stock cases involved products that were somewhere in the store, such as the backroom, but not on the shelf ([Bixler and Honhon, 2021, citing Corsten and Gruen](' + BACKROOM + ')). Reordering would not have solved those cases.',
        },
        {
          type: 'p',
          text: 'The stock record may be wrong too. A study of nearly 370,000 inventory records from 37 stores of one retailer found 65% to be inaccurate ([DeHoratius and Raman, 2008](' + HBS_IRI + ')). That is one chain, some years ago, and it counts any mismatch, however small. The lesson still holds: use the stock record as a clue, and have someone look.',
        },
        {
          type: 'table',
          caption: 'Which task to create when a product is not on the shelf',
          head: ['Stock record', 'Check in the store', 'Likely cause', 'Create this'],
          rows: [
            ['In stock', 'Found in the stockroom', 'Shelf was not refilled', 'Replenishment task for the store, due today'],
            ['In stock', 'Found on another shelf', 'Product is misplaced', 'Merchandising task for the store'],
            ['In stock', 'Not found', 'Record is probably wrong (phantom inventory)', 'Stock count; do not blame the shelf team'],
            ['None, delivery due', 'Not needed', 'Stockout that is already being solved', 'Keep the space, and check again after the delivery'],
            ['None, nothing on order', 'Not needed', 'Ordering or supplier problem', 'Escalation to the replenishment team'],
            ['Not in this store’s assortment', 'Not needed', 'Wrong planogram or product data', 'Correction for merchandising; cancel the finding'],
            ['Any', 'It is on the shelf', 'Camera missed it, or the photo is old', 'Close as a recognition error, and save the image'],
          ],
        },
        {
          type: 'p',
          text: 'When the record and the shelf disagree, the next steps are in our guide to [resolving inventory discrepancies](/blog/inventory-discrepancy-resolution-automation). If a product keeps running out, the cause may be earlier in the chain, in [demand forecasting and ordering](/blog/ai-demand-forecasting).',
        },
        {
          type: 'p',
          text: '**If you are a brand and not the retailer,** you may not have access to the store’s stock record. Your field rep’s check in the store then becomes the main evidence, and the task may be a request to the store manager rather than an instruction.',
        },
      ],
    },
    {
      heading: 'Three planogram compliance examples, step by step',
      blocks: [
        {
          type: 'callout',
          title: 'These scenarios are hypothetical',
          text: 'Marlow & Finch Market, its 60 stores, and every product, person and time below are invented to show the workflow. They are not Clickmasters customers, projects or results.',
        },
      ],
      subsections: [
        {
          heading: 'Scenario 1: a product in the wrong shelf position',
          blocks: [
            {
              type: 'list',
              ordered: true,
              items: [
                '**Capture.** Store 14 photographs coffee bay 3 at 9:10 a.m. The image passes the quality check.',
                '**Compare.** The system uses version 7, valid since Monday. It finds Breakfast Blend in third place and Dark Roast in fourth. The plan has them the other way round.',
                '**Check confidence.** The two packs look alike, so the result falls below the automatic limit. A reviewer enlarges the photo, reads the labels and confirms the swap.',
                '**Assign.** The workflow creates a placement task for the grocery lead, due at 4:00 p.m., with both positions and the photo. Stock is not the cause, so no order is raised.',
                '**Correct.** The lead swaps the products and takes a new photo at 1:25 p.m.',
                '**Verify.** The new photo matches version 7. The task closes with both images on record.',
              ],
            },
            {
              type: 'p',
              text: 'Later that week, 11 other stores show the same swap. The monthly review finds that the printed planogram uses nearly identical pictures for the two products. Merchandising adds the product names in large type. Retraining 12 stores would have missed the cause.',
            },
          ],
        },
        {
          heading: 'Scenario 2: a product missing from the shelf',
          blocks: [
            {
              type: 'p',
              text: 'In the same photo, Espresso Roast is absent, and Vanilla has spread into its space. The shelf looks full, so a quick glance would pass it. The workflow checks the stock record before it creates any task: 6 units in store, last sale 12 days ago. The product usually sells every day.',
            },
            {
              type: 'list',
              items: [
                '**If the units are in the stockroom,** the store gets a replenishment task: refill Espresso Roast and bring Vanilla back to 2 facings.',
                '**If nobody can find them,** the record is probably wrong. The store counts the product, and the inventory team investigates. Until the record is corrected, the system may not reorder, because it believes there are 6 units.',
                '**If the record had shown zero with a delivery on Thursday,** the workflow would hold the space and check again after the delivery.',
              ],
            },
            {
              type: 'p',
              text: 'Here, the stockroom is empty. The count confirms zero, the record is corrected, and a replenishment order goes out. The shelf finding stays open until a photo shows Espresso Roast in its place. The store is not marked down for poor merchandising.',
            },
          ],
        },
        {
          heading: 'Scenario 3: a promotional display that is not finished',
          blocks: [
            {
              type: 'p',
              text: 'A fall promotion needs an end cap with four products, a header sign and price cards from October 1 to October 28. The campaign planogram has its own ID and dates, so the workflow assigns a display audit to all 60 stores for the first morning.',
            },
            {
              type: 'list',
              ordered: true,
              items: [
                '**Find the gaps.** Store 31’s photo shows the four products but no header sign and no price cards.',
                '**Split the work.** The price cards are in the store office, so they become a store task for the same day. The sign never arrived, so it becomes a task for the marketing supplier. Each has its own owner and due date.',
                '**Escalate.** The supplier cannot deliver before October 5. The regional manager approves a printed temporary sign and records the decision.',
                '**Verify in steps.** A photo on October 1 confirms the price cards and the temporary sign. Another on October 5 confirms the real one. Only then is the display marked compliant.',
                '**Check the end date.** A last task on October 29 confirms that the display has been taken down and the regular layout is back.',
              ],
            },
            {
              type: 'p',
              text: 'If a supplier is paying for the display, keep these dated photos. They show what was in place and when, which helps when [trade promotion deductions](/blog/trade-promotion-deduction-automation) are questioned.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Computer vision vs workflow automation',
      blocks: [
        {
          type: 'p',
          text: 'Computer vision turns a photo into data. Workflow automation turns that data into action. Retailers who buy only the first often end up with an accurate list of problems that nobody works on:',
        },
        {
          type: 'table',
          caption: 'Who does what',
          head: ['Step', 'Computer vision', 'Workflow automation', 'People'],
          rows: [
            ['Image capture', 'Checks sharpness and coverage', 'Assigns the audit and records store and time', 'Take the photo'],
            ['Product recognition', 'Identifies products and facings', 'Sends uncertain results to review', 'Confirm doubtful products'],
            ['Planogram comparison', 'Supplies what was observed', 'Selects the right version and applies the rules', 'Approve the planogram'],
            ['Compliance scoring', 'No role', 'Calculates each part of the score', 'Set definitions and priorities'],
            ['Task creation and notices', 'No role', 'Creates, assigns and reminds', 'Do the work'],
            ['Escalation', 'No role', 'Moves overdue work up a level', 'Solve the blocker'],
            ['Verification', 'Reads the new photo', 'Compares, then closes or reopens', 'Check high-priority fixes'],
            ['Reporting', 'No role', 'Collects results across stores', 'Decide what to change'],
          ],
        },
        {
          type: 'p',
          text: 'You can also start without computer vision. Versioned planograms, guided photos, human review and verified tasks already solve much of the problem. Image recognition then makes the checking faster.',
        },
      ],
      subsections: [
        {
          heading: 'Planogram software, compliance software or a custom workflow?',
          blocks: [
            {
              type: 'table',
              caption: 'Three types of tool that are often confused',
              head: ['Type', 'Main job', 'Choose it when'],
              rows: [
                ['Planogram software', 'Designs layouts and plans shelf space', 'You need to create or improve planograms'],
                ['Planogram compliance software', 'Captures shelf photos, compares and scores them; some tools also assign tasks', 'Your process is fairly standard and the product fits it'],
                ['Custom workflow', 'Connects the tools you already have, with your own rules for stock checks, ownership and proof', 'Findings get lost between systems, or approvals cross teams'],
              ],
            },
            {
              type: 'p',
              text: 'Before you buy compliance software, ask the vendor these questions:',
            },
            {
              type: 'list',
              items: [
                'Is the photo compared with our planogram, or with general shelf rules?',
                'What accuracy did you measure, on whose products, and can we repeat the test in our stores?',
                'How does the system choose the planogram version for a given store and date?',
                'What happens to a low-confidence result?',
                'Can it read store stock before it creates a task?',
                'After a fix, is the new photo compared automatically, or is it only stored?',
                'Can we export our photos, findings and reference images if we leave?',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Planogram compliance AI: limits and human review',
      blocks: [
        {
          type: 'p',
          text: 'Published results can be impressive. They also show why review matters. A 2025 study of a system designed for 7-Eleven stores in Taiwan reported 94.6% precision and 93.0% recall for product detection ([Scientific Reports](' + SCI_REPORTS + ')). Recall of 93% means that about 7 of every 100 products were not detected. In a real audit, each of those can look like a missing product. Detection only finds a product. Deciding which product it is comes next, and that step can add errors of its own. The same authors write that "product occlusion is common in retail shelves, affecting accurate planogram compliance checks."',
        },
        {
          type: 'table',
          caption: 'What confuses shelf recognition, and how to respond',
          head: ['Problem', 'What can go wrong', 'Response'],
          rows: [
            ['Similar packaging', 'Two flavors or sizes are mixed up', 'Review that pair, or scan the barcode'],
            ['Packaging redesign', 'A correct product is "unknown" or "missing"', 'Add new reference images before the launch date'],
            ['Poor lighting or glare', 'Labels cannot be read', 'Retake the photo'],
            ['Blocked or partly visible shelf', 'Hidden products count as missing', 'Mark the area as not visible, and retake'],
            ['Wrong camera angle', 'Positions and facings are miscounted', 'Guide the shot, and retake'],
            ['Product moved by a shopper', 'A one-minute mess becomes a violation', 'Record it as found, fix it on the spot, and act only on repeats'],
            ['Store-specific layout', 'A correct shelf fails', 'Fix the link between store and planogram'],
            ['Outdated reference data', 'Delisted items expected, new ones unknown', 'Update references with each assortment change'],
          ],
        },
        {
          type: 'p',
          text: 'The choice of tool matters as well. Microsoft says its general Custom Vision service "isn’t optimal for detecting subtle differences in images" ([Microsoft Learn](' + AZ_CUSTOM + ')). Its example is small cracks and dents, but two flavors of one brand can be just as close. The service also has a setting tuned for retail items, so test any tool on your own look-alike packs before you decide.',
        },
      ],
      subsections: [
        {
          heading: 'What a confidence score does and does not mean',
          blocks: [
            {
              type: 'p',
              text: 'A confidence score shows how sure the model is. It is not a guarantee, and 90% confidence does not mean that the result is right nine times out of ten unless you have tested that on your own shelves. You also have to choose a trade-off. AWS explains that a higher threshold generally gives more correct predictions but misses more real items, and a lower one does the opposite ([AWS docs](' + AWS_METRICS + ')). It also lets you apply a separate threshold to each label ([AWS docs](' + AWS_DETECT + ')), which helps with look-alike products.',
            },
            {
              type: 'list',
              items: [
                '**Send uncertain results to a trained reviewer,** and do not count them against the store in the meantime.',
                '**Check a random sample of the confident results too.** That is the only way to find errors the model is sure about.',
                '**Let stores dispute a finding** with one tap and a photo.',
                '**Feed corrections back.** Save each reviewed image with the right answer. Use it to update the reference data, then retest before the new model goes live.',
                '**Keep the reasons apart.** "Bad photo," "wrong product," "old planogram" and "approved exception" need different fixes.',
              ],
            },
          ],
        },
        {
          heading: 'Plan for the day your vision service changes',
          blocks: [
            {
              type: 'p',
              text: 'Microsoft once offered product recognition for shelf photos, with planogram matching. The preview was retired on March 31, 2025, and calls to it now fail ([Microsoft Learn](' + AZ_PRODUCT + ')). A Microsoft moderator confirmed that the planogram API was included, and pointed users to Custom Vision ([Microsoft Q&A](' + AZ_PLANOGRAM + ')). Custom Vision now has its own planned retirement, with support for existing customers until [September 25, 2028](' + AZ_CUSTOM + '). The wider Image Analysis service is due to [shut down on the same day](' + AZ_PRODUCT + '). A team that followed the advice would have to move twice in less than four years.',
            },
            {
              type: 'p',
              text: 'The lesson is not about one company. Keep your planograms, reference images, comparison rules and task history in systems you control. Then the recognition service is a part you can replace, and not the foundation of the process.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Integration architecture: what to connect',
      blocks: [
        {
          type: 'table',
          caption: 'Systems involved and what each one provides',
          head: ['System', 'Role in the workflow'],
          rows: [
            ['Planogram, merchandising or category management software', 'Approved layouts, versions and effective dates'],
            ['Product information management (PIM)', 'SKU, barcode, pack size and product images'],
            ['ERP and inventory management', 'Stock by store, deliveries, orders and store assortment'],
            ['POS', 'Recent sales: a clue that a "stocked" product is not on the shelf'],
            ['Mobile audit app', 'Guided photos, store and bay ID, offline capture'],
            ['Computer vision service', 'Products, positions, facings and confidence'],
            ['Task management and team chat', 'Owners, due dates, reminders and escalation'],
            ['Business intelligence', 'Trends by store, region and category'],
          ],
        },
        {
          type: 'p',
          text: 'Data can move in three ways. An **API** lets the workflow ask for something when it needs it, such as the stock of one product. A **webhook** lets a system announce an event, such as a new photo. A **scheduled sync** copies data at set times. It is fine for planograms, but risky for stock: yesterday’s number may be wrong by noon, so show its age on the task.',
        },
        {
          type: 'list',
          items: [
            '**Native connector:** built and supported by the software vendor. Use it if it carries the fields you need.',
            '**API-based integration:** built for you on documented APIs. It is more flexible, and someone has to maintain it.',
            '**Custom integration:** for systems with no suitable API, often through file exports. Many planograms still travel this way.',
          ],
        },
        {
          type: 'p',
          text: 'The hardest part is usually identity. The planogram, the PIM and the stock system must use the same product code and the same store code. Agree on those first. Our [data and integration services](/services/data-and-integration) cover this work, and our guide to [product content syndication](/blog/product-content-syndication-automation) explains how to keep product data consistent. Shelf labels and prices need their own process: see [retail price change approval](/blog/retail-price-change-approval-automation).',
        },
      ],
    },
    {
      heading: 'KPIs for planogram compliance',
      blocks: [
        {
          type: 'table',
          caption: 'Twelve measures and how to read them',
          head: ['KPI', 'Formula', 'How to read it'],
          rows: [
            ['Planogram compliance rate', 'Fully correct products ÷ products planned', 'State the definition beside the number'],
            ['Placement accuracy', 'Products in the planned position ÷ products planned', 'A sudden drop in one category may mean a wrong version'],
            ['Facing accuracy', 'Products with the exact facings ÷ products planned', 'Low facings next to a gap often mean a stock problem'],
            ['Product presence rate', 'Planned products seen ÷ products planned', 'This is visibility on the shelf, not stock'],
            ['Audit completion rate', 'Audits done on time ÷ audits due', 'Shows activity only. It says nothing about the shelf'],
            ['Recognition review rate', 'Results sent to a person ÷ all results', 'Very low may mean the limit is too loose'],
            ['Corrective-action completion rate', 'Tasks reported done on time ÷ tasks due', 'Compare it with the verified rate'],
            ['Average time to resolve', 'Total time from finding to verified fix ÷ fixes verified', 'Stop the clock at verification, not at "done"'],
            ['Reopened task rate', 'Tasks reopened ÷ tasks checked', 'High means unclear instructions or blocked work'],
            ['Promotional display compliance', 'Displays verified complete by the start date ÷ displays planned', 'Measure at the start; late displays lose selling days'],
            ['Repeat discrepancy rate', 'Same store, product and problem within 30 days ÷ findings', 'Shows causes that were never fixed'],
            ['Corrections verified with evidence', 'Fixes confirmed by new evidence ÷ fixes reported', 'The best test of whether the process works'],
          ],
        },
        {
          type: 'p',
          text: 'Two cautions. First, leave unreadable photos out of the compliance rate and report them separately. Second, be careful with sales claims. In the display study from the introduction, displays lifted sales of the promoted products 2.3% more when they were up during the campaign than during a non-campaign week ([Phys.org](' + PHYS + ')). That is a real effect, but far smaller than many vendor promises, and it covers displays at one retailer. Price, season and weather change sales too. To learn your own number, compare similar stores with and without the new process. Our [reporting automation services](/services/ai-reporting-automation) can help once the definitions are agreed.',
        },
      ],
    },
    {
      heading: 'How to automate planogram compliance checks: a nine-step rollout',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Choose priority stores and categories.** Start where layouts change often or where missing products cost the most.',
            '**Clean up versions and product codes.** Give every planogram an ID, a version and dates. Match SKUs across systems.',
            '**Define the audit and the photo standard.** Decide what counts as a violation, which tolerances apply, and what a usable photo looks like.',
            '**Pick a limited pilot.** One category in 5 to 10 stores is enough. Mix large, small, old and new stores.',
            '**Introduce recognition and classification.** Have a person check the same shelves, and compare the results. Do not send AI findings to stores yet.',
            '**Connect findings to tasks.** Turn on owners, due dates and escalation, along with the stock check.',
            '**Require follow-up evidence and verification.** Test it on purpose: submit an old photo or the wrong bay, and confirm that it is rejected.',
            '**Expand by category, then by store.** Each new category brings new packaging, so test it again.',
            '**Review accuracy and results continuously.** Recheck after packaging changes, new fixtures or a model update.',
          ],
        },
        {
          type: 'p',
          text: 'Do not skip the pilot. A 5% false alarm rate is a small nuisance in 5 stores. Across 200 stores with 300 checks each, it is 3,000 wrong findings, and store teams will stop trusting the system. After launch, [monitor the automation itself](/blog/ai-automation-monitoring), because a stopped sync can look like a week of perfect shelves.',
        },
      ],
      subsections: [
        {
          heading: 'Shelf audit checklist',
          blocks: [
            {
              type: 'p',
              text: 'This works on paper today, and can become the rules of your workflow later:',
            },
            {
              type: 'list',
              items: [
                'The planogram ID and version match this store and today’s date.',
                'The first photo shows the shelf as found, before any fixes.',
                'The fixture has the same number of shelves as the plan.',
                'Every planned product is visible. Each missing one has a reason: stockroom, no stock, not found or not carried.',
                'Products are in the planned order, in the right section.',
                'Facings match the plan, and no product has spread into another’s space.',
                'There are no products outside the approved list, apart from approved substitutes.',
                'Labels face forward, and each shelf label belongs to the product above it.',
                'Promotional products, signs and materials are complete and within their dates.',
                'Photos show the full bay, with the store, bay, time and name recorded.',
                'Each problem has one owner and one due date.',
                'Earlier problems in this bay were rechecked, with a new photo.',
              ],
            },
            {
              type: 'p',
              text: 'Daily routines, such as walking the floor before opening, belong in a separate list. See our guide to [retail store opening and closing](/blog/retail-store-opening-closing-automation).',
            },
          ],
        },
      ],
    },
    {
      heading: 'Common planogram audit mistakes',
      blocks: [
        {
          type: 'table',
          caption: 'Ten mistakes and how to avoid them',
          head: ['Mistake', 'Do this instead'],
          rows: [
            ['Comparing the shelf with the wrong version', 'Select the version by store and photo date'],
            ['Calling every missing product a stockout', 'Check the record and the stockroom first'],
            ['Treating uncertain AI results as violations', 'Send them to a reviewer, and do not score them yet'],
            ['Accepting poor photos', 'Check quality while the employee is still at the shelf'],
            ['Reporting one overall score', 'Show presence, placement, facings and displays separately'],
            ['Creating tasks without an owner', 'Name one person and one backup'],
            ['Closing tasks without new evidence', 'Require a new photo that passes the comparison'],
            ['Ignoring product master data', 'Fix codes, sizes and images before you add AI'],
            ['Using one layout for every store', 'Link planograms to real fixtures and assortments'],
            ['Automating audits but not the fixes', 'Design the corrective process first, then speed up the checking'],
          ],
        },
      ],
    },
    {
      heading: 'How Clickmasters can help',
      blocks: [
        {
          type: 'p',
          text: 'Clickmasters is a business automation company. We do not sell a shelf-recognition product or planogram design software. We can build the process around the tools you choose: getting the right version to each store, collecting photos, checking stock data, assigning fixes, escalating late work, and recording proof. That is the kind of work described in our [workflow automation services](/services/ai-workflow-automation) and on our page about [automation for retail](/solutions/ai-workflow-automation/for-retail).',
        },
        {
          type: 'p',
          text: 'The company was founded in 2022 and has delivered more than 1,000 projects across many kinds of work. They are not all retail projects, and that number does not refer to planogram or computer vision work. If standard software does not fit your rules, [custom AI development](/services/custom-ai-development) is one option. If the steps and owners are still unclear, start with [business process automation](/services/business-process-automation).',
        },
        {
          type: 'callout',
          title: 'Start with one category',
          text: 'Bring the last audit of one category, from a few stores, to a [free automation audit](/free-automation-audit). We will follow each finding from the photo to the fix and mark where it waited, who owned it, and whether anyone checked the result. Then we will tell you what your current tools can already do, and where automation would help.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is planogram compliance?',
      answer:
        'Planogram compliance is how closely a real store shelf matches the approved layout for that store and date. It covers whether the right products are present, in the right position, with the right number of facings, and whether promotional displays are set up as planned.',
    },
    {
      question: 'How does automated planogram compliance work?',
      answer:
        'A store takes guided shelf photos. Software identifies the products, compares them with the planogram version in force, and lists the differences. Workflow rules check stock data, assign a fix to a named person, and ask for a new photo. The task closes only when that photo shows the correct layout.',
    },
    {
      question: 'How does AI detect incorrect product placement?',
      answer:
        'A detection model finds each product in the photo, and a recognition model matches it to a SKU. The software arranges the results by shelf row and order, then compares that sequence with the planogram. Products in a different position are flagged, and uncertain matches should go to a person.',
    },
    {
      question: 'What is the difference between planogram software and planogram compliance automation?',
      answer:
        'Planogram software is used to design shelf layouts and plan space. Planogram compliance automation checks whether stores have followed those layouts, then manages the corrections. One creates the plan, and the other confirms that it was carried out.',
    },
    {
      question: 'Can computer vision identify missing products on shelves?',
      answer:
        'It can show that an expected product is not visible in the photo. It cannot confirm a stockout by itself. The product may be in the stockroom, on another shelf, hidden behind something, or missed by the model. Check the stock record and the store before you reorder.',
    },
    {
      question: 'How do retailers monitor planogram compliance across multiple stores?',
      answer:
        'They use one set of definitions, versioned planograms and scheduled photo audits in every store. A central dashboard shows the results by store, region and category, along with overdue fixes and repeat problems. Regional managers then visit the stores that need help, instead of visiting all of them equally.',
    },
    {
      question: 'How can stores verify that merchandising issues have been corrected?',
      answer:
        'Take a new photo of the same bay after the fix and compare it with the current planogram. The photo should carry the store, bay, time and name. High-priority fixes can also be checked by a second person. If the shelf is still wrong, reopen the original task.',
    },
    {
      question: 'What data is required for automated shelf audits?',
      answer:
        'You need approved planograms with versions and dates, a product list with SKUs and current pack images, store and fixture codes, and the assortment for each store. Stock levels, recent deliveries and sales data are also needed to tell a stockout from a shelf that was not refilled.',
    },
    {
      question: 'Can planogram audits work without perfect shelf images?',
      answer:
        'Yes, if the process handles imperfect images honestly. Check quality when the photo is taken, and ask for another if it is blurred, dark or cut off. Mark hidden areas as not visible rather than missing. Send doubtful results to a person, and leave unreadable photos out of the score.',
    },
  ],
  related: [
    { href: '/solutions/ai-workflow-automation/for-retail', label: 'Workflow automation for retail' },
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/services/custom-ai-development', label: 'Custom AI development services' },
    { href: '/blog/retail-store-opening-closing-automation', label: 'Retail store opening and closing' },
    { href: '/blog/inventory-discrepancy-resolution-automation', label: 'Inventory discrepancy resolution' },
  ],
  sources: [
    { label: 'Scientific Reports (2025): Real-time retail planogram compliance application using computer vision and virtual shelves', url: SCI_REPORTS, checked: '2027-01-01' },
    { label: 'Zeng, Agarwal and Stamatopoulos (2024): Promotional Inventory Displays, M&SOM 26(5)', url: MSOM, checked: '2027-01-01' },
    { label: 'Phys.org: IoT sensors tattle on stores that neglect promo displays', url: PHYS, checked: '2027-01-01' },
    { label: 'Bixler and Honhon (2021): Backrooms, Inventory Record Inaccuracies, and Waste, Sustainability 13(17)', url: BACKROOM, checked: '2027-01-01' },
    { label: 'DeHoratius and Raman (2008): Inventory Record Inaccuracy, Management Science 54(4)', url: HBS_IRI, checked: '2027-01-01' },
    { label: 'Amazon Rekognition Custom Labels: Metrics for evaluating your model', url: AWS_METRICS, checked: '2027-01-01' },
    { label: 'Amazon Rekognition Custom Labels: Analyzing an image with a trained model', url: AWS_DETECT, checked: '2027-01-01' },
    { label: 'Microsoft Learn: What is Image Analysis? (Product Recognition retirement)', url: AZ_PRODUCT, checked: '2027-01-01' },
    { label: 'Microsoft Q&A: Is Planogram Compliance API going to be deprecated?', url: AZ_PLANOGRAM, checked: '2027-01-01' },
    { label: 'Microsoft Learn: What is Custom Vision?', url: AZ_CUSTOM, checked: '2027-01-01' },
    { label: 'Roboflow: Planogram Compliance Detection tutorial', url: ROBOFLOW, checked: '2027-01-01' },
  ],
};
