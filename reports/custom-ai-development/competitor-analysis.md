# Competitor analysis: custom AI development services

Date: 17 December 2026.

**Method:**
- 12 US-index web searches.
- 7 provider pages read directly.
- **No volumes, difficulty or ranking positions** are given or estimated.
- Competitor figures are their own claims, unsourced unless stated.
- Nothing copied; short quotes are used only as evidence.

## 1. Providers read

| | Azumo | Markovate | LeewayHertz | Keyhole Software | Infinum | Itransition | Vstorm |
|---|---|---|---|---|---|---|---|
| Page read | /services/ai-solutions (the custom AI URL returned 404) | Enterprise AI Development (the custom AI URL returned 404) | /ai-development-services-company/ | /services/artificial-intelligence/ | /custom-ai-development-services/ | /ai/development | Home page |
| H1 | AI Development Services | Enterprise AI Development | AI Development Company | Enterprise AI Consulting & AI Software Engineering Services | Custom AI development services | AI software development services & solutions we build | Agentic AI Development Company |
| RAG and LLM | Detailed (retrieval vs fine-tuning, permission-aware retrieval, citations) | Not mentioned | Detailed, own platform | RAG and private LLMs on Azure and AWS | Not mentioned | Not mentioned | Retrieval with evaluation |
| Evaluation | Strongest: evaluation harness on the client's data, human-labelled set, gates in CI, regression on model swaps | Classic ML metrics only | Mentioned, no method | Code tests only | "Extensively tested" | Quality assessment, drift | Evaluations from the client's cases; one self-reported F1 figure |
| Security | SOC 2, prompt-injection defences, SSO, row-level security | General | Role-based access, audit | Role-based access | ISO (unnamed), penetration tests | ISO 9001, 27001 | Least privilege, audit logs |
| OWASP LLM list | No | No | No | No | No | No | No |
| Ownership | "Your code, your repositories, and documentation" | Not mentioned | Not mentioned | Implied | "Not vendor-locked" | Not mentioned | "Code you own" |
| Third-party licensing honesty | No | No | No | No | No | No | No |
| Pricing | **Published** ranges from $10K to $500K+, but its FAQ contradicts them | None | None | None | None | None | None |
| Proof | Named clients with self-reported figures | Testimonials with percentages, no baseline | Mostly unnamed | Logos | Named clients | Mostly unnamed | Named clients; admits some material is illustrative |
| Engagements | Project, pods, staff augmentation, dedicated team | PoC, forward-deployed engineers | Dedicated team, project | Separate page | Studio, extended team, 14-day sprint | Outsourcing, dedicated team | Three tracks, including stalled-pilot recovery |

**Not read:** Netguru, Simform, 10Clouds, STX Next, Addepto, 10Pearls, and Azumo's small-business page.

## 2. What competitors explain better

| Competitor | Strength |
|---|---|
| Azumo | RAG specifics (when to retrieve vs fine-tune, permission-aware retrieval) and evaluation gates in CI. It also publishes prices |
| Infinum | A "when custom AI is not right for you" section |
| Vstorm | Rescuing stalled pilots, and plain ownership wording |

## 3. Gaps across all seven

1. **No OWASP LLM coverage** on any page.
2. **Ownership is vague or absent.** No page separates custom code from reusable components, open-source licences, model provider terms and AI-generated outputs.
3. **No published test method.** Only Azumo and Vstorm describe evaluation on client data; no page shows how test sets are built from real cases, pass marks agreed in advance, or what changes between application types.
4. **Model independence is claimed, not explained.** No page says what actually changes when a model is swapped.
5. **Enterprise framing everywhere.** Small and mid-sized businesses are barely addressed.
6. **Unsourced percentages** are the norm.

## 4. How the ClickMasters page differentiates

| Angle | On the page after this pass |
|---|---|
| Build vs buy first | Already the route table and five questions ("custom is the last route, not the default"). Kept |
| Real-case testing | Kept, and extended: what is measured per application type (extraction, RAG, agents and tools, generated text), permission and regression tests |
| Model independence, honestly | The rewrite explains that a model layer reduces the work of switching, but prompts, tool calling, structured outputs and integrations may still need changes, and the test set decides |
| Security | OWASP list (verified edition) with controls, separated into standard practice and project-specific requirements |
| Ownership, honestly | Custom code vs reusable components vs open source vs provider services vs customer materials vs outputs, all subject to the contract |
| Small and mid-sized business focus | Kept ("roughly 10 to 500 staff", still to be confirmed by the owner) |

## 5. Not used (needs the owner)

- **Price bands:** Azumo publishes them. No price was invented.
- **Named or anonymised case results** with baseline, method and date.
- **A redacted example evaluation scorecard:** nobody publishes one. It needs real material, not a mock-up.
