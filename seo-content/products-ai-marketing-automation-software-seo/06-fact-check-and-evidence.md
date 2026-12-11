# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (31 entries).

## Notes

- Not stated (blocked or unverified): ActiveCampaign help centre (403), Brevo help and site (403/empty), Salesforce and Marketo billing basis, HubSpot import file limits, an official HubSpot Breeze rename, ICO guidance (403), FTC 2020/2023 AI blog posts (404).
- HubSpot "Understand Breeze" URLs now serve "Understand Agent Hub"; the page avoids naming Breeze.
- Salesforce: Marketing Cloud Next is the recommended starting point; Engagement and Account Engagement still sold; Data Cloud now "Data 360" (not used on page).
- UK GDPR Article 22 replaced by Articles 22A–22D from 5 Feb 2026; the page does not cite Article 22.
- CPPA quotes are from its FAQ; the statute was not fetched.

## Appendix A · Vendor facts

Researched 10 Dec 2026. Quotes verbatim; UNVERIFIED = not read on primary page.

Method note: pages were read through a fetch tool that returns extracted text. Quotes marked as quotes came back as exact strings from the page; anything else is labelled (paraphrase). No prices recorded anywhere, by design.

Blocked/failed loads (not retried): help.activecampaign.com (HTTP 403 on every article), help.brevo.com (HTTP 403), brevo.com/features/ai and brevo.com/pricing (page body empty), business.adobe.com blog (timeout), quickbooks.intuit.com Mailchimp help mirrors (404), knowledge.hubspot.com/workflows/workflow-limits (404), help.klaviyo.com/hc/en-us/articles/360000867051 (404).

---

## 1. HubSpot Marketing Hub

### Marketing contacts (billing basis)
Source: HubSpot Knowledge Base, "Set contacts as marketing", https://knowledge.hubspot.com/records/set-contacts-as-marketing. Last updated: September 15, 2026.
- "You can specify which contacts are marketing contacts, and only pay for the contacts you want to market to."
- Marketing contacts are ones "you plan to market to (e.g., sending marketing emails or targeting with ads)."
- "You may also have contacts, such as existing customers, that you don't plan to engage with through marketing tools."
- Once set as marketing, "they'll count towards your billable contact tier limit" (fragment; the page adds they stay marketing at least until the next update date (paraphrase)).
- "If you don't specify a marketing status when importing new contacts, they'll be set as non-marketing by default."
- "By default, contacts who submit a marketing form are automatically set as marketing."
- Workflows can set status via the "Set marketing contact status" action (paraphrase).
- UNVERIFIED (search snippet of "Understand marketing contacts billing"): after the tier maximum is reached, additional contacts are set as non-marketing; exceeding a tier triggers an automatic upgrade that stays until renewal.

### HubSpot Credits (billing basis for agents/usage AI)
Source: "Manage HubSpot Credits", https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing. Last updated: November 12, 2026.
- "HubSpot Credits are required for certain usage-based features," (examples given: Customer Agent, Prospecting Agent, Data Agent, Data Studio syncs).
- "Credits are only used when specific actions are performed, like when Customer Agent resolves a conversation for you."
- When credits run out, by default "any usage-based features will pause until your next reset date."

### AI features (Breeze / Agent Hub)
Source: "Understand Agent Hub", https://knowledge.hubspot.com/ai/understand-breeze (and /ai/use-breeze both now serve this page). Last updated: November 16, 2026.
- "HubSpot Credits required"
- "Additional subscriptions required for certain features"
- "A Professional or Enterprise subscription is required to use some HubSpot-built agents."
- "A Starter subscription is required to use automations from the automation side panel."
- "A Professional or Enterprise subscription is required to use agentic workflows."
- AEO is described as helping "improve your brand's visibility across AI-powered search" and needs "A Marketing Hub Professional or Enterprise subscription."
- Agents listed (paraphrase): Data agent, Prospecting agent, Deal progression, Customer agent.
- RENAME NOTE: the old "Understand Breeze" URLs now resolve to "Understand Agent Hub"; the page does not use the word Breeze in body text. Another KB page (Nov 2026, UNVERIFIED snippet) says "navigate to Agents > Agent Hub" while a Jan 2026 page said "Breeze > Breeze Studio". No official rename announcement found.
- UNVERIFIED (search snippets, marketing pages hubspot.com/products/artificial-intelligence): Breeze embedded features include blog posts, marketing email subject lines/preview text, images; "Breeze Intelligence" enrichment; Breeze Social Media Agent, Content Agent.

### Workflow limits
Source: "Workflows FAQ", https://knowledge.hubspot.com/workflows/workflows-faq. Last updated: October 26, 2026.
- "If you have a Marketing, Sales, or Service Hub Professional subscription, you can create up to 300 workflows."
- "If you have a Marketing, Sales, or Service Hub Enterprise subscription, you can create up to 1000 workflows."
- "If you have multiple subscriptions, your limit will be determined by the subscription with the highest workflow limit."
- "Only customized workflows created from the workflows tool will count toward your account limits."
- UNVERIFIED (snippet): Data Hub Professional 400, Data Hub Enterprise 1100, Brands add-on +100.

### Salesforce sync
Source: "Import and sync Salesforce records", https://knowledge.hubspot.com/salesforce/salesforce-integration-sync-triggers. Last updated: August 31, 2026.
- HubSpot checks "approximately every 15 minutes and triggers a sync if needed."
- Sync trigger: "Contact/company/deal property value is updated in HubSpot."
- "when a lead or contact is removed from an active Salesforce campaign this will not trigger a sync."
- "For contacts not in the inclusion segment, all other contact properties will remain blank after the initial import."
- "any HubSpot contact (new or existing) added to your inclusion segment will trigger a sync."
- "large imports may take several hours to optimize the use of your Salesforce API calls."
- "batch syncs may require a large number of API calls."

### Permissions / governance
Source: "HubSpot user permissions guide", https://knowledge.hubspot.com/user-management/hubspot-user-permissions-guide. Last updated: November 13, 2026.
- "Super Admin or users with Add and edit users permissions are required to customize permissions."
- "Only a Super Admin can set another user as a super admin."
- "toggle the Marketing Access switch on to let the user access marketing tools"
- Permissions "define how users can work within HubSpot tools they have access to through their seat."
- "If you have a paid subscription, Super Admins must have a Core, Sales, or Service seat."
- AI tab: "give users permissions to use Breeze Assistant and create and activate agents and assistants."
- "toggle the Agent Builder switch on to allow users to create, edit, and activate agents and assistants,"

### Import / migration
Source: "Import records for multiple objects", https://knowledge.hubspot.com/import-and-export/import-objects. Last updated: October 7, 2026.
- "existing emails, meetings, notes, and tasks cannot be updated via import, regardless of how you import the data."
Source: "Overview of imports", https://knowledge.hubspot.com/import-and-export/get-started-with-imports. Last updated: March 6, 2026.
- "Use import tools to create and update records and activities in bulk using spreadsheet files."
- Row/file-size limits not on either page (not found).

---

## 2. Salesforce (Marketing Cloud Next / Engagement / Account Engagement)

### Product naming and current line-up
Source: "What is Marketing Cloud? A Comprehensive Guide | Salesforce", https://salesforce.com/marketing/agentforce-marketing-explained. No date shown.
- "Marketing Cloud Next is the recommended starting point for new customers across both B2B and B2C."
- Marketing Cloud Next is "a complete agentic marketing solution built natively on the Salesforce Platform."
- "Marketing Cloud Next is the next evolution of the Salesforce Marketing Cloud."
- "Engagement+ and Account Engagement+ aren't new names for old products." (the "+" means "MC Next access is included.")
- "Marketing Cloud Engagement and Marketing Cloud Account Engagement are still sold."
- "Marketing Intelligence and Salesforce Personalization are rebuilt products on Data 360," described as "architecturally distinct from their predecessors, not simply renamed."
- "The Agentforce SDR agent for B2B demand gen: re-engages dormant CRM records."
- "All Salesforce customers can explore Agentforce through Salesforce Foundations."
- Naming note: Data Cloud is now referred to as "Data 360" on Salesforce pages; Account Engagement was formerly Pardot.

Source: "Marketing Cloud Next" product page, https://www.salesforce.com/marketing/marketing-cloud-next/. No date shown (references Dreamforce 2026 keynote).
- "Marketing Cloud Next is an agentic marketing platform for the entire customer lifecycle."
- "Unstructured data is AI-ready with Data 360 to unify PDFs, videos, CMS, and more"
- "Unify customer, campaign, and revenue signals into one trusted foundation"

Source: Trailhead, "Meet Marketing Cloud Next for Account Engagement", https://trailhead.salesforce.com/content/learn/modules/marketing-cloud-next-for-marketing-cloud-account-engagement-basics/meet-marketing-cloud-next-for-account-engagement. No date shown.
- "Keep using Account Engagement for email marketing and lead nurturing."
- "Your existing Account Engagement email programs continue running within the Execution layer exactly as they do today."
- "Agentforce builds end-to-end campaigns, creates segments in Data 360"
- "AI agents work autonomously to handle routine tasks, optimize performance, and scale personalization."
- UNVERIFIED (search snippet, Salesforce blog "new functionality in account engagement"): Next features provisioned via permission set licenses in existing Account Engagement SKUs; Agentforce, Cross-Object Merge Fields and SMS require Data Cloud as a prerequisite.

### Account Engagement - Salesforce connector
Source: Trailhead, "Integrate Account Engagement with Salesforce", https://trailhead.salesforce.com/content/learn/modules/pardot-salesforce-integration-for-lightning-app/integrate-pardot-with-salesforce. No date shown.
- "When your Account Engagement account is provisioned, the connector is created in a paused state."
- "Prospect records don't automatically sync until the connector is unpaused."
- "Account Engagement checks for changes in Salesforce and Account Engagement often, about every 2 minutes."
- "The Account Engagement integration user is an automatically provisioned user that connects to Salesforce to sync data."
- "If you want to sync a subset of records, use Marketing Data Sharing to select the records to sync."

### Billing basis
- NOT FOUND on a primary page (help.salesforce.com articles did not surface). Do not state a billing basis for Salesforce products without further checking.

---

## 3. Adobe Marketo Engage

### AI features and rename
Source: Experience League, "Release Notes: August 2026", https://experienceleague.adobe.com/en/docs/marketo/using/release-notes/previous-releases/2026/release-notes-aug-26. Release rollout from August 14, 2026; last updated October 15, 2026.
- "Marketo AI is now Coworker for Marketo Engage" (heading). (paraphrase: new name, same features, available to all users.)
- "The Marketo Engage MCP server acts as a bridge between your AI assistant and Marketo Engage." (status shown: Generally Available; exposes 100+ operations (paraphrase)).
- "The "Generate content" features of the Email Designer can now be accessed from the contextual menu (the black bar)." (status: Coming soon)
- Non-AI deprecation: "The `access_token` query parameter used to authenticate Marketo REST API calls is being deprecated and will not be available after August 31, 2026."
- UNVERIFIED (snippets): May 2026 release notes list the MCP server as open beta; Feb 2026 notes add Nano Banana models alongside Firefly for AI Assistant image generation; Jan 2026 notes add brand assets in prompts. Adobe marketing pages describe an "AI Assistant" for product knowledge grounded in Adobe documentation, and a "Content Accelerator".

### Salesforce sync
Source: Experience League, "SFDC Sync: Lead Sync", https://experienceleague.adobe.com/en/docs/marketo/using/product-docs/crm-sync/salesforce-sync/sfdc-sync-details/sfdc-sync-lead-sync. Last update: October 7, 2026.
- "Marketo syncs from your Salesforce database. It syncs, waits 5 minutes, then syncs again."
- "All day, every day."
- "Marketo will only sync the fields that your Salesforce sync user has access to."
- "All custom fields can be part of the sync."
- "The sync will fail if the data format is wrong or missing required field information,"
- UNVERIFIED (snippet, getting-started tutorial): only one Salesforce instance can be synced to one Marketo Engage instance; initial syncs can take up to a few days.

### Microsoft Dynamics sync
Source: Experience League, "Understanding the Microsoft Dynamics Sync", https://experienceleague.adobe.com/en/docs/marketo/using/product-docs/crm-sync/microsoft-dynamics/understanding-the-microsoft-dynamics-sync. Last updated: October 7, 2026.
- "The sync between Marketo and Dynamics is bidirectional for leads and contacts."
- "It is done using background sync, in batches, not in real time."
- "The credentials you enter in Marketo for Dynamics are used to sync data over."
- (paraphrase) accounts and opportunities sync one way, Dynamics to Marketo.
- UNVERIFIED (snippet): field-level conflict resolution; Marketo does not automatically de-dupe against the Dynamics sync.

### Billing basis, permissions, migration
- Not read on primary pages. Not stated.

---

## 4. ActiveCampaign

All help.activecampaign.com pages returned HTTP 403. Items below are from the press release (read) or snippets (UNVERIFIED).

### AI features
Source: Press release, "ActiveCampaign opens AI access to all: Active Intelligence now available to all customers with new agents and remote MCP", https://www.activecampaign.com/news/press-releases/activecampaign-opens-ai-access-to-all-active-intelligence-now-available-to-all-customers-with-new-agents-and-remote-mcp. Dated October 21, 2025.
- "Active Intelligence is now available to all businesses."
- "this expansion brings transformative AI capabilities to all plans"
- "First launched in May 2025 to Enterprise and Professional plans,"
- "ActiveCampaign offers a growing number of AI agents (including new beta features!)"
- "Remote MCP gives AI assistants permanent access to ActiveCampaign data and actions."
- UNVERIFIED (snippet, help article "Introducing Active Intelligence Workspace", July 24, 2025): conversational workspace to ask questions, get insights, build campaigns and automations.

### Billing basis (UNVERIFIED, help-center snippets)
- For accounts created on or before November 2, 2025, only active contacts count toward the contact limit; another article says active contacts or all contacts may count depending on plan. (UNVERIFIED)
- Separate article "About email send limits and overage fees" exists (not read).

### Permissions / import (UNVERIFIED, snippets)
- "In ActiveCampaign, most account permissions are set at the group level rather than the user level." (UNVERIFIED)
- Contact import is CSV-only; each contact needs a unique email; only Admins and users with import permission can import contacts with Active Intelligence. (UNVERIFIED)
- API bulk import: up to 250 contacts per request (developers.activecampaign.com, UNVERIFIED).

---

## 5. Klaviyo

### Predictive analytics (data minimums)
Source: Klaviyo Help Center, "Understanding Klaviyo's predictive analytics", https://help.klaviyo.com/hc/en-us/articles/360020919731. Updated 2026-10-29.
- "At least 500 customers have placed an order."
- "You have at least 180 days of order history and have orders within the last 30 days."
- "You have at least some customers who have placed 3 or more orders."
- Predictions (paraphrase): predicted CLV (1-year default period), historic CLV, total CLV, churn risk, average time between orders, expected date of next order, predicted gender.

### K:AI agents
Source: Klaviyo blog, "Introducing K:AI Marketing Agent", https://klaviyo.com/blog/introducing-kai-marketing-agent. Dated September 25, 2025.
- "It's an autonomous AI agent, embedded directly into Klaviyo"
- "Every campaign generated by Marketing Agent is reviewed and launched by you."
- UNVERIFIED (snippets, klaviyo.com marketing pages): both agents GA from September 25, 2025; agents English-only with more languages "in 2026".

Source: Klaviyo Help Center, "Getting started with Customer Agent", https://help.klaviyo.com/hc/en-us/articles/37659268052635. Last updated 2026-01-27.
- "Customer Agent is Klaviyo's AI agent that resolves shopper inquiries on your behalf"
- "Launch one channel or all four; each is configured separately and they can run in any combination." (web chat, email, SMS, WhatsApp)
- "Customer Agent ingests information from your Shopify store"
- "SMS configured at klaviyo.com/settings/sms, with a two-way SMS-enabled sender."
- Requires Owner, Admin or Manager access (paraphrase).
- UNVERIFIED (snippets): Customer Agent is metered on "AI conversations" counted when resolved; escalated conversations not counted; full functionality for Shopify brands.

### Billing basis
Source: "How Klaviyo billing works", https://help.klaviyo.com/hc/en-us/articles/115000976672-How-Klaviyo-Bills-Customers. Last updated 2026-11-09.
- "Any profile, regardless of consent status, that can be emailed through Klaviyo is considered an active profile."
- "Active profiles: Profiles with an email address that are not suppressed from email."
- "A phone number alone does not make a profile count toward your Profiles and Email plan."
- "Deleted profiles do not count toward your billable profile total going forward and cannot be recovered."
- "When you upgrade (either manually or automatically), it takes effect immediately"
- UNVERIFIED (developer docs snippet): active_profiles count refreshes about twice a day.

### Permissions
Source: "How to create a custom user role", https://help.klaviyo.com/hc/en-us/articles/40493034144795. Updated 2026-10-30.
- "There is no limit to the amount of custom roles you can create."
- "Access levels vary by product area." (levels: View, View and export, Edit, Edit + publish)
- Who can create: "Owners, Admins, and users with Edit access under User management."
- Plan: "All Klaviyo plans."
- Customer Agent permission: "View or manage Customer Agent functionality, including agent status."
- UNVERIFIED (snippet): static roles are Owner, Admin, Manager, Analyst, Campaign Coordinator, Content Creator, Support, Social Media Manager.

### CRM
- Klaviyo positions itself as a "B2C CRM" (UNVERIFIED, blog title "klaviyo advances ai first b2c crm"). No Salesforce sync doc read.

---

## 6. Brevo

help.brevo.com returned HTTP 403; brevo.com pages returned no body text. Everything here is UNVERIFIED (search snippets).
- Aura is "Brevo's AI-powered assistant designed to support you in your daily workflows" (UNVERIFIED, help article 25951005963666).
- Aura helps create email design, subject lines, images, translations and SMS; admins can manage or deactivate each agent from Aura's control center; separate Brevo MCP Server exists. (UNVERIFIED)
- Billing basis: plans are sold by email sending volume rather than stored contacts; Free plan has a daily send cap and contact storage cap; pay-as-you-go credits where one credit equals one email to one contact. (UNVERIFIED; partly third-party G2/Moosend)

---

## 7. Mailchimp (Intuit)

### AI features
Source: "Use Write with AI to Create Content | Mailchimp", https://mailchimp.com/help/write-with-ai/. No date shown (footer ©2001-2026).
- "This feature is included with the Standard plan or higher."
- Limited to accounts with a primary address in "Australia, Canada, United Kingdom, or United States."
- "Write with AI is a beta feature." (initially for "a small percentage of Mailchimp users.")
- "Write with AI works like a personal copywriter and editor to help you craft content for your marketing audience."
- NAMING: the page says "Powered by Intuit AI" and does not mention "Intuit Assist". (Intuit Assist was the 2024 brand; current help uses "Intuit AI".)
- UNVERIFIED (snippets): Predicted demographics included with Standard or higher, auto-enabled for eligible users, can be turned off in data settings; CLV and likelihood-to-purchase need a paid plan "with enough data from your connected store" (no numeric threshold found). Intuit AI can build flows from templates (welcome, non-engagers, price drop).
- Note: Mailchimp help content also appears on quickbooks.intuit.com/learn-support (mirror URLs 404'd for me).

### Billing basis
Source: "About Mailchimp Pricing Tiers | Mailchimp", https://mailchimp.com/help/mailchimp-pricing-tiers/. No date shown.
- "subscribed, non-subscribed, and unsubscribed contacts all count toward your contact limit."
- "Your maximum contact count determines your pricing tier."
- "The tier you choose includes a set number of contacts and monthly email sends"
- "If you go over the contact or send limit for your tier, we'll charge you for an extra, smaller set of contacts"
- "You can change your maximum contact count at any time,"
- UNVERIFIED (snippets): archived and cleaned contacts do not count; archiving unsubscribed contacts removes them from billing.

---

## 8. Zoho Marketing Automation

### AI
Source: "Artificial intelligence in marketing automation", https://www.zoho.com/marketingautomation/ai-marketing-automation.html. No date shown.
- "Zia, its content assistant, helps marketers generate goal-focused landing page copy when building campaigns."
- (paraphrase) send-time and prediction capabilities are described as general AI functions, not named Zia features; no data or plan requirements stated.

### Billing basis and limits
Source: Zoho help, "Managing your subscription plans", https://help.zoho.com/portal/en/kb/marketing-automation-2-0/user-guide/settings/pricing-and-subscriptions/articles/managing-your-subscription-plans. No date shown.
- Plans are sized by contacts: "This plan is suitable for small businesses with between 1,000 and 50,000 contacts per month." (Standard)
- Visitors: "record visitors based on your subscription plan and the number of contacts is included in that plan."
- At contact limit: "You won't be able to add new contacts to your account, and all active syncs that import your contacts will be disabled."
- "New contacts cannot enter your journeys, but you'll still be able to run journeys with existing contacts."
- "we will auto upgrade your pricing plan to the next plan based on the number of contacts"

### CRM sync
- UNVERIFIED (Zoho community post snippet): CRM-to-ZMA sync is automatic and continuous, new CRM records available in ZMA in real time; contacts can be synced to a list; Criteria Match targets on account/deal data from Zoho CRM.

---

## Renames / retirements 2025-2026 (summary)
- Adobe: "Marketo AI is now Coworker for Marketo Engage" (Aug 2026 release notes, read). REST `access_token` query parameter deprecated after August 31, 2026 (read).
- HubSpot: "Understand Breeze" KB URLs now serve "Understand Agent Hub" (read, Nov 16 2026); menu path Breeze > Breeze Studio vs Agents > Agent Hub (snippet, UNVERIFIED). No official announcement found.
- Salesforce: Marketing Cloud Next is the recommended starting point; Engagement+ / Account Engagement+ "aren't new names for old products"; Data Cloud now "Data 360"; Engagement and Account Engagement "still sold" (read).
- Mailchimp: help pages now say "Powered by Intuit AI", not Intuit Assist (read).
- ActiveCampaign: Active Intelligence moved from Pro/Enterprise only (May 2025) to all plans (Oct 21 2025) (read). Contact-counting rule changed for accounts after November 2, 2025 (UNVERIFIED).
- Klaviyo: K:AI Marketing Agent and Customer Agent launched September 25, 2025 (blog read; GA claim UNVERIFIED).


## Appendix B · Rules

# AI marketing automation software — Part A: rules (researched 10 Dec 2026)

Method: legislation.gov.uk pages pulled directly (full HTML, text extracted) and AI Act Service Desk pages pulled directly. Quotes below are verbatim from those pages. EUR-Lex returned empty content (not retried); EU GDPR wording is taken from legislation.gov.uk "Original (As adopted by EU)" version, which reproduces the EU text as adopted. ICO returned 403 (not retried). FTC 2023 blog post URLs returned 404.

## 1. GDPR Art 28(3) processor contracts — VERIFIED
- Title: UK GDPR (Regulation (EU) 2016/679), Article 28 "Processor"; Publisher: legislation.gov.uk (The National Archives); URL: https://www.legislation.gov.uk/eur/2016/679/article/28 ; Version: Latest available (revised); timeline shows changes up to 30/09/2026.
- Quote (UK text; EU text reads "Union or Member State law" where UK says "domestic law"):
  > "Processing by a processor shall be governed by a contract or other legal act under domestic law, that is binding on the processor with regard to the controller and that sets out the subject-matter and duration of the processing, the nature and purpose of the processing, the type of personal data and categories of data subjects and the obligations and rights of the controller."
  > "(a) processes the personal data only on documented instructions from the controller, including with regard to transfers of personal data to a third country or an international organisation ..."
- Note: the "Union or Member State law" EU wording is inferred from the F1 amendment marker, not separately fetched (UNVERIFIED for the EU wording).

## 1b. GDPR Art 20(1) data portability — VERIFIED
- Title: Article 20 "Right to data portability"; Publisher: legislation.gov.uk; URL: https://www.legislation.gov.uk/eur/2016/679/article/20 ; Latest available (revised); no outstanding effects. Same in EU text.
  > "The data subject shall have the right to receive the personal data concerning him or her, which he or she has provided to a controller, in a structured, commonly used and machine-readable format and have the right to transmit those data to another controller without hindrance from the controller to which the personal data have been provided, where: (a) the processing is based on consent ... or on a contract ...; and (b) the processing is carried out by automated means."
  > "2. ... the data subject shall have the right to have the personal data transmitted directly from one controller to another, where technically feasible."

## 2. PECR reg 22 (UK email marketing) — VERIFIED
- Title: The Privacy and Electronic Communications (EC Directive) Regulations 2003 (SI 2003/2426), regulation 22 "Use of electronic mail for direct marketing purposes"; Publisher: legislation.gov.uk; URL: https://www.legislation.gov.uk/uksi/2003/2426/regulation/22 ; Latest revised version shows amendment dated 05/02/2026 (added charity soft opt-in, para 3A).
  > "(2) Except in the circumstances referred to in paragraph (3) or (3A), a person shall neither transmit, nor instigate the transmission of, unsolicited communications for the purposes of direct marketing by means of electronic mail unless the recipient of the electronic mail has previously notified the sender that he consents for the time being to such communications being sent by, or at the instigation of, the sender."
  > "(3) A person may send or instigate the sending of electronic mail for the purposes of direct marketing where— (a) that person has obtained the contact details of the recipient of that electronic mail in the course of the sale or negotiations for the sale of a product or service to that recipient; (b) the direct marketing is in respect of that person's similar products and services only; and (c) the recipient has been given a simple means of refusing (free of charge except for the costs of the transmission of the refusal) the use of his contact details for the purposes of such direct marketing, at the time that the details were initially collected, and, where he did not initially refuse the use of the details, at the time of each subsequent communication."
  > "(3A) A charity may send or instigate the sending of electronic mail for the purposes of direct marketing where— (a) the sole purpose of the direct marketing is to further one or more of the charity's charitable purposes; ..."
- ICO guidance on PECR email marketing: UNVERIFIED (ico.org.uk returned 403).

## 2b. GDPR Art 7(3) withdrawal of consent — VERIFIED
- Title: Article 7 "Conditions for consent"; legislation.gov.uk; URL: https://www.legislation.gov.uk/eur/2016/679/article/7 ; Latest available (revised), no date shown on the article beyond timeline (27/04/2016; 31/01/2020; 31/12/2020). Identical in EU text.
  > "The data subject shall have the right to withdraw his or her consent at any time. The withdrawal of consent shall not affect the lawfulness of processing based on consent before its withdrawal. Prior to giving consent, the data subject shall be informed thereof. It shall be as easy to withdraw as to give consent."

## 3. GDPR Art 22(1) automated decisions incl. profiling
### EU text — VERIFIED (via legislation.gov.uk "as adopted by EU")
- URL: https://www.legislation.gov.uk/eur/2016/679/article/22/adopted ; original as adopted 27/04/2016 (still the EU wording).
  > "1. The data subject shall have the right not to be subject to a decision based solely on automated processing, including profiling, which produces legal effects concerning him or her or similarly significantly affects him or her."
  > "2. Paragraph 1 shall not apply if the decision: (a) is necessary for entering into, or performance of, a contract ...; (b) is authorised by Union or Member State law ...; or (c) is based on the data subject's explicit consent."
### UK — Art 22 REPLACED — VERIFIED
- legislation.gov.uk Art 22 page: "Ch. 3 Section 4A substituted for Art. 22 (19.6.2025 for specified purposes, 5.2.2026 in so far as not already in force) by Data (Use and Access) Act 2025 (c. 18), ss. 80(1)". UK page now carries Articles 22A–22D.
- Art 22A, https://www.legislation.gov.uk/eur/2016/679/article/22A :
  > "(a) a decision is based solely on automated processing if there is no meaningful human involvement in the taking of the decision, and (b) a decision is a significant decision, in relation to a data subject, if— (i) it produces a legal effect for the data subject, or (ii) it has a similarly significant effect for the data subject."
  > "2. When considering whether there is meaningful human involvement in the taking of a decision, a person must consider, among other things, the extent to which the decision is reached by means of profiling."
- Art 22C(2), https://www.legislation.gov.uk/eur/2016/679/article/22C :
  > "The safeguards must consist of or include measures which— (a) provide the data subject with information about decisions ...; (b) enable the data subject to make representations about such decisions; (c) enable the data subject to obtain human intervention on the part of the controller in relation to such decisions; (d) enable the data subject to contest such decisions."
- Art 22B (special category data restriction) exists: https://www.legislation.gov.uk/eur/2016/679/article/22B
- Page implication: marketing lead scoring/segmentation is rarely a "significant decision", but pricing/credit eligibility decisions made by AI could be. Do not say UK GDPR "Article 22" applies as-is in the UK after 5 Feb 2026.

## 3b. GDPR Art 21(2)-(3) objection to direct marketing incl. profiling — VERIFIED
- Title: Article 21 "Right to object"; legislation.gov.uk; URL: https://www.legislation.gov.uk/eur/2016/679/article/21 ; latest amendment 05/02/2026 (to para 1 only). Paras 2–3 identical in EU text.
  > "2. Where personal data are processed for direct marketing purposes, the data subject shall have the right to object at any time to processing of personal data concerning him or her for such marketing, which includes profiling to the extent that it is related to such direct marketing."
  > "3. Where the data subject objects to processing for direct marketing purposes, the personal data shall no longer be processed for such purposes."
  > "4. At the latest at the time of the first communication with the data subject, the right referred to in paragraphs 1 and 2 shall be explicitly brought to the attention of the data subject and shall be presented clearly and separately from any other information."

## 4. EU AI Act Article 50 + dates — VERIFIED
- Title: "Article 50: Transparency obligations for providers and deployers of certain AI systems"; Publisher: European Commission AI Act Service Desk; URL: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 ; page states: "The text displayed here is based on the EUR-Lex consolidated version of the AI Act as at 27 July 2026" (includes Digital Omnibus on AI amendments; para 7 marked AMENDED, paras 1–4 unchanged).
  > "1. Providers shall ensure that AI systems intended to interact directly with natural persons are designed and developed in such a way that the natural persons concerned are informed that they are interacting with an AI system, unless this is obvious from the point of view of a natural person who is reasonably well-informed, observant and circumspect, taking into account the circumstances and the context of use."
  > "2. Providers of AI systems, including general-purpose AI systems, generating synthetic audio, image, video or text content, shall ensure that the outputs of the AI system are marked in a machine-readable format and detectable as artificially generated or manipulated."
  > "4. Deployers of an AI system that generates or manipulates image, audio or video content constituting a deep fake, shall disclose that the content has been artificially generated or manipulated."
  > "Deployers of an AI system that generates or manipulates text which is published with the purpose of informing the public on matters of public interest shall disclose that the text has been artificially generated or manipulated. This obligation shall not apply ... where the AI-generated content has undergone a process of human review or editorial control and where a natural or legal person holds editorial responsibility for the publication of the content."
  > "5. The information referred to in paragraphs 1 to 4 shall be provided to the natural persons concerned in a clear and distinguishable manner at the latest at the time of the first interaction or exposure."
- Art 113, https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113 :
  > "It shall apply from 2 August 2026."  (Art 50 has no separate date in Art 113, so it applies from 2 August 2026.) Annex III high-risk now "2 December 2027" (AMENDED).
- Art 111(4) (NEW, Digital Omnibus), https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111 :
  > "Providers of AI systems, including general-purpose AI systems, generating synthetic audio, image, video or text content, that have been placed on the market before 2 August 2026 shall take the necessary steps in order to comply with Article 50(2) by 2 December 2026."
- Page implication: marketing teams are mostly "deployers": chatbot disclosure (vendor builds it, 50(1)), deepfake disclosure (50(4)); typical promotional copy is not "matters of public interest" text, but don't overstate — say it in plain terms.

## 5. FTC on AI claims
- "Keep Your AI Claims in Check", FTC Business Blog, Michael Atleson, 27 Feb 2023 — UNVERIFIED: https://www.ftc.gov/business-guidance/blog/2023/02/keep-your-ai-claims-check returned 404 on 10 Dec 2026. Secondary coverage only (e.g. kelleydrye.com, techcrunch.com). Do not quote verbatim on the page.
- "Using Artificial Intelligence and Algorithms", FTC Business Blog, April 2020 — UNVERIFIED: https://www.ftc.gov/business-guidance/blog/2020/04/using-artificial-intelligence-algorithms returned 404.
- VERIFIED alternative: "FTC Announces Crackdown on Deceptive AI Claims and Schemes", press release, FTC, 25 September 2024, https://www.ftc.gov/news-events/news/press-releases/2024/09/ftc-announces-crackdown-deceptive-ai-claims-schemes
  > "Using AI tools to trick, mislead, or defraud people is illegal," (then-Chair Lina M. Khan)
  > "The FTC's enforcement actions make clear that there is no AI exemption from the laws on the books."
  > DoNotPay "failed to live up to its lofty claims" (context: claimed substitute for a human lawyer)
- Search snippet only (UNVERIFIED): FTC sued Air AI, Aug 2025, over deceptive earnings/refund claims: https://www.ftc.gov/news-events/news/press-releases/2025/08/ftc-sues-stop-air-ai-using-deceptive-claims-about-business-growth-earnings-potential-refund

## 6. California CCPA sale/share opt-out — VERIFIED (FAQ), statute UNVERIFIED
- Title: "Frequently Asked Questions (FAQs)"; Publisher: California Privacy Protection Agency; URL: https://cppa.ca.gov/faq.html ; no page date shown (rights section headed "As of January 1, 2023 ...").
  > "You may request businesses stop selling or sharing (for cross–context behavioral advertising) your personal information"
  > "Businesses cannot sell or share your personal information after they receive your request to opt–out of sale/sharing"
  > "Businesses must honor opt–out preference signals ("OOPS") that meet certain requirements"
  > "An opt–out preference signal is a simple way to opt–out of the sale or sharing of personal information."
- oag.ca.gov/privacy/ccpa: connection refused — UNVERIFIED. Civil Code 1798.120 text not fetched.
- Note: quotes were returned via WebFetch extraction (summariser), verbatim per tool but not cross-checked against raw HTML.

## Not checked / gaps
- ICO guidance (403). EUR-Lex (empty). FTC 2020/2023 blogs (404). Other US state laws not covered.
