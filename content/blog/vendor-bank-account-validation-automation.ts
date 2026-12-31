// content/blog/vendor-bank-account-validation-automation.ts
// Research, keyword map, competitor table and evidence: content/seo-content/blog-vendor-bank-account-validation-automation-seo/README.md
// Uniqueness gate (31 Dec 2026): the brief proposed /blog/vendor-bank-account-change-verification-automation, which already
// exists (22 Dec 2026, live, score 100). That post owns verifying the REQUEST: pending change, trusted contacts, callback
// evidence, four-role approval, controlled update, sync, first-payment policy. This post takes the narrower angle the brief
// itself stresses (Stage 6, "test payments are not proof") and no site page covers: validating the ACCOUNT. What format
// checks, routing lookups, prenotes, micro-entries and test payments, bank letters, ownership services and payee name
// checks each prove and do not prove; how to act on Verified / Failed / Inconclusive / not performed / name mismatch;
// binding approval to the validated version; checking the payment run against it; re-validation triggers. The change
// workflow is summarized and linked, not repeated. /blog/vendor-onboarding-automation keeps first-time collection.
// Primary keyword: "vendor bank account validation" (title, H1, intro, 2+ H2s). No volume data: Trends averages 0 for
// every vendor/supplier variant; "bank account validation" 0.5-2.6 (62 of 262 weeks). Autocomplete (Google + DDG):
// bank account validation service/software, account validation services, bank account ownership verification,
// ach account validation service; Google only: vendor bank account validation, supplier bank account validation in
// oracle fusion. Not targeted: "how to verify supplier bank details", "supplier bank account verification" (owned by the
// change-verification post's metadata); India ITR/GST/EPFO and other non-US variants.
// Facts only from pages read 31 Dec 2026 (README evidence table): Nacha fraud monitoring phases 1 and 2 and Account
// Validation Resource Center; Oracle 25D readiness + AVS page; D365 vendor bank account workflow; Ramp help; ECB IPR page
// (VoP); Pay.UK CoP (fetch tool); Fed E-Payments Routing Directory; IC3 PSA 2017 and 2024; CISA phishing; JPMorgan BEC
// guide PDF; Citi Beneficiary Change Request PDF; Corpay prenote; Stampli; Trustpair (fetch tool); NIST AC-5/AC-6 (OSCAL);
// AWS idempotency. No prenote waiting period (Nacha rule page 404), no micro-entry dollar limit (Nacha pages 404), no IBAN or
// BIC algorithm (ISO pages 403), no EPC/Swift/Early Warning claims (403). Nacha's 2026 rule is NOT described as requiring an
// ownership check. No loss statistics. All three examples are hypothetical. Clickmasters is an implementation partner, not
// a validation network or fraud product; no prebuilt connectors claimed. Company facts (founded 2022, 1,000+ projects)
// owner-confirmed. No links in FAQ answers or inside bold. US spelling.
import type { BlogArticle } from './types';

const NACHA_P1 = 'https://www.nacha.org/rules/risk-management-topics-fraud-monitoring-phase-1';
const NACHA_P2 = 'https://www.nacha.org/rules/risk-management-topics-fraud-monitoring-phase-2';
const NACHA_AV = 'https://www.nacha.org/content/account-validation-resource-center';
const ORACLE_25D = 'https://docs.oracle.com/en/cloud/saas/readiness/erp/25d/fins25d/25D-fin-wn-f41051.htm';
const ORACLE_AVS = 'https://docs.oracle.com/en/cloud/saas/financials/25d/facsf/bank-account-validation-service.html';
const D365_BANK = 'https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/vendor-bank-account-workflow';
const RAMP = 'https://support.ramp.com/vendor-verification/';
const ECB_IPR = 'https://www.ecb.europa.eu/paym/retail/instant_payments/html/instant_payments_regulation.en.html';
const PAYUK_COP = 'https://www.wearepay.uk/what-we-do/overlay-services/confirmation-of-payee/';
const FRB_DIR = 'https://www.frbservices.org/resources/e-payments-routing-directory/';
const IC3_2017 = 'https://www.ic3.gov/PSA/2017/PSA170504';
const IC3_2024 = 'https://www.ic3.gov/PSA/2024/PSA240911';
const CISA = 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing';
const JPM_BEC = 'https://www.jpmorgan.com/content/dam/jpm/commercial-banking/insights/cybersecurity/defending-against-business-email-compromise.pdf';
const CITI_BCR = 'https://www.citi.com/tts/sa/cybersecurity-toolkit/assets/docs/best-practices/Beneficiary_Change_Request.pdf';
const CORPAY_PRENOTE = 'https://www.corpay.com/resources/blog/ach-prenote';
const STAMPLI = 'https://www.stampli.com/resources/vendor-bank-account-verification-methods/';
const TRUSTPAIR = 'https://trustpair.com/blog/how-to-verify-a-vendor-bank-change/';
const NIST_80053 = 'https://github.com/usnistgov/oscal-content/blob/main/nist.gov/SP800-53/rev5/json/NIST_SP-800-53_rev5_catalog.json';
const AWS_IDEMPOTENCY = 'https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/';

const IMG = '/images/blog/vendor-bank-account-validation-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const vendorBankAccountValidationAutomation: BlogArticle = {
  slug: 'vendor-bank-account-validation-automation',
  title: 'Vendor Bank Account Validation Before Payment | Clickmasters',
  metaDescription:
    'Vendor bank account validation for US finance teams: what format checks, prenotes, test payments and ownership services prove, and how to act on results.',
  keywords:
    'vendor bank account validation, bank account ownership verification, bank account validation service, account validation services, supplier bank account validation, ACH prenote vendor, micro-deposit verification, test payment vendor bank account, verification of payee, vendor bank account approval workflow',
  ogImage: `${IMG}/og.webp`,
  banner: {
    src: `${IMG}/banner-1920.webp`,
    srcSet: srcSet('banner'),
    alt: 'Validation record for a fictional supplier bank-detail change: the format check passed, which shows only that the number is well-formed; the routing lookup found the bank; a prenote came back without a return, which shows the account accepts entries; the ownership service returned inconclusive; the independent callback is still pending. The change is marked not payable.',
    width: 1920,
    height: 630,
  },
  h1: 'Vendor Bank Account Validation: What Each Check Proves Before Payment',
  excerpt:
    'A supplier’s new bank account can pass a format check, a prenote and a test payment and still belong to someone else. What each validation method proves, what it does not, how to act on every result and how automation keeps an unproven account out of the payment run.',
  category: 'Business Process Automation',
  datePublished: '2026-12-31',
  dateModified: '2026-12-31',
  readMinutes: 33,
  intro: [
    'A supplier you have paid for years asks to move its payments to a new account. Your AP system checks the routing number and it is valid. Treasury sends a prenote and nothing comes back. Someone suggests a one-cent test payment, and the person who sent the request confirms it arrived. Every check is green, and none of them has shown that the account belongs to your supplier.',
    'That is the gap this guide is about. **Vendor bank account validation** is the set of checks that tell you something about the account itself: that its number is well-formed, that it exists and accepts payments, and, with the right method, who owns it. Each method answers a different question. Most answer an easier one than the question that matters. The checks a team runs, and how it reads the results, decide whether a fraudulent account can slip into the payment run.',
    'This guide is for AP managers, controllers, treasury teams, vendor master administrators and ERP owners at US companies. It explains what each validation method proves and does not prove, how to act on every result, where validation sits in a bank-detail change, and how automation keeps an account out of payments until the required evidence exists. Verifying that the supplier really asked for the change is a separate control, set out in our companion guide to [vendor bank account change verification](/blog/vendor-bank-account-change-verification-automation). This guide is general information about process design, not legal, banking or security advice.',
  ],
  keyTakeaways: [
    'An email that looks legitimate is **not proof** that a supplier authorized a bank-account change, and a valid account number is not proof of who owns it.',
    'Format checks, routing lookups and prenotes show that an account **could exist or does accept payments**. They say nothing about the owner.',
    'A test payment proves money can reach the account. It **does not prove ownership**, and it sends real money to an account you have not yet trusted.',
    'Ownership services can confirm the owner where they have coverage. **Inconclusive is not a pass**, and some ERP validation statuses do not block payment on their own.',
    'Validation **never replaces** an independent callback to a contact you held before the request, made by someone other than the requester.',
    'Approval must be tied to the **exact validated version** of the bank details, and the first payment run should be checked against it.',
  ],
  sections: [
    {
      heading: 'What vendor bank account validation is, and what it is not',
      blocks: [
        {
          type: 'p',
          text: 'A change to a supplier’s bank details raises several questions, and finance teams often treat them as one. They are separate, and each needs its own evidence:',
        },
        {
          type: 'table',
          caption: 'Five questions behind every supplier bank-detail change',
          head: ['Question', 'What answers it', 'What does not answer it'],
          rows: [
            ['Is the account number well-formed?', 'Format and check-digit rules for the country and scheme', 'Anything about whether the account exists or who owns it'],
            ['Does the account exist and accept payments?', 'Prenote, micro-entries, a bank or provider status check', 'Who owns the account'],
            ['Who owns the account?', 'An ownership or payee name check where the provider has coverage, or evidence confirmed through a trusted channel', 'A letter, a voided check or a screenshot supplied by the requester'],
            ['Did the supplier actually ask for this change?', 'An independent callback to a contact you held before the request', 'The sender address, the email thread, or any check on the account itself'],
            ['Is the account we pay the one we approved?', 'Comparing the payment run with the approved, validated version', 'The fact that the change was approved last week'],
          ],
        },
        {
          type: 'p',
          text: 'Validation covers the first three questions. The fourth is verification of the request, and the fifth is a payment control. A team that runs strong validation but skips the callback can still pay a criminal. If the criminal controls a real account in the supplier’s name, or one with a similar name, it may pass several validation checks. A team that does the callback but never validates the account can pay a mistyped number. All five questions need an answer before the first payment.',
        },
        {
          type: 'p',
          text: 'The practical result is a simple rule for automation. No single check moves an account to “payable”. The workflow records which questions have evidence, and which method supplied it. It keeps the account out of payments until every required question, under your policy, is answered.',
        },
      ],
    },
    {
      heading: 'Why a valid account can still be the wrong account',
      blocks: [
        {
          type: 'p',
          text: 'Business email compromise is built on exactly this gap. The FBI has described for years how a business with a long supplier relationship is asked to send an invoice payment “to an alternate, fraudulent account” ([FBI IC3, 2017](' +
            IC3_2017 +
            ')). The account in such a scheme is real. It is open, it accepts payments and its routing number is valid. The only thing wrong with it is who controls it.',
        },
        {
          type: 'p',
          text: 'Nacha, which governs the ACH Network, names the problem directly in its 2026 fraud monitoring rules. It defines False Pretenses as “the inducement of a payment by a Person misrepresenting (a) that Person’s identity, (b) that Person’s association with or authority to act on behalf of another Person, or (c) the ownership of an account to be credited” ([Nacha](' +
            NACHA_P1 +
            ')). Part (c) is the validation question. Parts (a) and (b) are the request question. A fake supplier bank change usually involves all three.',
        },
        {
          type: 'p',
          text: 'Several validation results look reassuring but leave that question open:',
        },
        {
          type: 'list',
          items: [
            '**The routing number is valid.** It identifies a real bank. The Federal Reserve’s directory “provides basic routing information for Fedwire® Funds Service, Fedwire Securities Service, and FedACH® transactions” ([Federal Reserve Financial Services](' +
              FRB_DIR +
              ')). It tells you nothing about any account at that bank.',
            '**The prenote did not come back.** The account accepts ACH entries. Corpay’s guide puts it plainly: “A fraudster’s account at a real bank passes a prenote just as easily as your vendor’s does” ([Corpay](' +
              CORPAY_PRENOTE +
              ')).',
            '**The test payment arrived.** Someone with access to the account saw it. If that someone answered the request, you have confirmed the fraudster’s account.',
            '**The bank letter looks right.** Letterhead and signatures can be forged. Citi warns that an attacker may pass off “a real or forged company letterhead” as notice of a change to a beneficiary’s banking details ([Citi](' +
              CITI_BCR +
              ')).',
          ],
        },
        {
          type: 'p',
          text: 'None of these checks is useless. Each catches real errors, such as typing mistakes, closed accounts and transposed digits. The mistake is treating any of them as an answer to who owns the account.',
        },
      ],
    },
    {
      heading: 'Validation methods compared: what each proves and what it does not',
      blocks: [
        {
          type: 'p',
          text: 'The table below covers the methods US finance teams commonly use or are offered. Availability, coverage and cost depend on your bank, your payment platform and any provider you contract with. Nacha notes that for the account validation rules it administers, organizations can choose methods including “An ACH prenotification”, “ACH micro-entry verification” and a “Commercially available validation service” ([Nacha](' +
            NACHA_AV +
            ')).',
        },
        {
          type: 'table',
          caption: 'Vendor bank account validation methods',
          head: ['Method', 'What it can show', 'What it cannot show', 'Typical use', 'Main risk if misread'],
          rows: [
            ['Format and check-digit rules', 'The number has the right length, characters and check digits for its scheme', 'That the account exists, is open or belongs to anyone in particular', 'Every request, at intake', 'A passing format check read as “validated”'],
            ['Routing directory lookup', 'The routing number belongs to a participating institution', 'Anything about the account at that institution', 'Every US request', 'Bank name on the request taken as confirmed'],
            ['Duplicate account check', 'Whether the account is already on another vendor or an employee record', 'Whether the new owner is legitimate', 'Every request', 'A shared account between related suppliers treated as fraud without review'],
            ['ACH prenote', 'The account accepts ACH entries, if no return or change notice comes back', 'Who owns the account', 'Before first ACH payments where your bank supports it', 'Silence treated as ownership'],
            ['Micro-entries or test deposits', 'Someone with access to the account can see the amounts', 'That the person confirming them is your supplier', 'Platforms that offer them', 'Confirmation collected from the requester'],
            ['Small test payment', 'Money can reach the account', 'Ownership; and the money is sent before trust exists', 'Some teams, as one layer, confirmed through an established contact', 'Treated as proof, or confirmed by the requester'],
            ['Bank letter or voided check', 'A document claiming ownership', 'That the document is genuine', 'Supporting evidence only', 'Requester-supplied paper accepted as proof'],
            ['Ownership or account owner service', 'Account status and whether the supplier is the owner, where the provider has coverage', 'Anything outside its coverage; it can return inconclusive', 'New accounts and changes, by contract with a provider', 'Inconclusive or “not performed” read as a pass'],
            ['Payee name check (VoP, CoP)', 'Whether the name matches the account at the payee’s bank, for covered payments', 'Payments outside the scheme; authority for the change', 'Euro and UK payments through participating banks', 'A close match accepted without review'],
            ['Independent callback', 'That the supplier, through a contact you held before the request, confirms the change', 'Bank-side ownership on its own', 'Every change', 'Calling a number from the request'],
          ],
        },
      ],
      subsections: [
        {
          heading: 'Format, check-digit and routing checks',
          blocks: [
            {
              type: 'p',
              text: 'These are deterministic and cheap, so run them on every request at intake. US routing numbers carry a check digit, and international identifiers such as IBANs and BICs have published structures. A failed check usually means a typing error. A passing check means only that the number is well-formed. A routing directory lookup adds that the bank participates in the relevant payment service. Neither says anything about the account behind the number.',
            },
            {
              type: 'p',
              text: 'Use these checks for what they are good at: catching mistakes before a person spends time on a request, and rejecting obviously invalid data. Label their result in the case as “format valid”, never “validated”.',
            },
          ],
        },
        {
          heading: 'Prenotes',
          blocks: [
            {
              type: 'p',
              text: 'A prenote is a test entry sent through the ACH Network before live payments. If the receiving bank returns it or sends a notification of change, the details need attention. If nothing comes back, the account accepts entries. Corpay sums up the limit: “A prenote confirms that an account can accept ACH entries. It doesn’t confirm that the account belongs to the vendor” ([Corpay](' +
                CORPAY_PRENOTE +
                ')).',
            },
            {
              type: 'p',
              text: 'Whether and when you can send live payments after a prenote is governed by the Nacha Operating Rules and your bank agreement, so take timing from those, not from a blog. Two practical points matter for automation. A returned prenote must stop the change, not just raise a warning. And a prenote result belongs to one specific set of bank details. If the details change afterwards, the result no longer applies.',
            },
          ],
        },
        {
          heading: 'Micro-entries and test payments',
          blocks: [
            {
              type: 'p',
              text: 'Small deposits or a small test payment show that money can reach the account and that someone with access can see it. Stampli’s guide notes that this kind of verification “cannot prove the requester is your vendor” ([Stampli](' +
                STAMPLI +
                ')). Trustpair adds a second problem: “A small test payment is not always a safe control because it can still send money to a fraudulent account” ([Trustpair](' +
                TRUSTPAIR +
                ')).',
            },
            {
              type: 'p',
              text: 'If you use a test payment at all, use it as one layer. Citi’s guidance pairs it with confirmation from the right person: “Send a small value test transaction to the new account and confirm receipt with the legitimate beneficiary” ([Citi](' +
                CITI_BCR +
                ')). The confirmation must come through a contact you held before the request, not through the person who asked for the change. An unconfirmed test is unfinished, not a soft pass. Stampli makes the same point about micro-deposits: they are “an unfinished control, not a soft pass”.',
            },
          ],
        },
        {
          heading: 'Ownership and account owner services',
          blocks: [
            {
              type: 'p',
              text: 'Ownership services compare the account against bank or network data and report whether the named party owns it. They are the only validation method here that addresses the ownership question directly, and they have limits. Oracle Fusion’s supplier bank account validation, offered through “a paid subscription with JPMorgan”, checks “Bank account owner validity to confirm that the bank account belongs to the supplier” ([Oracle](' +
                ORACLE_25D +
                ')). Its documented limits are instructive:',
            },
            {
              type: 'list',
              items: [
                'It can return **Failed** for an account that is real but not the supplier’s: “Bank account is open and valid, but the supplier isn’t the account owner” ([Oracle](' +
                  ORACLE_AVS +
                  ')).',
                'It can return **Inconclusive**, which “Indicates the bank account isn’t found and can’t be validated, or the account owner can’t be validated”.',
                'For accounts outside its coverage, “a message is displayed indicating that the validation wasn’t performed”.',
                'It “doesn’t support joint ownership validations”.',
                'Most important for automation: “The bank account validation status is informational only and doesn’t prevent payment processing to the supplier bank account.”',
              ],
            },
            {
              type: 'p',
              text: 'That last line applies far beyond Oracle. A validation result is only a control if something acts on it. If the status sits on a screen while the account stays payable, the check has informed someone and protected nothing. Payment platforms say similar things about their own checks. Ramp’s help center states that “Confirming that an account can receive deposits is different from matching its owner to the vendor” and that “An ownership check may require your review and does not guarantee against fraud” ([Ramp](' +
                RAMP +
                ')).',
            },
          ],
        },
        {
          heading: 'Payee name checks outside the US',
          blocks: [
            {
              type: 'p',
              text: 'If you pay suppliers in euro through a bank in the EU or EEA, your bank must offer Verification of Payee. The ECB explains that this “applies to both standard and instant credit transfers”, and that the service “informs payers of any discrepancies between the payment account identifier given and the name of the intended payee”. It returns results such as “match”, “close match”, “no match” or “other” ([ECB](' +
                ECB_IPR +
                ')). In the UK, Confirmation of Payee is an account name-checking service for UK domestic payments ([Pay.UK](' +
                PAYUK_COP +
                ')).',
            },
            {
              type: 'p',
              text: 'These checks run at your bank, often when the payment is set up. For a vendor master workflow, the useful step is to capture the result as evidence and route any close match or no match to review. A name check does not establish that the supplier authorized the change, and coverage differs by country, bank and payment type. Do not assume a check that works for euro transfers exists for your other currencies.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Validation does not replace verifying the request',
      blocks: [
        {
          type: 'p',
          text: 'Even a strong ownership result answers only one question. The request itself still needs independent verification. Our companion guide covers that workflow in depth. These are the rules a validation workflow must respect, because each one closes a gap that account checks leave open.',
        },
        {
          type: 'list',
          items: [
            '**Call out, on a number you already held.** JPMorgan’s guidance is blunt: “Always use a known or trusted number for a system of record” and “Never use a phone number provided to you in an email thread, invoice or attached documentation” ([JPMorgan Chase](' +
              JPM_BEC +
              ')). The FBI says the same: “use previously known numbers, not the numbers provided in the e-mail request” ([FBI IC3](' +
              IC3_2017 +
              ')). A callback to a number the fraudster supplied reaches the fraudster, so it proves nothing.',
            '**Never verify through anything in the request.** That covers the number in the email, the signature block, a new invoice, a link, a number given by a caller and any contact detail submitted with or shortly before the change. CISA’s advice for suspicious messages is to “look up another way to contact the company or person directly” ([CISA](' +
              CISA +
              ')).',
            '**Speak to someone with authority.** Reaching a real employee is not enough. JPMorgan advises: “Always speak to the party who is personally accountable for the change in instructions”, and “Never settle for speaking with just any employee of the vendor”. Your vendor record should name who may change payment instructions for each supplier.',
            '**Protect contact records too.** A common sequence is to change the supplier’s phone number or email first, then send a bank change that “verifies” against the new contact. JPMorgan advises a validating callback for any email requesting “change of payment instructions or change of contact information”, and says “Never use an inbound call to update contact information.” Treat contact changes as controlled changes, and never verify a bank change against a contact that changed recently.',
            '**Separate the duties.** The FBI suggests verifying changes in vendor payment location with “a secondary sign-off by company personnel”. NIST’s separation-of-duties control asks organizations to “Define system access authorizations to support separation of duties” ([NIST SP 800-53 AC-5](' +
              NIST_80053 +
              ')). Request intake, independent verification, validation review, approval, ERP execution and post-change review should not all sit with one person.',
            '**Keep payment controls active.** A bank change must never release a payment. Payments due during the review follow your policy. They might go to the existing verified account, or they might be held. They never go to the new details.',
            '**Keep AI out of the decision.** AI can read and route. It must never confirm identity, establish authority, accept ownership evidence or approve the change.',
          ],
        },
        {
          type: 'callout',
          title: 'Hold the change, not necessarily the supplier',
          text: 'Placing a bank-detail change on hold means the new details cannot be used. The supplier’s existing, verified account can stay active, so genuine invoices are still paid on time. Blocking all payments to the supplier is a different, stronger step. Some policies require it for high-risk cases, such as a suspected compromise of the supplier’s email. Decide in advance which cases get which treatment, and let the workflow apply it.',
        },
      ],
    },
    {
      heading: 'How to read vendor bank account validation results',
      blocks: [
        {
          type: 'p',
          text: 'A validation workflow is only as good as its rules for acting on results. Every possible result needs a defined next step, written down before the first request arrives. The table below is a starting point to adapt to your own policy and your provider’s documented result codes.',
        },
        {
          type: 'table',
          caption: 'Validation result and required action',
          head: ['Result', 'What it means', 'Workflow action', 'Who decides next'],
          rows: [
            ['Format invalid', 'The number cannot be right for its scheme', 'Return to the requester through the approved channel; nothing else starts', 'Intake'],
            ['Routing number not found', 'No participating institution for that number', 'Treat as invalid; return for correction', 'Intake'],
            ['Account already on another vendor or an employee', 'Possible duplicate, related supplier or diversion', 'Hold; open a review case with both records', 'Vendor master owner, then fraud review if unexplained'],
            ['Prenote returned or change notice received', 'The details are wrong or have changed', 'Stop; do not send live payments; ask for corrected details', 'AP, with the supplier through a trusted contact'],
            ['Ownership verified', 'Provider reports the supplier owns the open account', 'Record the evidence; continue to approval if verification is also complete', 'Approver'],
            ['Failed: invalid or closed', 'The account cannot receive payments', 'Reject this version; request new details', 'AP'],
            ['Failed: open but not owned by the supplier', 'A real account that belongs to someone else', 'Escalate as suspected fraud unless a documented reason exists', 'Fraud or security review, then controller'],
            ['Inconclusive', 'The provider could not confirm the account or the owner', 'Hold; require an alternative evidence route under policy', 'Senior AP or treasury reviewer'],
            ['Not performed (no coverage)', 'The service does not cover this country or bank', 'Same as inconclusive; never treat as passed', 'Senior AP or treasury reviewer'],
            ['Name close match', 'The account name is similar but not identical', 'Review the difference against the supplier’s legal and trading names', 'Vendor master owner'],
            ['Name no match', 'The account name differs', 'Hold; escalate', 'Fraud or security review'],
            ['Provider unavailable or timed out', 'No result was obtained', 'Retry within limits; the case stays pending', 'Workflow owner if retries run out'],
          ],
        },
        {
          type: 'p',
          text: 'Three rules make this table safe in practice. First, no result is ever upgraded silently. Inconclusive stays inconclusive until a named person records an alternative route and its evidence. Second, the action column is enforced by the workflow, not left to someone reading a status field. Third, every result is stored with the provider, the method, the date and the exact bank-detail version it refers to.',
        },
      ],
      subsections: [
        {
          heading: 'Name mismatches with a legitimate explanation',
          blocks: [
            {
              type: 'p',
              text: 'Some genuine suppliers will not produce a clean name match. Common reasons include:',
            },
            {
              type: 'list',
              items: [
                '**Trading names.** The account is in a trade name rather than the legal name on your vendor record.',
                '**Group treasury.** A parent company or shared-service entity receives payments for several subsidiaries.',
                '**Recent legal name changes**, after a merger, acquisition or restructuring.',
                '**Joint or unusual account structures** that some services do not support at all.',
                '**Payments to a third party**, such as a factor the supplier has assigned its receivables to.',
              ],
            },
            {
              type: 'p',
              text: 'Each of these is also exactly what a fraudster would claim. So a legitimate explanation is a reason to collect specific evidence, not a reason to approve. That evidence might be the supplier’s confirmation through its established contact, documents tied to your existing contract or records, or legal review of an assignment. A payment to a different legal entity is a change of beneficiary, not a bank-detail update. Route it as one.',
            },
          ],
        },
        {
          heading: 'When to validate again',
          blocks: [
            {
              type: 'p',
              text: 'A validation result describes an account at one point in time. Define re-validation triggers in policy and let the workflow apply them. Typical triggers are any change to the account number, routing number, IBAN, beneficiary name, bank country or currency. Others are a returned payment, a notification of change, a change to the supplier’s legal entity and a long period with no payments. Oracle’s service, for example, runs “for new bank accounts as well as when existing bank accounts are updated” ([Oracle](' +
                ORACLE_25D +
                ')). Your own rules decide the rest.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Where validation sits in a supplier bank-detail change',
      blocks: [
        {
          type: 'p',
          text: 'Validation is one stage in a longer change. The figure shows the full path and where each kind of failure leaves it. The table after it sets out each stage, with validation evidence threaded through. The callback and approval stages are covered in more depth in our companion guide.',
        },
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: 'Vendor bank account change path with validation: request received; change placed on hold while existing verified details stay active; supplier record matched; trusted contact retrieved from records that predate the request; independent verification by outbound call; bank account validation covering format, existence and ownership; approval tied to the validated version; controlled ERP update; synchronization to connected systems; post-update read-back and first payment check; audit closure. Failed verification leads to rejection and investigation. Incomplete evidence pauses the case. Inconclusive validation goes to senior review and never counts as a pass. A rejected approval closes the case with a reason. Integration failure keeps the change pending until reconciliation confirms the values.',
          width: 1920,
          height: 2894,
        },
        {
          type: 'table',
          caption: 'Bank-detail change stages and their validation evidence',
          head: ['Stage', 'What happens', 'Evidence captured', 'Cannot proceed until'],
          rows: [
            ['1. Request capture', 'One case per request from an approved channel', 'Original message or submission, channel, time', 'A case exists with its source'],
            ['2. Immediate hold', 'New details stored as pending; existing details stay active', 'Hold status, case ID', 'Hold confirmed; nothing sent to the ERP'],
            ['3. Supplier match', 'Match to one vendor by stable identifiers', 'Vendor ID and matching evidence', 'Exactly one record linked'],
            ['4. Completeness and format', 'Required fields, documents, format and routing checks', 'Check results', 'Request complete and well-formed'],
            ['5. Independent verification', 'Outbound call to a trusted contact with authority', 'Verification record', 'Supplier confirms the exact details'],
            ['6. Bank validation', 'Existence, ownership and name checks under policy', 'Method, provider, result, version', 'Every required check passed or formally resolved'],
            ['7. Risk review', 'Indicators set the level of review', 'Indicators and reviewer notes', 'Reviewer signs off'],
            ['8. Approval', 'Approvers sign the validated version', 'Approver, decision, version, policy', 'All required approvals on the current version'],
            ['9. Controlled ERP update', 'Authorized execution of approved values only', 'Before and after values, executor', 'Update succeeded'],
            ['10. Synchronization', 'Approved record flows to connected systems', 'Per-system result', 'Every system acknowledged'],
            ['11. Post-update verification', 'Read back and compare with approved values', 'Comparison result', 'Every system matches'],
            ['12. First payment control', 'Payment run checked against the approved version', 'Review record', 'Released under policy, or held'],
            ['13. Monitoring and audit', 'Reports, re-validation triggers, closure', 'Full case file', 'Case closed with outcome'],
          ],
        },
      ],
      subsections: [
        {
          heading: 'Stage 1: Request capture',
          blocks: [
            {
              type: 'p',
              text: 'Requests may arrive through a secure supplier portal, an approved supplier management platform, a controlled finance mailbox, a procurement interface, an internal finance application or an approved API integration. Whatever the channel, the request creates a review case. It never updates a vendor record directly. An email is a claim that something should change, not an instruction to change it.',
            },
            {
              type: 'p',
              text: 'The case captures the supplier ID, legal supplier name, existing vendor record, requester identity, request channel and request date. It also takes the current bank record reference, the requested new banking information, supporting documents, effective date, reason for change, payment currency, country and the internal request owner. Each new request is checked against open cases for the same supplier. A duplicate is linked to the existing case, not processed alongside it, and a conflicting second request makes the case higher risk.',
            },
          ],
        },
        {
          heading: 'Stages 2 to 4: Hold, match and completeness',
          blocks: [
            {
              type: 'p',
              text: 'The new details go into a pending record, separate from the active vendor master. The existing approved details stay in force, the new ones cannot be selected for payment, and the case shows its payment control status to anyone who looks. AP, treasury and the vendor master owner are notified. Nothing unapproved goes to the ERP.',
            },
            {
              type: 'p',
              text: 'Matching uses stable identifiers: vendor ID, legal entity name, a tax or business identifier where you collect one, country, and your ERP business partner ID. A name alone is never enough. Look-alike names, duplicate vendor records, parent and subsidiary entities, several remit-to locations and currency-specific accounts all make name matching unsafe. The workflow never merges supplier records because names or account numbers look alike. Possible duplicates go to the vendor master owner. Our guide to [duplicate invoice detection](/blog/duplicate-invoice-detection-automation) covers why duplicate vendors are a payment risk in their own right.',
            },
            {
              type: 'p',
              text: 'Completeness checks look for missing fields and documents, invalid formats, inconsistent names, unsupported countries or currencies, contradictory values and repeated requests. They also flag unusual urgency and changes to several contact fields at once. They decide whether a request is ready for review. They are not evidence that it is genuine.',
            },
          ],
        },
        {
          heading: 'Stages 5 and 6: Independent verification, then bank validation',
          blocks: [
            {
              type: 'p',
              text: 'The workflow pulls the trusted contact from the approved vendor master record, a previously verified contact record, an executed contract, established procurement records, or another source your policy approves. It assigns the call to an employee who did not receive the request. The verification record holds the verifier, the date and time, the source of the number and the contact reached. It also holds that person’s identity, role and authority, confirmation of the exact requested change, the result, any exceptions and short notes. A second independent method, such as another established contact, can be required for high-risk cases. Do not keep call recordings unless your policy requires them.',
            },
            {
              type: 'p',
              text: 'Bank validation then runs the methods your policy requires for this supplier and country, as covered earlier in this guide. The verified details from the call and the validated details must be the same version. If they differ, both restart.',
            },
          ],
        },
        {
          heading: 'Stages 7 and 8: Risk review and approval',
          blocks: [
            {
              type: 'p',
              text: 'Risk indicators decide how much review a case gets. They do not decide whether it is genuine. Common indicators include:',
            },
            {
              type: 'list',
              items: [
                'A new bank country or currency, or the first bank change for this supplier.',
                'Contact details changed recently, or a conflicting supplier identity.',
                'Urgency, repeated changes, or a request at an unusual time.',
                'A new or inconsistent beneficiary name.',
                'Verification or validation that was incomplete or inconclusive.',
                'A high-value supplier, or an unexpected change of payment method.',
              ],
            },
            {
              type: 'p',
              text: 'Do not turn these into a score and present it as a fraud prediction. Use them as documented triggers for extra review.',
            },
            {
              type: 'p',
              text: 'Approval follows your documented policy and authorization limits. Participants might include AP, procurement, the vendor master administrator, a finance manager, the controller, treasury, the security or fraud team, and the CFO or a delegate above defined thresholds. Each approval records the approver, decision, timestamp, reason, evidence reviewed, approval limit, policy version and request version. The workflow blocks self-approval and unauthorized overrides. It also blocks approval of an outdated version, and of bank details that differ from the verified and validated ones.',
            },
          ],
        },
        {
          heading: 'Stages 9 to 11: Update, synchronize and read back',
          blocks: [
            {
              type: 'p',
              text: 'Only after every mandatory control passes does the approved change reach the authoritative vendor record. That covers the vendor master or business partner record, payment method, currency, country, bank details and effective date, with the change reference, approval evidence and prior values kept in history. Ordinary AP users should not have unrestricted edit access to these fields. NIST’s least-privilege control describes the principle: “allowing only authorized accesses for users (or processes acting on behalf of users) that are necessary to accomplish assigned organizational tasks” ([NIST SP 800-53 AC-6](' +
                NIST_80053 +
                ')).',
            },
            {
              type: 'p',
              text: 'The approved record then flows to AP, procurement, treasury, payment platforms, supplier portals and reporting. One system owns the bank record. A downstream system must never overwrite it with an older or unverified value. After every write, the workflow reads the record back from each system and compares it with the approved version. A successful API response says the request was accepted. Only the read-back shows what the record now holds. Our guide to [data reconciliation between systems](/blog/data-reconciliation-between-systems) explains how to compare records across systems.',
            },
          ],
        },
        {
          heading: 'Stages 12 and 13: First payment and monitoring',
          blocks: [
            {
              type: 'p',
              text: 'The first payment to changed details can carry extra controls under your policy. These might include a payment run review, a check that the bank details in the payment file match the approved version, and an amount and currency check. Others are separate payment authorization, a notice to the supplier’s established contact, and reconciliation once the payment settles. There is no universal rule that a first payment must be delayed, or by how long. That depends on your policy, the payment method and your banking arrangements.',
            },
            {
              type: 'p',
              text: 'If a payment does go to a fraudulent account, speed matters. The FBI advises: “Immediately contact your financial institution and request a recall of the funds” ([FBI IC3, 2024](' +
                IC3_2024 +
                ')). JPMorgan warns that “once a payment has been released, there are no guarantees the funds will be recovered”. Your incident plan should name who calls the bank.',
            },
            {
              type: 'p',
              text: 'Ongoing monitoring covers several lists:',
            },
            {
              type: 'list',
              items: [
                'Recent bank-detail changes.',
                'Cases pending verification or validation, and changes awaiting approval.',
                'Rejected changes.',
                'Failed ERP updates.',
                'Repeated changes and contact-detail changes.',
                'Changes made shortly before payment runs.',
                'Supplier records with unresolved discrepancies.',
              ],
            },
            {
              type: 'p',
              text: 'Keeping the old value, the new value, the source, the validation evidence, the approvals and the timestamps is what makes a change reviewable later.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Exception management: when validation or verification does not pass',
      blocks: [
        {
          type: 'p',
          text: 'Most of the risk in this process sits in its exceptions. A clean request is easy. The dangerous cases are the ones where something is missing, unclear or broken, and the pressure to pay the supplier pushes someone to improvise. The rule that holds the process together is that **a failed or incomplete check never becomes an approved change by default**. An exception is a case state with an owner. It is not a note in an email.',
        },
        {
          type: 'p',
          text: 'Every exception carries a unique case ID, severity, current state and responsible owner. It also carries the evidence, the required action, an escalation path, a deadline and a resolution record. Severity and deadlines in the table are examples. Set your own in policy.',
        },
        {
          type: 'table',
          caption: 'Exception handling for vendor bank-detail changes (example severities)',
          head: ['Exception', 'Severity', 'State', 'Owner', 'Required action', 'Escalation'],
          rows: [
            ['Supplier identity cannot be matched', 'Medium', 'Paused', 'Vendor master owner', 'Resolve to one record or route to new-supplier onboarding', 'Controller if a near-duplicate is involved'],
            ['Trusted contact missing', 'High', 'Paused', 'AP lead', 'Find an older contact in contract or procurement records', 'Procurement owner of the relationship'],
            ['Callback fails to reach anyone', 'Medium', 'Paused', 'Verifier', 'Retry on the trusted contact; never on a supplied number', 'AP lead after your defined attempts'],
            ['Contact denies the change', 'Critical', 'Under investigation', 'Fraud or security lead', 'Preserve the request; notify the supplier through the trusted contact', 'Controller and incident process'],
            ['Contact is not authorized', 'High', 'Paused', 'Verifier', 'Ask for the authorized person through the trusted channel', 'AP lead'],
            ['Validation inconclusive or not performed', 'High', 'Paused', 'Treasury or senior AP', 'Alternative evidence route under policy', 'Controller'],
            ['Account open but owned by someone else', 'Critical', 'Under investigation', 'Fraud or security lead', 'Stop; check for a documented reason such as an assignment', 'Controller and incident process'],
            ['Documents inconsistent', 'High', 'Paused', 'AP lead', 'Resolve with the supplier through the trusted contact', 'Fraud review if not explained'],
            ['Account belongs to a different legal entity', 'High', 'Paused', 'Vendor master owner', 'Treat as a change of beneficiary; legal or finance review', 'Controller'],
            ['Approver rejects', 'Medium', 'Rejected', 'Case owner', 'Close with reason; tell the supplier through the trusted contact', 'None unless suspicious'],
            ['Required approver unavailable', 'Medium', 'Awaiting approval', 'Workflow owner', 'Route to the documented delegate; never skip', 'Controller'],
            ['ERP update fails', 'High', 'Approved, not applied', 'ERP owner', 'Retry with the same key; then manual fix by an authorized user', 'Finance systems lead'],
            ['Downstream sync fails', 'High', 'Applied, not synchronized', 'Integration owner', 'Retry; reconcile; keep first-payment flag on', 'Finance systems lead'],
            ['New change before the first completes', 'High', 'Superseded', 'Case owner', 'Link cases; restart verification and validation for the new version', 'Fraud review if repeated'],
            ['Suspicious change found after approval', 'Critical', 'Reopened', 'Fraud or security lead', 'Block payments to the new details; review recent payments', 'CFO and incident process'],
          ],
        },
        {
          type: 'p',
          text: 'Use three outcomes and define each one:',
        },
        {
          type: 'list',
          items: [
            '**Reject** when the supplier denies the change, the details fail validation as invalid, or an approver declines.',
            '**Pause** when evidence is missing or a step cannot run yet. The case waits with an owner and a deadline, and payments follow your hold policy.',
            '**Escalate** when there are signs of fraud, an unexplained ownership mismatch, or a breach of control after approval.',
          ],
        },
        {
          type: 'p',
          text: 'Rejected and suspicious requests are kept in full, with the original message, headers and attachments, because they may be needed by your bank or law enforcement. If funds were sent, the FBI asks victims to file a complaint at ic3.gov “as soon as possible”.',
        },
      ],
    },
    {
      heading: 'Three examples',
      blocks: [
        {
          type: 'callout',
          title: 'Hypothetical examples',
          text: 'These examples are illustrations, not Clickmasters client cases. The companies, people, systems and details are invented, and the controls shown are one possible policy, not a recommendation for yours.',
        },
      ],
      subsections: [
        {
          heading: 'Example 1: A genuine change, verified and validated',
          blocks: [
            {
              type: 'p',
              text: 'A packaging supplier moves its payments to a new bank after a refinancing. Its AR manager submits the change through the supplier portal with a bank letter and the effective date.',
            },
            {
              type: 'list',
              ordered: true,
              items: [
                'The portal submission creates case BCR-1042 and stores the request and letter.',
                'The workflow matches vendor V-20817 by vendor ID and tax ID, and confirms there is one record.',
                'The new details go into a pending record. Invoices due this week still go to the existing verified account.',
                'Format and routing checks pass. No other vendor or employee uses the new account.',
                'The workflow retrieves the supplier’s controller contact from the vendor master. It has been unchanged for two years and is named as authorized for payment changes.',
                'An AP specialist who did not receive the request calls that number. The controller confirms the change and reads out the new account details, which match.',
                'The bank ownership service returns verified for the supplier as owner. The result is stored with the version ID.',
                'The AP manager and the controller approve the validated version. Neither requested or verified it.',
                'An authorized vendor master administrator applies the change in the ERP.',
                'The workflow reads the record back. The saved values match the approved ones.',
                'The change syncs to the payment platform, and the read-back there matches too.',
                'The first payment run is checked against the approved version and released under policy. The supplier’s controller is notified through the established contact.',
                'The case closes as verified, with every record attached.',
              ],
            },
          ],
        },
        {
          heading: 'Example 2: A fraudulent change that passes the easy checks',
          blocks: [
            {
              type: 'p',
              text: 'An email that appears to come from a long-standing logistics supplier asks AP to update its bank details before the next payment run. It attaches a letter on letterhead and gives a mobile number “for quick questions”.',
            },
            {
              type: 'list',
              ordered: true,
              items: [
                'The email creates case BCR-1077. The request is held and the supplier’s existing details stay active.',
                'Format and routing checks pass. The new account is at a real bank.',
                'A prenote, sent under the team’s standard process, comes back with no return. The account accepts entries. The workflow records that result, and nothing more.',
                'The ownership service returns failed: the account is open and valid, but the supplier is not the owner. The case escalates to the fraud lead.',
                'The verifier ignores the mobile number in the email. They call the supplier’s finance contact from the vendor master, a number on file since the contract was signed.',
                'The supplier knows nothing about the change. Its own mailbox may be compromised.',
                'The case moves to under investigation. The original email, headers and attachments are preserved. No ERP update happens at any point.',
                'The supplier is told through the trusted contact, and payments continue to the verified account. The case closes as rejected, as suspected fraud.',
              ],
            },
            {
              type: 'p',
              text: 'The lesson is in step 3. Had the team treated a clean prenote as validation, the account would have looked ready.',
            },
          ],
        },
        {
          heading: 'Example 3: A genuine change with an inconclusive result and a failed sync',
          blocks: [
            {
              type: 'p',
              text: 'A US engineering contractor asks to be paid in euro to an account at its new German subsidiary’s bank. Verification by callback to the established contact succeeds. The US ownership service returns “not performed” because the account is outside its coverage.',
            },
            {
              type: 'list',
              ordered: true,
              items: [
                'The workflow treats “not performed” like inconclusive and pauses the case for treasury review.',
                'The account is in the subsidiary’s name, not the contracting entity’s. Treasury records this as a change of beneficiary, and legal confirms it against the contract.',
                'Treasury records the alternative evidence route and its result: the supplier’s written confirmation through the established contact, plus the payee name check result from the company’s euro-paying bank.',
                'The controller and treasury approve the validated version.',
                'The ERP update succeeds, but the sync to the payment platform times out.',
                'The workflow does not report the change as complete. The case shows “applied, not synchronized”, and the first-payment flag stays on.',
                'The retry uses the same idempotency key, so a second update cannot be applied. The read-back finds the payment platform still holding the old details.',
                'The integration owner is notified with the case ID and fixes the mapping error. Reconciliation then shows every system holding the approved version.',
                'Only then does the case close. The first payment is checked against the approved version before release.',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Workflow configuration: triggers, actions and controls',
      blocks: [
        {
          type: 'p',
          text: 'This is how the rules above become workflow configuration. Every row has a human control and a failure path, because a step that can fail silently is not a control.',
        },
        {
          type: 'table',
          caption: 'Bank-detail change workflow configuration',
          head: ['Trigger', 'Automated action', 'Human control', 'Success condition', 'Failure handling'],
          rows: [
            ['Bank-change request received', 'Create case; store original; set hold', 'Intake checks channel', 'Case with source and hold', 'Off-channel request flagged and redirected'],
            ['Supplier record matched', 'Link vendor ID; load current details', 'Resolve ambiguous matches', 'One record linked', 'Paused to vendor master owner'],
            ['Duplicate request found', 'Link to open case; raise risk', 'Case owner reviews both', 'One active case', 'Conflicting values escalate'],
            ['Required information missing', 'List the gaps; request through approved channel', 'Intake confirms', 'Request complete', 'Paused with deadline; closed if expired'],
            ['Independent verification scheduled', 'Assign task with trusted contact and its source date', 'Verifier is not the requester', 'Task assigned', 'No trusted contact: exception'],
            ['Callback completed', 'Require all evidence fields', 'Verifier records the result', 'Exact details confirmed', 'Mismatch: escalate'],
            ['Callback unsuccessful', 'Schedule retry on the same trusted contact', 'Verifier; AP lead after limit', 'Contact reached', 'Escalate; never switch to a supplied number'],
            ['Banking validation completed', 'Map result to action; store with version', 'Reviewer for anything not verified', 'Required checks passed', 'Per the result table'],
            ['Risk indicator detected', 'Add review step', 'Reviewer signs off', 'Review recorded', 'Escalate to fraud review'],
            ['Approval requested', 'Route by matrix; block conflicted users', 'Approvers', 'All approvals on current version', 'Delegate if unavailable'],
            ['Approval rejected', 'Close case with reason; notify via trusted contact', 'Case owner', 'Case closed', 'Suspicious rejection escalates'],
            ['Approval completed', 'Open execution task for authorized user', 'Executor is not the requester or verifier', 'Task ready', 'Version changed: approvals void'],
            ['ERP update submitted', 'Send with idempotency key', 'Executor', 'Acknowledged', 'Retry with same key, then exception'],
            ['ERP update confirmed', 'Read back; compare with approved version', 'ERP owner on mismatch', 'Values match', 'Mismatch reopens case; payments blocked'],
            ['Downstream synchronization failed', 'Retry within limits; alert owner', 'Integration owner', 'All systems match', 'First-payment flag stays on'],
            ['First payment review required', 'Flag payment; check file against approved version', 'Payment approver', 'Released under policy', 'Mismatch stops that payment'],
            ['Change closed', 'Lock history; schedule re-validation triggers', 'Post-change reviewer', 'Case closed with outcome', 'Missing evidence reopens'],
          ],
        },
        {
          type: 'p',
          text: 'Our [business process automation](/services/business-process-automation) service builds this kind of workflow. It turns your written policy into stages, owners, deadlines and escalations, and blocks a case from moving on while a mandatory check is incomplete.',
        },
      ],
    },
    {
      heading: 'Technical architecture for vendor bank account validation',
      blocks: [
        {
          type: 'p',
          text: 'The components below can live in one platform or several. What matters is that each responsibility has a clear home and that none of them can be bypassed.',
        },
        {
          type: 'table',
          caption: 'Components and their responsibilities',
          head: ['Component', 'Responsibility', 'Must never'],
          rows: [
            ['Secure request intake', 'Create cases from approved channels; keep originals', 'Update a vendor record'],
            ['Vendor master data source', 'Hold the authoritative bank record and its history', 'Accept unapproved edits through any route'],
            ['Supplier identity matching', 'Link requests to one record by stable identifiers', 'Merge records on name similarity'],
            ['Trusted contact repository', 'Contacts with their source and last-change date', 'Offer a contact changed in the same case'],
            ['Verification task management', 'Assign callbacks; enforce evidence fields', 'Let the requester verify'],
            ['Banking validation provider', 'Return documented results for covered accounts', 'Be treated as covering what it does not'],
            ['Risk and policy rules', 'Decide required checks and review levels', 'Produce a verdict on authenticity'],
            ['Approval engine', 'Route by matrix; bind approvals to versions', 'Allow self-approval or stale approval'],
            ['ERP update connector', 'Apply approved versions idempotently', 'Write values that differ from the approved version'],
            ['Downstream synchronization', 'Distribute the approved record; read back', 'Let a downstream copy overwrite the source'],
            ['Exception management', 'Own every failure with a deadline', 'Close an exception without a resolution'],
            ['Audit and reporting', 'Keep the complete, restricted case history', 'Expose full account numbers broadly'],
          ],
        },
      ],
      subsections: [
        {
          heading: 'Idempotency',
          blocks: [
            {
              type: 'p',
              text: 'Webhooks can arrive twice and network calls get retried. An idempotent operation, in the AWS Builders’ Library definition, is “one where a request can be retransmitted or retried with no additional side effects” ([AWS](' +
                AWS_IDEMPOTENCY +
                ')). In this workflow, an intake event carries a key so it cannot open two cases. Each ERP write carries the case and version ID, so a retry cannot apply a change twice. Before retrying after a timeout, the workflow reads the target record. A timeout does not mean the write failed.',
            },
          ],
        },
        {
          heading: 'Version control',
          blocks: [
            {
              type: 'p',
              text: 'Every set of bank details in a case gets a version ID, and every piece of evidence points to one: the callback record, each validation result, each approval. If any value changes after approval, even one digit or the beneficiary name, the earlier approvals and validation results no longer apply to the new version. The workflow voids them automatically and restarts the required steps. At payment time, the payment file is compared with the approved version, not with whatever the vendor master holds now.',
            },
          ],
        },
        {
          heading: 'Separation of duties in the system',
          blocks: [
            {
              type: 'p',
              text: 'The workflow records the identity behind each role: requester, verifier, validation reviewer, approvers, executor and post-change reviewer. It refuses any assignment that breaks your separation rules. Integration service accounts have their own credentials and only the permissions they need. They can apply approved versions, but they cannot approve anything.',
            },
          ],
        },
        {
          heading: 'Audit logging and data protection',
          blocks: [
            {
              type: 'p',
              text: 'The audit record keeps several things together:',
            },
            {
              type: 'list',
              items: [
                'The original request and its channel.',
                'The supplier record reference and the trusted contact source.',
                'Verification and validation evidence, and approval records.',
                'Before and after values, with access restricted.',
                'The ERP update reference, synchronization results and exception history.',
              ],
            },
            {
              type: 'p',
              text: 'Treat bank details as sensitive financial information. Apply least-privilege access and encryption in transit and at rest. Mask account numbers on screens and in notifications, keep storage secure and log every access. Follow your retention rules, restrict exports and keep integration credentials in a managed secrets store, never in workflow scripts. Notifications and case summaries can refer to an account by its last four digits.',
            },
          ],
        },
      ],
    },
    {
      heading: 'AI versus deterministic automation in validation',
      blocks: [
        {
          type: 'p',
          text: 'AI is useful for reading and routing. Ownership, identity and authority are questions for evidence and accountable people.',
        },
        {
          type: 'table',
          caption: 'Where AI fits, and where it does not',
          head: ['Activity', 'Recommended approach', 'Human involvement'],
          rows: [
            ['Request classification', 'AI-assisted classification', 'Review ambiguous cases'],
            ['Document extraction', 'AI-assisted extraction', 'Verify extracted values'],
            ['Supplier record matching', 'Deterministic matching with review', 'Resolve ambiguous matches'],
            ['Callback task creation', 'Workflow automation', 'Employee performs verification'],
            ['Identity and authority confirmation', 'Approved verification process', 'Authorized employee'],
            ['Account format validation', 'Deterministic rules', 'Review failures'],
            ['Bank ownership verification', 'Approved verification service where supported', 'Review inconclusive results'],
            ['Risk indicator detection', 'Rules and analytics', 'Fraud or finance team investigates'],
            ['Approval', 'Policy-controlled workflow', 'Authorized approver'],
            ['ERP update', 'Deterministic integration', 'Authorized execution control'],
            ['Post-update verification', 'System comparison', 'Resolve discrepancies'],
          ],
        },
        {
          type: 'p',
          text: 'AI can help to extract fields from submitted forms and letters, classify change requests and detect missing fields. It can summarize evidence for reviewers, spot inconsistencies between documents and route cases to the right queue. Each output should carry its source and, where the model provides one, a confidence level, so a reviewer can check it. A misread digit in an account number looks like a valid account, so extracted bank details always go to a person. Our guide to [document extraction accuracy](/blog/document-extraction-accuracy) covers how to measure that risk.',
        },
        {
          type: 'p',
          text: 'AI must never make the final decision on:',
        },
        {
          type: 'list',
          items: [
            'Confirming the supplier’s identity.',
            'Establishing the requester’s authority.',
            'Proving who owns a bank account.',
            'Approving a bank-detail change.',
            'Bypassing dual control.',
            'Releasing a payment.',
            'Declaring an inconclusive verification or validation successful.',
          ],
        },
        {
          type: 'p',
          text: 'Our [AI workflow automation](/services/ai-workflow-automation) service builds the extraction, classification and routing steps with these limits designed in, and keeps a record of what the model read and suggested.',
        },
      ],
    },
    {
      heading: 'Integrating validation with your ERP, providers and payment systems',
      blocks: [
        {
          type: 'p',
          text: 'A validation workflow usually connects several kinds of system:',
        },
        {
          type: 'list',
          items: [
            'The ERP and vendor master, AP, procurement and supplier portals.',
            'Banking validation services, payment platforms and treasury systems.',
            'Document management, and identity and access management.',
            'Email and notifications, and audit and reporting.',
          ],
        },
        {
          type: 'p',
          text: 'Check what each system already does before building around it, and check how it can be bypassed.',
        },
        {
          type: 'list',
          items: [
            '**Oracle Fusion Cloud** offers supplier bank account validation through a JPMorgan subscription for US accounts. Its status is informational, so the workflow must hold the account on anything other than verified ([Oracle](' +
              ORACLE_25D +
              ')).',
            '**Microsoft Dynamics 365 Finance** has a vendor bank account change proposal workflow. A new bank account record “isn’t available for use until an approver approves it”, and update approval applies to the fields you enable. It also has a data entity setting, “Allow changes without approval”, under which “The data entity updates values for all fields without processing the changes through the workflow” ([Microsoft Learn](' +
              D365_BANK +
              ')). Check that setting, because an import that skips approval is a bypass of every control in this guide.',
            '**SAP and other ERPs** have their own dual-control or approval features for sensitive vendor fields. Our companion guide on [verifying bank account changes](/blog/vendor-bank-account-change-verification-automation) covers how those fit the change workflow.',
          ],
        },
        {
          type: 'p',
          text: 'For validation providers and payment platforms, settle these points before connecting them:',
        },
        {
          type: 'list',
          items: [
            '**Coverage:** which countries, banks and account types are covered. Coverage is not universal, so map every uncovered case to the inconclusive path.',
            '**Result mapping:** each provider code mapped to one of your result categories, with “unknown code” mapped to hold.',
            '**Authentication and permissions:** dedicated service credentials, least privilege, and rotation.',
            '**Rate limits and retries:** retry within the provider’s documented limits, with backoff, and keep the case pending meanwhile.',
            '**Events:** webhooks or event queues for asynchronous results, with duplicate events ignored by key.',
            '**Scheduled synchronization:** for systems with only file imports, scheduled jobs that carry version IDs and are followed by a read-back.',
            '**Reconciliation:** a regular comparison of bank details across every system that holds them, and an alert for any change with no matching case.',
          ],
        },
        {
          type: 'p',
          text: 'Our [data and integration](/services/data-and-integration) service connects these systems. It keeps vendor IDs consistent, syncs only approved versions and detects failed or conflicting updates. We build against each client’s own systems and providers, and we do not offer ready-made connectors for every product named here. Clickmasters is an implementation partner. We do not operate a bank verification network or sell a fraud detection product. We connect and orchestrate the systems and approved services you already use.',
        },
      ],
    },
    {
      heading: 'What Nacha’s 2026 rules do and do not require',
      blocks: [
        {
          type: 'p',
          text: 'Some vendor material suggests that new ACH rules require ownership checks on every supplier account. On Nacha’s own pages, the picture is more specific. From March 20, 2026 for the largest originators and June 19, 2026 for the rest (in practice the next banking day, Monday June 22), covered parties must “establish and implement risk-based processes and procedures reasonably intended to identify ACH Entries initiated due to fraud” ([Nacha phase 1](' +
            NACHA_P1 +
            '), [phase 2](' +
            NACHA_P2 +
            ')). Nacha gives an example that fits this guide closely: “change controls regarding payment information and instructions for vendor and payroll payments”.',
        },
        {
          type: 'p',
          text: 'That is a requirement for risk-based processes, not a mandate for a particular validation method on every account. Nacha’s older account validation rule is narrower again. It covers first-use account information “for consumer debit payments authorized or initiated over an online channel” ([Nacha](' +
            NACHA_AV +
            ')), not credits to suppliers. Nacha does call account validation “a best practice for all organizations sending payments”. How the rules apply to your company depends on your role and volume, so confirm with your bank and advisers.',
        },
      ],
    },
    {
      heading: 'KPIs for vendor bank account validation',
      blocks: [
        {
          type: 'p',
          text: 'Measure whether the control ran, not just how fast. Take a baseline from your existing change log before automating. We do not publish industry benchmarks for these figures, and none of them proves that fraud has been prevented.',
        },
        {
          type: 'table',
          caption: 'KPIs and formulas',
          head: ['KPI', 'Formula', 'What it shows', 'Limitation'],
          rows: [
            ['Independent verification completion rate', 'Bank-change requests with documented independent verification ÷ requests requiring independent verification × 100', 'Whether the callback control ran', 'A recorded call can still be badly done; sample the evidence'],
            ['Approval completeness rate', 'Approved changes with all required approval records ÷ total approved changes × 100', 'Whether approvals are provable', 'Complete records do not show the approvers read them'],
            ['First-pass validation rate', 'Requests passing all required validation checks on the first attempt ÷ total requests validated × 100', 'Data quality at intake', 'A high rate can mean weak checks, not good data'],
            ['Bank-change processing time', 'Total elapsed time from complete request submission to verified ERP update ÷ completed changes', 'Speed of the whole control', 'Faster is not better if steps were skipped'],
            ['Exception resolution time', 'Total elapsed time from exception creation to verified resolution ÷ resolved exceptions', 'Whether exceptions are owned', 'Averages hide a few very old cases; track the oldest too'],
            ['Unverified change prevention rate', 'Requests blocked from ERP update because required verification was incomplete or failed ÷ requests blocked for verification reasons × 100', 'Whether the gate actually blocks', 'It shows the gate works, not that no fraud got through'],
          ],
        },
        {
          type: 'p',
          text: 'Do not use the number of fraud attempts detected as proof that the process is secure. A low count can mean few attempts, or attempts that were missed. Add a regular sample review of closed cases, and an alert for any vendor master bank change with no matching case. Our guides to [AI automation monitoring](/blog/ai-automation-monitoring) and [workflow automation ROI](/blog/workflow-automation-roi) cover how to monitor and value the workflow itself, and our [AI reporting automation](/services/ai-reporting-automation) service can build the reports.',
        },
      ],
    },
    {
      heading: 'Implementation roadmap',
      blocks: [
        {
          type: 'p',
          text: 'A realistic rollout keeps current controls running until the new ones are proven.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Audit current supplier bank-change procedures, including the informal ones.',
            'Identify every channel through which changes are received.',
            'Identify the authoritative vendor master and every copy of bank details.',
            'Review contact record governance: who can change supplier contacts, and how.',
            'Define trusted contact sources and how their age is recorded.',
            'Establish independent verification procedures and evidence fields.',
            'Define approval authorities and limits in a written matrix.',
            'Restrict direct ERP editing of bank fields, and check import and API settings for bypasses.',
            'Define banking validation requirements by country, currency and risk, including what happens on inconclusive results.',
            'Configure request intake on the approved channels.',
            'Build the verification, validation and approval workflow.',
            'Connect the ERP and any validation provider.',
            'Implement version control and idempotency.',
            'Test successful and failed verification.',
            'Test rejected approvals, and every validation result in your mapping.',
            'Test ERP and synchronization failures, including timeouts after a successful write.',
            'Pilot with a controlled group of suppliers.',
            'Train finance and procurement teams, including on what each validation result means.',
            'Review the pilot’s audit evidence against the policy.',
            'Expand under controlled governance.',
          ],
        },
        {
          type: 'p',
          text: 'Set pilot success criteria before the pilot starts. Every pilot change should have complete verification, validation and approval evidence, with no ERP update before approval. No result should be upgraded without a recorded decision, and every read-back should match. For rollback, keep the existing manual procedure documented and ready, and make sure pending cases can be finished by hand if the workflow is paused.',
        },
        {
          type: 'p',
          text: 'Name one owner for the process and one for each integration. Train staff on why each rule exists, not only on which button to press. Test the controls on a schedule, for example by sampling closed cases and running planned exercises with treasury and the fraud team. Review who has access to bank fields, as covered in our guide to [user access review automation](/blog/user-access-review-automation).',
        },
      ],
    },
    {
      heading: 'Common implementation mistakes',
      blocks: [
        {
          type: 'table',
          caption: 'Mistakes and their operational risk',
          head: ['Mistake', 'Operational risk'],
          rows: [
            ['Trusting the email sender', 'A compromised supplier mailbox sends from the real address'],
            ['Calling the number supplied in the request', 'The call reaches the fraudster, who confirms everything'],
            ['Verifying against newly changed contact details', 'A contact change made first is used to “verify” the bank change'],
            ['Treating a successful callback as proof of authority', 'A real employee without authority confirms a change they cannot approve'],
            ['Letting one employee request, verify and approve', 'One mistake or one bad actor is enough'],
            ['Allowing direct ERP edits', 'Changes bypass verification, validation and approval'],
            ['Approving an outdated request version', 'Details changed after approval are paid on an old approval'],
            ['Treating format validation as proof of ownership', 'A well-formed fraudulent account passes'],
            ['Treating a prenote as ownership validation', 'The fraudster’s real account accepts the prenote'],
            ['Using a test payment as sufficient proof', 'Money goes to an untrusted account, and the requester confirms receipt'],
            ['Reading inconclusive as passed', 'Uncovered accounts are paid without any ownership evidence'],
            ['Leaving informational validation statuses unenforced', 'A failed check is visible while payment goes ahead'],
            ['Failing to monitor downstream synchronization', 'The payment platform still pays the old or wrong account'],
            ['Losing previous bank-detail history', 'No way to investigate or restore after a bad change'],
            ['Allowing an AI agent to authorize a financial change', 'Plausible text is accepted as evidence'],
            ['Treating a successful API response as proof of correct master data', 'Mapping errors go unnoticed until a payment fails'],
          ],
        },
      ],
    },
    {
      heading: 'How Clickmasters can help',
      blocks: [
        {
          type: 'p',
          text: 'Clickmasters is an automation implementation partner, founded in 2022, with more than 1,000 projects delivered across many kinds of automation. That figure is company-wide; it is not a count of bank validation projects. We do not run a bank verification network, sell an ownership validation service or offer a fraud detection product. We design and build the workflow around the systems and approved services you already use, or the ones you choose. That covers intake, holds, supplier matching, verification tasks and validation result handling. It also covers approvals bound to versions, the controlled ERP update, synchronization, read-back, first-payment checks and the audit trail.',
        },
        {
          type: 'p',
          text: 'We start by mapping your current process, including every channel a change can arrive through and every route that could bypass approval. Then we agree with you the policy decisions only you can make: which checks to require, how to treat inconclusive results, and who approves what. If you want an outside view of where your current bank-change process is exposed, our [free automation audit](/free-automation-audit) is a practical first step.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is vendor bank account validation?',
      answer:
        'It is the set of checks that tell you something about a supplier’s bank account itself: that the number is well-formed, that the account exists and accepts payments, and, with an ownership or payee name service, who owns it. It is separate from verifying that the supplier really asked for the change, which needs an independent callback to a contact you held before the request.',
    },
    {
      question: 'Does a prenote prove a vendor owns the bank account?',
      answer:
        'No. A prenote that comes back without a return or notification of change shows that the account accepts ACH entries. A fraudster’s account at a real bank passes a prenote just as easily as your supplier’s. Use prenotes to catch wrong or closed accounts, and use an ownership check and an independent callback for the ownership and authority questions.',
    },
    {
      question: 'Is a test payment enough to verify a supplier’s new bank account?',
      answer:
        'No. A test payment proves that money can reach the account. It does not prove who owns it, and it sends real money to an account you have not yet trusted. If you use one, treat it as one layer, and confirm receipt only through a contact you held before the request, never with the person who asked for the change.',
    },
    {
      question: 'What should we do when an ownership check comes back inconclusive?',
      answer:
        'Keep the change on hold. Inconclusive and not performed mean there is no ownership evidence, not that the check passed. Your policy should name the alternative evidence route, such as documented confirmation through the established contact or another approved method, and the person who can accept it. Record that decision in the case before approval.',
    },
    {
      question: 'Why can a legitimate supplier fail a name match?',
      answer:
        'Common reasons are a trading name, a parent or group treasury account, a recent legal name change, joint account structures that a service does not support, and payments assigned to a third party such as a factor. Each of these is also what a fraudster might claim, so a mismatch calls for specific evidence and review, never automatic approval.',
    },
    {
      question: 'Do Nacha rules require us to validate supplier bank accounts?',
      answer:
        'Nacha’s 2026 fraud monitoring rules require covered parties to have risk-based processes reasonably intended to identify ACH entries initiated due to fraud. Nacha gives change controls for vendor payment instructions as an example. Its pages do not set a particular validation method for every supplier account. Nacha does describe account validation as a best practice. Confirm how the rules apply to you with your bank.',
    },
    {
      question: 'Can automation validate vendor bank accounts without a person involved?',
      answer:
        'Automation can run format, routing and duplicate checks, call a validation provider, map each result to an action and block the account until required evidence exists. People still need to verify the request through a trusted contact, review inconclusive or mismatched results, approve the change and authorize payments.',
    },
    {
      question: 'Should we validate the account again after it was approved?',
      answer:
        'Yes, when something changes. Typical triggers are any change to the account or routing number, the beneficiary name, the bank country or currency, a returned payment, a notification of change, a change of legal entity, or a long period without payments. Any change to the details also voids the earlier approvals.',
    },
    {
      question: 'Can AI approve a bank account change if the documents look genuine?',
      answer:
        'No. AI can extract details, classify the request, flag inconsistencies and route the case. It cannot establish the requester’s identity or authority, prove ownership of an account, approve a change or release a payment. Documents can be forged, and convincing text is not evidence.',
    },
    {
      question: 'Does Clickmasters provide a bank account verification service?',
      answer:
        'No. Clickmasters does not operate a verification network or sell a validation or fraud detection product. We build the workflow that connects your ERP, payment systems and any validation provider you contract with, so results are acted on, approvals are tied to the validated details and every step is recorded.',
    },
  ],
  related: [
    { label: 'Vendor bank account change verification', href: '/blog/vendor-bank-account-change-verification-automation' },
    { label: 'Business process automation services', href: '/services/business-process-automation' },
    { label: 'Data and integration services', href: '/services/data-and-integration' },
    { label: 'Vendor onboarding automation', href: '/blog/vendor-onboarding-automation' },
    { label: 'Data reconciliation between systems', href: '/blog/data-reconciliation-between-systems' },
    { label: 'Free automation audit', href: '/free-automation-audit' },
  ],
  sources: [
    { label: 'Nacha, Risk Management Topics: Fraud Monitoring Phase 1', url: NACHA_P1, checked: '2026-12-31' },
    { label: 'Nacha, Risk Management Topics: Fraud Monitoring Phase 2', url: NACHA_P2, checked: '2026-12-31' },
    { label: 'Nacha, Account Validation Resource Center', url: NACHA_AV, checked: '2026-12-31' },
    { label: 'Oracle, Validate Supplier Bank Accounts (25D)', url: ORACLE_25D, checked: '2026-12-31' },
    { label: 'Oracle, Bank Account Validation Service', url: ORACLE_AVS, checked: '2026-12-31' },
    { label: 'Microsoft Learn, Vendor bank account workflow', url: D365_BANK, checked: '2026-12-31' },
    { label: 'Ramp Help Center, Vendor verification', url: RAMP, checked: '2026-12-31' },
    { label: 'ECB, Instant Payments Regulation (Verification of Payee)', url: ECB_IPR, checked: '2026-12-31' },
    { label: 'Pay.UK, Confirmation of Payee', url: PAYUK_COP, checked: '2026-12-31' },
    { label: 'Federal Reserve Financial Services, E-Payments Routing Directory', url: FRB_DIR, checked: '2026-12-31' },
    { label: 'FBI IC3, Business E-mail Compromise PSA (2017)', url: IC3_2017, checked: '2026-12-31' },
    { label: 'FBI IC3, Business Email Compromise PSA (2024)', url: IC3_2024, checked: '2026-12-31' },
    { label: 'CISA, Recognize and report phishing', url: CISA, checked: '2026-12-31' },
    { label: 'JPMorgan Chase, Defending against business email compromise', url: JPM_BEC, checked: '2026-12-31' },
    { label: 'Citi Treasury and Trade Solutions, Beneficiary Change Request', url: CITI_BCR, checked: '2026-12-31' },
    { label: 'Corpay, ACH prenote', url: CORPAY_PRENOTE, checked: '2026-12-31' },
    { label: 'Stampli, Vendor bank account verification methods', url: STAMPLI, checked: '2026-12-31' },
    { label: 'Trustpair, How to verify a vendor bank change', url: TRUSTPAIR, checked: '2026-12-31' },
    { label: 'NIST SP 800-53 Rev. 5, AC-5 and AC-6 (OSCAL catalog)', url: NIST_80053, checked: '2026-12-31' },
    { label: 'AWS Builders’ Library, Making retries safe with idempotent APIs', url: AWS_IDEMPOTENCY, checked: '2026-12-31' },
  ],
};
