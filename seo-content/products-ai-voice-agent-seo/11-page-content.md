# 11 · Page content: /products/ai-customer-support/ai-voice-agent

Generated from `content/products/ai-customer-support/ai-voice-agent.ts`. Do not edit by hand.

**Title:** AI Voice Agent Software: How to Choose One | Clickmasters  
**Meta:** How to choose an AI voice agent: built-in, phone system and developer platforms, phone numbers, handoff to people, testing, recordings and caller consent.

# AI Voice Agent Software Matched to the Calls You Take

An AI voice agent answers or makes phone calls, understands what the caller says and can act in your systems. There are now three kinds of software to choose from. This guide explains each one, and the checks that matter more than the demo: phone numbers, handoff to people, testing, recordings and caller consent.

## What Is an AI Voice Agent?

An AI voice agent is software that holds a spoken conversation on the phone. It turns the caller’s speech into text, works out what they want, replies in a natural voice and can take actions such as checking an order or booking a slot. You may also see it called an AI phone agent, an AI calling agent when it makes outbound calls, or an AI voice assistant. Unlike a menu that asks callers to press 1 or 2, it lets people say what they need in their own words.

The choice of AI voice agent software matters more than it first appears. The same demo can sit on very different foundations: a feature inside your contact centre, an add-on to your business phone system, or a developer platform you build on. Each makes different trade-offs on phone numbers, languages, handing calls to people, recordings and cost. This page compares those foundations, using what each vendor documents.

This is part of our [AI customer support](/products/ai-customer-support) work. Examples of which calls to automate, sector by sector, are on our [AI voice agents](/solutions/ai-voice-agents) page.

- Calls go unanswered at busy times and after hours.
- Staff spend hours on the same simple phone questions.
- The demo sounded great, but nobody tested real callers.
- Transfers to people lose everything the caller already said.
- Nobody knows where call recordings and transcripts are kept.
- Callers are not told they are talking to AI.

## How to Choose an AI Voice Agent

The first step in how to choose an AI voice agent is deciding which kind of software fits. The first kind is built into contact-centre and help desk platforms. Amazon Connect’s agentic self-service lets AI agents resolve customer issues across voice and chat. Microsoft’s Dynamics 365 Contact Center has a voice channel built on Azure Communication Services, and Copilot Studio offers real-time voice agents. Zendesk and Intercom both offer voice AI agents that hand calls to their own inboxes. This kind suits teams that already run their service on one of those platforms.

The second kind is an add-on to your business phone system, such as Aircall’s AI Voice Agent or RingCentral’s AI Receptionist. These suit smaller teams whose calls already flow through that phone system. The third kind is a developer platform, such as OpenAI’s realtime voice models, ElevenLabs Agents, Vapi, Retell or Twilio’s ConversationRelay, which connects calls to an AI application you bring. These give the most control and need the most building. There is no single best AI voice agent platform; the right one is usually the kind that sits closest to where your calls and customer records already live. When a custom build is the right answer, our [AI voice agent development](/services/ai-voice-agents) service covers it.

- **Built Into Your Platform:** Contact centre or help desk voice AI.
- **Phone System Add-On:** AI on the business phone line you have.
- **Developer Platform:** Most control, most building.
- **Closest to Your Data:** Usually the right starting point.

## What We Set Up

We configure the voice AI your platform already offers where it fits, and build on a developer platform only when it does not. Connections to your systems use [AI workflow automation](/services/ai-workflow-automation), and every call has a way to a person.

- **Software Choice:** The kind of platform matched to your calls and systems.
- **Numbers and Routing:** New, ported or forwarded numbers set up.
- **Greeting and Disclosure:** The agent says it is AI and who it calls for.
- **Call Flows:** The questions it answers and the details it collects.
- **Actions:** Lookups and bookings in your systems, within limits.
- **Warm Handoff:** Transfers to people with a summary.
- **Testing:** Simulated and real test calls before launch.
- **Recording Settings:** Notices, retention and payment pauses decided.

## One Inbound Call, Step by Step

A customer calls outside office hours to ask about an order. This is the path in a typical set-up.

1. **Call Answered:** The agent greets the caller and says it is an AI assistant.
2. **Recording Notice:** The caller is told if the call is recorded.
3. **Request Understood:** The caller explains in their own words.
4. **Caller Checked:** Details confirmed before any account information is shared.
5. **Action Taken:** The order is looked up and the status read back.
6. **Person If Needed:** Transferred with a summary, or a callback booked.
7. **Call Logged:** Transcript and outcome saved to the ticket or CRM.
8. **Reviewed:** A sample of calls reviewed each week.

## What an AI Phone Agent Gives You

A well-built AI phone agent answers every call, handles the simple ones and passes the rest to people with the context they need.

- **Every Call Answered:** No queue or voicemail for simple requests.
- **Out-of-Hours Cover:** Simple requests handled at any time.
- **Staff on Harder Calls:** People spend time where judgment matters.
- **Better Transfers:** Callers do not repeat themselves.
- **Searchable Records:** Transcripts and outcomes on every call.
- **Several Languages:** Many platforms answer in more than one language.

## What the Voice Agent Does and What People Keep

Voice adds failure points that text does not have. Retell’s documentation warns that speech recognition often confuses closely related languages. ElevenLabs says background voices are a major cause of incorrect transcripts and false interruptions. Microsoft notes that transcript logging for some voice agents is limited, so some turns may not be captured. Zendesk says its voice AI agents are not intended to be used to evaluate and classify emergency calls. These are reasons to keep the agent’s job narrow and its route to a person short. The same principle runs through the [AI agents](/solutions/ai-agents) we build for other channels.

People keep anything urgent, emotional or unusual: complaints, safety and medical concerns, bereavement, legal threats, payment disputes and any caller who asks for a person. Callers who sound confused or distressed are passed to a person rather than kept in an automated flow.

**AI does:**
- Answers and greets every call
- Understands requests in plain speech
- Answers common questions from approved content
- Looks up orders and bookings within limits
- Collects details and books callbacks
- Writes a transcript and summary

**People do:**
- Take urgent and emotional calls
- Handle complaints and disputes
- Decide exceptions and refunds
- Answer anything outside the script
- Review call samples each week
- Change what the agent may do

## AI Voice Agent Human Handoff

AI voice agent human handoff is where the caller judges the whole system. Platforms document several ways to transfer. ElevenLabs describes a warm transfer, which summarises the situation for the person receiving the call, a cold transfer that passes the call without a summary, a conference mode and SIP REFER, which hands the call directly to another destination. Retell’s warm transfer keeps the agent on the line until a real person starts speaking, then debriefs them, with an optional whisper message the caller cannot hear. Intercom’s Fin Voice rings a selected team and adds a summary to the conversation, and Amazon Connect lets you replace its default escalate tool with one that captures the reason, summary, intent and sentiment.

The details decide whether handoff works. Aircall requires a routing step placed immediately after the AI Voice Agent in the call flow, and transfer branches are not available if the agent is assigned to multiple numbers. A team that is busy or closed needs a fallback, such as a callback booked or a voicemail with the summary attached. The CFPB’s 2023 review of chatbots warned of doom loops with no offramp to a human customer service representative; the same risk is sharper on the phone, so callers can ask for a person at any point, by voice or keypad. Customers who prefer to write rather than talk can use an [AI virtual assistant](/products/ai-customer-support/ai-virtual-assistant) with the same handoff rules.

- **Warm by Default:** The person hears a summary first.
- **Always Reachable:** Ask for a person by voice or keypad.
- **Fallback Ready:** Callback or voicemail when nobody is free.
- **Context Kept:** Transcript and details passed on.
- **Routing Checked:** Transfer paths tested on every number.

## Phone Numbers and SIP Trunking for Voice Agents

Every voice agent needs a way for calls to reach it, and the options differ more than buyers expect. Intercom says US numbers for Fin Voice are ready straight away, call forwarding can usually be set up the same day, and SIP takes a few weeks because your provider has to configure it. Microsoft lets you get a new number or use an existing one through Azure Communication Services. Retell can supply numbers it manages, or connect your own telephony provider. OpenAI connects phone calls through a SIP trunk from a provider such as Twilio, rather than supplying numbers itself. Google notes that its virtual phone numbers can’t be dialled directly from standard phones.

SIP trunking for voice agents means connecting your existing phone system to the voice AI over the internet, so callers keep dialling the number they know. It suits businesses with an established phone system; forwarding suits a quick trial. For outbound calls, caller ID matters: US voice service providers have been required to implement the STIR/SHAKEN caller authentication framework in their internet networks since 30 June 2021, so ask your provider how your calls are signed, and call from numbers you own.

- **Forwarding:** Fastest route for a trial.
- **SIP Trunk:** Keeps your number and phone system.
- **New Numbers:** Simple, but customers must learn them.
- **Caller ID:** Outbound calls from numbers you own.

## AI Voice Agent Latency and Turn-Taking

AI voice agent latency is the pause between the caller finishing and the agent replying. Long pauses make callers talk over the agent; an agent that jumps in too fast cuts people off. Platforms expose settings for this rather than a single number. OpenAI describes its realtime voice models as suited to voice agents that need barge-in, low first-audio latency and natural turn-taking. Vapi’s stop speaking plan defines when the assistant stops talking after detecting the caller’s speech, and can be raised so brief acknowledgements such as “okay” do not interrupt it. ElevenLabs’ turn eagerness controls how quickly the assistant responds. Twilio’s ConversationRelay lets you choose whether caller speech can interrupt the voice.

We do not quote latency figures from vendor marketing. Response time depends on the phone network, the speech models, the AI model and any system the agent calls during the conversation, so we measure it on test calls made over the real phone line, including calls where the agent looks something up.

- **Barge-In:** Callers can interrupt the agent.
- **No Cutting Off:** Short acknowledgements do not stop it.
- **Measured on the Line:** Real calls, not demo audio.
- **Lookups Included:** Timing tested with actions running.

## Actions During the Call

A voice agent becomes useful when it can do things. Amazon Connect connects AI agents to back-end systems through Model Context Protocol tools to take actions such as looking up order status, processing refunds and updating records, and says its AI agents use the same security profile framework as human agents to control which tools they can access. Aircall lets its AI Voice Agent run custom API integrations during calls, a feature it marks as beta. Copilot Studio’s real-time agents connect with CRMs, knowledge bases, APIs and Power Automate flows.

Every action needs the same checks as on any other channel: who the caller is, whether they confirmed, and how much the action is allowed to do. Identity is harder on the phone, because there is no signed-in session, so we keep actions that reveal personal data or change accounts behind a stronger check, such as a code sent by text or email. Those guardrails are covered in detail on our [AI customer service automation](/products/ai-customer-support/ai-customer-service-automation) page. Connecting a system the voice platform does not support is part of our [AI integration services](/products/general-ai-automation/ai-integration-services).

- **Least Access:** Only the tools each call type needs.
- **Confirm by Voice:** Changes read back and agreed.
- **Stronger Checks:** Codes for personal data and changes.
- **Limits Written Down:** What the agent may and may not do.

## AI Voice Agent Testing

AI voice agent testing needs more than a few friendly calls. Vapi’s simulations run an AI tester through a real conversation, and Retell’s simulation tests grade each run pass or fail, though Retell notes that because the caller and grader are both AI, the same test can pass one run and fail the next. Amazon Connect offers constant tools that return a fixed value, so you can simulate system responses without connecting to back-end systems. Aircall’s test calls do not cover real inbound call flows, real transfers or intake logging. Intercom suggests testing with a number you don’t publish, and Zendesk says to test every configured language.

So we test in three layers. Simulated conversations cover the call flows, including unusual and difficult callers. Real calls over the phone line check timing, accents, background noise and transfers. And a limited launch on one number or one time window lets the team listen to real calls before the agent takes them all. Simulated results are repeated several times rather than trusted on a single pass.

- **Simulated Callers:** Many scenarios, run more than once.
- **Real Phone Calls:** Noise, accents and transfers checked.
- **Every Language:** Each one tested, not assumed.
- **Limited Launch:** One number or time window first.

## AI Voice Agent Data Privacy and Recordings

AI voice agent data privacy starts with knowing what is kept by default. Intercom shows every Fin Voice call in its inbox with a recording and a full transcript. Vapi retains call recordings, transcripts and logs by default, with configurable retention. Retell keeps data indefinitely unless you set a retention period per agent. ElevenLabs offers a per-agent zero retention mode, and warns it may limit its ability to debug calls. OpenAI says data sent to its API is not used to train its models unless you opt in, and that abuse monitoring logs are kept for up to 30 days. Microsoft notes that EU Data Boundary customers can’t use its GPT-Realtime models, because they require processing across regions.

Payments need special care. The PCI Security Standards Council’s guidance on telephone payments says the card security code must not be stored after authorisation, even if encrypted, and warns that it is trivial for an attacker to convert audio into queryable data. A voice agent turns audio into text, so card details can end up in transcripts and logs as well as recordings. We keep card numbers out of the AI entirely, by pausing recording and passing payment to a secure keypad system or a person. Writing down these decisions in a short AI policy is part of our [AI strategy and advisory](/services/ai-strategy-advisory) work.

- **Retention Set:** Never left at keep forever.
- **Training Checked:** Each vendor’s data use recorded.
- **Region Checked:** Where processing happens, per model.
- **No Card Data:** Payments kept away from the AI.

## AI Voice Agent Disclosure and Consent

AI voice agent disclosure and consent are settings to decide before launch. Under the EU AI Act, people must be informed that they are interacting with an AI system unless it is obvious, at the latest at the first interaction, in a way that meets accessibility requirements; this has applied since 2 August 2026. Microsoft lets you configure audible AI disclosures at the start of voice calls. We add a short disclosure to every greeting, wherever the business operates.

Outbound calls carry the strictest rules. In the US, the FCC confirmed in February 2024 that AI-generated voices count as artificial voices under the Telephone Consumer Protection Act, so calls using them require the called party’s prior express consent unless an exemption applies, and telemarketing calls need prior express written consent. Such messages must state clearly at the beginning who is responsible for the call. In the UK, automated marketing calls need the person’s prior consent under PECR regulation 19. Recording rules vary: US federal law allows recording with one party’s consent, while states such as Florida require all parties to consent, so we play a recording notice on every call. Our AI calling agent work is limited to people who have agreed to be called. This is not legal advice.

- **Say It Is AI:** At the start of every call.
- **Consent for Outbound:** Records kept for every number called.
- **Identify the Business:** Named at the start, with a callback number.
- **Recording Notice:** Played on every recorded call.

## Billing and the AI Voice Agent Containment Rate

Voice agents are billed on different bases, which changes how cost grows with call volume. Amazon Connect, Twilio’s ConversationRelay, Vapi, Retell and Aircall bill by minute of use. Intercom bills Fin Voice on outcomes rather than minutes. Zendesk says voice AI agent calls can consume automated resolutions. OpenAI bills one of its live voice models per second and its realtime models per token. Telephony, recording and AI model costs are sometimes separate items. We compare bases on your own call mix rather than headline rates.

The AI voice agent containment rate counts calls finished without a person. It is useful, but a call can be contained and still fail: the caller hung up, called back or got a wrong answer. We report contained calls alongside repeat calls within a few days, transfers, hang-ups and a weekly sample listened to by a person. Text channels have their own measures, covered on our [AI chatbot software](/products/ai-customer-support/ai-chatbot-software) page.

- **Per Minute:** Cost grows with call length.
- **Per Outcome:** Cost grows with resolutions.
- **Extra Items:** Telephony and recording may be separate.
- **Repeat Calls Counted:** Contained is not the same as solved.

## Example: A Car Dealership Service Desk

This is an illustration, not a client case. A car dealership group’s service department takes many calls each day on Aircall, mostly asking whether a car is ready, booking a service or changing an appointment. Calls peak first thing in the morning and at closing time, when advisers are busiest.

The team uses Aircall’s own AI Voice Agent rather than a developer platform, because calls already run through Aircall. The agent says it is an AI assistant, plays a recording notice, and answers on the service line only. It reads job status from the dealer system through a small integration, and books and moves service slots, following the same rules as our [appointment booking automation](/solutions/appointment-booking-automation) work. Questions about repair costs, warranty disputes and complaints go to an adviser with a summary, or to a callback if all advisers are busy. Card payments are never taken by the AI. Before launch, simulated calls cover common and awkward requests, real test calls check the morning noise of the workshop, and the agent goes live on the early shift first. Our own [AI receptionist case study](/case-studies/ai-receptionist-lead-response-automation) shows how we approach a phone line like this.

- **Phone System Add-On:** Calls already on Aircall.
- **Narrow Job:** Status, bookings and changes only.
- **Advisers for Money:** Costs and disputes go to people.
- **Early Shift First:** A limited launch before full cover.

## Who an AI Voice Assistant Suits

- **Busy Phone Lines:** Teams missing calls at peak times.
- **Out-of-Hours Callers:** Businesses whose customers call after closing.
- **Service Departments:** Status checks and bookings by phone.
- **Contact Centres:** Teams on Amazon Connect, Microsoft, Zendesk or Intercom.
- **Multilingual Callers:** Customers who call in several languages.
- **Operations Leaders:** People who need records of every call.

## Where the Voice Agent Connects

We work with the phone system and service platform you already use, including Amazon Connect, Microsoft Dynamics 365 Contact Center, Zendesk, Intercom, Aircall and RingCentral, and with developer platforms such as Twilio, Vapi, Retell, ElevenLabs and OpenAI when a custom build is needed. Calls are logged to your help desk or CRM, such as [HubSpot](/platforms/hubspot-automation-services), and connected to other systems with [Make](/platforms/make-automation-services), [Zapier](/platforms/zapier-automation-services) or [n8n](/platforms/n8n-automation-services).

Each connection depends on your phone provider and systems supporting it, which is confirmed during discovery, along with where call data is processed and stored.

- **Contact Centres:** Amazon Connect, Dynamics 365 Contact Center, Zendesk, Intercom
- **Phone Systems:** Aircall, RingCentral, SIP trunks
- **Developer Platforms:** Twilio, Vapi, Retell, ElevenLabs, OpenAI
- **Records:** Help desks, CRMs, Booking systems
- **Workflow Platforms:** Make, Zapier, n8n, Power Automate
- **Team Tools:** Slack, Microsoft Teams

## Why Clickmasters for Voice Agents

We choose the software for your calls, not the other way round, and keep a person one step away.

- **Vendor-Neutral:** Built-in, add-on or developer platform, chosen on fit.
- **Tested on Real Calls:** Simulations and real phone tests before launch.
- **People One Step Away:** Warm handoff and callbacks on every line.
- **Yours to Keep:** Accounts, numbers and settings in your name.

## How We Set Up a Voice Agent

It starts with a [free automation audit](/free-automation-audit) of your phone system, your call types and a sample of recent calls or call notes. The project then follows the six steps of our [AI process automation services](/services/ai-automation), and you approve the greeting, the call flows and the handoff rules before any caller hears the agent.

1. **Discovery:** Call types, volumes, phone system and records.
2. **Strategy and Mapping:** Software chosen and call flows agreed.
3. **Development:** Numbers, greeting, flows, actions and handoff built.
4. **Testing:** Simulated and real calls in every language.
5. **Deployment:** One number or time window first.
6. **Monitoring and Improvement:** Calls sampled and flows improved. Scope and terms are agreed per project.

Bring a list of your most common call reasons and your phone system details to the audit.

## AI Voice Agent: Common Questions

### What is an AI voice agent?

Software that answers or makes phone calls, understands what the caller says, replies in a natural voice and can take actions such as checking an order or booking a slot.

### What kinds of AI voice agent software are there?

Three: voice AI built into contact-centre and help desk platforms, add-ons to business phone systems, and developer platforms you build on. The right one usually sits closest to your existing calls and records.

### Can we keep our existing phone number?

Usually, through call forwarding or a SIP trunk from your current provider. Forwarding is quickest for a trial; a SIP trunk keeps your number and phone system.

### What happens when a caller wants a person?

The agent transfers them, ideally as a warm transfer with a summary, or books a callback if nobody is free. Callers can ask for a person at any point.

### Does the caller know it is AI?

Yes, in what we set up. The greeting says it is an AI assistant. EU law has required this disclosure since August 2026 unless it is obvious.

### Can an AI voice agent make outbound calls?

It can, but in the US AI voices count as artificial voices, so calls need the person’s prior consent, and telemarketing needs written consent. We only set up outbound calls to people who agreed.

### Are calls recorded?

Often by default. We decide with you whether to record, play a notice on recorded calls and set how long recordings and transcripts are kept.

### Can the voice agent take card payments?

We keep card details away from the AI. Payments go to a secure keypad system or a person, because card security codes must not be stored in recordings or transcripts.

### How fast does it respond?

It depends on the phone line, the models and any system it looks up during the call. We measure response time on real test calls, not demo audio.

### How are voice agents billed?

Usually per minute, sometimes per outcome or per resolution, with telephony and recording sometimes charged separately. We compare the options on your own call mix.

### How do we know it is working?

Track calls finished without a person alongside repeat calls, transfers and hang-ups, and listen to a sample of calls every week.

### Will it replace our receptionists or advisers?

No. It takes simple, repetitive calls so your team can focus on callers who need judgment, care or a decision.

## Choose the Right Voice Agent for Your Calls

Book a free automation audit. We will review your phone system, your call types and your records, and show which kind of voice agent fits, what it should handle and where people take over.
