# Changes made: custom AI development page

Date: 17 December 2026. Branch `improve/custom-ai-development-seo`.

**Not committed, pushed or deployed.**

**One source file changed:** `content/services/custom-ai-development.ts`. `git diff --stat`: 92 insertions, 126 deletions.
- No shared component, style, route, link map or other page was edited.
- Every new field is an existing optional `ServiceContent` field already used by other rewritten service pages: `ogImageAlt`, `schema`, `lastReviewed` and `singleTables`.
- No dependency was added.

Issue numbers (C1–C20) refer to [initial-audit.md](initial-audit.md).

## 1. Metadata and schema (C3, C17, C18)

| Field | Before | After |
|---|---|---|
| Title | Custom AI Development Services for Business \| Clickmasters | Custom AI Development Services \| ClickMasters |
| Description | Custom AI development for small and mid-sized businesses: … tested on real cases and owned by you. | Custom AI development services for small and mid-sized businesses: … tested on your real cases before launch. |
| `ogImageAlt` | — | Describes the page and its main offer |
| `schema` | — | `serviceType` "Custom AI development"; `areaServed` US, UK, Pakistan |
| `lastReviewed` | — | 2026-12-17 (WebPage `dateModified`) |
| `singleTables` | — | `true` (C1: one markup per grid) |

## 2. Structure (C1, C2, C4, C5, C6)

| Change | Why |
|---|---|
| `singleTables: true` | Each grid was in the HTML twice (table plus hidden cards). Now: cards on small screens, a table from the xl breakpoint, one markup |
| Manual numbers removed from phase titles ("1. Scope" → "Scope") | The table numbers rows itself ("01 1. Scope") |
| "Our process" prose section and process-phases diagram removed. Their content moved into the phase table's subheading, and the table became the "Our process" section: "How We Build Custom AI: Six Phases, Each With a Gate" | The prose and diagram repeated the table that followed |
| Phase table columns: "What happens / Gate" → "What we do / What you approve before the next phase" | Gates now say what the client approves |
| "Three Common Custom AI Mistakes" section and its failure-modes diagram removed | Its three points were already covered: build vs buy (route table and five questions), testing on real cases (Testing), and an owner after launch (five questions, Measuring). Image files are kept on disk |
| Cost-section labels "Data" → "State of your data", "Running costs" → "Costs after launch" | Duplicate H3s with the after-launch section |
| Section tones reassigned in a regular ink, paper, secondary cycle | Keeps the cycle regular after two sections were removed |

## 3. Positioning and services (C15)

- **"What it is not"** now also excludes "simply calling an AI API". It states that the custom work is the data, business logic, interface, integrations and tests around an existing model.
- **New routing list** under "What it includes": "Some jobs fit a dedicated service better, and we will point you to it":
  - actions across systems → AI agent development
  - answers from documents → AI knowledge assistants
  - document processing at volume → AI document and data intelligence
  - workflows between apps → AI workflow automation
  - connecting a model → AI integration services
  - a standard tool → "we will say so"

  It is followed by one sentence on what this page covers.
- **"What we build" (6 cards):**
  - Added: RAG Applications on Your Data; AI-Powered Internal Tools.
  - Renamed: "Drafting Tools" → "Generative AI Drafting Tools".
  - Removed: "Model Integrations" and "Agents and Assistants", which described other services' jobs.
- **Route table:** the "your software already includes AI" row links to AI-powered business software.

## 4. Worked example (C13)

- "This example is an illustration, not a client case" moved to the first sentence.
- The steps were rewritten as the brief's eight, keeping the same consultancy scenario:
  1. business data in
  2. extraction
  3. retrieval with permissions
  4. AI draft ("the only step the AI generates")
  5. rule checks ("the software, not the AI")
  6. human review
  7. final output
  8. monitoring and improvement
- New closing line: "The AI writes the words; the software checks them against the rules and sources; a person decides."

## 5. Testing and evaluation (C14)

- Added: "We cannot promise perfect accuracy; we can measure it and decide in advance what is good enough."
- New bullets: failure cases on purpose; permission tests; re-tests run as regression tests; live monitoring of error, review and cost rates.
- New list "What is measured depends on the application": document extraction, RAG applications, agents and tool use, generated text.
- Stanford figure corrected to "more than 17% of the time". The previous 17–33% range mixed in the preprint's figure.
- Menlo Ventures dated precisely: "December 2025 report, based on a survey of 495…".
- No accuracy percentages for ClickMasters' own work were added.

## 6. Security, privacy and AI rules (C9, C10, C11)

- **Controls split:**
  - five standard controls on every build: least access; inputs and outputs validated; tools on an allowlist; logs and limits; secrets and accounts
  - project-specific controls agreed per project
- **OWASP Top 10 for LLM Applications 2026:** all ten risks named, LLM01 to LLM10.
- **Provider terms:**
  - OpenAI: training, 30-day abuse logs, zero retention with approval
  - Anthropic: "may not train", deletion within 30 days with exceptions, zero retention via sales and not for every feature
  - Gemini: paid vs unpaid; limited abuse logging; EEA, Switzerland and UK paid-only rule
  - New consumer-apps bullet
- **New:** "A business API does not by itself make an application compliant."
- **Art 25:** the duty sits with the controller.
- **Art 22:** the right, its exceptions and safeguards; the UK Arts 22A–22D from 5 February 2026; "Not every AI-assisted decision falls under these rules".
- **Art 50:** provider duties (design, machine-readable marking) separated from deployer duties (deepfakes, public-interest text, editorial exception); Art 3(3).
- **High-risk:** Regulation (EU) 2026/1744. 2 December 2027 for Annex III stand-alone systems; 2 August 2028 for Annex I product-embedded systems.
- **Disclaimer:** "We are not lawyers, we do not certify compliance, and this is not legal advice."

Evidence is in [compliance-verification.md](compliance-verification.md) and [provider-verification.md](provider-verification.md).

## 7. Ownership, model changes and running costs (C7, C8, C12)

| Topic | Before | After |
|---|---|---|
| **Ownership** | "You own the code, prompts…" (absolute) | Set by contract. Custom code, prompts, test sets, configurations and documentation are normally assigned. Reusable components are licensed. Open source keeps its licences. Models stay with providers. Client material stays the client's. Outputs follow the provider terms ("if any", to the extent the law allows). Copyright limit per the US Copyright Office. "Not legal advice" |
| **Model switching** | "a configuration change followed by a re-run of the test set, not a rewrite" | The model layer "contains the work of a switch but does not remove it". Structured output, tool calls, file types and limits differ, so the adapter, prompts and integrations may need changes. Regression tests are re-run, and the switch goes live only if the scores hold |
| **Retirement** | Six months (OpenAI), 60 days (Anthropic) | Kept, adding "preview models can go at much shorter notice". Sonnet 4.5 example: retired 30 November 2026, 61 days after notice |
| **Pricing** | "roughly per word"; input prices only, 7 December | A token is a piece of a word (about ¾ of a word on OpenAI, around half a word on Anthropic). Example prices dated 17 December 2026, input and output: Haiku 5.5 $0.10 / $0.50, Sonnet 5.5 $2 / $10. Batch halves prices; caching cuts repeated input |
| **Sources** | Named in the text, without a sources line | One "Sources, checked 17 December 2026" line with 15 links |

## 8. Offer and conversion (C16)

- **Audit wording aligned with the audit page:** a 30-minute call about one task. It now appears in "At a glance", the cost section, the ways-to-work table and the closing CTA. The audit covers the requirement, existing software, data, feasibility, build vs buy vs integrate, and a suggested first milestone, followed by a proposal if there is a fit. The CTA no longer promises a written answer and deliverable that the audit page does not describe.
- **New FAQ:** "What does the free audit cover for a custom AI idea?"
- **Hero stat:** "YOU OWN" → "HANDED OVER: Code, prompts, test sets and accounts, under your contract".
- **Lead form:** unchanged. It is shared, and the international phone check was committed in 2a4c12e.

## 9. Keywords (C17)

- Primary phrase added to: the meta description, two H2s ("What Custom AI Development Services Cost", "Ways to Work With Us on Custom AI Development Services"), the "What it includes" lead-in and two FAQ questions ("What do custom AI development services include?", "How much do custom AI development services cost?").
- "Custom AI development company" is used once, in the comparison subheading.
- Comparison heading: "Clickmasters" → "ClickMasters"; row "Work with ClickMasters".
- Secondary terms (RAG, generative AI, internal tools, regression testing) were added only where they describe something the page now actually covers.

## 10. FAQs (12 → 13)

**Rewritten:**
- models and model retirement (qualified switching)
- data training (API vs consumer; compliance sentence)
- ownership (contract-based)
- cost question (now "How much do custom AI development services cost?")

**Added:** what the free audit covers.

All 13 are visible on the page and in FAQPage JSON-LD.

## 11. Housekeeping

- The edit script had added a UTF-8 byte-order mark to the start of the file, which the committed file did not have. It was removed so the diff contains only content changes. `tsc` and `eslint` were re-run after that and pass.
- The header comment records this pass and where the reports are.

## 12. Text retained

8-gram comparison of string content, committed file vs final:
- **66.4%** of the original 8-word sequences survive unchanged.
- **54.6%** of the final text's 8-word sequences come from the original.

Most of the original prose was kept. The rewritten parts are the claims that were wrong or overstated, and the two removed sections.
