// content/blog/1099-automation.ts
// Research, keyword ownership and sources: content/seo-content/blog-1099-automation-seo/README.md
// Primary keyword: "1099 automation" (suggested by Google and DuckDuckGo). Secondary: 1099 vendor, 1099 threshold 2026,
// request a W-9 from a vendor, TIN matching, backup withholding, B notice, 1099 process in accounts payable.
// Scope: the buyer-side (payer) process from W-9 request to filed 1099-NEC/1099-MISC for supplier payments. Supplier
// approval belongs to /blog/vendor-onboarding-automation; invoice coding to /blog/non-po-invoice-processing-automation.
// Not covered: payroll, 1099-K issuing, 1042-S detail, state rules (readers are told to check).
// TIME-SENSITIVE: thresholds, penalties, due dates and the FIRE-to-IRIS change were read on irs.gov on 29 Dec 2026.
// Recheck every January. Due dates: 31 Jan 2027 and 28 Feb 2027 are Sundays, so the next business day applies.
// Vendor blog figures were not used. The Maple Ridge / Dana Ortiz example is fictional and labeled. No links in FAQs.
import type { BlogArticle } from './types';

const IRS_1099 = 'https://www.irs.gov/instructions/i1099mec';
const IRS_GENERAL = 'https://www.irs.gov/instructions/i1099gi';
const IRS_W9_REQUESTER = 'https://www.irs.gov/instructions/iw9';
const IRS_REVPROC = 'https://www.irs.gov/pub/irs-drop/rp-26-35.pdf';
const IRS_FIRE = 'https://www.irs.gov/e-file-providers/filing-information-returns-electronically-fire';
const IRS_IRIS = 'https://www.irs.gov/filing/e-file-information-returns-with-iris';
const IRS_TIN = 'https://www.irs.gov/tax-professionals/taxpayer-identification-number-tin-matching';
const IRS_P1281 = 'https://www.irs.gov/pub/irs-pdf/p1281.pdf';
const IRS_PENALTIES = 'https://www.irs.gov/payments/information-return-penalties';
const IRS_W8BENE = 'https://www.irs.gov/forms-pubs/about-form-w-8-ben-e';
const NS_1099 = 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N2364122.html';

const IMG = '/images/blog/1099-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const automation1099: BlogArticle = {
  slug: '1099-automation',
  title: '1099 Automation: W-9 Collection to Filing | Clickmasters',
  metaDescription:
    '1099 automation for accounts payable: collect W-9s before payment, match TINs, total reportable payments correctly and file through IRIS in 2027.',
  keywords:
    '1099 automation, W-9 automation, 1099 vendor, 1099 vendor requirements, 1099 threshold 2026, 1099 threshold 2027, request W-9 from vendor, TIN matching, backup withholding, B notice, IRIS 1099 filing, 1099 process in accounts payable',
  h1: '1099 Automation: From W-9 Collection to Accurate Filing',
  excerpt:
    'How accounts payable can stop chasing W-9s in January: collect tax forms before the first payment, check names and tax IDs, total only the payments that count, handle refusals and IRS notices, and file through IRIS under the 2027 rules.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Process Automation',
  datePublished: '2026-12-29',
  dateModified: '2026-12-29',
  readMinutes: 18,
  intro: [
    'It is the second week of January. Someone in accounts payable exports a year of supplier payments and starts asking questions. Is this one a corporation? Did we pay that one by card? Why is the same designer in here twice? Then come the emails to suppliers who finished their work in March and have no reason to reply quickly.',
    'The work feels like a January problem. It is really a problem from the day each supplier was first paid without a tax form. **1099 automation** moves the work to that day: collect the W-9 before the first payment, check it, tag each payment as it happens, and arrive in January with a list to review instead of a mystery to solve.',
    'This year the rules changed too. The reporting threshold went up, and the IRS closed the system many businesses used to file. This guide covers both, for US accounts payable teams, controllers and business owners who pay contractors, landlords, law firms and other service suppliers. It is general information, so confirm your own filings with a tax professional.',
  ],
  keyTakeaways: [
    'For payments made in **2026** the main reporting threshold is **$2,000**. For payments made in **2027** it is **$2,100**.',
    'The IRS no longer accepts 1099s through FIRE. From January 1, 2027, **electronic filing goes through IRIS,** which needs its own access code.',
    'Form 1099-NEC for 2026 is due **February 1, 2027,** to both the supplier and the IRS.',
    'Total payments **by taxpayer, not by vendor record.** Two records for one supplier can each look too small to report.',
    'A TIN match shows that a name and number agree. It **does not prove who the supplier is** or that they are approved.',
  ],
  sections: [
    {
      heading: 'What is 1099 automation?',
      blocks: [
        {
          type: 'p',
          text: '**1099 automation** is a workflow that collects supplier tax details, records which payments are reportable, and prepares Forms 1099 from those records, with a person approving the final list. The filing itself is the last and shortest part.',
        },
        {
          type: 'p',
          text: 'Two forms do most of the work, and they travel in opposite directions:',
        },
        {
          type: 'table',
          caption: 'W-9 vs. 1099',
          head: ['', 'Form W-9', 'Form 1099-NEC or 1099-MISC'],
          rows: [
            ['Who completes it', 'The supplier', 'Your business'],
            ['Who receives it', 'You keep it. It does not go to the IRS', 'The supplier and the IRS'],
            ['What it says', 'Legal name, tax classification and taxpayer identification number (TIN)', 'What you paid during the calendar year'],
            ['When', 'Before the first payment', 'After year-end'],
          ],
        },
        {
          type: 'p',
          text: 'Form **1099-NEC** reports payments for services by someone who is not your employee, including attorneys’ fees. Form **1099-MISC** covers other payments such as rent. If the W-9 is wrong, the 1099 will be wrong, which is why good automation starts there.',
        },
      ],
    },
    {
      heading: 'What changed for 2026 payments and 2027 filing',
      blocks: [
        {
          type: 'table',
          caption: 'Current federal rules, checked on irs.gov on December 29, 2026',
          head: ['Rule', 'What applies now', 'Source'],
          rows: [
            ['Threshold, 2026 payments', '$2,000 for services, rent and most other 1099-MISC payments', '[IRS instructions](' + IRS_1099 + ')'],
            ['Threshold, 2027 payments', '$2,100', '[Rev. Proc. 2026-35](' + IRS_REVPROC + ')'],
            ['Still at $600', 'Gross proceeds paid to an attorney, such as a settlement', '[IRS instructions](' + IRS_1099 + ')'],
            ['How to e-file', 'IRIS only from January 1, 2027. FIRE is closed, including for corrections', '[IRS](' + IRS_FIRE + ')'],
            ['Who must e-file', 'Anyone filing 10 or more information returns in total, all types added together', '[IRS instructions](' + IRS_1099 + ')'],
            ['Late or missing returns due in 2027', '$60, $130 or $340 per return, depending on how late; $690 for intentional disregard', '[IRS](' + IRS_PENALTIES + ')'],
          ],
        },
        {
          type: 'p',
          text: 'A higher threshold means fewer forms, not less tracking. You cannot show that a supplier stayed under $2,000 without knowing the total. States set their own filing rules, so check each state where you file.',
        },
      ],
      subsections: [
        {
          heading: 'Check your IRIS access before anything else',
          blocks: [
            {
              type: 'p',
              text: 'To file through IRIS you need an IRIS Transmitter Control Code (TCC). The IRS says a code issued for FIRE cannot be used. Its free online portal takes manual entry or a CSV upload, up to 100 returns at a time, and lets you download the supplier copies ([IRS](' + IRS_IRIS + ')). Larger filers and software companies can connect directly.',
            },
            {
              type: 'p',
              text: 'If a provider files for you, ask one question today: "Are you set up to file our 2026 forms through IRIS?" If you file yourself and have no code, apply now and line up a provider in case it does not arrive in time.',
            },
          ],
        },
        {
          heading: '2027 due dates for 2026 forms',
          blocks: [
            {
              type: 'p',
              text: 'When a due date falls on a weekend or legal holiday, it moves to the next business day. January 31 and February 28, 2027 are both Sundays.',
            },
            {
              type: 'table',
              caption: 'Federal due dates in 2027',
              head: ['Form', 'To the supplier', 'To the IRS'],
              rows: [
                ['1099-NEC', 'February 1, 2027', 'February 1, 2027, paper or electronic'],
                ['1099-MISC', 'February 1, 2027 for most payments', 'March 1, 2027 on paper; March 31, 2027 electronically'],
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Which vendors need a 1099?',
      blocks: [
        {
          type: 'p',
          text: 'Three facts decide it: **who** you paid, **what** you paid for and **how** you paid. A 1099 vendor is simply a supplier for whom all three point to a reportable payment. This table covers the common cases for a business paying US suppliers:',
        },
        {
          type: 'table',
          caption: 'Common 1099 vendor requirements (2026 payments)',
          head: ['Supplier or payment', 'Usually reported?', 'Why'],
          rows: [
            ['Freelancer, sole proprietor or partnership, for services', 'Yes, on 1099-NEC at $2,000 or more', 'Payment for services, including parts and materials'],
            ['LLC', 'Depends on its tax classification', 'An LLC taxed as a C or S corporation is generally exempt; others are not'],
            ['Corporation', 'Usually no', 'General exemption, with exceptions such as legal and medical payments'],
            ['Law firm, including a corporation', 'Yes', 'The corporate exemption does not apply to legal services'],
            ['Office rent paid to the owner', 'Yes, on 1099-MISC at $2,000 or more', 'Rent is reportable'],
            ['Office rent paid to a property manager', 'No', 'The manager reports the rent paid to the owner'],
            ['Goods, freight or storage', 'No', 'Excluded from these forms'],
            ['Anything paid by credit card', 'No', 'The payment processor handles reporting on Form 1099-K'],
            ['Employee wages', 'No', 'Reported on Form W-2'],
          ],
        },
        {
          type: 'p',
          text: 'These rules come from the [IRS instructions for Forms 1099-MISC and 1099-NEC](' + IRS_1099 + '), which list more exceptions. Foreign suppliers follow a separate route: they generally provide a W-8 form, such as [Form W-8BEN-E](' + IRS_W8BENE + ') for entities, and different reporting and withholding can apply. Send those to a tax specialist.',
        },
        {
          type: 'p',
          text: 'Look at the LLC row again. "LLC" in a company name tells you nothing about how it is taxed. Only the box ticked on the W-9 does, so a workflow must never exempt a supplier based on its name.',
        },
      ],
    },
    {
      heading: 'Where the manual 1099 process goes wrong',
      blocks: [
        {
          type: 'table',
          caption: 'Common failures and the control that prevents each one',
          head: ['What goes wrong', 'Result', 'Control'],
          rows: [
            ['First payment made without a W-9', 'You have no leverage in January', 'Payment hold until the form is accepted'],
            ['Same supplier set up twice', 'Each record looks under the threshold', 'Group payments by TIN before testing the total'],
            ['Card payments counted', 'The same money is reported twice', 'Store the payment method on every payment'],
            ['Invoices counted instead of payments', 'Amounts land in the wrong year', 'Use payment dates, not invoice dates'],
            ['Trade name used instead of legal name', 'Name and TIN do not match', 'Take the name from line 1 of the W-9'],
            ['Services coded to a supplies account', 'Reportable payments are missed', 'Map accounts to 1099 boxes and review the leftovers'],
            ['W-9s stored in email', 'Social Security numbers exposed', 'Restricted storage and masked numbers'],
          ],
        },
      ],
    },
    {
      heading: 'How to automate the 1099 process in accounts payable',
      blocks: [
        {
          type: 'p',
          text: 'Seven of the eight steps below happen during the year. That is the point.',
        },
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: '1099 automation workflow in eight steps across the year. When a supplier is added: 1. Request the W-9 or W-8 before the first payment. 2. Check the form is complete and signed. 3. Match the name and TIN with the IRS service. 4. Classify the supplier; a person confirms unclear cases. On every payment: 5. Tag the payment with its method, date and 1099 box. 6. Total by TIN across all vendor records. Each quarter: 7. Fix gaps, such as missing forms and mismatches. In January: 8. Approve, file through IRIS and send supplier copies. If a tax form is missing, reportable payments are held and tax decides on backup withholding.',
          width: 1920,
          height: 2513,
          caption: 'Most of the work happens when a supplier is added and each time one is paid. January is for review.',
        },
      ],
      subsections: [
        {
          heading: 'Step 1: Request the W-9 before the first payment',
          blocks: [
            {
              type: 'p',
              text: 'Trigger the request when a supplier is added, not when the year ends. Send a link to a secure form that explains why you need it, follow up on a schedule, and hold the first payment until the form is accepted. This belongs inside [vendor onboarding](/blog/vendor-onboarding-automation), next to the other checks.',
            },
            {
              type: 'p',
              text: 'You can collect W-9s electronically, but a web form with a name and number box is not enough. The IRS says the system must, among other things, make reasonably certain the person submitting is the person named on the form, collect the same information as the paper version, end with an electronic signature under penalties of perjury, and be able to produce a hard copy on request ([W-9 requester instructions](' + IRS_W9_REQUESTER + ')). Check any tool you use against that list.',
            },
          ],
        },
        {
          heading: 'Step 2: Check the form',
          blocks: [
            {
              type: 'p',
              text: 'Rules can catch most problems in seconds: a missing signature, no tax classification, a TIN that is not nine digits, or an LLC that did not say how it is taxed. Document AI can read PDFs from older suppliers, but have a person confirm the name and number, because one misread digit causes a mismatch. Our guide to [document extraction accuracy](/blog/document-extraction-accuracy) shows how to test this.',
            },
            {
              type: 'p',
              text: 'If the owner of a single-member LLC completes the form, the owner’s name goes on line 1 and the business name on line 2. Report under line 1.',
            },
          ],
        },
        {
          heading: 'Step 3: Match the name and TIN',
          blocks: [
            {
              type: 'p',
              text: 'The IRS TIN Matching service checks whether a name and number agree before you file, one at a time or in bulk. It is only for payers and their authorized agents who file information returns, and you must apply. The IRS also requires the payer to be listed in its Payer Account File, so check that you qualify ([IRS](' + IRS_TIN + ')).',
            },
            {
              type: 'p',
              text: 'Treat a match as a data check and nothing more. A fraudster can submit a real company’s name and number. A match should never approve a supplier or release a payment, and it says nothing about bank details, which need [independent verification](/blog/vendor-bank-account-change-verification-automation).',
            },
          ],
        },
        {
          heading: 'Step 4: Classify the supplier',
          blocks: [
            {
              type: 'p',
              text: 'Rules can propose a status from the W-9 classification and the type of work: reportable, exempt, foreign or needs review. Law firms and medical providers go to review whatever box they ticked, because the corporate exemption does not cover them. A person confirms anything unclear, and the workflow records who decided and why.',
            },
          ],
        },
        {
          heading: 'Step 5: Tag every payment',
          blocks: [
            {
              type: 'p',
              text: 'When an invoice is paid, store four things: the **payment date,** the **amount,** the **method** and the **1099 box.** The box can come from the expense account, so it depends on accurate [invoice coding](/blog/non-po-invoice-processing-automation). When an invoice mixes services with goods, split it when it is coded, not in January.',
            },
          ],
        },
        {
          heading: 'Step 6: Total by TIN, not by vendor record',
          blocks: [
            {
              type: 'p',
              text: 'Add up reportable payments for each payer and each supplier TIN. If your group has several legal entities, each one that pays is normally its own payer with its own forms, so keep their totals apart. Within one entity, combine every vendor record that shares a TIN. The example below shows why this matters.',
            },
          ],
        },
        {
          heading: 'Step 7: Fix gaps every quarter',
          blocks: [
            {
              type: 'p',
              text: 'Send AP a short list four times a year: suppliers paid without a form, unresolved mismatches, records that share a TIN, and payments to service suppliers coded to accounts with no 1099 box. Compare the payment total with the ledger so you know nothing was left out. This fits alongside your [month-end close](/blog/month-end-close-process-automation).',
            },
          ],
        },
        {
          heading: 'Step 8: Review, approve and file',
          blocks: [
            {
              type: 'p',
              text: 'In January the workflow produces a draft list with the payments behind each figure. Finance reviews it, a named person approves it, and the forms are filed and sent to suppliers. Keep the IRS response with the file, because uploaded is not the same as accepted. If a form is rejected or needs correcting, it goes back to a person with the reason.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Worked example: the supplier who almost got missed',
      blocks: [
        {
          type: 'callout',
          title: 'Illustrative example',
          text: 'Maple Ridge and Dana Ortiz are invented, and so are the amounts.',
        },
        {
          type: 'p',
          text: 'Maple Ridge hires Dana Ortiz, a sole proprietor, for design work during 2026. One office set her up as "Dana Ortiz." Another added "Ortiz Design Studio." Five invoices come in, worth $4,450 in total.',
        },
        {
          type: 'table',
          caption: 'Which payments count toward the 2026 total (illustrative)',
          head: ['Vendor record', 'Invoice', 'Paid', 'Method', 'Counts for 2026?', 'Reportable amount'],
          rows: [
            ['Dana Ortiz', '$900', 'February 12, 2026', 'ACH', 'Yes', '$900'],
            ['Dana Ortiz', '$1,400', 'May 6, 2026', 'Credit card', 'No: paid by card', '$0'],
            ['Ortiz Design Studio', '$750', 'August 20, 2026', 'Check', 'Yes', '$750'],
            ['Dana Ortiz', '$600', 'October 9, 2026', 'ACH', 'Yes', '$600'],
            ['Dana Ortiz', '$800', 'January 5, 2027', 'ACH', 'No: paid in 2027', '$0'],
            ['Total', '$4,450', '', '', '', '$2,250'],
          ],
        },
        {
          type: 'p',
          text: 'Three ways of adding this up give three different answers:',
        },
        {
          type: 'list',
          items: [
            '**By invoice total:** $4,450. A form is filed, but the amount is wrong by $2,200.',
            '**By vendor record:** $1,500 for one and $750 for the other. Both are under $2,000, so no form is filed and the supplier is missed.',
            '**By TIN, using reportable payments:** $900 + $750 + $600 = **$2,250.** One Form 1099-NEC, with the correct amount.',
          ],
        },
        {
          type: 'figure',
          src: `${IMG}/example-1920.webp`,
          srcSet: srcSet('example'),
          alt: 'Three ways to total one supplier give three answers. In an illustrative example, a fictional sole proprietor is paid through two vendor records in 2026. Adding invoices gives 4,450 dollars, which files a form with the wrong amount because it includes a 1,400 dollar card payment and an 800 dollar payment made in January 2027. Adding by vendor record gives 1,500 dollars and 750 dollars, both under the 2,000 dollar threshold, so no form is filed. Adding reportable payments by tax ID gives 900 plus 750 plus 600, or 2,250 dollars, which is over the threshold and files one correct Form 1099-NEC.',
          width: 1920,
          height: 1982,
          caption: 'Same supplier, same year. Only the third method gives the right form.',
        },
        {
          type: 'p',
          text: 'The higher threshold makes this mistake easier to make. More suppliers now sit near the line, so a split record is more likely to hide one. The workflow flags the shared TIN, a person confirms it is the same supplier, and the two records are merged under your normal [data quality](/blog/automated-data-quality-monitoring) process.',
        },
      ],
    },
    {
      heading: 'When a vendor refuses to provide a W-9',
      blocks: [
        {
          type: 'p',
          text: 'Most delays are not refusals. Suppliers worry about sending a Social Security number by email, or do not know why you are asking. A secure link and one clear sentence solve many of them.',
        },
        {
          type: 'p',
          text: 'For a real refusal, the IRS is direct. If a payee refuses or neglects to provide a TIN, begin **backup withholding** immediately on any reportable payments, and keep making the required requests ([Publication 1281](' + IRS_P1281 + ')). The rate is 24%. For example, on a $3,000 reportable payment you would hold back $720, pay the supplier $2,280 and send the $720 to the IRS. You must file a form for anyone you withheld from, whatever the amount.',
        },
        {
          type: 'p',
          text: 'Automation should stop the payment, show the calculation and send the case to the person responsible for tax. It should not start withholding on its own.',
        },
      ],
      subsections: [
        {
          heading: 'What to do with a CP2100 or B notice',
          blocks: [
            {
              type: 'p',
              text: 'If names and numbers on your filed forms did not match, the IRS may send a **CP2100 or CP2100A notice** listing them. You then send the supplier a **B notice.** These have firm deadlines, so give each one a case, an owner and a clock:',
            },
            {
              type: 'list',
              ordered: true,
              items: [
                '**Compare the list with your records.** If you made a typing error, or the supplier has already sent a corrected number, update the record.',
                '**Send the first B notice with a Form W-9** within 15 business days of the notice date or the day you received it, whichever is later.',
                '**Begin backup withholding** no later than 30 business days after that same date if no signed W-9 comes back.',
                '**Check for a repeat.** A second notice for the same account within three calendar years needs the second B notice. This time a new W-9 is not enough: the supplier must get the number validated by the IRS or the Social Security Administration.',
              ],
            },
            {
              type: 'p',
              text: 'The steps above are summarized from [Publication 1281](' + IRS_P1281 + '), which includes the notice templates. Follow it for the exact wording and exceptions.',
            },
          ],
        },
      ],
    },
    {
      heading: 'What AI, rules and people should each do',
      blocks: [
        {
          type: 'p',
          text: 'Tax reporting has right answers, so most of this workflow should be plain rules. AI has a small, useful role at the edges.',
        },
        {
          type: 'table',
          caption: 'Who does what in a 1099 workflow',
          head: ['Task', 'Rules', 'AI', 'Person'],
          rows: [
            ['Collecting W-9s', 'Send, remind and hold payment', 'Draft replies to supplier questions', 'Handles refusals'],
            ['Reading old forms', 'Check format and completeness', 'Extract fields from PDFs', 'Confirms name and TIN'],
            ['Finding duplicates', 'Match on TIN', 'Suggest similar names and addresses', 'Confirms and merges'],
            ['Classifying', 'Apply your documented rules', 'Flag invoices that look like services', 'Decides unclear cases'],
            ['Totals', 'All calculations', 'None', 'Reviews the draft'],
            ['Withholding and notices', 'Track deadlines, show the calculation', 'Summarize the case', 'Decides and signs off'],
            ['Filing', 'Prepare the file and store the response', 'None', 'Approves'],
          ],
        },
        {
          type: 'p',
          text: 'Do not ask a language model to calculate totals or decide whether a supplier is exempt. If it is wrong, the error looks as confident as a right answer. Record these limits in your [AI governance framework](/blog/ai-governance-framework-growing-businesses).',
        },
      ],
      subsections: [
        {
          heading: 'Protect tax IDs',
          blocks: [
            {
              type: 'p',
              text: 'A sole proprietor’s TIN is often their Social Security number, so treat this data like payroll data:',
            },
            {
              type: 'list',
              items: [
                'Collect it through an encrypted form, never by email or chat.',
                'Show only the last four digits to anyone who does not need the full number.',
                'Keep full numbers out of logs, notifications, spreadsheets and AI prompts.',
                'Limit access to named roles, and review it with a regular [user access review](/blog/user-access-review-automation).',
                'Shorten the number on supplier copies, which the IRS allows on most payee statements.',
              ],
            },
            {
              type: 'p',
              text: 'Set a retention rule as well. The IRS generally says to keep copies of information returns, or be able to reconstruct them, for at least 3 years from the due date, and 4 years if backup withholding was imposed ([general instructions](' + IRS_GENERAL + ')).',
            },
          ],
        },
      ],
    },
    {
      heading: 'Setting up 1099 vendor tracking in your accounting system',
      blocks: [
        {
          type: 'p',
          text: 'Start with what your system already has. Many mark a supplier as 1099 eligible and link expense accounts to form boxes. NetSuite, for example, asks you to do both, and then provides a saved search to pass payments to a third-party filing provider instead of producing the form itself. When we checked, that help page still mentioned the old $600 figure ([Oracle](' + NS_1099 + ')). Do not assume software settings have caught up with the law.',
        },
        {
          type: 'p',
          text: 'Before you rely on any system, confirm that it can:',
        },
        {
          type: 'list',
          items: [
            'use $2,000 for 2026 payments and $2,100 for 2027 payments, with both available when you correct old forms;',
            'exclude card payments automatically;',
            'combine vendor records that share a TIN;',
            'report by payment date;',
            'export every payment behind each total;',
            'send the current-year form layout to a provider that files through IRIS.',
          ],
        },
        {
          type: 'p',
          text: 'Automation then fills the gaps: requesting forms, holding payments, checking for duplicates and tracking notices. If cards are used widely, connect your [corporate card reconciliation](/blog/corporate-card-reconciliation-automation) so those payments stay out of the total.',
        },
      ],
    },
    {
      heading: 'A January plan if you are starting late',
      blocks: [
        {
          type: 'p',
          text: 'You cannot rebuild the whole process before February 1. You can still file accurately:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Confirm how you will file.** Check IRIS access, or your provider’s, today.',
            '**Export 2026 payments, not invoices.** Remove card payments and employees.',
            '**Group by TIN.** Where the TIN is missing, group by name, address and bank account, and have a person confirm.',
            '**Work from the top.** Start with service suppliers, landlords and law firms at $2,000 or more, then check those just below for split records.',
            '**Request missing W-9s now.** Send a secure link with a clear date, and record every request.',
            '**Review with your tax adviser.** Focus on LLCs, legal payments, foreign suppliers and anyone without a TIN.',
            '**File, then store the IRS response.**',
            '**Turn on the payment hold.** From today, no new supplier is paid without an accepted tax form. This one rule prevents most of next January’s work.',
          ],
        },
      ],
      subsections: [
        {
          heading: 'How to tell if it is working',
          blocks: [
            {
              type: 'table',
              caption: 'Metrics to track each quarter',
              head: ['Metric', 'Definition'],
              rows: [
                ['Form coverage', 'Suppliers paid with an accepted W-9 or W-8 ÷ suppliers paid that need one'],
                ['Paid without a form', 'Number of suppliers paid before their form was accepted; aim for zero'],
                ['TIN mismatch rate', 'Failed matches ÷ matches attempted'],
                ['Shared TINs', 'TINs that appear on more than one active vendor record'],
                ['Unmapped service payments', 'Payments to service suppliers with no 1099 box assigned'],
                ['Corrections filed', 'Corrected forms ÷ forms filed'],
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Get help with 1099 automation',
      blocks: [
        {
          type: 'p',
          text: 'Clickmasters builds the workflow around the accounting system you already use. We are not tax advisers and we do not file forms for you. We make sure the forms are collected, the payments are tagged and the draft your adviser reviews is complete. Founded in 2022, we have completed more than 1,000 automation projects across many industries; that figure covers all our work, not only tax or finance projects.',
        },
        {
          type: 'list',
          items: [
            '[Business process automation](/services/business-process-automation): the W-9 request, payment hold, approvals and notice deadlines.',
            '[Data and integration](/services/data-and-integration): supplier, payment and card data joined up, with duplicate TINs flagged.',
            '[AI workflow automation](/services/ai-workflow-automation): form reading, exception routing and review queues.',
            '[Supplier invoice automation](/solutions/invoice-automation): coding and approval, so each payment starts with the right category.',
          ],
        },
        {
          type: 'callout',
          title: 'See where your process leaks',
          text: 'Book a [free automation audit](/free-automation-audit), a 30-minute call about one workflow. Tell us how you add suppliers, where W-9s are kept and which systems you pay from. Please do not send tax forms or tax IDs. We will show you which steps are worth automating and which are fine as they are.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is the 1099 threshold for 2026?',
      answer:
        'For payments made in 2026, the federal threshold is $2,000 for services on Form 1099-NEC and for rent and most other payments on Form 1099-MISC. Gross proceeds paid to an attorney stay at $600. For payments made in 2027 the main threshold rises to $2,100. State rules can differ.',
    },
    {
      question: 'When are 1099-NEC forms due in 2027?',
      answer:
        'Form 1099-NEC for 2026 payments is due on Monday, February 1, 2027, both to the supplier and to the IRS. The usual date, January 31, falls on a Sunday. The date is the same for paper and electronic filing.',
    },
    {
      question: 'Can I still file 1099s through FIRE?',
      answer:
        'No. The IRS no longer accepts information returns through FIRE. Beginning January 1, 2027, electronic filing uses IRIS, including prior-year returns and corrections. You need an IRIS Transmitter Control Code, because a FIRE code does not work, or a provider that already files through IRIS.',
    },
    {
      question: 'When should you request a W-9 from a vendor?',
      answer:
        'Before the first payment, as part of adding the supplier. At that point they want to be paid and will usually reply quickly. Ask again if their legal name, tax classification or tax ID changes, or if an IRS notice says the details do not match.',
    },
    {
      question: 'Do I need a W-9 from every vendor?',
      answer:
        'You need the supplier’s TIN when you must report a payment. Many businesses still ask every US supplier, because the form shows whether a corporation or exemption applies, and it is hard to predict who will cross the threshold. Foreign suppliers generally provide a W-8 form instead.',
    },
    {
      question: 'Do I send a 1099 to a vendor I paid by credit card?',
      answer:
        'Not for the card payments. The payment processor is responsible for reporting those on Form 1099-K where required. If you also paid the same supplier by check or ACH, count only those payments toward the 1099-NEC or 1099-MISC threshold.',
    },
    {
      question: 'Do LLCs get a 1099?',
      answer:
        'It depends on how the LLC is taxed. An LLC taxed as a C or S corporation is generally exempt, except for payments such as legal services. A single-member LLC or one taxed as a partnership is not. The tax classification on the W-9 gives the answer, not the company name.',
    },
    {
      question: 'What happens if a vendor refuses to provide a W-9?',
      answer:
        'The IRS says to begin backup withholding immediately on reportable payments when a payee refuses or neglects to give a TIN. The rate is 24%. Keep a record of each request. In practice, holding the first payment until the form arrives avoids most of these cases.',
    },
    {
      question: 'Does TIN matching prove a supplier is genuine?',
      answer:
        'No. It confirms that a name and taxpayer number agree in IRS records. Someone could submit another company’s real details. Verify the supplier and its bank account separately before approving payment.',
    },
    {
      question: 'Can AI prepare 1099 forms?',
      answer:
        'AI can read W-9s, suggest duplicate suppliers and flag payments that look miscoded. Fixed rules should calculate the totals and apply the threshold, and a responsible person should approve the final list before anything is filed.',
    },
  ],
  related: [
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/solutions/invoice-automation', label: 'Invoice automation solutions' },
    { href: '/blog/vendor-onboarding-automation', label: 'Vendor onboarding automation' },
    { href: '/blog/non-po-invoice-processing-automation', label: 'Non-PO invoice processing automation' },
    { href: '/blog/vendor-bank-account-change-verification-automation', label: 'Vendor bank account change verification' },
  ],
  sources: [
    { label: 'Instructions for Forms 1099-MISC and 1099-NEC (IRS)', url: IRS_1099, checked: '2026-12-29' },
    { label: 'Rev. Proc. 2026-35, section 3.52: 2027 payment reporting threshold (IRS)', url: IRS_REVPROC, checked: '2026-12-29' },
    { label: 'Filing Information Returns Electronically (FIRE): system retirement (IRS)', url: IRS_FIRE, checked: '2026-12-29' },
    { label: 'E-file information returns with IRIS (IRS)', url: IRS_IRIS, checked: '2026-12-29' },
    { label: 'Information return penalties (IRS)', url: IRS_PENALTIES, checked: '2026-12-29' },
    { label: 'Instructions for the Requester of Form W-9 (IRS)', url: IRS_W9_REQUESTER, checked: '2026-12-29' },
    { label: 'Taxpayer Identification Number (TIN) Matching (IRS)', url: IRS_TIN, checked: '2026-12-29' },
    { label: 'Publication 1281: Backup Withholding for Missing and Incorrect Name/TIN(s) (IRS)', url: IRS_P1281, checked: '2026-12-29' },
    { label: 'General Instructions for Certain Information Returns (IRS)', url: IRS_GENERAL, checked: '2026-12-29' },
    { label: 'About Form W-8BEN-E (IRS)', url: IRS_W8BENE, checked: '2026-12-29' },
    { label: 'Vendor records for 1099 contractors, NetSuite (Oracle)', url: NS_1099, checked: '2026-12-29' },
  ],
};
