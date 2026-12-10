# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (43 entries).

## Notes

- Microsoft renamed Microsoft 365 Copilot to Microsoft Copilot and Copilot Chat to Microsoft Copilot Chat; tiers are Chat (Basic), Microsoft 365 Copilot (Basic) and (Premium).
- HubSpot’s AI model training setting is on by default (HubSpot knowledge base); Zendesk may train its own models; Freshworks trains on consenting customers’ data. These are stated with attribution.
- Salesforce help pages could not be read; only billing bases (pricing page) are used. The Trailhead zero-retention statement is in sources but not stated on the page.
- Colorado SB26-189: only the repeal-and-re-enact and the 1 January 2027 developer documentation date are stated; deployer dates not confirmed.
- FTC pages came through a summarising fetch [WF]; the “no AI exemption” line is paraphrased, not quoted. The Rytr order was set aside on 22 Dec 2025 (not stated on the page).
- Slack plan-by-plan rows not used (table alignment unsure).
- No prices; billing bases only.

## Appendix A · Vendor facts

All rows fetched with curl and HTML stripped locally (raw text in aibiz/raw/<name>.txt) unless marked [WF] (WebFetch). No prices recorded. Page dates come from page metadata (ms.date, dateModified, updated_at, "Last updated", "Modified on") where present.

## 1. AI built into common business tools

### Microsoft (raw: ms_chat, ms_chatmanage, ms_licensing, ms_privacy, ms_manage)

| Vendor/Body | Fact | Verbatim quote | URL | Page date |
|---|---|---|---|---|
| Microsoft | RENAME: Microsoft 365 Copilot is now "Microsoft Copilot"; Microsoft 365 Copilot Chat is now "Microsoft Copilot Chat"; new URL copilot.cloud.microsoft | "Microsoft 365 Copilot is now named Microsoft Copilot, and Microsoft 365 Copilot Chat is now named Microsoft Copilot Chat." | https://learn.microsoft.com/en-us/copilot/manage | 2026-10-28 |
| Microsoft | Copilot Chat (Basic) is included with eligible Microsoft 365 licences; mainly web-grounded, org content only if the user supplies it | "Copilot Chat (Basic) is the standalone baseline experience included with eligible Microsoft 365 licenses. It provides a secure, enterprise-ready AI chat that primarily uses web data and has limited use of organizational content." | https://learn.microsoft.com/en-us/copilot/overview | 2026-12-10 |
| Microsoft | Three tiers now: Copilot Chat (Basic), Microsoft 365 Copilot (Basic) = in-app Copilot without add-on, Microsoft 365 Copilot (Premium) = add-on licence | "Microsoft 365 Copilot (Basic) refers to users without the Copilot add-on license, but who have access to Copilot capabilities inside apps (for example, Word or Excel). It doesn't include full chat integration." | https://learn.microsoft.com/en-us/copilot/overview | 2026-12-10 |
| Microsoft | Full Copilot needs E7 or an add-on to an eligible plan (per-user licence); Cowork/Code/Autopilot are usage-based billing | "Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government, and education Microsoft 365 subscription plans." / "full access to Copilot Cowork , Copilot Code and Autopilot via usage-based billing" | https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-licensing ; https://learn.microsoft.com/en-us/copilot/overview | 2026-12-04 ; 2026-12-10 |
| Microsoft | Agents in Copilot Chat: simple declarative agents included, others pay-as-you-go | "Declarative agents that are grounded in instructions and public websites are included with Copilot Chat. Access to custom or other agents is pay-as-you-go only." | https://learn.microsoft.com/en-us/copilot/overview | 2026-12-10 |
| Microsoft | Data use: not used to train foundation models | "Prompts, responses, and data accessed through Microsoft Graph aren't used to train foundation LLMs, including those used by Microsoft Copilot." | https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy | 2026-12-09 |
| Microsoft | Anthropic (Claude) models are subprocessors in some Microsoft 365 licensed experiences, not on for all users by default | "Anthropic subprocessors are available only in applicable Microsoft 365 licensed experiences and aren't available to all users by default." | https://learn.microsoft.com/en-us/copilot/overview | 2026-12-10 |

### Google Workspace (raw: g_included, g_privacy, g_onoff)

| Vendor/Body | Fact | Verbatim quote | URL | Page date |
|---|---|---|---|---|
| Google | Gemini features included in Business and Enterprise editions since Jan 2025; old Gemini add-ons retired | "In January 2025 we started adding new AI features designed to improve productivity and innovation in organizations with Google Workspace Business and Enterprise editions. Previously these features were included in Google Workspace with Gemini add-ons." | https://support.google.com/a/answer/15756885?hl=en | Last updated 2026-12-03 |
| Google | Retired add-ons (no longer for sale) | "the following add-ons are no longer available for purchase: Gemini Business–Legacy Gemini Enterprise–Legacy AI Meetings and Messaging AI Security" | https://support.google.com/a/answer/15756885?hl=en | Last updated 2026-12-03 |
| Google | Included features: Gemini side panel, Help me write, Take notes for me in Meet, Gemini app, Gemini Notebook, Gemini in AppSheet | "Gemini in the side panel of Gmail, Docs, Sheets, Slides, Drive, and Chat" ; "Use Gemini in AppSheet Solutions to add AI tasks in automations to extract and categorize information from images and documents." | https://support.google.com/a/answer/15756885?hl=en | Last updated 2026-12-03 |
| Google | RENAMES visible: "Gemini Notebook" (NotebookLM enhanced), "Gemini Enterprise - Business edition", "Standard Team plan in Gemini for business" (included for Business Starter/Standard/Plus as an Additional Google Service) | "Standard Team plan in Gemini for business at enterprise.gemini.google.com operates as an Additional Google Service for eligible commercial Business Starter, Business Standard, and Business Plus editions." | https://support.google.com/a/answer/15706919?hl=en | Last updated: December 7, 2026 |
| Google | Data use | "Your content is not human reviewed or otherwise used for Generative AI model training outside your domain without permission." | https://support.google.com/a/answer/15706919?hl=en | Last updated: December 7, 2026 |

### HubSpot (raw: hs_settings, hs_assistant, hs_agenthub, hs_credits)

| Vendor/Body | Fact | Verbatim quote | URL | Page date |
|---|---|---|---|---|
| HubSpot | Breeze Assistant does not use credits; agent runs may | "Breeze Assistant doesn't consume HubSpot Credits, but triggering an AI agent run with Breeze Assistant may cost HubSpot Credits." | https://knowledge.hubspot.com/ai/use-breeze-assistant | dateModified 2026-12-09 |
| HubSpot | Credits basis: usage-based features (Customer Agent, Prospecting Agent, Data Agent); included credits by highest tier; monthly reset | "HubSpot Credits are required for certain usage-based features, such as Customer Agent , Prospecting Agent , Data Agent , and Data Studio syncs." / "HubSpot Credits reset every month" | https://knowledge.hubspot.com/account-management/understand-breeze-intelligence-credits-and-billing | dateModified 2026-11-24 |
| HubSpot | Spend limits at account and feature level | "you can set credit spend limits for individual HubSpot tools that consume HubSpot Credits." | https://knowledge.hubspot.com/account-management/understand-breeze-intelligence-credits-and-billing | dateModified 2026-11-24 |
| HubSpot | NAMING: agents managed in "Agent Hub" (Agents > Agent Hub) | "Use Agent Hub to view all agents and agentic workflows running across your HubSpot account, including pre-built agents and custom agents." | https://knowledge.hubspot.com/ai/understand-breeze | dateModified 2026-11-16 |
| HubSpot | Admin: Super Admin toggles for generative AI and data access | "Super Admin permissions are required to manage AI settings." / "Turn off generative AI features and data access in your HubSpot account at any time by setting the corresponding toggles to O ff." | https://knowledge.hubspot.com/account-management/manage-your-ai-settings | dateModified 2026-09-08 |
| HubSpot | Data use: model training toggle is ON by default (opt-out) | "Configure the AI model training settings to control if HubSpot may use your account's customer data to train HubSpot AI models." / "Toggle the AI Model Training switch on or off. By default, this setting will be toggled on." | https://knowledge.hubspot.com/account-management/manage-your-ai-settings | dateModified 2026-09-08 |

### Salesforce (raw: sf_th2, sf_pricing)

| Vendor/Body | Fact | Verbatim quote | URL | Page date |
|---|---|---|---|---|
| Salesforce | Zero data retention with external LLM partners (Einstein Trust Layer) | "Our zero data retention policy means that no customer data including the prompt text and generated responses are stored outside of Salesforce." | https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/follow-the-response-journey | no page date (retrieved 2026-12-10) |
| Salesforce | Agentforce billing bases: Flex Credits, per conversation, or per-user licensing; add-ons and Max Edition for employee use | "Choose from consumption-based pricing, with Flex Credits or Conversations, or per-user licensing" / "Salesforce's Agentforce add-ons and Max Edition offer additional ways to purchase Agentforce for employee-facing use cases." | https://www.salesforce.com/agentforce/pricing/ | no page date (retrieved 2026-12-10) |

### Zendesk (raw: zd_copilot, zd_datause, zd_trust, zd_privacy)

| Vendor/Body | Fact | Verbatim quote | URL | Page date |
|---|---|---|---|---|
| Zendesk | Copilot is an add-on for Suite and Support Professional and above | "It's available as an add-on for Suite and Support Professional and above plans" | https://support.zendesk.com/hc/en-us/articles/5524125586330-About-Zendesk-Copilot | updated 2026-11-13 |
| Zendesk | What Copilot does | "Copilot adds AI tools for customer service, including intelligent triage, automated agent guidance, suggested replies and assignees, ticket and call summaries, writing assistance, and related-ticket suggestions." | https://support.zendesk.com/hc/en-us/articles/5524125586330-About-Zendesk-Copilot | updated 2026-11-13 |
| Zendesk | Third-party LLMs barred from training; ZDR | "Third-party LLM providers are contractually prohibited from using Service Data to train or improve their AI models or services. Zendesk's current LLM providers also apply zero data retention to Service Data they receive." | https://support.zendesk.com/hc/en-us/articles/5729714731290-Zendesk-AI-Data-Use-Information | updated 2026-12-01 |
| Zendesk | BUT Zendesk may use Service Data to train/fine-tune its own models | "This may involve using Service Data to develop or refine Zendesk's proprietary AI models or to fine-tune AI models controlled by Zendesk, including models that generate content." | https://support.zendesk.com/hc/en-us/articles/5729714731290-Zendesk-AI-Data-Use-Information | updated 2026-12-01 |
| Zendesk | Admin can turn off any Copilot feature | "Copilot AI features are grouped in a centralized AI hub and identified to admins, who have the ability to turn off any feature at their discretion." | https://support.zendesk.com/hc/en-us/articles/9196781863578-AI-Trust-at-Zendesk | updated 2026-10-13 |

### Freshworks Freddy AI (raw: fw_faq, fw_resid, fw_pricing)

| Vendor/Body | Fact | Verbatim quote | URL | Page date |
|---|---|---|---|---|
| Freshworks | Products: Freddy AI Agent, Freddy AI Copilot (add-on, per agent per month basis), Freddy AI Insights; AI Agent billed in sessions | "Freddy AI Agent (first 500 sessions included)" / "Freddy AI Copilot ... /agent/month" (price omitted) | https://www.freshworks.com/freshdesk/pricing/ | no page date (retrieved 2026-12-10) |
| Freshworks | Uses data from consenting customers to train its own Custom and Collaborative models | "Freddy AI uses customer data from consenting customers to train many of the AI models that power, personalize, and improve AI product feature performance." | https://freddyaisupport.freshworks.com/support/solutions/articles/50000011935-freddy-ai-data-and-safety-faqs | Modified on: Wed, 22 Jul, 2026 |
| Freshworks | No third-party training | "Freshworks does not use customer data to train third-party hosted generative models." | same as above | Modified on: Wed, 22 Jul, 2026 |
| Freshworks | Opt-out via admin console or email | "may do so by turning off these features in their admin console, or alternatively by contacting support@freshworks.com and indicate that you wish to opt out of All AI Training" | same as above | Modified on: Wed, 22 Jul, 2026 |
| Freshworks | Residency: local data centres by default with exceptions (IND, AUS, MEC processed in US for some features) | "By default, all data for Freddy AI Copilot features is processed and stored within your local data centers. However, for customers in India (IND) , Australia (AUS) , and the Middle East/Africa (MEC) , processing for certain features is conducted in the United States ." | https://freddyaisupport.freshworks.com/support/solutions/articles/50000012673-freddy-ai-data-processing-and-residency-framework | Modified on: Mon, 11 May, 2026 |

### Zoho Zia (raw: zoho_zia, zoho_workplace, zoho_news)

| Vendor/Body | Fact | Verbatim quote | URL | Page date |
|---|---|---|---|---|
| Zoho | Zia components: Zia Agents, Zia Chat, Zia Skills | "Zia Agents Purpose-built AI agents to support your specific business processes" | https://www.zoho.com/zia/ | no page date (retrieved 2026-12-10) |
| Zoho | Zia included in all paid Zoho Workplace plans | "Zia's AI features are included across all paid plans of Zoho Workplace at no additional cost." | https://www.zoho.com/workplace/ai.md | no page date (retrieved 2026-12-10) |
| Zoho | Data use (Workplace) | "Zoho doesn't sell, share, or use your data to train external AI models." | https://www.zoho.com/workplace/ai.md | no page date (retrieved 2026-12-10) |
| Zoho | BYOK: admins can connect third-party LLMs | "With BYOK, admins can connect GPT, Gemini, Claude, Cohere, and other LLMs to power Zia's features." | https://www.zoho.com/workplace/ai.md | no page date (retrieved 2026-12-10) |
| Zoho | Own LLM (Zia LLM) and Zia Agent Studio launched July 2025 | "announced the launch of a proprietary large language model, Zia LLM, ... a no-code agent builder, Zia Agent Studio" | https://www.zoho.com/news/zoho-takes-strides-in-ai-launches-proprietary-llm-and-asr-models-mcp-server-prebuilt-ai-agents-and-no-code-agent-builder.html | July 17, 2025 |

### Notion AI (raw: notion_sec, notion_inc, notion_pricing)

| Vendor/Body | Fact | Verbatim quote | URL | Page date |
|---|---|---|---|---|
| Notion | Plans: Free/Plus get a limited trial; Business gets per-seat AI credits; Enterprise custom | "Notion AI ... Standard Credits Limited Trial Limited Trial 1500 per seat/month Custom" (table row: Free, Plus, Business, Enterprise) | https://www.notion.com/pricing | no page date (retrieved 2026-12-10) |
| Notion | Not used to train by default | "By default, neither Notion nor our AI providers use your Customer Data to train any models." | https://www.notion.com/help/notion-ai-security-practices | updatedAt 2026-12-09 |
| Notion | Retention differs by plan | "Free, Plus, and Business : AI provider retains your data for 30 days or fewer, then deletes it." | https://www.notion.com/help/notion-ai-security-practices | updatedAt 2026-12-09 |
| Notion | Vendor incident (Fireworks AI): contractual ZDR not honoured; relevant caveat on vendor promises | "Fireworks provided us with a contractual commitment to zero data retention for our use of its platform. Unfortunately, during our investigation we learned that data was retained from the Fireworks endpoints that we used." | https://www.notion.com/help/security-incident-involving-a-third-party-ai-vendor | updatedAt 2026-12-10 |

### Slack (raw: slack_ai, slack_priv)

| Vendor/Body | Fact | Verbatim quote | URL | Page date |
|---|---|---|---|---|
| Slack | Availability depends on plan, role and admin restriction | "The AI features available to you depend on your Slack plan, your role (member or guest ), and whether your admins have restricted access ." | https://slack.com/help/articles/25076892548883 | no page date (retrieved 2026-12-10) |
| Slack | Plan table columns Pro / Business+ / Enterprise+: conversation summaries, huddle notes on all three; search answers, recaps on higher tiers only | "Feature availability by plan Feature Pro Business+ Enterprise+ Conversation summaries ✓ ✓ ✓" | https://slack.com/help/articles/25076892548883 | no page date (retrieved 2026-12-10) |
| Slack | No gen-AI training on customer data without opt-in | "Slack will not use Customer Data to train generative AI models unless Customer provides affirmative opt-in consent." | https://slack.com/trust/data-management/privacy-principles | no page date (retrieved 2026-12-10) |

## 2. Admin controls (turn off per user/group)

| Vendor/Body | Fact | Verbatim quote | URL | Page date |
|---|---|---|---|---|
| Microsoft | Block Copilot (Chat) scoped to users/groups via Integrated Apps | "Blocking Copilot through Integrated Apps is a tenant-wide control that you can scope to specific users or groups, including licensed users." | https://learn.microsoft.com/en-us/copilot/manage | 2026-10-28 |
| Microsoft | Admin center user-access settings for users/groups | "Choose which users or groups can access eligible preview features." | https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-page | 2026-10-31 |
| Microsoft | Edge group policy can disable Copilot Chat | "To disable Copilot Chat in Edge entirely" (listed group policy setting) | https://learn.microsoft.com/en-us/copilot/manage | 2026-10-28 |
| Google | Per-service Gemini control is Enterprise-only; Gemini app on/off for all | "You can manage access to Gemini features in Workspace services (Enterprise editions only)." / "You can turn access to the Gemini app (gemini.google.com) on or off. (Note: this has no effect on other AI features in Google Workspace services.)" | https://support.google.com/a/answer/15756885?hl=en | Last updated 2026-12-03 |
| Google | Admin controls who uses Gemini app | "As an administrator, you control who uses the Gemini app in your organization." | https://support.google.com/a/answer/14571493?hl=en | Last updated 2026-12-09 |

## 3. Embedding AI via APIs

| Vendor/Body | Fact | Verbatim quote | URL | Page date |
|---|---|---|---|---|
| OpenAI | API data not used for training unless opt-in | "As of March 1, 2023, data sent to the OpenAI API is not used to train or improve OpenAI models (unless you explicitly opt in to share data with us)." | https://platform.openai.com/docs/guides/your-data | no page date (retrieved 2026-12-10) |
| OpenAI | Business data (ChatGPT Business/Enterprise/API) not trained by default. RENAME: "ChatGPT Business" (was ChatGPT Team) | "By default, we do not use your business data for training our models." | https://openai.com/enterprise-privacy/ | Updated: January 8, 2026 |
| Anthropic | Commercial terms prohibit training on customer content | "Anthropic may not train models on Customer Content from Services." | https://www.anthropic.com/legal/commercial-terms | Effective Jun 17, 2025 |
| Anthropic | Privacy center: commercial products (incl. API) not used for training by default | "By default, we will not use your inputs or outputs from our commercial products (e.g. Claude for Work, Anthropic API, Claude Gov, etc.) to train our models." | https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training | August 18, 2026 |
| Microsoft Azure | RENAME: Azure OpenAI now documented as "Foundry Models sold by Azure in Microsoft Foundry"; prompts not available to OpenAI, not used to train | "are NOT available to OpenAI or other providers of Models sold by Azure." / "are NOT used to train any generative AI foundation models without your permission or instruction." | https://learn.microsoft.com/en-us/azure/ai-foundry/responsible-ai/openai/data-privacy | 2026-05-18 |

## 4. Rules

| Vendor/Body | Fact | Verbatim quote | URL | Page date |
|---|---|---|---|---|
| EU, Reg (EU) 2026/1744 (Digital Omnibus on AI), OJ L 24.7.2026, in force 3rd day after publication (27 Jul 2026) | Art 4 REPLACED: duty softened from "ensure ... sufficient level" to "take measures to support"; no guaranteed level | "1. Providers and deployers of AI systems shall take measures to support the development of AI literacy of their staff and other persons dealing with the operation and use of AI systems on their behalf, ... This obligation does not require providers or deployers to guarantee any specific level of AI literacy of any individual." | https://publications.europa.eu/resource/celex/32026R1744 (fetched with Accept: application/xhtml+xml) | 24.7.2026 |
| EU, Reg 2026/1744 | Commission/Member States must support SMEs, publish practical examples | "The Commission and the Member States shall support and facilitate the efforts of providers and deployers of AI systems, in particular SMEs, in fulfilling their obligation under paragraph 1" | same | 24.7.2026 |
| EU, Reg 2026/1744 | Entry into force | "This Regulation shall enter into force on the third day following that of its publication in the Official Journal of the European Union ." | same | 24.7.2026 |
| EU AI Act Art 50(1) (Reg 2024/1689) | Chatbot disclosure duty on providers; not amended by the omnibus | "Providers shall ensure that AI systems intended to interact directly with natural persons are designed and developed in such a way that the natural persons concerned are informed that they are interacting with an AI system, unless this is obvious from the point of view of a natural person who is reasonably well-informed, observant and circumspect" | https://publications.europa.eu/resource/celex/32024R1689 | 12.7.2024 (OJ) |
| EU AI Act Art 113 | Art 50 applies from the general date, 2 Aug 2026 | "It shall apply from 2 August 2026." | same | 12.7.2024 |
| EU, Reg 2026/1744 | Only change around Art 50: grace period to 2 Dec 2026 for Art 50(2) marking for systems already on market | "Providers of AI systems ... that have been placed on the market before 2 August 2026 shall take the necessary steps in order to comply with Article 50(2) by 2 December 2026." | https://publications.europa.eu/resource/celex/32026R1744 | 24.7.2026 |
| EU, Reg 2026/1744 | High-risk dates postponed: Annex III high-risk from 2 Dec 2027; Annex I from 2 Aug 2028 | "2 December 2027 as regards AI systems classified as high-risk pursuant to Article 6(2) and Annex III; and (ii) 2 August 2028 as regards AI systems classified as high-risk pursuant to Article 6(1) and Annex I" | same | 24.7.2026 |
| UK GDPR Art 22A | Definitions: solely automated = no meaningful human involvement; significant decision = legal or similarly significant effect. In force 5.2.2026 | "a decision is based solely on automated processing if there is no meaningful human involvement in the taking of the decision" / "F1 Ch. 3 Section 4A substituted for Art. 22 (19.6.2025 for specified purposes, 5.2.2026 in so far as not already in force) by Data (Use and Access) Act 2025 (c. 18) , ss. 80(1) ... S.I. 2026/82" | https://www.legislation.gov.uk/eur/2016/679/article/22A | no page date (retrieved 2026-12-10) |
| UK GDPR Art 22B | Restrictions only for special-category data (and Art 6(1)(ea) recognised legitimate interests) | "A significant decision based entirely or partly on processing described in Article 9(1) (processing of special categories of personal data) may not be taken based solely on automated processing, unless one of the following conditions is met." | https://www.legislation.gov.uk/eur/2016/679/article/22B | no page date (retrieved 2026-12-10) |
| UK GDPR Art 22C | Safeguards: information, representations, human intervention, contest | "(a) provide the data subject with information about decisions ... (b) enable the data subject to make representations about such decisions; (c) enable the data subject to obtain human intervention on the part of the controller in relation to such decisions; (d) enable the data subject to contest such decisions." | https://www.legislation.gov.uk/eur/2016/679/article/22C | no page date (retrieved 2026-12-10) |
| UK GDPR Art 22D | Secretary of State may define "meaningful human involvement" by regulations | "The Secretary of State may by regulations provide that, for the purposes of Article 22A(1)(a), there is, or is not, to be taken to be meaningful human involvement in the taking of a decision" | https://www.legislation.gov.uk/eur/2016/679/article/22D | no page date (retrieved 2026-12-10) |
| NYC DCWP, Local Law 144 of 2021 | Bias audit within 1 year, public results, notices; enforcement from 5 Jul 2023; notice 10 business days before use | "prohibits employers and employment agencies from using an automated employment decision tool unless the tool has been subject to a bias audit within one year of the use of the tool, information about the bias audit is publicly available, and certain notices have been provided to employees or job candidates." / "the Notice must be provided 10 business days prior to use of an AEDT" | https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page | no page date (retrieved 2026-12-10; footer © 2025) |
| Colorado SB25B-004 | Delayed SB 24-205 to 30 Jun 2026 | "The act extends the effective date of the requirements of Senate Bill 24-205 to June 30, 2026." | https://leg.colorado.gov/bills/sb25b-004 | no page date (retrieved 2026-12-10) |
| Colorado SB26-189 (signed 14 May 2026) | SB 24-205 REPEALED AND REENACTED as an automated decision-making technology (ADMT) law | "The act repeals and reenacts those provisions with new requirements regarding the use of automated decision-making technology in consequential decisions." | https://leg.colorado.gov/bills/sb26-189 | no page date (retrieved 2026-12-10); "Governor Signed" 05/14/2026 |
| Colorado SB26-189 | Developer documentation duties start 1 Jan 2027; AG rules on adverse-outcome disclosures by 1 Jan 2027; deployer point-of-interaction notice; 60-day cure before actions until 1 Jan 2030 | "starting January 1, 2027, to provide a deployer of a covered ADMT (deployer) with technical documentation" / "mandating that deployers provide clear and conspicuous notice to consumers at the point of interaction with a covered ADMT" | https://leg.colorado.gov/bills/sb26-189 | no page date (retrieved 2026-12-10) |

## 5. FTC

| Vendor/Body | Fact | Verbatim quote | URL | Page date |
|---|---|---|---|---|
| FTC [WF] | Operation AI Comply, no AI exemption from existing law | "Using AI tools to trick, mislead, or defraud people is illegal," ... "The FTC's enforcement actions make clear that there is no AI exemption from the laws on the books." | https://www.ftc.gov/news-events/news/press-releases/2024/09/ftc-announces-crackdown-deceptive-ai-claims-schemes | September 25, 2024 |
| FTC [WF] | Change: Rytr order (one of the five AI Comply cases) set aside | "On December 22, 2025, the FTC issued an order to reopen and set aside a 2024 final consent order involving Rytr LLC." | https://www.ftc.gov/legal-library/browse/cases-proceedings/232-3052-rytr-llc-matter | December 22, 2025 |

## NOT VERIFIED

- Salesforce help.salesforce.com and developer.salesforce.com docs (Agentforce data usage, Trust Layer) render via JavaScript; curl returned no content. The ZDR fact comes from Trailhead only. Not verified: current Agentforce edition requirements and any "not used for training" statement on help.salesforce.com.
- FTC pages block curl (404 from bot protection); both FTC rows fetched with WebFetch [WF].
- Colorado: the leg.colorado.gov page shows "Effective Date 05/14/2026" in the session-laws table (Ch. 131). I did not read the enrolled bill PDF, so I have not confirmed operative dates for the deployer duties (beyond the summary's 1 Jan 2027 developer and AG-rule dates). Status of the X.AI v. Weiser injunction (only seen in a search-result snippet of an SB26-189 fiscal note) is NOT verified.
- Microsoft: no single page states per-app Copilot on/off per user inside Word/Excel for Basic users. Only Integrated Apps blocking scoped to users/groups (Chat/app) is verified.
- Google: did not verify whether Business editions can scope Gemini app access by OU/group (the help text only says admins "control who uses the Gemini app").
- Slack: exact plan rows beyond conversation summaries (search answers, recaps, message explanations) are only partly captured in a stripped table; check the column alignment before quoting. No date on Slack pages.
- Zoho: no general Zoho-wide (CRM/Desk) AI data-use page verified; zoho.com/privacy/ai.html and zoho.com/crm/zia.html returned 404. Only the Workplace statement is verified.
- Freshworks freshworks.com/freddy-ai/ returned 404 (pricing page used instead).
- HubSpot: whether Breeze features need specific Hub tiers was not verified.
- Data residency for Microsoft Copilot / Google Gemini was not separately verified.
- No fetches were denied by the permission system.

