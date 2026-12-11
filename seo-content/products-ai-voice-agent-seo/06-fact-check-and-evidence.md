# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (44 entries).

## Notes

- Not stated (blocked or unverified): Google CX Agent Studio billing and language counts, Dialpad agent docs (403), ElevenLabs SIP page (403), RingCentral product pages (404), California Penal Code 632, ICO telephone marketing guidance, FCC call-authentication page.
- Renamed products noted but not used: "Amazon Connect Customer", Google "CX Agent Studio", ElevenLabs "ElevenAgents", OpenAI GPT-Live (10 Sep 2026), Aircall AI Agent Studio from 17 Nov 2026, Dialpad joining forces with Ada.
- PCI guidance is the 2018 telephone payments information supplement (guidance, not the standard); no v4 requirement number printed.
- CFPB chatbot report is about text chatbots; used only as a regulator view on reaching a person.
- STIR/SHAKEN duty falls on voice service providers, not businesses; the page says so.
- No latency figures used (only vendor marketing claims were found).

## Appendix A · Vendor facts

Researched 10 Dec 2026. Quotes verbatim; UNVERIFIED = not read on primary page.

Method note: pages were read with a fetch tool that extracts text. Text in "quotes" was returned as verbatim page text. Lines marked (paraphrase) are the tool's summary of the primary page, not exact wording, so re-check before quoting them on the site. No prices are recorded here, only what billing is based on.

---

## A. Built into contact-centre and help desk platforms

### Amazon Connect (AI agents / agentic self-service)

**Renamed products:** The admin guide now says "Connect Customer admin website" and "Connect Customer AI agent intent", so the product appears as "Amazon Connect Customer". The pricing page uses the same name. UNVERIFIED (AWS AI agents page, search snippet only): "Functionality previously known as Amazon Q in Connect is simply one of our AI agents."

Source: "Use agentic self-service - Amazon Connect", https://docs.aws.amazon.com/connect/latest/adminguide/agentic-self-service.html. No date shown.
- What it is: "Agentic self-service enables AI agents to autonomously resolve customer issues across voice and chat channels."
- Old and new approaches: "Unlike legacy self-service, where the AI agent returns control to the contact flow when a custom tool is selected, agentic self-service uses orchestrator AI agents that can reason across multiple steps, invoke MCP tools to take actions on behalf of customers, and maintain a continuous conversation until the issue is resolved or escalation is needed."
- Actions: "MCP tool integration – Connect to backend systems through Model Context Protocol (MCP) tools to take actions such as looking up order status, processing refunds, and updating records."
- Permissions: "AI agents use the same security profile framework as human agents, controlling which tools the AI agent can access."
- Transfer to people: "By default, the `SelfServiceOrchestrator` AI agent includes `Complete` (to end the interaction) and `Escalate` (to transfer to a human agent)."
- Handing over context: "The following example shows how to replace the default Escalate tool with a custom version that captures escalation reason, summary, customer intent, and sentiment. This additional context gives human agents a head start when they pick up the conversation."
- Routing: "Escalate – Route to a Set working queue and Transfer to queue block to transfer the contact to a human agent."
- Lex is still part of the setup: "When a Return to Control tool is invoked, the tool name and its input parameters are stored as Amazon Lex session attributes". The example flow image is captioned "Get customer input with a Lex bot."
- Testing: "Constant tools return a configured static string value to the AI agent when invoked." They are "useful for testing and rapid iteration during development, allowing you to simulate tool responses without connecting to backend systems."
- UNVERIFIED (AWS What's New, Nov 2025, search snippet only): "With integration with advanced speech models from Amazon Nova Sonic, voice self-service experiences now deliver more natural and adaptive interactions."

Source: Amazon Connect pricing, https://aws.amazon.com/connect/pricing/. No date shown (footer says "© 2026").
- Billing basis: "per voice min (standard telephony rates apply)". The page says there are "no seat-based licensing requirements, and no tokens." (paraphrase) The page does not name a separate billing unit for AI agents. A customer quote on the page says "all of the AI capability is included in that platform cost".

Not found: languages, how recordings are kept, and data use for training.

### Google Cloud (CX Agent Studio / Conversational Agents, Google Telephony Platform)

**Renamed products:** Google's documentation and pricing pages now use the names "CX Agent Studio" and "Gemini Enterprise for Customer Experience". The pricing URL is /products/gemini-enterprise-for-customer-experience/cx-agent-studio/pricing and its title is "CX Agent Studio Pricing | Google Cloud". The telephony page also names "CX Agent Studio console" and "Dialogflow CX telephony documentation". I did not find a page that states the rename from Customer Engagement Suite.

Source: Google Telephony Platform, https://docs.cloud.google.com/customer-engagement-ai/conversational-agents/ps/deploy/google-telephony-platform. The tool returned no title and no date.
- Numbers: "Standard PSTN (Public Switched Telephone Network) phone numbers are supported for the `us` multi-region."
- Virtual numbers: "Virtual phone numbers can't be dialed directly from standard PSTN phones." The section on SIP trunks is headed "Connect a virtual phone number to an SBC over a SIP trunk".
- Transfer to people: "If the agent needs to escalate the call to a human agent and drop off the call, a SIP REFER should be used."
- Interruptions: "allow users to interrupt the agent mid-response."
- UNVERIFIED (search snippet from Dialogflow CX docs): use a SIP INVITE "if the agent needs to escalate the call to a human agent and stay on the call so that Agent Assist features can be used."

UNVERIFIED (the pricing page body did not load; snippets only):
- Billing basis: per session. "A session is a conversation between an end-user and an agent, and can be a chat, voice or mixed session." Long voice conversations move to a per-second overage. Evaluations and monitoring are described as included in the session price.
- Languages: marketing copy says "over 40 languages".

Not found: recording storage, data use for training, testing.

### Microsoft (Dynamics 365 Contact Center voice channel and Copilot Studio voice agents)

**Renamed products:** "Copilot Studio bot is renamed as Copilot agent (agent or AI agent). Human agent is now renamed as customer service representative (service representative or representative)." (voice channel page)

Source: "Introduction to the voice channel | Microsoft Learn", https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/voice-channel. Updated 2026-11-12.
- Platform: "The voice channel is built, owned, and operated completely by Microsoft." It "is built on Microsoft Azure Communication Services".
- Listed features: "Transfer to external phone number", "Phone number provisioning and management", "Real-time transcription and recording", "Monitoring and barging", "No-code virtual agent as IVR".
- Building agents: "The process to create and deploy a conversational interactive voice response (IVR) agent is the same as the process to create and deploy a chat agent."
- Disclosure: "You can configure audible AI disclosures at the start of voice interactions."

Source: "Use interactive voice response in your agents - Microsoft Copilot Studio", https://learn.microsoft.com/en-us/microsoft-copilot-studio/voice-overview. Updated 2026-11-02.
- "Copilot Studio supports interactive voice response (IVR) capabilities through two types of voice-enabled agents: basic voice agents and real-time voice agents."
- "Voice agents support speech and dual-tone multi-frequency (DTMF) input, context variables, call transfer, and speech and DTMF customization."
- Phone numbers: "With Azure Communication Services, you can get a new phone number or use an existing phone number."

Source: "Real-time agents overview - Microsoft Copilot Studio", https://learn.microsoft.com/en-us/microsoft-copilot-studio/voice-realtime-voice-agents. Updated 2026-10-20.
- "For voice channels, real-time agents support fully voice-driven interactions over PSTN and SIP, including dual tone multifrequency (DTMF) input, barge-in, voice activity detection (VAD), and other telephony capabilities."
- Languages: "Multilingual support | Understands and responds in multiple languages." No list of languages is given.
- Actions: "Connects with CRMs, knowledge bases, APIs, and Power Automate flows."
- Models: "This feature uses GPT-Realtime, GPT-Realtime-Mini (Preview), or GPT-5-Chat (Preview)."
- Data location: "EU Data Boundary customers can use GPT-5-Chat (Preview) with in-region data processing but can't use GPT-Realtime or GPT-Realtime-Mini (Preview) because those models require cross-geo processing." Also: "Data storage stays in the AI resource's Azure geography."
- Transcript limit: "Conversation transcript logging for Text LLM voice agents is limited. Some conversation turns and agent responses might not be captured in call transcripts, which can affect analytics and monitoring."
- Preview status: "Real-time agents is in preview for digital messaging channels."
- Billing: the page points to the Copilot Studio Licensing Guide and the Dynamics 365 Licensing Guide. It does not state a billing unit, and I did not read either guide.

### Zendesk (voice AI agents)

Source: "About voice AI agents", https://support.zendesk.com/hc/en-us/articles/10169333291290-About-voice-AI-agents. The tool returned no title tag and no date. Search snippets also show an EAP-titled version of this article.
- Requirements (paraphrase): available on All Suites plans. Support requires "Talk Team, Professional, or Enterprise". Contact Center is an add-on.
- How calls connect (paraphrase): with Zendesk Voice, calls to a number assigned to the AI reach the AI agent before the number's standard routing. With Zendesk Contact Center, the Amazon Connect contact flow sends callers to the AI agent module.
- Transfer to people: on escalation the AI agent records context, including "a transcript, summary, and ticket fields updated through actions." The call then returns to your configured routing.
- Actions: "Follow a procedure and perform actions to complete a task".
- Testing (paraphrase): you can test the call from the AI agents workspace before go-live. Test "every configured language".
- Billing basis: voice AI agent calls "can consume automated resolutions." Zendesk Voice charges include "call recording when enabled" (paraphrase), plus telephony usage and AI agent connection time.
- Limits: they are "not intended to be used to evaluate and classify emergency calls". They are not available with Talk Partner Edition.

Source: "Configuring multi-language support for voice AI agents – Zendesk help", https://support.zendesk.com/hc/en-us/articles/10588277182618-Configuring-multi-language-support-for-voice-AI-agents. No date shown.
- "Voice AI agents support the languages and locales in the following table." (The tool counted 44 languages in the table.)
- "Customers can request to switch languages at any point during a conversation."
- "Route callers to the right language based on phone number, caller information, or customer preference."
- Conflict: Zendesk's earlier EAP announcement (search snippet, UNVERIFIED) listed 10 languages.

Not found: data use for training, recording retention period.

### Intercom Fin Voice

Source: "Deploy Fin Voice | Intercom Help", https://www.intercom.com/help/en/articles/10697275-deploy-fin-voice. The page says "Updated this week" and shows no exact date.
- Numbers: "US numbers are ready straight away." (paraphrase) Other countries usually need registration documents first.
- SIP: "SIP takes a few weeks to set up, because your provider has to configure it on their side."
- Call forwarding: "Setup is estimated at the same day, though you may need extra support to set up call routing."
- Transfer to people: "When a caller needs a person, it hands the call to the right team with full context."
- Recordings: every call appears in the Inbox with "Call recording: the recording of the call." and "Call transcript: the full speech-to-text of the call."
- Testing: "Test with a method that keeps customers out, such as a number you don't publish." (paraphrase) Calls in the Voice testing tab and the Preview panel are not billed.
- Languages (paraphrase): runs on "Apex Flash 2.0" in US- and EU-hosted workspaces, for seven languages.
- Billing basis (paraphrase): billed on outcomes, not minutes. "Your first 14 days of Fin Voice outcomes are free, starting the first time you set Fin live."

Source: "Set up Fin Voice escalation and handover | Intercom Help", https://www.intercom.com/help/en/articles/18526016-set-up-fin-voice-escalation-and-handover. The page says "Updated over 2 weeks ago". Screenshots are dated 2026-11-20.
- "Fin rings a selected team." "Voicemail fallback is optional."
- "Fin offers a callback and records a message."
- "Fin passes context to a reusable phone workflow."
- "When the caller reaches a teammate or voicemail, Fin Voice adds a summary to the conversation."

UNVERIFIED (snippets): Intercom has call-forwarding guides for Zoom, Aircall, CXone, Amazon Connect, Talkdesk and Zendesk Talk. Fin Voice must be hosted in the US, EU or AU region.

Not found: data use for training, retention.

### Twilio ConversationRelay

Source: "TwiML™ Voice: <ConversationRelay>", https://www.twilio.com/docs/voice/twiml/connect/conversationrelay. dateModified December 4, 2026.
- "Conversation Relay handles the complexities of live, synchronous voice calls". (paraphrase) It handles speech-to-text, text-to-speech and session management.
- "`<ConversationRelay>` connects to your AI application through a WebSocket." Twilio does not supply the LLM; you bring your own.
- Interruptions: "Specifies if caller speech can interrupt TTS playback." (paraphrase) The interruptible setting takes none, dtmf, speech or any, and the default is any.
- Languages: "The language of STT and TTS." (paraphrase) The default is en-US. Use the nested <Language> element for more than one language.
- Transfer to people (paraphrase): the end-session message can carry `handoffData`, and Twilio then calls the `action` URL. You build the transfer yourself in TwiML or Studio.
- UNVERIFIED (changelog snippet, Oct 28, 2026): mentions dynamic configuration and application reconnect.

Source: Twilio Voice pricing (US), https://www.twilio.com/en-us/voice/pricing/us. No date shown.
- Billing basis: listed under "Intelligent service pricing" as "Conversation Relay | / min", which is per minute. The page does not say whether this is on top of normal call minutes.

Not found: recording retention, data use for training, testing tools.

---

## B. Phone-system add-ons

### Aircall AI Voice Agent

**Product change:** "Every agent you create now has the new AI Agent Studio experience." Agents created before 17 November 2026 are tagged "Legacy".

Source: "Aircall Help Center | Configuring your AI Voice Agent (legacy experience)", https://support.aircall.io/en-gb/articles/31087471863325. No date shown, apart from the 17 Nov 2026 cutoff.
- Transfer setup: "your call flow must include a routing step placed immediately after the AI Voice Agent." (paraphrase) The transfer settings are Immediate, Help first and After intake questions.
- Limit: "If the agent is assigned to multiple numbers, transfer branches are not available."
- Actions: "Create custom API integrations that your AI Voice Agent can execute during calls." This feature is in Beta. It supports API Key, Bearer Token and Basic auth.
- Testing: "Click Start test call at any time to run a mock conversation." (paraphrase) Test calls do not cover real inbound call flows, real transfers or intake logging.
- Languages (paraphrase): about 20 languages are listed for voices. "By default, the agent uses informal address unless you specify otherwise in the Knowledge base."
- Billing basis (paraphrase): based on usage in minutes, not on the number of agents. The tracker shows "minutes used against your alert threshold".
- UNVERIFIED (search snippets from other Aircall help pages): "Billing is based on usage, measured in minutes." "Calls shorter than 15 seconds are not billable." "Reaching the threshold does not pause or interrupt your AI Voice Agent service."
- UNVERIFIED (snippets): Aircall marketing says 38 languages, with an older page saying 24. Marketing lists "Warm transfer — Live handoff to a rep, with context."

Not found on a primary page: recording retention, data use for training.

### Dialpad AI agents

**Company change:** the site banner says "Dialpad and Ada are joining forces to build the future of customer work."

- BLOCKED: "Create an Agentic AI Agent", https://help.dialpad.com/docs/create-an-agentic-ai-agent, returned HTTP 403.
- UNVERIFIED (snippet from that page): "You can connect an Agentic AI Agent to any voice target: Department, Mainline, or a Contact Center." Only Company or Office Admins can create one.

Source: "AI Receptionist: Intelligent 24/7 Virtual Call Answering | Dialpad", https://www.dialpad.com/AI-voice/. This URL lands on the AI Receptionist page. No date shown.
- "the handoff happens with full context already captured, so the caller doesn't have to repeat themselves."
- It "can book appointments directly on qualifying calls."
- The page does not state languages or the billing basis.

UNVERIFIED (Dialpad AI help snippet): English, Spanish, French and Japanese are generally available for Dialpad AI. Other languages are Early Adopter. This covers Dialpad AI in general, not necessarily the voice agent.

### RingCentral AI Receptionist (AIR)

Source: "RingCentral AI Receptionist Release Notes | RingCentral Support", https://support.ringcentral.com/ca/en/release-notes/ai-receptionist.html. Latest release shown is September 23, 2026.
- "Callers can now interact with AIR in Japanese."
- "AIR now asks once what they need and resolves the request with an enabled skill when it can." This applies when a caller asks for a person without giving a reason.
- "When a caller's request could match more than one Transfer by Context rule, AI Receptionist now asks clarifying questions..."
- "Admins can now receive an email summary after every AI Receptionist call."
- The page has no information on testing or billing basis.

BLOCKED: the product pages ringcentral.com/air and www.ringcentral.com/air.html returned 404 to the fetch tool.
UNVERIFIED (snippets):
- Marketing says "10+ languages" and that it switches language mid-call.
- On transfer, "AI Receptionist provides caller details and a call summary".
- Transfers can go to users, extensions, queues or external numbers.
- A June 2025 release note says the AIR licence includes a bundle of minutes, so billing is a licence plus minute bundles.

---

## C. Developer platforms

### OpenAI (Realtime API and GPT-Live)

**New product:** "GPT-Live" appears alongside the Realtime API. The SIP guide has separate GPT-Live and Realtime sections. Model ids in the examples are "gpt-live-1" and "gpt-realtime-2.1". No page says the Realtime API is retired. Beta integrations are told: "If you still have a beta Realtime integration, migrate it to the GA interface before moving forward with new work."

Source: "Telephony and SIP", https://developers.openai.com/api/docs/guides/realtime-sip. No date shown.
- "Connect incoming and outgoing phone calls to GPT-Live through a SIP trunk."
- "Use a SIP trunking provider, such as Twilio, to connect a phone number to GPT-Live." OpenAI does not supply phone numbers.
- "SIP signaling uses TLS, and GPT-Live requires SRTP for call audio."
- Transfer: "The transfer target becomes the SIP `Refer-To` header". This is a SIP REFER, so it is a cold transfer.
- Accepting calls (Realtime): "Use the Accept call endpoint to approve the inbound call and configure the realtime session that will answer it."
- Compliance: "You are responsible for ensuring that your and your End Users' API use complies with all applicable laws and regulations,"

Source: "Getting started with the Realtime API", https://developers.openai.com/api/docs/guides/realtime. No date shown.
- "The model works directly with audio, maintains conversation state, and can call tools."
- "The session connects over WebRTC in the browser or WebSocket on the server."
- It suits "voice agents that need barge-in, low first-audio latency, natural turn taking, and realtime tool use."

Source: "Build more natural voice experiences with GPT-Live-1 in the API", https://openai.com/index/introducing-gpt-live-1-in-the-api/. Dated September 10, 2026.
- "capable of listening and speaking at the same time."
- "can delegate reasoning and tool calls to a backend text model". (paraphrase) The page names GPT-6 Astra or a third-party model.
- Languages: voices are expanding "across accents, dialects, and languages". (paraphrase) More languages are coming over the next months.

Source: "Data controls in the OpenAI platform", https://developers.openai.com/api/docs/guides/your-data. No date shown.
- "data sent to the OpenAI API is not used to train or improve OpenAI models." (paraphrase) Training use only happens if you opt in.
- "abuse monitoring logs are generated for all API feature usage and retained for up to 30 days."
- Zero Data Retention: "Currently, these controls are subject to prior approval by OpenAI."
- (paraphrase of the table) /v1/realtime keeps abuse-monitoring logs for 30 days, stores no application state and is ZDR eligible. /v1/live/sessions stores application state "None, or 30 days if stored" and is ZDR eligible "Yes, with limitations below".

Source: OpenAI API pricing, https://developers.openai.com/api/docs/pricing. No date shown.
- Billing basis: "GPT-Live bills voice sessions per second." (paraphrase) There are separate Active and Standby rates. gpt-realtime models are billed per token, with separate rates for audio and text input and output.

Not found: a list of languages, testing tools.

### ElevenLabs Agents (ElevenAgents)

**Renamed product:** the docs now use "ElevenAgents" at the /docs/eleven-agents/ path. The older /docs/agents-platform/ path still serves the same page. The page I read does not mention the old name "Conversational AI".

Source: "ElevenAgents", https://elevenlabs.io/docs/eleven-agents/overview (also /docs/agents-platform/overview). No date shown.
- Telephony: "Integrate with existing telephony infrastructure" and "Native Twilio integration for phone calls".
- Languages: "Select from 10,000+ voices across 31 languages with customization options." The same page also says "A low-latency Text to Speech (TTS) model across 10,000+ voices and 70+ languages." The two numbers conflict.
- Actions: "Enable agents to call clients & APIs to perform actions".
- Testing: "Create and run automated tests for your agents".
- Retention: "Set retention policies for conversations and audio".

Source: "Conversation flow", https://elevenlabs.io/docs/agents-platform/customization/conversation-flow. No date shown.
- "Interruption handling determines whether users can interrupt your assistant while it's speaking."
- "Turn eagerness controls how quickly your assistant responds to user input during conversation."
- "Background voices are a major cause of incorrect transcripts and false interruptions."

Source: "Transfer to number", https://elevenlabs.io/docs/eleven-agents/customization/tools/system-tools/transfer-to-human. No date shown.
- Conference (the default): "calls the destination and places the caller and human operator into a conference room".
- Warm transfer: "Transfers the call summarizing the situation for the human operator receiving the call."
- Cold transfer: "Transfers the call directly without the summary of the situation to the human operator receiving the call."
- SIP REFER: "Uses the SIP REFER protocol to transfer calls directly to the destination." (paraphrase) This works only when the trunk allows REFER. Custom SIP headers and UUI can carry data such as a CRM ID.

Source: "Zero Retention Mode (per-agent)", https://elevenlabs.io/docs/eleven-agents/customization/privacy/zrm. No date shown.
- "This feature can be enabled on a per-agent basis for workspaces that do not have ZRM enforced globally."
- It ensures "no Personally Identifiable Information (PII) is logged during or stored after a call."
- "Enabling Zero Retention Mode may impact ElevenLabs' ability to debug call-related issues for the specific agent."
- UNVERIFIED (enterprise ZRM page, snippet): ZRM is for select enterprise customers. ElevenLabs has contracts that stop its third-party LLM providers from training on customer content.

BLOCKED: the SIP trunk page https://elevenlabs.io/docs/agents-platform/phone-numbers/sip-trunk returned 403.
Not found: billing basis (the agent pricing page was not read).

### Vapi

Source: "Configure assistant-based warm transfer", https://docs.vapi.ai/calls/assistant-based-warm-transfer. No date shown.
- "Assistant-based warm transfer places the customer on hold while a transfer assistant calls the destination."
- "Use this mode when the destination must accept the call or receive context before speaking with the customer."
- (paraphrase) A Summary Plan can generate a conversation summary for the operator.
- "GPT-Live supports only blind transfers, and only on Twilio and Vapi SIP calls."

Source: "Import number from Twilio", https://docs.vapi.ai/phone-numbers/import-twilio. No date shown.
- "In this guide, you'll learn how to add a new or existing Twilio number to Vapi."
- UNVERIFIED (snippets from docs.vapi.ai/advanced/sip/sip-trunk): you can use a "BYO SIP Trunk Number". Guides exist for Twilio, Telnyx, Plivo, Bandwidth and others.

Source: "Speech configuration", https://docs.vapi.ai/customization/speech-configuration. No date shown.
- "The Stop Speaking Plan defines when the assistant stops talking after detecting customer speech."
- "Increase it to avoid interruptions by brief acknowledgments like "okay" or "right"."
- UNVERIFIED (snippet): Vapi's multilingual guide says to list every language in the system prompt.

Source: "Data Flow", https://docs.vapi.ai/security-and-privacy/data-flow. No date shown.
- (paraphrase) By default Vapi stores "Call recordings (configurable retention)" and "Full transcripts with timestamps".
- "Custom storage is optional; call recordings, transcripts, and logs are retained by default in Vapi's private HIPAA-compliant storage."
- The page does not say whether call data is used for training.

Source: "Simulations overview", https://docs.vapi.ai/observability/simulations-overview. No date shown.
- "Simulations are automated tests that run an AI tester through a real conversation"
- Chat mode "Finishes faster and costs less because it skips speech synthesis and transcription."
- UNVERIFIED (snippet): "Test Suites is being deprecated. It will be replaced by Simulations".

Source: Vapi pricing, https://vapi.ai/pricing. No date shown. (The docs page docs.vapi.ai/pricing returned 404.)
- Billing basis: you "pay only for the minutes that run". Models are "pass-through at cost" with "Provider costs with no markup". Telephony is "Charged by provider, not Vapi". Add-ons include "Extra concurrent call lines beyond your package default".
- UNVERIFIED (docs snippet): "Bring your own API keys for providers, Vapi makes requests on your behalf."

### Retell AI

Source: "Transfer call tool (single & multi-prompt agents)", https://docs.retellai.com/build/single-multi-prompt/transfer-call. No date shown.
- Cold transfer: "The call goes straight to the destination and your agent drops off right away"
- Warm transfer: "Your agent stays on the line after dialing the destination." "The agent then waits until a real person starts speaking before it debriefs"
- Whisper message: "A message spoken privately to the destination. The caller cannot hear it."
- Agentic transfer: "The transfer agent is given the original conversation automatically, so you don't pass it anything."

Source: "Purchase phone number", https://docs.retellai.com/deploy/purchase-number. No date shown.
- "Retell manages these numbers, so you don't have to set up any telephony infrastructure."
- "Yes. Connect your own telephony provider through custom telephony, or import an existing number into Retell."

Source: "Set language for your agent", https://docs.retellai.com/agent/language. No date shown.
- "The combinations change as providers add coverage, so the dashboard is the source of truth."
- "Speech recognition often confuses closely related languages."

Source: "Data Retention Policy", https://docs.retellai.com/accounts/data-retention. No date shown.
- "Retell allows you to configure a data retention period per agent."
- "By default, data is kept indefinitely (no automatic deletion)."
- "The retention period applies regardless of which data storage mode you select." (paraphrase) The modes are Everything, Everything except PII, and Zero Data Retention.

Source: "Data Storage Settings", https://docs.retellai.com/accounts/privacy-disable. No date shown.
- "You can opt out of sensitive data storage at any time."
- "Retell deletes the raw recording, transcript, and log files about 10 minutes after post-call processing ends."
- For training use, the page refers you to the "Security and compliance" page, which I did not read.

Source: "Simulation testing", https://docs.retellai.com/test/simulation-testing. No date shown.
- "A simulation test runs a saved scenario against your agent without placing a call, and grades each run pass or fail."
- "Both the AI caller and the grader are LLMs, so the same test can pass one run and fail the next."

Source: "AI Phone Agent Pricing | Retell AI", https://www.retellai.com/pricing. No date shown (copyright 2026).
- Billing basis: "Each call is tracked to the nearest second." (paraphrase) Billing is pay-as-you-go per minute. The parts are a platform fee, the LLM, the voice, telephony and optional add-ons. Phone numbers and extra concurrency are billed monthly. "Billing stops for the AI agent after a transfer" (paraphrase), but telephony continues.
- Interruption handling: not read on a primary page.

---

## Blocked or failed fetches

- https://help.dialpad.com/docs/create-an-agentic-ai-agent: 403
- https://elevenlabs.io/docs/agents-platform/phone-numbers/sip-trunk: 403
- https://ringcentral.com/air and https://www.ringcentral.com/air.html: 404 (and the ?bmid variant)
- https://docs.vapi.ai/calls/call-forwarding and https://docs.vapi.ai/pricing: 404
- https://docs.retellai.com/accounts/data-storage: 404 (the privacy-disable page was used instead)
- https://developers.openai.com/api/docs/guides/gpt-live: 404
- Google CX Agent Studio pricing: the page body did not load (title only)


## Appendix B · Rules

# AI voice agent: rules (researched 10 Dec 2026)

Method: each quote below was copied from the primary page's own text, fetched on 10 Dec 2026 (raw HTML or PDF text extraction). VERIFIED = the quoted text was seen on that page. UNVERIFIED = the page could not be read.

---

## 1. FCC Declaratory Ruling FCC 24-17: AI voices are "artificial" voices under the TCPA

- **Title:** Declaratory Ruling, *In the Matter of Implications of Artificial Intelligence Technologies on Protecting Consumers from Unwanted Robocalls and Robotexts*, CG Docket No. 23-362, FCC 24-17
- **Publisher:** Federal Communications Commission
- **URL:** https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf
- **Date shown:** "Adopted: February 2, 2024", "Released: February 8, 2024"
- **Status:** VERIFIED (PDF text)

Para. 2:
> "In this Declaratory Ruling, we confirm that the TCPA's restrictions on the use of "artificial or prerecorded voice" encompass current AI technologies that generate human voices. As a result, calls that use such technologies fall under the TCPA and the Commission's implementing rules, and therefore require the prior express consent of the called party to initiate such calls absent an emergency purpose or exemption."

Para. 5:
> "Therefore, callers must obtain prior express consent from the called party before making a call that utilizes artificial or prerecorded voice simulated or generated through AI technology."

> "They are "artificial" voice messages because a person is not speaking them"

Para. 9 (identification and opt-out):
> "In addition, our rules require that all artificial or prerecorded voice messages must provide certain identification and disclosure information for the entity responsible for initiating the call. In every case where the artificial or prerecorded voice message includes or introduces an advertisement or constitutes telemarketing, it must also offer specified opt-out methods for the called party to make a request to stop calling that telephone"

Date to get right: the ruling was **adopted 2 Feb 2024** and **released 8 Feb 2024**. Do not say it was "passed" or call it a new law. It applies the existing TCPA.

---

## 2. 47 U.S.C. 227(b)(1): consent for artificial or prerecorded voice calls

- **Title:** 47 U.S. Code § 227 - Restrictions on use of telephone equipment
- **Publisher:** Legal Information Institute, Cornell Law School
- **URL:** https://www.law.cornell.edu/uscode/text/47/227
- **Date shown:** No date shown
- **Status:** VERIFIED

> "(1) Prohibitions It shall be unlawful for any person within the United States, or any person outside the United States if the recipient is within the United States— (A) to make any call (other than a call made for emergency purposes or made with the prior express consent of the called party) using any automatic telephone dialing system or an artificial or prerecorded voice— ... (iii) to any telephone number assigned to a paging service, cellular telephone service, specialized mobile radio service, or other radio common carrier service, or any service for which the called party is charged for the call, unless such call is made solely to collect a debt owed to or guaranteed by the United States;"

> "(B) to initiate any telephone call to any residential telephone line using an artificial or prerecorded voice to deliver a message without the prior express consent of the called party, unless the call is initiated for emergency purposes, is made solely pursuant to the collection of a debt owed to or guaranteed by the United States, or is exempted by rule or order by the Commission under paragraph (2)(B);"

### 2a. FCC implementing rule, 47 CFR 64.1200 (telemarketing needs written consent; ID at start of message)

- **Title:** 47 CFR § 64.1200 - Delivery restrictions
- **Publisher:** Legal Information Institute, Cornell Law School
- **URL:** https://www.law.cornell.edu/cfr/text/47/64.1200
- **Date shown:** No date shown
- **Status:** VERIFIED

(a)(2):
> "Initiate, or cause to be initiated, any telephone call that includes or introduces an advertisement or constitutes telemarketing, using an automatic telephone dialing system or an artificial or prerecorded voice, to any of the lines or telephone numbers described in paragraphs (a)(1)(i) through (iii) of this section, other than a call made with the prior express written consent of the called party ..."

(b)(1)-(2):
> "(b) All artificial or prerecorded voice telephone messages shall: (1) At the beginning of the message, state clearly the identity of the business, individual, or other entity that is responsible for initiating the call. ... (2) During or after the message, state clearly the telephone number (other than that of the autodialer or prerecorded message player that placed the call) of such business, other entity, or individual."

Buyer settings: consent records for outbound calls (written consent for telemarketing); opening line that names the business; callback number; opt-out handling.

---

## 3. Call recording consent

### 3a. US federal one-party consent, 18 U.S.C. 2511(2)(d)

- **Title:** 18 U.S. Code § 2511 - Interception and disclosure of wire, oral, or electronic communications prohibited
- **Publisher:** Legal Information Institute, Cornell Law School
- **URL:** https://www.law.cornell.edu/uscode/text/18/2511
- **Date shown:** No date shown
- **Status:** VERIFIED

> "(d) It shall not be unlawful under this chapter for a person not acting under color of law to intercept a wire, oral, or electronic communication where such person is a party to the communication or where one of the parties to the communication has given prior consent to such interception unless such communication is intercepted for the purpose of committing any criminal or tortious act in violation of the Constitution or laws of the United States or of any State."

### 3b. All-party state example: Florida s. 934.03(2)(d)

- **Title:** The 2025 Florida Statutes, Section 934.03 (Interception and disclosure of wire, oral, or electronic communications prohibited)
- **Publisher:** The Florida Senate (flsenate.gov), official statutes
- **URL:** https://www.flsenate.gov/Laws/Statutes/2025/934.03
- **Date shown:** 2025 edition of the Florida Statutes (no page date)
- **Status:** VERIFIED

> "(d) It is lawful under this section and ss. 934.04-934.09 for a person to intercept a wire, oral, or electronic communication when all of the parties to the communication have given prior consent to such interception."

### 3c. California Penal Code 632

- **URL tried:** https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=632.
- **Status:** UNVERIFIED. The site returned a Cloudflare challenge page. Do not quote it. Use Florida as the all-party example.

Buyer settings: a recording notice at the start of every call (it meets all-party states as well as one-party ones), and a way to turn recording off.

---

## 4. UK: PECR regulation 19 (automated calling systems)

- **Title:** The Privacy and Electronic Communications (EC Directive) Regulations 2003, regulation 19 "Use of automated calling systems" (S.I. 2003/2426)
- **Publisher:** legislation.gov.uk (The National Archives)
- **URL:** https://www.legislation.gov.uk/uksi/2003/2426/regulation/19
- **Date shown:** Latest revised version; amendment dates 26/05/2011 and 16/05/2016. The page says: "There are currently no known outstanding effects for ... Section 19."
- **Status:** VERIFIED

> "(1) A person shall neither transmit, nor instigate the transmission of, communications comprising recorded matter for direct marketing purposes by means of an automated calling or communication system except in the circumstances referred to in paragraph (2)."

> "(2) Those circumstances are where— (a) the called line is that of a subscriber who has previously notified the caller that for the time being he consents to such communications being sent by, or at the instigation of, the caller on that line; and (b) the person transmitting, or instigating the transmission of, such communications— (i) does not prevent presentation of the identity of the calling line on the called line; or (ii) presents the identity of a line on which he can be contacted."

> "(4) For the purposes of this regulation, an automated calling system is a system which is capable of— (a) automatically initiating a sequence of calls to more than one destination in accordance with instructions stored in that system; and (b) transmitting sounds which are not live speech for reception by persons at some or all of the destinations so called."

- **ICO telephone marketing guidance:** https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/telephone-marketing/ : UNVERIFIED (HTTP 403 / Cloudflare challenge). Nothing is quoted from it.
- **Ofcom:** not fetched.

Buyer settings (UK): prior consent before outbound automated marketing calls, and caller line identity shown (not withheld).

---

## 5. EU AI Act Article 50(1) disclosure and when it applies (Article 113 as amended)

- **Title:** Article 50: Transparency obligations for providers and deployers of certain AI systems
- **Publisher:** AI Act Service Desk, European Commission
- **URL:** https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50
- **Date shown:** "The text displayed here is based on the EUR-Lex consolidated version of the AI Act as at 27 July 2026." Amendments by the "Digital Omnibus on AI" are marked NEW or AMENDED. Para. 50(1) is not marked as amended.
- **Status:** VERIFIED

Art. 50(1):
> "1. Providers shall ensure that AI systems intended to interact directly with natural persons are designed and developed in such a way that the natural persons concerned are informed that they are interacting with an AI system, unless this is obvious from the point of view of a natural person who is reasonably well-informed, observant and circumspect, taking into account the circumstances and the context of use."

Art. 50(5), when and how the information must be given (seen on the page, wording ends):
> "... in a clear and distinguishable manner at the latest at the time of the first interaction or exposure. The information shall conform to the applicable accessibility requirements."

- **Title:** Article 113: Entry into force and application
- **URL:** https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113
- **Date shown:** same consolidated text "as at 27 July 2026"
- **Status:** VERIFIED

> "It shall apply from 2 August 2026. However: AMENDED (a) Chapters I and II shall apply from 2 February 2025, with the exception of Article 5(1), first subparagraph, points (ba) and (bb), and Article 5(1a) and (1b) which shall apply from 2 December 2026; (b) Chapter III Section 4, Chapter V, Chapter VII and Chapter XII and Article 78 shall apply from 2 August 2025, with the exception of Article 101; AMENDED (c) Chapter III, Sections 1, 2, and 3, with the exception of Article 6(5), shall apply from: AMENDED (i) 2 December 2027 as regards AI systems classified as high-risk pursuant to Article 6(2) and Annex III; and AMENDED (ii) 2 August 2028 as regards AI systems classified as high-risk pursuant to Article 6(1) and Annex I; NEW (d) Articles 102 to 110 shall apply from 27 July 2026."

Date to get right: Article 50 is in Chapter IV, which none of the exceptions name. It therefore falls under the general date: **applies from 2 August 2026**, so it is already in force as of 10 Dec 2026. The Omnibus moved the high-risk dates to 2 Dec 2027 and 2 Aug 2028. It did not move Article 50(1).

Buyer setting: an AI disclosure at the start of each call ("you're speaking with an AI assistant").

---

## 6. PCI DSS: card numbers taken by phone and call recordings

- **Title:** Information Supplement: Protecting Telephone-Based Payment Card Data, Version 3.0
- **Publisher:** PCI Security Standards Council (Protecting Telephone-Based Payments Special Interest Group)
- **URL:** https://listings.pcisecuritystandards.org/documents/Protecting_Telephone_Based_Payment_Card_Data_v3-0_nov_2018.pdf
- **Date shown:** "November 2018" (v3.0; v2.0 was March 2011)
- **Status:** VERIFIED (PDF text)

> "PCI DSS also makes clear that even if encryption technologies are in place, an entity should not store sensitive authentication data after authorization. For all telephone environments, sensitive authentication data (SAD) includes the card security code/value that may be taken during a telephone call."

> "If SAD is received and recorded, the entity MUST render all data unrecoverable upon completion of the authorization process."

> "If SAD contained within audio recordings can be digitally queried—if SAD is easily accessible—it must not be stored."

> "Use strong cryptography to protect any CHD that is stored—for example, in audio recordings or in a database—or otherwise render the stored data unreadable—for example, via truncation or hashing. Sensitive authentication data (SAD) must not be stored after authorization, even if encrypted. This applies even where there is no PAN in the environment."

> "Restrict access to call-recording and CRM data containing CHD to only those with a business need."

> "In all cases where calls may be intentionally recorded, entities should ensure that sensitive authentication data is not stored after authorization"

> "it is trivial for an attacker to convert audio into queryable data."

Caveats:
- The supplement says of itself: "Information provided here does not replace or supersede requirements in any PCI SSC Standard." Call it guidance, not the standard.
- It cites "PCI DSS Requirement 3.2", which is v3.x numbering. In PCI DSS v4.0.1 the requirement numbers are different. Do not print a v4 requirement number without checking it.
- A voice agent transcribes audio, so card data can end up in transcripts and LLM logs as well as recordings. This is our own inference, not a quote.

Buyer settings: pause or redact recording and transcripts during card capture, or hand off to DTMF or IVR payment capture; restrict access to recordings.

---

## 7. Reaching a human / people the bot fails (CFPB)

- **Title:** Chatbots in consumer finance
- **Publisher:** Consumer Financial Protection Bureau
- **URL:** https://www.consumerfinance.gov/data-research/research-reports/chatbots-in-consumer-finance/chatbots-in-consumer-finance/
- **Date shown:** June 6, 2023
- **Status:** VERIFIED, with one limit. The site blocked a raw fetch, so these quotes come from the WebFetch tool's reading of the page. Spot-check the exact wording in a browser before publishing.

> "These "doom loops" are often caused when a customer's issue falls outside the chatbot's limited capabilities."

> "continuous loops of repetitive, unhelpful jargon or legalese without an offramp to a human customer service representative."

> "Consumers may also find offramps to human customer service support further blocked through unreasonable waits."

> "This limitation can be particularly problematic for people with limited English proficiency."

The report is about text chatbots in consumer finance, not voice. Use it as a regulator's view on escalating to a human, not as a voice rule. The fetch found no mention of disabilities. For accessibility, Art. 50(5) of the AI Act (section 5) is the citable line: "The information shall conform to the applicable accessibility requirements."

Buyer settings: a "talk to a person" path that is always available (spoken keyword plus key press), and a cap on how many turns can fail before transfer.

---

## 8. STIR/SHAKEN caller ID authentication

- **FCC page** https://www.fcc.gov/call-authentication : UNVERIFIED (HTTP 403). Nothing is quoted from it.

Rule text used instead:

- **Title:** 47 CFR § 64.6300 - Definitions; 47 CFR § 64.6301 - Caller ID authentication
- **Publisher:** Legal Information Institute, Cornell Law School
- **URLs:** https://www.law.cornell.edu/cfr/text/47/64.6300 ; https://www.law.cornell.edu/cfr/text/47/64.6301
- **Date shown:** No date shown
- **Status:** VERIFIED

64.6300(m):
> "The term "STIR/SHAKEN authentication framework" means the secure telephone identity revisited and signature-based handling of asserted information using tokens standards."

64.6300(n):
> "The term "verify caller identification information" refers to the process by which a voice service provider confirms that the caller identification information transmitted with a call it terminates was properly authenticated."

64.6301(a):
> "Except as provided in §§ 64.6304 and 64.6306, not later than June 30, 2021, a voice service provider shall fully implement the STIR/SHAKEN authentication framework in its internet Protocol networks."

Note: the obligation falls on the **voice service provider**, not on the business. A buyer needs to ask its telephony or voice agent vendor how outbound calls are signed (attestation level) and to use numbers the business owns. The date to get right is **30 June 2021** (IP networks).

---

## Blocked or not used
- California leginfo (PEN 632): Cloudflare challenge
- ICO telephone marketing guidance: 403
- FCC.gov call-authentication page: 403
- consumerfinance.gov raw fetch: blocked (the WebFetch summary worked, see section 7)
- No fines or penalty amounts are included. None were needed from these primary pages.
