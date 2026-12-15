# SEO research package: /blog/ai-readiness-assessment-checklist

- **Draft:** `content/blog/ai-readiness-assessment-checklist.ts` (finished, **unpublished**: not in `content/blog/index.ts`; no images; no figure script)
- **Primary keyword:** "AI readiness assessment" (confirmed below)
- **Supports:** `/services/ai-strategy-advisory` (`content/services/ai-strategy-advisory.ts`), the commercial owner of "AI strategy consulting"
- **Package recreated:** 15 Dec 2026. The draft's header points to a README "(12 Dec 2026)" that never existed. This file replaces it. Update the header date when the draft is next edited.
- **Fact check:** [fact-check-2026-12-15.md](fact-check-2026-12-15.md)
- **Limits:** keyword data comes from WebSearch, which is US-only and is **not** Google ranking. **Search volume, CPC and keyword difficulty: Not available** (no keyword tool was connected, and nothing is estimated).

---

## 1. Verdict

**Not publishable yet. Publishable after the fixes below.** The content is strong. It scores each process separately, asks for evidence before a 2, uses gates, and works one example through in full, which most ranking pages don't do. Of 17 third-party claims, 14 are Supported, 2 are Partly and 1 Could not open; none is false. What blocks publishing: the ISO claim could not be verified, passages duplicate the service page, the service page still targets the same keyword, and the post has no images and is not registered.

### Required fixes by severity

**High (4): fix before publishing**
1. **ISO/IEC 42001 (could not open, 403/Cloudflare).** Remove the sentence and its `sources` entry, or verify it by hand in a browser with a verbatim quote.
2. **Near-duplicate text with /services/ai-strategy-advisory.** Rewrite these in the blog:
   - "Governance for a business of this size does not need a committee. It needs a short AI use policy…" is almost word-for-word the service page's "Governance for a small business does not need a committee. It needs a short policy…".
   - The ISO "most small businesses will not seek certification, but its structure is a useful checklist" sentence matches the service page.
   - The EU Art. 4 and GDPR Art. 35 sentences follow the service page closely ("applies to businesses that use AI, not only to those that build it", "processing that uses new technologies and is likely to result in a high risk…").
   - The Fenwick worked example repeats the service page's accounting-firm storyline: staff paste customer emails into a free chat tool, extraction goes first, and "current hours per month-end" is the baseline. Change Fenwick's baseline and its shadow-AI detail.
3. **Keyword ownership is not wired.** The draft header says "the service page links here instead of targeting it", but:
   - `content/services/ai-strategy-advisory.ts` still lists `ai readiness assessment` in `keywords` and has the FAQ "What is an AI readiness assessment?", which answers almost word-for-word like the blog's FAQ 1 and opening section.
   - `content/solution-index.ts` (SERVICE_PAGES, ai-strategy-advisory) lists `'ai readiness assessment'` and the same FAQ.
   - Nothing on the site links to `/blog/ai-readiness-assessment-checklist`.

   On publish: remove the keyword from the service page and from solution-index; shorten the service FAQ and end it with a body-copy link (not a FAQ link) to the blog, or move the link into the "How We Decide Which AI Ideas Are Worth Doing" section; add the post to `lib/link-graph.ts` / `internal-links.ts` per the link strategy.
4. **Publishing blockers:**
   - The post is not registered in `content/blog/index.ts`.
   - `public/images/blog/ai-readiness-assessment-checklist/` doesn't exist. All 3 images are missing: 2 figures plus the OG image, 9 files in total (section 7).
   - `scripts/content-images/pages/blog-ai-readiness-assessment-checklist.mjs` doesn't exist.
   - Set `datePublished`/`dateModified` to the real publish date.

**Medium (9)**
5. **NIST update not mentioned.** NIST released a draft "SI RMF 2.0" update on 9 Dec 2026, open for comment until 8 Feb 2027. Say AI RMF 1.0 is the published version and that an update is in draft (fact check A1).
6. **NIST "start with the MAP function" quote is cut.** It omits "After instituting the outcomes in GOVERN". Use the corrected sentence and the "initial go/no-go decision" quote (A3).
7. **NIST "viable non-AI alternative" quote is used out of context.** It comes from MANAGE 2.1 (risk reduction), not a check before building. Reword (A7).
8. **GDPR/UK GDPR Art. 35 has no entry in `sources`.** Add legislation.gov.uk (A13).
9. **US audience fit.** Every legal or regulatory reference is UK or EU (UK Playbook, ONS, EU AI Act, GDPR) on a US-focused site.
   - Add the EU AI Act scope sentence (A11), so US readers know when Art. 4 applies to them.
   - Consider one US governance pointer that has already been verified elsewhere on the site, such as the NYC Local Law 144 and Colorado notes on the service page. Re-verify before reusing.
10. **Unsourced generalisations (fact check section C).** "Most AI money is lost…", "where most AI ideas stall", "Most businesses find…", "That is a normal result", "Informal use … is common", "Many business software licences now include AI features". Soften or source each one.
11. **"AI adoption readiness" is in `keywords` but appears 0 times in the body.** Use it once naturally (for example in the People section) or drop it from `keywords`.
12. **`sources[].checked` dates (2026-12-12).** Update them on re-verification.
13. **The header comment cites a README dated 12 Dec that never existed.** Point it to this package (15 Dec 2026).

**Low (5)**
14. The UK AI Playbook is written for the public sector. Say so once.
15. ONS precision: "among businesses that report barriers" (A9).
16. "Many AI uses involving customer or staff data meet that test" should be "may meet that test".
17. FAQ "can be done in a few working sessions" reads like a duration. It's acceptable because it's about doing it yourself, but "does not need a large project" is safer.
18. "These bands are the working thresholds we use": confirm with the owner that this describes Clickmasters' method, or make it neutral.

### Checks that passed
- **Clickmasters claims:** no prices, durations, statistics, client names or results. The service description in the conclusion matches the service page. Fenwick is labelled fictional.
- **Arithmetic in the worked example:** 9+8+8+6+8=39; 8+6+6+5+4=29; 7+3+5+4+7=26. Bands and gates are applied consistently: Q22 scored 1 is not a gate failure; Q7 scored 0 is blocked; the governance area at 4 is "4 or less".
- **Links in FAQs:** none (rule met).
- **Keyword stuffing:** none. In the body, "AI readiness assessment" appears 13 times in about 3,300 words of copy (excluding the header and meta), and each secondary phrase appears once. It reads naturally.
- **Generic filler:** little. The intro and conclusion are tight. The data, gate and evidence material is specific.
- **Internal links:** all 10 targets exist (see section 6).

---

## 2. Overlap with the service page and the rest of the site

### 2a. Blog vs `/services/ai-strategy-advisory`

| Topic | Service page | Blog draft | Risk |
|---|---|---|---|
| "What is an AI readiness assessment?" | FAQ, same definition (frequency, data reachable, systems connect, staff/policies, what could go wrong; "process by process rather than a single company-wide score") | Opening section and FAQ 1, same definition | **High.** Same question and answer on both pages. The service page should cut it down and link |
| Keyword `ai readiness assessment` | In `keywords`, and in solution-index | Primary keyword | **High.** Remove from the service page |
| Five questions for each idea (rare/low value, rule or owned feature, data, harm, tool you already pay for) | "How We Decide…" figure and FAQ | Q2/Q13 (volume), Q5 (non-AI route), Q6-7 (data), Q14/Q23 (harm), "check what you already pay for" | Medium. The blog goes deeper (25 questions, scoring), so it's fine once the wording differs |
| Governance: "does not need a committee", short policy, approved tools, register | Governance section | Security section, Q21, Q25 | **High (wording).** Near-identical sentences |
| NIST / ISO 42001 / EU Art. 4 / GDPR Art. 35 | Governance bullets | Same four references, similar wording | **High (wording)** |
| Worked example | 40-person accounting firm: free chat tool use found; extraction first; "hours per month-end" baseline; stop rule | 60-person distributor: staff paste emails into a free chat tool; invoice extraction first; "current hours per month-end" baseline | Medium. Change the storyline details |
| Mistakes: tool first, pilots with no measure, ignoring people/policy | Failure-modes grid | Intro paragraph (licences first, unreachable data, chatbot with no checker) | Low |
| "baseline, a target and a stop rule" | Several times | Several times | Low (shared method language) |
| Audience "roughly 10 to 500 staff, without an in-house AI team" | At a glance | Intro | Low (same phrase, acceptable) |
| AI use policy | FAQ "Do we need an AI use policy?" and keyword `ai use policy` | Q21 and roadmap "one policy" | Low. Leave the policy keyword with the service page |

### 2b. Other site content (grep of `content/` for readiness, AI readiness, maturity, data readiness, AI use policy, acceptable use)

| URL / file | What matches | Overlap |
|---|---|---|
| `/solutions/ai-workflow-automation` (`content/Solutions/ai-workflow-automation.ts`), "Is a Workflow Ready for AI? Five Questions" | Format, harm, past examples, personal data | Medium (same feasibility idea for one workflow). Different keyword. Could link to the blog |
| `/products/general-ai-automation` | "Five Questions for Choosing the First Process to Automate", "The AI Already Included in Your Software", "Staff Use of AI: Policy, Training and Data"; keywords "where to start with AI automation", "AI use policy for staff" | Medium (topic) / low (keyword). Don't target "where to start with AI automation" in the blog |
| `/blog/processes-suitable-for-rpa` | RPA feasibility scoring (UiPath Automation Hub) | Low. Different keyword (RPA); the blog header already excludes it |
| `/blog/ai-agent-evaluation-checklist` | Keyword "ai agent production readiness checklist" | Low. Pre-launch testing; the blog links to it at Q15 |
| `/blog/workflow-automation-roi`, `/blog/how-to-automate-a-business-process` | Baseline and ROI; process mapping | Low. The blog links to both and doesn't re-target them |
| `/products/ai-customer-support/ai-customer-support-software` | "support AI readiness" | None (narrow, support-specific) |
| `/products/ai-marketing-automation/ai-marketing-automation-software` | "AI Readiness" feature card | None |
| `/services/ai-knowledge-assistants`, `/services/ai-agents-and-assistants` | Figure name `readiness-questions`; "content readiness" bullet | None |
| `content/Industries/professional-services.ts` | "Maturity Benchmark" (SPI Research) | None |
| `content/solution-index.ts` | Service keywords include 'ai readiness assessment'; FAQ list | **High** (see fix 3) |

---

## 3. Keyword research (WebSearch, US; not Google ranking)

**Volume / CPC / difficulty: Not available for every term.**

### 3a. Queries run (18)
1. AI readiness assessment
2. AI readiness checklist for business
3. AI readiness assessment questions
4. AI readiness framework
5. AI maturity model vs AI readiness assessment
6. AI data readiness assessment
7. AI readiness assessment for small business
8. how to assess AI readiness in an organization
9. AI readiness assessment template scoring
10. Cisco AI Readiness Index 2026
11. is my business ready for AI
12. AI implementation readiness checklist
13. AI adoption readiness
14. Microsoft AI readiness assessment
15. AI maturity assessment
16. preparing your business for AI adoption steps
17. AI readiness assessment government guidance NIST
18. AI readiness assessment consulting services

### 3b. Primary keyword decision
**Keep "AI readiness assessment" as primary.** It is the head term, and every variant (checklist, questions, framework, template, small business) returns mainly the same kind of page: an informational guide or self-assessment with dimensions and scoring. The SERP mixes intents (guides and checklists, vendor self-assessment tools, consultancy service pages), and a guide with a usable checklist fits the largest share.
- "AI readiness checklist" is the strongest secondary. Many ranking titles say "checklist", and the draft's slug and H1 already use it.
- "AI readiness framework" and "AI maturity assessment" lean enterprise or analyst (Gartner, MITRE, SEI, ITU). Use them as supporting terms only.
- "AI readiness assessment services/consulting" is commercial. Leave it to /services/ai-strategy-advisory, which has to drop the informational head term (fix 3).

### 3c. Question forms seen in results
- What is an AI readiness assessment? *(covered)*
- How do you assess AI readiness in an organisation? *(covered)*
- Is my business ready for AI? *(partly covered. Could be an H2 or FAQ wording)*
- What questions should an AI readiness assessment ask? *(covered)*
- AI readiness vs AI maturity: what's the difference? *(covered)*
- How do you score an AI readiness assessment? *(covered)*
- What are the pillars or dimensions of AI readiness? *(covered implicitly. Five areas plus eight topics)*
- Does a small business need an AI readiness assessment? *(covered, FAQ)*
- How long does an AI readiness assessment take? *(covered without durations, correctly)*
- Is data ready for AI / what is AI-ready data? *(covered)*

### 3d. Related searches and entities
AI readiness checklist; AI readiness framework; AI readiness index (Cisco); AI maturity model / assessment (Gartner, MITRE, CMU SEI); AI readiness assessment template; AI readiness survey / quiz; AI readiness assessment for small business / SMB; AI data readiness / AI-ready data; AI adoption readiness; AI implementation readiness; AI readiness wizard (Microsoft); AI readiness assessment services; generative AI readiness; AI governance checklist; AI use policy.

---

## 4. SERP and competitors

### 4a. Page types by query (6 queries)

| Query | Page types seen in results |
|---|---|
| AI readiness assessment | Vendor tools (Microsoft Wizard, Cisco), consultancy service pages (PwC, Eide Bailly, N-iX), long-form guides (Netguru, Epicflow, Kissflow, Atlan), academic (Wharton, Taylor & Francis), public-sector PDF (PHF) |
| AI readiness checklist for business | SMB checklists (AWS, Acumatica, Domo), gated PDFs (8th Light), guides (Lucid, Svitla), trade press (MarTech, ERP Today) |
| AI readiness assessment questions | Survey templates and forms (SurveyMonkey, Tally, Jotform, Korn Ferry), quizzes (Insight Global), guides (Leland, Epicflow) |
| AI readiness framework | Standards and government (ITU, US CDAO "Pathway to AI Readiness"), analysts (Forrester, Gartner), consultancies (Deloitte), vendor blogs |
| AI readiness assessment for small business | Free quizzes (Jotform, Tally, Bridgeview, Hello Alice, ibl.ai), AWS SMB checklist, Acumatica |
| AI maturity model vs AI readiness assessment | Vendor explainers (Exadel, Kissflow, G2), maturity models (Gartner, MITRE, CMU SEI), arXiv paper |

Takeaways:
- Few results come from government or standards bodies (ITU, CDAO, DOT ITS).
- No ranking page is clearly aimed at a US SMB owner with per-process scoring.
- Many results are lead-generation quizzes.

### 4b. Competitor table (7 pages read in full via WebFetch; ai.gov.au returned 403 and Microsoft's SMB page timed out, so neither is used)

| Competitor URL | Main topic | Strengths | Missing information | Opportunity |
|---|---|---|---|---|
| https://aws.amazon.com/smart-business/resources-for-smb/ai-readiness-checklist/ (1 Sep 2025) | 5-step SMB readiness checklist and 4 readiness stages | SMB focus; five short quick-win scenarios; HIPAA note; "define one business outcome" | No scoring; not per process; no gates; pushes AWS services; legal coverage thin | Vendor-neutral, scored, per-process version for SMBs |
| https://www.epicflow.com/blog/ai-readiness-assessment/ (upd. 11 Nov 2026) | 8 dimensions × 4 questions (32), 0-4 scoring, 5 critical gates, worked example, 90-day plan | Closest competitor: use-case scoring, gates that override the score, "UNKNOWN" counted as 0, NIST/OWASP/EU crosswalk, honest "not a validated benchmark" disclaimer | About 48-minute read; aimed at engineering and enterprise; no SMB sizing; the example fails 3 gates (no clean "go" case); promotes its product | Shorter, SMB-sized; evidence column per question; three-process example with go / fix / blocked results |
| https://www.netguru.com/blog/ai-readiness-assessment-guide (upd. 27 Nov 2026) | 6 pillars, 1-5 scores, 5 maturity stages, EU AI Act section, cost and timeline | EU AI Act risk tiers; generative-AI extra questions; data sub-scores (lineage, freshness, access); "data islands cap the score at 2" | No worked example; no numeric bands; only 7 questions; no template; cost figures unsourced | Full question set with bands and a worked example |
| https://www.cisco.com/c/m/en_us/solutions/ai/readiness-index/methodology.html | Cisco AI Readiness Index method: 6 pillars, 49 indicators, 4 tiers | Brand authority; clear tiers (Pacesetters ≥86, Chasers 61-85, Followers 31-60, Laggards 0-30); Culture pillar | Enterprise benchmark, not a usable checklist; sample size not shown on the page | Mention it as the best-known index and explain why SMBs need a per-process tool. Verify any figure first |
| https://adoption.microsoft.com/en-us/ai-readiness-wizard/ | 10-question self-assessment over 5 "drivers of AI value" | Interactive; instant score and next focus area; Microsoft brand | Shallow (2 questions per area); no evidence rule; no gates; no data-access depth | Position the blog as the evidence-based next step after a quick quiz |
| https://svitla.com/blog/ai-readiness-checklist/ (3 Nov 2025) | 40-item checklist across 8 pillars, 0-2 scoring, 4 bands, KPIs | Same 0-2 scale as the draft; model/agent lifecycle and KPI layers; cites ISO 42001, NIST, EU AI Act | Bands don't add up (40 items = 80 points, but bands stop at "50+"); no worked example; no gates; quotes the "95% no ROI" figure | Consistent arithmetic, gates and a worked example |
| https://lucid.co/blog/ai-readiness-assessment-checklist (upd. 9 Oct 2026) | 4-step walkthrough plus 21-prompt checklist (process, technology, data, people) | Strong on process documentation; vivid agent failure scenarios; downloadable PDF | No scoring; no standards; checklist content gated; self-promoting survey statistics | Open, ungated, scored checklist; process-mapping question (Q11) already covered |

### 4c. Gaps: what competitors cover that the draft does **not**
1. **Downloadable or printable scorecard or template** (Lucid PDF, Mastt Excel, SurveyMonkey/Jotform). This is the biggest format gap for a "checklist" query. Consider a printable table or CSV of the 25 questions (no gating).
2. **Generative-AI and agent-specific readiness** (Epicflow gates "bounded actions and approval" and "safe recovery"; Netguru's extra gen-AI questions; Svitla's model/agent lifecycle). The draft has no question on limiting what an AI system may do on its own, on rollback or recovery, or on prompt-injection exposure. One added question or sentence would close this, and the agent evaluation post can be linked.
3. **Named maturity models and indexes** (Cisco AI Readiness Index, Microsoft AI Readiness Wizard, Gartner, MITRE). The draft explains readiness vs maturity but names none. One sentence naming 1-2, after verification, adds context and entity coverage.
4. **US regulatory context.** Competitors mention HIPAA (AWS) and US frameworks. The draft's legal examples are all UK or EU (fix 9).
5. **Culture and leadership sponsorship as its own dimension** (Cisco "Culture", Microsoft "organization and culture", Prosci). The draft covers people, but not leadership backing beyond "named owner".
6. **Self-scoring bias.** Several sources note that self-scored results run high. The draft's evidence rule addresses this implicitly; one explicit sentence would make the point.
7. **Post-launch KPIs** (Svitla). Partly covered by the ROI-guide link. Acceptable as is.
8. **How "unknown" answers are handled** (Epicflow). The draft gives "0: no, or nobody knows", which covers it. Fine.

### 4d. What the draft covers that competitors miss
1. **Scores each process separately, with a three-process worked example** that ends go / fix-then-pilot / blocked. Only Epicflow has a worked example, and its example blocks everything.
2. **An "evidence for a 2" column on every question.** No competitor ties each score to named evidence.
3. **Four gates that override the total.** Only Epicflow has gates.
4. **"Check a non-AI route or a feature you already pay for" (Q5)**, which nearly every competitor skips.
5. **The halve-the-saving test** (Q3) and a value check linked to the ROI guide.
6. **"One pilot, one fix, one policy" roadmap output**, rather than a maturity label.
7. **Bands that add up** (50 points, 25/37/38), stated honestly as "not an industry benchmark". Svitla's don't add up.
8. **Vendor-neutral and SMB-sized** (10-500 staff), where AWS, Microsoft and Lucid promote their own products.
9. **Verbatim primary-source quotes** (NIST, UK Playbook, EU AI Act, ONS), where competitors mostly cite vendor surveys.

---

## 5. Duplicate check

| Proposed topic | Existing similar URL | Primary keyword overlap | Search intent overlap | Decision |
|---|---|---|---|---|
| AI readiness assessment checklist (this post) | /services/ai-strategy-advisory | **Yes.** The service page lists "ai readiness assessment" and has the same FAQ | Partial. Service = commercial (hire a consultant); blog = informational (do it yourself) | **Publish the blog as owner of the informational term.** Remove the keyword from the service page and solution-index, cut the service FAQ down, link the service page to the blog, and rewrite the duplicated passages (fix 2-3) |
| AI readiness assessment checklist | /solutions/ai-workflow-automation ("Is a Workflow Ready for AI? Five Questions") | No | Low. Single workflow, AI vs rules | Keep both; add a link from the solution section to the blog |
| AI readiness assessment checklist | /products/general-ai-automation ("Five Questions for Choosing the First Process", "Staff Use of AI: Policy, Training and Data") | No ("where to start with AI automation", "AI use policy for staff" stay there) | Low-medium | Keep both; the blog must not target "where to start with AI automation" |
| AI readiness assessment checklist | /blog/processes-suitable-for-rpa | No (RPA feasibility) | Low | Keep; already excluded in the header |
| AI readiness assessment checklist | /blog/ai-agent-evaluation-checklist | No ("production readiness" = pre-launch testing) | Low | Keep; the blog links to it at Q15 |
| AI readiness assessment checklist | /blog/workflow-automation-roi, /blog/how-to-automate-a-business-process | No | Low | Keep; the blog links to both without re-targeting |
| AI data readiness assessment (secondary) | None | No | n/a | Keep as a secondary term in the data section only |
| AI use policy (mentioned) | /services/ai-strategy-advisory; /products/general-ai-automation | Service owns "ai use policy" | Medium | Don't add "AI use policy" to the blog's keywords. Mention only |

---

## 6. Internal links in the draft (all checked against `content/` and `app/`)

| Link | Exists? | Evidence |
|---|---|---|
| /blog/workflow-automation-roi (×2) | Yes | `content/blog/workflow-automation-roi.ts`, registered in index.ts |
| /blog/how-to-automate-a-business-process | Yes | registered |
| /blog/ai-agent-evaluation-checklist | Yes | registered |
| /services/business-process-automation | Yes | slug in `content/services/business-process-automation.ts` |
| /services/robotic-process-automation | Yes | slug present |
| /services/ai-workflow-automation | Yes | slug present (in two files: `ai-workflow-automation.ts` and `ai-workflow-automation-service.ts`. Check which one the route resolves; this is not a problem for the blog) |
| /services/ai-agent-development | Yes | slug present |
| /services/custom-ai-development | Yes | slug present |
| /services/ai-strategy-advisory | Yes | slug present |
| /free-automation-audit | Yes | `app/free-automation-audit/page.tsx` |

`related[]` uses the same routes; all exist. FAQs contain no links.

**Inbound links: none yet.** Add them from /services/ai-strategy-advisory (required), /solutions/ai-workflow-automation and /products/general-ai-automation (optional), and the link maps in `lib/`.

---

## 7. Images and figures referenced (none exist yet)

Folder `public/images/blog/ai-readiness-assessment-checklist/` doesn't exist. Following the site convention (see `public/images/blog/ai-agent-evaluation-checklist/`), each figure needs `-960.webp`, `-1920.webp`, `-2560.webp` and a base `.webp`, plus `og.webp`. Generator to create: `scripts/content-images/pages/blog-ai-readiness-assessment-checklist.mjs` (pattern: `blog-ai-agent-evaluation-checklist.mjs`).

| # | File(s) | Size in draft | Where | What it must show |
|---|---|---|---|---|
| 1 | `model-960.webp`, `model-1920.webp`, `model-2560.webp` (+ `model.webp`) | 1920 × 2000 | "What is an AI readiness assessment?" | Flow of the method for **one process**. (a) Five areas side by side: Business and strategy; Data and technology; Operations; People and skills; Security and governance. Each has 5 questions scored 0/1/2, up to 10 per area, 50 in total. (b) A separate gate check with four gates: named owner (Q4), data you can reach (Q7), a person checking risky output (Q14), lawful basis for personal data (Q22). Any gate at 0 leads to **Blocked**. (c) If no gate is blocked, the total leads to one of three results: **below 25** build the foundations; **25-37** fix the weakest area, then pilot; **38-50** ready for a measured pilot. Label: "working bands, not an industry benchmark". Must match the alt text exactly. |
| 2 | `example-960.webp`, `example-1920.webp`, `example-2560.webp` (+ `example.webp`) | 1920 × 1400 | Worked example (Fenwick Supplies) | Labelled **"Fictional example"**. Three rows or bars, scores out of 50 with five area segments each. Invoice extraction: **39**, 9/8/8/6/8, all gates passed, "Ready for a measured pilot". Order-status email drafts: **29**, 8/6/6/5/**4**, all gates passed (Q22 = 1), governance area highlighted as weak, "Fix governance, then pilot". Stock demand forecasting: **26**, 7/**3**/5/4/7, **Q7 = 0** gate failure, "Blocked: fix data access". Mark band thresholds 25 and 38. |
| 3 | `og.webp` | OG (1200×630 convention) | `ogImage` | Title card: "AI Readiness Assessment: 25 questions, scored per process", with a small version of the five areas and the gate icon. No stats or claims. |

If the H2 or alt text changes after the fixes (for example, removing ISO doesn't affect the figures), regenerate the figures so the alt text and the image still match.

---

## 8. Sources used for this package

Primary sources (fact check): see [fact-check-2026-12-15.md](fact-check-2026-12-15.md).

Competitor and SERP pages read: aws.amazon.com/smart-business/resources-for-smb/ai-readiness-checklist/; epicflow.com/blog/ai-readiness-assessment/; netguru.com/blog/ai-readiness-assessment-guide; cisco.com/c/m/en_us/solutions/ai/readiness-index/methodology.html; adoption.microsoft.com/en-us/ai-readiness-wizard/; svitla.com/blog/ai-readiness-checklist/; lucid.co/blog/ai-readiness-assessment-checklist. Not opened: ai.gov.au/planning-ai/get-ready-ai (403); microsoft.com/…/small-business-ai-readiness (timeout).

## 9. SEO score (draft as it stands, 15 Dec 2026)

| Area | Score | Note |
|---|---|---|
| Keyword targeting (title, H1, meta, slug) | 9/10 | Primary term in all four; secondaries used naturally; "AI adoption readiness" unused |
| Search intent match | 9/10 | Guide plus checklist plus scoring matches the SERP |
| Depth vs competitors | 8/10 | Beats most; missing a template, agent-specific checks and named indexes |
| Facts and sources | 7/10 | 14/17 supported; 2 partly; ISO could not be opened; NIST update missing; GDPR source missing |
| Uniqueness on site | 5/10 | Duplicated passages and keyword conflict with the service page |
| Internal linking | 6/10 | Outbound links are good; no inbound links yet |
| Media | 0/10 | Neither figure nor the OG image exists |
| **Overall** | **6.5/10 now; about 9/10 after the High and Medium fixes** | |
