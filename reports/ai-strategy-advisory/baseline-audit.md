# Baseline audit: /services/ai-strategy-advisory

Date: 17 December 2026. Recorded before the first edit.

## 1. Repository and Git

| Item | Finding |
|---|---|
| Stack | Next.js 16.2.9 (App Router, Turbopack), TypeScript, Tailwind v4, npm |
| Branch at start | `improve/custom-ai-development-seo`. It carried uncommitted work on `content/services/custom-ai-development.ts` plus untracked reports for custom AI and reporting automation |
| Branch for this task | `improve/ai-strategy-advisory-seo`, created with `git checkout -b`. The uncommitted custom AI work moved with the working tree untouched. Nothing was stashed, reset or discarded |
| Page source | `content/services/ai-strategy-advisory.ts` (`template: 'pillar'`), identical to HEAD; a backup was kept outside the repository |
| Route | `app/services/[slug]/page.tsx` (shared). `/services/ai-consulting` and `/ai-strategy-development` return 308 to this URL |
| Components | `components/pillar/*` (shared). Lead form: `components/products/ProductLeadForm.tsx` (shared) |
| Related rail | `lib/internal-links.ts` ("Software We Build for This": 4 product links) |
| Diagrams | strategy-anatomy, readiness-questions, process-phases, failure-modes, og |

## 2. Live vs repository

- **HTTP status:** live returns 200. The page is in `sitemap_services.xml`, and `robots.txt` does not block it.
- **Content:** the live `<main>` text equals the repository except for the shared lead form:

| Element | Live | Repository (committed in 2a4c12e, not deployed) |
|---|---|---|
| Phone placeholder | "+1 555 000 0000" (the US-only placeholder the brief refers to) | "+1, +44 or +92 and your number" |
| Phone label | "Phone" | "Phone, with country code" |
| Phone validation | — | 7–15 digit international check, already in the repository |
| Form intro | "We reply with the steps worth automating first." | "We contact you to arrange a free 30-minute call about one process." |

- **Email:** the form uses `noValidate` and only checks that the email field is not empty. An address such as "abc" would be sent to the CRM. **To fix.**

## 3. Structure (live, 390 and 1440 px)

**Counts:** 1 H1, 22 H2s (19 body sections in the contents list), 102 H3s, 6 tables, 5 images. About 5,300 visible words.

**Duplicated in the HTML:**
- Every grid is rendered twice: a desktop table and hidden mobile cards.
- Six H3 labels repeat: Inventory, Score, Guardrails, Roadmap, First result, AI use policy.
- The phase table numbers its rows itself and its titles carry numbers too, giving "01 1. Discovery".

**Console:** 0 errors at both widths. Nothing overflows except the logo marquee.

**The process is described three times:**
1. The six steps in "What it includes", plus the strategy-anatomy diagram.
2. The "Our process" prose and the process-phases diagram.
3. The phase-gates table.

The worked example then repeats the same six labels a fourth time, which is acceptable because it applies them to a case.

**Common mistakes:** the table and the failure-modes diagram show the same three rows, word for word.

**Deliverables:** the table repeats the "What it includes" list and the "What you receive" bullet in "At a glance". It does not list a readiness or data review, a business case, or a first-project brief as deliverables, although the page describes all three elsewhere.

## 4. Strengths to keep

- **Positioning:**
  - the team that advises is the team that builds
  - a first project measured against a baseline
  - "we tell you when the answer is a rule, a setting or nothing"
- **The five-question filter and route choice,** including "Could a rule do it?" and "Does a tool you already pay for do it?".
- **Accounting-firm example,** labelled as an illustration.
- **"Questions to ask an AI consultant"**, including vendor earnings and ownership.
- **Honest evidence section:**
  - it explains that AI helps on some tasks and hurts on others
  - it refuses the "95% / 80% fail" claims
- **Honest scope:** no prices, no client names, no company statistics.
- **Supporting sections:** "Not a fit" and a balanced comparison.
- **Governance:** NIST, ISO 42001, EU AI Act Art 4, GDPR Art 35 and AI in hiring are all named, with a legal disclaimer.

## 5. Issues

| # | Issue | Brief | Severity |
|---|---|---|---|
| S1 | **Statistics outdated or imprecise:** <br>• Eurostat 2025 figure (2026 data published 15 Dec 2026) <br>• Census BTOS to May 2026 (newer cycle published 3 Dec 2026) <br>• QJE study cited with working-paper figures (14% / 34%; published: 15% / about 30%) <br>• HBS/BCG study "19 percentage points" (published: "19% less likely"), not cited to its 2026 journal version <br>• "95% of pilots" characterisation not verifiable on the primary source | §5 | High |
| S2 | No distinction between adoption, implementation and measurable value. No source on how many firms get value | §5 | Medium |
| S3 | **Legal claims to verify:** <br>• Art 4 wording after Regulation 2026/1744 <br>• NIST revision status <br>• "Many AI uses… meet that test" for DPIAs <br>• NYC LL144 details <br>• Colorado SB 26-189 date and "court challenge" | §6 | High |
| S4 | Legal duties, frameworks, voluntary practice and ClickMasters recommendations mixed in one list | §6 | Medium |
| S5 | No primary-source links next to any statistic or legal claim | §5, §6 | Medium |
| S6 | Process told three times; phase table double-numbered | §7 | Medium |
| S7 | Common-mistakes table duplicated by its diagram | §7 | Low |
| S8 | Deliverables incomplete: no readiness/data review, business case, or first-project brief | §9 | Medium |
| S9 | **Worked example:** no tangible opportunity register (route, benefit, effort, risk, baseline, metric, decision) and no full prioritisation factors (data readiness, integration, time to benefit, ownership) | §8 | Medium |
| S10 | Strategy vs implementation boundary only implied: where the engagement ends is not stated | §9 | Medium |
| S11 | **Offer naming:** "Free automation audit" on a strategy page, with no explanation of what the call covers, what to prepare, what follows, or what happens if AI is not suitable | §10 | Medium |
| S12 | Closing CTA promises to "send back… a scoped proposal" after the audit; the audit page promises a straight answer on the call, and a proposal only if there is a fit | §10 | Medium |
| S13 | Email format not validated in the shared form | §10 | Medium |
| S14 | Ways to work: the rows do not say where each engagement ends | §7 | Low |
| S15 | Brand spelled "Clickmasters" (title, hero, comparison heading and row) | §11 | Medium |
| S16 | **Metadata:** primary phrase missing from the meta description; no `og:image:alt`; Service schema has `name` only; no `dateModified` | §13 | Low |
| S17 | **FAQ:** "How do you decide which AI ideas to pursue?" repeats the scoring section almost word for word. No FAQ on the free audit | §7, §10 | Low |
| S18 | **Who-it-is-for cards:** <br>• "Operations Leads Choosing Tools" links to AI integration, not the tool question <br>• "Regulated or Sensitive Work" links only to finance | §12 | Low |

**Score script baseline:** 94/100. Failures: primary phrase not in meta; slug words. Missing supporting terms: maturity, responsible AI, prioritise, success metric, business case, DPIA, data readiness.

**Lighthouse baseline:** see [technical-seo.md](technical-seo.md).

## 6. Recommended changes (plan)

1. **Statistics:** update to verified figures with dates, populations and links. Add the adoption-vs-value distinction. Rewrite the failure-claims sentence so it relies only on what can be quoted.
2. **Governance:** rewrite in four labelled groups:
   - legal duties (where they apply)
   - frameworks
   - recommended practice
   - what we do

   Add a sources line.
3. **Process:** merge the "What it includes" steps, the process prose and diagram, and the phase table into one phase table. Its columns: what happens, what you receive, what you approve.
4. **Remove** the duplicate failure-modes diagram.
5. **Deliverables:** complete the table.
6. **"What it includes":** state the strategy vs implementation boundary.
7. **Opportunity register:** add an illustrative register to the worked example, and the eight prioritisation factors and six routes to the scoring section.
8. **Offer:** name it "Free AI Strategy Audit" consistently on this page, state what it is and what follows, and add an FAQ.
9. **Form:** add an email format check (one shared line).
10. **Fields:** brand, meta, `ogImageAlt`, `schema`, `lastReviewed`, `singleTables`.
