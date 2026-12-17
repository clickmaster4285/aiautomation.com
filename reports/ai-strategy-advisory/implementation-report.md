# Implementation report: /services/ai-strategy-advisory

Date: 17 December 2026. Branch `improve/ai-strategy-advisory-seo`. **Not committed, pushed, merged or deployed.**

**Other reports in this folder:**
- [baseline-audit.md](baseline-audit.md)
- [keyword-research.md](keyword-research.md)
- [competitor-analysis.md](competitor-analysis.md)
- [regulatory-verification.md](regulatory-verification.md)
- [internal-linking.md](internal-linking.md)
- [technical-seo.md](technical-seo.md)

## 1. Files changed

| File | Change | Effect on other pages |
|---|---|---|
| `content/services/ai-strategy-advisory.ts` | The page content (+205 / −92 lines) | This page only |
| `content/type.ts` | New optional field `leadOffer` (+2) | None unless a page sets it |
| `components/pillar/PillarPage.tsx` | Passes `data.leadOffer` to the hero (+1) | None by default |
| `components/pillar/PillarHero.tsx` | Accepts `offer` and passes it to the form (+4 / −2) | None by default |
| `components/products/ProductLeadForm.tsx` | Optional `offer` prop (default "automation audit"); email format check on submit | **Every page with the form:** invalid emails such as "abc" are now stopped with "Please check your email address." Headings unchanged: checked on the custom AI and workflow automation pages, which still say "Get your free automation audit" |

**Not mine, left untouched:**
- `content/services/custom-ai-development.ts` (uncommitted, from the previous task)
- untracked reports for custom AI and reporting automation

**Dependencies:** none added.

## 2. Sections improved

| Section | Change |
|---|---|
| Metadata | Brand "ClickMasters". Meta now leads with "AI strategy consulting for small and mid-sized businesses". Added `ogImageAlt`, Service `serviceType` and `areaServed`, `lastReviewed`, `singleTables` |
| Hero | CTA "Book a Free AI Strategy Audit"; chip "Free AI strategy audit: a 30-minute call"; the form heading now says "Get your free AI strategy audit" |
| At a glance | Fuller deliverables list. New bullet on the free audit: a 30-minute call about one process or the AI ideas you are weighing, a straight answer including "nothing yet", and a proposal only if there is a fit |
| What it includes | The six-step list (a duplicate of the process) is replaced by **strategy vs implementation**: what each covers, where the advisory part ends (approved roadmap and first-project brief) and where implementation starts (the first project); later items by us, in-house or another partner |
| Deliverables | 6 → 9 rows. Added readiness and data review, business case per item ("an estimate to test, not a promised return"), and first-project brief. The policy row now includes risk notes. The subheading says figures are estimates with assumptions |
| Worked example | Labelled "an illustration, not a client case" at the start. The Microsoft 365 claim is hedged to "tested with the AI features in the firm's plan" |
| **Opportunity register (new)** | Five illustrative entries, each with route, benefit, effort, risk, baseline, success metric and decision. The routes span third-party AI, existing software AI, rule-based automation, software configuration, and a rejected chatbot |
| Evidence | Statistics updated and linked (section 4). Added the adoption-vs-value distinction (BCG 2026). Failure-rate sentence rewritten |
| Scoring | Eight prioritisation factors added. Six routes, from configuration to "no change". "AI is not the default answer". Value estimates are assumptions; no ROI promise |
| Process | Prose, diagram and phase table merged into one table: what happens, what you receive, what you approve. All six gates kept |
| Governance | Split into three groups: good practice we recommend, legal duties that may apply, and voluntary frameworks. Corrected and linked (section 5) |
| Measuring | Ownership reworded to "handed over to you under the terms of your contract" |
| Common mistakes | Duplicate diagram removed; table kept |
| Cost | H2 "What AI Strategy Consulting Services Cost"; audit paragraph aligned |
| Ways to work | New "Where it ends" column; new row "Later roadmap items" (implementation by the same team) |
| Not a fit, comparison | "enterprise AI transformation programme"; brand fixed |
| FAQ (12 → 13) | Scoring answer shortened. The implementation answer states where advice ends. Cost question uses "services". New: "What happens in the free AI strategy audit?" (what to prepare, what you get, what happens if AI is not suitable) |
| Closing CTA | "Book a Free AI Strategy Audit". The proposal is promised only "if there is a fit", matching the audit page |

## 3. Removed or consolidated

**Removed:**
- The "Our process" text section and the process-phases diagram, merged into the phase table.
- The failure-modes diagram, a word-for-word copy of the mistakes table.
- The six-step bullet list in "What it includes", covered by the phase table and the anatomy diagram.
- The integration link on the "Operations Leads Choosing Tools" card.
- The MIT "95%" characterisation, which could not be verified.

**Kept, though considered:**
- The anatomy diagram, as the one visual overview.
- "Questions to ask an AI consultant".
- "Measuring".
- The comparison.
- All 12 original FAQs, one of them shortened.

**Text retained:** 64% of the original 8-word sequences survive unchanged.
- That is short of the brief's "about 90%" guideline, so it is listed as a remaining issue (section 9).
- The 8-word measure counts any wording change as a loss.
- The removed and rewritten text is concentrated in four places: the duplicated process description, the statistics, the legal paragraph and the ways-to-work rows.
- The sections with no factual or duplication problems (who it is for, questions to ask, measuring, cost drivers, not a fit, comparison, most FAQs) are unchanged or nearly so.

## 4. Statistics updated

| Statistic | Before | After |
|---|---|---|
| Eurostat | 20.0% (2025) | **32.5% (2026)**; small 28.8%, large 70.8%; link to the 15 Dec 2026 release |
| US Census BTOS | 19.8% (to 3 May 2026) | **24.6%** (2–15 Nov 2026); 23.2% to 38.7% by size; link |
| ONS | ~12% → ~35% | Same, dated June 2026, link |
| Work Trend Index 2024 | 75% / 78% | Same figures; "generative AI", 31 markets, link |
| QJE support study | 14% / 34% | **15% / about 30%** (published version), link |
| HBS/BCG consultants | "19 percentage points"; 2023 | **"19% less likely"**; Organization Science 2026, link |
| BCG value | — | Added: almost half of companies generating value (2026), link |
| RAND "80%" | Characterised | Kept, attributed, link |

## 5. Legal and regulatory corrections

- **Art 4:** the deployer definition and the 2 Feb 2025 start added; "no specific level… guaranteed"; no single generic course is automatically enough.
- **Art 35:** "decided case by case". Mandatory cases named. Not every AI project needs a DPIA.
- **Added:** Art 5(1)(c), 6, 28, 22 and the UK Arts 22A–22D, with the controller's role.
- **NYC LL144:** scope and requirements given precisely.
- **Colorado SB 26-189:** court wording corrected. The lawsuit concerned the earlier law, and its effect on the new one is unresolved.
- **NIST:** the 9 Dec 2026 draft update is named as a draft; 1.0 remains current.
- **ISO 42001:2023:** certification by independent bodies is voluntary.
- **Disclaimer extended:** following the recommendations "does not by itself make AI use compliant".

## 6. Internal links

- **Added:** custom AI development, in the scoring routes.
- **Removed:** the integration link on the tools card.
- **Audit anchors:** renamed to "free AI strategy audit", still pointing to `/free-automation-audit`.
- **Checks:** 28 internal links, 0 broken; 20 anchors, 0 missing; 16 external source links added.

## 7. Form

The `+1 555 000 0000` placeholder the brief mentions is on the live site only. The repository already had the international fix from commit 2a4c12e:
- the "Phone, with country code" label
- the "+1, +44 or +92 and your number" placeholder
- the 7–15 digit check

That fix goes live with the next deploy. This task added two things:
- the email format check
- the page-specific offer name in the heading

**Form test** (puppeteer, 390 and 1440 px, every CRM request intercepted and answered locally; **no lead reached the CRM**): **24/24 PASS.**

| Case | Result |
|---|---|
| UK, US, PK and PK-local phones | Sent; "Sending…" shown and the button disabled while waiting; "Thank you" message; `generate_lead` pushed |
| Letters, 5 digits, 16 digits | Blocked with the phone error |
| Empty name, empty email | Blocked with the required-fields error |
| "abc", "a@b" | Blocked with "Please check your email address." |
| CRM returns 500 | "Something went wrong…" shown; no `generate_lead` |

**Not tested:** real delivery into the CRM (deliberately not done).

## 8. Tests executed

| Test | Result |
|---|---|
| `npm run build` equivalent (`next build`, IPv4 first) | Pass: 387/387 pages, no warnings. Run twice; the second run followed the last content edit |
| `tsc --noEmit` | Pass |
| `eslint` on the 5 changed files | Pass |
| Automated tests | **None exist:** `package.json` has no test script |
| Routes | Page 200; both old URLs 308; audit page, related services and guides 200 |
| Links | 28 internal, 0 bad; 20 anchors, 0 missing |
| Metadata, canonical, JSON-LD | Correct: Service with `@id`, WebPage `dateModified`, 13/13 FAQs visible, no duplicate ids |
| Rendering | 390 and 1440 px: 0 console errors, no overflow |
| Form | 24/24 |
| Lighthouse | Local mobile 59 / 66, desktop 85; SEO 100; CLS 0 (see [technical-seo.md](technical-seo.md)) |
| Other pages | Form heading default confirmed on 2 other pages. The full build passed. No other page was visually checked |
| Unrelated files | `git status`: only the files above changed, plus the previous task's uncommitted file |

## 9. Remaining issues

1. **Length:** visible words went from 5,288 to 6,862 (+30%). The additions are the brief's required items:
   - the opportunity register (about 450 words)
   - deliverables
   - legal detail
   - prioritisation factors
   - the audit FAQ

   If a trim is wanted, review "Measuring it" and "Common mistakes" first; both overlap the scoring and process sections.
2. **Retention:** 64% of 8-word sequences are unchanged, below the "about 90%" guideline (see section 3).
3. **Opportunity register on desktop:** a tall single column of cards, because 8-column grids stay as cards.
4. **Free audit page:** still says "one workflow" and "automation audit". This page explains that the AI strategy audit is booked through it. A dedicated landing page is an owner decision.
5. **Mobile sticky bar:** the shared bar still says "Free 30-minute audit of one workflow". Not changed (shared component).
6. **Site-wide FAQPage markup:** gives no Google rich result since 7 May 2026. Owner decision.
7. **Site-wide items:** brand spelling, contrast and third-party script cost.

## 10. Needs human or legal review

- **Legal wording:** Art 4 and Art 35, before sector-specific use.
- **Colorado:** the status of the case before 1 Jan 2027.
- **ISO 42001:** catalogue details (iso.org could not be fetched).
- **NIST:** the draft's unusual title; the page cites only the number.
- **Owner facts the page states as practice:**
  - roughly 10 to 500 staff
  - no resale of AI tools, and no referral fees (the FAQ promises disclosure)
  - the five engagements and the new "Later roadmap items" row
  - documents, configurations and accounts handed over
  - the first project inside the engagement
- **Evidence:** a redacted real roadmap or register, real AI-strategy project experience, and a named person responsible for technical recommendations. None was available, and none was invented.
- **Prices:** two small-business competitors publish ranges. Whether to publish is an owner decision.

## 11. Score

**Editorial and on-page score.**

**Method:** judgement out of 10 per category, backed by the evidence above. The overall score is the mean of the ten categories, times 10. It is separate from technical and performance scores, and it is not a Google ranking prediction.

**On the brief's 86/100:** my baseline under this rubric is 77, lower than the brief's preliminary assessment. It weights accuracy and repetition, where the page had verifiable problems.

| Category | Initial | Final | Evidence |
|---|---|---|---|
| Accuracy and freshness | 7.0 | 9.0 | 18 claims checked (9 legal, 9 statistical); 12 corrected, updated or added; every statistic dated and linked |
| On-page SEO | 9.0 | 9.5 | Score script 94 → 97 (only the fixed slug fails); meta, brand, og alt, schema |
| Search intent | 8.5 | 9.0 | Commercial intent kept; informational terms left to the guides and linked |
| Keyword coverage | 8.0 | 8.5 | Supporting terms 23 → 27 of 30; no stuffing (density 0.48%) |
| Differentiation | 8.5 | 9.0 | Opportunity register, eight factors, "no change" as an outcome. None of the 7 competitors publishes these |
| Trust (E-E-A-T) | 6.0 | 6.5 | Sources and honest scope. Still capped: no real project evidence or named expert |
| Structure and repetition | 7.0 | 8.5 | The process is now told once (it was told three times); duplicate diagram removed; 0 duplicate headings |
| Commercial clarity | 7.5 | 9.0 | 9 named deliverables; strategy vs implementation boundary; "where it ends" per engagement |
| Conversion | 7.0 | 8.5 | One offer name; what to prepare, what follows, and what if AI is unsuitable; email check; form 24/24 |
| Internal linking | 8.5 | 8.5 | Accurate destinations; one misdirected link removed |
| **Overall** | **7.7 (77/100)** | **8.7 (86.5/100)** | Mean of the ten categories |

**Technical and performance**, reported separately:
- Lighthouse SEO 100, CLS 0.
- Mobile performance 59–66 locally, limited by shared scripts.
