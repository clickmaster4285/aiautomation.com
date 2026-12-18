# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (25 entries).

## Notes

- Salesforce Einstein Trust Layer and Conversation Insights summary facts not stated (pages would not load).
- EU AI Act Article 50 cited without an application date on this page (date unverified in this research).
- California bot law described from a Senate Judiciary Committee analysis (June 2026), not the statute (leginfo blocked).
- CAN-SPAM penalty figure not used (may have been inflation-adjusted since January 2024).
- FTC Operation AI Comply not used on the page.
- Gong .md URL returned 404; the normal help URL is used in sources.

## Appendix A · Vendor facts

Confidence key:
- [RAW] = quote copied from the full page text returned to me (Microsoft Learn pages came back as raw markdown). High confidence.
- [EXTRACTED] = quote returned by the fetch tool's extraction model from the live page. Usually exact, but re-check the wording on the page before publishing.
- [UNVERIFIED] = from search-result snippets only, or the page could not be read. Do not publish without checking.

---

## 1. HubSpot

### Prospecting agent: what it does, and review vs. autonomous sending
Page: "Configure prospecting agent", HubSpot Knowledge Base
URL: https://knowledge.hubspot.com/prospecting/configure-prospecting-agent
Updated: "Last updated: November 16, 2026"
- [EXTRACTED] "Prospecting agent can help you build a more efficient pipeline by:"
  - "Detecting companies that match the buying signals that are most important to you."
  - "Identifying the relevant contacts at those companies."
  - "Generating personalized outreach based on CRM data and fresh, high-intent signals."
- [EXTRACTED] Two sending modes:
  - "Review emails: you'll review and approve each message before it goes out."
  - "Send without review: the agent sends emails without review, based on your outreach settings."
- [EXTRACTED] "Prospecting agent admin or Super Admin permissions are required to configure the prospecting agent."
- [EXTRACTED] Uses HubSpot Credits "when it generates personalized email outreach for each lead." (Pricing mechanism only, no prices.)
- [UNVERIFIED, from search snippet] Plays cover "audience, context, outreach, guardrails, and automation". AI settings need "CRM data, Customer conversation data, Files data" switched on.

### Call recording, transcription, Breeze call summaries (seats/hubs)
Page: "Review call recordings and transcripts", HubSpot Knowledge Base
URL: https://knowledge.hubspot.com/calling/review-call-recordings-and-transcripts
Updated: October 9, 2026
- [EXTRACTED] "Only recordings made by users with assigned Sales Hub or Service Hub Professional or Enterprise seats" are automatically transcribed.
- [EXTRACTED] "A Sales Hub or Service Hub Professional or Enterprise subscription is required to use transcription analysis."
- [EXTRACTED] "to use Breeze call summaries, you must turn on Breeze Assistant and call recording in your account."
- [EXTRACTED] "Review call recording laws for your area."
- [UNVERIFIED, snippet] "HubSpot call recordings are turned on by default."

### Notetaker (meeting recording in Google Meet, Teams, Zoom), notification and consent
Page: "Record and take notes in meetings with Notetaker", HubSpot Knowledge Base
URL: https://knowledge.hubspot.com/meetings-tool/record-and-take-notes-in-meetings-with-meeting-notetaker
Updated: November 12, 2026
- [EXTRACTED] "Use Notetaker in Google Meet, Microsoft Teams, or Zoom to record and transcribe meetings"
- [EXTRACTED] "When Notetaker has finished processing a recording, it generates a summary of the call or meeting"
- [EXTRACTED] "For Professional or Enterprise subscriptions, an assigned Sales or Service seat is required to use Notetaker."
- [EXTRACTED] "An audio message, chat message, and pop-up will announce that Notetaker is in the meeting and recording."
- [EXTRACTED] "Each participant that joins the meeting will receive a chat message from Notetaker"
- [EXTRACTED] Optional consent setting: "When this setting is turned on, consent will be requested by email before the meeting." and "If any meeting participant does not consent, or does not respond to the email, the meeting will not be recorded." (I did not capture the setting's exact name.)
- [EXTRACTED] "You are responsible for determining and establishing the appropriate legal basis for processing personal data"

### Breeze Assistant for sales: meeting prep, follow-up drafts, suggested deal updates
Page: "Use AI to close deals faster", HubSpot Knowledge Base
URL: https://knowledge.hubspot.com/sales-tools/use-ai-to-close-deals-faster
Updated: October 21, 2026
- [EXTRACTED] "use Breeze Assistant to automatically generate a meeting agenda"
- [EXTRACTED] "Use the assistant to summarize key information and suggest discussion topics based on CRM data."
- [EXTRACTED] Follow-up email (credited to the meeting notetaker, not Breeze Assistant): "Create a draft follow-up email based on the meeting conversation, then review and edit it before sending."
- [EXTRACTED] "HubSpot analyzes meeting and call transcripts to identify action items and suggest deal updates."
- [EXTRACTED] "Review suggested property updates, such as deal stage or next activity, and approve or reject them."
- Deal risk is not mentioned on this page. Nothing verified on "deal risk".

### Customer data and AI model training
Page: "Understand HubSpot's AI model training", HubSpot Knowledge Base
URL: https://knowledge.hubspot.com/account-management/hubspot-ai-mode-training
Updated: "Last updated: September 8, 2026"
- [EXTRACTED] HubSpot "may use customer data" "to train and improve HubSpot's AI models"
- [EXTRACTED] "HubSpot does not permit third party AI service providers to use customer data for model training"
- [EXTRACTED] "HubSpot enforces zero data retention with third party AI service providers wherever possible"
- [EXTRACTED] "By default, the setting will be turned on." Super Admins "can opt out of AI model training at any time"
- [EXTRACTED] "Accounts with Sensitive Data turned on are automatically opted out of AI model training by default and cannot opt in."
- Point to note: HubSpot's OWN models may train on customer data by default (opt-out available). Third-party providers may not.
- [UNVERIFIED, snippet] Opting out applies going forward. Previously used data cannot be deleted from trained models.

---

## 2. Salesforce

NOTE: help.salesforce.com pages render with JavaScript. Three pages returned only navigation or a "Sorry to interrupt / CSS Error" shell:
- Einstein Trust Layer: https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm (FAILED)
- ECI call summaries: https://help.salesforce.com/s/articleView?id=sales.eci_call_summaries.htm&language=en_US&type=5 (FAILED)
- Agents and Data Usage: https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&language=en_US&type=5 (FAILED)
I did not retry them or use other sites.

### Agentforce SDR, now the Engagement agent (formerly Agentforce Lead Nurturing): what it does and review options
Page: "Build Your Engagement Agent", Salesforce Help
URL: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_setup_agent_builder.htm&language=en_US&type=5
Updated: not shown
- [EXTRACTED] On the renaming: "The new name better describes the work that the agent does to nurture existing prospects"
- [EXTRACTED] The agent uses your company description and value proposition "to help craft its emails and answer prospect questions". You configure "when and how often" it does outreach. It can schedule meetings.
- [EXTRACTED] Review options (paraphrased by the extractor apart from the quoted parts):
  - Require Manual Approval (Engagement Legacy template): record owners review, edit and approve agent emails before they are sent. "Emails awaiting review appear in the Activity Timeline and the Engagement Monitoring page."
  - Standard review settings: review initial outreach or all outreach. Review window from one hour to 14 days. If the window expires, the outreach is either cancelled or sent anyway.
  - Custom review settings: a flow decides which emails are queued for review.
  - Send as Seller: "Only the record owner can approve emails sent on their behalf."
  - In the newer Engagement template, review and send-as-seller settings are in the agent's Cadence Settings in Agentforce Builder.
- [UNVERIFIED, snippets] Requires Sales Engagement, Einstein Activity Capture and Data Cloud. Works on leads, contacts and person accounts.

### Einstein Conversation Insights call summaries: [UNVERIFIED], page failed
- Snippets only: summaries appear on a Summary tab of call records and include the summary, customer impression and next steps. Limited to English calls with a transcript. Generative AI must be enabled. Not included in the Starter/Pro Suite ECI feature set.

### Einstein Trust Layer zero data retention: [UNVERIFIED], page failed
- Snippets only: zero data retention with partner model providers (such as OpenAI and Azure OpenAI). Prompt data is deleted after the response. Prompts and responses are logged in Data Cloud/Data 360 for audit.

---

## 3. Microsoft Sales agent (formerly Copilot for Sales / Sales Copilot)

### What it is, and supported CRMs
Page: "Welcome to Sales agent", Microsoft Learn
URL: https://learn.microsoft.com/en-us/microsoft-sales-copilot/introduction
Updated: 2026-11-19
- [RAW] "Sales agent is an AI assistant for sales teams to maximize productivity and close more deals. It brings next-generation AI and sales insights from their CRM platform into the Microsoft 365 productivity tools that they use daily such as Microsoft Outlook and Microsoft Teams."
- [RAW] "**Connect CRM data** to get tailored insights from Dynamics 365 Sales or Salesforce."
- [RAW] "**Use in Teams meeting** to capture insights and action items from calls."
- [RAW] "**Use in Outlook** for email drafting, follow-ups, and next-step recommendations."
- [RAW] "Data sharing isn't enabled until administrators and users in your organization consent to connect their Microsoft work or school account with their CRM account."
- [RAW] "The Sales agent is not available on Microsoft Dynamics 365 Customer Engagement (on-premises)."

### Writing to CRM: the user saves (not automatic), with CRM differences
Page: "Save Outlook activities to your CRM", Microsoft Learn
URL: https://learn.microsoft.com/en-us/microsoft-sales-copilot/save-outlook-activities-crm
Updated: 2026-08-06
- [RAW] "Use Sales agent to save Outlook emails and meetings to Dynamics 365 or Salesforce in a few steps."
- [RAW] Steps: "In the **Sales** side pane, select **Save**." ... "Select a suggested record: Sales agent uses AI to suggest accounts and opportunities that are related to contacts in the activity."
- [RAW] Comparison table: "Auto-save replies/updates | Yes (with prerequisites) | No" (Dynamics 365 | Salesforce)
- [RAW] Dynamics 365: "Replies to a saved email are also saved automatically *if* both of the following conditions are true" (server-side sync on, among other conditions).
- [RAW] Salesforce: "Replies to saved emails aren't automatically saved." / "If you update a saved meeting, you can't save it again in Salesforce. Saving is a one-time action." / "When you save an email or a meeting to Salesforce, it's shown as saved for you only. Other participants must save the email or meeting to Salesforce separately."
- [RAW] "You can't save activities from shared mailboxes."

### AI email drafts: the rep reviews, edits and sends
Page: "Draft an email message using sales information in Outlook", Microsoft Learn
URL: https://learn.microsoft.com/en-us/microsoft-sales-copilot/email-reply-premium
Updated: 2026-10-20
- [RAW] "AI email drafting can use data from Contact, Lead, Account, Opportunity, and Product records. It can't use data from Cases, Events, notes, activity history, or custom objects."
- [RAW] Steps: "Review the generated content. To generate a different suggestion, select **Regenerate**." / "Select **Keep it** to add the content to the email body." / "Edit the email content as required, and then send it."

### Teams meeting recap with sales insights, CRM tasks and saving notes (user-initiated)
Page: "View sales insights in Microsoft Teams meeting recap", Microsoft Learn
URL: https://learn.microsoft.com/en-us/microsoft-sales-copilot/view-meeting-summary-recap
Updated: 2026-07-07
- [RAW] "Transcribe the meeting. It's required to generate sales insights."
- [RAW] "**Suggested follow-ups from the meeting**: View a list of follow-up tasks that are created during the meeting. You can also create a task in CRM by selecting **Create task**."
- [RAW] "With the Sales agent, you can quickly draft an email from the meeting recap in Teams. The email includes a summary of the meeting, action items, and follow-up tasks." ... "Review and update the email content as needed, and then send it to your customers."
- [RAW] "AI-generated meeting notes can be saved to your CRM directly from the Teams meeting recap summary page." Steps: "select **Save to (CRM)**" ... "If required, edit the notes before saving them to CRM." ... "Select **Save**."
- [RAW] On sentiment: "Because AI can misinterpret nuance, sarcasm, or context, use these insights as a supporting signal only, not a definitive assessment of participant intent or satisfaction."
- [UNVERIFIED, snippet from "View and save email summaries to your CRM"] Saving email summaries to CRM is in classic Outlook for Windows only.

---

## 4. Meeting notetakers: who gets summaries, and whether participants are notified

### Zoom AI Companion meeting summary
Page: "Using Meeting Summary with AI", Zoom Support (KB0058013)
URL: https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0058013
Updated: not shown
- [EXTRACTED] "participants may automatically receive a summary after the meeting ends, if the host chose to share it with them."
- [EXTRACTED] "Participants must be signed in to their Zoom account during the meeting to receive the summary automatically"
- [EXTRACTED] Ad hoc joiners "will not receive the summary, as they were not on the original invitee list."
- [EXTRACTED] "Anyone who receives the meeting summary may save and share it with apps and others."
- [EXTRACTED] "Participants will see the diamond change color" (in-meeting indicator that AI features are active)
- [UNVERIFIED, snippet] The summary is automatically shared with the host. A Feb 2026 release note says summaries are auto-shared with the host and invitees in the same organization by default (not Enterprise accounts).

Page: "How Zoom AI features handle your data", Zoom Support (KB0057861)
URL: https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0057861
Updated: not shown
- [EXTRACTED] "Zoom does not use any of your audio, video, chat, screen sharing, attachments, or other communications-like Customer Content" ... "to train Zoom's or its third-party artificial intelligence models, unless authorized through your account settings."
- [EXTRACTED] "We do not allow third-party model providers to use your data to improve or train their models."

### Microsoft Teams: recording notice, audio announcements, explicit consent, intelligent recap
Page: "Overview- Recording and transcription for Teams meetings, events, and calls", Microsoft Learn
URL: https://learn.microsoft.com/en-us/microsoftteams/recording-transcription-overview
Updated: 2026-11-17
- [RAW] "**Explicit recording consent**: A policy setting that requires participants to consent before they can be included in recording/transcription."
- [RAW] "**Audio announcements**: Policy-controlled audio notifications when recording or transcription starts in Teams meetings and VoIP calls. These announcements are off by default and play for users whose assigned meeting or calling policy enables them."
- [RAW] "**Intelligent recap**: AI-generated meeting or call recap features that depend on transcript availability and licensing."
- [RAW] "Users with a Teams Premium or Microsoft Copilot license automatically have access to this feature."

Page: "Start, stop, and find meeting recordings in Microsoft Teams", Microsoft Support
URL: https://support.microsoft.com/en-us/teams/meetings/start-stop-and-find-meeting-recordings-in-microsoft-teams
Updated: not shown
- [EXTRACTED] "All meeting participants will receive a notification in their Teams desktop, web, or mobile app" (when recording starts)
- [EXTRACTED] "Depending on your region, you may need everyone's permission before you can record them."

Page: "Intelligent Recap in Teams without Transcription", Microsoft Support
URL: https://support.microsoft.com/en-us/teams/meetings/use-intelligent-recap-microsoft-teams-meetings-without-transcription
Updated: not shown
- [EXTRACTED] "Participants receive a banner notification when intelligent recap is turned on or off."
- [EXTRACTED] The summary is "available for all attendees with Copilot licenses"

### Google Meet "Take notes for me" (Gemini)
Page: "Take notes for me" in Google Meet, Google Meet Help
URL: https://support.google.com/meet/answer/14754931?hl=en&co=GENIE.Platform%3DDesktop
Updated: not shown
- [EXTRACTED] "Google Meet informs all meeting participants that notes are being taken" (a pencil icon also appears on participants' screens)
- [EXTRACTED] "This feature requires an eligible Google Workspace edition or Google AI plan."
- [EXTRACTED] "When host controls are enabled, only the meeting organizer, hosts, and co-hosts can do so." (start or stop notes)
- [EXTRACTED, paraphrase] The organizer chooses who gets the notes: all invited guests (including outside the organization), invited guests inside the organization, or only hosts and co-hosts. Recipients get an email with access to the notes doc.
- [UNVERIFIED, snippet from Workspace admin page https://support.google.com/a/answer/15071792] Admins can require explicit consent before use. This is off by default.

---

## 5. Gong: recording consent and notification

Page: "Create consent profiles", Gong Help Center
URL: https://help.gong.io/docs/create-consent-profiles.md
Updated: 2026-12-02
- [EXTRACTED] "Turn on the consent page so participants give their consent on a page hosted by Gong before they join the meeting."
- [EXTRACTED] "Play an audio prompt to tell participants out loud that the call is being recorded."
- [EXTRACTED] "Turn on the pre-call email to remind invitees about the meeting and tell them ahead of time that it will be recorded."
- [EXTRACTED] "Make a separate profile for each group whose consent requirements differ, such as teams in different regions."
- [EXTRACTED] "Once the profile is saved, assign it to team members, teams or provisioning assignments." / "Until you do, the profile doesn't apply to anyone's meetings."

Page: "Call recording and consent settings", Gong Help Center
URL: https://help.gong.io/docs/call-recording-and-consent-settings (the .md variant returned 404)
Updated: 2026-12-02
- [EXTRACTED] The consent page can be "Enforced, Enabled, or Disabled." When it is enforced, Gong records only calls with consent-enabled meeting links.
- [EXTRACTED] Shows whether Gong plays a recording announcement "when participants join the call."
- [EXTRACTED, paraphrase] The pre-call email goes to invitees outside your company 10 to 20 minutes before the call (as late as 5 minutes before for last-minute bookings).
- [EXTRACTED] "Only a Tech admin can change your consent profile or the settings in it, and the settings apply to every call."

---

## 6. AI-drafted emails: the rep reviews and sends

- Microsoft Sales agent: see section 3 ("Edit the email content as required, and then send it." and "Review and update the email content as needed, and then send it to your customers.") [RAW]
- HubSpot: "Create a draft follow-up email based on the meeting conversation, then review and edit it before sending." [EXTRACTED]. The prospecting agent also offers "Review emails" vs "Send without review" (section 1).
- Salesforce Engagement agent: optional Require Manual Approval and review windows (section 2). [EXTRACTED]
- Outreach Smart Email Assist
  Page: "Smart Email Assist Overview", Outreach Customer Support Portal
  URL: https://support.outreach.io/support/solutions/articles/159000425957-smart-email-assist-overview
  Updated: "Last modified: Fri, 11 Sep" (no year shown)
  - [EXTRACTED] "Smart Email Assist leverages AI to draft initial sales engagement emails, email replies or meeting follow ups"
  - [EXTRACTED] "This will automatically generate three different versions of the response for users to select."
  - [EXTRACTED] "Users should review the generated content, make any necessary modifications, and click "Send" to proceed."
  - [EXTRACTED] "Always review responses generated by the feature for accuracy and branding tone."
- Salesloft: not researched.

## Key framing for the page
- Assistant pattern (Microsoft, HubSpot drafts, Outreach): AI drafts and suggests, and the rep reviews, saves and sends.
- Agent pattern (HubSpot prospecting agent, Salesforce Engagement/SDR agent): the agent can send on its own. Human review is a configurable setting, not a default guarantee.
- Recording notice is handled by the platform (Teams, Meet, Zoom, HubSpot Notetaker, Gong), but legal responsibility for consent stays with the customer (HubSpot says so explicitly. Microsoft says "Depending on your region, you may need everyone's permission").


## Appendix B · Rules

# Rules for AI sales assistants: primary-source quotes
Research date: 10 December 2026. All quotes are verbatim from the fetched page or PDF unless marked otherwise.

## 1. US federal wiretap: one-party consent, 18 U.S.C. 2511(2)(d)
- Quote: "It shall not be unlawful under this chapter for a person not acting under color of law to intercept a wire, oral, or electronic communication where such person is a party to the communication or where one of the parties to the communication has given prior consent to such interception unless such communication is intercepted for the purpose of committing any criminal or tortious act in violation of the Constitution or laws of the United States or of any State."
- Title: 18 U.S.C. 2511, U.S. Code 2023 edition (Title 18, Part I, Chapter 119)
- Publisher: U.S. Government Publishing Office (govinfo.gov)
- URL: https://www.govinfo.gov/content/pkg/USCODE-2023-title18/html/USCODE-2023-title18-partI-chap119-sec2511.htm
- Date: 2023 edition of the Code
- Note: uscode.house.gov returned HTTP 404 for the URL tried and was not retried.

## 2. All-party consent state: Florida Statutes 934.03
- Quote (2)(d): "It is lawful under this section and ss. 934.04-934.09 for a person to intercept a wire, oral, or electronic communication when all of the parties to the communication have given prior consent to such interception."
- Quote (1)(a), the offence: "any person who: (a) Intentionally intercepts, endeavors to intercept, or procures any other person to intercept or endeavor to intercept any wire, oral, or electronic communication; ... shall be punished as provided in subsection (4)."
- Quote (4)(a), the penalty: "whoever violates subsection (1) is guilty of a felony of the third degree"
- Title: Florida Statutes 934.03, "Interception and disclosure of wire, oral, or electronic communications prohibited"
- Publisher: The Florida Senate (flsenate.gov)
- URL: https://www.flsenate.gov/Laws/Statutes/2025/934.03
- Date: 2025 Florida Statutes. The latest history entry is "s. 1, ch. 2024-131".
- Not reached: Washington app.leg.wa.gov (connection refused), leg.state.fl.us (connection refused) and the Pennsylvania legis.state.pa.us page for 18 Pa.C.S. 5704 (empty response). None was retried.

## 3. FCC Declaratory Ruling FCC 24-17: AI voices are "artificial" under the TCPA
- Quote, para 2: "we confirm that the TCPA's restrictions on the use of "artificial or prerecorded voice" encompass current AI technologies that generate human voices."
- Quote, para 2: "calls that use such technologies fall under the TCPA and the Commission's implementing rules, and therefore require the prior express consent of the called party to initiate such calls absent an emergency purpose or exemption."
- Quote, para 5: "callers must obtain prior express consent from the called party before making a call that utilizes artificial or prerecorded voice simulated or generated through AI technology."
- Quote, para 5: "They are "artificial" voice messages because a person is not speaking them"
- Title: Implications of Artificial Intelligence Technologies on Protecting Consumers from Unwanted Robocalls and Robotexts, Declaratory Ruling, FCC 24-17, CG Docket No. 23-362
- Publisher: Federal Communications Commission
- URL: https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf
- Date: Adopted 2 February 2024, released 8 February 2024
- Note: The ruling also says the TCPA's disclosure rules apply. All artificial or prerecorded voice messages must identify the entity responsible for the call (47 CFR 64.1200(b)). That point is paraphrased here, not quoted.

## 4. CAN-SPAM: FTC "CAN-SPAM Act: A Compliance Guide for Business"
- B2B: "The law makes no exception for business-to-business email."
- Headers: "Don't use false or misleading header information."
- Subject: "Don't use deceptive subject lines."
- Ad identification: "you must disclose clearly and conspicuously that your message is an advertisement"
- Address: "Your message must include your valid physical postal address."
- Opt-out: "Tell recipients how to opt out of receiving future marketing email from you."
- Opt-out timing: "You must honor a recipient's opt-out request within 10 business days."
- Vendors: "you can't contract away your legal responsibility to comply with the law."
- Penalty: "Each separate email in violation of the CAN-SPAM Act is subject to penalties of up to $53,088." The guide says this figure was updated for inflation in January 2024. The current inflation-adjusted figure for 2025 or 2026 was not checked, so the amount may be out of date.
- Title: CAN-SPAM Act: A Compliance Guide for Business
- Publisher: Federal Trade Commission
- URL: https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business
- Date: no page date recorded
- Caveat: These quotes came through the WebFetch summariser. They match the FTC's well-known wording, but recheck the exact punctuation before publishing.

## 5. UK: PECR regulations 21 and 22, and UK GDPR Article 21
### PECR regulation 22 (email marketing)
- 22(1): "This regulation applies to the transmission of unsolicited communications by means of electronic mail to individual subscribers."
- 22(2): "Except in the circumstances referred to in paragraph (3) or (3A), a person shall neither transmit, nor instigate the transmission of, unsolicited communications for the purposes of direct marketing by means of electronic mail unless the recipient of the electronic mail has previously notified the sender that he consents for the time being to such communications being sent by, or at the instigation of, the sender."
- 22(3), the soft opt-in: "(a) that person has obtained the contact details of the recipient of that electronic mail in the course of the sale or negotiations for the sale of a product or service to that recipient; (b) the direct marketing is in respect of that person's similar products and services only; and (c) the recipient has been given a simple means of refusing (free of charge except for the costs of the transmission of the refusal) the use of his contact details for the purposes of such direct marketing, at the time that the details were initially collected, and, where he did not initially refuse the use of the details, at the time of each subsequent communication."
- Amendment: The words "or (3A)" and the new charity soft opt-in in 22(3A) were inserted on 5 February 2026 by the Data (Use and Access) Act 2025, s.114 (S.I. 2026/82).
- Corporate subscribers: Regulation 22 applies only to "individual subscribers" (22(1)), so its consent rule does not apply to emails sent to corporate subscribers. This is inferred from the scope wording. The legislation has no express statement that corporate subscribers are exempt. Regulation 23 (sender identity and a valid address for opt-outs) applies to all subscribers but was not fetched or verified here.
- Title: The Privacy and Electronic Communications (EC Directive) Regulations 2003, SI 2003/2426, reg. 22
- Publisher: legislation.gov.uk (The National Archives)
- URL: https://www.legislation.gov.uk/uksi/2003/2426/regulation/22
- Date: latest revised version, most recent change 5 February 2026

### PECR regulation 21 (marketing calls)
- 21(A1): "A person shall neither use, nor instigate the use of, a public electronic communications service for the purposes of making calls (whether solicited or unsolicited) for direct marketing purposes except where that person— (a) does not prevent presentation of the identity of the calling line on the called line; or (b) presents the identity of a line on which he can be contacted."
- 21(1): "A person shall neither use, nor instigate the use of, a public electronic communications service for the purposes of making unsolicited calls for direct marketing purposes where— (a) the called line is that of a subscriber who has previously notified the caller that such calls should not for the time being be made on that line; or (b) the number allocated to a subscriber in respect of the called line is one listed in the register kept under regulation 26."
- Note: Regulation 21 says "subscriber", so it covers both individual and corporate subscribers. Automated calls (regulation 19) were not fetched.
- URL: https://www.legislation.gov.uk/uksi/2003/2426/regulation/21
- Date: latest revised version, most recent change 9 January 2019

### UK GDPR Article 21(2) to (4)
- 21(2): "Where personal data are processed for direct marketing purposes, the data subject shall have the right to object at any time to processing of personal data concerning him or her for such marketing, which includes profiling to the extent that it is related to such direct marketing."
- 21(3): "Where the data subject objects to processing for direct marketing purposes, the personal data shall no longer be processed for such purposes."
- 21(4): "At the latest at the time of the first communication with the data subject, the right referred to in paragraphs 1 and 2 shall be explicitly brought to the attention of the data subject and shall be presented clearly and separately from any other information."
- Title: UK GDPR (Regulation (EU) 2016/679 as retained), Article 21 "Right to object"
- URL: https://www.legislation.gov.uk/eur/2016/679/article/21
- Date: latest revised version, amended 5 February 2026

## 6. EU AI Act Article 50(1)
- Quote: "Providers shall ensure that AI systems intended to interact directly with natural persons are designed and developed in such a way that the natural persons concerned are informed that they are interacting with an AI system, unless this is obvious from the point of view of a natural person who is reasonably well-informed, observant and circumspect, taking into account the circumstances and the context of use."
- Quote, 50(5): "The information referred to in paragraphs 1 to 4 shall be provided to the natural persons concerned in a clear and distinguishable manner at the latest at the time of the first interaction or exposure."
- Title: Article 50: Transparency obligations for providers and deployers of certain AI systems
- Publisher: European Commission, AI Act Service Desk
- URL: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50
- Date: The page says "The text displayed here is based on the EUR-Lex consolidated version of the AI Act as at 27 July 2026". The Digital Omnibus on AI amended paragraph 7 only. Paragraph 1 is not marked as amended.
- Application date: UNVERIFIED. The Article 113 page (https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113) returned a "Sorry" block page, and EUR-Lex returned nothing. Neither was retried. From memory only: the original Article 113 applies most of the Act, including Article 50, from 2 August 2026. Whether the Digital Omnibus changed the Article 50 dates, for example with a grace period for 50(2) marking, has not been confirmed.

## 7. California SB 1001 bot disclosure (Bus. & Prof. Code 17941)
- leginfo is known to be blocked, so it was not tried.
- Secondary official source: a California Senate committee analysis paraphrases the law. It is not the statute text, so do not present it as a quote from the statute.
- Quote, "Existing law" paragraph 2: "Makes it unlawful for any person to use a bot to communicate or interact with another person in California online, with the intent to mislead the other person about its artificial identity for the purpose of knowingly deceiving the person about the content of the communication in order to incentivize a purchase or sale of goods or services in a commercial transaction or to influence a vote in an election. A person using a bot is not liable if the person discloses that it is a bot. This disclosure must be clear, conspicuous, and reasonably designed to inform persons with whom the bot communicates or interacts that it is a bot. (Bus. & Prof. Code, § 17941.)"
- Definition of bot: "an automated online account where all or substantially all of the actions or posts of that account are not the result of a person. (Bus. & Prof. Code, § 17940.)"
- Title: Senate Judiciary Committee analysis, AB 1609 (Zbur), "Customer service chatbots", 2025-2026 Regular Session
- Publisher: California State Senate, Judiciary Committee
- URL: https://sjud.senate.ca.gov/system/files/2026-06/ab-1609-zbur-sjud-analysis.pdf
- Date: bill version of 25 June 2026, hearing on 30 June 2026
- Pending bills, status unverified: AB 1609 would require large private businesses to disclose customer service chatbots. AB 410 (2025-26) would amend 17941. Neither bill's final status was checked.

## 8. FTC on AI claims: Operation AI Comply
- Quote, FTC Chair Lina M. Khan: "The FTC's enforcement actions make clear that there is no AI exemption from the laws on the books."
- Quote: "as part of its new law enforcement sweep called Operation AI Comply"
- Title: FTC Announces Crackdown on Deceptive AI Claims and Schemes
- Publisher: Federal Trade Commission (press release)
- URL: https://www.ftc.gov/news-events/news/press-releases/2024/09/ftc-announces-crackdown-deceptive-ai-claims-schemes
- Date: 25 September 2024
- Caveat: The page was read through WebFetch, because a direct curl request returned a "Page Not Found" stub. The quotes came through the summariser, so recheck the exact wording. The FTC is now under a different Chair. Whether the AI enforcement stance has changed since 2024 was not checked.
