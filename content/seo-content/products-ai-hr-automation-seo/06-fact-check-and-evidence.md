# 06 · Fact check and evidence

All third-party facts on the page were checked on primary pages on 10 December 2026. Verbatim quotes, URLs and dates are in the appendices. Sources shown on the page: content/products/sources.ts (32 entries).

## Corrections and changes found

- EU AI Act: Regulation (EU) 2026/1744 (Digital Omnibus on AI, OJ 24 July 2026, in force 27 July 2026) moved Annex III high-risk obligations to 2 December 2027 and replaced Article 4 with "take measures to support the development of AI literacy". Checked in the Official Journal text.
- UK subject access: Article 12A (in force 5 February 2026) and Article 15(1A) (retrospective to 1 January 2024). The legislation.gov.uk URL for Article 12A needs a trailing dot.
- Article 50(1) binds providers, not deployers; the page says we label assistants as a design choice.
- EEOC AI technical-assistance pages return 404; the page says they are no longer on the website (no removal year stated).
- Workday's employee AI is now presented as Sana; Microsoft ESS has a newer declarative-agent version "rolling out in waves".

## Deliberately not used

ServiceNow HR Service Delivery and Now Assist (site blocked); NLRB Stericycle standard (site unreachable); California Labor Code 1198.5 and 226(b) (leginfo blocked); EU GDPR omnibus (not adopted as far as found); Workday Assistant status; BambooHR package for e-signatures; Personio training statement; every statistic in 02.

---

# Appendix A · Vendor research notes

Checked 10 Dec 2026. Fetched with curl unless marked [WF]. Raw text: C:/Users/pc/AppData/Local/Temp/claude/s/451142287310/scratchpad/hr/raw/<name>.txt
Dates are the page's own ms.date / updated / dateModified metadata; "undated" means the page shows none (accessed 10 Dec 2026). No prices recorded.

## 1. Microsoft: Employee Self-Service (ESS) agent, Copilot permissions, oversharing controls

| Vendor | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| Microsoft | ESS has two versions. The newer one is a set of declarative agents inside M365 Copilot | "Employee Self-Service declarative agents bring HR and IT self-service directly into Microsoft 365 Copilot. They provides prebuilt Copilot declarative agent templates that organizations can configure and extend to help employees find trusted information and complete supported tasks through connected enterprise systems." | https://learn.microsoft.com/en-us/copilot/microsoft-365/employee-self-service/declarative-agent-overview | ms.date 2026-10-20 (updated 2026-11-03) |
| Microsoft | Availability (not plain GA) | "Access to Employee Self-Service declarative agents is rolling out in waves. Work with your Microsoft account team to determine availability for your organization." | same | same |
| Microsoft | Knowledge sources | "SharePoint: Organizational HR and IT knowledge." / "ServiceNow knowledge: ServiceNow knowledge base articles made available through the Microsoft 365 Copilot Graph connector." | same | same |
| Microsoft | Workday and ServiceNow scenarios | "Workday: Supported HR self-service workflows." / "ServiceNow HRSD and ITSM: Supported ServiceNow actions, including getting, creating, and updating cases, without requiring the Power Automate flows used in the Employee Self-Service custom engine agents." | same | same |
| Microsoft | HR starter | "HR agent starter: Helps employees quickly find answers and get guidance for common HR needs. Employees can look up policies, understand their benefits, and find relevant HR resources." | same | same |
| Microsoft | Licensing basis | "With a Microsoft 365 Copilot license: Employee self-service agent usage is included in the license when the agent uses the authenticated employee's identity. Fair usage limits and exclusions apply." / "Without a Microsoft 365 Copilot license: Employee self-service agent usage consumes Copilot Credits." | same | same |
| Microsoft | Licensing for makers | "A Microsoft 365 Copilot license includes access to Copilot Studio to extend Microsoft 365 Copilot with agents." | same | same |
| Microsoft | Older version: Custom Engine Agent (Copilot Studio). SAP SuccessFactors is named only here | "The agent ships with a few solution accelerators to integrate with external systems like Workday, ServiceNow, and SAP SuccessFactors." | https://learn.microsoft.com/en-us/copilot/microsoft-365/employee-self-service/overview | ms.date 2026-03-16 (updated 2026-11-11) |
| Microsoft | The Custom Engine Agent page points to the newer version | "This documentation applies to the Employee Self-Service Custom Engine Agent. If you're deploying the latest Employee Self-Service experience, see Employee Self-Service Declarative Agents." | same | same |
| Microsoft | HR tasks and escalation (Custom Engine Agent) | "The Employee Self-Service Custom Engine Agent enables users to execute tasks such as querying HR policies, initiating IT support tickets, and updating personal information through conversational interfaces. All interactions are logged for auditability." / "...enforces boundaries by escalating complex or sensitive requests (such as legal or personnel decisions) to HR specialists." | same | same |
| Microsoft | Copilot surfaces only data the user can view | "Microsoft Copilot only surfaces organizational data to which individual users have at least view permissions." | https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy (title: "Data, Privacy, and Security for Microsoft Copilot") | ms.date 2026-12-09 |
| Microsoft | Graph connector data follows permissions | "Data from Graph connectors can be returned in Microsoft Copilot responses if the user has permission to access that information." | same | same |
| Microsoft | Oversharing guidance | "This deployment blueprint outlines the essential steps for establishing a secure and governed foundation for Copilot by remediating oversharing, implementing reliable guardrails, and fulfilling AI-related regulatory obligations..." | https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-e5-guide | ms.date 2026-11-11 |
| Microsoft | Restricted Content Discovery | "Restricted Content Discovery helps you limit discovery of content from specific SharePoint sites, including recently interacted files, in organization-wide search results and Microsoft Copilot responses while those reviews are taking place." / "Restricted Content Discovery doesn't change existing permissions." | https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery | ms.date 2026-10-11 |
| Microsoft | SharePoint Advanced Management | "SharePoint Advanced Management (SAM) provides administrative governance controls for SharePoint and OneDrive that help organizations: Manage content sprawl; Manage the content lifecycle; and Prevent oversharing." | https://learn.microsoft.com/en-us/sharepoint/advanced-management | ms.date 2026-10-28 |
| Microsoft | Data access governance reports | "The reports let you discover sites that contain potentially overshared or sensitive content." | https://learn.microsoft.com/en-us/sharepoint/data-access-governance-reports | ms.date 2026-07-09 |

Naming note: Microsoft Learn pages now say "Microsoft Copilot" in titles and in "Applies to: Microsoft Copilot" (for example, the privacy page title). The ESS declarative-agent page still says "Microsoft 365 Copilot" and "Microsoft 365 Copilot license". These pages do not explain the change in wording, so I could not confirm a formal product rename.

## 2. Microsoft Teams Approvals

| Vendor | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| Microsoft | What Approvals is | "Approvals in Microsoft Teams is a way to streamline all of your requests and processes with your team or partners." | https://support.microsoft.com/en-us/office/what-is-approvals-a9a01c95-e0bf-4d20-9ada-f7be3fc283d3 | 24 Nov 2026 |
| Microsoft | Templates | "Approval from template - With templates in Approvals, you and your team can create and send approval requests. Use preset fields for templates like discount requests or expense reports - all in Microsoft Teams." | same | same |
| Microsoft | Storage and access | "All approvals are stored in Microsoft Dataverse, where only people on the approval and a tenant admin can access them." | same | same |
| Microsoft | Power Automate workflow approvals | "When you create an approval through Power Automate, it'll appear in your list of approvals in the app." | same | same |
| Microsoft | E-signature needs a third-party provider licence | "To use the Approvals app e-signature feature, you need a license for the specific e-signature provider that you want to use." | https://learn.microsoft.com/en-us/microsoftteams/approval-admin | ms.date 2026-04-14 |
| Microsoft | Where e-signature data is stored | "E-signature approvals created from the Approvals app are stored in the selected provider's cloud environment." | same | same |
| Microsoft | Template licence | "License for Microsoft Forms is required for users to set up new approval templates." | same | same |

## 3. ServiceNow HR Service Delivery
Nothing verified. curl failed on www.servicenow.com (exit 56, connection reset). WebFetch returned 403 for the HRSD product page and for the Now Assist for HR data sheet PDF. The servicenow.com/docs pages are rendered by JavaScript and returned only "Loading application...". Search results were community posts, which are not primary sources. See the NOT VERIFIED list.

The only ServiceNow HRSD fact that is verified comes from Microsoft's ESS page in section 1: ESS supports "getting, creating, and updating cases" in ServiceNow HRSD.

## 4. Workday (rename: Sana / Sana Concierge)

| Vendor | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| Workday | Self-Service Agent | "Self-Service Agent is a conversational AI capability that helps employees and managers get HR answers, find relevant information, and complete common self-service tasks. It understands who the user is and tailors responses based on Workday data, role, permissions, and context." | https://www.workday.com/en-us/ai-agents/sana/self-service.html | undated |
| Workday | Sana is the experience; Self-Service Agent is one capability | "Sana is Workday's agentic AI experience. ... Self-Service Agent is one of the Workday-built capabilities Sana can use to help employees and managers resolve HR questions and complete self-service tasks." | same | undated |
| Workday | Policy answers | "Retrieve and summarize policy information so employees can get clear guidance without searching across multiple systems." | same | undated |
| Workday | Billing basis | "Workday Flex Credits is a pay-as-you-go pricing model that gives you immediate access to AI agents and platform innovations." | same | undated |
| Workday | Skills: letters and support requests | "Enables employees to use Self-Service Agent to take actions related to their workforce lifecycle by updating personal data and requesting reference letters." / "Facilitates the action of submitting support requests..." | https://doc.workday.com/admin-guide/en-us/workday-ai/agents/workday-built-agents/self-service-agent/self-service-agent-skills.html | lastModified 2026-10-30 |
| Workday | Case management (Workday Help) vs Sana Concierge | "Workday Help is a leading HR Case management system that helps assign, classify, and track cases resolved by humans. Sana Concierge adds the AI layer to resolve cases proactively via self service..." | https://www.workday.com/en-us/artificial-intelligence/ai-agents/hr-service.html | undated |
| Workday | Handoff | "Hand off complex cases to specialists with fully prepared history, context, and recommended next steps included." | same | undated |

The Workday doc.workday.com skills page was publicly fetchable, not behind a login.

## 5. Personio and HiBob

| Vendor | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| Personio | Answers follow each user's permissions | "Personio Assistant provides data based on each user's permissions. Attribute-level permissions control this access." | https://support.personio.de/hc/en-us/articles/26008003067165-Manage-Personio-Assistant | 2026-10-15 |
| Personio | Third-party content (Confluence, SharePoint) | "Administrators can connect Personio Assistant to approved third-party applications like Confluence or Microsoft Sharepoint. These connections help Personio Assistant answer employee questions using content in those tools." | same | same |
| Personio | Per-role access is in beta | "You can activate Personio Assistant for specific employee roles (this feature is currently in beta)..." | same | same |
| HiBob | Bob Companion for employees | "Find HR answers, understand company policies, check and request time off, and get help with everyday tasks inside Bob." | https://www.hibob.com/platform/core/ai/companion/ | dateModified 2026-11-05 |
| HiBob | Permissions | "Bob Companion can access the information a user is already authorized to view in Bob. It respects your existing role-based permissions and can only surface data the user is permitted to access." | same | same |
| HiBob | Training | "HiBob and its AI providers never use customer data to train AI models." | same | same |

The Personio product page (personio.com/product/assistant) returned 429 to both curl and WebFetch.

## 6. BambooHR

| Vendor | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| BambooHR | What Ask BambooHR answers | "Ask BambooHR can handle routine HR questions about company policies, benefits, time off, employee records, and more..." | https://www.bamboohr.com/platform/hr-data-and-reporting/ask-bamboohr | undated |
| BambooHR | Sources and permissions | "Ask BambooHR pulls answers from your HRIS data, including employee records, org charts, benefits enrollment, company policies, and any uploaded documents." / "Ask BambooHR follows strict security protocols and role-based permissions, ensuring employees only access authorized information." | same | undated |
| BambooHR | Packages | "Core customers get access to HRIS questions, and Pro customers can also get answers from the hand-selected company documents they have uploaded to the Files tab." | https://www.bamboohr.com/product-updates/ask-bamboohr-ai-assistant | undated |
| BambooHR | Policy and handbook answers need Pro | "With BambooHR Pro, Ask BambooHR can go deeper to answer questions about your policies, handbooks, benefits, and more." | https://www.bamboohr.com/pricing/ | undated |
| BambooHR | E-signatures and templates are listed features | The plan comparison under "Hiring & Onboarding" lists "Email & Offer Letter Templates", "New Hire Packet", "E-Signatures". | same | undated |

## 7. Rippling

| Vendor | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| Rippling | Employee-facing answers | "Employees can see personalized pay, benefits, and policy explanations—without pinging HR." | https://www.rippling.com/ai | undated |
| Rippling | Permissions and approval | "Rippling AI runs on your existing permissions, so employees never see data they shouldn't." / "Before it takes action, it gets your approval..." | same | undated |

## 8. Slack

| Vendor | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| Slack | Workflow Builder | "Workflow Builder helps you automate everyday tasks and processes in Slack." | https://slack.com/help/articles/360035692513-Guide-to-Slack-Workflow-Builder | undated |
| Slack | Forms via buttons | "Once clicked, a button could show a form, or allow someone to claim a request in a channel monitored by a bigger team." | https://slack.com/help/articles/17542172840595-Build-a-workflow--Create-a-workflow-in-Slack | undated |
| Slack | Buttons can pause a workflow (this is how approval-style steps work) | "...buttons allow the workflow to "pause" the flow of steps until the button is clicked." | same | undated |
| Slack | AI answers are limited to what the user can access | "AI-generated responses only include information available to you (like messages and other content from public channels, and any private channels and direct messages you belong to)." | https://slack.com/help/articles/25076892548883-Guide-to-AI-features-in-Slack | undated |
| Slack | Slackbot is now the AI agent; features depend on plan | "...starting a conversation with Slackbot, your personal AI agent." / "The AI features available to you depend on your Slack plan, your role (member or guest), and whether your admins have restricted access." / "Customers on the Free and Pro plans may have access to Slackbot through a limited preview." | same | undated |

## 9. Jira Service Management and Freshservice

| Vendor | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| Atlassian | HR templates | "Spin up your HR service desk in minutes with out-of-the-box templates. Use AI to set up request intake forms." | https://www.atlassian.com/software/jira/service-management/hr | dateModified 2026-12-07 |
| Atlassian | Packaging change | "Jira Service Management is now included as an app in Service Collection" | same | same |
| Freshworks | HR lifecycle workflows | "Streamline onboarding, offboarding, and transitions with structured workflows that coordinate tasks, automate document generation, signing, approvals, and storage." | https://www.freshworks.com/freshservice/business-teams/hr/ | dateModified 2026-07-16 |
| Freshworks | HR case management | "Manage employee requests with structured case management, clear SLAs, and built-in guidance like agent checklists..." | same | same |

## 10. Google: Gems and NotebookLM (now "Gemini Notebook")

| Vendor | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| Google | Shared Gems expose their files and instructions | "Any Gem instructions and files that you have uploaded to the Gem can be viewed by any user with access to the Gem." / "If you have uploaded files to a Gem, don't share the Gem with anyone who you don't want to view the files." | https://support.google.com/gemini/answer/16504957?hl=en | undated |
| Google | Shared notebooks expose their sources | "A viewer has read-only access to all the source documents and notes you shared with them in the shared notebook." | https://support.google.com/notebooklm/answer/16206563?hl=en | undated |
| Google | Chat View does not restrict access | "Chat View hides these materials for a focused experience, but it does not completely revoke a viewer's underlying access to the notebook contents." | same | undated |

Rename: the NotebookLM help page is now titled "Create a notebook in Gemini Notebook - Gemini Notebook Help", and its text uses "Gemini Notebook".

## 11. OpenAI and Anthropic: business data and model training

| Vendor | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| OpenAI | Business plans are not used for training by default | "By default, we do not use data from ChatGPT Enterprise, ChatGPT Business, ChatGPT Edu, ChatGPT for Healthcare, ChatGPT for Teachers, or our API platform—including inputs or outputs—for training or improving our models." | https://openai.com/business-data/ | undated |
| OpenAI | Enterprise privacy page | "By default, we do not use your business data for training our models." | https://openai.com/enterprise-privacy/ | Updated 8 Jan 2026 |
| OpenAI | Connected apps | "ChatGPT respects your organization's existing permissions... By default, we do not train our models on any data accessed from apps." | same | same |
| Anthropic | Commercial products not used for training by default | "By default, we will not use your inputs or outputs from our commercial products (e.g. Claude for Work, Anthropic API, Claude Gov, etc.) to train our models." | https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training (the privacy.anthropic.com URL redirects here) | dateModified 2026-08-18 |
| Anthropic | Commercial Terms | "Anthropic may not train models on Customer Content from Services." | https://www.anthropic.com/legal/commercial-terms | Effective 17 Jun 2025 |
| Anthropic | Feedback exception | "If you explicitly report feedback or bugs to us (e.g. via our thumbs up/down feedback button), or otherwise choose to allow us to use your data, then we may use your chats and coding sessions to train our models." | privacy.claude.com (as above) | 2026-08-18 |

## NOT VERIFIED
- ServiceNow HRSD: case management, Employee Center, and Now Assist for HR (case summarization). servicenow.com returned 403 or a connection reset, and docs are rendered by JavaScript. Not quoted.
- ESS GA status: Microsoft says only "rolling out in waves". The pages read do not state GA or preview.
- ESS declarative agents and SAP SuccessFactors: SuccessFactors is named only for the older Custom Engine Agent.
- Workday Assistant: whether it is renamed or retired in favour of Sana is not stated on any fetched page. A workday.com Workday Assistant URL returned 404. "Agent System of Record" was not checked.
- Personio product page (personio.com/product/assistant): HTTP 429. Personio's statement on training data was not verified.
- BambooHR: which package includes E-Signatures (the plan-table checkmarks did not render as text). help.bamboohr.com is rendered by JavaScript.
- Slack: a dedicated "approval" step in Workflow Builder; Agentforce in Slack for HR.
- Rippling: plan or packaging for Rippling AI.
- Google Gems and NotebookLM: Workspace (business) data-use terms were not fetched.
- Teams Approvals e-sign support article (create-and-manage-e-sign-requests): both guessed URLs returned 404. The e-sign facts come from the Teams admin doc.

# Appendix B · Rules research notes

Raw downloads: C:/Users/pc/AppData/Local/Temp/claude/s/451142287310/scratchpad/hr/raw/ (*.html / *.txt / *.pdf). All fetched with curl unless marked [WF]; nothing below relies on a WebFetch summary.

## 1. Subject access (EU GDPR, UK GDPR)
| Topic | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| EU GDPR Art 15(1) | Right of access | "The data subject shall have the right to obtain from the controller confirmation as to whether or not personal data concerning him or her are being processed, and, where that is the case, access to the personal data and the following information:" | https://publications.europa.eu/resource/celex/32016R0679 | OJ L 119, 4.5.2016 (original text) |
| EU GDPR Art 15(3) | Copy | "The controller shall provide a copy of the personal data undergoing processing. For any further copies requested by the data subject, the controller may charge a reasonable fee based on administrative costs." | same | same |
| EU GDPR Art 12(3) | 1 month, +2 months | "...without undue delay and in any event within one month of receipt of the request. That period may be extended by two further months where necessary, taking into account the complexity and number of the requests. The controller shall inform the data subject of any such extension within one month of receipt of the request, together with the reasons for the delay." | same | same |
| UK GDPR Art 12(3) (amended) | Deadline now points to Art 12A | "...without undue delay and in any event [before the end of the applicable time period (see Article 12A)]." Amendment note: "Words in Art. 12(3) substituted (5.2.2026) by Data (Use and Access) Act 2025 (c. 18), ss. 76(2)(a)(i), 142(1); S.I. 2026/82, reg. 2(h)" | https://www.legislation.gov.uk/eur/2016/679/article/12 | revised text, accessed 10.12.2026 |
| UK GDPR Art 12A(1),(3) | 1 month from "relevant time", extend by 2 months | "In Article 12, "the applicable time period" means the period of one month beginning with the relevant time, subject to paragraph 3." / "The controller may, by giving notice to the data subject, extend the applicable time period by two further months where that is necessary by reason of— (a) the complexity of requests made by the data subject, or (b) the number of such requests." | https://www.legislation.gov.uk/eur/2016/679/article/12A. (note trailing dot in the URL) | in force 5.2.2026 |
| UK GDPR Art 12A(2) | "Relevant time" = latest of receipt / ID info / fee | "(a) when the controller receives the request in question; (b) when the controller receives the information (if any) requested in connection with a request under Article 12(6); (c) when the fee (if any) charged in connection with the request under Article 12(5) is paid." | same | same |
| UK GDPR Art 12A(5) | "Stop the clock" for clarification | "Where the controller reasonably requires further information in order to identify the information or processing activities to which a request under Article 15 relates— (a) the controller may ask the data subject to provide the further information, and (b) the period beginning with the day on which the controller makes the request and ending with the day on which the controller receives the information does not count towards— (i) the applicable time period, or (ii) the period described in paragraph 4(a)." | same | same |
| UK GDPR Art 12A(6) | Example | "An example of a case in which a controller may reasonably require further information is where the controller processes a large amount of information concerning the data subject." | same | same |
| UK GDPR Art 12A commencement | In force 5 Feb 2026 | "Art. 12A inserted (5.2.2026) by Data (Use and Access) Act 2025 (c. 18), ss. 76(3), 142(1); S.I. 2026/82, reg. 2(h) (with reg. 4)" | same | same |
| UK GDPR Art 15(1A) | Reasonable and proportionate search | "Under paragraph 1, the data subject is only entitled to such confirmation, personal data and other information as the controller is able to provide based on a reasonable and proportionate search for the personal data and other information described in that paragraph." | https://www.legislation.gov.uk/eur/2016/679/article/15 | accessed 10.12.2026 |
| UK GDPR Art 15(1A) commencement | Retrospective | "Art. 15(1A) inserted (retrospective to 1.1.2024) by Data (Use and Access) Act 2025 (c. 18), ss. 78(1)(a)(5), 142(2)(b)" | same | same |
| UK GDPR Art 15(1)(ea) | New: complaint to controller | "(ea) the right to make a complaint to the controller under section 164A of the 2018 Act;" - "inserted (19.6.2026) ... S.I. 2026/82, reg. 3(b)" | same | same |
| UK regulator name | Art 12(4)/15(1)(f) now say "Commission" | "Word in Art. 15(1)(f) substituted (30.9.2026) by The Data (Use and Access) Act 2025 (Consequential Amendments and Transitional Provision) Regulations 2026 (S.I. 2026/386) ... S.I. 2026/1015, reg. 2(c)"; text now reads "make a complaint to the [Commission] under section 165 of the 2018 Act" | same | same |

## 2-3. EU AI Act (Reg (EU) 2024/1689) and Digital Omnibus on AI (Reg (EU) 2026/1744)
| Topic | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Annex III point 4 | Employment high-risk (NOT amended by the Omnibus) | "4. Employment, workers' management and access to self-employment: (a) AI systems intended to be used for the recruitment or selection of natural persons, in particular to place targeted job advertisements, to analyse and filter job applications, and to evaluate candidates; (b) AI systems intended to be used to make decisions affecting terms of work-related relationships, the promotion or termination of work-related contractual relationships, to allocate tasks based on individual behaviour or personal traits or characteristics or to monitor and evaluate the performance and behaviour of persons in such relationships." | https://publications.europa.eu/resource/celex/32024R1689 | OJ L, 12.7.2024 |
| Art 26(7) | Inform workers before use | "Before putting into service or using a high-risk AI system at the workplace, deployers who are employers shall inform workers' representatives and the affected workers that they will be subject to the use of the high-risk AI system. This information shall be provided, where applicable, in accordance with the rules and procedures laid down in Union and national law and practice on information of workers and their representatives." | same | same |
| Art 50(1) | Chatbot disclosure. NOTE: obligation is on PROVIDERS (design), not deployers | "Providers shall ensure that AI systems intended to interact directly with natural persons are designed and developed in such a way that the natural persons concerned are informed that they are interacting with an AI system, unless this is obvious from the point of view of a natural person who is reasonably well-informed, observant and circumspect, taking into account the circumstances and the context of use." | same | Omnibus amended only Art 50(7) |
| Art 113 (original) | Dates | "It shall apply from 2 August 2026." "(a) Chapters I and II shall apply from 2 February 2025; (b) Chapter III Section 4, Chapter V, Chapter VII and Chapter XII and Article 78 shall apply from 2 August 2025, with the exception of Article 101; (c) Article 6(1) and the corresponding obligations in this Regulation shall apply from 2 August 2027." | same | same |
| Digital Omnibus on AI: status | ADOPTED and in force | Title: "REGULATION (EU) 2026/1744 OF THE EUROPEAN PARLIAMENT AND OF THE COUNCIL of 8 July 2026 amending Regulations (EU) 2024/1689, (EU) 2018/1139 and (EU) 2023/1230 as regards the simplification of the implementation of harmonised rules on artificial intelligence (Digital Omnibus on AI)"; OJ L series 2026/1744, 24.7.2026; "This Regulation shall enter into force on the third day following that of its publication" (= 27 July 2026); footnote: "Position of the European Parliament of 16 June 2026 ... and decision of the Council of 29 June 2026." | https://publications.europa.eu/resource/celex/32026R1744 | OJ 24.7.2026 |
| Art 113 as amended | High-risk delayed: Annex III -> 2 Dec 2027 | "(c) Chapter III, Sections 1, 2, and 3, with the exception of Article 6(5), shall apply from: (i) 2 December 2027 as regards AI systems classified as high-risk pursuant to Article 6(2) and Annex III; and (ii) 2 August 2028 as regards AI systems classified as high-risk pursuant to Article 6(1) and Annex I;" (Art 26 is in Ch. III Section 3, so Art 26(7) applies to Annex III systems from 2 Dec 2027.) Also new "(d) Articles 102 to 110 shall apply from 27 July 2026." | same | same |
| Art 4 AI literacy (original) | | "Providers and deployers of AI systems shall take measures to ensure, to their best extent, a sufficient level of AI literacy of their staff and other persons dealing with the operation and use of AI systems on their behalf, taking into account their technical knowledge, experience, education and training and the context the AI systems are to be used in, and considering the persons or groups of persons on whom the AI systems are to be used." | 32024R1689 | applied 2.2.2025 |
| Art 4 AI literacy (REPLACED by 2026/1744) | Softened to "support the development" | "1. Providers and deployers of AI systems shall take measures to support the development of AI literacy of their staff and other persons dealing with the operation and use of AI systems on their behalf, taking into account ... This obligation does not require providers or deployers to guarantee any specific level of AI literacy of any individual. 2. The Commission and the Member States shall support and facilitate the efforts of providers and deployers of AI systems, in particular SMEs, in fulfilling their obligation under paragraph 1 ..." | 32026R1744 | in force 27.7.2026 |

## 4, 9. UK employment and accuracy
| Topic | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| ERA 1996 s.1(1) | Written statement to every worker | "Where [a worker] begins employment with an employer, the employer shall give to [the worker] a written statement of particulars of employment." | https://www.legislation.gov.uk/ukpga/1996/18/section/1 | "up to date with all changes known to be in force on or before 07 December 2026" |
| ERA 1996 s.1(2) | Day one, single document (subject to s.2(2)-(4)) | "Subject to sections 2(2) to (4)— (a) the particulars required by subsections (3) and (4) must be included in a single document; and (b) the statement must be given not later than the beginning of the employment." (substituted 6.4.2020 by S.I. 2018/1378) | same | same |
| UK GDPR Art 5(1)(d) | Accuracy | "accurate and, where necessary, kept up to date; every reasonable step must be taken to ensure that personal data that are inaccurate, having regard to the purposes for which they are processed, are erased or rectified without delay ('accuracy');" | https://www.legislation.gov.uk/eur/2016/679/article/5 | accessed 10.12.2026 |

## 5-8, 10-11. US
| Topic | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| CCPA employees | Covered as consumers | "It includes California residents that are employees or job applicants, and contacts for business customers, vendors, or independent contractors." | https://cppa.ca.gov/faq.html | accessed 10.12.2026 |
| CCPA employee exemption expired | Expired 31 Dec 2022 | "No. The exemptions for employment–related personal information and personal information reflecting business–to–business transactions described in Civil Code Sec. 1798.145(m)–(n) expired on December 31, 2022." | same | same |
| CCPA statute 1798.145(m) | Sunset | "(m) (1) This title shall not apply to any of the following: (A) Personal information that is collected by a business about a natural person in the course of the natural person acting as a job applicant to, an employee of, ..." ... "(4) This subdivision shall become inoperative on January 1, 2023." | https://cppa.ca.gov/regulations/pdf/ccpa_statute.pdf | "effective 01/01/2025 ... posted to cppa.ca.gov January 2025" |
| NLRA s.7 (29 USC 157) | Employee rights | "Employees shall have the right to self-organization, to form, join, or assist labor organizations, to bargain collectively through representatives of their own choosing, and to engage in other concerted activities for the purpose of collective bargaining or other mutual aid or protection, ..." | https://www.law.cornell.edu/uscode/text/29/157 | accessed 10.12.2026 |
| EEOC AI status | Technical-assistance docs removed (404); SEP still lists AI | Former Title VII AI doc (/laws/guidance/select-issues-assessing-adverse-impact-...) and ADA AI doc (/laws/guidance/americans-disabilities-act-and-use-software-algorithms-and-artificial-intelligence-...) return HTTP 404 "Page not found". SEP FY2024-2028 still says: "The EEOC will focus on employment decisions, practices, or policies in which covered entities' use of technology contributes to discrimination based on a protected characteristic. These may include, for example, the use of software that incorporates algorithmic decision-making or machine learning, including artificial intelligence; ..." | https://www.eeoc.gov/strategic-enforcement-plan-fiscal-years-2024-2028 | accessed 10.12.2026 |
| ESIGN 15 USC 7001(a) | E-records/e-signatures valid | "(1) a signature, contract, or other record relating to such transaction may not be denied legal effect, validity, or enforceability solely because it is in electronic form; and (2) a contract relating to such transaction may not be denied legal effect, validity, or enforceability solely because an electronic signature or electronic record was used in its formation." (applies "with respect to any transaction in or affecting interstate or foreign commerce") | https://www.law.cornell.edu/uscode/text/15/7001 | accessed 10.12.2026 |
| FLSA 29 CFR 516.5 | 3 years payroll | "Each employer shall preserve for at least 3 years: (a) Payroll records. From the last date of entry, all payroll or other records containing the employee information and data required under any of the applicable sections of this part," | https://www.ecfr.gov/current/title-29/part-516/section-516.5 (fetched via eCFR API, point-in-time 2026-12-01) | 1.12.2026 |
| FLSA 29 CFR 516.6 | 2 years supplementary | "(a) Supplementary basic records: Each employer required to maintain records under this part shall preserve for a period of at least 2 years. (1) Basic employment and earnings records. From the date of last entry, all basic time and earning cards or sheets ..." (2) "Wage rate tables." | https://www.ecfr.gov/current/title-29/part-516/section-516.6 | 1.12.2026 |

## NOT VERIFIED
- NLRB Stericycle (2023) workplace-rules standard: nlrb.gov unreachable (curl timeout; WebFetch ECONNREFUSED). Do not quote nlrb.gov; only NLRA s.7 text above is verified.
- California Labor Code 1198.5 (30 days personnel records) and 226(b) (21 days payroll records): leginfo returned HTTP 403 to curl and WebFetch.
- ESIGN 7001(c) applicability to employees: not checked (as instructed).
- EU "Digital Omnibus" on GDPR/data (procedure 2025/0360(COD)): no adoption found; latest official items found are Council working documents dated 17 Sept 2026 (search only, not downloaded). Treat EU GDPR Art 12(3)/15 as unchanged, but final status not confirmed.
- Whether any current EEOC page replaces the removed AI technical-assistance documents: none found.
