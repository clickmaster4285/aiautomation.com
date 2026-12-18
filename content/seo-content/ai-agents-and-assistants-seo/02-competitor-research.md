# 02 — Competitor research (5 Dec 2026)

Research used WebSearch and WebFetch. Rankings are approximate, read from the results lists. Master of Code and Binary Studio returned 403 and were not scored.

## SERP make-up

| Query | Who ranks | Type |
|---|---|---|
| AI agents and assistants development | IBM Think, Salesforce, TechTarget | Vendor and publisher guides. No agencies |
| AI assistant development services | LeverX, Master of Code, Binary Studio, CHI Software, InData Labs, Emerline, Upwork, Fiverr | Agency pages and marketplaces |
| conversational AI development services | Master of Code, ScienceSoft, Itransition, Akveo, N-iX, Intellias, Azilen, RaftLabs, DesignRush | Agency pages and a directory |
| AI agent vs chatbot | Salesforce (many URL variants), TechTarget, HubSpot | Vendor guides |
| AI chatbot vs voice agent vs AI agent for business | RingCentral, Murf, Jotform, JustCall, Yellow.ai, Speechmatics, Wati, HubSpot | Voice and telephony vendor blogs |
| custom AI assistant for business | Fiverr, Upwork, CustomGPT.ai | Marketplaces and SaaS |

**Main finding.** None of the ranking pages covers all five sub-topics together:
- agents
- voice
- chat
- RAG knowledge assistants
- support automation

The comparison queries are dominated by vendors with a product to sell.

## Scored competitors (rubric in the prompt, /100)

| # | Page | Score | Strengths | Gaps | Prices published |
|---|---|---|---|---|---|
| 1 | raftlabs.com/services/conversational-ai-development-company | 78 | Direct answer; FAQ/search/chatbot/agent table; honest failure modes; about 35 FAQs | No named regulations; no author or date; voice is thin | "Starts at $10K" phase 1 |
| 2 | scnsoft.com/artificial-intelligence/chatbot-development | 75 | Named expert; architecture; "hardest problems"; cost bands; GDPR/HIPAA | No FAQ; no EU AI Act or TCPA; undated | $20k–70k; $80k–250k+; $250k–700k+ |
| 3 | azilen.com/conversational-ai-development-services | 65 | Definition; RAG and voice; 10 FAQs | Metrics with no baseline; keyword stuffing | 8–16 weeks |
| 4 | forasoft.com/ai-chatbot-voice-assistant-development-experts | 63 | Build-vs-builder lists; voice stack | Agents and RAG thin; no dates | From $35k / $65k |
| 5 | techtarget.com AI agent vs chatbot (guide) | 60 | Named author, dated; mentions MCP and prompt injection | No table, voice, cost or compliance | n/a |
| 6 | intellias.com/conversational-ai-services | 58 | FAQ schema; dateModified | No RAG or voice; no regulations | None |
| 7 | itransition.com/ai/conversational/development | 58 | Covers agents, chatbots and IVR | No definition, FAQ or risk section | None |
| 8 | salesforce.com agentforce ai-agent-vs-chatbot (guide) | 57 | Comparison table; FAQs | Product-led; no sources | n/a |
| 9 | leverx.com/services/ai-assistant-development | 56 | Assistant vs agent FAQs | No RAG or risks | $40k–100k; 1–12+ months |
| 10 | chisw.com/services/ai-assistant-development | 52 | Prices, testimonials | No definition or compliance | From $2k / $20k |

## Gaps this page fills

1. **One decision chain and comparison table across all five types,** including the option of not building an assistant at all.
2. **A dated regulatory section.** It covers:
   - EU AI Act Art. 50
   - the FCC TCPA ruling on AI voices
   - the California B.O.T. Act
   - call-recording consent
   - GDPR Art. 22
   - HIPAA BAA
   No competitor names these.
3. **Named security frameworks:** the OWASP LLM Top 10 (2025 and the 2026 update) and the OWASP Agentic Top 10.
4. **A liability example:** Moffatt v. Air Canada.
5. **An architecture diagram** with grounding, actions, guardrails and handoff.
6. **Post-launch measures** that resist gaming ("resolved without a person" read alongside handoff quality).
7. **An honest "not a fit" section.**

Prices are not published, which matches the rest of the site (see file 05).
