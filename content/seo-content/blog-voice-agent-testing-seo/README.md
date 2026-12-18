# Blog research: AI voice agent testing

Research date: 12 December 2026. Research only: no site code was edited.
Supports: `/services/ai-voice-agents` (content/services/ai-voice-agents.ts).
Method: overlap read of 5 local files, 6 standard US web searches (this is not a rank check; no volume or difficulty data, so those are **Not available**), and primary sources opened on 12 Dec 2026. Quotes below are verbatim from the fetch. Anything that could not be opened is marked UNVERIFIABLE.

---

## 1. Overlap check

### What already exists

| Page | Testing / latency / cost content it already owns |
|---|---|
| `/products/ai-customer-support/ai-voice-agent` | H2 **"AI Voice Agent Testing"** (Vapi simulations, Retell pass/fail sims, Amazon Connect constant tools, Aircall test-call limits, Intercom unpublished number, Zendesk every language; the **three layers: simulated conversations, real calls, limited launch**). H2 **"AI Voice Agent Latency and Turn-Taking"** (OpenAI barge-in, Vapi stop speaking plan, ElevenLabs turn eagerness, Twilio ConversationRelay interruptible; "we do not quote latency figures"). H2 "Billing and the AI Voice Agent Containment Rate" (billing bases per vendor; contained vs solved). Its SEO package (content/seo-content/products-ai-voice-agent-seo/03) lists **"AI voice agent testing" and "AI voice agent latency" as secondary keywords** of this page. |
| `/services/ai-voice-agents` | H2 "How We Make Voice Agents Sound Right and Stay Accurate" (Retell ~600 ms and ElevenLabs ~100 ms advertised figures; short answers, interruptions, read-back, approved answers, real phones, re-run test set). Phase 4 Testing row. "After Launch" measures (outcomes, transfers, hang-ups, call reviews, booking accuracy, **cost per call** as a review measure). Three mistakes grid ("Slow or talks over people"). Calling rules (consent, disclosure, recording). Cost drivers list. Physio clinic example. |
| `/solutions/ai-voice-agents` | Platforms and how each bills (Retell, Vapi, Bland, ElevenLabs, OpenAI Realtime, Twilio). Evidence section (Stivers 2009 PNAS turn gaps; ElevenLabs Flash ~100 ms excl. network; Gartner 64%). Rules section (FCC Feb 2024, EU AI Act Art 50, recording one/all-party, PECR reg 19). Mistake "Testing only on clean, scripted calls". After-launch measures incl. "Response delay". Property-manager example. |
| `/blog/ai-chatbot-testing` | Test set built from real questions, 5-point answer rubric, people grade first, retrieval vs answer diagnosis, "I don't know", hand-over with context, lookups checked in the record, hostile messages, first message says it is AI, widget/WhatsApp/email channel tests, platform test tools, pass marks set in advance, holiday-park example, re-test after launch. No voice content. |
| `/blog/ai-agent-evaluation-checklist` | 12 checks: job and finish line, pass marks, sign-off owner, test set from past cases, copies not live records, task success, tool calls, repeat runs, hand-over, forbidden actions, prompt injection, runaway caps, logging, cost and time per task, regression, shadow mode, go/no-go. Warranty-claim example. |

### The new post must NOT repeat
- The product page's three-layer model (simulated / real calls / limited launch) as a structure, or its vendor roll-call of test tools (Amazon Connect constant tools, Aircall, Intercom, Zendesk).
- The billing-basis table per vendor (solutions page) and the containment-rate argument (product page).
- Stivers 2009, Gartner 64%, ElevenLabs ~100 ms and Retell ~600 ms advertised figures (already used twice). If latency figures are needed, use Twilio's published *budget* framing instead (below), labelled as Twilio's targets.
- The legal summaries (FCC, Art 50, recording, PECR, PCI). The post gets **one short "test the legal moments" section** that tests the disclosure, recording notice and opt-out are *spoken and logged*, and links out for the rules.
- Generic eval method already owned by the two blog posts: building a test set from real cases, rubric scoring, people grade first, setting pass marks in advance, repeat runs, prompt injection, shadow mode, go/no-go sign-off. Refer and link, don't re-teach.
- Phrases "AI agent evaluation", "how to test AI agents", "AI agent evaluation metrics" (owned by /products/ai-agents-platforms/ai-agent-development) and "AI chatbot testing".

### Distinct angle (voice-only)
Things no existing page does: a **numbered, measurable test plan for what only happens on a phone call**:
1. Latency measured as a budget: mouth-to-ear vs platform turn gap, p50/p95, measured late in the call and while a tool lookup runs.
2. Turn-taking: endpointing too early (cuts off slow talkers, people reading numbers) vs too late (dead air), tested per field type.
3. Barge-in, backchannels ("uh-huh") and noise false-interrupts, with the setting each maps to, and which messages must not be interruptible (disclosure).
4. Telephony: carrier audio path, keypad (DTMF), caller ID, SMS, voicemail/IVR detection, and **transfers** (warm/cold, busy/no-answer, out-of-hours fallback) which browser tests cannot reach.
5. Speech accuracy on the values that matter (names, dates of birth, phone numbers, postcodes): word error rate on your own recordings vs read-back confirmation.
6. Cost per **completed** call: per-minute components stacked, divided by calls that actually reached the intended outcome, including test-run costs (simulations bill both sides).

**Verdict: overlap is moderate, not too high, but there is one keyword clash.** The product page lists "AI voice agent testing" as a secondary keyword with its own H2. Recommendation (owner decision): the post owns **"AI voice agent testing"** (SERP intent is informational how-to; every top result is a guide or doc, so a post fits it better than a product page), and the product page H2 is renamed to a software-choice angle, e.g. "Testing Tools to Look For in Voice Agent Software", with a link to the post, and the keyword is removed from its package. The product page keeps "AI voice agent latency"; the post must not use that exact phrase in title/H1/H2s.
**Fallback if the owner keeps the product page as is:** target "voice agent testing checklist" + "how to test an AI phone agent" with the title "Voice Agent Testing Checklist: 7 Tests Before Launch".

---

## 2. SERP snapshot (WebSearch standard, US, 12 Dec 2026)
Volume / difficulty: **Not available** for all six queries.

| Query | Top results (type) | Coverage | Gaps |
|---|---|---|---|
| AI voice agent testing | arXiv 2511.04133 "Testing the Testers" (paper); ServiceNow docs "Test AI voice agents" (vendor doc); Vapi docs voice-testing (vendor doc); JustCall how-to (vendor blog); Webex continuous testing (vendor blog); Deepgram "evaluate before real calls" (vendor blog); Murf (2 posts); TestMu AI; Speechmatics "11 best testing platforms"; dev.to harness posts | Non-determinism, simulated callers, platform roundups, continuous testing | Almost all vendor-selling; few give measurable pass marks; cost per completed call absent; transfers thin |
| voice AI testing checklist | Webex; JustCall; arXiv; Langfuse guide; TestMu; Deepgram; Quash Bugs how-to; Verloop docs; Coval "Scenarios, Pass Rules, and a Checklist"; Telus Digital; SD Times; Speechmatics; JustCall pilot plan | Coval: p95 latency, judge calibration, CI, load. JustCall: interruptions, 4 transfer tests, compliance | Coval: no cost per call, telephony infra not covered, no barge-in thresholds, no languages. Deepgram: no 8 kHz/telephony, no percentiles, no cost, no disclosure |
| voice agent latency | Twilio "Guide to Core Latency (Cascaded)"; arXiv 2611.19118 (Pipecat/LiveKit/GPT-Live measured); Hugging Face latency playbook; ElevenLabs blog; JustCall; Webex; Rework; NVIDIA; LiveKit field guide; Telnyx; Deepgram docs (404 on fetch); SignalWire; Cresta; Quiq; Picovoice; Retell "learn" | Stage budgets, targets, p50/p95 | Engineering-heavy; little "how a business owner checks it on its own line" |
| voice agent interruption handling | arXiv papers (robots, IHBench, TASTE2, Joi-Bench); Twilio blog (Sep 2026); Voiceflow docs; LiveKit turn docs; Deepgram Flux docs | Settings and research | No test script for a non-engineer; little on "which messages should not be interruptible" |
| test AI phone agent | Jotform (several feature/help pages); Zendesk "Testing a voice AI agent"; Retell docs phone testing; TestMu; UserTesting; AssemblyAI+Cekura; Whippy; zeeg | Mostly product-specific "how to place a test call" | No platform-neutral checklist of what a phone call proves that a browser does not |
| voice agent cost per call | Aircall (3 locales); Microsoft Learn voice pricing scenarios; Murf; dev.to (3); JustCall (4 posts); CloudTalk (2); TNW; Quo | Per-minute ranges, vendor estimates, human comparison | Unsourced ranges; nobody divides by **completed** calls or counts test-run cost; all vendor-interested |

**Gap the post can own:** a platform-neutral, measurable voice test plan for buyers and operators, with each test tied to the setting it tunes and a cost-per-completed-call formula built from published price components. Do not use the "42% of issues are voice-specific" (Hamming via Speechmatics) or vendor per-minute ranges: not primary.

---

## 3. Primary-source facts (opened 12 Dec 2026)

### Testing tools
- **Vapi, "Testing voice agents"** https://docs.vapi.ai/test/voice-testing
  - "Voice Simulations exercise speech recognition, voice output, and conversation timing, but synthetic callers do not fully represent real callers and their environments."
  - "An AI tester acts as the caller and adapts during a complete conversation."
  - "A tool reporting success does not independently prove that an external system changed."
  - "One pass does not prove consistent behavior" (critical scenarios need repeat runs).
  - "Use manual calls and production review for silences, interruptions, and telephony behavior that neither can reproduce."
  - "Chat Simulations run faster and cost less than voice Simulations."
- **Vapi, "Plan test coverage"** https://docs.vapi.ai/test/plan-test-coverage — "Cover high-impact behavior even when it is rare." / "Increase coverage for regulated, high-volume, or high-consequence use cases." / high-risk outcomes should "pass repeatedly, with the number of runs based on the impact and variability of the behavior." / Handoffs: "The agent chooses the right destination, gives context, and handles an unavailable destination."
- **Vapi, recording replay** https://docs.vapi.ai/observability/simulations-recording-replay — "one of your call recordings is played to the assistant in place of an AI tester"; it "scores what the assistant's transcriber heard against an answer key you provide"; "There is no AI tester and no AI judge. The score is calculated by fixed rules."; WER is "The share of answer-key words the transcriber got wrong". Purpose includes checking names, dates of birth, medication doses and phone numbers.
- **Retell, "Testing overview"** https://docs.retellai.com/test/test-overview — "Audio starts a web call in your browser, so you hear the voice, latency, and interruptions." / "Call your agent, or have it call you, to check what only a real phone line can:" / "In a simulation test, an AI caller follows a saved scenario and Retell grades each run pass or fail."
- **Retell, "Phone call testing"** https://docs.retellai.com/test/test-phone — "a phone call also tests the carrier audio path." / "Transfers to a phone number can't be tested in an audio test in the browser." / "Check that the agent navigates phone menus or responds to keypad input as expected." / SMS: "Check that messages sent by the agent arrive."
- **Retell, batch tests** https://docs.retellai.com/test/batch-test-simulation — example "runs each one 3 times, and checks that the pass rate holds"; 1 to 10 runs per case; "a pass rate for the batch and a transcript and verdict for every run."
  - NOTE: the product page says Retell notes the same test can pass one run and fail the next because caller and grader are AI. **Not found on these two pages today**; do not carry that into the post without re-finding it.
- **Retell, "Testing pricing"** https://docs.retellai.com/test/testing-pricing — audio simulations bill "Per minute, plus a fixed cost per run"; agent and AI caller each "bill a full voice minute"; batches: "Every run of every test case bills, with no discount." (Useful for the cost section: testing itself costs minutes.)
- **ElevenLabs, "Agent Testing"** https://elevenlabs.io/docs/eleven-agents/customization/agent-testing — Simulation: "Runs end-to-end, multi-turn conversations with a simulated user"; Next Reply: "Validates the agent's next response against success criteria"; Tool Call: "Ensures the agent calls the right tool with the right parameters"; "Simulation tests support tool mocking so your agent can receive controlled responses during a run."; "System tools and workflow tools are never mocked." Page does not say whether tests run on audio. Old "Simulate conversation" API is deprecated (search snippet: removal 31 Oct 2026) — do not cite it.

### Latency (all vendor figures are ADVERTISED or TARGETS, never measured by us)
- **Twilio blog, "A Guide to Core Latency in AI Voice Agents (Cascaded Edition)"** https://www.twilio.com/en-us/blog/developers/best-practices/guide-core-latency-ai-voice-agents
  - Pipeline: "Speech-to-Text (STT) => Large Language Model (LLM) => Text-to-Speech (TTS)".
  - "End-of-turn detection is usually the long pole in the tent because systems are tuned to avoid false positives."
  - "Mouth-to-Ear Turn Gap reflects the latency exactly as the user perceives it"; "it begins when the user stops speaking and ends when the agent's reply reaches their ear."
  - "Platform Turn Gap only reflects the latency within the voice agent platform." It "excludes latency introduced by the audio traveling across the internet or public switched telephone network."
  - "a cascaded agent requires at least ten network traversals: two voice legs over the public network (internet or PSTN) and eight inter-service handoffs."
  - Targets (Twilio's "median end-to-end benchmark ranges for the initial launch", "starting benchmarks, not best-in-class"): mouth-to-ear target 1,115 ms / upper 1,400 ms; platform 885 ms / 1,100 ms; STT 350/500; LLM TTFT 375/750; TTS TTFB 100/250. Label as Twilio's published targets.
- **ElevenLabs models** https://elevenlabs.io/docs/overview/models — Flash v2.5 "~100ms†"; "† Median, excluding application & network latency." ADVERTISED; already used on service and solutions pages.
- **Retell pricing page** does not advertise a latency figure (checked). The ~600 ms on the service page was not re-checked here.
- **Deepgram** https://developers.deepgram.com/docs/voice-agent-latency — **404, UNVERIFIABLE.**
- **ITU-T G.114** https://www.itu.int/rec/T-REC-G.114 — title "One-way transmission time", in force edition 05/03 (amendments 09/03 Appendix II VoIP delay guidance, 11/09). The summary page **does not state 150 ms / 400 ms: those values are UNVERIFIABLE** from primary text; do not use.

### Turn detection / endpointing / barge-in settings
- **Vapi, "Speech configuration"** https://docs.vapi.ai/customization/speech-configuration — startSpeakingPlan: "This plan defines the parameters for when the assistant begins speaking after the customer pauses or finishes."; waitSeconds "The default is 0.4 seconds, but you can increase it if the assistant is speaking too soon". stopSpeakingPlan: "defines when the assistant stops talking after detecting customer speech."; numWords: "Increase it to avoid interruptions by brief acknowledgments like "okay" or "right"."; voiceSeconds "The default is 0.2 seconds"; backoffSeconds "The default is 1 second".
- **OpenAI, "Voice activity detection (VAD)"** https://developers.openai.com/api/docs/guides/realtime-vad — server_vad: "It uses periods of silence to automatically chunk the audio."; silence_duration_ms: "With shorter values turns will be detected more quickly."; semantic_vad "uses a semantic classifier to detect when the user has finished speaking, based on the words they have uttered."; eagerness default `auto` (= medium). "The `create_response` and `interrupt_response` fields are only used in speech-to-speech conversations." (The 500 ms default and 8/4/2 s timeouts appeared only in search snippets of other OpenAI pages: not confirmed on the guide; don't state.)
- **ElevenLabs, "Conversation flow"** https://elevenlabs.io/docs/eleven-agents/customization/conversation-flow — Eager: "jumping in at the earliest opportunity"; Patient: "waits longer before taking its turn, giving users more time to complete their thoughts."; "Soft timeout provides immediate audio feedback when the LLM takes longer than expected to generate a response."; "Interruption handling determines whether users can interrupt your assistant while it's speaking."; "Disable interruptions when the complete delivery of information is crucial" (legal disclaimers, safety instructions).
- **Twilio ConversationRelay TwiML** https://www.twilio.com/docs/voice/twiml/connect/conversationrelay — interruptible: "Specifies if caller speech can interrupt TTS playback."; interruptSensitivity: "Controls how easily caller speech can interrupt the agent's TTS playback"; "`high` is the most responsive and easiest to trigger."; welcomeGreetingInterruptible: "Controls what interruptions from the caller are permitted during the welcome greeting."; turnMinSilence: "The minimum duration of silence in milliseconds that Conversation Relay waits before it ends the caller's turn."
- **Twilio WebSocket messages** https://www.twilio.com/docs/voice/conversationrelay/websocket-messages — interrupt: "Conversation Relay sends this message when the caller interrupts TTS playback by speaking." Example payload fields `utteranceUntilInterrupt`, `durationUntilInterruptMs` (useful for measuring "interrupted in the first second").
- **Twilio blog, interruption handling (25 Sep 2026)** https://www.twilio.com/en-us/blog/insights/ai-voice-agent-interruption-handling — barge-in: "a term borrowed from phone menus (IVRs) that let callers talk over the prompts instead of waiting them out."; ignoreBackchannel "filters out short phrases so they won't trigger an interruption." (off by default); eotThreshold "the confidence the model needs before it finalizes a turn" (0.5–0.9, default 0.8); test advice: "Talk over it, say "uh-huh," and turn on the faucet." and "call your agent from the loudest room you can find."; watch interruptions per call, interruptions in the first second, repeat requests, early hang-ups.

### Legal checks that belong in a test plan (summarise in one section, link to service page for rules; not legal advice)
- **FCC 24-17, Declaratory Ruling, CG Docket 23-362** https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf — "Adopted: February 2, 2024 Released: February 8, 2024". Para 2: "we confirm that the TCPA's restrictions on the use of "artificial or prerecorded voice" encompass current AI technologies that generate human voices." Para 9: "all artificial or prerecorded voice messages must provide certain identification and disclosure information for the entity responsible for initiating the call." and, for advertising/telemarketing, "it must also offer specified opt-out methods". → Test: outbound script speaks the business identity and opt-out, and the opt-out is logged.
- **EU AI Act Art 50** https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 — 50(1): "in such a way that the natural persons concerned are informed that they are interacting with an AI system"; 50(5): "in a clear and distinguishable manner at the latest at the time of the first interaction or exposure." and "The information shall conform to the applicable accessibility requirements." **Art 113** https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113 — "It shall apply from 2 August 2026." (Art 50 is not in the listed exceptions.) → Test: disclosure is in the first turn and is not interruptible (ElevenLabs/Twilio welcomeGreetingInterruptible settings).
- **UK ICO call recording** (employment monitoring guidance) — **403, UNVERIFIABLE.** Search snippet suggested callers must be told calls are recorded and why; do not quote.
- **HHS business associates** https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/index.html — **403, UNVERIFIABLE.** Vapi pricing does confirm a vendor offer: HIPAA add-on "$2,000 per month", "HIPAA eligible data handling. Standard Data Processing Agreement and Business Associate Agreement." → Test: test calls for clinics use dummy patients, and only on accounts where a BAA is in place (link /industries/ai-automation-for-healthcare).

### Price components for cost per completed call (published, US, 12 Dec 2026; quote with date, never as our price)
- **Vapi** https://vapi.ai/pricing — "$0.05/min Vapi hosting" (no-package tier); providers "Provider costs with no markup" (ranges shown: Deepgram $0.0095–$0.0099/min, OpenAI $0.0077–$0.0452/min, ElevenLabs $0.0146–$0.0238/min); telephony "Charged by provider, not Vapi" (Twilio $0.008/min inbound, $0.014/min outbound as listed by Vapi); extra concurrency $10/line/month.
- **Retell** https://www.retellai.com/pricing — Voice Infra $0.055/min, "Billed per second for the full call"; LLM e.g. Tell-1 $0.035/min, GPT from $0.0016/min; Retell Twilio US $0.015/min, toll-free $0.06/min; add-ons e.g. Advanced Denoising +$0.005/min, PII Removal +$0.01/min, Branded Call +$0.10 per outbound call.
- **Twilio US voice** https://www.twilio.com/en-us/voice/pricing/us — local number $1.15/mo; inbound local $0.0085/min; inbound toll-free $0.0220/min; outbound $0.0140/min; recording $0.0025/min; storage $0.0005/min/mo; ConversationRelay $0.07/min; transcription $0.0500/min. (Note Vapi lists Twilio inbound as $0.008: cite Twilio's own page.)
- **OpenAI** https://developers.openai.com/api/docs/pricing — gpt-live-1 / 1.1: $0.05/min active, $0.02/min standby, "bills voice sessions per second"; gpt-realtime audio $32 / 1M input tokens, $64 / 1M output, $0.40 cached.
- **ElevenLabs** https://elevenlabs.io/pricing/api — no clear Agents table; "Speech Engine" $0.08/min, burst $0.16/min; LLM billing for agents not stated on that page → **partially UNVERIFIABLE**; avoid quoting ElevenLabs agent price.

**Cost-per-completed-call method (no invented numbers):** (sum of per-minute components × average minutes per call + per-call items) × all calls ÷ calls that reached the intended outcome (booked, answered, message taken, correct transfer). Add test minutes (simulations bill both agent and AI caller per Retell). Show the formula; any numbers in the example are illustrative inputs taken from the price pages above with the date.

---

## 4. Proposal

- **Slug:** `ai-voice-agent-testing` (fallback `voice-agent-testing-checklist`)
- **Primary keyword:** AI voice agent testing. **Secondary:** voice AI testing checklist, test AI phone agent, voice agent interruption handling, voice agent cost per call, call transfer testing. Do **not** target "AI voice agent latency" (product page).
- **Title (54 chars):** `AI Voice Agent Testing: A 7-Test Checklist | Clickmasters`
  - Fallback (57): `Voice Agent Testing Checklist Before Launch | Clickmasters`
- **Meta (151 chars):** `AI voice agent testing on real phone lines: response delay, interruptions, transfers, misheard details and cost per completed call, with pass marks.`
- **H1 (61 chars):** `AI Voice Agent Testing: 7 Tests to Run Before It Takes Calls`
- **Category:** AI Voice Agents (new) or "AI Agents".

### H2 outline (14)
1. AI voice agent testing at a glance (summary table: 7 tests, what to measure, pass mark you set)
2. What a voice test catches that a chatbot test cannot (audio, timing, phone network; link both blog posts for the shared basics instead of repeating them)
3. Test 1: Response delay, measured mouth to ear on the phone line (Twilio mouth-to-ear vs platform gap; p50 and p95; late in the call; during a lookup; soft-timeout filler)
4. Test 2: Turn-taking: does it wait for the caller to finish? (endpointing; slow talkers; people reading phone numbers; Vapi waitSeconds / OpenAI VAD / ElevenLabs Patient)
5. Test 3: Interruptions, "uh-huh" and background noise (barge-in, backchannels, false interrupts; which lines must not be interruptible: disclosure)
6. Test 4: Call transfers, keypad and the phone network (warm/cold transfer, busy, no answer, out of hours, DTMF, SMS, caller ID, voicemail detection; why browser tests miss them)
7. Test 5: Misheard names, numbers and dates (WER on your own recordings vs answer key; read-back; spelling; accents; 8 kHz phone audio only if sourced)
8. Test 6: The legal moments, spoken and logged (AI disclosure in first turn, recording notice, outbound identity and opt-out; link rules on service page)
9. Test 7: Cost per completed call (formula, components table, test minutes)
10. Simulated callers, recording replay and real calls: what each can prove (table; Vapi/Retell/ElevenLabs quotes; not the product page's three-layer framing)
11. Pass marks and how many runs (link agent checklist for the method; voice-specific: repeat runs for audio sims, per-language)
12. AI voice agent testing worked example: after-hours line for a dental practice (illustrative)
13. Re-test after every model, voice or setting change (regression on voice settings)
14. Where to go next

### Tables
- T1 "At a glance": Test | What to measure | Where it fails | Setting it tunes.
- T2 "Which tool proves what": Simulated voice caller / recording replay / browser call / real phone call / limited launch × latency, interruptions, transfers, keypad/SMS, transcription accuracy, outcome in record.
- T3 "Cost components": Platform/orchestration, STT, LLM, TTS, telephony in, telephony out, recording, add-ons, numbers — each with "billed per" and one sourced example price with date.
- T4 Worked example table (illustrative): test call log with p50/p95, transfers passed, misheard fields, cost per completed call.

### FAQs (7)
1. How do you test an AI voice agent before it takes real calls?
2. What response delay is acceptable for a phone voice agent?
3. How do you test whether callers can interrupt the agent?
4. Why test on a real phone line instead of in the browser?
5. How do you test a call transfer to a person?
6. How do you work out cost per completed call?
7. How many test calls should a voice agent pass before launch?
(8, optional) Do simulated test calls cost money?

### Worked example idea (label: "Illustrative example, not a client case")
After-hours line for a 3-chair dental practice: books, moves and cancels appointments; emergencies transfer to the on-call dentist's mobile. 40 scripted scenarios × 3 simulated runs, 20 recording-replay clips (patient names, DOB, phone numbers), 30 real calls by staff from mobiles/landline in a noisy room. Show: one failure per test type and the setting change that fixed it (e.g. endpointing too eager when callers read phone numbers → patient turn mode on that step; transfer to mobile failing on voicemail pickup → fallback to callback). Cost: compute cost per completed call from dated published price components (e.g. Retell or Vapi + Twilio) with an assumed average call length, clearly marked as assumptions. Avoid physio (service page), property manager (solutions), car dealership (product), holiday park, warranty claim.

### Diagram ideas
1. **Latency budget bar** — caller stops speaking → phone network leg → end-of-turn detection → STT final → LLM first token → (tool lookup) → TTS first audio → network leg → caller hears; two brackets "platform turn gap" vs "mouth-to-ear". Label stage values as "Twilio's published launch targets", or leave unlabelled.
2. **Test coverage matrix** — rows: 7 tests; columns: simulated caller, recording replay, browser call, real phone call, limited launch; filled dots where each method can prove it (from Vapi/Retell quotes).

### Internal links (all exist under content/; no /solutions/*/for-* pages)
- /services/ai-voice-agents (primary, several times: "AI voice agent development", calling rules, after-launch measures)
- /solutions/ai-voice-agents (which calls to hand over; platforms and billing)
- /products/ai-customer-support/ai-voice-agent (choosing software; latency/turn-taking settings overview)
- /blog/ai-chatbot-testing (test set, rubric)
- /blog/ai-agent-evaluation-checklist (pass marks, repeat runs, sign-off)
- /blog/workflow-automation-roi (from the cost section)
- /solutions/appointment-booking-automation (booking checks in example)
- /solutions/customer-support-automation
- /products/ai-customer-support/ai-customer-service-automation (identity checks / action limits)
- /products/ai-customer-support/ai-virtual-assistant
- /services/ai-agent-development, /services/ai-chatbots, /services/ai-agents-and-assistants
- /services/ai-strategy-advisory (AI policy, retention)
- /products/general-ai-automation/ai-integration-services (transfer / CRM logging)
- /industries/ai-automation-for-healthcare (BAA, dental example)
- /case-studies/ai-receptionist-lead-response-automation
- /free-automation-audit
Inbound after publishing: service page "Related Services and Guides" + call-quality section; product page testing H2 (if renamed); solutions page mistake "Testing only on clean, scripted calls"; both testing blog posts' "Where to go next".

### Open owner decisions
1. Let the post own "AI voice agent testing" and rename the product page H2 (recommended), or use the fallback keyword.
2. New blog category "AI Voice Agents" vs reuse "AI Agents".
3. Whether to publish dated vendor price components in a blog post (they need re-checking on every dateModified change).
