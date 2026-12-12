# Fact-check, round 2: /services/ai-voice-agents (12 Dec 2026)

- **File checked:** `content/services/ai-voice-agents.ts` (read in full; not edited)
- **Method:** I opened every primary source again on 12 Dec 2026. FCC PDFs were downloaded and their text extracted locally with `pdftotext`, so those quotes are exact. Other pages were read through WebFetch, which summarises, so short quotes are near-verbatim. Blocked sources were tried once and not retried.
- **Result:** every other checked claim is VERIFIED. Two need small wording fixes: the ElevenLabs "fastest model" wording and the precision of the Retell 30-second default. One claim has no source and should be cut or softened: "being upfront makes callers more patient". One claim is UNVERIFIABLE: the all-party recording states. The page claims no fabricated results, clients, guarantees, uptime or compliance.

---

## 1. Legal and regulatory

| # | Page text (short) | Verdict | Source and quote |
|---|---|---|---|
| L1 | FCC 24-17 "released on 8 February 2024" | VERIFIED | FCC-24-17A1.pdf: "Adopted: February 2, 2024 Released: February 8, 2024" |
| L2 | TCPA restrictions on "artificial or prerecorded voice" calls "encompass current AI technologies that generate human voices." | VERIFIED (exact quote) | ¶2: "we confirm that the TCPA's restrictions on the use of "artificial or prerecorded voice" encompass current AI technologies that generate human voices." |
| L3 | "Such calls need the called party's prior express consent" | VERIFIED | ¶2: "require the prior express consent of the called party to initiate such calls absent an emergency purpose or exemption." (The page leaves out the emergency/exemption carve-out. That is acceptable in a summary.) |
| L4 | "...and must identify who is calling" (applies to all such calls) | VERIFIED | ¶9: "our rules require that all artificial or prerecorded voice messages must provide certain identification and disclosure information for the entity responsible for initiating the call." |
| L5 | "calls that contain telemarketing also need prior express written consent and an opt-out" | VERIFIED | fn 13: "If these robocalls introduce an advertisement or contain telemarketing, the Commission's rules require that the caller obtain the prior express written consent of the called party." ¶9: "In every case where the artificial or prerecorded voice message includes or introduces an advertisement or constitutes telemarketing, it must also offer specified opt-out methods" |
| L6 | NH: "Two days before the January 2024 New Hampshire primary, AI-generated calls imitating President Biden's voice told voters to skip the primary. The FCC fined the consultant behind them $6,000,000 (September 2024)" | VERIFIED | FCC-24-104A1.txt: "$6,000,000 penalty against Steve Kramer"; adopted 26 Sep 2024, released 30 Sep 2024; calls on 21 Jan 2024, "two days before the New Hampshire Primary Election"; voice "artificially created to sound like President Biden"; message: "It's important that you save your vote for the November election." ("Skip the primary" is a fair paraphrase.) |
| L7 | "the carrier that transmitted them agreed to a $1,000,000 civil penalty (August 2024)" | VERIFIED | DOC-404951A1.pdf: "WASHINGTON, August 21, 2024--The Federal Communications Commission today announced a settlement ... against Lingo Telecom, a voice service provider that transmitted spoofed robocalls"; "Lingo Telecom to Pay $1 Million Civil Penalty" |
| L8 | PECR reg 19: automated marketing calls need prior consent | VERIFIED | legislation.gov.uk reg 19(2) (substituted 2016): applies where "the called line is that of a subscriber who has previously notified the caller" of consent; "There are currently no known outstanding effects." |
| L9 | PECR reg 24: the message must give "the caller's name and an address or a free-to-call number" | VERIFIED | reg 24(1)(a) applies to regs 19 and 20; 24(2): "the name of the person"; "either the address of the person or a telephone number on which he can be reached free of charge" |
| L10 | EU AI Act Art 50(1): people informed they are interacting with an AI system unless obvious | VERIFIED | ai-act-service-desk Art 50(1): "Providers shall ensure that AI systems intended to interact directly with natural persons ..." "...the natural persons concerned are informed that they are interacting with an AI system", with an exception where this is obvious. Para 1 carries no Digital Omnibus "AMENDED" label (text as at 27 July 2026). |
| L11 | Art 50(5): "at the latest at the first interaction" | VERIFIED | Art 50(5): "in a clear and distinguishable manner at the latest at the time of the first interaction or exposure." |
| L12 | "from 2 August 2026" (Art 113) | VERIFIED | Art 113: "It shall apply from 2 August 2026." None of the exceptions (a)–(d) names Art 50. |
| L13 | California AB 1609 "on customer service chatbots, signed on 28 September 2026, adds chatbot disclosure and a good-faith effort to connect customers to a person" | VERIFIED (release only) | gov.ca.gov release dated "Sep 28, 2026": "AB 1609 by Assemblymember Rick Chavez Zbur (D-Hollywood) — Customer service chatbots"; it requires large businesses to make a good-faith effort to connect a customer to a human within 15 minutes of a request, or to schedule an appointment; "Disclose when connecting with customer service if the representative is a chatbot and not a human". The release does not mention voice or phone customer service, so "we check whether it applies to your calls" is the right hedge. Optional precision: say "large businesses". Bill text was not checked (leginfo blocked in round 2). |
| L14 | US federal one-party consent, 18 U.S.C. §2511(2)(d) | VERIFIED | Cornell LII: "It shall not be unlawful under this chapter for a person not acting under color of law to intercept" where the person is a party or one party has given prior consent, unless the purpose is criminal or tortious. |
| L15 | "several states, including California, Florida and Illinois, require every party to agree" | **UNVERIFIABLE** | leginfo Penal Code 632 returned 403; leg.state.fl.us 934.03 and ilga.gov 720 ILCS 5/14-2 refused the connection. Not retried. |
| L16 | GDPR: told purpose and legal basis at the time data is collected | VERIFIED | Art 13(1): "the controller shall, at the time when personal data are obtained, provide the data subject with ..."; (c) "the purposes of the processing for which the personal data are intended as well as the legal basis for the processing" |

## 2. Prices and arithmetic

| # | Page text | Verdict | Source and quote |
|---|---|---|---|
| P1 | Retell "$0.07–$0.31 a minute" | VERIFIED | retellai.com/pricing: "$0.07-$0.31" "min for AI Voice Agents" |
| P2 | "Retell's $0.105-a-minute preset" | VERIFIED | "Best value$0.105/min" (other presets: $0.134, $0.198). Calculator assumptions: "LLM: Tell-1 Voice: Retell Retell Voice Infra Average call length: 2 min". The page does not itemise the preset. It matches $0.055 infra + $0.035 Tell-1 + $0.015 voice (an inference) and appears to **exclude** telephony (US Twilio $0.015/min is listed separately). "Platform charges" is therefore the right label. |
| P3 | 3 min × $0.105 ≈ $0.32 | VERIFIED | 3 × 0.105 = 0.315, which rounds to $0.32 |
| P4 | Vapi "$0.05 a minute for hosting with models passed through at cost" | VERIFIED | vapi.ai/pricing: "$0.05/min Vapi hosting"; "Models pass-through at cost"; "Provider costs with no markup" |
| P5 | Vapi "$2,000-a-month HIPAA add-on" | VERIFIED | "$2,000" "/ month"; "HIPAA eligible data handling. Standard Data Processing Agreement and Business Associate Agreement" |
| P6 | Bland "$0.14 a minute on its Start plan"; "Bland's rate includes its models" | VERIFIED | bland.ai/pricing: "$0.14/min", "$0 platform fee"; "No token charges"; the language model, speech-to-text and text-to-speech are listed under "Included in your per-minute rate"; phone is "billed separately" |
| P7 | ElevenLabs Agents "$0.08 a minute"; the LLM is billed on top | VERIFIED | elevenlabs.io/pricing/agents: "Calls use credits at $0.08 per minute"; "LLM fees are billed separately from call minutes"; "Telephony is billed at cost". (Burst calls are $0.16/min and burst is on by default. Not on the page, which is fine.) |
| P8 | Twilio "US local calls from $0.0085 a minute inbound and $0.014 outbound" | VERIFIED | twilio.com/en-us/voice/pricing/us: inbound local "$0.0085/ min"; outbound local "$0.0140" |
| P9 | OpenAI realtime "billed per audio token" | Not re-opened this round; verified in round 2 research (developers.openai.com/api/docs/pricing) | — |

## 3. Retention, BAA, model terms

| # | Page text | Verdict | Source and quote |
|---|---|---|---|
| D1 | "Vapi records calls by default" | VERIFIED | docs.vapi.ai/assistants/call-recording: "Enable call recording ... Default: `true`"; "Retention periods vary by billing option." |
| D2 | "Retell keeps call data with no automatic deletion unless a retention period is set" | VERIFIED | docs.retellai.com/api-references/create-agent, data_storage_retention_days: "If not set, data is retained forever (no automatic deletion)." data_storage_setting default: "everything". |
| D3 | "ElevenLabs keeps conversation data for two years" | VERIFIED | elevenlabs.io/docs/agents-platform/customization/privacy/retention: "By default, ElevenLabs retains conversation data for 2 years." |
| D4 | "Retell, Vapi, Bland, Synthflow and ElevenLabs each offer [a BAA], some only on enterprise plans or as a paid add-on" | VERIFIED | Retell (docs.retellai.com/general/compliance): available for "self-signing"; "There is no additional fee to sign these agreements"; no plan restriction stated. Vapi (docs.vapi.ai/security-and-privacy/hipaa): "HIPAA is available as a paid compliance add-on"; BAA sent by email. Bland (pricing table): BAA "—" on Start and Build, "Included" on Enterprise. ElevenLabs (agents-platform/legal/hipaa): "only available for Enterprise tier subscriptions"; Zero Retention Mode also required. Synthflow (synthflow.ai/security): "Synthflow signs a Business Associate Agreement with customers using its HIPAA Setting"; no plan restriction stated. |
| D5 | "OpenAI lists its realtime endpoints as HIPAA-eligible" | VERIFIED | help.openai.com/en/articles/20001069 lists "/v1/realtime" and "/v1/live/sessions" as covered endpoints. Note: "API HIPAA eligibility requires an executed OpenAI BAA." The page's next sentence covers this. |
| D6 | OpenAI: API data not used for training unless you opt in, since 1 March 2023 | VERIFIED | developers.openai.com/api/docs/guides/your-data: "As of March 1, 2023, data sent to the OpenAI API is not used to train or improve OpenAI models" "unless you explicitly opt in" |
| D7 | Abuse-monitoring logs "kept for up to 30 days" | VERIFIED | "retained for up to 30 days" |
| D8 | "its realtime voice endpoint is eligible for zero data retention" | VERIFIED | Table row: "/v1/realtime | No | 30 days | None | Yes | No" (the Yes is in the ZDR-eligible column) |

## 4. Platform behaviour and advertised figures

| # | Page text | Verdict | Source and quote |
|---|---|---|---|
| B1 | "a transfer through some phone carriers that is busy or unanswered simply ends the call" (Vapi) | VERIFIED | docs.vapi.ai/call-forwarding: "On Twilio, Telnyx, and Vonage, a busy or unanswered call ends." |
| B2 | "another waits 30 seconds for a person by default" (Retell) | VERIFIED, but **imprecise** | docs.retellai.com/build/single-multi-prompt/transfer-call. This is the Warm Transfer "Wait Time for Agent Answer", which applies only when "Internal queue or hold system" is set to Yes: "The agent then waits until a real person starts speaking before it debriefs, within the Wait Time for Agent Answer you set. Defaults to 30 seconds." No default is stated in text for ring duration. **Suggested wording:** "another, on a warm transfer to a queue, waits 30 seconds by default for a person to pick up". |
| B3 | "gives a tool call up to 120 seconds before timing out" (Retell) | VERIFIED | docs.retellai.com/build/conversation-flow/custom-function: "Set **Timeout** in seconds, from 1 to 600; it defaults to 120 seconds." |
| B4 | "Retell advertises a response time of about 600 milliseconds" | VERIFIED | retellai.com: "Retell AI voice agents respond in about 600 milliseconds, so conversations keep their natural rhythm." |
| B5 | "ElevenLabs quotes a median of about 100 milliseconds for its fastest voice model, 'excluding application & network latency'" | **WRONG (minor wording)** | elevenlabs.io/docs/models: Flash v2.5 "Ultra-low latency (~100ms†)" and Eleven v4 Turbo "Ultra-low latency (median latency of ~100ms†)"; "† Median, excluding application & network latency." The docs never call a model "fastest", and two models share the ~100 ms figure. **Current:** "for its fastest voice model". **Correction:** "for its lowest-latency voice models". The quoted footnote is exact. |
| B6 | "Prompt injection is ranked first in the OWASP Top 10 for LLM Applications 2026" | VERIFIED | genai.owasp.org/top-10-for-llm-applications-2026/: "LLM01:2026 Prompt Injection". The page shows no publication date, and the service page correctly gives none. |

## 5. Fabrication, guarantee and outcome scan

- **No client names, testimonials, results, uptime figures, compliance certifications or guarantees** appear on the page. The physio example is labelled "This example is an illustration, not a client case." The case study is presented as showing "tech stack and test method", not outcomes.
- **Internal cross-reference checked:** the "seven tests" claim matches `content/blog/ai-voice-agent-testing.ts` (h1 "7 Tests ..."; Tests 1–7).
- **Unsourced empirical claim:** FAQ "Will callers know they are talking to AI?" says: "Being upfront also tends to make callers more patient with the occasional misunderstanding." No source supports it. **Recommendation:** delete it or make it a design reason, e.g. "It also sets the right expectations if the agent misunderstands."
- **Soft generalisations, acceptable:**
  - "Every platform has settings for how long the agent waits before replying and how easily it can be interrupted." Round 2 research documented these settings on Vapi, Retell, ElevenLabs, Twilio and OpenAI. "Every" is broad; "the main platforms" would be safer.
  - "Modern voices sound natural" is opinion.
- **Commitments** ("our agents say they are AI", "we do not build cold-calling agents", "do not take card numbers by voice") are business statements for the owner to confirm, not third-party facts.

## Sources opened (12 Dec 2026)

docs.fcc.gov FCC-24-17A1.pdf, FCC-24-104A1.txt, DOC-404951A1.pdf; legislation.gov.uk/uksi/2003/2426/regulation/19 and /24; ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 and /article-113; law.cornell.edu/uscode/text/18/2511; gdpr-info.eu/art-13-gdpr; gov.ca.gov/2026/09/28/governor-newsom-signs-commonsense-legislation-to-make-your-life-easier/; retellai.com, retellai.com/pricing; docs.retellai.com (api-references/create-agent, build/single-multi-prompt/transfer-call, build/conversation-flow/custom-function, general/compliance); vapi.ai/pricing; docs.vapi.ai (assistants/call-recording, call-forwarding, security-and-privacy/hipaa); bland.ai/pricing; elevenlabs.io/pricing/agents; elevenlabs.io/docs/models; elevenlabs.io/docs/agents-platform (customization/privacy/retention, legal/hipaa); synthflow.ai/security; twilio.com/en-us/voice/pricing/us; developers.openai.com/api/docs/guides/your-data; help.openai.com/en/articles/20001069; genai.owasp.org/top-10-for-llm-applications-2026/.

Blocked (tried once, not retried): leginfo.legislature.ca.gov Penal Code 632 (403); leg.state.fl.us 934.03 (connection refused); ilga.gov 720 ILCS 5/14-2 (connection refused).
