# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (34 entries).

## Notes

- Not stated (blocked or unverified): ICO guidance on service messages and identity checks (403), NCSC (404), the date the FTC click-to-cancel rule was vacated, Salesforce standard customer verification topic, Shopify delivery-notification carriers, Zendesk "new actions experience".
- Salesforce facts are from Trailhead (Salesforce’s own training site); help.salesforce.com articles did not surface and the developer blog returned 403.
- No vendor documents a built-in delivery-delay alert; the page describes proactive messages as something built, not a feature.
- The FCC SIM-change rule (47 CFR 64.2010) is cited only as an example of the standard regulators expect, not as a rule for all businesses.
- Intercom retired its Shopify Storefront MCP tools on 31 Aug 2026 (not used on the page).

## Appendix A · Vendor facts

Researched 10 Dec 2026. Quotes verbatim; UNVERIFIED = not read on primary page.

Method note: pages were read with a fetch tool that extracts text. Text in quotation marks below is the sentence as returned from the primary page. Lines marked "(paraphrase)" are the page's meaning in my words, not quotes, and must not be put in quote marks on the site. Spot-check any quote before publishing it as a quotation.

---

## 1. Zendesk

### 1a. Intelligent triage (classification)
- Page: "Automatically classifying tickets with intelligent triage – Zendesk help"
- URL: https://support.zendesk.com/hc/en-us/articles/4550640560538
- Date: No date shown
- Note: the article slug has been renamed several times (old slugs: "...detecting-customer-intent-sentiment-and-language", "...triaging-tickets-based-on-intent-language-and-sentiment"). Current title says "classifying".

Quotes:
- "Intelligent triage classifications are available on Suite and Support Professional plans and above."
- "Using them in workflows requires the Copilot add-on."
- Intelligent triage uses AI to "classify new customer support tickets by topic, sentiment, language, and entities". Standard fields are Topic (Intent), Sentiment and Language (paraphrase of field list).
- Language: "Approximately 150 languages."
- "Classifications are made based on a ticket's subject and the text of the first public comment."
- "Intelligent triage classifications are supported for tickets started with a public comment by either an agent or end user."
- Channels, email/async: "The Web form, Email, and Web service (API) channels are selected by default."
- Channels, messaging: "The Web Widget, WhatsApp, and Facebook Messenger channels are selected by default."
- Sentiment: "Can be updated on each end user reply if dynamic detection is configured."
- "Dynamic classification applies to only new tickets created after you turn this setting on."
- Language: "Isn't updated on each end user reply."
- Sentiment is "Calibrated for customer service contexts" (page notes a customer with a problem is not automatically rated negative - paraphrase).
- Not stated on current page: which languages intent/sentiment support; an industry requirement for intent. Older search snippets mentioned an industry requirement for intent predictions - UNVERIFIED (not on current page).

### 1b. Actions in AI agents
- Page: "About actions in AI agents – Zendesk help"
- URL: https://support.zendesk.com/hc/en-us/articles/10783053154202-About-actions-in-AI-agents
- Date: No date shown
- Plans listed: All Suites Team, Growth, Professional, Enterprise, Enterprise Plus; Support Team, Professional, Enterprise.

Quotes:
- Configured actions: "Actions that can be used to enrich the conversation experience, retrieve or send conversation details to your CRM platform"
- Action flows: "User-defined automated sequences of steps that perform actions in Zendesk and external systems"
- Custom actions: "Actions that allow you to update data outside of Zendesk using an API you specify."
- "Use custom actions to create API integrations."
- Limit: "the number of action flows you can create is limited" (no number given).
- No order/return examples and no authentication statements on this page.
- UNVERIFIED (search snippet only): API integrations built in the older "integration builder" are now superseded by custom actions; custom-action calls to Zendesk APIs count against Zendesk API rate limits; a "new actions experience" for customers who bought AI agents - Advanced on or after 10 March 2026.

### 1c. Generative procedures
- Page: "About generative procedures for AI agents – Zendesk help"
- URL: https://support.zendesk.com/hc/en-us/articles/10473649691418-About-generative-procedures-for-AI-agents
- Date: No publish date shown; page says the natural language editor applies "For AI agents created on or after December 9, 2026" (legacy builder for older agents).
- Plans listed: All Suites Team to Enterprise Plus; Support Team, Professional, Enterprise.

Quotes:
- "A generative procedure defines how your AI agent handles a specific customer support request."
- An agent can "perform actions in connected systems." (fragment)
- Procedure blocks can "escalate to a human or team" (fragment)
- "If all reasonable options are exhausted, the procedure may end early."
- (paraphrase) If an API integration fails, the agent follows the procedure's fallback when one exists; before running an integration it checks it has the required details.

- Page: "Creating generative procedures to shape flexible conversation flows for AI agents (Legacy procedure builder) – Zendesk help"
- URL: https://support.zendesk.com/hc/en-us/articles/8979864563610
- Date: No date shown (page says the natural language procedure editor was "introduced in December 2026")

Quotes:
- Ask question: "The AI agent asks the customer a question to collect required information."
- Collect parameter: "The AI agent saves a piece of information, called a parameter, into the conversation."
- Perform action: "The AI agent performs an action in your CRM system."
- Escalate: "The conversation is handed off to a human agent or team."
- "After escalation, the AI agent stops and the procedure ends."
- "Generative procedures don't currently support rich-text formatting, such as buttons or carousels."
- Examples on page: "looking up an order, checking shipping status, or updating an address." and asking for "an order number or email address".
- Identity: the Link to block can hand off to "a shared identity verification step" (fragment).

### 1d. Zendesk developer docs
- Page: "AI Agents | Zendesk Developer Docs"
- URL: https://developer.zendesk.com/documentation/ai-agents/
- Date: No date shown
- "Escalate conversations to human agents with full context or implement custom escalation logic using widget integrations"
- "Use webhooks to receive real-time event notifications and trigger backend actions"
- UNVERIFIED (search snippet only): "Get User" action surfaces a user's authentication state and authenticated email in AI agents - Advanced; email one-time passcode verification block for messaging AI agents (seen only on a third-party blog, eesel.ai).

### 1e. Zendesk CSAT (post-case follow-up)
- Page: "Customizing when your customer satisfaction (CSAT) survey is sent – Zendesk help"
- URL: https://support.zendesk.com/hc/en-us/articles/4408886194202
- Date: No date shown
- Plans listed: All Suites Growth, Professional, Enterprise, Enterprise Plus; Support Professional, Enterprise.
- Default send: "24 hours after the customer's ticket has been solved (not closed)."
- Mechanism: "a system automation specifically for customer satisfaction" (fragment). (paraphrase) You can edit the automation's delay, or remove it and use a trigger.
- Survey fatigue: "consider combining the "solved" email notification with the customer satisfaction survey."
- UNVERIFIED (search snippet only): for messaging channels the survey shows in the messaging interface immediately after the ticket is solved.

### 1f. Zendesk proactive (WhatsApp)
- Page: "Workflow: How to proactively contact users on WhatsApp channel – Zendesk help"
- URL: https://support.zendesk.com/hc/en-us/articles/9586188841626
- Date: No date shown
- Plan: "you need a Suite Professional or Enterprise plan."
- Your number lets you "receive and reply to messages within a 24-hour customer service window." (paraphrase) Messages outside that window need templates.
- "Templates are messages that Meta approves in advance."
- "Send templates directly with the Notification API."
- (paraphrase) Relay is a Zendesk Marketplace app for sending templates.

---

## 2. Intercom (Fin)

### 2a. Procedures and Data connectors
- Page: "Fin Procedures and Data connectors explained"
- URL: https://fin.ai/help/en/articles/13976198-fin-procedures-and-data-connectors-explained
- Date: November 9, 2026
- "Data connectors allow Fin to access information from your external systems to answer customer-specific questions."
- "Fin Procedures manage complex, multi-step processes and can combine multiple Data connectors with business logic."
- "Fin Procedures can combine multiple Data connectors (API calls) with your business logic."
- "Verify customers' identities through multiple authentication methods." (page examples: one-time password codes, security questions - paraphrase)
- "Escalates automatically if verification fails at any step."
- "Non-eligible cases are escalated for further review."
- Fin can "analyze images of damaged orders and issue a refund when needed." (fragment)

### 2b. Building Fin Procedures
- Page: "Building Fin Procedures | Intercom Help"
- URL: https://intercom.com/help/en/articles/13449439-building-fin-procedures
- Date: No date shown ("Updated this week")
- "Fin Procedures let you design clear, repeatable flows that guide Fin through handling complex queries."
- Loop in teammate step: "Pauses the procedure and asks a teammate to review, approve, or provide input before Fin continues."
- Used "At critical points that need a human decision, such as approving a refund or an account change."
- Fin's built-in escalation "always applies inside a procedure regardless of your guidance settings." (paraphrase) Fin escalates when a customer asks for a human, shows strong frustration or is stuck in a loop.
- Wait for reply can be set "from 5 minutes to 7 days."
- (paraphrase) Step types include Condition, Call data connector, Read/Update attribute, Handoff to team, Handoff to Ticket, Wait for Webhook.

### 2c. Data connector templates (Shopify, Stripe)
- Page: "Use Data connector templates | Intercom Help"
- URL: https://www.intercom.com/help/en/articles/9909996-use-data-connector-templates
- Date: No date shown ("Updated this week"). Note: same article ID was earlier titled "Use action templates (beta)" / "Use data connector templates (beta)".
- Shopify change templates include: Cancel Shopify Order, Update Shopify Order, Create Shopify Refund, Refund Shopify Shipping, Issue Shopify Gift Card (list as shown).
- Stripe change templates include: Change subscription plan, Pause subscription payments, Cancel subscription at period end, Cancel subscription now, Refund charge (full), Refund charge (partial).
- "Most of these templates tell Fin to explain exactly what will happen and wait for the customer to confirm before acting."
- For Shopify order, refund and cancellation templates (which lack a confirmation step): "Before Fin uses them, add one to the Data connector's description or to the Fin Procedure that uses it."
- "Turn on identity verification."
- "Without identity verification, Fin can't safely tell who it's talking to."
- (paraphrase) Fin returns a Shopify order only if it belongs to the verified customer or to "an email address the customer verified with a one-time code."
- "The Shopify, WooCommerce, and BigCommerce Data connector templates are available in US, EU, and AU workspaces."
- UNVERIFIED (search snippet only): Stripe connectors are US-hosted workspaces only; Stripe live use requires JWT or email OTP authentication.

### 2d. Data connector setup (security, timeouts)
- Page: "How to set up Data connectors | Intercom Help"
- URL: https://www.intercom.com/help/en/articles/9916497
- Date: No date shown ("Updated yesterday")
- The Security tab "controls whether customers must be authenticated before the Data connector can access or display their data."
- "Every Data connector call waits up to 3 seconds to connect and up to 30 seconds for a response."
- "API responses larger than 5 MB are rejected."
- "When the Data connector is set live, Fin uses real customer data for live conversations."
- "Fin cannot query custom attributes or event data for answers."

### 2e. MCP connectors
- Page: "Add MCP connectors for popular apps or custom MCPs | Intercom Help"
- URL: https://www.intercom.com/help/en/articles/11461635
- Date: No date shown ("Updated this week")
- "The Shopify Storefront MCP tools were retired on August 31, 2026."
- "Connections to third-party MCP servers are authenticated using OAuth 2.0."
- "Fin can only process one connector call per turn."
- "Any data that is returned to Fin from a tool response may be shared with the customer."

### 2f. Fin CSAT
- Page: "Analyze and report on Fin AI Agent CSAT"
- URL: https://www.intercom.com/help/en/articles/8368157-fin-ai-agent-csat
- Date: July 21, 2026
- Survey shows when: "A customer replies with a positive feedback"; "A customer needs to be handed over to a teammate"; "A customer goes inactive".
- Score: "Percentage of positive (😀 or 🤩) conversation ratings for Fin AI Agent out of all conversation ratings."
- (paraphrase) Configured in Automation > Workflows; add a CSAT step after an escalation step to survey after handoff; "Teammate has replied" condition keeps AI-only conversations out.
- (paraphrase) Not available over Instagram, Facebook or SMS.
- UNVERIFIED (search snippet only): Intercom "CX Score" (AI-generated 1-5 rating without asking the customer) - closed beta article 10495092.

### 2g. Outbound WhatsApp (proactive)
- Page: "Outbound WhatsApp messages | Intercom Help"
- URL: https://www.intercom.com/help/en/articles/8632040-outbound-whatsapp-messages
- Date: No date shown ("Updated over a week ago")
- Plan: available on current plans; "If you're on a legacy plan, you'll need the WhatsApp add-on to access this feature."
- Use: "send one-off campaigns, trigger messages based on events, or include WhatsApp in multi-step Series."
- "WhatsApp only allows sending pre-approved business initiated message templates."
- "Outbound WhatsApp message templates don't currently support rich media such as images or videos."
- "Numbers must be in E.164 format."

---

## 3. Salesforce (Agentforce)

help.salesforce.com articles did not surface; developer blog returned HTTP 403. Sources below are Trailhead (Salesforce's own training site). Note: Trailhead now says "subagents" where older docs said "topics".

### 3a. Standard service subagents and actions
- Page: "Understanding Agentforce Use Cases for Service"
- URL: https://trailhead.salesforce.com/content/learn/modules/agentforce-service-agent-quick-look/explore-use-cases-for-agentforce-for-service
- Date: No date shown
- (list as shown) Order Inquiries/Delivery Issues actions: "Get Order by Order Number," "Identify Customer by Email," "Cancel Order," "Get Delivery Time Slots," "Finalize New Delivery Time."
- Case Management actions: "Create a Case Record," "Get Cases for Contact," "Get Case by Case Number," "Update Customer Contact Record."
- Account Management actions: "Get Customer Details," "Reset Password."
- Escalation: "If the customer asks to speak to a live agent at any time, escalate the conversation."
- "An action can't function without being linked to a subagent, and a subagent is ineffective without associated actions."

### 3b. Returns and cancellations
- Page: "Enhance Service Efficiency with AI Agents" (heading "Improve Service with AI Agents")
- URL: https://trailhead.salesforce.com/content/learn/modules/improved-service-commerce-and-service-cloud/improve-returns-with-ai-agents
- Date: No date shown
- "AI agents can perform simple or complex returns, from finding the order to creating return merchandise authorizations."
- "AI agents can cancel orders at any point in the fulfillment cycle."
- "Guardrails can be created to limit certain cancellations or refer the case to a service rep" (page examples: orders above a dollar amount or at a certain fulfillment stage - paraphrase)
- (paraphrase) Agent can hand the case to a rep with a summary, customer details and suggested next steps.

### 3c. Customer verification
- Page: "Learn About Authentication for Subagents and Actions"
- URL: https://trailhead.salesforce.com/content/learn/projects/deploy-agent-authentication/learn-about-authentication-for-topics-and-actions
- Date: No date shown
- "Private actions are actions that require verifying a user's identity in a messaging session"
- "The agent can only access actions in the Order Issues and Refunds subagent once the customer is verified."
- (paraphrase) Example uses a one-time verification code sent to the customer's email.
- UNVERIFIED (Salesforce developer blog 403; search snippet only): standard "Service Customer Verification" topic with "Send Email with Verification Code" and "Verify Customer" actions; a Verified variable gates other topics.
- Einstein case classification: not researched (no doc loaded).

---

## 4. Gorgias

- Page: "AI Agent Actions: make changes to Shopify orders"
- URL: https://helpcenter.gorgias.com/en-US/ai-agent-action-cancel-an-order-in-shopify-757792 (old docs.gorgias.com URL redirects here)
- Date: Updated November 25, 2026
- Requirements: Admin or Lead permissions and an existing Shopify connection (no plan named).
- Cancel: (paraphrase) AI Agent checks the order is unfulfilled, cancels it and restocks; shopper gets "a refund for the full amount paid, including any duties and import taxes."
- Edit address: AI Agent checks the order is unfulfilled, then "asks the shopper to confirm their updated shipping address" before updating Shopify.
- Remove item: "removes and restocks the item(s) in Shopify." (fragment)
- Replace item: (paraphrase) if the new total is higher, the ticket goes to your team. AI Agent "can only replace a single item from a shopper's order."
- Reship: "The shopper is not charged any additional amounts."
- Guardrail example: "`Order Date` is `less than 2 hours ago`"
- "The cancellation does not get passed along to other 3rd-party logistics (3PL) or order fulfillment apps."
- AI Agent "currently cannot determine whether the shopper's new, updated address may result in adjusted charges."
- Partial refunds: AI Agent "refunds the item and shipping amounts but not duties and import taxes."

---

## 5. Freshdesk / Freshworks (Freddy AI Agent)

### 5a. Workflows for AI Agents
- Page: "Workflows for AI Agents in Freshdesk : Freshdesk Support"
- URL: https://support.freshdesk.com/support/solutions/articles/50000011733-workflows-for-ai-agents
- Date: Modified on: Fri, 6 Nov, 2026
- "Workflows let you automate how your AI Agent responds, collects information, and takes action—without writing code."
- "Every workflow is built from six types of modular blocks." (Trigger, Collect info, Condition path, API action, Custom response, Agent handoff)
- "For high-impact actions, enable Ask for confirmation under Advanced preferences."
- "The Agent handoff block transfers the conversation to a live human agent."
- (paraphrase) Section "Verify identity before sharing sensitive information": collect an order ID and a user identifier and cross-check both against your backend. No OTP mentioned.

### 5b. API actions library
- Page: "Connect to external systems using API actions"
- URL: https://support.freshdesk.com/support/solutions/articles/50000011661
- Date: Modified on: Mon, 29 Jun, 2026
- Requirement: "Your account must be on Freshdesk Omni or have AI Agent Studio enabled"
- "The API Actions library is your central place to define, reuse, and manage integrations with external systems."
- "Select the authentication method: API Key, Bearer Token, Basic Auth, or OAuth 2.0."
- "Test requests use real values and may affect your external system depending on the endpoint."
- "confirmation blocks are skipped for email agents." (fragment)
- (paraphrase) Page example: a customer wants to cancel an order and get a refund; a fetch-order action feeds an initiate-refund action.
- UNVERIFIED (marketing/third-party snippet only): prebuilt Skills Library with Shopify "Cancel Order" skill.

---

## 6. HubSpot (Customer Agent)

### 6a. Actions
- Page: "Set up customer agent actions"
- URL: https://knowledge.hubspot.com/customer-agent/set-up-actions-for-the-customer-agent
- Date: Last updated: October 30, 2026
- Requirements: Professional or Enterprise across listed Hubs; HubSpot Credits required.
- "Actions are tasks that customer agent can perform using your external apps."
- Agent can "check an order status or send a password reset email." (fragment)
- Match email: "customer agent verifies that the visitor's email matches the email on their HubSpot contact record"
- Verify email: "customer agent sends a verification link to the visitor and only performs the action after they click the link."
- "You can set up to 20 customer agent actions."
- (paraphrase) Actions touching sensitive account information should send secure links or instructions and "should not make those changes directly within a conversation."

### 6b. Handoff
- Page: "Set up and customize customer agent's handoff process"
- URL: https://knowledge.hubspot.com/customer-agent/set-up-and-customize-the-customer-agents-handoff-process
- Date: Last updated: October 26, 2026
- Options: "Live handoff to a human agent", "Async handoff to a human agent", "Don't handoff to anyone"
- "By default, customer agent hands off the conversation to a human when it can't answer the question" (also when a visitor asks for a human or the agent is paused - paraphrase)
- "In the Instructions field, enter guidelines that define when customer agent should hand off to a human agent." (page examples include Cancellation or Refund)
- Ticket property "Customer Agent ticket status": Pending, Awaiting Human Assignment, Handed off.
- Workflow template: "Reassign Tickets for Customer Agent Handoff"

---

## 7. Shopify

### 7a. Editing orders
- Page: "Considerations for editing orders"
- URL: https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/considerations
- Date: No date shown
- "You can edit unfulfilled items in an order, but you can't remove fulfilled items or adjust their quantity."
- "If your fulfillment services don't work with order edits, then editing an item can cause missed or incomplete orders."
- "You can't edit orders that were paid for using Shop Pay Installments."
- "Orders that have local delivery as the delivery method can't be edited."
- "If an order is in Pending payment status, then you might be unable to edit order items and discounts."
- Parent page "Editing orders" (https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders, no date): "You can edit orders after they're placed to make adjustments before fulfillment."

### 7b. Canceling orders
- Page: "Canceling orders"
- URL: https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders
- Date: No date shown
- "After an order is partially fulfilled, you can't cancel it."
- Refund choices: "A full refund is issued to your customer's original payment method." / "A full refund is issued to your customer as store credit." / "A refund isn't issued to your customer when you cancel the order."
- "The Restock inventory option is selected by default, which returns the canceled items to your inventory."
- "The Send a notification to the customer option is selected by default."
- "To ensure accurate refund calculations, you can only cancel up to 250 orders at one time."
- Developer changelog (2018, from search only - UNVERIFIED): fulfilled and partially fulfilled orders can no longer be canceled via the Order API resource.

### 7c. Shopify Flow
- Page: "Shopify Flow"
- URL: https://help.shopify.com/en/manual/shopify-flow
- Date: No date shown
- "Shopify Flow is an ecommerce automation platform"
- "Shopify Flow is a free app available on the Basic, Grow, Advanced, and Plus plans."
- (paraphrase) Send HTTP Request action limited to Grow, Advanced and Plus; workflows are built from triggers, conditions and actions.
- "Stores are given different usage limits in Shopify Flow"
- No customer-service trigger examples on this page.

### 7d. Shipping notifications
- Page: "Changes to shipping delivery notifications - Shopify Changelog"
- URL: https://changelog.shopify.com/posts/changes-to-shipping-delivery-notifications
- Date: September 16, 2019 (old)
- (paraphrase) "Shipment out for delivery" and "Shipment delivered" customer emails can be turned off in admin; notifications show tracking number and carrier when available.
- UNVERIFIED: which carriers trigger automatic delivery notifications (only community posts found). Shopify help "Store notifications" page did not list shipping notification types.

---

## 8. Not found / blocked
- Salesforce developer blog (customer verification): HTTP 403.
- help.salesforce.com Agentforce articles: not surfaced in search.
- Einstein Case Classification: not researched.
- No vendor doc found that describes a built-in "delivery delay" proactive notification; proactive messaging is documented only as channel capability (WhatsApp templates in Zendesk and Intercom, Shopify shipping emails).


## Appendix B · Rules

# AI customer service automation: rules (researched 10 Dec 2026)

Method: each quote below was read on the primary page on 10 Dec 2026 using a fetch tool that returns extracts. Quotes are exact text segments. Where a clause was long, it is quoted in consecutive segments joined with "..." or given as separate fragments. VERIFIED = read on the primary page. UNVERIFIED = blocked or seen only in search snippets. Do not quote UNVERIFIED items as quotes.

---

## 1. Automated decision-making: UK GDPR Articles 22A-22D and EU GDPR Article 22

### 1a. UK GDPR Articles 22A-22D (inserted by Data (Use and Access) Act 2025, s.80) - VERIFIED
- Title: Data (Use and Access) Act 2025, section 80 "Automated decision-making"
- Publisher: legislation.gov.uk (The National Archives)
- URL: https://www.legislation.gov.uk/ukpga/2025/18/section/80
- Date shown: in force at Royal Assent (19 June 2025) for specified purposes (s.142(1)(2)(h)); the rest in force **5 February 2026** under S.I. 2026/82, reg. 2(j) (subject to reg. 5). The page lists versions dated 19/06/2025 and 05/02/2026. No outstanding effects shown.

Article 22A(1):
> "For the purposes of Articles 22B and 22C—"
> (a) "a decision is based solely on automated processing if there is no meaningful human involvement in the taking of the decision, and"
> (b) "a decision is a significant decision, in relation to a data subject, if—"
> (i) "it produces a legal effect for the data subject, or"
> (ii) "it has a similarly significant effect for the data subject."

Article 22A(2):
> "When considering whether there is meaningful human involvement in the taking of a decision, a person must consider, among other things, the extent to which the decision is reached by means of profiling."

Article 22B (restrictions; opening words only):
> (1) "A significant decision based entirely or partly on processing described in Article 9(1)" [special category data] ... may not be taken based solely on automated processing unless a condition is met (fragment; the rest of the sentence was not captured verbatim).
> (2) "The first condition is that the decision is based entirely on processing of personal data to which the data subject has given explicit consent."
> (4) "A significant decision may not be taken based solely on automated processing if the processing of personal data carried out by, or on behalf of, the decision-maker for the purposes of the decision" ... [is carried out entirely or partly in reliance on Article 6(1)(ea), recognised legitimate interests - paraphrase].

Article 22C(1):
> "Where a significant decision taken by or on behalf of a controller in relation to a data subject is—"
> (a) "based entirely or partly on personal data, and"
> (b) "based solely on automated processing,"
> "the controller must ensure that safeguards for the data subject's rights, freedoms and legitimate interests are in place which comply with paragraph 2 and any regulations under Article 22D(3)."

Article 22C(2):
> "The safeguards must consist of or include measures which—"
> (a) "provide the data subject with information about decisions described in paragraph 1 taken in relation to the data subject;"
> (b) "enable the data subject to make representations about such decisions;"
> (c) "enable the data subject to obtain human intervention on the part of the controller in relation to such decisions;"
> (d) "enable the data subject to contest such decisions."

Article 22D(1):
> "The Secretary of State may by regulations provide that, for the purposes of Article 22A(1)(a), there is, or is not, to be taken to be meaningful human involvement in the taking of a decision in cases described in the regulations."

Page note for writers: in the UK, solely automated significant decisions are now generally permitted (outside special category data / recognised legitimate interests) **if** the 22C safeguards exist. A refund refusal or account closure made by AI with no meaningful human involvement can be a "significant decision".

### 1b. EU GDPR Article 22 - VERIFIED (via legislation.gov.uk "as adopted" EU text; EUR-Lex returned empty content to the fetch tool)
- Title: Regulation (EU) 2016/679, Article 22 "Automated individual decision-making, including profiling" (original version as adopted)
- Publisher: legislation.gov.uk (shows the original EU version; page notes EUR-Lex publishes the EU version)
- URL: https://www.legislation.gov.uk/eur/2016/679/article/22/adopted
- Date shown: original adopted text, no changes applied (Regulation dated 27 April 2016)

Article 22(1):
> "The data subject shall have the right not to be subject to a decision based solely on automated processing, including profiling, which produces legal effects concerning him or her or similarly significantly affects him or her."

Article 22(2):
> "Paragraph 1 shall not apply if the decision:"
> (a) "is necessary for entering into, or performance of, a contract between the data subject and a data controller;"
> (b) "is authorised by Union or Member State law to which the controller is subject and which also lays down suitable measures to safeguard the data subject's rights and freedoms and legitimate interests; or"
> (c) "is based on the data subject's explicit consent."

Article 22(3):
> "In the cases referred to in points (a) and (c) of paragraph 2, the data controller shall implement suitable measures to safeguard the data subject's rights and freedoms and legitimate interests, at least the right to obtain human intervention on the part of the controller, to express his or her point of view and to contest the decision."

Caution: EUR-Lex itself did not load (empty response, twice). For an EU-hosted citation, link https://eur-lex.europa.eu/eli/reg/2016/679/oj but the wording above is the adopted EU text.

---

## 2. EU AI Act Article 50(1) and application date - VERIFIED

### Article 50(1)
- Title: AI Act, Article 50 "Transparency obligations for providers and deployers of certain AI systems"
- Publisher: European Commission, AI Act Service Desk
- URL: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50
- Date shown: text based on the EUR-Lex consolidated version "as at 27 July 2026". Article 50(1) is NOT marked NEW or AMENDED (only paragraph 7 carries an amendment flag).

> "Providers shall ensure that AI systems intended to interact directly with natural persons are designed and developed in such a way that the natural persons concerned are informed that they are interacting with an AI system, unless this is obvious from the point of view of a natural person who is reasonably well-informed, observant and circumspect, taking into account the circumstances and the context of use. This obligation shall not apply to AI systems authorised by law to detect, prevent, investigate or prosecute criminal offences, subject to appropriate safeguards for the rights and freedoms of third parties, unless those systems are available for the public to report a criminal offence."

(Assembled from consecutive verbatim segments returned by the tool.)

### Article 113 (as amended by the Digital Omnibus on AI)
- URL: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113
- Date shown: consolidated as at 27 July 2026

> "This Regulation shall enter into force on the twentieth day following that of its publication in the Official Journal of the European Union."
> "It shall apply from 2 August 2026."
> (a) [AMENDED] "Chapters I and II shall apply from 2 February 2025," [with Article 5(1a) and (1b) from "2 December 2026"]
> (b) [AMENDED] "Chapter III Section 4, Chapter V, Chapter VII and Chapter XII and Article 78 shall apply from 2 August 2025."
> (c)(i) [AMENDED] "2 December 2027 as regards AI systems classified as high-risk pursuant to Article 6(2) and Annex III"
> (c)(ii) "2 August 2028 as regards AI systems classified as high-risk pursuant to Article 6(1) and Annex I"
> (d) [NEW] "Articles 102 to 110 shall apply from 27 July 2026."

Reading: Article 50 (Chapter IV) is not listed as an exception, so it falls under the general date: **applies from 2 August 2026** (already in application on 10 Dec 2026). Article 113 does not name Article 50 expressly - say "applies from 2 August 2026 (the AI Act's general application date)", not "Article 113 says Article 50 applies...". The high-risk Annex III date moved to 2 December 2027 (not 2 August 2026).

---

## 3. CFPB "Chatbots in consumer finance" - VERIFIED
- Title: Chatbots in consumer finance (Issue Spotlight)
- Publisher: Consumer Financial Protection Bureau
- URL: https://www.consumerfinance.gov/data-research/research-reports/chatbots-in-consumer-finance/chatbots-in-consumer-finance/
- Date shown: JUN 06, 2023 (page still live on 10 Dec 2026)

Quotes (fragments, verbatim):
> "These “doom loops” are often caused when a customer’s issue falls outside the chatbot’s limited capabilities"
> "lead them in continuous loops of repetitive, unhelpful jargon or legalese"
> "without an offramp to a human customer service representative"
> "Consumers may also find offramps to human customer service support further blocked through unreasonable waits."
> Consumer complaint quoted in report: "I am being sent in an endless loop with no way out."
> Consumer complaint quoted in report: "the virtual assistant kept sending me in circles"
> "chatbots must comply with all applicable federal consumer financial laws"
> "Financial institutions have an obligation to keep personally identifiable information safe,"
> "Deficient chatbots that prevent access to live, human support can lead to law violations"
> "risks upsetting their customers and causing them substantial harm"

Note: this is a research report (issue spotlight), not a rule. Describe it as CFPB research/observations, not binding guidance.

---

## 4. Identity verification before account changes / social engineering

### 4a. FCC CPNI and SIM-change authentication rule, 47 CFR 64.2010 - VERIFIED (via Cornell LII; eCFR redirected to a bot-check page)
- Title: 47 CFR § 64.2010 - Safeguards on the disclosure of customer proprietary network information
- Publisher: Legal Information Institute (Cornell) reproducing the CFR
- URL: https://www.law.cornell.edu/cfr/text/47/64.2010
- Date shown: none recorded

> (a) carriers "must take reasonable measures to discover and protect against attempts to gain unauthorized access to CPNI."
> (a) carriers must "properly authenticate a customer prior to disclosing CPNI" [on customer-initiated telephone contact, online access or in-store visit]
> (h) providers "shall only effectuate SIM change requests in accordance with this section."
> (h)(1) providers must "use secure methods to authenticate a customer" that are "reasonably designed to confirm the customer's identity before executing a SIM change request."
> (h)(3) before effectuating a SIM change, providers must "provide immediate notification to the customer" [that the request was made]

Paraphrase (not a quote): (h)(1) says methods may not rely on readily available biographical information, account information, recent payment information or call detail information (except where otherwise permitted). Scope: US telecoms carriers only - use as an example of the standard, not as a rule for all businesses.

### 4b. CISA "Avoiding Social Engineering and Phishing Attacks" - VERIFIED (archived)
- Publisher: Cybersecurity and Infrastructure Security Agency (US)
- URL: https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks
- Date shown: Released February 01, 2021; marked as archived content

> "In a social engineering attack, an attacker uses human interaction (social skills) to obtain or compromise information about an organization or its computer systems."
> "try to verify his or her identity directly with the company."
> "try to verify it by contacting the company directly."

### 4c. UK ICO / NCSC - UNVERIFIED
- ICO pages returned HTTP 403 to the fetch tool. NCSC URL tried (top-tips ... malicious-sms-and-calls) returned 404. No UK quote captured; do not quote ICO/NCSC on identity verification.

---

## 5. Refund and cancellation timing duties

### 5a. Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013, reg 34 - VERIFIED
- Publisher: legislation.gov.uk
- URL: https://www.legislation.gov.uk/uksi/2013/3134/regulation/34
- Date shown: up to date with changes known to be in force on or before 08 December 2026; versions 13/06/2014 and 01/10/2015.

> (1) "The trader must reimburse all payments, other than payments for delivery, received from the consumer" [subject to para (10)]
> (4) reimbursement must be made "without undue delay" [and no later than the time in (5) or (6)]
> (5) [goods, trader not offering to collect] "the end of 14 days after" [the trader receives the goods back or, if earlier, the consumer supplies evidence of having sent them back]
> (6) [otherwise] "the end of 14 days after the day on which the trader is informed" [of the consumer's decision to withdraw/cancel]
> (7) "The trader must make the reimbursement using the same means of payment as the consumer used for the initial transaction" [unless the consumer has expressly agreed otherwise]
> (8) "The trader must not impose any fee on the consumer in respect of the reimbursement."

(Bracketed text is paraphrase.) Note: reg 34(1) excludes delivery charges only beyond the cheapest standard delivery - full rule is in reg 34(2)-(3); not quoted here.

### 5b. Consumer Rights Act 2015, s.20 - VERIFIED
- Publisher: legislation.gov.uk
- URL: https://www.legislation.gov.uk/ukpga/2015/15/section/20
- Date shown: in force 1 October 2015 (S.I. 2015/1630); up to date with changes known to be in force on or before 6 December 2026. Pending changes affect subsections (12) and (37) only.

> (15) a refund "must be given without undue delay, and in any event within 14 days beginning with the day on which the trader agrees" [that the consumer is entitled to a refund]
> (16) "the trader must give the refund using the same means of payment as the consumer used" [unless the consumer expressly agrees otherwise]
> (17) "The trader must not impose any fee on the consumer in respect of the refund."

Note the different clocks: CRA s.20 = 14 days from when the trader **agrees** the consumer is entitled; CCRs reg 34 = 14 days from goods back/evidence of return, or from being informed of cancellation.

### 5c. FTC Mail, Internet, or Telephone Order Merchandise Rule (16 CFR Part 435) - VERIFIED (rule text via Cornell LII; eCFR redirected to bot-check)
- Rule text URL: https://www.law.cornell.edu/cfr/text/16/435.2
> (a)(1) default shipping period where none stated: "within thirty (30) days after receipt of a properly completed order from the buyer"
> (b)(1) where the seller cannot ship on time it must offer "clearly and conspicuously and without prior demand, an option either to consent to a delay in shipping" [or to cancel and get a prompt refund; offer within a reasonable time after learning of the delay and no later than the original deadline - paraphrase]
> (c) it is unfair or deceptive "To fail to deem an order cancelled and to make a prompt refund to the buyer whenever:" [e.g., buyer cancels before shipment; seller misses deadline without a delay option - paraphrase]

- FTC business guide: "Business Guide to the FTC's Mail, Internet, or Telephone Order Merchandise Rule"
- URL: https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule
- Date shown: September 2011; edited January 2025 (civil penalty amounts)
> "you must have a reasonable basis for stating or implying that you can ship within a certain time."
> "you must seek the customer's consent to the delayed shipment."
> "you must, without being asked, promptly refund all the money the customer paid you for the unshipped merchandise."
> "you must refund the correct amount within seven working days after the order is cancelled."
> [if you are the creditor:] "within one billing cycle after the order is cancelled."

### 5d. FTC "Click to cancel" / Negative Option Rule status - VERIFIED in part
- FTC press release: "FTC Seeks Public Comment in Response to Advance Notice of Proposed Rulemaking Regarding Negative Option Marketing Practices"
- URL: https://www.ftc.gov/news-events/news/press-releases/2026/03/ftc-seeks-public-comment-response-advance-notice-proposed-rulemaking-regarding-negative-option
- Date shown: March 11, 2026
> "The Federal Trade Commission announced today that it is seeking public comment on an Advance Notice of Proposed Rulemaking"
> "The ANPRM asks the public: to weigh in on the current Rule; whether proposed amendments are needed; and about potential regulatory alternatives to address deceptive or unfair negative option practices."
> The release refers to "the vacated 2024 Rule". Comments accepted "for 30 days" after Federal Register publication.

Status facts:
- Eighth Circuit vacated the 2024 amended rule on **8 July 2025** - UNVERIFIED on a primary page in this session (stated in law-firm sources and, per search snippet, in the ANPRM text; the FTC press release itself does not give the date). Check https://www.federalregister.gov/documents/2026/03/13/2026-04952/rule-concerning-the-use-of-prenotification-negative-option-plans before printing the date.
- ANPRM published in Federal Register 13 March 2026 (91 FR 12318), comments due 13 April 2026 - UNVERIFIED (search snippet only).
- No proposed or final replacement rule found as of 10 Dec 2026 (search coverage only to spring 2026 - UNVERIFIED that none exists). ROSCA and FTC Act s.5 enforcement continues (law-firm sources; not quoted).
- Safe page wording: "The FTC's 2024 click-to-cancel rule was vacated by a federal appeals court in July 2025; in March 2026 the FTC restarted the rulemaking with an advance notice. Cancellation flows remain subject to ROSCA and state auto-renewal laws."

---

## 6. Service messages vs marketing (proactive notifications, survey emails)

### 6a. PECR reg 22 - VERIFIED
- Title: Privacy and Electronic Communications (EC Directive) Regulations 2003, reg 22
- Publisher: legislation.gov.uk
- URL: https://www.legislation.gov.uk/uksi/2003/2426/regulation/22
- Date shown: no "up to date" date shown; latest amendment effective 5 February 2026 (Data (Use and Access) Act 2025 added para (3A), charity soft opt-in).

> (1) "This regulation applies to the transmission of unsolicited communications by means of electronic mail to individual subscribers."
> (2) "Except in the circumstances referred to in paragraph (3) or (3A), a person shall neither transmit, nor instigate the transmission of, unsolicited communications for the purposes of direct marketing by means of electronic mail unless the recipient of the electronic mail has previously notified the sender..." [that they consent]
> (3)(a) "that person has obtained the contact details of the recipient of that electronic mail in the course of the sale or negotiations for the sale of a product or service to that recipient;"
> (3)(b) "the direct marketing is in respect of that person's similar products and services only; and"
> (3)(c) "the recipient has been given a simple means of refusing..." [free of charge] "the use of his contact details for the purposes of such direct marketing"
> (4) "A subscriber shall not permit his line to be used in contravention of paragraph (2)."

### 6b. Definition of "direct marketing" (Data Protection Act 2018 s.122(5), used for PECR) - VERIFIED
- URL: https://www.legislation.gov.uk/ukpga/2018/12/section/122
> "“direct marketing” means the communication (by whatever means) of advertising or marketing material which is directed to particular individuals;"

### 6c. ICO guidance on "service messages" and surveys - UNVERIFIED
- ICO guidance pages (electronic mail marketing; "What is direct marketing?") returned HTTP 403. No ICO quote captured. General position (paraphrase, not to be quoted): ICO treats neutral service/administrative messages as not direct marketing, but messages that promote products, or surveys used to promote, are marketing. Verify manually on ico.org.uk before stating ICO's view.

### 6d. CAN-SPAM "transactional or relationship" messages - VERIFIED
- Title: CAN-SPAM Act: A Compliance Guide for Business
- Publisher: Federal Trade Commission
- URL: https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business
- Date shown: August 2023; edited January 2024 (inflation-adjusted penalty maximums)

The primary purpose is transactional or relationship if it "consists only of content that:"
> 1. "Facilitates, completes, or confirms a commercial transaction that the recipient already has agreed to;"
> 2. "gives warranty, recall, safety, or security information about a product or service the recipient bought;"
> 3. "notifies the recipient about a change in the terms or features of a membership, subscription, account, loan or other ongoing commercial relationship;"
> 4. "provides information about an employment relationship or employee benefits; or"
> 5. "delivers goods or services as part of a transaction that the recipient already has agreed to."

(Item 3 on the page continues: "notifies the recipient of a change in their standing with respect to that ongoing commercial relationship; or provides regular, periodic account balance information to the recipient;")

> Such a message "may not contain false or misleading routing information," but "is otherwise exempt from most provisions of the CAN-SPAM Act."
> Mixed messages: "If a recipient reasonably interpreting the subject line would likely conclude that the message contains an advertisement or promotion for a commercial product or service or if the message's transactional or relationship content does not appear mainly at the beginning of the message, the primary purpose of the message is commercial."

---

## 7. NIST AI 600-1 (Generative AI Profile) - VERIFIED
- Title: Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1)
- Publisher: National Institute of Standards and Technology
- URL: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- Date shown: July 2024

> "Confabulation: The production of confidently stated but erroneous or false content (known colloquially as “hallucinations” or “fabrications”) by which users may be misled or deceived."
> "Human-AI Configuration: Arrangements of or interactions between a human and an AI system which can result in the human inappropriately anthropomorphizing GAI systems or experiencing algorithmic aversion, automation bias, over-reliance, or emotional entanglement with GAI systems."

---

## Dates to get right
- UK GDPR Arts 22A-22D: in force **5 February 2026** (S.I. 2026/82); s.80 partly from Royal Assent 19 June 2025.
- PECR reg 22 charity soft opt-in (3A): effective 5 February 2026.
- EU AI Act Art 50: applies from **2 August 2026** (general date; Art 113 as amended, consolidated 27 July 2026). Annex III high-risk now 2 December 2027.
- CFPB chatbot spotlight: 6 June 2023.
- FTC click-to-cancel: vacated 8 July 2025 (UNVERIFIED on primary page); ANPRM press release 11 March 2026 (VERIFIED).
- CRA s.20 / CCRs reg 34: 14-day refund deadlines (different start points).
- FTC Mail Order Rule: 30-day default ship; refund within 7 working days (1 billing cycle if seller is creditor).
