# Blog topic research: supporting post for /services/ai-voice-agents

Research date: 15 December 2026. Research only: no site files were changed except this one.

**Decision: write "AI Voice Agent Cost: What You Actually Pay" at `/blog/ai-voice-agent-cost`.**
It covers the running bill of an AI voice agent or AI receptionist, part by part (platform, model, voice, phone line, number, add-ons, concurrency, transfers), the four ways vendors bill, a worked monthly estimate from published list prices, and where build cost fits in.

Data limits, stated once:
- No search volume, CPC or keyword difficulty data was available (the Ubersuggest connector was not authorised in this session). Every such field below reads "Not available". Nothing is estimated.
- WebSearch is a US-only web index. It is **not** Google, and its order is not Google ranking. "SERP" below means "pages this index returned", used as a signal of what content exists and how it is phrased.

---

## 1. Target service page: what it sells and owns

`content/services/ai-voice-agents.ts` → `/services/ai-voice-agents`

- **Sells:** design, build, connection and testing of phone agents (after-hours and overflow receptionist, booking and rescheduling, enquiry capture, status calls, support triage, consented reminders and callbacks). Inbound first, no cold calling. Free automation audit as the entry offer.
- **Title / keywords:** "AI Voice Agent Development Services | Clickmasters". Keywords: ai voice agent development (services), ai voice agent company, ai voice agent agency, custom ai voice agent, ai receptionist development, ai phone answering for business, voice ai development, ai call handling, after hours ai answering.
- **H2s:** At a glance; What AI voice agent development services include; Voice agents we build most often; Worked example (physio clinic, illustrative); How we make voice agents sound right; When something fails; Calling rules (FCC 24-17, PECR, EU AI Act Art. 50, CA AB 1609, recording); Voice platform, phone-system add-on or custom; Do you need one? Five questions; Six phases with gates; Privacy and security; After launch; Three common mistakes; **What AI voice agent development costs**; Ways to work; What you own; Not a fit; Company vs freelancer vs DIY; Related; FAQs (17).
- **Cost content already on the page:** the "What AI voice agent development costs" H2 (no fixed prices; lists cost drivers; one illustration: three minutes on Retell's $0.105/min preset ≈ $0.32), the "Which route" grid (Retell $0.07–$0.31/min, Vapi $0.05/min hosting, Bland $0.14/min Start, ElevenLabs $0.08/min, Twilio $0.0085 / $0.014), and FAQ "How much does an AI voice agent cost?". The page explains **development** cost and says per-minute running cost is "estimated in the proposal". It does not show a full monthly bill.

**Gap the blog post fills:** buyers searching "how much does an AI voice agent cost" mostly want the **running** bill. The service page cannot carry a full component-by-component bill without losing its focus; a supporting post can, and then sends readers to the audit and the service page for build cost.

---

## 2. Topics already owned on the site (must not be targeted)

| Owner file / URL | Owns | Relevant overlap with candidate angles |
|---|---|---|
| `content/services/ai-voice-agents.ts` → /services/ai-voice-agents | AI voice agent development (services, company, agency), custom AI voice agent, AI receptionist development, AI phone answering for business, AI call handling, **after hours AI answering** | Cost H2 + FAQ "How much does an AI voice agent cost?" (build cost, no prices). "After hours ai answering" is a service keyword, which blocks angle (d) |
| `content/blog/ai-voice-agent-testing.ts` → /blog/ai-voice-agent-testing | AI voice agent testing; delay, turn-taking, interruptions, transfers, misheard details, legal moments; **"ai voice agent cost per call"** (keyword) | **Test 7: Cost per completed call** has a formula callout and an 8-row component table (Vapi $0.05, Retell $0.055, Twilio inbound/outbound/number/recording, add-ons) dated 12 Dec 2026. The new post must not re-target "cost per call" or repeat that table. It should link to Test 7 for the per-completed-call formula |
| `content/products/ai-customer-support/ai-voice-agent.ts` → /products/ai-customer-support/ai-voice-agent | AI voice agent software, how to choose an AI voice agent, AI phone agent, AI calling agent, AI voice agent latency | H2 "Billing and the AI voice agent containment rate": bill bases (per minute / per outcome / per token), **no vendor prices**. The new post goes further, with prices and a worked bill, and links here for choosing software |
| `content/Solutions/ai-voice-agents.ts` → /solutions/ai-voice-agents | "ai voice agents" (bare), examples, use cases, for small business, by industry, **vs IVR / voicemail / answering service**, which calls to automate | H2 "AI Voice Agent, IVR, Voicemail or an Answering Service?" (blocks angle b); H2 "What to Prepare Before an AI Voice Agent Takes Calls" (blocks angle c); H2 "AI Voice Agent Platforms and How Each Bills" (billing bases, no prices); H2 "What Drives the Cost of an AI Voice Agent" (drivers, no prices); FAQ "How much do AI voice agents cost?" |
| `content/case-studies/clickmasters-ai-lead-response-case-study.ts` → /case-studies/ai-receptionist-lead-response-automation | **ai receptionist for small business** (primary), **ai receptionist** (head), **ai answering service**, **ai answering service for small business**, speed to lead, **missed call text back**, ai receptionist for plumbers / hvac / contractors | FAQ "How much does an AI phone agent cost per call?" (company estimate, 15–20 US cents, Oct 2026). A list-price note (Retell $0.07–$0.31, Bland $0.12–$0.14, GoHighLevel $97–$497, 5 Oct 2026). "Missed call text back" + "ai answering service" block angle (d) and the "answering service" half of angle (b) |
| `content/blog/workflow-automation-roi.ts` → /blog/workflow-automation-roi | workflow automation ROI, automation payback period, cost of AI in workflows | The new post must not become an ROI or payback guide. It should link here for the business case |

### Grep results: "receptionist", "answering service", "per minute", "cost" in voice-related files

- **"receptionist"** appears in: services/ai-voice-agents.ts, products/…/ai-voice-agent.ts, Solutions/ai-voice-agents.ts and all 13 `Solutions/ai-voice-agents/for-*.ts` child pages (noindex), the case study, services/ai-agents-and-assistants.ts, services/ai-chatbot-automation.ts, services/ai-lead-generation.ts, services/homepage.ts, Platforms/go-highlevel-automation-service.ts, products/general-ai-automation/ai-automation-solutions.ts, three industry product pages (healthcare, legal, real estate), Solutions/appointment-booking-automation.ts, Solutions/crm-automation.ts, blog/inbound-lead-funnel-audit.ts, products/sources.ts. None targets "AI receptionist cost".
- **"answering service"**: Solutions/ai-voice-agents.ts (comparison H2 + "Human answering service" row: "costs rise with call volume"); the case study (keywords "ai answering service", "ai answering service for small business"; body line about an AI answering service inventing a price). No page targets "answering service cost".
- **"per minute"**: services/ai-voice-agents.ts (route grid, FAQ), Solutions/ai-voice-agents.ts (billing grid, FAQ), products/…/ai-voice-agent.ts (billing H2), blog/ai-voice-agent-testing.ts (Test 7 table), the case study (list prices 5 Oct 2026).
- **"cost"** headings in voice files: "What AI Voice Agent Development Costs" (service), "What Drives the Cost of an AI Voice Agent" (solution hub), "Billing and the AI Voice Agent Containment Rate" (product), "Test 7: Cost per completed call" (blog). **No page has "AI voice agent cost" or "AI voice agent pricing" as a target keyword.**

---

## 3. Keyword discovery (22 WebSearch queries, US)

Search volume, CPC and difficulty: **Not available** for every term below.

| # | Query | Recurring phrasing / question forms seen in results |
|---|---|---|
| 1 | AI voice agent pricing per minute | "ai voice agent pricing guide", "ai voice agent cost", "ai phone agent pricing", "voice ai pricing", "what a minute of conversation actually costs" |
| 2 | AI receptionist cost | "how much does an ai receptionist cost", "ai receptionist pricing", "ai receptionist cost calculator", "ai receptionist vs human receptionist" |
| 3 | how much does an AI voice agent cost | "How Much Do AI Voice Agents Cost? … 2026", "how much does voice AI cost", "conversation ai software cost", "really cost to run a voice AI agent at scale" |
| 4 | AI receptionist vs answering service | many vendor comparisons (Vendasta, JustCall, Vida, Talkroute, Hyperleap, Salesforce). Phrasing: "message-taking vs task completion" |
| 5 | how to set up an AI phone agent for business | vendor help docs (Zoom, RingCentral, ServiceTitan, Wix, Nextiva, HighLevel), "set up in minutes" |
| 6 | after hours call answering AI small business | "after hours answering service", "best after-hours answering service", "out-of-hours call handling" |
| 7 | voice AI cost per minute breakdown telephony LLM TTS STT | "voice agent cost per minute", "platform tax", "the quote was $0.07 a minute, the bill wasn't", Telnyx/Deepgram/Inworld/Cerebrium component models |
| 8 | AI answering service pricing | "how much does an AI answering service cost", "answering service cost", "answering service pricing" |
| 9 | Retell AI vs Vapi pricing comparison | "retell vs vapi", "real cost per minute, compared", "managed voice AI is cheap until it isn't" |
| 10 | AI phone agent pricing small business | "ai phone agent pricing", "AI agents pricing plans", vendor-specific pricing explainers (Phonely, Dialzara, My AI Front Desk, Goodcall) |
| 11 | is an AI receptionist worth it | "ai receptionist pay back period", "ROI calculator", "most cost-effective employee" |
| 12 | voice AI hidden costs per minute pricing | "hidden costs", "platform tax", "why your $0.07/min voice agent actually costs $0.31", "5 invoice problem" |
| 13 | "AI voice agent cost" calculator | Aircall ROI calculator, Retell "how to calculate the monthly cost of running an AI voice agent" (404 on fetch), AudioCodes, Telnyx cost estimator, Softcery calculator |
| 14 | human answering service cost per minute vs AI | "answering service cost in 2026: human, virtual and AI", "AI answering service vs call center" |
| 15 | AI voice agent setup cost implementation fee | "voice ai development costs", setup fee tiers on vendor price sheets |
| 16 | how many minutes does an AI receptionist use per month estimate | "true cost calculator … at 100, 200 and 500 minutes", "set max receptionist minutes" |
| 17 | AI calling agent price per call | per-call vs per-minute, Retell "pricing calculator" page, Smith.ai per-call |
| 18 | missed calls AI answering small business | "cost of missed calls", "missed call solution", RingCentral/Zoom SMB pieces |
| 19 | AI voice agent cost per month for small business 2026 | "voice AI monthly cost 24/7", "virtual receptionist cost in 2026" |
| 20 | AI voice agent ROI vs hiring receptionist | "receptionist costs $45k, voice AI $500", restaurant and medical ROI pieces |
| 21 | AI receptionist script call flow template | CloudTalk script guide, call-flow templates (eSEOspace, SchedulingKit), Upwork gigs |
| 22 | voice AI pricing models per minute vs per resolution vs subscription | "per-minute vs per-call vs subscription", Retell "voice AI platform pricing compared: what you are actually paying for" |

### Signals by angle

- **(a) Cost / pricing:** strongest signal. 12 of 22 queries returned dedicated cost pages from major vendors (Aircall, ElevenLabs, CloudTalk, Nextiva, Murf, Quo, Retell, Telnyx, Deepgram, AssemblyAI, KrispCall, JustCall). Four phrasing families repeat: "AI voice agent cost", "AI voice agent pricing", "AI receptionist cost / pricing", "AI phone agent pricing". Many vendors publish cost pages in several languages (CloudTalk FR/DE/RO, Retell SV/AR/EL/DA), which suggests they see real demand. This is an inference, not volume data.
- **(b) AI receptionist vs answering service:** clear demand, but the solution hub already has the comparison H2 and the case study owns "ai answering service". **High overlap.**
- **(c) Set-up / preparation:** results are mostly product help docs ("set up in minutes" inside one product), which is weak for an agency blog. The solution hub already has "What to Prepare Before an AI Voice Agent Takes Calls". **High overlap.**
- **(d) After-hours / missed calls:** results are listicles of answering services. "after hours ai answering" is a service-page keyword and "missed call text back" belongs to the case study. **High overlap.**

---

## 4. SERP snapshot around the chosen angle (WebSearch index, US; not Google ranking)

| Query | Sites / page types returned (in returned order, top part) | Observation |
|---|---|---|
| AI voice agent pricing per minute | elevenlabs.io (vendor guide), aircall.io (vendor blog ×3 locales), assemblyai.com (vendor blog), cloudtalk.io (vendor pricing page + blog), murf.ai (vendor blog), support.aircall.io (help doc), quiq.com, krispcall.com, thenextweb.com (press), quo.com, nextiva.com | 100% vendor-written apart from one press piece. No independent or agency page |
| how much does an AI voice agent cost | murf.ai, aircall.io ×3, cloudtalk.io ×3, elevenlabs.io, quo.com, dev.to ×2 (practitioner posts), krispcall.com, justcall.io, quiq.com, nextiva.com | Same set. Question-form title used by Murf |
| AI receptionist cost | fasthosts.co.uk (UK host blog), open.edu (OpenLearn course page), cloudtalk.io, dev.to, getvoip.com (review site), myaifrontdesk.com ×2 | Mix of vendor, review site and education. Monthly-plan framing ($/month) rather than per-minute |
| AI phone agent pricing small business | quo.com, aircall.io, nextiva.com, cloudtalk.io ×5 (vendor-specific pricing explainers), support.800.com, krispcall.com, voice.ai, vida.io, myaifrontdesk.com, lilachbullock.com (UK blogger) | Competitor-pricing explainers ("X pricing") dominate |
| voice AI cost per minute breakdown telephony LLM TTS STT | thenextweb.com, dev.to, telnyx.com ×6 (pricing pages), murf.ai, deepgram.com, inworld.ai, cerebrium.ai, retellai.com, assemblyai.com | Technical, developer-oriented component models |
| voice AI hidden costs per minute pricing | deepgram.com ("platform tax"), aircall.io ×2, murf.ai, quiq.com, thenextweb.com, quo.com, dev.to ×3, signalwire.com, krispcall.com, bland.ai | "Hidden costs" is a common sub-angle |
| "AI voice agent cost" calculator | aircall.io, murf.ai, retellai.com learn hub (×5 locales), dev.to, audiocodes.com (calculator tool), cloudtalk.io, telnyx.com (release note), producthunt.com, krispcall.com, quo.com | Calculators are vendor-owned |
| AI voice agent cost per month for small business 2026 | aircall.io, dev.to ×4, murf.ai ×2, cloudtalk.io ×3, quo.com, krispcall.com, justcall.io ×2, voice.ai, lilachbullock.com | Monthly framing for SMBs |
| AI answering service pricing | ionos.com ×5 (Digital Guide), cloudtalk.io ×2, nextiva.com ×3, krispcall.com, withallo.com, quo.com, murf.ai, myaifrontdesk.com | Adjacent term (owned by the case study as "ai answering service") |

**Pattern:** the result set is almost entirely vendors pricing their own product, with unsourced ranges that disagree ($0.05–$1.00, $0.07–$0.49, $0.50–$1.50 a minute). No result is from a vendor-neutral builder that shows a dated, sourced bill for the same call volume on several platforms.

---

## 5. Competitor analysis (6 articles fetched and read on 15 Dec 2026)

| # | URL | Main topic | Format, length | H2 outline (brief) | Strengths | Missing / outdated | Opportunity for us |
|---|---|---|---|---|---|---|---|
| 1 | https://aircall.io/blog/best-practices/ai-voice-agent-cost/ (Aircall, upd. 11 Nov 2026) | AI voice agent cost and pricing models | Vendor blog, ~1,100–1,300 words, 1 table, 3 FAQs | TL;DR; real cost; pricing models (PAYG vs subscription, per-minute vs bundles, freemium/enterprise); comparison table; "cost calculator"; hidden fees; ROI; FAQ | Clear model taxonomy; questions to ask before buying | Every range unsourced; competitor table undated; the "calculator" H2 links to a product page with no calculator; no telephony, number or transfer costs; compliance barely mentioned | Dated, primary-sourced line items; a real worked bill; transfer and number costs |
| 2 | https://murf.ai/blog/how-much-do-ai-voice-agents-cost (Murf, 2 Jul 2026) | Full AI voice agent price breakdown | Long guide, ~3,000 words, no tables, 11 FAQs | What it is; 4 pricing models; four layers (STT, LLM, TTS, telephony); deployment vs running cost; cost by business size; hidden costs (7 H3s); ROI; price by resolved call; how to choose | Good structure (layers, deployment vs running, hidden costs); "price by resolved call" idea | No numbers sourced; no named providers; resolution example never worked through; no consent or recording; footer © 2024; duplicate numbering | Same structure, but with named providers, units and dates; a worked example that adds up |
| 3 | https://elevenlabs.io/blog/ai-voice-agent-pricing-guide (ElevenLabs, upd. 30 Nov 2026) | AI voice agent pricing (ElevenAgents-centred) | Guide, ~2,400–2,600 words, plan table, 8 FAQs, worked ROI | At a glance; pricing models; what sets price per minute (platform, LLM, telephony, concurrency/burst); by use case; is voice AI free; ElevenAgents plans; ROI example; hidden costs; reduce costs; choose a platform; FAQ | Most current; concurrency and burst explained; LLM and telephony billed separately made explicit; arithmetic checks out | Only its own platform priced; telephony "at cost" with no figures; no transfer billing; no consent or recording guidance; ROI assumes $40/hour staffing without a source | Cross-platform comparison at one call volume; telephony and transfer numbers from carrier pages; the receptionist comparison sourced to BLS |
| 4 | https://www.cloudtalk.io/blog/how-much-does-voice-ai-cost/ (CloudTalk, "upd. 28 Jan 2026", with later content) | Voice AI cost and provider comparison | Very long, ~5,000 words, 2 tables, 9 FAQs | Cost; pricing models (subscription, per-minute, hybrid, outcome); cost factors; outbound sales; extra costs (7 H3s); top 5 providers; competitor pricing; how to choose; ROI; FAQ | Broadest coverage; lists Bland transfer fees | Internal contradictions (Bland $0.09 vs $0.14, VoiceSpin $1,000 vs $300, Synthflow $29 vs custom); competitor prices link to CloudTalk's own pages; date mismatch; sources are secondary blogs; ranks itself #1 | Accuracy is the differentiator: each price quoted verbatim from the vendor's own page with the date checked |
| 5 | https://www.quo.com/blog/voice-ai-pricing/ (Quo, mod. 28 Sep 2026) | Voice AI pricing models for small business | Vendor blog, ~1,560 words, comparison table, FAQ | How much; per-call / per-minute / flat; hidden fees; features that cost extra; its own product (Sona); FAQ | Small-business focus; per-call pricing explained; notes some products need a separate phone system | Headline ranges unsourced; competitor prices undated; no telephony, number or transfer prices; HIPAA only mentioned | Show when a bundled "receptionist" plan beats a per-minute build and when it does not, at a stated volume |
| 6 | https://www.nextiva.com/blog/ai-phone-agent-pricing.html (Nextiva, upd. 14 Dec 2026) | AI phone agent pricing models with cost examples | Guide, ~3,000–3,500 words, tables, screenshots, FAQ | What it is; what you pay for (telephony, compute, orchestration, post-call); 4 pricing models; comparison table; 2026 benchmarks; which model; how to estimate monthly cost; hidden costs (overage rounding, add-ons, QA, failed-call minimums, transfer surcharge); FAQ | Most practical: estimate method, stress test, "double-dip" transfer charge, rounding rules, TCPA and recording in FAQ | Benchmarks unsourced ("providers across the market"); vendor figures only in screenshots; no blended rate worked out; no number fees; its own prices not stated | Work the blended rate through from line items; include number fees, rounding increments and transfer billing as published |

**Not fetched (noted):** Retell's learn-hub "how to calculate the monthly cost of running an AI voice agent" returned HTTP 404 on 15 Dec 2026. Deepgram "platform tax" and AssemblyAI pricing posts were seen in results only, not read.

### Biggest content gaps across the competitors

1. **No sourced, dated line items.** Ranges such as "$0.05–$1.00 a minute" appear everywhere without a source or date. Nobody quotes vendor pricing pages verbatim with the date checked.
2. **No like-for-like worked bill.** None prices the same call volume across a developer platform, an all-in platform and a phone-system AI receptionist.
3. **Transfers, numbers and rounding are left out.** Most competitors skip what happens to billing after a transfer (for example, Retell stops the agent fee and keeps telephony; Bland bills transfer minutes; Twilio charges per SIP refer), number rental, toll-free rates and 30-second rounding.
4. **Build cost and running cost are mixed together**, with unsourced setup-fee ranges.
5. **People comparisons use invented wages.** Nobody cites BLS.
6. **No vendor-neutral author.** Every competitor sells one of the products it prices.
7. **No link from cost to caller outcome.** Only Murf hints at "price by resolved call", and it never shows the calculation.

---

## 6. Duplicate check against the whole site

| Proposed topic | Existing similar URL | Primary keyword overlap | Search intent overlap | Decision |
|---|---|---|---|---|
| (a) AI voice agent cost: what you actually pay | /services/ai-voice-agents (cost H2 + FAQ) | None as target. The FAQ question "How much does an AI voice agent cost?" matches the query wording | Partial: build cost, commercial | **Proceed.** The post covers running cost with prices and links to the service page for build cost. Keep the service FAQ and add a link from it to the post |
| (a) | /blog/ai-voice-agent-testing (Test 7) | "ai voice agent cost per call" is a testing-post keyword | Partial: cost per completed call as a test measure, component table | **Proceed with limits:** do not target "cost per call" and do not repeat the 8-row table. Give the full monthly bill and plan comparison instead, and link to Test 7 for the completed-call formula |
| (a) | /solutions/ai-voice-agents ("What drives the cost", "Platforms and how each bills") | None ("ai voice agents" is the hub's term) | Low: drivers and billing bases, no prices | Proceed. Link to the hub for use cases |
| (a) | /products/ai-customer-support/ai-voice-agent (billing H2) | None ("ai voice agent software") | Low: billing bases for choosing software, no prices | Proceed. Link to it for "how to choose" |
| (a) | /case-studies/ai-receptionist-lead-response-automation | "ai receptionist" (head term) and "ai answering service". "AI receptionist cost" is a modifier of the case study's head term | Low: case study / build | Proceed. Use "ai receptionist cost" as a **secondary** term only. Do not use "AI receptionist" in the post's title or H1. Link to the case study |
| (a) | /blog/workflow-automation-roi | "cost of ai in workflows" | Low: generic ROI | Proceed. No ROI or payback section; link out |
| (b) AI receptionist vs human answering service | /solutions/ai-voice-agents (comparison H2); case study ("ai answering service") | High | High | **Reject** |
| (c) How to set up / prepare an AI phone agent | /solutions/ai-voice-agents ("What to Prepare…"); service page process; product page "How We Set Up a Voice Agent" | Medium–high | High | **Reject** |
| (d) After-hours / missed-call handling | /services/ai-voice-agents ("after hours ai answering" keyword, after-hours pilot); case study ("missed call text back") | High | High | **Reject** |

---

## 7. Chosen topic and brief

### Basics

- **SEO title (57 chars):** `AI Voice Agent Cost: What You Actually Pay | Clickmasters`
- **H1:** `AI Voice Agent Cost: Every Line on the Bill, With 2026 Prices`
- **Meta description (152 chars):** `What an AI voice agent really costs: platform, model, voice, phone line, numbers and transfers, priced from vendor pages, with a worked monthly bill.`
- **Slug:** `/blog/ai-voice-agent-cost`
- **Primary keyword:** `ai voice agent cost` (volume / CPC / difficulty: Not available)
- **Secondary cluster (8):** ai voice agent pricing; how much does an ai voice agent cost; ai voice agent cost per minute; ai phone agent pricing; ai receptionist cost; voice ai pricing models; ai voice agent hidden costs; ai voice agent monthly cost

### Keyword map

Volume, CPC and difficulty: Not available for all rows.

| Keyword | Type | Intent | Priority | Target section |
|---|---|---|---|---|
| ai voice agent cost | Primary | Commercial investigation | P1 | Title, H1, intro, H2 "What an AI voice agent costs, in one answer" |
| ai voice agent pricing | Secondary | Commercial investigation | P1 | H2 "Four ways voice agents are priced" |
| how much does an ai voice agent cost | Secondary (question) | Commercial / informational | P1 | Answer box under H1 + FAQ |
| ai voice agent cost per minute | Secondary | Informational | P1 | H2 "The seven lines on a voice agent bill" (not "per call", which the testing post owns) |
| ai phone agent pricing | Secondary | Commercial | P2 | Plan comparison table H2. Use the phrase once; "AI phone agent" as a page target belongs to the product page |
| ai receptionist cost | Secondary | Commercial | P2 | H3 "Phone-system AI receptionist plans". Not in title or H1 (case study owns "ai receptionist") |
| voice ai pricing models | Secondary | Informational | P2 | H2 "Four ways voice agents are priced" |
| ai voice agent hidden costs | Secondary | Informational | P2 | H2 "Costs the headline rate leaves out" |
| ai voice agent monthly cost | Secondary | Commercial | P2 | H2 "Worked example: one month of after-hours calls" |
| voice agent transfer cost / billing | Long tail | Informational | P3 | H3 under hidden costs |
| ai voice agent setup cost | Long tail | Commercial | P3 | H2 "Build cost is a separate line" → service page |
| ai voice agent cost per call | **Do not target** (owned by /blog/ai-voice-agent-testing) | n/a | n/a | One sentence + link to Test 7 |
| ai answering service cost | **Do not target** (case study owns "ai answering service") | n/a | n/a | Not used as a heading |

### Audience

US small and mid-sized business owners, practice managers and operations leads who are pricing an AI phone agent or AI receptionist, plus in-house technical staff comparing Retell, Vapi, Bland and ElevenLabs. Many have seen a "$0.07 a minute" headline and a "$49 a month" receptionist plan and cannot reconcile them.

### Reader problem

"I have seen rates from 5 cents to a dollar a minute, and $49 to $990 a month. What will I actually pay each month for my calls, and what is hidden?"

### Why it is not a duplicate

- No page on the site targets "AI voice agent cost" or "pricing".
- The service page covers **build** cost without a running bill.
- The testing post treats cost as **one test measure** (per completed call).
- The product and solution pages describe billing **bases** without prices.
- This post is the only page that adds every line of the bill up to a monthly figure at one call volume, across platform types.
- The keyword map steers away from "cost per call", "AI receptionist" and "AI answering service".

### How it supports the service page

- It meets readers at the price-checking stage and moves them to the next questions: who designs the call flows, transfers and testing that make those minutes useful. That work is the service.
- It reinforces the service page's points: platform charges are paid directly to providers, accounts stay in the client's name, and cost per completed call is tracked after launch.
- **Links into the service page:**
  - from "Build cost is a separate line" (anchor: "AI voice agent development")
  - from the closing CTA ("free automation audit")
  - from the platform-choice paragraph
- **Reverse link:** add a link from the service page's FAQ "How much does an AI voice agent cost?" and from its Cost H2 to this post.

### Why it can beat the competitors

- **Vendor-neutral.** Every ranking competitor sells the product it prices.
- **Every figure checkable.** Each price is quoted from the vendor's own page, with plan name, unit and date checked. Competitors use unsourced ranges, and CloudTalk contradicts itself.
- **A worked bill.** One illustrative call volume is priced across five platform types. No competitor does this.
- **Covers what competitors skip:** transfers, number fees, toll-free rates, billing increments, concurrency, burst and HIPAA add-ons.
- **Honest people comparison.** It uses BLS median pay with its caveats, not invented salaries.
- **Shorter and tighter** than the 3,000–5,000-word vendor guides, with a table a reader can copy.

### Suggested word count: 2,200–2,600 words

- The competitors read run from ~1,100–1,600 words (Aircall, Quo) to ~2,400–2,600 (ElevenLabs), ~3,000–3,500 (Murf, Nextiva) and ~5,000 (CloudTalk).
- The longest ones are padded with self-promotion and provider rankings.
- 2,200–2,600 words covers the seven line items, four pricing models, a five-option worked table, hidden costs, build cost and FAQs. The data tables carry much of the weight.

### Outline (H2 / H3)

1. **AI voice agent cost at a glance** (answer box, ~80 words)
   - A short direct answer:
     - Developer platforms list from about $0.05–$0.44 a minute before or including some parts.
     - Phone-system AI receptionist plans list from $39–$49 a month for 100 minutes.
   - The real bill depends on minutes, what is bundled, transfers and add-ons. Every price below is dated 15 Dec 2026.
2. **The seven lines on a voice agent bill**
   - H3 Voice platform / orchestration (Retell voice infra $0.055/min; Vapi hosting $0.05/min; Bland bundles models)
   - H3 Language model (Retell lists per model; Vapi and ElevenLabs pass through at cost; OpenAI realtime per audio token)
   - H3 Speech-to-text and voice (Retell TTS $0.015 or ElevenLabs $0.040+ per minute; Deepgram STT; OpenAI transcription $0.017/min)
   - H3 Phone line minutes (Twilio US local inbound $0.0085, outbound $0.014, toll-free inbound $0.022)
   - H3 Phone numbers (Twilio local $1.15/mo, toll-free $2.15/mo; Retell $2/mo, toll-free $5/mo)
   - H3 Add-ons (knowledge base, denoising, PII removal, recording $0.0025/min, branded call)
   - H3 Capacity: concurrent calls (Retell 20 free then $8/call/mo; Vapi $10/line/mo; ElevenLabs burst $0.16/min)
   - Short pointer: for turning these into cost per *completed* call, see Test 7 of the testing checklist (link). No repeat of that table.
3. **Four ways voice agents are priced**
   - Per minute, pay as you go (Retell, Bland Start)
   - Platform fee plus usage (Vapi Core $29, Bland Build $299)
   - Bundled minutes (ElevenLabs plans, RingCentral AI Receptionist)
   - Outcome or resolution pricing (mention only; product page covers Intercom/Zendesk; link)
   - Which suits low, steady and spiky call volumes
4. **Same calls, five price tags: a worked month** (illustrative)
   - Assumptions box: 300 inbound calls, 3 minutes each = 900 agent minutes; 60 transferred calls, 4 minutes each after the transfer; one US local number. Labelled illustrative, list prices only, 15 Dec 2026.
   - Table rows:
     - Retell built from components ($0.12/min + $2 number + transfer telephony)
     - Vapi (hosting + model range from Vapi's calculator + carrier)
     - Bland Start ($0.14/min + $0.05/transfer min + phone separate)
     - ElevenLabs Pro ($99 incl. 1,238 min + LLM + telephony at cost)
     - RingCentral AI Receptionist standalone ($49 incl. 100 min + $0.50/min overage, 30-second rounding)
   - H3 What the table shows: bundled receptionist plans are cheap at low minutes and expensive above the allowance; developer platforms are cheap per minute but need building.
5. **Costs the headline rate leaves out**
   - H3 What happens to billing after a transfer (Retell: agent fee stops, telephony continues; Bland: transfer minutes billed; Twilio SIP refer $0.10)
   - H3 Billing increments and rounding (RingCentral 30-second rounding up)
   - H3 Toll-free and outbound calls cost more
   - H3 Concurrency for busy hours
   - H3 Health data: HIPAA add-ons (Vapi $2,000/mo; ElevenLabs BAAs on Enterprise)
   - H3 Testing minutes (one line + link to testing post)
6. **Build cost is a separate line**
   - Running cost vs design, integration and testing work.
   - What moves build cost (call types, phone set-up, integrations, languages, rules). Summarise and link to /services/ai-voice-agents. **No Clickmasters prices.**
7. **Comparing with a person on the phone**
   - BLS median receptionist pay $18.27/hour (May 2025), as a sense check only. Caveats:
     - wages exclude benefits and overheads
     - a person handles calls an agent should not
     - the agent covers hours nobody is staffed
   - Link to the workflow automation ROI post for the business case. No savings claims.
8. **How to estimate your own monthly cost** (5 steps)
   - Count calls by hour from your phone system.
   - Average call length.
   - Expected transfer share.
   - Pick a pricing model.
   - Add numbers, capacity and add-ons, then re-check the prices on the vendor page.
9. **FAQs** (6–8, see below)
10. **CTA**

### Questions to answer (FAQ candidates)

- How much does an AI voice agent cost per month for a small business?
- Is the per-minute price all-in? (Bland includes models; Vapi and ElevenLabs pass the model through; telephony usually separate)
- Do I pay for the AI after a call is transferred to a person?
- Are AI receptionist plans cheaper than building on Retell or Vapi?
- Does it cost more to call out than to receive calls?
- What does it cost to keep my existing phone number? (forwarding vs SIP; Retell "SIP trunking or custom telephony: No charge")
- Why do vendors quote such different per-minute prices?
- Are there extra costs for healthcare calls?

### Illustrative example idea

**"Illustrative example, not a client case":** a three-chair dental practice sends after-hours and lunchtime overflow calls to an agent. Assume 300 calls a month at 3 minutes each, with 60 calls transferred to an on-call number. The worked month table (section 4) prices this on five platforms. Calculations from list prices (15 Dec 2026), to be re-checked before publishing:

- **Retell, built from components:**
  - $0.055 voice infra + $0.035 Tell-1 LLM + $0.015 TTS + $0.015 US telephony = $0.12/min
  - 900 min × $0.12 = $108.00
  - plus $2.00 number
  - plus transfer telephony 240 min × $0.015 = $3.60
  - **total ≈ $113.60**
- **Vapi, no package:**
  - $0.05 hosting + Vapi calculator model ranges: Deepgram $0.0095–$0.0099, OpenAI $0.0077–$0.0452, ElevenLabs $0.0146–$0.0238
  - = $0.0818–$0.1289/min
  - 900 min → $73.62–$116.01
  - plus transport (Twilio inbound $0.008/min = $7.20 if a Twilio number is used; "Vapi Telephony / SIP: Free")
  - transfer leg not priced on the page. State this rather than guess.
- **Bland Start:**
  - 900 × $0.14 = $126.00
  - plus 240 transfer min × $0.05 = $12.00
  - **= $138.00**, phone billed separately at pass-through
- **ElevenLabs Pro:**
  - $99 includes 1,238 min, which covers the 900 min
  - plus LLM "based on usage" plus telephony "at cost"
  - LLM and telephony are not priced on the page, so show "$99 + LLM + carrier"
- **RingCentral AI Receptionist, standalone:**
  - $49 incl. 100 min + 800 × $0.50 = $400
  - **= $449.00**, before 30-second rounding

Do not present any figure as a Clickmasters quote or result.

### Internal links (all checked to exist in content/ or app/)

| Anchor idea | URL | Checked in |
|---|---|---|
| AI voice agent development | /services/ai-voice-agents | content/services/ai-voice-agents.ts |
| AI agents and assistants | /services/ai-agents-and-assistants | content/services/ai-agents-and-assistants.ts |
| seven-test checklist / cost per completed call | /blog/ai-voice-agent-testing | content/blog/ai-voice-agent-testing.ts |
| choosing AI voice agent software | /products/ai-customer-support/ai-voice-agent | content/products/ai-customer-support/ai-voice-agent.ts |
| AI voice agent examples and use cases | /solutions/ai-voice-agents | content/Solutions/ai-voice-agents.ts |
| AI receptionist case study | /case-studies/ai-receptionist-lead-response-automation | content/case-studies/index.ts |
| appointment booking automation | /solutions/appointment-booking-automation | content/Solutions/appointment-booking-automation.ts |
| workflow automation ROI | /blog/workflow-automation-roi | content/blog/workflow-automation-roi.ts |
| free automation audit | /free-automation-audit | app/free-automation-audit/page.tsx |

Do not link to `/solutions/ai-voice-agents/for-*` (noindex).

### CTA idea

"Send us a month of call logs. In the free automation audit we count your calls by hour and length, price them on the platforms that fit, and tell you whether a voice agent, a cheaper receptionist plan or neither makes sense." This matches the service page's audit wording. It makes no price or timeline promises.

---

## 8. Facts register: primary sources opened on 15 December 2026

Every quote below was read on the vendor's or regulator's own page on 15 Dec 2026, through a fetch tool that summarises pages. Quotes are as the tool returned them; table layouts were flattened. **Re-open each page on the day of writing and again before publishing**, because prices change.

| # | Claim the post needs | Primary source URL | Verbatim quote | Checked |
|---|---|---|---|---|
| 1 | Retell pay-as-you-go range | https://www.retellai.com/pricing | Pay as you go: "$0.07-$0.44" "min for AI Voice Agents" | 15 Dec 2026 |
| 2 | Retell voice infrastructure fee | same | Retell Voice Infra: "$0.055/min" | 15 Dec 2026 |
| 3 | Retell LLM options | same | Tell-1: "$0.035/min"; OpenAI GPT: "$0.0016+/min"; OpenAI GPT Realtime: "$0.070+/min" | 15 Dec 2026 |
| 4 | Retell voices | same | Retell Platform/Minimax/Fish/Cartesia/OpenAI/Inworld voices: "$0.015/min"; ElevenLabs: "$0.040+/min" | 15 Dec 2026 |
| 5 | Retell telephony | same | United States (Twilio): "$0.015/min"; US toll free (Twilio): "$0.06/min"; "SIP trunking or custom telephony: No charge" | 15 Dec 2026 |
| 6 | Retell numbers | same | "$2.00/month" (Retell phone numbers); US toll free phone number: "$5.00/month"; Verified Phone Number: "$10.00/month" | 15 Dec 2026 |
| 7 | Retell add-ons | same | Knowledge Base usage "+$0.005/min" (storage: first 10 free, then "$8.00/month each"); Advanced Denoising "+$0.005/min"; PII Removal "+$0.01/min"; Branded Call "+$0.10/outbound call" | 15 Dec 2026 |
| 8 | Retell concurrency | same | "Every account includes 20 concurrent calls for free." "Additional capacity is $8 per concurrent call per month." | 15 Dec 2026 |
| 9 | Retell transfer billing | same | "Once the call is transferred, the AI voice agent fee stops." "Only the telephony fee continues for the remainder of the transferred call." | 15 Dec 2026 |
| 10 | Vapi plans and hosting | https://vapi.ai/pricing | "Pre-paid, $0.05/min Vapi hosting."; Core: "$29" "/ month"; Pro: "10%" "of Vapi hosting fee" "$999/mo minimum" | 15 Dec 2026 |
| 11 | Vapi models at cost | same | "Models pass-through at cost"; "Provider costs with no markup"; calculator ranges Deepgram "$0.0095 - $0.0099/min", OpenAI "$0.0077 - $0.0452/min", ElevenLabs "$0.0146 - $0.0238/min" | 15 Dec 2026 |
| 12 | Vapi transport | same | "Vapi Telephony / SIP" "Free"; "Twilio Inbound" "$0.008 / min"; "Twilio Outbound" "$0.014 / min"; "Charged by provider, not Vapi" | 15 Dec 2026 |
| 13 | Vapi concurrency, HIPAA | same | "4 concurrent calls" (no package), "10 concurrent calls" (Core); add-on "$10" "/ line / month"; HIPAA "$2,000" "/ month" | 15 Dec 2026 |
| 14 | Bland plans, rates, transfers | https://www.bland.ai/pricing | Start: "$0 platform fee", "$0.14/min", "$0.05/transfer min"; Build: "$299/month platform fee", "$0.12/min", "$0.04/transfer min" | 15 Dec 2026 |
| 15 | Bland models included, phone separate | same | "Included in your per-minute rate" (LLM, STT, TTS); "Phone is billed separately, on a customer's own carrier or Bland's at pass-through cost."; Start caps "10 concurrent calls," "100 calls/day" | 15 Dec 2026 |
| 16 | ElevenLabs Agents plans | https://elevenlabs.io/pricing/agents | Pro: "$99/mo"; "1,238 minutes of calls included"; "20 Concurrent Calls"; Scale "$299/mo", "3,738 minutes"; Business "$990/mo", "12,375 minutes" | 15 Dec 2026 |
| 17 | ElevenLabs overage, burst, LLM, telephony | same | "Beyond your quota, calls on ElevenAgents cost $0.08 per minute"; "Burst calls cost $0.16 per minute, double the standard rate"; LLM "Based on usage and varies by model."; "ElevenLabs doesn't add a telephony fee." | 15 Dec 2026 |
| 18 | ElevenLabs HIPAA | same | "BAAs for HIPAA customers" (listed under Enterprise) | 15 Dec 2026 |
| 19 | Twilio US voice | https://www.twilio.com/en-us/voice/pricing/us | Local number "$1.15 / mo"; inbound local "$0.0085/ min"; outbound local "$0.0140 / min"; toll-free number "$2.15 / mo"; toll-free inbound "$0.0220/ min" | 15 Dec 2026 |
| 20 | Twilio recording, transfer, ConversationRelay | same | Recording "$0.0025 / min"; storage "$0.0005 / min per mo"; SIP interface transfer "$0.1000 / refer"; ConversationRelay "$0.07 / min" | 15 Dec 2026 |
| 21 | OpenAI realtime audio pricing | https://developers.openai.com/api/docs/pricing (redirected from platform.openai.com/docs/pricing) | "gpt-realtime-2.1 \| Audio \| $32.00 \| $64.00 \| $0.40" (per 1M tokens: input, output, cached input) | 15 Dec 2026 |
| 22 | OpenAI transcription and TTS | same | "gpt-realtime-whisper \| Live transcription \| … \| $0.017 / minute"; "gpt-4o-mini-tts \| Audio \| - \| $12.00" (audio output per 1M tokens) | 15 Dec 2026 |
| 23 | Deepgram STT (optional) | https://deepgram.com/pricing | "Nova-3 Monolingual \| $0.0048 (was $0.0077) / min" (**labelled promo pricing**); Voice Agent "Standard \| $0.075 / min" | 15 Dec 2026 |
| 24 | RingCentral AI Receptionist plans | https://www.ringcentral.com/pricing/ai-receptionist | Standalone "AI Receptionist": "Starts at $49 /month", "100 minutes included"; add-on "AIR + RingEX": "Starts at $39 + $30 /month"; "Pay-as-you-go charges of $0.50 per minute apply if usage exceeds the total included minutes."; billed in 30-second increments, rounded up (the page's billing note, as summarised by the fetch tool) | 15 Dec 2026 |
| 25 | Receptionist median pay (comparison) | https://www.bls.gov/ooh/office-and-administrative-support/receptionists.htm | "$18.27 per hour"; "$38,010 per year"; "The median hourly wage … was $18.27 in May 2025"; page last modified "October 29, 2026" | 15 Dec 2026 |

Notes on the register:
- Row 24: re-check the exact wording of the 30-second rounding line on the live page before quoting it verbatim. The tool paraphrased it.
- Row 23: Deepgram's price is a promotion. Use it only with that label, or drop it.
- Legal points (consent for outbound AI calls, recording notices): the post should not restate them. Link to the "Calling rules" section of the service page, which is sourced (FCC 24-17 etc., checked 12 Dec 2026).

### Deliberately not used

- **Industry per-minute ranges** ("$0.05–$1.00", "$0.07–$0.49", "$0.50–$1.50 a minute"), monthly SMB ranges, setup-fee ranges ($500–$2,000, $1,000–$5,000) and "overage 2–3×": every one is unsourced on vendor blogs (Aircall, Murf, CloudTalk, Nextiva, KrispCall).
- **Human answering service prices** ($0.75–$2.60/min, $100–$1,000+/month): vendor blogs only. No primary source was opened.
- **Smith.ai, Rosie, Goodcall, Abby Connect, Quo Sona, Aircall, CloudTalk, 800.com prices**: seen only on third-party or competitor pages. Their own pricing pages were not opened.
- **"30% of calls arrive after hours", "62% of calls missed", "37.8% answered", "plumbers miss 58% of after-hours calls"**: no primary source found.
- **Retell's "$0.105/min preset"** (used on the service page) is not visible on the 15 Dec pricing page as fetched. Do not reuse it without re-checking the pricing calculator.
- **Retell learn-hub monthly cost formula**: the page returned 404.
- **OpenAI realtime cost per minute**: OpenAI bills per audio token, not per minute. Any per-minute conversion would be our estimate. Leave it out, or label it clearly as an estimate with its token assumptions.
- **The case study's "15 to 20 US cents per three-minute call"**: a company estimate, not a measured result. Do not repeat it as fact.
- **Company facts**: only "founded 2022" and "1,000+ projects delivered" are confirmed. No Clickmasters prices, timelines, clients or results.

---

## 9. Risks and follow-ups for the caller

1. **The service page is out of date.** /services/ai-voice-agents says "Retell lists $0.07–$0.31 a minute" (route grid). Retell's page on 15 Dec 2026 shows "$0.07-$0.44". The case study's 5 Oct note ($0.07–$0.31) is dated, so it is fine as history. Fix the service page in a separate change, with approval.
2. **Overlap with the testing post.** Its Test 7 already has a component table. The new post must not repeat it or target "cost per call". Cross-link both ways.
3. **Overlap with the service page FAQ.** "How much does an AI voice agent cost?" is the exact query form. Keep the FAQ's build-cost answer and add a link to the post, so the two pages answer different halves (build vs running).
4. **"AI receptionist cost"** sits next to the case study's head term. Keep it out of the title and H1.
5. **Price volatility.** Retell's range moved within ~2 months. Add a "prices checked on [date]" line and a re-check date in the file header, as the testing post does.
6. **Fetch-tool caveat.** Quotes came through a summarising fetch tool. Spot-check each verbatim quote in a browser before publishing.
