# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (26 entries).

## Notes

- Not stated (blocked or unverified): ActiveCampaign and Brevo help (403), Mailchimp Content Optimizer (page did not load), Einstein Engagement Frequency minimums, a Microsoft rejection date for non-compliant mail, the Mailchimp 48-hour scheduling note.
- Klaviyo Smart Send Time comparison-graph minimums (10 campaigns, 5,000 recipients) are UNVERIFIED and not used.
- Salesforce facts from Trailhead (help.salesforce.com did not render).
- CAN-SPAM penalty figure not used.
- AI Act Art 50(4) text disclosure stated with its human-review exception; marketing email described as rarely in scope, not as exempt.

## Appendix A · Vendor facts

Researched 10 Dec 2026. Quotes verbatim; UNVERIFIED = not read on primary page.

Caveat: page text came through a fetch tool that sometimes summarises. Items in quotation marks were returned as direct quotes. Recheck any quote word for word before publishing it on the page. No prices are included.

---

## Klaviyo

### Smart Send Time
- Source: "Understanding Smart Send Time in Klaviyo", https://help.klaviyo.com/hc/en-us/articles/360029794371 (last updated 2026-10-29)
- What it does: "Learn how Smart Send Time uses your business' data to find when your customers are most likely to open your emails."
- Data minimum: "you must be able to send campaigns to an audience of 12,000 people or greater."
- Plan: "You must also be on an email billing plan that supports sending to this many profiles."
- Exploratory send: "During this phase, Klaviyo tests sending times across all 24 hours of the day."
- Focused send: "Each recipient receives 1 email: at the recommended send time, 2 hours before it, or 2 hours after it."
- Channel: "Smart Send Time is only available for email."
- Automatic or suggested: you start it. "You can create a Smart Send Time test from either the campaign wizard or the Smart Send Time reporting page." It is a test-then-recommend process, set per campaign.
- UNVERIFIED (search snippet, "Understand Smart Send Time results" article 360041411132): the comparison graph needs 10 campaigns sent without Smart Send Time, each with at least 5,000 recipients.

### Predictive analytics (CLV and related predictions)
- Source: "Understanding Klaviyo's predictive analytics", https://help.klaviyo.com/hc/en-us/articles/360020919731 (last updated 2026-10-29)
- "At least 500 customers have placed an order."
- "These orders cannot be cancelled or refunded, and must be non-zero value orders."
- "You have an ecommerce integration (e.g., Shopify, BigCommerce, Magento, or WooCommerce)" (or use the API to send placed orders (paraphrase))
- "You have at least 180 days of order history and have orders within the last 30 days."
- "You have at least some customers who have placed 3 or more orders."
- Automatic or suggested: predictions fill in on profiles automatically once you meet these thresholds (paraphrase). You decide how to use them in segments and flows.

### Subject line assistant (K:AI / Email AI)
- Source: "How to use Klaviyo's subject line assistant", https://help.klaviyo.com/hc/en-us/articles/5051278887835 (last updated 2026-10-30)
- Described as an "AI-powered subject line assistant to improve your subject lines."
- Input: describe the email's topic using "at least 3 words".
- Output: it will "suggest up to 3 options."
- Limit: "If you reach the daily generation limit, wait before trying again or write your own subject line." The page does not give the number.
- Automatic or suggested: it suggests, and you choose and edit (paraphrase).
- Plan: the page does not state one.

### Segments AI
- Source: "How to define segments with AI", https://help.klaviyo.com/hc/en-us/articles/18986425586715 (last updated 2026-10-29)
- "This tool accepts natural language inputs (i.e., normal phrases and sentences) and converts them into a Klaviyo segment."
- Plan: "You must have a paid Klaviyo account to use this feature."
- Region: "This feature is not available for accounts hosted in the EU."
- Human review: "You are still responsible for the final segment definition."
- "If you see a partial generation message, check for missing conditions."
- UNVERIFIED (search snippet only, not confirmed on the fetched page): AI does not add a marketing consent condition automatically. It works only on new segments, and using it partway through a build overwrites existing criteria.

### Apple MPP (Klaviyo)
- Source: "How to identify iOS15 Mail Privacy Protection opens", https://help.klaviyo.com/hc/en-us/articles/4416791883163 (last updated 2026-10-30)
- "all images in the messages they receive will be preemptively loaded, whether the recipient opens the email or not."
- "We have no way of distinguishing between a true human open and an automated open when MPP is enabled."
- "Opened Email events can contain a property called Apple Privacy Open, which is either True or False."
- UNVERIFIED (search snippet, article 4416803987739): MPP "changes how Klaviyo receives open rate data for your emails by pre-fetching our tracking pixel"

---

## Mailchimp

### Send Time Optimization
- Source: "Use Send Time Optimization", https://mailchimp.com/help/use-send-time-optimization/ (No date shown)
- What it does: it "uses data science to determine when your contacts are most likely to open your email." It picks a time within 24 hours of the chosen send date (paraphrase).
- Plan: included with the "Standard plan or higher."
- Data: it works only if there is "enough data from your sent emails". The page gives no numeric threshold.
- Other limits (paraphrase): it is not available for automated emails. It works with regular, plain-text, A/B and multivariate emails. More than 5 hours must remain in the day in the account time zone. If there is not enough data, you must cancel and pick another send option.
- Automatic or suggested: you opt in per email by choosing "Send when recipients are most likely to open". After that, Mailchimp picks the time automatically (paraphrase).
- Note: the fetch also reported the send date must be at least 48 hours away. This is unclear, so recheck it before use.
- Open-based: STO predicts when people open, so MPP inflation of opens is relevant. The MPP FAQ does not mention STO.

### Write with AI (Intuit AI / formerly "Intuit Assist")
- Source: "Use Write with AI to Create Content", https://mailchimp.com/help/write-with-ai/ (No date shown)
- Described as "Powered by Intuit AI", for "drafting and editing content".
- Plan: "This feature is included with the Standard plan or higher"
- "Write with AI is a beta feature. We'll initially release to a small percentage of Mailchimp users."
- Region: "available to accounts with a primary mailing address in Australia, Canada, United Kingdom, or United States"
- Restricted content: "Create or send any content related to alcohol, tobacco, weapons, cannabis, vaping, health, or financial advice"
- Automatic or suggested: "After you submit your prompt, review the generated suggestions and add it to your marketing content."
- UNVERIFIED (search snippets): "Email Content Generator" (https://mailchimp.com/help/use-email-content-generator/) generates subject lines, headings and paragraphs, 3 options at a time. It is in beta.

### Content Optimizer
- UNVERIFIED: the fetch of https://mailchimp.com/help/content-optimizer/ returned an unrelated "new builder" page. Search snippets say it analyses English-language content only, needs an account opted in to data analytics projects, and appears in the new email builder or campaign reports. It gives recommendations and does not make changes itself.

### Predicted demographics / predicted CLV
- Source: "About Predictive Analytics and Demographics", https://mailchimp.com/help/about-predicted-demographics/ (also served at /help/about-customer-lifetime-value/) (No date shown)
- "Predicted demographics uses data science to predict the gender and age of your contacts."
- CLV: "This metric estimates the total revenue you can expect from a customer over time."
- Requirements: "You must have a connected online store." You "must have sent at least one email campaign to your audience to generate predictive analytics."
- "SMS-only contacts without email addresses won't display predictive analytics."
- Plan: "included with the Standard plan or higher."
- Numeric minimums (orders, contacts, days): the page does not give any.

### Apple MPP (Mailchimp)
- Source: "Apple Mail Privacy Protection (MPP) FAQs", https://mailchimp.com/help/apple-privacy-faq/ (No date shown. The page refers to June 22, 2024 as the cutoff for excluding MPP metrics in reports.)
- "With Apple MPP enabled, emails present in Apple Mail are reported as "opened," regardless of the contact's activity."
- "Clicks and purchases are stronger signs of engagement than opens, and aren't impacted by Apple MPP."
- "Opens help us estimate a contact's location and time zone, as well as determine device type and email client."
- Affected features (paraphrase): open-triggered automations reach more people and "not-open" triggers reach fewer. Open-based A/B tests may be inaccurate. Resend to non-openers misses MPP users. Contact ratings are inflated. Location segments shrink.

---

## HubSpot

### AI subject lines and preview text (Breeze / HubSpot AI)
- Source: "Generate subject lines and preview text for marketing emails", https://knowledge.hubspot.com/marketing-email/generate-subject-lines-and-preview-text-for-marketing-emails (last updated November 2, 2026)
- "With HubSpot's AI, you can generate preview text and subject lines for marketing emails based on the email's content."
- Plan: listed as "All products and plans."
- Admin setting: "Give users access to generative AI tools and features" must be on (paraphrase of the requirement).
- Limits (paraphrase): each Generate gives 2 suggestions. After the first pair, you can regenerate up to 5 more times per email.
- Review: "Verify the accuracy of the output's content, especially any statistics or facts."
- Automatic or suggested: it suggests, and you insert the one you want.

### Send time optimization
- Source: "Optimize marketing email send time", https://knowledge.hubspot.com/marketing-email/optimize-marketing-email-send-time-for-individual-contacts (last updated November 2, 2026)
- Plan: "A Marketing Hub Enterprise subscription is required to optimize send time for individual contacts."
- Data: each contact's best time is "calculated from their recent email opens and clicks". Recent means the past 90 days. One-to-one emails and bot-categorised opens are excluded (paraphrase).
- Window: "you can set a sending range of up to 168 hours, or seven days."
- Low data: "contacts without enough engagement data will be sent the email at the beginning of the sending range."
- "Suggest best time to send" covers all recipients and is a suggestion optimised for the majority (paraphrase).
- Automatic or suggested: per-contact mode sends automatically. "Suggest best time" is only a suggestion.

### Sequences vs workflows
- Source: "Create and edit sequences", https://knowledge.hubspot.com/sequences/create-and-edit-sequences (last updated November 12, 2026)
- "Use sequences to send a series of personalized, timed sales emails and follow-up tasks to contacts over time."
- "An assigned Sales or Service seat is required to access the sequences tool and create sequences." Available on Sales Hub or Service Hub Professional and Enterprise (paraphrase).
- Sequence emails "are sent through the connected individual work email address."
- "If you want to automate enrollment into a sequence, you can use workflows."
- "When a contact replies to a sequence email or schedules a meeting, they're automatically unenrolled."
- UNVERIFIED (third-party and HubSpot blog only): workflows send marketing emails one-to-many through HubSpot's servers, while sequences send one-to-one sales emails from the rep's inbox.

### Sequence daily send limits
- Source: "Sending limits for connected email accounts", https://knowledge.hubspot.com/connected-email/sales-email-send-limits (last updated September 28, 2026)
- "Users with an assigned Sales or Service Professional seat can send up to 500 emails per day."
- "Users with an assigned Sales or Service Enterprise seat can send up to 1,000 emails per day."
- "The daily send limit applies to a rolling 24-hour period."
- "This limit does not reset at a specific time of day."
- "sequences daily send limits will not increase if you're on a HubSpot trial account."
- "Each email provider has its own rate limits on the number of emails you can send each day."
- "These limits are dependent on the email provider and can't be overridden by HubSpot."

---

## ActiveCampaign (help centre returned 403. Everything below is UNVERIFIED.)

### Predictive Sending
- UNVERIFIED, from search snippets of "How to use predictive sending to automate send times", https://help.activecampaign.com/hc/en-us/articles/360000030839. It uses each contact's open history to choose a send time, in automations ("Send an email" action) and in Standard campaigns. Timing is recalculated weekly, and results can take up to a week to show. MPP opens are included in the data. The plan tier is unclear (the article tag lists all plans, while a third-party source says Pro and above). It acts automatically once you enable it.

### Win Probability
- UNVERIFIED, from search snippets of "Win Probability: Predicting which deals are most likely to win", https://help.activecampaign.com/hc/en-us/articles/115001911324. If you do not have 100-150 deals correctly marked as Won in a pipeline, you see "Not yet calculated" instead of a percentage. It is set per pipeline and can be used in segment conditions, which lets it drive email automation. Values of 5% or below show as "Less than 5%".

---

## Brevo (help centre returned 403. Everything below is UNVERIFIED.)

### Send at best time (Aura)
- UNVERIFIED, from search snippets of https://help.brevo.com/hc/en-us/articles/4887607089810. "Send at best time" is powered by Aura, Brevo's AI assistant. It is available for emails from Campaigns and Automations. All recipients get the email within 24 hours. Timing is based on contact engagement data. Brevo recommends using it after sending at least a few campaigns, not for a first campaign, and not for time-sensitive sends such as webinars. No plan information was found.

### Aura subject lines and content
- UNVERIFIED, from search snippets of "Generate marketing content with Aura, Brevo's AI-powered assistant", https://help.brevo.com/hc/en-us/articles/11994642550674. Use "Write with AI" under the subject field. Brevo recommends generating the subject after the design, because Aura uses the email design for context. Up to 3 subject suggestions (brevo.com AI email generator page). It suggests, and you insert.

---

## Salesforce Marketing Cloud Engagement (Einstein)

### Einstein Send Time Optimization
- Source: Trailhead, "Send Messages at the Right Time" (module: Einstein Send Time and Frequency Optimization), https://trailhead.salesforce.com/content/learn/modules/einstein-send-time-and-frequency-optimization/send-messages-at-the-right-time-1 (No date shown)
- It "determines the best time to send emails or push notifications to each of your contacts". It runs in Journey Builder journeys.
- Data: it "uses machine learning and 90 days of engagement data." It considers about 20 factors and scores each of the 168 hours in a week (paraphrase).
- "allow up to 72 hours for the data transfer and analysis to complete"
- "Once activated, the Einstein Send Time Optimization activity is available in Journey Builder." The windows are "Best Hour in Next 24" or "Best Hour in Next Week" (paraphrase of the option labels).
- Automatic or suggested: it sends automatically inside the journey.
- Note: the official help.salesforce.com page did not render, so this is Trailhead, which is still a Salesforce primary source.

### Activation requirements (STO and Engagement Frequency)
- Source: Trailhead, "Activate Einstein Features in Marketing Cloud Engagement", https://trailhead.salesforce.com/content/learn/modules/marketing-cloud-einstein-activation-quick-look/activate-einstein-features-in-marketing-cloud (No date shown)
- "you need to have a minimum of 7 days of historical engagement history in your account." (stated for Einstein engagement features in general)
- "your Enterprise account must opt in to contribute data to the global data pool." (only to use the global model)
- "Wait up to 72 hours to allow the activation process to complete."

### Einstein Engagement Frequency
- Source: Trailhead, "Analyze Send Time and Frequency", https://trailhead.salesforce.com/content/learn/modules/einstein-send-time-and-frequency-optimization/analyze-send-time-and-frequency (No date shown)
- Contacts are split into "Saturated, On Target, and Undersaturated."
- It lets Einstein predict "when and how often your customers receive your messages."
- Automatic or suggested: it is an insight and segmentation tool. The page does not say it throttles sends automatically (paraphrase).
- UNVERIFIED (University of Colorado and Salesforce Ben pages): a minimum of 10 subscribers to model, a 90-day engagement window, counts marketing emails only, and Journey Builder required.

---

## Apple Mail Privacy Protection (Apple's own statements)
- Source: "Mail Privacy Protection & Privacy", https://www.apple.com/legal/privacy/data/en/mail-privacy-protection/ (dated 2025-12-12 per fetch)
  - "Protect Mail Activity downloads remote content in the background by default"
  - "Email senders may learn when and how many times you opened their email." (describes what happens without the protection)
  - "preventing email senders from learning information about your Mail activity"
  - "the Hide IP Address feature will still mask your IP address" (when Protect Mail Activity is off)
- Source: "Change Privacy settings in Mail on Mac", https://support.apple.com/guide/mail/mlhlae4a4fe6/ (No date shown. Copyright 2026.)
  - "Hide your IP address from senders and privately download remote content in the background"
  - "prevents senders from collecting information when you view a message"
- UNVERIFIED (snippet, https://support.apple.com/102289): "In iOS 15, iPadOS 15, and later, Mail Privacy Protection hides your IP address so email senders can't determine your location or link it to your other online activity."

## Takeaways for the page (paraphrase)
- Every send-time tool here models opens, clicks or both. MPP auto-opens inflate open signals (Klaviyo cannot tell human from automated opens). Mailchimp says clicks and purchases are the stronger signals.
- Thresholds are real: Klaviyo STO needs 12,000+ campaign recipients. Klaviyo predictions need 500 customers with orders, 180 days of history and repeat buyers. HubSpot per-contact STO is Enterprise only and uses 90 days of data. SFMC needs 7+ days of history and 72 hours to activate. Mailchimp and Brevo give no numbers ("enough data", "a few campaigns").
- Generative features suggest rather than send (Klaviyo, HubSpot, Mailchimp and Brevo all require a human to pick or insert). Send-time features act automatically once you enable them per send.
- HubSpot sequences send from the rep's inbox and are capped at 500 or 1,000 per day per seat on a rolling 24 hours, plus provider limits.


## Appendix B · Rules

# AI email automation: rules (researched 10 Dec 2026)

All quotes were fetched on 10 Dec 2026. VERIFIED means the quote was read on the primary page named. The fetch tool caps each quote at about 125 characters, so longer provisions appear as consecutive verbatim segments.

## 1. Google: Email sender guidelines + FAQ
- **"Email sender guidelines - Gmail Help"**, Google. URL: https://support.google.com/a/answer/81126. No updated date shown (footer ©2026). VERIFIED
  - Applies to 5,000+ messages/day "Starting February 1, 2024".
  - "Set up SPF and DKIM email authentication for your domain."
  - "Set up DMARC email authentication for your sending domain."
  - "Marketing messages and subscribed messages must support one-click unsubscribe", plus "a clearly visible unsubscribe link in the message body."
  - "Keep spam rates reported in Postmaster Tools below 0.30%."
  - "Keep spam rates reported in Postmaster Tools below 0.10% and avoid ever reaching a spam rate of 0.30% or higher."
  - The TLS requirement is listed as added "Dec. 2023". This page gives no unsubscribe processing time.
- **"Email sender guidelines FAQ - Gmail Help"**, Google. URL: https://support.google.com/a/answer/14229414. VERIFIED
  - "Starting November 2025, Gmail is ramping up its enforcement on non-compliant traffic." (2025–26 enforcement update)
  - Unsubscribe: "fulfill unsubscribe requests within 48 hours". Google says 48 hours, not "2 days".
  - Senders who already had an unsubscribe link had until **June 1, 2024** to add one-click unsubscribe.
  - "prevent spam rates from ever reaching 0.3% or higher". From June 2024, bulk senders with a spam rate above 0.3% are ineligible for mitigation (paraphrase).

## 2. Yahoo Sender Hub
- **"Sender Best Practices | Sender Hub"**, Yahoo. URL: https://senders.yahooinc.com/best-practices/. The page shows "Beginning in February 2024". VERIFIED
  - All senders: "Implement SPF or DKIM at a minimum"; "Keep your spam rate below 0.3%"
  - Bulk senders: "Implement both SPF & DKIM"; "Publish a valid DMARC policy with at least p=none - DMARC must pass"
  - "Implement a functioning list-unsubscribe header, which supports one-click unsubscribe for marketing and subscribed messages." "The Post (RFC 8058) method is highly recommended."
  - "Honor unsubscribes within 2 days"

## 3. Microsoft Outlook.com
- **"Strengthening Email Ecosystem: Outlook's New Requirements for High‐Volume Senders"**, Microsoft Tech Community (Microsoft Defender for Office 365 Blog). URL: https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730. Published 2 Apr 2025; updated 30 Apr 2025 (v4.0). VERIFIED (via fetch summary; the quotes below are short)
  - Applies to domains "sending more than 5,000 emails per day". SPF must pass, DKIM must pass, and DMARC must be at least p=none and aligned with SPF or DKIM ("preferably both").
  - Enforcement began **5 May 2025**: non-compliant mail goes to **Junk**. The 29 Apr 2025 update says: "Changes have been made to the action take on messages that do not meet requirements." Rejection ("550; 5.7.515 Access denied, sending domain ...") comes later, with the date "to be announced". I found no Microsoft-confirmed rejection date. UNVERIFIED that rejection has started.
  - Recommended practices: a valid From/Reply-To address, a visible working unsubscribe link, list hygiene, and sending only to recipients who consented. Safe Senders does not bypass enforcement.
  - Scope is consumer Outlook.com/Hotmail/Live (per a Microsoft reply in the comments).

## 4. RFC 8058
- **RFC 8058 "Signaling One-Click Functionality for List Email Headers"**, IETF/RFC Editor, Jan 2017. URL: https://www.rfc-editor.org/rfc/rfc8058. VERIFIED (title from memory)
  - "The List-Unsubscribe-Post header MUST contain the single key/value pair "List-Unsubscribe=One-Click"."
  - "the message MUST have a valid DomainKeys Identified Mail (DKIM) signature that covers at least the List-Unsubscribe and List-Unsubscribe-Post headers."

## 5. CAN-SPAM (US)
- **"CAN-SPAM Act: A Compliance Guide for Business"**, FTC. URL: https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business. Dated Aug 2023, edited Jan 2024. VERIFIED
  - "Your message must include your valid physical postal address."
  - "You must honor a recipient’s opt-out request within 10 business days."
  - "If it contains only transactional or relationship content, its primary purpose is transactional or relationship."
  - Penalty (shown on the primary page): "Each separate email in violation of the law is subject to penalties of up to $53,088," "and more than one person may be held responsible for violations."

## 6. UK PECR reg 22 + GDPR Art 21
- **The Privacy and Electronic Communications (EC Directive) Regulations 2003, reg 22**, legislation.gov.uk. URL: https://www.legislation.gov.uk/uksi/2003/2426/regulation/22. Latest available (revised), with versions dated 11/12/2003 and 05/02/2026. VERIFIED
  - Soft opt-in, reg 22(3): (a) contact details obtained "in the course of the sale or negotiations for the sale of a product or service to that recipient"; (b) marketing "in respect of that person's similar products and services only"; (c) recipient given "a simple means of refusing (free of charge except for the costs of the transmission of the refusal)" when details were collected and in each later message.
  - Reg 22(3A), the charity soft opt-in, was **inserted 5 Feb 2026** by the Data (Use and Access) Act 2025 ss.114 and 142(1), commenced by S.I. 2026/82. Conditions: "the sole purpose of the direct marketing is to further one or more of the charity's charitable purposes"; details obtained when the person was "expressing an interest in one or more of the purposes that were the charity's charitable purposes at that time" (or offering or providing support); and the same simple, free means of refusing.
- **UK GDPR Art 21**, legislation.gov.uk. URL: https://www.legislation.gov.uk/eur/2016/679/article/21. VERIFIED. Paras 2 and 3 are unamended and match the EU text. The EUR-Lex fetch returned empty, so the EU text is VERIFIED only through the UK copy.
  - 21(2): "Where personal data are processed for direct marketing purposes," "the data subject shall have the right to object at any time to processing of personal data concerning him or her" "for such marketing, which includes profiling to the extent that it is related to such direct marketing."
  - 21(3): "Where the data subject objects to processing for direct marketing purposes," "the personal data shall no longer be processed for such purposes."

## 7. EU AI Act Article 50
- **Article 50 (Transparency obligations...)**, AI Act Service Desk, European Commission. URL: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50. Consolidated text as at 27 Jul 2026, including the Digital Omnibus on AI. VERIFIED
  - Art 50(4) second subparagraph: deployers of a system generating text "published with the purpose of informing the public on matters of public interest" "shall disclose that the text has been artificially generated or manipulated". This does not apply where the content "has undergone a process of human review or editorial control" and "a natural or legal person holds editorial responsibility for the publication of the content." (The first quoted phrase is paraphrased from the summary.) Ordinary marketing or 1:1 emails are not "informing the public on matters of public interest". That reading is my inference, not text.
  - Art 50(2): providers "shall ensure that the outputs of the AI system are marked in a machine-readable format".
- **Article 113**, same site. URL: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113. VERIFIED: "shall apply from 2 August 2026" (Art 50 has no exception).
- **Article 111(4)** (NEW, Digital Omnibus), same site. URL: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111. VERIFIED: providers of systems "that have been placed on the market before 2 August 2026 shall take the necessary steps" "in order to comply with Article 50(2) by 2 December 2026."

## 8. FTC Consumer Reviews and Testimonials Rule (16 CFR Part 465)
- **"Trade Regulation Rule on the Use of Consumer Reviews and Testimonials"**, Federal Register 89 FR (22 Aug 2024), FTC. URL: https://www.govinfo.gov/content/pkg/FR-2024-08-22/html/2024-18519.htm. VERIFIED
  - "This rule is effective October 21, 2024."
  - § 465.2(a): "It is an unfair or deceptive act or practice and a violation of this part for a business to write, create, or sell" "a consumer review, consumer testimonial, or celebrity testimonial that materially misrepresents," "expressly or by implication:" "(1) That the reviewer or testimonialist exists;"
  - Preamble fn 35: "AI-generated reviews are covered by the final rule, which the Commission hopes will deter the use of AI for that illicit purpose."
- **"Federal Trade Commission Announces Final Rule Banning Fake Reviews and Testimonials"**, FTC press release, 14 Aug 2024. URL: https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials. VERIFIED: reviews that "misrepresent that they are by someone who does not exist, such as AI-generated fake reviews".
- eCFR (ecfr.gov) redirected to a bot-block page and was not retried.

## Dates to get right
Gmail/Yahoo bulk rules: Feb 2024. Gmail one-click deadline: 1 Jun 2024. Gmail stronger enforcement: Nov 2025. Gmail unsubscribe: 48 hours. Yahoo unsubscribe: 2 days. CAN-SPAM opt-out: 10 business days. Outlook: published 2 Apr 2025, Junk routing from 5 May 2025, rejection date TBA. RFC 8058: Jan 2017. PECR 22(3A): 5 Feb 2026. AI Act Art 50: 2 Aug 2026 (50(2) legacy systems: 2 Dec 2026). FTC rule: effective 21 Oct 2024.
