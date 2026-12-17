# Compliance and security verification: custom AI development page

Date checked: 17 December 2026.

**Sources:** official texts only.
- EU law: EUR-Lex could not be read by script (HTTP 202 bot challenge; empty responses). The research used the signed texts on data.consilium.europa.eu, which carry the Official Journal wording: PE-CONS 24/24 (AI Act) and PE-CONS 30/1/26 REV 1 (Digital Omnibus on AI). The Official Journal reference (OJ L 2026/1744, 24.7.2026) was taken from the EFTA EEA-Lex record. The page still links to EUR-Lex, the official home of both texts.
- UK law: legislation.gov.uk.
- OWASP: genai.owasp.org.

The page says "We are not lawyers, we do not certify compliance, and this is not legal advice." That disclaimer is kept and placed after the rules list.

## 1. Claims checked

| # | Claim on the page (before) | Verdict | Evidence | Action |
|---|---|---|---|---|
| L1 | "GDPR, Article 22: … so decisions about people keep a person in the loop" | **Overstated.** Article 22 is not a general duty to have human review | Art 22(1) covers decisions "based solely on automated processing… which produces legal effects… or similarly significantly affects" a person. Art 22(2) allows such decisions under a contract, a law or explicit consent. Art 22(3) then requires the right to obtain human intervention, express a view and contest | **Rewritten:** the right, its exceptions and the safeguards. "Not every AI-assisted decision falls under these rules." Human review is described as ClickMasters' design choice where a decision significantly affects a person |
| L2 | (Missing) UK position | **Gap** | The Data (Use and Access) Act 2025, s.80, replaces UK GDPR Art 22 with Arts 22A–22D. Brought into force on 5 February 2026 by SI 2026/82, reg 2 | **Added**, one sentence |
| L3 | "GDPR Article 25: data protection by design and by default" | **Correct, incomplete** | Art 25 places the duty on the **controller** | **Added:** the client, as controller, carries the duty; ClickMasters designs to support it |
| L4 | "EU AI Act, Article 50: since 2 August 2026, people must be told when they are interacting with an AI system, unless it is obvious" | **Correct date, incomplete duties** | Art 113: Art 50 applies from 2 August 2026. Art 50(1): providers design direct-interaction systems so people are informed. Art 50(2): providers of generative systems mark outputs in a machine-readable format. Art 50(4): deployers disclose deepfakes, and AI-generated text published to inform the public on matters of public interest, unless it has had human review and a person holds editorial responsibility. The Omnibus transition for 50(2) on systems placed on the market before 2 August 2026 ended on 2 December 2026 | **Rewritten:** provider duties (design, marking) separated from deployer duties (deepfakes, public-interest text and the editorial exception) |
| L5 | "provider" includes a business that has a system developed and puts it into service under its own name | **Correct** | Art 3(3) | Kept, citing Art 3(3). "May make you the provider rather than only a deployer" |
| L6 | "High-risk obligations now apply from 2 December 2027 for most stand-alone systems, after the July 2026 amendment" | **Correct, incomplete** | Regulation (EU) 2026/1744 of 8 July 2026 (OJ 24 July 2026, in force 27 July 2026): Annex III stand-alone high-risk systems from 2 December 2027; AI in products under Annex I harmonisation law from 2 August 2028. Systems already used by public authorities have until 2 August 2030 (not relevant to this audience; not added) | **Rewritten:** names the regulation and both dates, distinguishing stand-alone (Annex III, for example recruitment or credit scoring) from product-embedded (Annex I) systems. "Most business applications are not high-risk, but the classification is checked in the scope" |
| L7 | "OWASP Top 10 for LLM Applications 2026, published 3 August 2026" | **Date ambiguous** | The OWASP resource page is dated 3 August 2026; the project announced the list on 2 September 2026 | **Reworded:** "released in August 2026" |
| L8 | OWASP list "including prompt injection, sensitive information disclosure, excessive agency, unbounded consumption and improper output handling" | **Correct, partial** | 2026 list: LLM01 Prompt Injection; LLM02 Sensitive Information Disclosure; LLM03 Excessive Agency; LLM04 Supply Chain; LLM05 Data and Model Poisoning; LLM06 Unbounded Consumption; LLM07 Misinformation; LLM08 Hidden Context Exposure (replaces System Prompt Leakage); LLM09 Vector and Embedding Weaknesses; LLM10 Improper Output Handling | **Rewritten:** all ten named with their numbers |
| L9 | Controls presented as one list | **Gap** (brief §6) | — | **Split:** five standard controls on every build (least access; validated inputs and outputs; tool allowlist; logs and limits; secrets and accounts), then project-specific controls agreed per project (separation between clients or departments, penetration testing, data residency, sector approval steps) |
| L10 | "Your sector rules … We are not lawyers…" | **Kept** | — | Strengthened: "we do not certify compliance, and this is not legal advice" |

## 2. Mapping of standard controls to OWASP 2026

The page does not claim full coverage. This mapping is for the owner's reference only.

| Standard control on the page | OWASP 2026 risks it addresses |
|---|---|
| Least access (data and permissions) | LLM02, LLM09 |
| Inputs and outputs validated; output treated as untrusted | LLM01, LLM05, LLM10 |
| Tools on an allowlist; actions wait for a person | LLM03 |
| Logs, rate and usage limits | LLM06 |
| Secrets in secure configuration; business accounts | LLM02, LLM08 |
| Test set and failure cases (Testing section) | LLM07 |
| Project-specific: supply-chain review, penetration tests | LLM04 and wider |

## 3. Provider privacy: consistency between section and FAQ

Full evidence is in [provider-verification.md](provider-verification.md). This report checks only that the page does not contradict itself.

| Topic | Security section | FAQ "Will our data be used to train AI models?" | Consistent? |
|---|---|---|---|
| API training | OpenAI: not used unless opt-in. Anthropic: "may not train". Gemini paid: not used to improve products; free tier not used for business data | "The OpenAI, Anthropic and paid Google Gemini APIs say they do not train on API data by default" | Yes |
| Retention | OpenAI up to 30 days; Anthropic within 30 days with exceptions; Gemini paid logged for a limited period | "may keep it for a limited period, often up to 30 days, for abuse monitoring" | Yes |
| Zero data retention | OpenAI with approval; Anthropic via sales, not every feature or model | "zero-retention options need the provider's approval" | Yes |
| Consumer apps | Separate terms; may train unless you opt out | Same distinction, same wording | Yes |
| Compliance | "A business API does not by itself make an application compliant" | Same sentence | Yes |

The previous FAQ wording ("generally do not train by default") was vaguer than the section. It now matches it.

## 4. Things not claimed (deliberately)

- No statement that ClickMasters is GDPR, SOC 2 or ISO certified, or that it signs a DPA. Whether a DPA is offered is an **owner item**.
- No promise of zero data retention. It is the provider's decision and is not available for every model.
- No statement that a system is or is not high-risk; classification is part of the scope.
- No promise of EU data residency.

## 5. Owner items

1. Is a data processing agreement offered, and on whose template?
2. Which providers are actually used? The page lists terms for OpenAI, Anthropic and Google as examples.
3. Has any project needed penetration testing or data residency? If not, those remain listed as options, which is accurate.
4. Ask a lawyer to review the Art 22 and Art 50 wording before any sector-specific marketing (health, finance, legal).
