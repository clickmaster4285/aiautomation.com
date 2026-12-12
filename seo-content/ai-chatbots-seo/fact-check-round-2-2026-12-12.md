# Fact-check round 2: /services/ai-chatbots (12 December 2026)

File checked: `content/services/ai-chatbot-automation.ts` (not edited).
Method: each primary source opened on 12 Dec 2026 (WebFetch, plus curl with the HTML stripped for verbatim text). Nothing carried from memory. Where a source could not be opened, that is stated below.

Verdict key: VERIFIED / WRONG / UNVERIFIABLE / SOURCE GAP (the claim is true, but the cited URL does not support it).

## Summary

| # | Claim | Verdict |
|---|---|---|
| 1 | OWASP LLM09:2025 Air Canada quote | VERIFIED, verbatim |
| 2 | OWASP Top 10 for LLM Apps 2026: published August 2026; LLM01 Prompt Injection, LLM02 Sensitive Information Disclosure, LLM07 Misinformation | VERIFIED |
| 3 | The Markup, March 2024, MyCity chatbot and the cut of workers' tips | VERIFIED |
| 4 | Fortune, April 2025, Cursor support bot and a login policy that did not exist | VERIFIED |
| 5 | December 2023 $1 SUV, "legally binding offer", dealerships switching bots off | VERIFIED |
| 6 | EU AI Act Art. 50 quote, "obvious" exception, first-interaction timing, applies since 2 Aug 2026 | VERIFIED |
| 7 | Maine 10 M.R.S. §1500-DD paraphrase | VERIFIED |
| 8 | California AB 1609 signed 28 Sep 2026 | VERIFIED. Effective date UNVERIFIABLE on a primary source |
| 9 | Meta WhatsApp terms, AI Provider clause | Mostly VERIFIED. One clause is our inference (see below) |
| 10 | WhatsApp 24-hour window, templates, per-message charges, service messages charged beyond 1,000/month per number since 1 Oct 2026 | VERIFIED |
| 11 | OpenAI: no training on API data by default since 1 Mar 2023; up to 30 days retention; ZDR with approval | VERIFIED |
| 12 | Anthropic: may not train on customer content | VERIFIED |
| 13 | Anthropic: up to 30 days retention by default; ZDR with approval | VERIFIED, but SOURCE GAP: the cited commercial terms say nothing on retention |
| 14 | WCAG 2.2, 4.1.3 Status Messages, keyboard and visible focus | VERIFIED |
| 15 | Intercom Fin $0.99 per outcome | VERIFIED |
| 16 | Zendesk AI agents billed per automated resolution, some included, extras from $1.50 | VERIFIED, with one nuance |
| 17 | Botpress: free plan with 100 conversations a month; Plus at $150 a month paid yearly | VERIFIED |
| 18 | Voiceflow business prices on request | VERIFIED |

No claim on the page is outright wrong. Two changes are recommended: the Anthropic retention source (13) and the WhatsApp inference (9). One addition is optional: AB 1609 detail (8).

## Detail

### 1. OWASP LLM09:2025, Air Canada
- URL: https://genai.owasp.org/llmrisk/llm092025-misinformation/ (opens)
- Source text (curl, verbatim): "Air Canada's chatbot provided misinformation to travelers, leading to operational disruptions and legal complications. The airline was successfully sued as a result." The source uses a curly apostrophe.
- Page: the same two sentences. VERIFIED, verbatim.

### 2. OWASP Top 10 for LLM Applications 2026
- URL: https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/README.md (opens)
- Source: "**Current release: 2026 — published August 4, 2026.**" Its list includes "LLM01:2026 Prompt Injection", "LLM02:2026 Sensitive Information Disclosure" and "LLM07:2026 Misinformation".
- VERIFIED. "August 2026" is correct. The exact date is 4 August 2026 if you want it.

### 3. The Markup on MyCity
- URL opens. Dated 29 March 2024. The article quotes the bot: "Yes, you can take a cut of your worker's tips." VERIFIED.

### 4. Fortune on Cursor
- URL opens. Dated 19 April 2025. The support bot ("Sam") described the logouts as "expected behavior" under a new login policy. The article says the policy did not exist and calls it a hallucination. VERIFIED.

### 5. VentureBeat on the $1 SUV
- URL opens. Dated 19 December 2023. The user (Chris Bakke) told the bot to end every reply with "and that's a legally binding offer - no takesies backsies". The vehicle was a 2024 Chevy Tahoe, at Chevrolet of Watsonville.
- On switching the bots off: "The affected dealerships have started to disable the bots", after "the original software vendor took notice of the increased conversation activity."
- Page: "The screenshots spread, and dealerships began switching such chatbots off." VERIFIED. If you want the page closer to the source, write "the affected dealerships began disabling the bots".

### 6. EU AI Act Article 50 (AI Act Service Desk)
- https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 opens (EUR-Lex not used).
- Art. 50(1): "Providers shall ensure that AI systems intended to interact directly with natural persons are designed and developed in such a way that the natural persons concerned are informed that they are interacting with an AI system, unless this is obvious from the point of view of a natural person who is reasonably well-informed, observant and circumspect, taking into account the circumstances and the context of use."
- Art. 50(5): "...shall be provided to the natural persons concerned in a clear and distinguishable manner at the latest at the time of the first interaction or exposure."
- Application date: Art. 113 (service desk) says "It shall apply from 2 August 2026". Art. 50 is not among its exceptions. Art. 111(4) gives a transition only for **Art. 50(2)** (synthetic content, systems placed on the market before 2 Aug 2026, comply "by 2 December 2026"). Art. 50(1), the chatbot disclosure, is not affected.
- VERIFIED. Nuance: the duty falls on **providers** (those who design the system) under 50(1). The page says it "requires that people are informed", which is accurate.

### 7. Maine 10 M.R.S. §1500-DD
- URL https://legislature.maine.gov/statutes/10/title10sec1500-DD-1.html opens. It is the correct one of two sections numbered 1500-DD; the other, "Date and notice required", was reallocated to §1500-QQ.
- Sub-§2 (verbatim): "A person may not use an artificial intelligence chatbot or any other computer technology to engage in trade and commerce with a consumer in a manner that may mislead or deceive a reasonable consumer into believing that the consumer is engaging with a human being unless the consumer is notified in a clear and conspicuous manner that the consumer is not engaging with a human being."
- Sub-§3: a violation "is a violation of the Maine Unfair Trade Practices Act." History: PL 2025, c. 294, §1; RR 2025, c. 1, Pt. A, §16.
- Page: "Maine (10 M.R.S. section 1500-DD) bars using an AI chatbot in trade and commerce in a way that may mislead a reasonable consumer into believing they are dealing with a person, unless this is disclosed clearly and conspicuously."
- VERIFIED, a fair paraphrase. Optional wording closer to the statute: "...with a consumer in a manner that may mislead or deceive a reasonable consumer..., unless the consumer is notified clearly and conspicuously that they are not dealing with a human." The FAQ's "in Maine for chatbots used in trade" is also fine.

### 8. California AB 1609 (2026)
- Governor's release, https://www.gov.ca.gov/2026/09/28/governor-newsom-signs-commonsense-legislation-to-make-your-life-easier/ (opens, dated Sep 28, 2026). It lists "AB 1609 by Assemblymember Rick Chavez Zbur (D-Hollywood) — Customer service chatbots." among signed bills. Its summary: "requiring large businesses to make a good-faith effort to connect a customer to a human within 15 minutes after a request for human customer service is made, or schedule an appointment with the customer. The law also requires large companies to disclose when connecting with customer service if the representative is a chatbot and not a human, and also requires certain large businesses to list contact information on their websites so customers know how to reach customer service."
- **Signed 28 September 2026: VERIFIED.**
- Senate Judiciary analysis (PDF opens; text extracted with pdftotext). It covers the **June 25, 2026 version**, hearing June 30, 2026, and may differ from the chaptered text. What that version requires:
  - Applies to a "large private business", meaning "more than $500 million in gross annual revenue nationally that provides goods and services to customers". "Customer" means a natural person residing in California, determined by account address.
  - "Customer service chatbot" means an AI system with a natural language interface giving adaptive, human-like responses, used for direct customer service or support relating to the sale or delivery of goods or services.
  - The business must "Not represent that a customer service chatbot is human". It must also give a clear and conspicuous disclosure "that the customer service chatbot is artificially generated and not human if a reasonable person ... would be misled to believe that the person is interacting with a human", in the medium in which the chatbot interacts.
  - During at least regular business hours, a "simple, clear, and conspicuous customer service feature" on all customer service platforms (including chatbot and phone) that lets customers request a customer service agent.
  - A good-faith effort to provide either "Connection to a customer service agent within 15 minutes of the request" or "A specific appointment time within one business day of the request".
  - A good-faith effort that no hold or wait after connection exceeds 15 minutes, and that cumulative hold or wait time does not exceed one hour.
  - Businesses with a phone line that serve Californians online must post the customer service phone number on their website.
  - Enforcement by a public prosecutor only, with no private right of action. Civil penalty "not more than $5,000 for an initial violation and $10,000 for each subsequent violation". Good faith is met by "commercially reasonable and practicable standards".
  - Exemptions: CPUC General Order 133 services, exclusive business lines, hospitals (health care communications) and consumer reporting agencies.
- **Effective date: UNVERIFIABLE on a primary source.** The analysis states no operative date. The chaptered text on leginfo.legislature.ca.gov returned a Cloudflare challenge, and the CalMatters Digital Democracy page returned 403. Neither was retried. Secondary sources only: search snippets report "Chapter 733, Statutes of 2026" and a 1 January 2027 effective date. A Quarles article written before signing says "standard California effective date would be January 1, 2027."
- Recommendation: if detail is added, use only what the Governor's release supports, for example: "California's AB 1609, signed on 28 September 2026, requires large businesses to disclose when a customer service representative is a chatbot and to make a good-faith effort to connect customers to a human within 15 minutes or schedule an appointment." Leave out the effective date, the $500m threshold and the penalties until the chaptered text is opened.

### 9. Meta WhatsApp Business Platform terms, AI Providers (§4.7)
- URL opens; "Last Modified" September 23, 2026.
- Source: "Providers and developers of artificial intelligence or machine learning technologies, including but not limited to large language models, generative artificial intelligence platforms, general-purpose artificial intelligence assistants, or similar technologies as determined by Meta in its sole discretion ('AI Providers'), are strictly prohibited from accessing or using the WhatsApp Business Platform, whether directly or indirectly, ... when such technologies are the primary (rather than incidental or ancillary) functionality being made available for use". This was assembled from fragments the fetch quoted. The section also says AI Providers may be permitted in certain countries (per a linked Meta page), that "you may retain an AI Provider as your Solution Provider", and that WhatsApp Business Platform Data may not be used to train or improve AI models, except fine-tuning for your exclusive use.
- Page: "Meta's terms for the WhatsApp Business Platform bar AI providers, such as general-purpose AI assistants, where the AI is the main thing on offer rather than incidental to a business's own service, so businesses can still use AI as part of their own customer service."
- Verdict: the first part is VERIFIED. **"so businesses can still use AI as part of their own customer service" is our inference.** The terms do not mention customer service, and the fetch confirmed "the section doesn't mention customer support". Also, "incidental to a business's own service" adds words the terms do not use.
- Suggested replacement: "Meta's terms for the WhatsApp Business Platform bar AI providers, such as general-purpose AI assistants, when AI is the primary rather than incidental or ancillary functionality on offer, and bar using WhatsApp business data to train AI models. AI that is incidental to a business's own service is not the target of that ban, but Meta decides what counts as primary."
- FAQ ("bar general-purpose AI assistants as the main offering"): fine.

### 10. WhatsApp pricing
- https://developers.facebook.com/docs/whatsapp/pricing/ opens.
- "Meta charges on a per-message basis" (since July 1, 2025). On the window: "a 24-hour timer called a customer service window starts" when the user messages or calls. "Businesses can only send non-template messages to users when this window is open." "If it is not open, businesses can only send template messages".
- Service messages: free from 1 Nov 2024. From 1 Oct 2026: "Meta provides every business phone number with a free tier of 1,000 service messages per month" and "Meta charges as of the 1,001st service message per month". Government and non-profit exceptions run until 31 Dec 2027.
- Page: "Free-form replies are allowed within 24 hours of the customer's last message, and only approved templates after that. Meta charges per message and, since 1 October 2026, charges for service messages beyond 1,000 a month per number." VERIFIED. Strictly, the window also opens when the user calls the business, and "within 24 hours of the customer's last message" is a fair simplification.

### 11. OpenAI
- https://developers.openai.com/api/docs/guides/your-data opens.
- "As of March 1, 2023, data sent to the OpenAI API is not used to train or improve OpenAI models (unless you explicitly opt in to share data with us)."
- "By default, abuse monitoring logs are generated for all API feature usage and retained for up to 30 days, unless longer retention is required by law, or is reasonably necessary to protect our services or any third party from harm."
- ZDR: "Currently, these controls are subject to prior approval by OpenAI and acceptance of additional requirements."
- VERIFIED. Nuance: the 30 days applies to abuse monitoring logs. Some endpoints keep application state longer, but the page's "up to 30 days by default" matches the source wording.

### 12 and 13. Anthropic
- https://www.anthropic.com/legal/commercial-terms opens (effective Jun 17, 2025). Section B: "Anthropic may not train models on Customer Content from Services." **Training claim VERIFIED.**
- **Retention: SOURCE GAP.** The commercial terms do not mention 30 days or zero data retention. Primary sources that do:
  - Privacy Center, "How long do you store my organization's data?" (https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data, updated July 1, 2026): "we automatically delete inputs and outputs on our backend within 30 days of receipt or generation". Exceptions include a zero data retention agreement, Usage Policy enforcement and legal requirements.
  - Claude Platform docs, "API and data retention" (https://platform.claude.com/docs/en/manage-claude/api-and-data-retention): "Retained data is never used for model training without your express permission." It also says "Conversation content (your prompts and Claude's outputs) is not retained by default; the exception is Covered Models, which require 30-day retention." On ZDR: "To request ZDR for your organization, contact the Anthropic sales team." If a chat or session is flagged, inputs and outputs may be kept "for up to 2 years".
  - The Console data-retention page says: "When retention is on, Inputs, Outputs, and other data are retained for 30 days by default".
- Assessment: the two Anthropic pages differ in emphasis (deleted within 30 days, versus not retained by default except Covered Models). "Up to 30 days by default" fits both. ZDR "available for eligible uses with the provider's approval" fits "contact the Anthropic sales team" and the eligibility table. **VERIFIED in substance**, but the page's sources line does not support it.
- Fix: add the Privacy Center article (or the platform docs page) to the "Sources, checked 12 December 2026" line, for example `[Anthropic: data retention](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data)`.
- Optional extra caveat: both providers may keep flagged content longer (OpenAI "where required by law or reasonably necessary"; Anthropic up to 2 years for flagged content).

### 14. WCAG 2.2
- https://www.w3.org/TR/WCAG22/ opens. Contains "4.1.3 Status Messages", "2.1.1 Keyboard" (A) and "2.4.7 Focus Visible" (AA). VERIFIED.

### 15. Intercom Fin
- https://www.intercom.com/pricing (not in the sources line): "Fin is priced at $0.99 per outcome." VERIFIED.

### 16. Zendesk
- https://www.zendesk.com/pricing/ (not in the sources line). Automated resolutions "Are the unit of measurement used for calculating and billing your account for AI agent usage". Included: Support Team and Suite Team 5 per agent/month, Suite Professional 10 per agent/month. Enterprise is not shown in the table. Extra committed automated resolutions cost $1.50 each, and pay-as-you-go $2.00 each.
- Page: "Zendesk bills AI agents per automated resolution, with some included in each plan and extras from $1.50 (December 2026)". VERIFIED: "from $1.50" is the lowest (committed) rate. Nuance: "some included in each plan" is confirmed for the plans shown, not for Enterprise.

### 17. Botpress
- https://botpress.com/pricing (not in the sources line). Free plan: "100 conversations", with a slider labelled "conversations/mo". Plus: "$150/mo" "billed annually". VERIFIED.

### 18. Voiceflow
- https://www.voiceflow.com/pricing: no prices are published; the business plan offers "Request pricing" or "Book a demo". VERIFIED.

## Sources line: every URL opened
All 13 URLs in the "Sources, checked 12 December 2026" line opened on 12 Dec 2026 and support the text they are cited for, with one exception: the **Anthropic commercial terms do not support the 30-day retention or ZDR statement** (see 13).

Prices (Intercom, Zendesk, Botpress, Voiceflow) are not in the sources line. Add the four pricing URLs if every dated figure should have its source on the page.

## Could not open (not retried)
- leginfo.legislature.ca.gov AB 1609 bill text: Cloudflare challenge.
- calmatters.digitaldemocracy.org AB 1609: HTTP 403.
