# AI provider verification: custom AI development page

Date checked: 17 December 2026.

**Sources:** the providers' own documentation only:
- OpenAI: developers.openai.com, openai.com
- Anthropic: platform.claude.com, anthropic.com, privacy.claude.com
- Google: ai.google.dev, which now redirects to aistudio.google.com/docs

**Fetch gaps:**
- OpenAI's tokenizer page needs JavaScript; its documentation's rule of thumb was used instead.
- The JSON Schema limitation sections of the OpenAI and Anthropic structured-output pages could not be read.

## 1. Claims checked

| # | Claim on the page (before) | Verdict | Evidence | Action |
|---|---|---|---|---|
| 1 | "On 7 December 2026, list prices per million input tokens ranged from $0.10 for Claude Haiku 5.5 to $2 for Claude Sonnet 5.5, with output priced higher." | **Wrong range** | Anthropic pricing page, 17 December: Haiku 5.5 $0.10 in / $0.50 out (prompts up to 100K tokens; $0.50 / $2.50 above that); Sonnet 5.5 $2 / $10; Opus 5.5 $4 / $20; Fable 5.2 $8 / $40. Batch: "a 50 percent discount on both input and output tokens". Cache reads cost a fraction of input. US-only inference costs 1.1×; Bedrock and Google Cloud price regionally | **Rewritten:** dated 17 December; input and output separated; batch and caching named; labelled as an example that changes; "check the provider's pricing page before relying on it" |
| 2 | "charge per token, roughly per word" | **Wrong** | OpenAI: "~4 characters… roughly ¾ of a word"; Anthropic: "1M tokens is roughly 555k words" on the current tokenizer; counts depend on "the model's tokenizer, the language, and the type of content" | **Rewritten:** a token is a piece of a word; ratios given per provider; varies by model and language |
| 3 | OpenAI: at least six months' notice before retiring a generally available model; Anthropic: at least 60 days; Sonnet 4.5 retired 30 November 2026, about two months after announcement | **Correct** | OpenAI deprecations page ("At least 6 months"; preview models can go at much shorter notice); Anthropic model deprecations page ("at least 60 days' notice"; notice 30 September 2026, retired 30 November 2026). Sonnet 4.5 remains on Amazon Bedrock as deprecated | Kept, adding "preview models can be retired at much shorter notice" |
| 4 | "switching is a configuration change followed by a re-run of the test set, not a rewrite" (plus FAQ "built to switch models without a rewrite") | **Overstated** | Request formats differ: structured outputs (Anthropic `output_config.format` or strict tools; OpenAI `text.format` JSON schema; Google `response_format` with a schema), with different schema support (Google ignores `allOf` and does not enforce `minLength`/`maxLength`; Anthropic SDKs strip numeric and length limits). Input types differ (Anthropic text and image; OpenAI text, image and audio; Google adds video and documents). Context and output limits differ. Rate-limit tiers differ | **Rewritten** (section 2) |
| 5a | OpenAI API data not used for training unless you opt in; abuse logs kept up to 30 days; zero retention with approval | **Correct** | developers.openai.com/api/docs/guides/your-data; openai.com/enterprise-privacy | Kept; consumer contrast added |
| 5b | Anthropic "may not train models on Customer Content from Services" | **Correct, incomplete** | Commercial Terms (effective 17 June 2025). privacy.claude.com: API inputs and outputs deleted "within 30 days" by default, with exceptions (Files API, usage-policy enforcement where content may be kept up to 2 years, legal requirements). Zero retention through sales; not every feature or model is eligible (some models require 30-day retention) | **Added:** default retention, the zero-retention route and its limits |
| 5c | Gemini API paid services: prompts and responses not used to improve products; unpaid may be used and read by reviewers | **Correct, incomplete** | Gemini API terms (effective 23 March 2026): paid services still log prompts and responses "for a limited period of time" for abuse detection; in the EEA, Switzerland and the UK, only paid services may be used for apps offered to users there | **Added:** limited abuse logging; the EEA/UK paid-only rule |
| 5d | (Missing) consumer vs business terms | **Gap** | OpenAI: business data not used for training by default, but data from "services for individuals" may be. Anthropic Consumer Terms (Claude.ai, Claude Pro): used for training "unless you opt out" | **Added:** one sentence separating consumer apps from API and business terms |
| 6 | OpenAI and Anthropic say the customer owns outputs and assign the provider's rights "if any" | **Correct** | OpenAI Services Agreement §4.1 ("to the extent permitted by applicable law"); Anthropic Commercial Terms §B | Kept, adding "to the extent the law allows" |
| 7 | OpenAI accuracy guide: prompt engineering "is typically the best place to start"; "a solid evaluation set" | **Correct** | "Optimizing LLM Accuracy", developers.openai.com | Kept. Link added to the sources line |

## 2. Model switching: new wording

**Before:** "We keep the model behind a single layer in the code, so switching is a configuration change followed by a re-run of the test set, not a rewrite."

**After (summary):** the model sits behind one layer in the code, which keeps a switch contained. It is still engineering work: the adapter, prompts, tool-calling and structured-output formats, file and image handling, and limits can differ between providers and models. The test set and regression tests are re-run, and the switch goes live only if the scores hold. The FAQs on models and model retirement say the same.

## 3. Pricing example on the page

**Content:**
- Anthropic's list prices on 17 December 2026, input and output per million tokens.
- Batch at half price.
- Caching for repeated input.
- Labelled as a dated example; prices change.

**What was left out, and why:**
- **OpenAI and Google model prices:** left off the page to avoid three providers' figures going stale at once.
- **Gemini's temporary price:** Gemini 3.8 Flash has a promotional rate that ends on 31 December 2026, so it was deliberately not used.

## 4. Not verified

- Which providers ClickMasters actually builds with: an owner item, open since 12 December.
- Whether ClickMasters projects use zero-retention arrangements.
