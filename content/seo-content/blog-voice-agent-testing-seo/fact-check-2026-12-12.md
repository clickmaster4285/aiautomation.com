# Fact-check: /blog/ai-voice-agent-testing

File checked: `content/blog/ai-voice-agent-testing.ts`. Date: 12 December 2026.
Method: every primary source re-opened on 12 Dec 2026 (WebFetch, plus raw-HTML grep for the two Twilio blog posts and `pdftotext` for the FCC PDF). The research README was used for leads only. The post file was not edited.

**Result: 1 WRONG (ElevenLabs mocking attribution), 0 UNVERIFIABLE, everything else VERIFIED. All 19 source URLs open and support what the post attributes to them.**

---

## WRONG

### 1. ElevenLabs tool mocking attributed to tool-call tests
- **Current text** (section "Simulated callers, recordings and real calls", list item 2):
  > `**Tool-call and next-reply tests:** ElevenLabs offers tests that check the agent "calls the right tool with the right parameters", with mocked tool responses so a test does not change live records.`
- **Problem:** the quote itself is correct, but on ElevenLabs' page mocking is only a feature of **Simulation** tests, not of Tool Call or Next Reply tests. Mocking also does not guarantee no live changes: "System tools and workflow tools are never mocked", and when no mock response matches you can choose to call the real tool.
- **Source** (https://elevenlabs.io/docs/eleven-agents/customization/agent-testing, under "Simulation Testing", "Tool Mocking"): "Simulation tests support tool mocking so your agent can receive controlled responses during a run instead of calling live systems." / "System tools and workflow tools are never mocked." Tool Call overview: "Ensures the agent calls the right tool with the right parameters".
- **Correction:**
  > `**Tool-call and next-reply tests:** ElevenLabs offers tests that check the agent "calls the right tool with the right parameters". Its simulation tests can also use mocked tool responses, so most tools return test data instead of calling live systems; system and workflow tools are never mocked.`

---

## VERIFIED

### Twilio: Guide to Core Latency (https://www.twilio.com/en-us/blog/developers/best-practices/guide-core-latency-ai-voice-agents)
| Claim in post | Source text |
|---|---|
| "Speech-to-Text (STT) => Large Language Model (LLM) => Text-to-Speech (TTS)" | Exact match. |
| "at least ten network traversals" on every turn | "To generate a single response, a cascaded agent requires at least ten network traversals: two voice legs over the public network (internet or PSTN) and eight inter-service handoffs." |
| "Mouth-to-Ear Turn Gap reflects the latency exactly as the user perceives it", from caller stopping to reply reaching ear | "Mouth-to-Ear Turn Gap reflects the latency exactly as the user perceives it: it begins when the user stops speaking and ends when the agent's reply reaches their ear." |
| "Platform Turn Gap" covers only the platform, excludes internet/phone network | "only reflects the latency within the voice agent platform" / excludes "latency introduced by the audio traveling across the internet or public switched telephone network" |
| "usually the long pole in the tent", tuned to avoid replying too soon | "End-of-turn detection is usually the long pole in the tent because systems are tuned to avoid false positives." |
| Targets 1,115 / 1,400 ms and 885 / 1,100 ms, median, first launch | Table: "Mouth-to-Ear Turn Gap 1,115 1,400"; "Platform Turn Gap 885 1,100"; "As of November 2025, these are our median end-to-end benchmark ranges for the initial launch of a voice agent" |
| "starting benchmarks, not best-in-class" | Heading on page: "These are starting benchmarks, not best-in-class" (body: "starting benchmarks, not a statement of best-possible performance"). |
| FAQ: about 1.1 s median, upper limit 1.4 s | Consistent with 1,115 / 1,400 ms. |

### Twilio: interruption handling blog (https://www.twilio.com/en-us/blog/insights/ai-voice-agent-interruption-handling, 25 Sep 2026)
- Barge-in origin: "this is a term borrowed from phone menus (IVRs) that let callers talk over the prompts instead of waiting them out." VERIFIED.
- "Talk over it, say "uh-huh," and turn on the faucet." VERIFIED exact.
- "Then call your agent from the loudest room you can find." Post quotes from "call…". VERIFIED.
- Short-phrase setting: "Conversation Relay's ignoreBackchannel attribute filters out short phrases so they won't trigger an interruption. It's off by default". VERIFIED.
- Measures (interruptions per call, first second, repeats, early hang-ups): "Interruptions per call", "Interruptions in the first second", "Repeat requests", "Early hang-ups and escalations". VERIFIED.

### Twilio: ConversationRelay TwiML (https://www.twilio.com/docs/voice/twiml/connect/conversationrelay)
- Separate setting for interruptions during the welcome greeting: `welcomeGreetingInterruptible`, "Controls what interruptions from the caller are permitted during the welcome greeting." Values `none`, `dtmf`, `speech`, `any`. VERIFIED. (`ignoreBackchannel` is also documented here.)

### Vapi
- https://docs.vapi.ai/test/voice-testing
  - "…but synthetic callers do not fully represent real callers and their environments." VERIFIED.
  - "Use manual calls and production review for silences, interruptions, and telephony behavior that neither can reproduce." VERIFIED.
  - "A tool reporting success does not independently prove that an external system changed." VERIFIED.
  - "Use multiple iterations for critical scenarios because one pass does not prove consistent behavior." VERIFIED.
  - "An AI tester acts as the caller and adapts during a complete conversation." VERIFIED.
- https://docs.vapi.ai/test/plan-test-coverage: "Primary and high-risk outcomes pass repeatedly, with the number of runs based on the impact and variability of the behavior". Supports "more runs the higher the impact". VERIFIED.
- https://docs.vapi.ai/observability/simulations-recording-replay: "one of your call recordings is played to the assistant in place of an AI tester"; "Vapi scores what the assistant's transcriber heard against an answer key you provide."; "There is no AI tester and no AI judge." "The score is calculated by fixed rules…". VERIFIED.
- https://docs.vapi.ai/customization/speech-configuration: "The default is 0.4 seconds, but you can increase it if the assistant is speaking too soon, or decrease it if there's too much delay." VERIFIED. numWords: "Increase it to avoid interruptions by brief acknowledgments like "okay" or "right"." The post's quoted words match exactly (only the nested quote marks become single quotes inside the post's double quotes, which is correct). VERIFIED.
- https://vapi.ai/pricing: "Pre-paid, $0.05/min Vapi hosting." (No Success Package tier). VERIFIED.

### Retell
- https://docs.retellai.com/test/test-phone: "Transfers to a phone number can't be tested in an audio test in the browser." VERIFIED exact. "…a phone call also tests the carrier audio path." VERIFIED. Keypad and SMS checks also on the page.
- https://docs.retellai.com/test/test-overview: "`Audio` starts a web call in your browser, so you hear the voice, latency, and interruptions." VERIFIED. "In a simulation test, an AI caller follows a saved scenario and Retell grades each run pass or fail." VERIFIED. Real-line-only list: "transfers to a phone number, SMS, keypad input, and carrier audio". This supports the key takeaway and FAQ.
- https://docs.retellai.com/test/testing-pricing: audio simulation tests, "your agent and the AI caller each bill a full voice minute". VERIFIED. Batches: "Every run of every test case bills, with no discount." VERIFIED.
- https://www.retellai.com/pricing: Voice Infra "$0.055/min", "Billed per second for the full call, with any voice engine." VERIFIED.

### ElevenLabs
- https://elevenlabs.io/docs/eleven-agents/customization/conversation-flow: Patient, "The assistant waits longer before taking its turn, giving users more time to complete their thoughts." VERIFIED. Modes Eager / Normal / Patient support "modes from eager to patient". "Disable interruptions when the complete delivery of information is crucial", with the example "such as legal disclaimers or safety instructions". VERIFIED.
- Agent testing: "Ensures the agent calls the right tool with the right parameters" VERIFIED. See the WRONG item for mocking.

### OpenAI VAD (https://developers.openai.com/api/docs/guides/realtime-vad)
- "With shorter values turns will be detected more quickly." VERIFIED.
- semantic_vad "uses a semantic classifier to detect when the user has finished speaking, based on the words they have uttered." This supports "judges from the words". VERIFIED.

### FCC 24-17 (https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf; WebFetch could not read the compressed PDF, so the text was extracted locally with pdftotext)
- Adopted 2 Feb 2024, released 8 Feb 2024, CG Docket 23-362.
- Para 2: "we confirm that the TCPA's restrictions on the use of "artificial or prerecorded voice" encompass current AI technologies that generate human voices." VERIFIED.
- "all artificial or prerecorded voice messages must provide certain identification and disclosure information for the entity responsible for initiating the call. In every case where the artificial or prerecorded voice message includes or introduces an advertisement or constitutes telemarketing, it must also offer specified opt-out methods…" This supports "identify who is calling, with an opt-out for marketing calls". VERIFIED.

### EU AI Act (Service Desk; EUR-Lex not used)
- Art 50 (https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50): 50(1) "the natural persons concerned are informed that they are interacting with an AI system"; 50(5) "…in a clear and distinguishable manner at the latest at the time of the first interaction or exposure." VERIFIED. Only 50(7) is marked AMENDED (codes of practice); no separate date for Art 50. Note: 50(1) has an exception where AI use is "obvious" to a reasonably well-informed person. The post does not need it, because it says "requires that people are informed".
- Art 113 (https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113): "It shall apply from 2 August 2026." Art 50 (Chapter IV) is not among exceptions (a) to (d). This supports "has applied since 2 August 2026". VERIFIED.

### Twilio US voice pricing (https://www.twilio.com/en-us/voice/pricing/us; page says "Pricing current as of October 2026")
- Local number $1.15/mo; inbound local $0.0085/min; outbound to US $0.0140/min; recording $0.0025/min; storage $0.0005/min per month. All VERIFIED.

### Worked example and general claims
- The dental example is in a callout titled "Illustrative example, not a client case", with "Every figure below is illustrative." The cost table is captioned "(illustrative inputs, not a quote)". It makes no claim of real outcomes. VERIFIED.
- Arithmetic: 400 × 3 × $0.15 = $180; $180 ÷ 300 = $0.60. Correct.
- No accuracy guarantees, success rates or invented statistics were found. Latency figures appear only as Twilio's targets, and the post says to "set your own pass marks". Prices are dated and attributed to the providers' pages. VERIFIED.
- Minor, no change needed: "Some platforms let you change the setting for a single step" is supported loosely by ElevenLabs ("Combine with workflows to dynamically adjust turn eagerness based on conversation context"). No platform is named, so it is acceptable.
