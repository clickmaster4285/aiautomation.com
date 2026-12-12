# AI voice agents service page: research round 2 (12 Dec 2026)

- **Page:** https://clickmastersaiautomation.com/services/ai-voice-agents
- **Source file:** `content/services/ai-voice-agents.ts` (read in full)
- **Builds on:** README and files 03, 05 and 06 of this folder. This round does not repeat them. No site code was edited; this file is the only change.

**Method and limits**
- No keyword tool or Search Console access. Search volume, CPC, difficulty and rankings: **Not available**.
- WebSearch is US-only and is not a Google rank check. Result order below is the order the tool returned, nothing more.
- Vendor facts were collected from official vendor pages only (two fact-check sub-agents plus my own fetches). WebFetch passes pages through a summarising model, so quotes are near-verbatim; spot-check any quote before it is published word for word.
- Blocked sources (403/522/refused) were not retried and are marked UNVERIFIABLE.
- Nothing about the business or project was sent to any external service beyond public URL fetches and searches.

---

## 1. SERP and competitors

### 1.1 What the searches returned (US, 12 Dec 2026)

| Query | What came back | Agency/service pages in results |
|---|---|---|
| AI voice agent development | ~10 regional copies of one Salesforce guide ("AI Voice Agents: A Complete Guide") | None. Platform-dominated |
| AI voice agent development company | Mostly agency service pages (Excellent Webworld, Belitsoft, Yudiz, Mobisoft, Appinventiv, Fora Soft, Sparkout, RaftLabs, Vegavid, IMG Global, Zignuts), Upwork marketplace, listicles (Mirrorfly, RaftLabs blog, Softcery, SoftwareTestingHelp) | Most of the page |
| AI voice agent services | Salesforce, NICE, Vonage (platforms), Aircall, Nextiva, Quiq, Vendasta, Retell blog (publisher/vendor listicles), Slashdot (directory), CloudTalk | None |
| custom AI voice agents | Salesforce guide copies, ElevenLabs voice-customisation docs | None |
| AI phone agent development | Twilio ConversationRelay tutorials, DZone, Voiceflow, DEV, GitHub | None (developer intent) |
| AI receptionist development | RingCentral, Salesforce, Webex, Telnyx, Dialpad (platforms); freeCodeCamp, DEV, GetVoIP, Open University (publishers); Appinventiv, Fora Soft, Mobisoft, Biz4Group, LowCode Agency blogs (agency blog posts) | Agency blog posts only, not service pages |
| voice AI development | IBM, ElevenLabs, Microsoft, AWS, DeepLearning.AI, Stanford lecture, Twilio, freeCodeCamp, SD Times, CB Insights, Kore.ai, SignalWire, Master of Code blog, a listicle | None |

**Classification summary**
- **Service provider:** Belitsoft, RaftLabs, Fora Soft, Appinventiv, Mobisoft, Excellent Webworld, Yudiz, Sparkout, Vegavid, IMG Global, Zignuts (agency service pages); Upwork/Fiverr gigs (marketplace).
- **Platform:** Salesforce Agentforce, NICE, Vonage, Aircall, Nextiva, RingCentral, Webex, Dialpad, Telnyx, Voiceflow, Twilio, ElevenLabs, Retell, Kore.ai, SignalWire.
- **Publisher:** IBM Think, DZone, DEV, freeCodeCamp, SD Times, DeepLearning.AI, GetVoIP, Open University.
- **Directory / listicle:** Slashdot, SoftwareTestingHelp, Mirrorfly blog, Softcery list, RaftLabs blog list, CB Insights, Upwork "hire" pages.

**Reading:** only "AI voice agent development company" returns a service-provider SERP. "AI voice agent development", "AI voice agent services" and "custom AI voice agents" are owned by platforms' guides; "AI phone agent development" and "voice AI development" are developer/tutorial intent. This supports keeping the title on "AI Voice Agent Development Services" and adding "company" language in the body (e.g. a "How to choose an AI voice agent development company" block), and not chasing "voice AI development" or "AI phone agent development" with this page.

### 1.2 Service-provider pages analysed

Opened 12 Dec 2026. Excellent Webworld returned **403** (not retried). Wording not copied; notes are paraphrased.

| Page | Structure | Coverage | Trust signals | Gaps vs ours |
|---|---|---|---|---|
| **RaftLabs** raftlabs.com/services/voice-ai-development. Title "AI Voice Agents for Inbound & Outbound Calls \| RaftLabs" | Long editorial page: problem framing, "one call type with a clear finish", IVR vs answering service vs voice agent, latency budget, cost calculator, testing hard calls first, what stays under your control, first phase, ~34 FAQs | Inbound and outbound, numbers (existing/new, SIP, caller ID, voicemail/machine detection, transfer, fallback), AI and recording disclosure, retention, BAA as a vendor check, per-language evaluation, sub-500 ms target, explicit client ownership of code, prompts, configs and provider accounts, "every project starts at $10K", per-call cost calculator | Clutch/GoodFirms/Sortlist ratings, logos, one named case study, own products as proof (disclosed as not independent), founder video | Closest competitor to our approach. They have: an ownership section, a cost calculator / cost per call, "definition of a completed call", concurrency, exit/continuity FAQ, published starting price. They lack TCPA/GDPR detail; we have it |
| **Fora Soft** forasoft.com/ai-call-agent-development. Title "AI Phone Agent Developer: Custom AI Call Agents \| Fora Soft" | Shipped work, platform vs more staff vs custom, ring-to-reply pipeline, stack, pricing, free review, 10 FAQs | Telephony (Twilio, Telnyx, FreeSWITCH, LiveKit SIP) on client numbers, named STT/LLM/TTS, tool calling/MCP/RAG, warm transfer, latency targets by stage, multilingual, "from $29,000 / $45,000", provider usage at cost, rescue service for existing agents | Clutch 5.0 (32 reviews), Upwork, years/projects, named case studies (mostly adjacent, not phone agents) | No TCPA/AI disclosure, no ownership terms, no timelines, no testing method |
| **Appinventiv** appinventiv.com/ai-voice-agent-development-services. Title "AI Voice Agent Development Services \| AI Voice Agent Company" | 15 H2s: capabilities, end-to-end services, case studies, testimonials, functions, industries, compliance frameworks, awards, tech, stack, process, FAQs | Huge stack list, 48 languages, latency claim, $40K–$200K and $200K–$500K+ price bands, 4–8 weeks / 3–6 months, compliance logos (EU AI Act, HIPAA, PCI, SOC 2 etc.) | Big-brand logos, awards, testimonials, partner claims | No transfer/handoff detail, no TCPA or AI disclosure despite outbound sales use, no ownership, several case studies are not voice projects |
| **Mobisoft Infotech** mobisoftinfotech.com/services/conversational-voice-ai-development. Title "Conversational AI & Voice AI Development \| Mobisoft Infotech" | 18 H2s incl. how real-time voice works, governance, process, measurement, cost & engagement, FAQs | Keep existing numbers (carrier, SIP or porting), handoff with transcript, AI disclosure at call start, recording consent, retention, PIN caller auth, redaction, prompt-injection defence, voice-cloning consent, DNC lists, WER by accent, load testing, auto language detection, cost drivers (no figures), usage billed to client's provider accounts | SOC 2 Type II, ISO 27001 claims, logo wall, untitled case studies | No figures, no named outcomes, no ownership terms beyond provider accounts. Closest to our safety stance |
| **Belitsoft** belitsoft.com/ai-agent-development/ai-voice-agent. H1 "Custom AI Voice Agent Development Services" | Three H3 blocks only, no FAQ | Use cases, interruptions, handoff with context, model choice/BYO model, platform selection, pilot | Unsourced percentages, "certified experts" | Thin. No telephony, compliance, ownership, price |
| Excellent Webworld | **403, not analysed** | | | |

**Patterns**
1. Ownership: only RaftLabs states it plainly (code, prompts, configs, provider accounts). Ours says it in one sentence in "After launch" and FAQ 2. Nobody covers who holds the **phone number**.
2. Existing numbers: Mobisoft (FAQ), Fora (client numbers/caller ID), RaftLabs. None explains forwarding vs importing vs SIP vs porting in plain terms.
3. Failure fallback: only RaftLabs mentions fallback; nobody covers "transfer not answered" or "calendar/CRM down mid-call".
4. Multilingual: four of five cover it; ours mentions languages only as a cost driver.
5. Cost per call / completed call: RaftLabs only. Strong differentiator if we add a worked arithmetic example from vendor list prices.
6. Compliance: none covers TCPA/FCC 24-17 or EU AI Act Art. 50 in substance. Ours is ahead; keep it.
7. Published prices: RaftLabs ($10K), Fora ($29K/$45K), Appinventiv ($40K+). Site rule is no prices; owner decision (already open in README step 2).
8. Trust: competitors rely on review-site ratings and logos. We must not invent any; owner to supply real ones if they exist.

---

## 2. Vendor technical facts (official docs only)

Advertised latency figures are vendor claims, not production measurements.

### 2.1 Turn detection, interruptions, latency

| Vendor | Turn detection / endpointing | Interruption (barge-in) | Advertised latency |
|---|---|---|---|
| Vapi | startSpeakingPlan: "The default is 0.4 seconds, but you can increase it if the assistant is speaking too soon"; smart endpointing "**Off**: Disabled by default." docs.vapi.ai/customization/speech-configuration | stopSpeakingPlan: numWords ("how many words the customer needs to say before the assistant stops talking"), voiceSeconds default 0.2 s, backoffSeconds default 1 s. Same URL | "<500ms" average latency, vapi.ai homepage (advertised) |
| Retell AI | `responsiveness` 0–1, default 1 ("Lower value means less responsive agent (wait more, respond slower)"). docs.retellai.com/api-references/create-agent | `interruption_sensitivity` 0–1, default 1; "When this is set to 0, agent would never be interrupted." Same URL | "Retell AI voice agents respond in about 600 milliseconds" retellai.com (advertised) |
| ElevenLabs Agents | Turn timeout 1–30 s; turn eagerness Eager / Normal / Patient ("controls how quickly your assistant responds"). elevenlabs.io/docs/agents-platform/customization/conversation-flow | "Interruption handling determines whether users can interrupt your assistant while it's speaking"; can be disabled "when the complete delivery of information is crucial". Same URL. Soft timeout gives audio feedback when the LLM is slow | Flash v2.5 "median latency of ~100ms†"; "† Median, excluding application & network latency." elevenlabs.io/docs/models (model only, advertised). The page does **not** say ~75 ms |
| Twilio ConversationRelay | (Speech handled by Twilio; no endpointing figure) | `interruptible` default `any` (none/dtmf/speech/any); `interruptSensitivity` default `high` (high/medium/low). twilio.com/docs/voice/conversationrelay/conversationrelay-noun | No ms figure. Best practice: stream text tokens "as soon they become available" so it starts speaking sooner. /conversationrelay/best-practices |
| OpenAI Realtime | `server_vad` (silence) or `semantic_vad` ("when the model believes based on the words said by the user that they have completed their utterance"); default `server_vad`. developers.openai.com/api/docs/guides/realtime-vad | Client stops playback, sends `conversation.item.truncate`; server cancels the response. /guides/realtime-conversations | None published |
| Deepgram | Endpointing "enabled by default and set to 10 milliseconds"; Flux end-of-turn: `eot_threshold` default 0.7, `eot_timeout_ms` default 5000. developers.deepgram.com/docs/endpointing, /docs/flux/quickstart | n/a | n/a |

**Takeaway:** no vendor publishes an end-to-end phone latency figure. Every platform exposes turn-taking and interruption as tunable settings with defaults. Supports the page's existing line ("measure on real lines") and a new line: "we tune turn-taking and interruption settings on your real calls, not the defaults".

### 2.2 Transfer, numbers, tools

| Vendor | Transfer | Own number / SIP | Tool calls |
|---|---|---|---|
| Vapi | Blind (default) "Connects the caller without speaking to the destination"; warm with summary (Twilio only); `warm-transfer-experimental` with hold, fallback, summary; SIP REFER on BYO trunks. **Gotcha:** "On Twilio, Telnyx, and Vonage, a busy or unanswered call ends." fallbackPlan returns caller to the assistant only on Vapi numbers / BYO SIP. docs.vapi.ai/call-forwarding | Imports numbers from Twilio, Vonage, Telnyx or BYO provider. docs.vapi.ai/api-reference/phone-numbers/create; /phone-numbers/import-twilio. Porting not mentioned | Function tools via tool-calls webhook. docs.vapi.ai/tools/custom-tools |
| Retell | Cold ("your agent drops off right away"), warm ("stays on the line"), SIP INVITE (default) or SIP REFER, whisper message the caller cannot hear, three-way message; waits 30 s for a human by default; on timeout "Cancel Transfer ... or Bridge the transfer". docs.retellai.com/build/single-multi-prompt/transfer-call | "use your own numbers"; elastic SIP trunking "The recommended option"; guides for Twilio, Telnyx, Vonage. docs.retellai.com/deploy/custom-telephony. Porting not mentioned | Custom function calls your API during the call; timeout 1–600 s, "defaults to 120 seconds". docs.retellai.com/build/conversation-flow/custom-function |
| ElevenLabs | Conference (default), warm ("summarizing the situation"), cold, SIP REFER (SIP calls only); Twilio numbers support only cold and warm to phone numbers. elevenlabs.io/docs/agents-platform/customization/tools/system-tools/transfer-to-human | SIP trunking "compatible with most standard SIP trunk providers including Twilio"; G.711/G.722; use TCP/TLS in production. /phone-numbers/sip-trunking. Twilio number import. /phone-numbers/twilio-integration/native-integration | Webhook (server), client, system and MCP tools. /customization/tools |
| Twilio | Transfers listed under HIPAA-eligible Voice features | Elastic/secure trunking listed (HIPAA PDF) | ConversationRelay sends text to your app over WebSocket |
| OpenAI | n/a | SIP: "With SIP and the Realtime API you can direct incoming phone calls to the API." /guides/realtime-sip | Function calling in sessions |

### 2.3 Recording, retention, HIPAA

| Vendor | Retention defaults and controls | HIPAA / BAA |
|---|---|---|
| Vapi | `artifactPlan`; recordingEnabled "Default: `true`"; "Retention periods vary by billing option"; Zero Data Retention "stops Vapi from retaining call content after a call ends", availability by package. docs.vapi.ai/assistants/call-recording; /security-and-privacy/zero-data-retention | "HIPAA is available as a paid compliance add-on"; BAA signed by email; enabled in Dashboard only. docs.vapi.ai/security-and-privacy/hipaa. Price "$2,000 / month" on vapi.ai/pricing |
| Retell | `data_storage_setting`: everything / everything_except_pii / basic_attributes_only; default "everything". `data_storage_retention_days` 1–730; "If not set, data is retained forever". docs.retellai.com/api-references/create-agent | "A signed BAA is required before transmitting PHI"; self-sign; "There is no additional fee to sign these agreements." No plan restriction stated. docs.retellai.com/general/compliance |
| ElevenLabs | "By default, ElevenLabs retains conversation data for 2 years"; separate transcript and audio settings. /customization/privacy/retention. Zero Retention Mode page: **403, UNVERIFIABLE** | "BAA ... only available for Enterprise tier subscriptions"; requires Zero Retention Mode; only BAA-covered LLMs preconfigured. /agents-platform/legal/hipaa |
| Bland | n/a | Pricing table: BAA on Enterprise only ("—" for Start and Build). bland.ai/pricing |
| Synthflow | HIPAA Setting "Off by default"; when on, "does not log, record, or persistently store protected health information" | "signs a Business Associate Agreement with customers who use its HIPAA Setting"; plan not named. synthflow.ai/security |
| Twilio | n/a | HIPAA-eligible list (Last Updated June 30, 2026) includes "Programmable Voice basics", "Conversation Relay*", "Secure Trunking*", "SIP Interface*", "Transfers". BAA needs "Security Edition or Enterprise Edition". twilio.com/.../HIPAA-Eligible-Services.pdf; twilio.com/en-us/hipaa |
| OpenAI | API data not used for training since 1 March 2023 unless opted in; abuse logs up to 30 days; `/v1/realtime` ZDR eligible. developers.openai.com/api/docs/guides/your-data | "API HIPAA eligibility requires an executed OpenAI BAA"; Modified Retention required; /v1/realtime listed as HIPAA-eligible (sub-agent read; re-check by eye). help.openai.com/en/articles/20001069 |

**Takeaway:** platform defaults keep data (Vapi records by default; Retell keeps everything forever unless retention days are set; ElevenLabs 2 years). The page's "recordings kept only as long as you decide" is right in intent but should say we change the defaults.

### 2.4 Published per-minute pricing (read 12 Dec 2026)

| Vendor | Exact quote and URL | Included / excluded |
|---|---|---|
| Retell | "$0.07-$0.31" "min for AI Voice Agents". retellai.com/pricing | Components listed: "Retell Voice Infra" "$0.055/min"; LLM e.g. "Tell-1" "$0.035/min"; US Twilio telephony "$0.015/min"; "SIP trunking or custom telephony" "No charge". Presets "$0.105/min", "$0.134/min", "$0.198/min". Number "$2.00/month". Page does not say what makes up each end of the range |
| Vapi | "$0.05/min Vapi hosting"; "Models pass-through at cost"; "Provider costs with no markup". vapi.ai/pricing | Hosting only. STT, LLM, TTS and telephony on top (e.g. "Twilio Inbound$0.008 / min"). HIPAA add-on $2,000/month |
| Bland | Start "$0.14/min", $0 platform fee; Build "$0.12/min" + $299/month; Enterprise custom. bland.ai/pricing | "No token charges" (LLM/STT/TTS included); "Phone is billed separately"; transfers $0.05/min (Start) |
| ElevenLabs Agents | "Calls use credits at $0.08 per minute"; "Burst calls cost $0.16 per minute". elevenlabs.io/pricing/agents | "LLM fees are billed separately from call minutes"; "Telephony is billed at cost". BAA Enterprise only. Product now branded "ElevenAgents" |
| Twilio | Inbound local "$0.0085/ min" + "$1.15 / mo" number; outbound local "$0.0140 / min"; ConversationRelay "$0.07 / min". twilio.com/en-us/voice/pricing/us | ConversationRelay excludes your LLM |
| OpenAI Realtime | gpt-realtime audio $32.00 in / $0.40 cached / $64.00 out per 1M tokens; gpt-realtime-mini $10 / $0.30 / $20. developers.openai.com/api/docs/pricing | Per token, not per minute |

---

## 3. Re-verification of legal, regulatory and dated claims on the page

| # | Claim on page | Verdict | Evidence / correction |
|---|---|---|---|
| 1 | FCC 24-17 released 8 Feb 2024; TCPA "artificial or prerecorded voice" restrictions "encompass current AI technologies that generate human voices"; prior express consent | **VERIFIED** | PDF text: "Adopted: February 2, 2024 Released: February 8, 2024"; ¶2 "we confirm that the TCPA's restrictions on the use of 'artificial or prerecorded voice' encompass current AI technologies that generate human voices"; "require the prior express consent of the called party ... absent an emergency purpose or exemption." docs.fcc.gov/public/attachments/FCC-24-17A1.pdf |
| 1b | "calls that contain telemarketing need prior express written consent, must identify the caller and must offer an opt-out" | **PARTLY WRONG (scope)** | Written consent and opt-out are tied to telemarketing/ads (fn 13: "If these robocalls introduce an advertisement or contain telemarketing, the Commission's rules require ... prior express written consent"; ¶9 opt-out "where the ... message includes or introduces an advertisement or constitutes telemarketing"). But identification applies to **all** such calls: "all artificial or prerecorded voice messages must provide certain identification and disclosure information for the entity responsible for initiating the call." Fix: "All such calls must identify who is calling; calls with telemarketing also need prior express written consent and an opt-out." |
| 2 | NH: calls two days before the January 2024 primary imitating Biden; consultant fined $6,000,000 (Sept 2024) | **VERIFIED** | FCC 24-104: "We impose a penalty of $6,000,000 against Steve Kramer"; adopted 26 Sep 2024, released 30 Sep 2024; calls "two days before the New Hampshire Primary Election"; voice "artificially created to sound like President Biden". Nuance: message told voters to "save your vote for the November election", i.e. not to vote **in the primary**. Suggest "told voters to skip the primary". docs.fcc.gov/public/attachments/FCC-24-104A1.txt |
| 3 | Carrier agreed to $1,000,000 civil penalty (Aug 2024) | **VERIFIED** | "WASHINGTON, August 21, 2024 ... Lingo Telecom to Pay $1 Million Civil Penalty". docs.fcc.gov/public/attachments/DOC-404951A1.pdf |
| 4 | PECR reg. 19: automated marketing calls need prior consent | **VERIFIED** | Reg 19(1)-(2) (as substituted 2016): no automated direct-marketing calls unless the subscriber "has previously notified the caller" of consent. legislation.gov.uk/uksi/2003/2426/regulation/19; page shows "no known outstanding effects" and no DUAA 2025 amendment note |
| 4b | "...and the message must say who is calling and how to contact you" (attributed to reg 19) | **WRONG (citation)** | That duty is **regulation 24**: for reg 19 calls, "(a) the name of the person; (b) either the address of the person or a telephone number on which he can be reached free of charge." Fix: "Under regulations 19 and 24 of PECR..." legislation.gov.uk/uksi/2003/2426/regulation/24 |
| 4c | ICO guidance status | **UNVERIFIABLE** | ico.org.uk telephone marketing guidance returned 403 |
| 5 | EU AI Act Art. 50(1): inform people they are interacting with AI unless obvious; at the latest at first interaction; from 2 August 2026 | **VERIFIED (cite 50(1) and 50(5))** | 50(1) "...informed that they are interacting with an AI system, unless this is obvious..."; 50(5) "...at the latest at the time of the first interaction or exposure." Art 113: "It shall apply from 2 August 2026"; Art 50 not in any exception; Digital Omnibus labels only 50(7) as amended (text as at 27 July 2026). ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 and /article-113. Fix: "Article 50(1) and (5)" |
| 6 | US federal one-party consent, 18 U.S.C. §2511(2)(d) | **VERIFIED** | "It shall not be unlawful ... for a person not acting under color of law to intercept ..." where a party, or one party has consented, unless for a criminal/tortious purpose. law.cornell.edu/uscode/text/18/2511 |
| 7 | California, Florida and Illinois require every party to agree | **UNVERIFIABLE this round** | Cal. Penal Code 632 (leginfo) 403; Fla. Stat. 934.03 (flsenate.gov) 522; Illinois 720 ILCS 5/14-2 (ilga.gov) connection refused. File 06 rated it M-H on a law-firm survey. Keep, but re-check primaries before the next publish |
| 8 | GDPR: told purpose and legal basis at the time data is collected | **VERIFIED** | Art 13(1) "Where personal data relating to a data subject are collected from the data subject, the controller shall [at the time when personal data are obtained] provide ..."; 13(1)(c) "the purposes of the processing ... as well as the legal basis for the processing". gdpr-info.eu/art-13-gdpr (opening quote truncated by tool) |
| 9 | US health data needs providers that sign a BAA | **VERIFIED** | 45 CFR 164.502(e)(1)(i): disclosure to a business associate on "satisfactory assurance that the business associate will appropriately safeguard the information"; (e)(2) "must be documented through a written contract or other written agreement or arrangement". law.cornell.edu/cfr/text/45/164.502. HHS guidance pages returned 403 |
| 10 | "Retell, Vapi, Bland, Synthflow and ElevenLabs each offer [a BAA] on specific plans" | **PARTLY WRONG** | Retell: self-sign BAA, "There is no additional fee", no plan restriction stated. Vapi: paid add-on. Bland: Enterprise (table). ElevenLabs: Enterprise only and Zero Retention Mode required. Synthflow: with HIPAA Setting, plan not named. Fix: "each offer one, some only on enterprise plans or as a paid add-on" |
| 11 | OpenAI realtime endpoints HIPAA-eligible; API data not used for training since 1 Mar 2023; abuse logs up to 30 days; realtime ZDR-eligible | **VERIFIED** (HIPAA line: re-check by eye) | developers.openai.com/api/docs/guides/your-data; help.openai.com/en/articles/20001069 |
| 12 | "Prompt injection is ranked first in the OWASP Top 10 for LLM Applications 2026, published 3 August 2026" | **Ranking VERIFIED; date UNVERIFIABLE** | genai.owasp.org/top-10-for-llm-applications-2026/: "LLM01:2026 Prompt Injection"; page shows no publication date. OWASP's own announcement is dated 1 Sep 2026 (dateline "Sept. 2, 2026"); third-party sources say 4 Aug. Drop the exact date: "the OWASP Top 10 for LLM Applications 2026". Note: file 06 and /solutions/ai-voice-agents still cite the **2025** list; align site-wide |
| 13 | Retell ~600 ms response time | **VERIFIED (advertised)** | retellai.com homepage |
| 14 | ElevenLabs ~100 ms median for fastest model, "excluding application & network latency" | **VERIFIED (advertised)** | elevenlabs.io/docs/models, Flash v2.5 |
| 15 | Retell $0.07–$0.31/min | **VERIFIED** | retellai.com/pricing |
| 16 | Vapi $0.05/min hosting, models at cost; HIPAA add-on $2,000/month | **VERIFIED** | vapi.ai/pricing |
| 17 | Bland $0.14/min Start | **VERIFIED**, but context | Bland's rate includes LLM/STT/TTS ("No token charges"); only phone is extra. The "Watch out" cell ("the language model and telephony are often billed on top") reads as if it applies to all four; it does not apply to Bland's model costs. Also new: Build $0.12/min + $299/month |
| 18 | ElevenLabs Agents $0.08/min | **VERIFIED** | LLM billed separately; burst $0.16/min |
| 19 | Twilio US local $0.0085 in / $0.014 out | **VERIFIED** | Plus $1.15/month per number |
| 20 | OpenAI realtime billed per audio token | **VERIFIED** | developers.openai.com/api/docs/pricing |
| 21 | "checked in December 2026" date stamps | OK | All re-read 12 Dec 2026 |

### 3.1 New or changed rules since the last round

| Rule | Status | Use on page? |
|---|---|---|
| **California AB 1609** (customer service chatbots) | **Signing VERIFIED**: gov.ca.gov release of 28 Sep 2026 lists "AB 1609 by Assemblymember Rick Chavez Zbur (D-Hollywood) — Customer service chatbots" and describes "requiring large businesses to make a good-faith effort to connect a customer to a human within 15 minutes", plus chatbot disclosure. gov.ca.gov/2026/09/28/governor-newsom-signs-commonsense-legislation-to-make-your-life-easier/. **UNVERIFIABLE on primary text** (leginfo 403; CalMatters 403): chapter number (733 per search summary), 1 Jan 2027 operative date, $500M revenue threshold, penalties, and **whether phone/voice interactions are covered** | Yes, cautiously: one line in Calling rules and FAQ 4/5, worded from the governor's release only, e.g. "California has passed a law (AB 1609, signed September 2026) requiring large businesses to disclose chatbots and try to connect customers to a person within 15 minutes; we check whether it applies to your calls." Fits our "person at any point" design. Re-check bill text in January 2027 |
| FCC AI-generated call disclosure NPRM (FCC 24-84, FR 10 Sep 2024) | Search found no final rule or 2026 action. Status **UNVERIFIABLE** (no FCC docket page opened) | No |
| OWASP LLM Top 10 2026 | Published (see row 12) | Fix date only |
| EU AI Act Digital Omnibus | Art 50(1) and (5) unchanged; general application 2 Aug 2026 unchanged | No change needed |

---

## 4. Old indexed content, live page and sitemap

- **Search-engine snippet:** three searches ("clickmastersaiautomation.com services ai-voice-agents", "site:clickmastersaiautomation.com voice agent", "Clickmasters AI voice agents") returned **no results from the domain**. The tool does not support `site:` reliably and is not Google, so what Google shows is **Not available**. No old title or snippet could be observed. Check in Search Console (URL Inspection) once access exists.
- **Live page (curl, 12 Dec 2026):** HTTP 200; `<title>AI Voice Agent Development Services | Clickmasters</title>`; meta description matches the code; canonical `https://clickmastersaiautomation.com/services/ai-voice-agents`; no robots meta (indexable). The rewrite is deployed.
- **Sitemap:** `/sitemap.xml` is an index of 7 child sitemaps. `/services/ai-voice-agents` **is listed** in `sitemap_services.xml` with `<lastmod>2026-12-12T08:50:07.607Z</lastmod>`, changefreq weekly, priority 0.8. All 15 service URLs (and all 35 solution URLs) carry the same timestamp, so lastmod is the sitemap generation time, not a content date. Recommend a real per-page lastmod (site-wide fix, not this page). `/solutions/ai-voice-agents` and `/products/ai-customer-support/ai-voice-agent` are also listed.

---

## 5. Gaps and overlap

### 5.1 Overlap with sibling pages

| Section on this page | Also on | Recommendation |
|---|---|---|
| Six phases + phase-gates grid | /solutions/ai-voice-agents ("From Call Recordings to Live Calls: Six Phases" + "What Each Phase Delivers") | **High overlap.** Keep here (service = delivery). On solutions, shorten to a link, or differentiate gates here with voice-specific handover items (number, retention settings, transfer fallbacks) |
| After launch: measures | Solutions "After Launch: How to Tell If an AI Voice Agent Is Working" | High overlap. Keep on one page; here, reframe as "what we review with you each month" with cost per completed call |
| Three common mistakes | Solutions "Where AI Voice Agents Go Wrong: Three Mistakes" | High overlap. Replace here with **delivery** failure modes (see 5.2: unanswered transfer, tool timeouts, default retention) |
| Cost drivers | Solutions "What Drives the Cost of an AI Voice Agent" | Medium. Keep here (buyer of a service), add cost per completed call |
| Not a fit | Solutions "When an AI Voice Agent Is the Wrong Answer" | Medium. Ours is about us as a partner; fine |
| Calling rules | Solutions "Consent, Disclosure, Recording and Payment Rules"; product "Disclosure and Consent" | Three pages carry the same FCC/AI Act summary. Keep the dated detail on one (this page has the most); solutions and product should link here, or vice versa. Decision for owner |
| Which route (with prices) | Solutions "Platforms and How Each Bills" (no figures); product "How to Choose" | OK split: prices only here. Fix Bland/BAA wording |
| Call quality / latency | Product "Latency and Turn-Taking", "Testing" | Keep ours short; link to product page for settings detail |
| Phone set-up (FAQ 3) | Product "Phone Numbers and SIP Trunking" | Product owns SIP detail. Here, add only the ownership/porting angle |

### 5.2 Recommended additions (evidence-backed)

1. **"What you own" block (Must).** RaftLabs is the only competitor that states ownership; nobody covers the phone number. List: the number (held in your carrier account, can be forwarded or ported out), the platform account, prompts/scripts, tool connections, test calls, call logs and recordings, and how to export them. Evidence: Vapi, Retell and ElevenLabs all import numbers from your own Twilio/Telnyx/Vonage account (docs above), which is what makes this possible.
2. **Existing number: forward, import, SIP trunk or port (Should).** Four plain options in one short list or a FAQ rewrite: forward (fastest), import your carrier number into the platform (Vapi/Retell/ElevenLabs docs), connect your phone system by SIP trunk (Retell: "recommended" where supported; ElevenLabs: G.711/G.722, TCP/TLS), port (rarely needed; no voice-platform doc covers it). Link the product page for detail.
3. **Failure fallbacks (Must).** Evidence of real gotchas: on Vapi with Twilio/Telnyx/Vonage numbers "a busy or unanswered call ends"; Retell waits 30 s for a human by default and lets you cancel or bridge; Retell tool calls default to a 120 s timeout. Add: what happens when nobody answers a transfer (callback booked, message to the team), when the calendar or CRM is down or slow (short timeouts, a spoken "I'll take your details and we'll confirm by text", logged for follow-up), and when the voice platform itself is down (carrier forwarding to voicemail or a backup line).
4. **Retention defaults (Should).** Replace "kept only as long as you decide" with "platforms keep recordings and transcripts by default (Retell keeps everything with no automatic deletion unless retention is set; ElevenLabs keeps conversation data for 2 years; Vapi records by default), so we set retention before launch".
5. **Languages (Should).** One FAQ: each language gets its own script, test calls and review; four of five competitors cover multilingual. Use our own stance, no "48 languages" style claims.
6. **Cost per completed call (Should).** Define it (all provider charges ÷ calls resolved without a person) and give one arithmetic illustration from list prices, clearly labelled (e.g. a 3-minute call at Retell's "$0.105/min" preset is about $0.32 in platform charges before any transfer minutes). Only RaftLabs does anything similar.
7. **Concurrency FAQ (Optional).** "How many calls at once?" — limits are set by plan: ElevenLabs 4–40 concurrent calls by plan; Bland Start 10 concurrent and 100 calls/day. Ask owner if wanted.
8. **"How to choose an AI voice agent development company" (Optional).** Short checklist matching the only commercial SERP: ownership, real-phone testing, transfer fallbacks, disclosure, retention, who pays providers. Could retitle the existing comparison grid.
9. **Turn-taking tuning line (Optional).** "Every platform exposes turn-taking and interruption settings with defaults (Vapi, Retell, ElevenLabs, Twilio, OpenAI); we tune them on your real calls."
10. **Trust (owner).** Competitors lean on review ratings and case studies. Do not add any unless the owner supplies verifiable ones.
11. **Internal link (Optional).** `/blog/ai-chatbot-testing` is the only testing guide; it is about chatbots, so link only if the "Tested on real phones" bullet says "the same method as our chatbot testing guide". No voice blog post exists.

### 5.3 Fixes to existing copy (Must)

- FCC bullet: identification applies to all artificial-voice calls (row 1b).
- NH bullet: "told voters to skip the primary" (row 2).
- PECR bullet: cite regulations 19 and 24; contact = address or free-to-call number (row 4b).
- AI Act bullet: "Article 50(1) and (5)" (row 5).
- BAA bullet: Retell's BAA is self-signed at no extra fee; reword "on specific plans" (row 10).
- OWASP: remove "published 3 August 2026" (row 12) and align the 2025/2026 reference on /solutions/ai-voice-agents and file 06.
- Which-route "Watch out": Bland includes model costs; say "often, but not always" or name Vapi/ElevenLabs (row 17).
- Optional: add AB 1609 line (3.1).

---

## URLs opened (12 Dec 2026)

Competitors: raftlabs.com/services/voice-ai-development; forasoft.com/ai-call-agent-development; appinventiv.com/ai-voice-agent-development-services; mobisoftinfotech.com/services/conversational-voice-ai-development; belitsoft.com/ai-agent-development/ai-voice-agent; excellentwebworld.com/ai-voice-agent-development-services/ (403).

Vendors: docs.vapi.ai (customization/speech-configuration, call-forwarding, api-reference/phone-numbers/create, phone-numbers/import-twilio, tools/custom-tools, assistants/call-recording, security-and-privacy/zero-data-retention, security-and-privacy/hipaa); vapi.ai; vapi.ai/pricing; docs.retellai.com (api-references/create-agent, build/single-multi-prompt/transfer-call, deploy/custom-telephony, build/conversation-flow/custom-function, general/compliance); retellai.com; retellai.com/pricing; elevenlabs.io/docs/models; elevenlabs.io/docs/agents-platform (customization/conversation-flow, customization/tools/system-tools/transfer-to-human, phone-numbers/sip-trunking, phone-numbers/twilio-integration/native-integration, customization/tools, customization/privacy/retention, customization/privacy/zero-retention-mode (403), legal/hipaa); elevenlabs.io/pricing/agents; bland.ai/pricing; synthflow.ai/security; twilio.com/docs/voice/conversationrelay (+ /conversationrelay-noun, /best-practices); twilio.com/en-us/voice/pricing/us; twilio.com/en-us/hipaa; Twilio HIPAA-Eligible-Services.pdf; developers.openai.com/api/docs/guides (realtime-vad, realtime-conversations, realtime-sip, your-data); developers.openai.com/api/docs/pricing; help.openai.com/en/articles/20001069; developers.deepgram.com/docs/endpointing; developers.deepgram.com/docs/flux/quickstart.

Legal: docs.fcc.gov FCC-24-17A1.pdf, FCC-24-104A1.txt, DOC-404951A1.pdf; legislation.gov.uk/uksi/2003/2426/regulation/19 and /24; ico.org.uk telephone marketing (403); ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 and /article-113; law.cornell.edu/uscode/text/18/2511; law.cornell.edu/cfr/text/45/164.502; hhs.gov business associate pages (403 x2); ecfr.gov (redirect to unblock page, not followed); gdpr-info.eu/art-13-gdpr; leginfo Penal Code 632 (403); flsenate.gov 934.03 (522); ilga.gov 720 ILCS 5/14-2 (refused); leginfo AB 1609 (403); calmatters digitaldemocracy AB 1609 (403); gov.ca.gov 2026/09/28 and 2026/09/30 releases; genai.owasp.org/top-10-for-llm-applications-2026/; genai.owasp.org 2026/09/01 announcement.

Site: clickmastersaiautomation.com/sitemap.xml, sitemap_services.xml, sitemap_solutions.xml, sitemap_products.xml, /services/ai-voice-agents (HTML head).
