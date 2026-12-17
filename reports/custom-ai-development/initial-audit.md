# Initial audit: /services/custom-ai-development

Date: 17 December 2026. These findings were recorded during the inspection, before the first edit in this task.

## 1. Repository and Git state

| Item | Finding |
|---|---|
| Framework | Next.js 16.2.9 (App Router, Turbopack), TypeScript, Tailwind v4, npm |
| Branch at start | `improve/ai-reporting-automation-seo`. The owner had committed the BPA, RPA and reporting work as 2a4c12e. Two reporting reports written after that commit (`final-audit.md`, `testing-results.md`) are untracked and were left untouched |
| Branch for this task | `improve/custom-ai-development-seo`, created from 2a4c12e. Nothing reset, stashed or discarded. Nothing committed, pushed or deployed |
| Page source | `content/services/custom-ai-development.ts`, identical to HEAD at the start. A backup copy was kept outside the repository |

## 2. Files responsible for the page

| Concern | File |
|---|---|
| Route | `app/services/[slug]/page.tsx` (shared). `/custom-ai-development` redirects here (`next.config.ts`) |
| Content, metadata, FAQ | `content/services/custom-ai-development.ts` (`template: 'pillar'`) |
| Template | `components/pillar/*` (`PillarHero` with the shared lead form, `PillarProse`, `PillarTable`, `PillarCards`, `PillarToc`, `PillarMobileCta`) |
| Lead form | `components/products/ProductLeadForm.tsx` (shared). The international phone check was committed in 2a4c12e but is not deployed yet |
| Schema | `HubJsonLd`: BreadcrumbList, Service (name only), FAQPage. The optional `schema`, `lastReviewed` and `ogImageAlt` fields are not set |
| Related rail | `lib/internal-links.ts` ("Software We Build for This") |
| Diagrams | custom-ai-anatomy, build-questions, process-phases, failure-modes, og |

## 3. Live vs local

- **The live page equals the repository.** The only `<main>` difference is the shared form text, which is committed but not yet deployed:
  - live: "We reply with the steps worth automating first." and "Phone"
  - local: "…free 30-minute call about one process." and "Phone, with country code"
- **Rendering (live):**
  - HTTP 200; 0 console errors at 390 and 1440 px; no overflow except the logo marquee.
  - All 5 tables are hidden at 390 px (cards show) and visible at 1440 px (cards hidden). On screen each grid appears once; **in the HTML each appears twice**.

## 4. Structure (live)

- 1 H1, 22 H2s (19 body sections), 105 H3s, 5 tables, 5 images. About 5,300 visible words.
- **Body sections:**
  - At a glance
  - What it includes (six parts, anatomy diagram)
  - What we build (6 cards)
  - Worked example (proposal drafting)
  - Build, buy or integrate (table)
  - Five questions (diagram)
  - Testing
  - Our process (prose and diagram)
  - Phase gates (table)
  - Security, privacy and AI rules
  - Ownership, model changes and running costs
  - Measuring
  - Three common mistakes (table and diagram)
  - Cost
  - Ways to work
  - Not a fit
  - Comparison
  - Related
  - FAQ (12)
  - CTA

## 5. Strengths to keep

- **Clear positioning:** "AI applications built on your data, tested and owned by you"; custom build is "the last one, not the default"; build vs buy is checked first.
- **Real-case testing:** a test set from real cases, a pass mark agreed in advance, re-tests on every change, and corrections fed back.
- **Honest scope:** no prices, client names, statistics about the company or certifications. "Not a fit" section. Copyright limits stated.
- **Sources:** dated third-party facts with sources (file 06 of the earlier package).
- **Low overlap with related pages:**

| Page | Overlap |
|---|---|
| Agent development | 4.4% |
| Knowledge assistants | 4.2% |
| Agents and assistants hub | 4.7% |
| AI integration product | 0.9% |
| Custom AI automation software | 1.1% |
| AI-powered business software | 1.3% |
| Document intelligence | 0.8% |
| Workflow automation | 3.6% |
| Strategy | 5.7% |
| Data and integration | 4.7% |

## 6. Issues found

| # | Issue | Brief | Severity |
|---|---|---|---|
| C1 | Every grid rendered twice in the HTML (table and cards) | 8, 17 | High |
| C2 | Duplicate numbering in the phase table ("01 1. Scope") | 8 | Medium |
| C3 | Brand spelled "Clickmasters": title, hero, comparison heading and row (4) | 16 | Medium |
| C4 | Duplicate H3s: "Data" and "Running costs" (bullet labels used in two sections) | 15 | Low |
| C5 | The "Our process" prose and phase diagram repeat the phase-gates table that follows | 8 | Medium |
| C6 | "Three common mistakes" (table plus a diagram showing the same three rows) repeats build vs buy and the five questions, the testing section, and measuring/ownership. No unique content | 8 | Medium |
| C7 | **Model switching stated absolutely:** "switching is a configuration change followed by a re-run of the test set, not a rewrite"; FAQ "built to switch models without a rewrite" | 4 | High |
| C8 | **Pricing:** "charge per token, roughly per word"; input prices only, dated 7 December; no output, caching or batch context | 4 | Medium |
| C9 | **Legal:** <br>• Art 22 presented as requiring a person in the loop for every decision about people <br>• Art 50 summarised as one duty <br>• high-risk dates to verify <br>• stand-alone vs product-embedded high-risk not distinguished | 5 | High |
| C10 | **OWASP:** edition, date and categories to verify. Controls are not separated into standard practice vs project-specific | 6 | Medium |
| C11 | **Provider privacy:** API terms are stated, but consumer and API terms are not separated, and Anthropic retention is not covered. The FAQ ("generally do not train by default") is vaguer than the section | 7 | Medium |
| C12 | **Ownership absolute:** "You own the code, prompts…"; FAQ "You do." Reusable components, open-source licences, third-party services, customer materials and AI outputs are not distinguished, and the contract is not mentioned | 12 | High |
| C13 | **Worked example:** labelled only at the end. Steps do not show extraction, retrieval, AI draft vs rule validation, human review, output and monitoring as separate steps | 10 | Medium |
| C14 | **Testing:** strong, but no retrieval, tool-calling, permission or regression detail, and no note on how evaluation differs by application type. Stanford study figures to verify | 11 | Medium |
| C15 | **Positioning:** <br>• "What we build" lacks RAG applications, generative AI applications and internal tools <br>• no "which service fits" guidance (agent, knowledge assistant, document intelligence, workflow automation, integration) <br>• the difference from a simple API integration is only implied | 9, 13 | Medium |
| C16 | **Audit offer:** <br>• the closing CTA promises a written answer, first deliverable and proposal, while the audit page and form describe a 30-minute call <br>• no FAQ on what the audit covers for a custom AI idea | 14 | Medium |
| C17 | **Keywords:** <br>• primary "custom AI development services" not in the meta description or any H2 (density 0.15%) <br>• "custom AI development company", "custom AI solutions", "generative AI", "RAG" absent | 2 | Medium |
| C18 | **Metadata and schema:** <br>• no `og:image:alt` <br>• Service without `@id`, `serviceType` or `areaServed` <br>• no WebPage `dateModified` | 15 | Low |
| C19 | **Menlo Ventures statistic** (76% bought) to verify | 4 | Check |
| C20 | **Owner items from 12 December still open:** <br>• which providers are used <br>• the four engagements <br>• "10 to 500 staff" <br>• no free-tier APIs <br>• accounts in the client's name <br>• test set handed over | 16 | Owner |

**Score script baseline** (27 checks, built HTML): **88/100**. Fails:
- primary keyword in meta
- primary keyword in 2+ H2s (0)
- density 0.15%
- slug words (fixed URL; not changing)

**Search Console:** no access. No query data exists for this URL. The 15 December root-cause audit lists its overlap with `/products/general-ai-automation/custom-ai-automation-software` as "Low… Not established".

## 7. Plan

1. `singleTables`; remove manual numbers.
2. Brand, title, meta (primary keyword), `ogImageAlt`, schema, `lastReviewed`.
3. Merge the process prose into the phase table. Remove the "Three common mistakes" section after confirming its three points are covered elsewhere.
4. Rewrite model switching, pricing, ownership, legal, OWASP controls and provider terms on verified sources.
5. Worked example in 8 labelled steps.
6. Add evaluation by application type, with retrieval, tool-calling, permission and regression tests.
7. Positioning: add RAG and generative applications and internal tools to "what we build"; add a short "which service fits" routing.
8. One audit offer, plus an FAQ on what the audit covers.
9. Fix the duplicate H3 labels.

**Outside scope (report only):**
- global "Clickmasters" spelling and the nav "Consultation" label
- mobile bar wording
- "Book" with no scheduler
- form spam protection
- contrast
