// content/blog/certificate-of-insurance-management-automation.ts
// Research, keywords, competitors and fact notes: content/seo-content/blog-certificate-of-insurance-management-automation-seo/README.md
// Owns "certificate of insurance management" (+ COI management, COI tracking, COI automation, subcontractor certificate of insurance).
// Subject: the whole life of a COI, for the business that REQUESTS certificates (contractors, property managers, buyers), not for agents who
// issue them. Boundaries: collecting all supplier documents once belongs to /blog/vendor-onboarding-automation; wider vendor risk signals to
// /blog/vendor-risk-monitoring-automation; contract duties in general to /blog/contract-obligation-tracking; confidence thresholds to
// /blog/document-extraction-accuracy.
// Accuracy rules: a certificate is not a policy and never proves coverage. Use "evidence accepted", not "covered" or "compliant". AI reads and
// compares; people decide. No statistics, savings, benchmark values or universal insurance requirements. State rules are attributed to the
// state office that publishes them. All names, limits and dates in the example are invented. General information, not legal or insurance advice.
// The ACORD 25 (2025/12) wording was read on the form hosted by the New York DFS on 30 Dec 2026; re-check when ACORD revises the form.
// Company facts (founded 2022, 1,000+ projects) are owner-confirmed and company-wide. No links in FAQ answers or inside bold.
import type { BlogArticle } from './types';

const ACORD_FAQ = 'https://www.acord.org/docs/default-source/forms/acordcertificatesfaq.pdf';
const ACORD_25 = 'https://www.dfs.ny.gov/system/files/documents/2025/12/acord-25-2025-12-liability.pdf';
const BIG_I = 'https://www.independentagent.com/vu_resource/input-from-acord-regarding-recent-changes-to-the-acord-25/';
const BIG_I_NY = 'https://www.biginy.org/news/ask-tim-news/the-old-acord-certificate-form-is-not-illegal-stop-using-it/';
const NY_DFS = 'https://www.dfs.ny.gov/apps_and_licensing/insurance_companies/certificates_of_insurance';
const GA_COI = 'https://oci.georgia.gov/document/document/certificates-insurance/download';
const GA_WC = 'https://oci.georgia.gov/node/5671';
const SONOMA_AI =
  'https://sonomacounty.gov/administrative-support-and-fiscal-services/human-resources/divisions-and-units/liability-and-insurance/insurance/help-and-support/contract-insurance-requirements-reference-guide/additional-insured-endorsements';
const SONOMA_COI =
  'https://sonomacounty.gov/administrative-support-and-fiscal-services/human-resources/divisions-and-units/liability-and-insurance/insurance/help-and-support/contract-insurance-requirements-reference-guide/miscellaneous-concepts-and-insurance-terminology';

const IMG = '/images/blog/certificate-of-insurance-management-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const certificateOfInsuranceManagementAutomation: BlogArticle = {
  slug: 'certificate-of-insurance-management-automation',
  title: 'Automate Certificate of Insurance Management | Clickmasters',
  metaDescription:
    'Certificate of insurance management automation, step by step: set requirements, collect COIs, check limits and endorsements, and renew before they expire.',
  keywords:
    'certificate of insurance management automation, certificate of insurance management, COI management, COI tracking, certificate of insurance tracking software, COI automation, subcontractor certificate of insurance, contractor insurance verification, COI expiration tracking',
  h1: 'Certificate of Insurance Management Automation: Collect, Check, Track',
  excerpt:
    'How contractors, property managers and buyers can collect certificates of insurance, check them against each contract, send problems to the right person and renew them on time.',
  ogImage: `${IMG}/og.webp`,
  banner: {
    src: `${IMG}/banner-1920.webp`,
    srcSet: srcSet('banner'),
    alt: 'Four parts of COI management: collect, check, resolve and renew.',
    width: 1920,
    height: 630,
  },
  category: 'Business Process Automation',
  datePublished: '2026-12-30',
  dateModified: '2026-12-30',
  readMinutes: 16,
  intro: [
    'Certificate of insurance (COI) management means asking your vendors, contractors or tenants for evidence of insurance, checking it against your contract and keeping it current. With ten vendors, a spreadsheet is enough. With two hundred, each holding several policies that expire on different days, certificates get missed. **Certificate of insurance management automation** handles the requests, reading, comparing and reminders, so your team spends its time on the certificates that have a problem.',
    'It does not decide whether someone is covered. A certificate is a summary, not the policy, and a good workflow is built around that limit.',
  ],
  keyTakeaways: [
    'A certificate is **information about a policy**. Only the policy and its endorsements decide coverage.',
    'Track expiration **per policy, not per certificate**. One certificate can hold four different dates.',
    'The current ACORD 25 says its limits **may be the amounts you asked for**, not the full policy limits.',
    'Use a status such as **“evidence accepted”**, not “covered”.',
    'Be careful what your reminders ask for. Some states **restrict what you may require** a certificate to say.',
  ],
  sections: [
    {
      heading: 'What certificate of insurance management actually means',
      blocks: [
        {
          type: 'p',
          text: 'In the US, most liability certificates arrive on the ACORD 25 form, filled in by the vendor’s insurance agent or broker. ACORD, which publishes the form, [states plainly](' + ACORD_FAQ + ') that a certificate is not an insurance policy and does not “provide, endorse, amend, extend, or alter in any way the terms of an insurance policy.” Changing coverage takes an endorsement, rider or amendment to the policy itself.',
        },
        {
          type: 'p',
          text: 'That is why the terms matter. Many COI mistakes come from treating two of these as the same thing:',
        },
        {
          type: 'table',
          caption: 'The terms a COI workflow has to keep apart',
          head: ['Term', 'What it is', 'What it does not do'],
          rows: [
            ['Insurance policy', 'The contract between the insurer and its customer', 'Usually, it is not what the vendor sends you'],
            ['Certificate of insurance', 'A summary of policies on the day it was issued', 'Create or change coverage'],
            ['Named insured', 'The business that holds the policy', 'Include its parent or sister companies by default'],
            ['Certificate holder', 'The party the certificate was issued to, often you', 'Give you rights under the policy'],
            ['Additional insured', 'A party added to the vendor’s policy, usually by endorsement', 'Follow from a note on the certificate alone'],
            ['Endorsement', 'A document that changes the policy', 'Always cover every job, date or party'],
            ['Waiver of subrogation', 'The insurer gives up its right to recover a paid claim from a named party', 'Make you an insured'],
            ['Primary and noncontributory', 'The vendor’s policy pays first and does not ask yours to share', 'Apply unless the policy or an endorsement says so'],
            ['Limits', 'The most the policy pays, for each occurrence and in total (the aggregate)', 'Stay full all year; claims can reduce them'],
            ['Exception or deficiency', 'A gap between your requirement and the evidence', 'Prove there is no coverage'],
          ],
        },
        {
          type: 'figure',
          src: `${IMG}/evidence-1920.webp`,
          srcSet: srcSet('evidence'),
          alt: 'What each insurance document can tell you: four documents, from what you ask for to what decides coverage. 1. Your contract sets what you require; it does not show what the vendor bought. 2. The certificate shows what was reported on one date; it does not change or prove coverage. 3. The endorsement shows how the policy was changed, such as adding you as an insured; its wording may limit when it applies. 4. The policy decides coverage, with all its terms and exclusions; it does not tell you how a future claim will be decided.',
          width: 1920,
          height: 1547,
        },
      ],
    },
    {
      heading: 'Why manual COI tracking breaks down',
      blocks: [
        {
          type: 'p',
          text: 'The usual setup is a shared inbox, a folder and a spreadsheet with one expiration column. It fails in predictable ways:',
        },
        {
          type: 'list',
          items: [
            '**One date hides the others.** General liability may run to August while workers’ compensation ends in February.',
            '**One standard is applied to everyone.** The same certificate can satisfy one project and fall short on the next.',
            '**The box is checked, but the page is missing.** The certificate says you are an additional insured, and nobody asks for the endorsement.',
            '**The old file stays in use.** A corrected certificate arrives by email, and the project team keeps opening the first one.',
            '**Exceptions never end.** Someone allows a vendor to start “for now”, with no end date.',
          ],
        },
        {
          type: 'p',
          text: 'You also cannot count on being told when a policy is canceled. ACORD’s FAQ explains that a typical liability policy obliges the insurer to notify only the first named insured, unless the policy is endorsed to notify someone else. A certificate on file can look fine after the policy behind it has ended.',
        },
      ],
    },
    {
      heading: 'How the automated COI workflow works',
      blocks: [
        {
          type: 'p',
          text: 'The workflow has eight stages. Rules do the comparing, AI does the reading, and people decide anything unclear.',
        },
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: 'Certificate of insurance workflow in eight stages: the main path from requirement to report, with the exception beside each stage. 1. Set requirements: by contract, project and vendor type; if the contract is unclear, risk or legal decides. 2. Request and collect: one secure link per vendor; if there is no reply, remind and then escalate. 3. Extract the data: parties, policies, dates and limits; anything unclear goes to a person. 4. Compare with the rules: each policy and each project; a mismatch opens an exception. 5. Resolve exceptions: one owner and one due date; a waiver needs a reason and an end date. 6. Watch renewals: every policy has its own date; if it is overdue, apply the agreed hold. 7. Update other systems: status, date and link; if an update fails, retry and alert. 8. Report and keep history: who decided what and when; gaps go to the process owner.',
          width: 1920,
          height: 2339,
        },
      ],
    },
    {
      heading: 'Stage 1: Set insurance requirements from the contract',
      blocks: [
        {
          type: 'p',
          text: 'Start with the contract, not the certificate. The requirement depends on the work, the site, the relationship and often on what your own customer or lender demands. There is no universal list, so the coverage lines, limits and endorsements should come from your contract, reviewed by your risk adviser, broker or attorney.',
        },
        {
          type: 'p',
          text: 'Store each requirement as data the workflow can test. A roofing subcontractor, an office cleaner and a retail tenant should not share one template, because their risks differ. A practical approach is a base template per vendor type, plus additions for each project or property. For each requirement, record:',
        },
        {
          type: 'list',
          items: [
            '**Coverage line and minimum limit,** including whether an umbrella or excess policy may be counted toward it.',
            '**Endorsements needed,** and whether equivalent wording is acceptable.',
            '**The exact legal name** you expect as insured and as certificate holder.',
            '**The period it must cover.** Some contracts require coverage after the work is finished.',
            '**The source:** contract, clause and version, so a reviewer can see where the rule came from.',
          ],
        },
        {
          type: 'p',
          text: 'If you already record contract duties, link to them rather than typing them again. Our guide to [contract obligation tracking](/blog/contract-obligation-tracking) shows how to turn clauses into dated tasks.',
        },
      ],
    },
    {
      heading: 'Stage 2: Request and collect certificates',
      blocks: [
        {
          type: 'p',
          text: 'Adding a vendor to a project should trigger the request. The message lists what that contract needs and gives one secure upload link, with no account to create. Let the vendor forward it to their agent or broker, who issues the certificate and can correct it.',
        },
        {
          type: 'p',
          text: 'Certificates will still arrive by email, so watch a shared inbox too, and import what is already in your folders. File everything against one vendor record and keep the original unchanged. If an attachment is an invoice or a license, the workflow should say so and not count the request as answered.',
        },
        {
          type: 'p',
          text: 'Reminders should name the missing item: “We have your general liability certificate. We still need workers’ compensation.” After an agreed number of reminders, a person takes over. If you collect tax forms and bank details at the same time, run it as part of [vendor onboarding](/blog/vendor-onboarding-automation).',
        },
      ],
      subsections: [
        {
          heading: 'Check what your request asks for',
          blocks: [
            {
              type: 'p',
              text: 'An automated email repeats its wording hundreds of times, so get it reviewed first. Some states regulate the people who request certificates, not only the agents who issue them:',
            },
            {
              type: 'list',
              items: [
                '**New York:** the Department of Financial Services says the law [prohibits willfully requiring](' + NY_DFS + ') certificate wording that the policy does not expressly include. It also limits which liability certificate forms can be made a condition of work or payment.',
                '**Georgia:** the insurance commissioner’s office [lists improper requests](' + GA_COI + '), such as asking for a form that certifies the insurance complies with the contract.',
              ],
            },
            {
              type: 'p',
              text: 'The safer request is for the standard certificate plus copies of the endorsements. Do not ask the agent to type promises into the description box. Rules differ by state, so have counsel check your template.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Stage 3: Extract the data from each certificate',
      blocks: [
        {
          type: 'p',
          text: 'OCR turns a scan into text. An AI document model then works out what the text means: which number is a policy number, and which limit belongs to which policy. The hard part of an ACORD 25 is keeping rows together. Each policy row carries a letter that points to an insurer listed higher up, and its own dates and limits.',
        },
        {
          type: 'table',
          caption: 'What to extract from an ACORD 25, and why',
          head: ['Field', 'Used for', 'Watch for'],
          rows: [
            ['Form edition and issue date', 'Knowing which wording applies', 'An older edition'],
            ['Insured legal name', 'Matching the contracted company', 'Trade names, parent companies, LLC versus Inc.'],
            ['Producer and contact', 'Asking for corrections', 'A vendor who has changed agents'],
            ['Insurer names and letters', 'Linking each policy to its insurer', 'Several insurers on one page'],
            ['Coverage type and policy number', 'Matching renewals to earlier policies', '“TBD” or “pending” in the number box'],
            ['Effective and expiration dates', 'Checking the required period', 'Different dates on each row'],
            ['Limits', 'Comparing with your minimums', 'Each-occurrence and aggregate limits mixed up'],
            ['ADDL INSD and SUBR WVD boxes', 'Knowing which endorsements to look for', 'A marked box with no endorsement attached'],
            ['Description of operations', 'Project references, form numbers', 'Wording that goes further than the policy'],
            ['Certificate holder', 'Confirming it was issued to you', 'A former address or another company'],
          ],
        },
        {
          type: 'p',
          text: 'Extraction and verification are different steps. A model can read “$1,000,000” perfectly from a certificate that is wrong, out of date or altered. Give each field a confidence score, send low scores to a person and test the cut-off on your own documents. Our guide to [document extraction accuracy](/blog/document-extraction-accuracy) explains how. Endorsement pages, extra remarks pages and other attachments should be separated first, which is the job of [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing).',
        },
      ],
    },
    {
      heading: 'Stage 4: Compare the certificate with your requirements',
      blocks: [
        {
          type: 'p',
          text: 'Now use plain rules, not AI. Is there a policy for each required line? Is the stated limit at or above the minimum? Do the dates cover the work? Do the names match? The same input should always give the same answer, with the clause it was tested against. Run the test for each project, because the answer can differ.',
        },
      ],
      subsections: [
        {
          heading: 'Know what the stated limits mean on the 2025/12 form',
          blocks: [
            {
              type: 'p',
              text: 'ACORD released a new edition of its liability certificate, marked [ACORD 25 (2025/12)](' + ACORD_25 + '). It adds a sentence: the limits shown “are inclusive of amounts requested by the certificate holder and may not reflect policy limit amounts in excess of those requested.” The form notes that this does not apply in Wyoming.',
            },
            {
              type: 'p',
              text: 'So if you ask for $1 million and the certificate shows $1 million, the policy may carry more. ACORD [told the national agents’ association](' + BIG_I + ') that the wording is optional for agents to rely on, and that a certificate still cannot show more than the policy provides. For your rules, that means:',
            },
            {
              type: 'list',
              items: [
                '**Testing a minimum still works.** Record the result as “stated limit meets the requirement”.',
                '**Do not store the number as the policy limit.** If your contract gives you access to higher limits, ask for the declarations page.',
                '**Record the form edition.** The New York agents’ association notes that ACORD’s license lets agents use a replaced edition [for no more than 12 months](' + BIG_I_NY + '). It puts the cut-off for the 2016/03 edition at December 1, 2026. An old form on a new certificate is a reason to ask, not proof of a problem.',
              ],
            },
          ],
        },
        {
          heading: 'Match the endorsement, not just the checkbox',
          blocks: [
            {
              type: 'p',
              text: 'The ACORD 25 itself says that a statement on the certificate does not confer rights in place of an endorsement. Sonoma County’s contract guide [puts it bluntly](' + SONOMA_COI + '): if the policy has no additional insured endorsement, the county is not an additional insured, even if the certificate says so.',
            },
            {
              type: 'p',
              text: 'Form numbers help, but they are not enough. The same county explains that the common [CG 20 10 endorsement](' + SONOMA_AI + ') covers injury or damage while the work is in progress, and that completed work needs a separate endorsement such as CG 20 37. Insurers also use their own forms, with no standard number. AI can find the form number, the named party and limiting phrases such as “ongoing operations”. A person who understands the contract should decide whether the wording is good enough.',
            },
          ],
        },
        {
          heading: 'Check workers’ compensation with an independent source',
          blocks: [
            {
              type: 'p',
              text: 'This is one check that need not rely on the certificate. Many states offer an online workers’ compensation coverage lookup. Georgia’s insurance office [strongly recommends](' + GA_WC + ') always verifying a subcontractor’s coverage this way, even when you hold a certificate. Its tool can also email you if the policy is canceled, but you have to register again each year.',
            },
            {
              type: 'p',
              text: 'Add the lookup as a task, and save the date and result. If nothing is found, ask before you assume there is no coverage. The business may be listed under another name or be self-insured.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Stage 5: Send COI exceptions to the right reviewer',
      blocks: [
        {
          type: 'p',
          text: 'Certificates that pass every rule, with confident extraction and the endorsements attached, can go to a quick routine approval. Everything else becomes an exception with one owner and one due date. The message should say what is wrong and who can fix it, because “non-compliant” gives a vendor nothing to act on.',
        },
        {
          type: 'table',
          caption: 'Common COI exceptions and who should handle them',
          head: ['Issue', 'What the workflow detects', 'Required action', 'Reviewer'],
          rows: [
            ['Expired policy', 'A policy date before today or before the work ends', 'Request the renewal; apply the agreed hold', 'Vendor coordinator'],
            ['Stated limit too low', 'Limit below the project minimum', 'Ask the broker about higher limits or an umbrella policy', 'Risk manager'],
            ['Missing endorsement', 'Box marked, but no endorsement page', 'Request a copy of the endorsement', 'Risk manager'],
            ['Unclear insured name', 'Name differs from the contract', 'Confirm which company holds the policy and does the work', 'Contract owner'],
            ['Gap between policies', 'New policy starts after the old one ended', 'Ask the broker about the days between', 'Risk manager'],
            ['Coverage line missing', 'No row for a required line', 'Request evidence, or a reason it does not apply', 'Vendor coordinator'],
            ['Unreadable or partial file', 'Low confidence or missing pages', 'Read it by hand or ask for a clean copy', 'Vendor coordinator'],
            ['Possible alteration', 'Mixed fonts, or details that differ from the broker’s copy', 'Contact the producer using details you already hold', 'Risk or legal'],
          ],
        },
        {
          type: 'p',
          text: 'Sometimes the business will accept a gap. Record it as a decision: who approved it, why, for which project and until when. The exception should close itself on that date and return to review. AI can draft the broker email and summarize the file. It should not approve a waiver or interpret policy wording.',
        },
      ],
    },
    {
      heading: 'Stage 6: Automate COI expiration and renewal',
      blocks: [
        {
          type: 'p',
          text: 'Create one date per policy, then work back from it. The timings below are an example, so set yours around how quickly your vendors’ brokers reply.',
        },
        {
          type: 'table',
          caption: 'Example renewal schedule for one policy',
          head: ['When', 'What happens', 'Status shown'],
          rows: [
            ['45 days before', 'First request to the vendor and broker', 'Evidence accepted, renewal requested'],
            ['21 days before', 'Reminder that names the policy', 'Renewal requested'],
            ['7 days before', 'Alert to the project or property manager', 'Expiring'],
            ['Expiration day', 'Agreed hold starts, unless an exception is approved', 'Expired'],
            ['7 days after', 'Escalation to the contract owner', 'Overdue'],
          ],
        },
        {
          type: 'p',
          text: 'A renewal is a new submission, so run every check again. Limits, insurers and endorsements can all change at renewal, and last year’s endorsement may belong to the old policy. Keep the old certificate too. A claim made next year may concern work done under this year’s policy.',
        },
        {
          type: 'p',
          text: 'Decide in advance what a hold does. It might stop new work orders, site access or payment. Holding a payment has contract and sometimes legal consequences, so agree the rule with legal and finance. The software only applies it.',
        },
      ],
    },
    {
      heading: 'Stage 7: Update the systems your teams already use',
      blocks: [
        {
          type: 'p',
          text: 'Site managers and accounts payable will not check a separate insurance portal. Send them the few facts they need, and keep one system as the owner of the COI record.',
        },
        {
          type: 'table',
          caption: 'Integration patterns for COI data',
          head: ['System', 'Sends to the workflow', 'Receives back'],
          rows: [
            ['ERP or accounting', 'Vendor record, active purchase orders', 'Status and next expiration date'],
            ['Procurement or vendor management', 'New vendor, vendor type', 'Approval status, open exceptions'],
            ['Construction management', 'Project, subcontract, start and end dates', 'Status per project'],
            ['Property management', 'Tenant or vendor, property, lease dates', 'Status per property'],
            ['Document storage', 'Existing certificates', 'Named and versioned files'],
            ['Email and chat', 'Replies and attachments', 'Requests, alerts and approvals'],
          ],
        },
        {
          type: 'p',
          text: 'Use an API or webhook where the system has one, and a scheduled import where it does not. Send only the status, the date and a link, and alert someone when an update fails. An old “accepted” in the ERP is worse than a blank. Our [data and integration services](/services/data-and-integration) cover this kind of connection.',
        },
      ],
    },
    {
      heading: 'Stage 8: Report status and keep an audit trail',
      blocks: [
        {
          type: 'p',
          text: 'A useful dashboard answers one question: what needs action this week? Show expired policies on active projects first, then policies about to expire, certificates never received and exceptions past their due date. Let people filter by project, property and vendor. A single “92% compliant” figure can hide the one uninsured crane operator on site today.',
        },
        {
          type: 'p',
          text: 'For each decision, keep the file version, the extracted values, the rule and contract clause, the result, the person who decided, the reason and the time. When someone asks why a vendor was allowed on site in May, the record should show what you knew in May, not today’s status.',
        },
      ],
      subsections: [
        {
          heading: 'KPIs for COI management',
          blocks: [
            {
              type: 'table',
              caption: 'COI management KPIs with their formulas',
              head: ['KPI', 'How to calculate it'],
              rows: [
                ['Certificates received', 'Required policies with evidence on file ÷ all required policies'],
                ['Processed automatically', 'Submissions with no manual correction ÷ all submissions'],
                ['Manual review rate', 'Submissions sent to a reviewer ÷ all submissions'],
                ['Review turnaround', 'Median time from submission to decision'],
                ['Expiring within 30 days', 'Count of policies, split by active and inactive vendors'],
                ['Overdue renewals', 'Expired policies with no accepted replacement, on active work'],
                ['Exception resolution time', 'Median time from opened to closed, by issue type'],
                ['Complete audit history', 'Decisions with file, rule, person and reason ÷ all decisions'],
              ],
            },
            {
              type: 'p',
              text: 'Measure these before you automate, so you have your own baseline. Add one quality check as well: have a specialist re-review a sample of accepted certificates each month. A high automatic rate means little if the wrong ones are passing.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Example: one subcontractor, two projects, two answers',
      blocks: [
        {
          type: 'p',
          text: 'This is an illustration with invented names and figures, not a client case. A general contractor adds Bluestem Electric LLC to two active projects: a medical office and a warehouse. Each contract has its own insurance requirements. The broker uploads one certificate and one endorsement page.',
        },
        {
          type: 'table',
          caption: 'The same certificate tested against two projects',
          head: ['Check', 'Evidence received', 'Medical office', 'Warehouse'],
          rows: [
            ['Insured name', 'Bluestem Electrical Services Inc.', 'Bluestem Electric LLC: mismatch', 'Bluestem Electric LLC: mismatch'],
            ['General liability', '$1M each occurrence, $2M aggregate, to Aug 1, 2027', '$1M and $2M: meets', '$1M and $2M: meets'],
            ['Umbrella', '$3M, to Aug 1, 2027', '$5M: below', '$2M: meets'],
            ['Workers’ compensation', 'To Feb 14, 2027', 'Work runs to June: renewal needed', 'Work ends Jan 29: covers the period'],
            ['Additional insured, work in progress', 'CG 20 10 page attached', 'Required: send to reviewer', 'Required: send to reviewer'],
            ['Additional insured, completed work', 'Nothing attached', 'Required: missing', 'Not required'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**The workflow opens the exceptions.** The name problem affects both projects. The umbrella and completed-work gaps affect only the medical office.',
            '**The risk manager reviews.** They confirm the CG 20 10 wording suits both contracts and send the broker one message listing three items.',
            '**The broker replies.** Two related companies had been mixed up. A corrected certificate names Bluestem Electric LLC and shows a $5M umbrella, with a completed operations endorsement attached.',
            '**Every check runs again** on the new file. The coordinator also finds the LLC’s workers’ compensation policy in the state lookup and saves the result.',
            '**The risk manager accepts the evidence** for both projects. The first certificate stays on file, marked as replaced.',
            '**Monitoring starts.** The workers’ compensation renewal request is set for December 31, 2026, 45 days before that policy ends. The other policies follow in June.',
          ],
        },
        {
          type: 'p',
          text: 'A tracker with one row per vendor would have shown Bluestem as either fine or not fine. Both answers would have been wrong for one of the projects.',
        },
      ],
    },
    {
      heading: 'Manual vs automated COI management',
      blocks: [
        {
          type: 'table',
          caption: 'What changes when COI management is automated',
          head: ['Task', 'Manual', 'Automated workflow'],
          rows: [
            ['Document collection', 'Emails written one at a time', 'Request sent when a vendor joins a project'],
            ['Data extraction', 'Typed into a spreadsheet', 'Read by AI, with doubtful fields checked by a person'],
            ['Requirement comparison', 'From memory or a printed list', 'Rules per contract and project'],
            ['Expiration monitoring', 'One column, checked when someone remembers', 'One date per policy, with reminders'],
            ['Exception handling', 'Long email threads', 'One owner, due date and history'],
            ['Human review', 'Every certificate gets the same attention', 'Time goes to unclear and high-risk cases'],
            ['Audit history', 'Rebuilt from inboxes', 'Saved with each decision'],
            ['System synchronization', 'Copied by hand, or not at all', 'Status sent to connected systems'],
          ],
        },
      ],
    },
    {
      heading: 'When should you automate COI management?',
      blocks: [
        {
          type: 'p',
          text: 'Stay with a spreadsheet if you have a few vendors, one set of requirements and one careful person. Give it **one row per policy**, not per vendor, with these columns: vendor legal name, project, coverage line, insurer, policy number, effective date, expiration date, stated limit, required limit, endorsement on file, reviewer, decision and next action.',
        },
        {
          type: 'p',
          text: 'Automate when renewals are missed, requirements vary by project, several teams need the status, or nobody can show who approved an exception. Then choose between two routes:',
        },
        {
          type: 'list',
          items: [
            '**Certificate of insurance tracking software** suits you if your process is standard. Test it with your own difficult files, including an endorsement that is too narrow. Some providers also review certificates for you.',
            '**A custom workflow** suits you if the rules live in your own contracts, status must reach several systems, or COIs are one part of a wider vendor process. You need someone to own and maintain it.',
          ],
        },
      ],
      subsections: [
        {
          heading: 'What to prepare before you start',
          blocks: [
            {
              type: 'list',
              items: [
                '**Requirements:** pull them from current contracts and settle conflicts first.',
                '**Data owner:** name one person for vendor names and one for insurance rules.',
                '**Old files:** sample them. Poor scans and mixed PDFs show how much manual review to expect.',
                '**Reviewers:** agree who decides, who covers absences and when a case escalates.',
                '**Access:** limit who can see policy details and who can approve exceptions, and log both.',
                '**Vendors:** test the request with a few vendors and brokers, and fix the wording that confuses them.',
              ],
            },
          ],
        },
        {
          heading: 'Common COI automation mistakes',
          blocks: [
            {
              type: 'list',
              items: [
                '**Calling the result “covered”.** The workflow knows what the documents say, not how a claim will be decided.',
                '**Automating reminders but not review.** You collect certificates on time and still miss what is wrong with them.',
                '**Starting with every vendor.** Begin with one vendor type on active projects, and run it beside the current process.',
                '**Ignoring mid-term changes.** For higher-risk vendors, plan spot checks between renewals.',
                '**Leaving rules alone.** Review them when contracts, state rules or the ACORD form change.',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'How Clickmasters can help',
      blocks: [
        {
          type: 'p',
          text: 'Clickmasters designs [business process automation](/services/business-process-automation) around the contracts, inboxes and systems you already have. For COIs, that can mean document intake and AI extraction, rules per project, review and approval steps, renewal reminders, reporting and links to your ERP or project system. Where a step needs reading or drafting, our [AI workflow automation](/services/ai-workflow-automation) work adds AI with a person approving the result.',
        },
        {
          type: 'p',
          text: 'We were founded in 2022 and have delivered more than 1,000 projects across the company, covering many kinds of work. We do not give insurance or legal advice, so your risk adviser or broker stays part of the design. Vendor insurance is also only one signal, and our guide to [vendor risk monitoring](/blog/vendor-risk-monitoring-automation) covers the others.',
        },
        {
          type: 'p',
          text: 'A good first step is small. Bring one contract and five certificates, including a messy one, to a [free automation audit](/free-automation-audit). We will talk through which checks a rule can make, which need a person and whether ready-made software would do the job.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is COI tracking?',
      answer:
        'COI tracking is collecting certificates of insurance from vendors, contractors or tenants, checking them against your contract and following each policy’s expiration date. COI management is the wider job. It also covers setting the requirements, handling exceptions and keeping a record of decisions.',
    },
    {
      question: 'Does a certificate of insurance prove coverage?',
      answer:
        'No. It is a summary of policies on the day it was issued, and it gives the certificate holder no rights. The policy and its endorsements decide coverage. For important questions, ask for the endorsement or declarations page and confirm details with the broker or insurer.',
    },
    {
      question: 'What is the difference between a certificate holder and an additional insured?',
      answer:
        'A certificate holder is the party the certificate was issued to. An additional insured has been added to the vendor’s policy, usually by an endorsement, and may have rights under it. Being named as certificate holder does not make you an additional insured.',
    },
    {
      question: 'Where is the expiration date on a COI?',
      answer:
        'On an ACORD 25, look for the POLICY EXP column in the coverage table. Each policy has its own row, so there can be several expiration dates on one certificate. The date in the top corner is when the certificate was issued, not when coverage ends.',
    },
    {
      question: 'How do you verify a certificate of insurance?',
      answer:
        'Check the names, dates, limits and form against your contract, then ask for the endorsements. If something looks wrong, contact the insurance agent or insurer using contact details you found yourself, not only those on the certificate. For workers’ compensation, use the state’s online lookup if there is one.',
    },
    {
      question: 'Can AI approve certificates of insurance?',
      answer:
        'AI can read certificates and fixed rules can compare them with your requirements. Simple matches can go to a quick approval. Unclear wording, missing endorsements and any waiver should go to a person, because the software sees documents, not the full policy or how a claim would be decided.',
    },
  ],
  related: [
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/blog/vendor-onboarding-automation', label: 'Vendor onboarding automation' },
    { href: '/blog/vendor-risk-monitoring-automation', label: 'Vendor risk monitoring' },
    { href: '/blog/contract-obligation-tracking', label: 'Contract obligation tracking' },
  ],
  sources: [
    { label: 'Certificates of Insurance: Frequently Asked Questions (ACORD)', url: ACORD_FAQ, checked: '2026-12-30' },
    { label: 'ACORD 25 (2025/12), Certificate of Liability Insurance (hosted by New York DFS)', url: ACORD_25, checked: '2026-12-30' },
    { label: 'Input from ACORD on the changes to the ACORD 25 (Independent Insurance Agents & Brokers of America)', url: BIG_I, checked: '2026-12-30' },
    { label: 'The old ACORD certificate form (Big I New York)', url: BIG_I_NY, checked: '2026-12-30' },
    { label: 'Certificates of Insurance (New York Department of Financial Services)', url: NY_DFS, checked: '2026-12-30' },
    { label: 'Certificates of Insurance (Georgia Office of Commissioner of Insurance and Safety Fire)', url: GA_COI, checked: '2026-12-30' },
    { label: 'How to Verify Workers Compensation Coverage (Georgia Office of Commissioner of Insurance and Safety Fire)', url: GA_WC, checked: '2026-12-30' },
    { label: 'Additional Insured Endorsements (County of Sonoma)', url: SONOMA_AI, checked: '2026-12-30' },
    { label: 'Certificates of Insurance and terminology (County of Sonoma)', url: SONOMA_COI, checked: '2026-12-30' },
  ],
};
