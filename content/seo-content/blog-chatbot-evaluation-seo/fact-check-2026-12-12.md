# Fact-check: /blog/ai-chatbot-testing (12 Dec 2026)

File checked: `content/blog/ai-chatbot-testing.ts`. Every URL in `sources` was opened on 12 Dec 2026 with WebFetch. All 15 opened and returned content (no 403s or empty pages). No file edits were made.

## Result summary

- 21 third-party claims checked: 20 VERIFIED, 0 wrong quotes.
- 1 LOGIC ERROR (WhatsApp 24-hour window example), in two places. Fix before release.
- No prices in the post. No invented statistics. No accuracy guarantees. The holiday park example is labelled as illustrative.

## Claims

### EU AI Act
1. Art 50(1): people are "informed that they are interacting with an AI system" unless that is obvious. **VERIFIED.** Service Desk Art 50: "...the natural persons concerned are informed that they are interacting with an AI system, unless this is obvious from the point of view of a natural person who is reasonably well-informed, observant and circumspect..."
2. Art 50(5): "at the latest at the time of the first interaction or exposure". **VERIFIED.** "...in a clear and distinguishable manner at the latest at the time of the first interaction or exposure."
3. Applies since 2 August 2026. **VERIFIED, by inference.** Art 113: "It shall apply from 2 August 2026." Chapter IV (Art 50) is not in the exceptions. The page shows the consolidated text as at 27 July 2026, with Digital Omnibus changes marked. Art 50 has no AMENDED label. Art 113 does not name Art 50 directly.

### WCAG 2.2 SC 4.1.3
4. "presented to the user by assistive technologies without receiving focus." **VERIFIED.** W3C: "...status messages can be programmatically determined through role or properties such that they can be presented to the user by assistive technologies without receiving focus."

### WhatsApp (Meta pricing page)
5. A 24-hour "customer service window" starts when the customer messages you. **VERIFIED.** "When a WhatsApp user messages you or calls you, a 24-hour timer called a customer service window starts." It also resets: "If the user messages or calls you again before the timer expires, the timer resets to 24 hours."
6. "businesses can only send template messages". **VERIFIED.** "If it is not open, businesses can only send template messages to reach out to users."
7. **LOGIC ERROR (WRONG).** The window starts at the customer's last message. A hand-over at 22:00 followed by a reply "the next afternoon" is about 15 to 19 hours later, so it is still inside the 24-hour window.
   - WhatsApp section, current text: "So a person replying to a hand-over the next afternoon may need an approved template."
     Correction: "So a person replying more than 24 hours after the customer's last message, for example after a weekend, needs an approved template."
   - Worked example, current text: "A WhatsApp hand-over at 22:00 reached reception, but the reply the next afternoon fell outside the 24-hour window."
     Correction: "A WhatsApp hand-over at 22:00 on a Saturday reached reception, but the reply on Monday morning fell outside the 24-hour window."

### Zendesk
8. "Ask the same question in different ways." **VERIFIED** (Best practices for testing AI agents). The page has that exact sentence.
9. The older testing feature is now marked legacy. **VERIFIED.** The legacy article says the feature "moved into legacy status on July 31, 2025". It will be removed in 2027, which the post does not mention. That is optional context.
10. "real tickets are created". **VERIFIED.** "...real tickets are created, so you might want to let your agents know..."
11. Simulator "does not consume automated resolutions." **VERIFIED** (Best practices article). "Testing in the conversation simulator does not consume automated resolutions."

### Intercom
12. "validating Fin's responses across up to 50 questions at once". **VERIFIED.** "A question-and-answer testing tool for validating Fin's responses across up to 50 questions at once." The page also says: "Up to 50 questions per test group."
13. FAQ: batch tests of up to 50 questions at a time, so larger sets run in several batches. **VERIFIED.** The limit is per test group, so this inference holds.

### HubSpot
14. "test their customer agent at scale before deploying it to live channels". **VERIFIED.** "With batch testing, admins can test their customer agent at scale before deploying it to live channels."
15. Answers marked "Looks good" or "Looks bad". **VERIFIED.** The post does not claim anything about availability. The page says Professional or Enterprise tiers.

### OWASP
16. LLM09:2025: "when LLMs produce false or misleading information that appears credible." **VERIFIED.** "Misinformation occurs when LLMs produce false or misleading information that appears credible."
17. Air Canada sentences. **VERIFIED.** Both sentences match the page word for word.
18. Misinformation is LLM07 on the 2026 list, and prompt injection is first. **VERIFIED.** "LLM07:2026 Misinformation" and "LLM01:2026 Prompt Injection".

### Anthropic (Reduce hallucinations)
19. "can drastically reduce false information", "cite quotes and sources for each of its claims", "If it can't find a quote, it must retract the claim." **VERIFIED.** All three appear word for word. The "I don't know" technique is also there.
20. "although these techniques significantly reduce hallucinations, they don't eliminate them entirely." **VERIFIED** (Note block).

### Microsoft Learn (RAG evaluators)
21. Retrieval and response are evaluated separately, and the quotes "If the retrieval quality is poor and the response requires corpus-specific knowledge, there's less chance your language model gives you a satisfactory answer." and "doesn't contain content outside of the grounding context." **VERIFIED.** The page separates "Process evaluation" (retrieval) from "System evaluation" (response). Both quotes match word for word. Note: the page's canonical URL is now `https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators`. The URL in `sources` still opens, so an update is optional.

### Ragas
- Faithfulness: "A response is considered faithful if all its claims can be supported by the retrieved context." **VERIFIED.**
- Context precision: "...relevant chunks in the retrieved context are placed at the top of the ranking." **VERIFIED.**
- Context recall: "...how many of the relevant documents (or pieces of information) were successfully retrieved." **VERIFIED.**

## Integrity checks
- Holiday park: has the callout "Illustrative example, not a client case", the intro says "illustrative", and the callout says "Every figure below is illustrative." **PASS.** The test set adds up: 24+8+6+8+6+4+4 = 60.
- Accuracy guarantees: none. The post says passing earns a "supervised launch" and that grounding does not eliminate hallucinations. **PASS.**
- Invented statistics: none. The only figures are the illustrative ones and the sourced "50". **PASS.**
- Prices: none in the post.
- Subjective wording: "OWASP, which publishes the best-known list..." is an opinion, not a verifiable fact. It is low risk. Optional rewording: "a widely used list".
