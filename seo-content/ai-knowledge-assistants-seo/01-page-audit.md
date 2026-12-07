# 01 — Page audit: /services/ai-knowledge-assistants (before the rewrite)

Audited 7 Dec 2026 from `content/services/ai-knowledge-assistants.ts` at commit 24da0ab (last content change 8655e7e).

## Live metadata (old)

| Field | Value | Notes |
|---|---|---|
| Title | AI Knowledge Assistants for Internal Teams \| Clickmasters | 57 chars. Misses "development services" |
| Meta | AI knowledge assistants that answer staff and customer questions from your own documents, cite the source and pass unclear cases to a person. | 142 chars. "Customer questions" blurs the line with the chatbot page |
| H1 | AI Knowledge Assistant Development Services for Businesses | OK, generic |
| Keywords | ai knowledge assistant, internal ai, knowledge management, ai search | Broad; no RAG, Copilot, Slack or Teams terms |
| Template | default ServiceTemplate | No FAQ schema flag, no OG image |

## Heading tree (old)

- H1 AI Knowledge Assistant Development Services for Businesses
  - H2 Custom AI Knowledge Assistant Solutions for Your Business
  - H2 What a Knowledge Assistant Is and Isn't
  - H2 What We Build (6)
  - H2 Keeping It Secure and Accurate
  - H2 Where Knowledge Assistants Deliver Most (6)
  - H2 Why Clickmasters (5)
  - H2 How We Build a Knowledge Assistant (4 steps)
  - H2 A Worked Example: Cutting New-Hire Ramp Time
  - H2 Frequently Asked Questions (5 one-line answers)
  - H2 CTA

## Size and links

About 1,018 body words plus 96 FAQ words. 0 in-copy internal links. The hero subheading and content were the same paragraph. The hero image was a generic illustration (`/images/ai-knowledge.png`).

## Every factual claim on the old page

| Claim | Verdict | Action |
|---|---|---|
| "save valuable working time every day" (hero stat) | Unmeasured benefit | Removed; no time-saving figure used |
| "self-hostable infrastructure so your information stays entirely within your environment" | Plausible capability, but absolute | Reworded: search and storage can run in your own cloud account; model providers' terms cited |
| "it is not guessing or generalizing" | Overclaim; RAG still hallucinates (file 06) | Replaced with the Stanford/JELS evidence and "design for checking" |
| "Where your content does not contain an answer, the assistant says so instead of fabricating one" | Design goal, not guarantee | Kept as a design control ("not documented" answer), tested in the test set |
| "so no knowledge silo is left untouched" (Google Drive, Confluence, SharePoint, Notion, Slack) | Overclaim | Replaced by per-source connectors checked in the audit |
| Worked example "Cutting New-Hire Ramp Time" | No figures; fine as illustration | Replaced by a property-management example, labelled as an illustration |
| FAQ "accurate, source-supported answers" | Overclaim | Replaced with "how accurate" FAQ giving limits |

## Problems fixed

1. No answer to "should we just use Copilot?", the main buyer question (file 04).
2. Permissions mentioned in one sentence; oversharing, the main real-world risk, not mentioned.
3. No evaluation, ownership or after-launch measures.
4. No cost drivers, fit guidance or comparison.
5. FAQs one line long; no FAQ schema.
6. No internal links.
