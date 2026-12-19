// content/blog/failed-payment-recovery-automation.ts
// Research, keyword ownership and sources: FAILED_PAYMENT_RECOVERY_BLOG_SEO_AUDIT.md (repo root, 19 Dec 2026) and
// content/seo-content/blog-failed-payment-recovery-automation-seo/ (02 competitors, 03 keywords, 06 evidence).
// Primary keyword: "failed payment recovery automation" (informational with commercial investigation). Angle: the systems
// side that billing-vendor guides skip — webhook handling, confirming recovery from the billing system's own payment status,
// stopping messages and restoring access, CRM and app-access sync, invoice-billed exceptions and the authentication path.
// Supports /services/ai-workflow-automation, /services/data-and-integration and /services/business-process-automation.
// Keyword boundaries (never in title, H1, H2s, H3s, keywords or FAQ questions):
//   "accounts receivable automation", "automated payment reminders", "automated collections workflow",
//   "payment reconciliation automation", "invoice-to-cash automation" (accounts-receivable-automation post: link it);
//   "saas automation", "saas revenue operations automation", "customer success automation for saas" (SaaS industry page);
//   "customer health score" (saas-customer-health-score post: distinction only); "dunning automation" and
//   "dunning management software" (software-shopping intent; not targeted).
// Evidence rules: provider behavior only from pages read on 19 Dec 2026 (06-evidence.md). Visa's current limit is 20
// attempts in 30 days (Visa Rules, 24 Oct 2026, Table 7-2); never quote the superseded 15. Mastercard rule-manual wording
// was not verifiable, so Mastercard is named only for Merchant Advice Codes. PCI: eligibility wording only, no scope or
// compliance claims. FTC: the 2024 amended rule was vacated on 8 July 2025; no claim about later rules. Event names used
// are only those quoted in 06-evidence.md (customer.subscription.updated is deliberately not named). No benchmark
// statistics ("20–40% of churn is involuntary" has no primary source). The worked example is illustrative. No Clickmasters
// clients. No links in FAQs. US spelling (canceled, behavior).
import type { BlogArticle } from './types';

const IMG = '/images/blog/failed-payment-recovery-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

const STRIPE_SMART = 'https://docs.stripe.com/billing/revenue-recovery/smart-retries';
const STRIPE_SUBS = 'https://docs.stripe.com/billing/subscriptions/overview';
const STRIPE_WEBHOOKS = 'https://docs.stripe.com/webhooks';
const STRIPE_IDEMPOTENCY = 'https://docs.stripe.com/api/idempotent_requests';
const STRIPE_CODES = 'https://docs.stripe.com/declines/codes';
const STRIPE_DECLINES = 'https://docs.stripe.com/declines/card';
const STRIPE_CARDS = 'https://docs.stripe.com/payments/cards/overview';
const STRIPE_EMAILS = 'https://docs.stripe.com/billing/revenue-recovery/customer-emails';
const STRIPE_PORTAL = 'https://docs.stripe.com/customer-management';
const RECURLY_DUNNING = 'https://docs.recurly.com/recurly-subscriptions/docs/dunning-management';
const RECURLY_RETRY = 'https://docs.recurly.com/recurly-subscriptions/docs/retry-logic';
const CHARGEBEE_DUNNING = 'https://www.chargebee.com/docs/payments/2.0/dunning/dunning-v2';
const VISA_RULES = 'https://usa.visa.com/content/dam/VCOM/download/about-visa/visa-rules-public.pdf';
const PCI_SAQA = 'https://www.pcisecuritystandards.org/faqs/if-a-merchant-s-e-commerce-implementation-meets-the-criteria-that-all-elements-of-payment-pages-originate-from-a-pci-dss-compliant-service-provider-is-the-merchant-eligible-to-complete-saq-a-or-saq-a-ep/';
const FTC_ANPRM = 'https://www.ftc.gov/system/files/ftc_gov/pdf/p064202negativeoptionruleanprm.pdf';

export const failedPaymentRecoveryAutomation: BlogArticle = {
  slug: 'failed-payment-recovery-automation',
  title: 'Failed Payment Recovery Automation for SaaS | Clickmasters',
  metaDescription:
    'Failed payment recovery automation for SaaS: smart retries, dunning emails, webhook handling, billing integrations and controlled subscription access.',
  keywords:
    'failed payment recovery automation, failed payment recovery, involuntary churn, SaaS dunning workflow, smart retries, payment retry logic, soft decline vs hard decline, card account updater, failed payment grace period, dunning emails, payment recovery rate',
  h1: 'Failed Payment Recovery Automation: Reduce Involuntary SaaS Churn',
  excerpt:
    'A subscription can end because a card expired, not because the customer chose to leave. How to automate failed payment recovery end to end: which declines to retry, what to send, how long to keep access, and how to confirm a payment really succeeded before anything changes.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Process Automation',
  datePublished: '2026-12-19',
  dateModified: '2026-12-19',
  readMinutes: 13,
  intro: [
    'A customer’s card is reissued after a fraud alert. The renewal fails, the billing platform retries, and an email goes to an address nobody reads. Two weeks later the subscription is canceled. The customer never decided to leave. Support hears about it when their team gets locked out.',
    'That is **involuntary churn**: customers lost to a payment problem rather than a decision. **Failed payment recovery automation** is the set of rules, retries, messages and system updates that catch a failed subscription payment, get it paid where possible, and control what the customer can use in the meantime. Billing platforms do part of this for you. The rest, such as access, CRM records, support context and finance reporting, sits in your own systems and has to be connected.',
    'This guide is for SaaS founders, operations, finance and customer success leads at US businesses that bill subscriptions by card through a platform such as Stripe, Recurly or Chargebee. It covers the workflow behind the billing settings. For invoice-billed enterprise accounts, collections work differently, and our [accounts receivable automation guide](/blog/accounts-receivable-automation) covers that side.',
  ],
  keyTakeaways: [
    'Retry only what can succeed. Hard declines such as a lost or stolen card need a new payment method, not another attempt, and card networks cap how often you may retry.',
    'Let one system own the retry schedule. Stacking your own retries on top of the billing platform’s can breach network limits and look like fraud to issuers.',
    'Treat a payment as recovered only when the billing platform reports the invoice as paid. Then stop messages, restore access and update the CRM from that one signal.',
    'Write the access policy down before you automate it: how long a past-due customer keeps full access, when access is limited, and who reviews high-value accounts first.',
    'Rules and the billing platform make the financial decisions. AI can draft messages and summarize context, but it should never cancel, refund, credit or change payment details on its own.',
  ],
  sections: [
    {
      heading: 'What failed payment recovery automation covers',
      blocks: [
        {
          type: 'p',
          text: 'Most guides treat recovery as a retry setting plus a few emails. In practice it is six jobs, and they live in different systems. The billing platform owns the money. Your product owns access. Your CRM and support desk own the relationship. A recovery workflow keeps all of them in step.',
        },
        {
          type: 'table',
          caption: 'The six parts of failed payment recovery, and who usually owns each',
          head: ['Part', 'What it does', 'Usually handled by'],
          rows: [
            ['Retries', 'Attempts the charge again when the decline is temporary', 'Billing platform'],
            ['Card updates', 'Picks up new card numbers and expiry dates from the card networks', 'Billing platform and card networks'],
            ['Customer messages', 'Tells the customer what happened and how to fix it', 'Billing platform, email or in-app messaging'],
            ['Access control', 'Decides what a past-due customer can still use', 'Your product, driven by billing status'],
            ['Recovery confirmation', 'Confirms the invoice is paid, then stops messages and restores access', 'Your workflow, reading the billing platform'],
            ['Records and escalation', 'Updates the CRM, alerts account owners, reports to finance', 'Your workflow and team'],
          ],
        },
        {
          type: 'p',
          text: 'Recovery is not the same as churn prediction. A customer health score estimates whether someone is likely to leave by choice. A failed payment says nothing about that, and our [SaaS customer health score guide](/blog/saas-customer-health-score) explains why it should go to billing rather than lower an engagement score. Keep the two signals separate.',
        },
      ],
    },
    {
      heading: 'Why recurring card payments fail',
      blocks: [
        {
          type: 'p',
          text: 'When a renewal fails, the issuing bank returns a decline code. Some codes mean "not now": the money is not there today, or the bank could not approve the charge at that moment. Others mean "never with this card". Stripe calls the second group hard declines, which "means the issuing bank has rejected the transaction and you can’t retry it" ([Stripe Docs](' +
            STRIPE_SMART +
            ')).',
        },
        {
          type: 'table',
          caption: 'Common decline types and the action each needs (codes as Stripe names them)',
          head: ['Decline type', 'Examples', 'What to do'],
          rows: [
            ['Temporary (soft)', 'insufficient_funds, a generic decline with a "try again later" advice code', 'Let the billing platform retry, and tell the customer'],
            ['Card data changed', 'expired_card', 'Ask for an updated card; card updates may fix it first'],
            ['Authentication needed', 'authentication_required', 'Send the customer a link to confirm the payment, for example with 3D Secure'],
            ['Permanent (hard)', 'lost_card, stolen_card, pickup_card, revocation_of_authorization', 'Stop retrying this card; ask for a new payment method'],
            ['Unclear', 'do_not_honor, generic_decline', 'Ask the customer to contact their bank or use another method'],
          ],
        },
        {
          type: 'p',
          text: 'Two details matter for automation. First, Stripe’s decline code guidance tells you not to give customers the specific reason for lost_card, stolen_card and fraudulent declines, and to present them as a generic decline instead ([Stripe Docs](' +
            STRIPE_CODES +
            ')). Your message templates must follow that. Second, an expiring card is predictable. Stripe can email customers "1 month before your customer’s card on file expires", which prevents some failures before they happen ([Stripe Docs](' +
            STRIPE_EMAILS +
            ')).',
        },
      ],
    },
    {
      heading: 'The failed payment recovery automation workflow',
      blocks: [
        {
          type: 'p',
          text: 'The workflow below starts when the billing platform reports a failed renewal and ends when the invoice is paid or the subscription reaches its end state. The billing platform stays the source of truth for payment status throughout. Your workflow reacts to it. It never declares a payment recovered on its own.',
        },
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: 'The failed payment recovery automation workflow: receive the billing event and verify its signature; log the event ID to skip duplicates; fetch the current invoice and subscription status from the billing platform; classify the decline with rules; let the billing platform retry temporary declines; send the customer a secure update or authentication link for the rest; apply the written access policy; route high-value or invoice-billed accounts to a person; confirm recovery only when the billing platform reports the invoice as paid; then stop messages, restore access and update the CRM; at the end of the retry window apply the end-of-cycle rule.',
          width: 1920,
          height: 2955,
          caption: 'The billing platform confirms payment, rules decide retries and access, messages go to the customer, and people handle the exceptions.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Receive the event.** With Stripe, listen for invoice.payment_failed. Its attempt_count shows how many attempts have been made ([Stripe Docs](' + STRIPE_SMART + ')).',
            '**Read the current state.** Fetch the invoice and subscription from the billing API instead of trusting the event body. Events can arrive late or out of order.',
            '**Classify the decline.** A rules table maps decline and advice codes to an action: wait for the retry, ask for a new card, or ask for authentication.',
            '**Message the customer.** Send a short explanation with a secure link to the billing platform’s own update page, from an address the customer recognizes.',
            '**Apply the access policy.** The subscription status and the days since the first failure decide what the customer can use.',
            '**Escalate exceptions.** High-value accounts, invoice-billed customers and accounts with an open support issue go to a named person.',
            '**Confirm recovery.** Stripe says to listen for invoice.paid "and confirm that the subscription is active before you provision access" ([Stripe Docs](' + STRIPE_SUBS + ')).',
            '**Close the loop.** On that confirmation, stop the message sequence, restore full access, update the CRM and log the outcome for finance.',
          ],
        },
      ],
    },
    {
      heading: 'Smart retries vs payment reminders: which failures need which',
      blocks: [
        {
          type: 'p',
          text: 'A retry helps when the card is fine but the moment was wrong. A message helps when the customer has to act: add funds, replace a card or approve the charge. Most failures need both.',
        },
        {
          type: 'p',
          text: 'Billing platforms now time retries for you. Stripe’s Smart Retries use AI to choose "the best times to retry failed payment attempts", and new accounts get "up to 8 retries within 2 weeks" by default. You can choose a window of 1, 2 or 3 weeks, 1 month or 2 months, or use a custom schedule of up to three retries ([Stripe Docs](' +
            STRIPE_SMART +
            ')). Recurly’s retry logic uses machine learning, generally does not retry hard declines automatically, and stops at "20 total transaction attempts or 60 days from the invoice creation date" ([Recurly Docs](' +
            RECURLY_RETRY +
            ')). Chargebee offers a smart mode and a custom mode of up to five retries ([Chargebee Docs](' +
            CHARGEBEE_DUNNING +
            ')).',
        },
        {
          type: 'p',
          text: 'The card networks set the outer limits. Visa’s current rules sort decline codes into categories. After a Category 1 decline ("issuer will never approve"), a merchant "must never resubmit" for the same payment credential. The other categories allow "up to 20 attempts in 30 days" ([Visa Rules, October 24, 2026](' +
            VISA_RULES +
            ')). Stripe adds that "card networks limit the number of times you can reattempt a single charge" and recommends a maximum of eight retries. It warns that issuers "might see creating additional retries as potential fraud" ([Stripe Docs](' +
            STRIPE_DECLINES +
            ')). Mastercard returns its own Merchant Advice Codes, which can help you decide whether to try again ([Stripe Docs](' + STRIPE_DECLINES + ')).',
        },
        {
          type: 'callout',
          title: 'One retry owner',
          text: 'Do not build your own retry job on top of the billing platform’s schedule. Pick one owner for retries, usually the platform, and have your workflow handle everything else.',
        },
        {
          type: 'p',
          text: 'Card updates sit between the two. Stripe "automatically attempts to update saved card details whenever a customer receives a new card". It also notes that this depends on the issuer taking part and that "it isn’t possible to identify cards that support automatic updates" ([Stripe Docs](' +
            STRIPE_CARDS +
            ')). So messages still have to go out. The payment_method.automatically_updated event tells your workflow when a card changed.',
        },
      ],
    },
    {
      heading: 'Designing the SaaS dunning workflow and emails',
      blocks: [
        {
          type: 'p',
          text: 'In subscription billing, "dunning" means the sequence of retries and messages after a failed payment. The sequence should match the retry window, so the customer hears from you while a retry can still succeed. Recurly advises that for monthly subscriptions you "limit dunning to 27 days to avoid billing overlap in February" ([Recurly Docs](' +
            RECURLY_DUNNING +
            ')). That is a useful rule of thumb on any platform: finish one cycle before the next invoice arrives.',
        },
        {
          type: 'table',
          caption: 'An illustrative message sequence for a monthly plan with a two-week retry window (adjust days to your own policy)',
          head: ['When', 'Channel', 'Message'],
          rows: [
            ['1 month before card expiry', 'Email', 'Your card expires soon. Update it here.'],
            ['Day 0, first failure', 'Email and in-app banner', 'Your payment did not go through. Nothing changes yet. Update your card or pay here.'],
            ['Around day 3', 'Email', 'Reminder, with the date access will change if the invoice stays unpaid'],
            ['Around day 7', 'Email, plus a CRM task for high-value accounts', 'Second reminder; account owner contacts the customer directly'],
            ['Before the access change', 'Email and in-app', 'Final notice: what changes, when, and how to keep access'],
            ['On payment', 'Email and in-app', 'Payment received, everything is back to normal. Sequence stops.'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Say what happened, plainly.** "Your payment didn’t go through", the amount, and the plan. For lost or stolen cards, use generic wording.',
            '**One action, one link.** Link to the billing platform’s hosted page or customer portal. Stripe’s hosted page lets a customer "update their payment method … and pay any outstanding invoices", and its failed-payment emails can link to it ([Stripe Docs](' + STRIPE_EMAILS + ')).',
            '**Handle authentication separately.** When a bank asks for authentication, Stripe can "send a Stripe-hosted link for customers to confirm their payments" ([Stripe Docs](' + STRIPE_EMAILS + ')), and your workflow can watch for invoice.payment_action_required ([Stripe Docs](' + STRIPE_SUBS + ')).',
            '**Reach the right person.** The billing contact is often not the daily user. Copy the account owner for business plans, and show in-app banners to admins only.',
            '**Stop on payment.** Every scheduled message checks the invoice status before it sends. A "please pay" email after someone has paid costs you trust.',
          ],
        },
      ],
    },
    {
      heading: 'Customer access and the failed payment grace period',
      blocks: [
        {
          type: 'p',
          text: 'The grace period is a business decision, not a technical one. Write it down first, then automate it. Stripe’s statuses give you the building blocks. A subscription is past_due when "payment on the latest finalized invoice either failed or wasn’t attempted", and Stripe "might retry payment" while it stays there. When retries end, your settings decide whether it stays past_due or becomes unpaid or canceled. For unpaid, Stripe says to "revoke access to your product" ([Stripe Docs](' +
            STRIPE_SUBS +
            ')). Stripe can also pause eligible subscriptions at the end of the retry window ([Stripe Docs](' +
            STRIPE_SMART +
            ')).',
        },
        {
          type: 'table',
          caption: 'An example access policy driven by billing status (your days and limits will differ)',
          head: ['Billing state', 'Access', 'Who is involved'],
          rows: [
            ['past_due, early in the retry window', 'Full access, with a banner for admins', 'Automation only'],
            ['past_due, late in the window', 'Full access, or new seats and upgrades blocked', 'Account owner for high-value accounts'],
            ['unpaid, or retries ended', 'Read-only or locked; data kept', 'A person approves for accounts above your threshold'],
            ['canceled', 'Ended under your written terms; data handled under your retention policy', 'Finance and customer success informed'],
            ['Invoice paid, subscription active', 'Full access restored at once', 'Automation, then an outcome log'],
          ],
        },
        {
          type: 'p',
          text: 'Two exceptions need their own path. Invoice-billed enterprise customers pay by bank transfer against terms. A card-style lockout would be wrong for them, so route them to the account owner and your collections process. Customers in a renewal negotiation or with an open support escalation should also go to a person before any access change. The [SaaS industry guide](/industries/ai-automation-for-saas) covers how billing fits with renewals and handovers.',
        },
      ],
    },
    {
      heading: 'AI vs rules in failed payment recovery',
      blocks: [
        {
          type: 'p',
          text: 'The money decisions in this workflow should be deterministic. Rules and the billing platform decide whether to retry, when access changes, and when a subscription ends. That keeps outcomes predictable, explainable to a customer, and consistent with your written terms. AI helps where the work is reading and writing.',
        },
        {
          type: 'table',
          caption: 'Where AI helps, and where rules or people decide',
          head: ['Task', 'Who does it', 'Why'],
          rows: [
            ['Retry timing', 'Billing platform (its own models)', 'It times retries using signals your own systems do not have'],
            ['Decline classification', 'Rules table', 'Codes are fixed lists; the action must be predictable'],
            ['Message drafting and variants', 'AI, from approved templates, reviewed by a person', 'Clear wording helps; commitments stay fixed'],
            ['Reading customer replies', 'AI classifies ("paid", "will pay Friday", "wants to cancel")', 'Routes the reply to the right person or step'],
            ['Account summary for the owner', 'AI', 'Pulls plan, usage, open tickets and history into one note'],
            ['Cancel, refund, credit, extend or change payment details', 'A person or a written rule, never AI alone', 'These are financial actions'],
          ],
        },
        {
          type: 'p',
          text: 'A reply such as "I’ve paid, please don’t cut us off" should never restore access by itself. The workflow checks the billing platform. If the invoice is paid, access returns. If not, the reply goes to a person. Reading replies works like [support ticket triage](/blog/support-ticket-triage-automation), and an [AI governance framework](/blog/ai-governance-framework-growing-businesses) sets which actions AI may never take. Our [AI workflow automation service](/services/ai-workflow-automation) builds this split: AI reads and drafts, rules route, and people approve anything that commits the business.',
        },
      ],
    },
    {
      heading: 'Integrations: connecting billing, product, CRM and finance',
      blocks: [
        {
          type: 'p',
          text: 'The billing platform is the source of truth. Every other system receives its status and acts on it. None of them should send its own version of the payment state back.',
        },
        {
          type: 'table',
          caption: 'What each connected system receives, and what it must not do',
          head: ['System', 'Receives', 'Must not'],
          rows: [
            ['Your product (access)', 'Subscription status and the policy decision', 'Decide on its own that a customer has paid'],
            ['CRM', 'Past-due flag, amount, days overdue, recovery outcome', 'Trigger retries or messages separately'],
            ['Support desk', 'A note on the customer record', 'Promise extensions without the account owner'],
            ['Email and in-app messaging', 'Which message to send, and a stop signal on payment', 'Keep sending after the invoice is paid'],
            ['Accounting', 'Paid, written-off and voided invoices from billing', 'Be updated by hand from emails'],
          ],
        },
        {
          type: 'p',
          text: 'Matching records across systems is where most errors creep in. Store the billing platform’s customer and subscription IDs on the CRM and product records, so every update lands on the right account. Our guides to [CRM and ERP integration](/blog/crm-erp-integration) and [data reconciliation between systems](/blog/data-reconciliation-between-systems) cover the matching and nightly checks. Our [data and integration service](/services/data-and-integration) builds the connections.',
        },
      ],
    },
    {
      heading: 'Security and reliability',
      blocks: [
        {
          type: 'p',
          text: 'A recovery workflow touches money and access, so a duplicate or missed event has real consequences. A customer might be locked out after paying, or messaged twice. Stripe’s webhook guidance covers most of what you need ([Stripe Docs](' +
            STRIPE_WEBHOOKS +
            ')):',
        },
        {
          type: 'list',
          items: [
            '**Verify signatures.** Stripe signs every event in the Stripe-Signature header, and verification needs the raw request body.',
            '**Expect duplicates.** Endpoints "might occasionally receive the same event more than once". Log processed event IDs and skip repeats.',
            '**Do not rely on order.** Stripe "doesn’t guarantee the delivery of events in the order that they’re generated", so read current state from the API before acting.',
            '**Acknowledge fast, work later.** Return a 2xx before complex logic, and process events from a queue. Stripe notes spikes "during the beginning of the month when all subscriptions renew".',
            '**Plan for outages.** Stripe retries delivery "for up to three days" in live mode. Run a daily job that compares past-due subscriptions with your own records and fixes any gaps.',
          ],
        },
        {
          type: 'p',
          text: 'When your workflow writes to the billing API, use idempotency keys so a retried request does not act twice. Stripe accepts keys "up to 255 characters long" and advises against using "sensitive data (for example, email addresses or personal identifiers)" as keys ([Stripe Docs](' +
            STRIPE_IDEMPOTENCY +
            ')).',
        },
        {
          type: 'p',
          text: 'Keep card data out of your workflow entirely. Customers enter new card details only on the billing platform’s hosted page or [customer portal](' +
            STRIPE_PORTAL +
            '). On PCI DSS, the PCI Security Standards Council says that for SAQ A, one of its self-assessment questionnaires, "all elements of the payment pages must only originate from PCI DSS compliant service provider(s)", and every other eligibility criterion must also be met ([PCI SSC FAQ](' +
            PCI_SAQA +
            ')). Which questionnaire applies to you is a question for your acquirer or a qualified assessor, not for an automation build.',
        },
        {
          type: 'p',
          text: 'Cancellation and renewal-notice rules also apply to subscriptions. At the federal level, the FTC amended its Negative Option Rule in 2024. The Eighth Circuit vacated that amended rule on July 8, 2025, and the FTC has since asked for public comment on whether the rule needs amending ([FTC](' +
            FTC_ANPRM +
            ')). State laws can differ. Have counsel review your end-of-cycle and cancellation terms before you automate them.',
        },
      ],
    },
    {
      heading: 'Measuring failed payment recovery',
      blocks: [
        {
          type: 'p',
          text: 'Measure by cohort: group invoices by the month of their first failed attempt, and use a fixed recovery window. Thirty days from the first failure suits most monthly plans. Count an invoice as recovered only when the billing platform marks it paid. Do not count it because an email was opened or a card was updated.',
        },
        {
          type: 'table',
          caption: 'Core metrics, with formulas (state the window every time you report them)',
          head: ['Metric', 'Formula', 'What it tells you'],
          rows: [
            ['Failed payment rate', 'Renewal invoices with at least one failed attempt ÷ renewal invoices attempted, per month', 'How big the problem is'],
            ['Recovery rate', 'Invoices from the cohort paid within 30 days of first failure ÷ invoices in the cohort', 'How well recovery works'],
            ['Recovered revenue', 'Sum of cohort invoices paid within the window', 'What recovery is worth'],
            ['Median time to recover', 'Median days from first failure to paid, for recovered invoices', 'How long customers stay past due'],
            ['Involuntary churn rate', 'Subscriptions ended for non-payment in the month ÷ active subscriptions at the start of the month', 'What still slips through'],
            ['Wrongful restrictions', 'Count of accounts restricted while their invoice was paid', 'Workflow errors; the target is zero'],
          ],
        },
        {
          type: 'p',
          text: 'Split the recovery rate by decline type and by plan. A low rate on hard declines points to your messages and update page. A low rate on soft declines points to retry settings. Our guide to [workflow automation ROI](/blog/workflow-automation-roi) shows how to turn these figures into a business case, and the [AI automation monitoring guide](/blog/ai-automation-monitoring) covers alerts for stuck or failed runs.',
        },
      ],
    },
    {
      heading: 'How to implement failed payment recovery automation, step by step',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Pull a baseline.** Export the last few months of failed invoices with decline codes, outcomes and plan. Calculate the metrics above before changing anything.',
            '**Write the policy.** Retry window, message schedule, access changes by day, end-of-cycle outcome, and the account value above which a person reviews.',
            '**Configure the billing platform first.** Turn on its retries, card updates, failed-payment and expiring-card emails, and hosted update page. Do not rebuild what it already does well.',
            '**Build the event handler.** Verify signatures, log event IDs, acknowledge fast, queue the work, and read current state from the API.',
            '**Connect access and the CRM.** Map billing status to product access and to CRM fields. Store the billing IDs on every record.',
            '**Add the exception paths.** Invoice-billed accounts, high-value accounts, open escalations, and customer replies all route to named owners.',
            '**Test every path in the sandbox.** Simulate soft, hard and authentication failures, duplicate and out-of-order events, and payment on the last day.',
            '**Launch, then review monthly.** Track the cohort metrics, read a sample of customer replies, and check that wrongful restrictions stay at zero.',
          ],
        },
        {
          type: 'p',
          text: 'Start with a map of the current process across billing, product and CRM, as in our guide on [how to automate a business process](/blog/how-to-automate-a-business-process). Our [business process automation service](/services/business-process-automation) does that mapping, and the [customer onboarding automation guide](/blog/customer-onboarding-automation) covers the first-payment side of the lifecycle.',
        },
      ],
      subsections: [
        {
          heading: 'Illustrative example: one failed renewal, end to end',
          blocks: [
            {
              type: 'p',
              text: 'This example is illustrative, not a client case. A B2B SaaS company bills monthly by card on Stripe, with a two-week retry window and a written policy of full access for seven days, then read-only.',
            },
            {
              type: 'list',
              items: [
                '**Day 0.** A renewal fails with insufficient_funds. The handler logs the event and classifies it as temporary. Stripe schedules retries. The admin gets a banner and an email with the update link. The CRM shows the account as past due.',
                '**Day 3.** A retry fails. The account is above the review threshold, so its owner gets a CRM task with an AI-drafted summary: plan, seats, usage and one open ticket.',
                '**Day 5.** The customer replies, "New card coming next week." AI tags it as a promise to pay and routes it to the account owner, who extends full access by a week under the written policy.',
                '**Day 9.** The customer updates the card and the invoice is paid. On invoice.paid with an active subscription, the workflow stops the sequence, removes the banner, clears the CRM flag and logs the recovery.',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Conclusion: recover the payment, keep the customer',
      blocks: [
        {
          type: 'p',
          text: 'Failed payment recovery automation works when each system does one job. The billing platform retries and confirms payment. Rules apply your written policy. Messages make the fix easy. People handle the accounts where a lockout would do more harm than the missed payment. Start with the billing platform’s own tools, connect access and the CRM to its status, and measure recovery by cohort.',
        },
        {
          type: 'p',
          text: 'If you want help with the parts your billing platform cannot do, our [free automation audit](/free-automation-audit) reviews your current recovery process with you: where events are lost, where access and billing disagree, and which steps are worth automating first. We will also tell you if your billing platform’s built-in settings are enough on their own. For a broader view of what we automate, see our [AI automation services](/services/ai-automation) and our work for [finance and accounting teams](/industries/ai-automation-for-finance-accounting).',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is failed payment recovery automation?',
      answer:
        'It is the combination of retries, card updates, customer messages, access rules and system updates that runs when a subscription payment fails. The goal is to get the invoice paid without losing a customer who never meant to leave, while keeping access and records in line with the billing platform’s payment status.',
    },
    {
      question: 'What is involuntary churn?',
      answer:
        'Involuntary churn is losing a subscriber because a payment failed, not because they chose to cancel. Expired, replaced or blocked cards and temporary lack of funds are common causes. Unlike voluntary churn, much of it can be prevented with retries, card updates and clear messages.',
    },
    {
      question: 'What is the difference between a soft decline and a hard decline?',
      answer:
        'A soft decline is temporary, such as insufficient funds, and the charge can succeed on a later retry. A hard decline, such as a lost or stolen card, means the issuer will not approve that card, so retrying is pointless and can breach card network rules. The customer needs to provide a new payment method.',
    },
    {
      question: 'How many times can you retry a failed card payment?',
      answer:
        'It depends on the decline and the network. Visa’s current rules forbid resubmitting the same card after a Category 1 decline and allow up to 20 attempts in 30 days for other categories. Stripe recommends a maximum of eight retries for charges that permit them. In practice, let your billing platform’s retry settings control this.',
    },
    {
      question: 'How long should a grace period be for a failed payment?',
      answer:
        'There is no single right length. Match it to your retry window and billing cycle, so the customer keeps access while a retry can still succeed and the cycle ends before the next invoice. Many teams keep full access early, limit new seats or upgrades later, and have a person review high-value accounts before any lockout.',
    },
    {
      question: 'Should AI decide when to cancel a subscription after a failed payment?',
      answer:
        'No. Cancellation, refunds, credits and extensions are financial actions. A written rule or a person should make them. AI is useful for drafting messages, classifying customer replies and summarizing an account for the owner, but its output should feed a rule or a human decision, not act alone.',
    },
    {
      question: 'How do you know a failed payment has really been recovered?',
      answer:
        'Only from the billing platform’s own status. With Stripe, that means the invoice is paid and the subscription is active again. A customer email, an updated card or a payment page visit is not proof of payment. Stop messages and restore access only after that confirmation.',
    },
    {
      question: 'Do customers need to enter card details in our app to fix a failed payment?',
      answer:
        'They should not. Send them to the billing platform’s hosted update page or customer portal, so card details go straight to the payment provider and never pass through your app or your automation. Ask your acquirer or a qualified assessor which PCI DSS questionnaire applies to your setup.',
    },
  ],
  related: [
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/industries/ai-automation-for-saas', label: 'AI automation for SaaS companies' },
    { href: '/blog/accounts-receivable-automation', label: 'Accounts receivable automation guide' },
  ],
  sources: [
    { label: 'Stripe Docs, Smart Retries', url: STRIPE_SMART, checked: '2026-12-19' },
    { label: 'Stripe Docs, how subscriptions work (statuses and events)', url: STRIPE_SUBS, checked: '2026-12-19' },
    { label: 'Stripe Docs, receive Stripe events in your webhook endpoint', url: STRIPE_WEBHOOKS, checked: '2026-12-19' },
    { label: 'Stripe API reference, idempotent requests', url: STRIPE_IDEMPOTENCY, checked: '2026-12-19' },
    { label: 'Stripe Docs, decline codes', url: STRIPE_CODES, checked: '2026-12-19' },
    { label: 'Stripe Docs, card declines and advice codes', url: STRIPE_DECLINES, checked: '2026-12-19' },
    { label: 'Stripe Docs, cards overview (automatic card updates)', url: STRIPE_CARDS, checked: '2026-12-19' },
    { label: 'Stripe Docs, customer emails for revenue recovery', url: STRIPE_EMAILS, checked: '2026-12-19' },
    { label: 'Stripe Docs, customer portal', url: STRIPE_PORTAL, checked: '2026-12-19' },
    { label: 'Recurly Docs, dunning management', url: RECURLY_DUNNING, checked: '2026-12-19' },
    { label: 'Recurly Docs, retry logic', url: RECURLY_RETRY, checked: '2026-12-19' },
    { label: 'Chargebee Docs, dunning', url: CHARGEBEE_DUNNING, checked: '2026-12-19' },
    { label: 'Visa Core Rules and Visa Product and Service Rules, October 24, 2026', url: VISA_RULES, checked: '2026-12-19' },
    { label: 'PCI Security Standards Council, FAQ on SAQ A eligibility', url: PCI_SAQA, checked: '2026-12-19' },
    { label: 'FTC, advance notice of proposed rulemaking on the Negative Option Rule', url: FTC_ANPRM, checked: '2026-12-19' },
  ],
};
