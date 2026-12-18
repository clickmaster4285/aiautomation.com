# Fact check round 2: /services/robotic-process-automation

Checked 12 December 2026 against `content/services/robotic-process-automation.ts`. Every claim was re-opened on the vendor's or regulator's own page today. Nothing was carried over from file 06. Fetches that failed were not retried.

Verdicts: CONFIRMED / WORDING-OFF / OUTDATED / NOT SUPPORTED / CANNOT OPEN.

## 1. Microsoft Power Automate

| # | Claim (section) | Verdict | Evidence |
|---|---|---|---|
| 1 | "Building desktop flows and running them by hand on your own Windows computer needs no paid licence." (Platforms) and "Microsoft lets Windows users build and run desktop flows by hand without a paid licence" (FAQ: small businesses) | CONFIRMED | Free licence: "The Power Automate Free license includes creating and running cloud flows (without sharing), as well as authoring and running desktop flows locally (attended)." https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types (updated 22 Sep 2026). Prerequisites table: "Local runtime (attended) — Windows Home: Yes; Windows Enterprise/Pro/Server: Yes". https://learn.microsoft.com/en-us/power-automate/desktop-flows/requirements. Small print: the Free licence wording is for "work or school accounts in a Microsoft Entra tenant", and ARM devices are not supported. The page wording is still accurate. |
| 2 | "Attended runs triggered from the cloud need Premium, listed at $15 per user per month, paid yearly." (Platforms) | CONFIRMED | Pricing page: Premium "$15.00" "user/month, paid yearly", includes "Desktop flows (RPA) in attended mode". https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing. Learn: the attended RPA entitlement is needed to "trigger desktop flows in attended mode through an attended bot … the Trial user license and the Premium user license bear one attended bot each." |
| 3 | "Unattended bots need the Process plan, listed at $150 per bot per month" (Platforms) | CONFIRMED | Pricing page: Process "$150.00" "bot/month, paid yearly", "Desktop flows (RPA) in unattended mode". |
| 4 | "or Hosted Process at $215 on a Microsoft-hosted machine (paid yearly)" (Platforms) | CONFIRMED | Pricing page: Hosted Process "$215.00" "bot/month, paid yearly", includes a "Microsoft hosted virtual machine". |
| 5 | "Each bot runs one unattended desktop flow at a time." (Platforms) | CONFIRMED | Pricing footnote: "Assigned to a machine, a bot can execute one unattended desktop flow run at a time." Learn: "a Process license becomes an unattended bot that can run one desktop flow at a time." |
| 6 | "Microsoft describes attended runs as desktop flows run with human supervision and unattended runs as runs without it." (Attended vs unattended) | CONFIRMED | "Attended run mode refers to a desktop flow execution with human supervision" / "Unattended run mode refers to a desktop flow execution without human supervision". Licence types page above. |
| 7 | "In Power Automate, the machine must have all users signed out." (Attended vs unattended) and "Power Automate needs a machine with all users signed out for unattended runs, and keeps the screen locked while the bot works." (Reliability) | CONFIRMED | "Unattended desktop flows require an available machine with all users signed out." and "Unattended desktop flows keep the screen of the target machine locked so no one can see them running." https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-unattended-desktop-flows (updated 1 Sep 2026). |
| 8 | "Microsoft and UiPath both describe RPA as working through application user interfaces in a similar way to a human user." (What RPA is) | CONFIRMED | Microsoft: "you automate applications by teaching Power Automate for Desktop to mimic the mouse movements and keyboard entries of a human user". Licence types page. UiPath: "By mimicking human actions in interacting with screens and systems". https://www.uipath.com/rpa/robotic-process-automation |
| 9 | "Microsoft recommends dedicated credentials for unattended runs." (Security) | WORDING-OFF | Microsoft's guidance is not specific to unattended runs: "Create a mapping between machines and user account credentials to sign in to each machine or Windows session with dedicated credentials." The same page says connection credentials are used for "attended and unattended runs". https://learn.microsoft.com/en-us/power-automate/guidance/desktop-flow-coding-guidelines/secure-your-data (updated 29 Aug 2026). Correction in Required change 3. |
| 10 | "Power Automate supports Azure Key Vault and CyberArk" (Security) | CONFIRMED | "Create, edit, and share Power Automate credentials by using Azure Key Vault or CyberArk." (Secure your data page.) Note: the desktop flow connections page still labels CyberArk "(preview)". https://learn.microsoft.com/en-us/power-automate/desktop-flows/desktop-flow-connections |
| 11 | "Power Automate can try fallback selectors in a set order" (Reliability) | CONFIRMED | "Users can create multiple selectors for a UI element. Whenever a selector fails, Power Automate uses the following selector in the defined order." https://learn.microsoft.com/en-us/power-automate/desktop-flows/ui-elements (updated 14 May 2026). |
| 12 | "Microsoft's agent for virtual desktops supports Windows remote desktop, RemoteApp and Citrix, and other platforms are not supported" (Reliability) | CONFIRMED | "Virtual desktop automation is available only in Windows RDP, RemoteApp, Citrix Desktop, and Citrix Virtual Apps. Other virtual desktop platforms aren't supported." https://learn.microsoft.com/en-us/power-automate/desktop-flows/virtual-desktops (updated 1 Sep 2026). |

## 2. UiPath

| # | Claim (section) | Verdict | Evidence |
|---|---|---|---|
| 13 | "Plans run from a free Community edition and Basic from $25 per month to Standard and Enterprise, priced through sales." (Platforms) | CONFIRMED | Community "Free forever"; Basic "Starting at" "$25 per month"; Standard and Enterprise "Contact Sales for pricing". https://www.uipath.com/pricing (viewed 12 Dec 2026). The page shows no "paid yearly" wording for Basic, and the page text does not claim any. |
| 14 | "UiPath says its Basic plan is changing and an updated offering is coming." (Platforms) | CONFIRMED | "Basic is evolving" / "An updated plan offering is coming soon." Same page. |
| 15 | "It now markets itself around agentic automation" (Platforms) | CONFIRMED | Pricing subtitle: "Agentic Automation for businesses of all sizes". |
| 16 | "UiPath uses the same split." [attended/unattended] (Attended vs unattended) | CONFIRMED | "Attended Automations are automations that run under human supervision". Unattended automations are "intended for more complex and highly repetitive tasks". https://docs.uipath.com/overview/other/latest/overview/attended-vs-unattended-automation |
| 17 | "UiPath calls these robot accounts" (Security) | CONFIRMED | "Robot accounts are helpful for when you need to run back-office unattended processes" / "These are our RPA-specific equivalent of service accounts." https://docs.uipath.com/automation-cloud/automation-cloud/latest/admin-guide/about-accounts |
| 18 | "UiPath Orchestrator supports stores including Azure Key Vault, CyberArk, HashiCorp Vault and AWS Secrets Manager." (Security) | CONFIRMED | "Orchestrator provides built-in support for Azure Key Vault, CyberArk Secrets Manager, HashiCorp Vault, Thycotic Secret Server, Delinea Secret Server, BeyondTrust, AWS Secrets Manager, and Google Secret Manager." https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/about-credential-stores |
| 19 | "UiPath does not retry business exceptions by default." (Reliability) | CONFIRMED | "By default, Orchestrator does not retry transactions which are failed due to Business Exceptions." https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/business-exception-vs-application-exception. Note: UiPath's term for what the page calls a "system exception" is "Application Exception". See optional improvement 2. |
| 20 | "UiPath's Object Repository keeps screen elements in one place so they can be updated once." (Reliability) | CONFIRMED | "UI elements across the project are managed, updated, and modified from a centralized place." https://docs.uipath.com/studio/standalone/latest/user-guide/about-object-repository |

## 3. Automation Anywhere

| # | Claim (section) | Verdict | Evidence |
|---|---|---|---|
| 21 | "It now describes itself as an agentic process automation platform." (Platforms) | WORDING-OFF | The homepage says "The #1 provider of agentic automation" and "Build and govern agentic solutions on the leading agentic automation platform". It refers to an "APA platform", but the homepage I checked does not spell out "agentic process automation". https://www.automationanywhere.com/. The product page I tried (/products/agentic-process-automation) returned 404. Correction in Required change 2. |
| 22 | "No price is published on its website" (Platforms) | CONFIRMED (with a caveat) | The homepage shows no prices. /pricing returned 404. The homepage does offer a free "Cloud Community Edition" ("FREE access"). |
| 23 | "licensing is based on its Automation Credits." (Platforms) | WORDING-OFF | The docs present Automation Credits as one option, not the basis of all licensing: "Automation credits are a flexible, volume-based licensing option" that "lets you consume multiple services from Document Automation and Automation AI at fixed conversion rates." https://docs.automationanywhere.com/r/automation-360/aa-prov-models. Also: "Automation Credits simplifies buying and using Automation 360 features." https://docs.automationanywhere.com/r/automation-360/cloud-cr-licenses. Correction in Required change 1. |

## 4. SS&C Blue Prism

| # | Claim (section) | Verdict | Evidence |
|---|---|---|---|
| 24 | "Large organisations wanting governed 'digital workers'" (Platforms) | CONFIRMED | FAQ: "A digital worker is a software robot that performs the tasks set out by an automated system". The platform page says "AI governance built in…". Note: the homepage now leads with "agentic automation" and says its technology "has evolved beyond intelligent automation, robotic process automation and digital workers." See optional improvement 3. https://www.blueprism.com/resources/faq/, https://www.blueprism.com/ |
| 25 | "deployed on-premises, in the cloud or as a managed service" (Platforms) | CONFIRMED | FAQ: "You can deploy SS&C Blue Prism in several flexible ways, including as a software-as-a-service (SaaS) offering, on the public cloud of your choice, in a hybrid cloud setting through SS&C \| Blue Prism® Next Generation … or on-premises at your office." Homepage: Cloud is a "Fully managed SaaS-delivered platform." |
| 26 | "Built for enterprise programmes; no published price." (Platforms) | CONFIRMED | The homepage and platform page publish no prices ("For a quote … contact SS&C Blue Prism"). FAQ: "Some licenses use a more traditional price, per-seat per-year license" "whereas other products use a token-based model." |
| 27 | "Its Next Generation product has been renamed WorkHQ." (Platforms) | CONFIRMED | "Next Generation is now WorkHQ." https://documentation.blueprism.com/workhq/en-us/whats-changed.htm (page last updated 15 Oct 2026). Homepage: "The SS&C \| Blue Prism® WorkHQ platform is our agentic automation platform." The rename date is not shown on the official page, so keep it out of the page. |

## 5. Open source, Robocorp and Sema4.ai

| # | Claim (section) | Verdict | Evidence |
|---|---|---|---|
| 28 | "the open-source RPA Framework" (Platforms) | CONFIRMED | "Collection of open-source libraries and tools for Robotic Process Automation (RPA)". "This project is open-source and licensed under the terms of the Apache License 2.0." https://github.com/robocorp/rpaframework (not archived). |
| 29 | "Robocorp, the company behind RPA Framework, was acquired by Sema4.ai in 2024" (Platforms) | CONFIRMED | "Since Robocorp was acquired by Sema4.ai in January 2024". Sema4.ai release note dated 27 Aug 2024: https://sema4.ai/docs/automation/release-notes/product/ai-agents. The repository sits under the robocorp GitHub organisation. |
| 30 | "and now redirects there" (Platforms) | CONFIRMED | `curl -I https://robocorp.com` on 12 Dec 2026 returned `301 Moved Permanently`, `Location: https://sema4.ai`. |

## 6. Laws, standards, statistics and third-party terms

| # | Claim (section) | Verdict | Evidence |
|---|---|---|---|
| 31 | "LinkedIn's User Agreement … forbids using 'bots or other unauthorized automated methods to access the Services'" (Security) | CONFIRMED | Section 8.2 (Don'ts): "Use bots or other unauthorized automated methods to access the Services". Effective 3 Nov 2025. https://www.linkedin.com/legal/user-agreement |
| 32 | "OWASP ranks prompt injection first in its 2026 Top 10 for LLM applications." (Security) | CONFIRMED | Page title "LLM01:2026 Prompt Injection". https://genai.owasp.org/llm2026/llm012026-prompt-injection/. Note: the generic page https://genai.owasp.org/llm-top-10/ still shows the 2025 list, so link the 2026 URL if you add a citation. |
| 33 | "Under GDPR Article 5(1)(c), processing should be limited to what is necessary" (Security) | CONFIRMED | "adequate, relevant and limited to what is necessary in relation to the purposes for which they are processed" ('data minimisation'). https://www.legislation.gov.uk/eur/2016/679/article/5. EUR-Lex returned an empty page and was not retried. legislation.gov.uk holds the UK-retained text, which has the same wording for this clause. |
| 34 | "Article 32 requires security appropriate to the risk" (Security) | CONFIRMED | "…the controller and the processor shall implement appropriate technical and organisational measures to ensure a level of security appropriate to the risk". https://www.legislation.gov.uk/eur/2016/679/article/32 |
| 35 | "HIPAA for US health data" (Security) | CANNOT OPEN | hhs.gov returned 403. ecfr.gov redirected to an unblock page. Neither was retried. Per the rules, remove it (Required change 4). |
| 36 | "SOX controls over financial reporting" (Security) | CONFIRMED (secondary host) | 15 U.S.C. 7262 (SOX s.404), "Management assessment of internal controls": "…an adequate internal control structure and procedures for financial reporting". https://www.law.cornell.edu/uscode/text/15/7262. The SEC page URL I tried returned 404. Cornell LII reproduces the US Code but is not the official host. If a strictly primary host is required, drop SOX as well. |
| 37 | "PCI DSS for card data" (Security) | CONFIRMED | PCI DSS "provides a baseline of technical and operational requirements designed to protect payment account data." https://www.pcisecuritystandards.org/standards/pci-dss/ |
| 38 | "In its 2016 report Get ready for robots, EY wrote that it had 'seen as many as 30 to 50% of initial RPA projects fail', adding that this 'isn't a reflection of the technology'." (Reliability) | CONFIRMED | PDF text: "we have seen as many as 30 to 50% of initial RPA projects fail. This isn't a reflection of the technology; there are many successful deployments." "© 2016 EYGM Limited." https://www.eyfinancialservicesthoughtgallery.ie/wp-content/uploads/2016/11/ey-get-ready-for-robots.pdf. The ey.com/en_qa copy returned 404. |
| 39 | "The usual causes are planning ones: the wrong task, no production set-up and no owner." (Reliability) | CONFIRMED as a paraphrase | The EY subtitle is "Why planning makes the difference between success and disappointment". Issues listed include "5. Targeting RPA at the wrong processes", "8. Forgetting about IT infrastructure", "10. Assuming skills needed to create a PoC are good enough for production automations" and "who runs the robot workforce" (issue 3). The sentence is not in quotation marks, so a paraphrase is acceptable. |

## 7. Flags

### (a) Claims about Clickmasters itself

No partnerships, certifications, results, client names, testimonials, durations or statistics were found. The worked example is labelled "an illustration, not a client case". The page does contain the following commercial and service commitments. They are not prohibited categories, but the owner should confirm them:

- "Free consultation before anything is built" / "Book a Free RPA Consultation" (Hero, CTA, Ways to work). This is a price-type claim ("free"). Confirm it is still the offer.
- "under an agreed service level and a monthly plan" (Managed RPA, Ways to work, FAQ). This names commercial terms. Confirm Clickmasters actually offers SLAs and monthly plans.
- "We host or manage the machines" (Managed RPA). This is a hosting capability. Confirm it.
- "These controls are part of every production bot" (Security) and "RPA follows the same six-phase process as all our work" (Process). These are delivery commitments. Confirm them.
- "An RPA development company" (Your options). This is a self-description and acceptable.

### (b) Wording that implies an official vendor partnership

None found. "Platform names are given for comparison; you buy licences directly from the vendor" is good wording and should stay.

### (c) Sentences presented as fact with no source

- What RPA is: "RPA is common in regulated, system-heavy industries. Insurers use bots for claims and policy administration in older core systems, banks for account checks and reconciliations, and healthcare providers for eligibility and claim-status checks in payer portals." This is stated as fact with no source. Change it to "can" wording (Required change 5).
- Should you use RPA: "Most RPA disappointment comes from using a bot where something sturdier would have worked." and "The first one rules out more bots than any other." Both are unsourced. The second is an implied internal statistic (Required change 6).
- Contact centre: "Contact centre agents spend much of each call switching between systems." This is an unsourced generalisation (Required change 7).
- Choosing per step: "Bots are the most fragile way to connect systems". Comparison grid: API integration is "The most reliable option". These read as editorial judgement and are low risk. They are optional to soften.

## Required changes

1. **Automation Anywhere licensing (Platforms, Automation Anywhere, "Watch out for").**
   Old: `No price is published on its website; licensing is based on its Automation Credits.`
   New: `No price is published on its website. It offers Automation Credits as a volume-based licensing option; ask sales which model applies to you.`
2. **Automation Anywhere positioning (Platforms, Automation Anywhere, "Good fit when").**
   Old: `It now describes itself as an agentic process automation platform.`
   New: `It now describes itself as a provider of agentic automation.`
3. **Microsoft dedicated credentials (Security, first bullet).**
   Old: `UiPath calls these robot accounts, and Microsoft recommends dedicated credentials for unattended runs.`
   New: `UiPath calls these robot accounts, and Microsoft's guidance maps each machine or Windows session to dedicated credentials.`
4. **HIPAA (Security, closing paragraph). Its source could not be opened.**
   Old: `The same applies to sector rules such as HIPAA for US health data, SOX controls over financial reporting and PCI DSS for card data:`
   New: `The same applies to sector rules such as SOX controls over financial reporting and PCI DSS for payment card data:`
   If HIPAA must stay, re-verify it on hhs.gov or ecfr.gov from a browser first. If only official hosts count for SOX, drop SOX too and keep PCI DSS only.
5. **Industry usage (What RPA is, last paragraph).**
   Old: `RPA is common in regulated, system-heavy industries. Insurers use bots for claims and policy administration in older core systems, banks for account checks and reconciliations, and healthcare providers for eligibility and claim-status checks in payer portals.`
   New: `RPA suits regulated, system-heavy industries. Insurers can use bots for claims and policy administration in older core systems, banks for account checks and reconciliations, and healthcare providers for eligibility and claim-status checks in payer portals.`
6. **Unsourced generalisations (Should you use RPA, first paragraph).**
   Old: `Most RPA disappointment comes from using a bot where something sturdier would have worked. We ask these questions about each task in the consultation, in this order. The first one rules out more bots than any other.`
   New: `A common cause of RPA disappointment is using a bot where something sturdier would have worked. We ask these questions about each task in the consultation, in this order, starting with whether an API or import already exists.`
7. **Contact centre (first sentence).**
   Old: `Contact centre agents spend much of each call switching between systems.`
   New: `Contact centre agents often switch between several systems during a call.`

## Optional improvements

1. Power Automate: CyberArk credentials for desktop flow connections are still marked "(preview)" on Microsoft Learn. You could write "Azure Key Vault and CyberArk (in preview for connections)".
2. Reliability bullet: UiPath calls technical failures "Application Exceptions". You could add "(UiPath calls these application exceptions)" after "A system exception is a technical failure".
3. Blue Prism: the homepage now leads with agentic automation ("our agentic automation platform", WorkHQ), and the platform page says WorkHQ is "Hybrid by default". You could add "It now positions WorkHQ as an agentic automation platform" to match the Automation Anywhere and UiPath rows.
4. Automation Anywhere: the homepage offers a free Cloud Community Edition. Mention it if the row should match UiPath's free tier.
5. Robocorp: you could tighten "in 2024" to "in January 2024" (Sema4.ai release note).
6. GDPR: cite EUR-Lex (Regulation (EU) 2016/679) in file 06 rather than the UK-retained text on legislation.gov.uk. The wording is identical for Art 5(1)(c) and 32(1).
7. OWASP: if a link is added, use https://genai.owasp.org/llm2026/llm012026-prompt-injection/. The general Top 10 page still shows the 2025 list.
8. EY: the only working copy is the EY Ireland thought-gallery PDF (ey.com/en_qa returned 404). Record that URL in file 06.
9. Power Automate free use: the Free licence wording applies to "work or school accounts", and ARM devices are not supported. The current page wording is fine, but avoid adding "any Windows PC".
