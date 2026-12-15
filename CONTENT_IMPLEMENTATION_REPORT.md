# Content Implementation Report

**Date:** 15 December 2026
**Based on:**
- SEO_CONTENT_ROOT_CAUSE_AUDIT.md
- PAGE_BY_PAGE_CONTENT_AUDIT.md
- KEYWORD_TO_URL_MAPPING.csv
- CONTENT_IMPROVEMENT_ROADMAP.md

**Scope:** the Critical and High content items in Roadmap Phases 1 and 2 that can be fixed by editing content alone. They were done one URL at a time, each checked against the live crawl and the repository first.

**Not done in this pass:** anything that needs owner approval. This includes changes to indexation, URLs, the sitemap, redirects, consolidation, business claims, and the deploy itself (Phases 0 and 3), plus any proof or price item that needs real owner input (Phase 5).

**Status:**
- Changes are in the working tree only.
- **Nothing has been committed, pushed or deployed.**
- The live site still shows the old versions.

**Measurement:** no change in impressions or rankings is claimed. Measure them in Google Search Console over 4–8 weeks after a deploy, using the plan in CONTENT_IMPROVEMENT_ROADMAP.md.

---

## 1. URLs modified

| # | URL | File(s) | Roadmap item | Priority |
|---|---|---|---|---|
| 1 | /industries | app/industries/page.tsx | 1.1 | Critical |
| 2 | /services | app/services/page.tsx | 1.2 | High |
| 3 | /platforms | app/platforms/page.tsx | 1.3 | High |
| 4 | /platforms/zapier-automation-services and /solutions/ai-workflow-automation | content/Platforms/zapier-automation-service.ts, content/Solutions/ai-workflow-automation.ts | 1.4 | High |
| 5 | /solutions/ai-agents, /solutions/ai-chatbots, /solutions/ai-voice-agents, /solutions/ai-workflow-automation, /solutions/lead-generation-automation | content/Solutions/*.ts (5 files) | 1.5 | High |
| 6 | /case-studies | app/case-studies/page.tsx | 1.6 | Critical |
| 7 | /case-studies/ai-receptionist-lead-response-automation | content/case-studies/clickmasters-ai-lead-response-case-study.ts | 1.7 | Critical |
| 8 | / (homepage) | content/services/homepage.ts | 2.1 | Critical |
| 9 | /blog/ai-agents-vs-workflow-automation | content/blog/ai-agents-vs-workflow-automation.ts | 2.2 | High |
| 10 | /blog/n8n-vs-zapier-vs-make | content/blog/n8n-vs-zapier-vs-make.ts | 2.3 | High |
| 11 | /solutions/reporting-automation | content/Solutions/reporting-automation.ts | 2.4 | High |
| 12 | /services/business-process-automation | content/services/business-process-automation.ts | 2.5, 2.7 | High |
| 13 | /services/ai-workflow-automation | content/services/ai-workflow-automation.ts | 2.6, 2.7 | High |
| 14 | /services/ai-lead-generation | content/services/ai-lead-generation.ts | 2.7 | High |
| 15 | /services/robotic-process-automation | content/services/robotic-process-automation.ts | 2.7 | Medium |

**Uncommitted from before this pass:** content/services/ai-voice-agents.ts carries the Retell price fix approved earlier the same day. It was not touched in this pass.

---

## 2. Changes per URL

### 2.1 /industries (Critical)

**Original problem:** the hub contradicted its own child pages, on regulated topics in particular:
- "HIPAA-compliant communication workflows". The healthcare page says HIPAA is "a shared responsibility … We do not give legal advice".
- "legal research workflows". The law-firm page has the H2 "Why We Keep AI Out of Legal Research".
- Hype lines: "AI-powered accuracy", "maximum efficiency and ROI", "READY TO TRANSFORM YOUR INDUSTRY?".

**Changes:**
- Rewrote seven industry card descriptions and their outcome bullets from the H2s and text of each child page. Every new claim was checked against the crawl text, e.g. "prior authorization" ×19 on the healthcare page and "engagement letter" ×16 on the law-firm page.
  - **Healthcare:** "Administrative work only… Clinical decisions stay with clinicians, and HIPAA duties depend on the tools you use and the agreements you sign."
  - **Law firms:** "…Legal research and legal judgment stay with lawyers."
  - **Real estate:** "…Automation never sends payment instructions." This matches the child page's wire-fraud section.
- Process step 4: replaced "continuously optimize … maximum efficiency and ROI" with what actually happens after launch.
- CTA: replaced "READY TO TRANSFORM YOUR INDUSTRY?" with "START WITH ONE WORKFLOW". The body now matches the free-audit terms used across the site (a 30-minute call, one workflow mapped, a straight answer, a proposal if there is a fit).

**Keywords:** unchanged ("ai automation by industry"). This is a hub; it no longer over-promises.

### 2.2 /services (High)

**Original problem:** "Eleven focused services" sat above a grid of 15 cards.

**Change:** the grid is 11 leaf services plus 4 overview pages. The sentence now says "…plus four overview pages that group them." The count was kept because it is accurate for the leaf services.

### 2.3 /platforms (High)

**Original problem:** marketing labels the site cannot support: "Most Popular", "Powerful", "Agency Choice", "Enterprise" ×2, "Enterprise-grade". Plus "Perfect for…" and "powerful automation tools".

**Changes:**
- Replaced the badges with factual descriptors: No-code, Visual builder, CRM, For agencies.
- Replaced "Enterprise-grade" with "Access limited to what each step needs" and "Documented hand-over". Both are already stated in the page's feature list.
- Make's description now says it is "billed in credits per module run", matching /platforms/make-automation-services.
- "Thousands of app connectors" (Zapier) was **kept**. Zapier publishes an app count in the thousands, so the claim is true.

### 2.4 Zapier AI-step default tier (High)

**Original problem:** the pages contradicted each other.
- /solutions/ai-workflow-automation said new AI steps "default to the middle tier".
- /platforms/zapier-automation-services said "most expensive tier" and "top tier".

**Research (15 Dec 2026):** Zapier's own help centre is inconsistent.
- One article says new AI by Zapier steps default to **Premium (5x)**.
- The 15 June 2026 pricing article and the tools article say **Advanced (3x)**.

**Change:** all three statements now say that Zapier's help articles disagree on whether the default is 3x or 5x, so the tier is set deliberately on every step. No page asserts a default any more.

### 2.5 Five "Real Examples" H1s (High)

**Original problem:** five H1s promised "Real Examples", but every worked example on those pages is labelled "an illustration, not a client case".

**Changes:**
- Changed "Real Examples" to "Worked Examples" on ai-agents, ai-chatbots, ai-voice-agents, ai-workflow-automation and lead-generation-automation.
- Changed the description phrase "explained with real examples by team" to "worked examples".

The remaining uses of "real examples" on these pages are correct: they mean collecting a client's own real examples of a task.

### 2.6 /case-studies (Critical)

**Original problem:**
- "AI Automation Case Studies, Fully Documented".
- The card said "How we built … with … test results", but the only case study is a reference design with no measured results.
- The "Test results" part promised "how the system performed".
- The CTA promised more than the free audit offers.

**Changes:**
- H1 is now "AI Automation Case Studies and Reference Builds".
- Hero text now says that where results have not been measured yet, the write-up says so.
- The card now reads "A reference design … Measured results are not yet published."
- The part is now "Testing: The test method and pass thresholds, and the measured results once the system has been run against them."
- "Every build, same five parts" is now "Every write-up, same five parts". "No marketing gloss" was removed.
- The CTA wording now matches the audit terms.
- The meta description now says "case studies and reference builds … test method". The title is unchanged.

### 2.7 /case-studies/ai-receptionist-lead-response-automation (Critical)

**Original problem:** the published document map listed internal working documents ("2. Upwork brief", "10. Website page — Draft, needs the test numbers", "11. SEO pack"). Metric formulas 5 and 6 read "+" where the threshold table uses "÷".

**Changes:**
- Removed the "Website page" and "SEO pack" rows.
- Renamed row 2 to "Project brief", the actual title of tab 2, and dropped the Upwork wording.
- Sources became part 10, matching the tab number, and "Twelve parts" became "Ten parts". The cross-reference "Part 12 lists sources" became "Part 10".
- The numbering of parts 1–9 was **kept**, because the document cross-references them by number ("Part 4: stack", "Part 9: build spec") and they match the tabs.
- Metrics 5 and 6: "+" became "÷", matching the pass-threshold table.
- The hub card shows "10 parts".
- The file header records every hand edit, because the file is generated from a docx by scripts/build_case_study.py. **The docx must be updated before that script is re-run**, or these edits are lost.

**Already fixed in the repo before this pass, not yet deployed:** the "13-year-old digital agency" line.

### 2.8 Homepage (Critical)

**Original problem:** keyword insertion. "AI automation agency" appeared 9 times in the body, including "Our AI automation agency chatbot builds answer common questions…" and "AI automation agency pricing depends…".

**Changes:**
- Removed four forced insertions:
  - "Through our AI automation services, we design…" became "We design…".
  - "Our AI automation agency services cover…" became "We cover…".
  - "Our AI automation agency chatbot builds answer…" became "The chatbots we build answer…".
  - "AI automation agency pricing depends…" became "Pricing depends…".
- The phrase stays where it is natural: title, meta, badge, H1, the hero's first sentence, and two FAQ questions that mirror real searches.

**Kept:** the business facts (USA, UK and Pakistan; founded 2022; 1,000+ projects) are unchanged.

### 2.9 /blog/ai-agents-vs-workflow-automation (High)

**Original problem:**
- Rotated keyword variants: "AI workflow vs AI agent" ×9, "AI agent vs AI workflow" ×8, "AI tools vs workflow automation" ×8, "AI agent vs workflow" ×7.
- No external sources.
- Experience claims the site cannot show: "one of the most common questions we get on audit calls", "In most of the processes we map".
- The example was not labelled.
- UK spelling.

**Changes:**
- Rewrote headings, body sentences and FAQ questions in plain wording. Each variant now appears at most once, plus the meta keywords.
- The primary phrase stays in the title, H1 and two H2s.
- Added Anthropic's workflow/agent definition with an inline link to its guide, "Building effective agents" (verified).
- Added Anthropic's "simplest solution first" advice in support of the decision test.
- Updated the platform facts:
  - n8n AI Agent node (n8n docs)
  - Make AI Agent app, open beta (Make Help Center)
  - Zapier Agents folded into AI by Zapier (Zapier)
  - Zapier AI steps cost more per run by model tier (Zapier help)
- Labelled the support-email example "an illustration, not a client case".
- Softened the two experience claims to general statements.
- Added a link to /blog/ai-agent-evaluation-checklist.
- US spelling: judgment, behavior, help center, summarize.
- dateModified set to 2026-12-15.
- Added a `sources` list in the file (4 entries, checked 15 Dec). The site does not render it (see §6).

### 2.10 /blog/n8n-vs-zapier-vs-make (High)

**Original problem:**
- Rotated variants in headings and body ("Make vs n8n vs Zapier", "n8n vs Make vs Zapier").
- "In our client work" with nothing to back it.
- The live post promised "pricing pages linked at the end", but none showed.

**Root cause of the missing links:** the blog template stopped rendering `sources` in commit 93ee979 (12 Dec).

**Changes:**
- Replaced 20 rotated variants with plain wording. The primary phrase stays in the title, meta, H1, intro and two H2s.
- Removed "In our client work"; the team-type patterns are now "common patterns".
- The pricing promise now links inline to the Zapier, Make and n8n pricing pages.
- The AI feature list now says Zapier Agents have been folded into AI by Zapier, consistent with /platforms/zapier-automation-services. A Zapier source entry was added.
- US spelling: catalog, organizations, license.

### 2.11 /solutions/reporting-automation (High)

**Original problem:**
- The H1 "…How to Automate Your First Report" and the H2 "How to Automate a Report: Eight Steps" duplicated /blog/how-to-automate-business-reporting, which owns the how-to.
- The meta keywords included "how to automate reports".

**Changes:**
- H1 is now "Reporting Automation: Examples by Department and How to Choose Your First Report".
- The H2 is now "From Chosen Report to Live Report: Eight Steps in Brief". It already links to the blog post.
- "how to automate reports" was removed from the keywords.
- The description and hero text now say "how to choose the first one to automate".
- The file header records the keyword handoff.

### 2.12 /services/business-process-automation (High)

**Original problem:**
- The H2 "Business Process Automation vs Workflow Automation, RPA and AI Automation" competed head-on with /blog/bpa-vs-rpa-vs-workflow-automation.
- The page used UK spelling.

**Changes:**
- The H2 is now "Where Business Process Automation Fits Next to Workflow Automation, RPA and AI". The section was already a compact routing grid with a link to the blog post, so it was kept.
- The FAQ "What is the difference between business process automation and RPA?" now links to the blog post.
- US spelling: license ×3, cost center ×2, organization, reorganize, program, inquiry.

**Not done (roadmap item):** cutting the EU/UK e-invoicing block. This needs a careful section rewrite on a page that already earns impressions. It is left for a separate pass with its own research.

### 2.13 /services/ai-workflow-automation (High)

**Original problem:** the worked example used the same "commercial cleaning company" quote-request scenario as /services/ai-lead-generation, which owns lead response. It was unlabelled and said "postcode".

**Changes:**
- Replaced it with a post-sale example: "A Job-to-Invoice Workflow, Step by Step". A plumbing and HVAC company turns a technician's notes into a draft invoice. The model only extracts fields, prices come from the price list, and a person approves before anything is sent.
- Labelled it "an illustration, not a client case".
- Kept the read, check, act, approve, log pattern sentence.
- US spelling: inquiry ×6, program, license.

### 2.14 /services/ai-lead-generation (High)

**Original problem:** "enquiry/enquire" ×26, "postcode", "licence". These are UK terms on a US commercial page.

**Change:** inquiry/inquire, ZIP code, license. The quote-request example stays here, where it belongs.

### 2.15 /services/robotic-process-automation (Medium)

**Change:** "programme(s)" became "program(s)" ×3. The other RPA items (length, buried cost, unsupported "Why work with Clickmasters") are open; see §5.

---

## 3. Keywords targeted (after this pass)

| URL | Primary keyword | Change in targeting |
|---|---|---|
| /blog/ai-agents-vs-workflow-automation | ai agents vs workflow automation | Variant stuffing removed; meta keywords cut from 7 to 4 |
| /blog/n8n-vs-zapier-vs-make | n8n vs zapier vs make | Rotated variants removed; meta keywords cut from 8 to 5 |
| /solutions/reporting-automation | reporting automation examples | "how to automate reports" handed to the blog post |
| /blog/how-to-automate-business-reporting | how to automate business reporting | Now the sole how-to owner (no edit to the post) |
| /services/business-process-automation | business process automation services | Head-to-head "BPA vs RPA" H2 removed; the blog post owns the comparison |
| / | ai automation agency | Same target; forced repetition removed |
| /services/ai-workflow-automation vs /services/ai-lead-generation | workflow services vs lead qualification | Separate examples, so the pages no longer share a scenario |

## 4. Internal linking changes

All new links are contextual, with descriptive anchors. None uses an exact-match anchor more than once.

| From | To | Anchor |
|---|---|---|
| /services/business-process-automation (FAQ) | /blog/bpa-vs-rpa-vs-workflow-automation | "BPA vs RPA vs workflow automation" |
| /blog/ai-agents-vs-workflow-automation | /blog/ai-agent-evaluation-checklist | "AI agent evaluation checklist" |
| /blog/ai-agents-vs-workflow-automation | anthropic.com (external) | "building effective agents" |
| /blog/n8n-vs-zapier-vs-make | zapier.com, make.com, n8n.io pricing (external) | "Zapier pricing", "Make pricing", "n8n pricing" |

No internal link was removed.

## 5. Validation results

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass (exit 0) |
| `npx eslint` on changed files | 0 errors; 16 warnings, all for unused icon imports that predate this pass (app/industries/page.tsx, app/platforms/page.tsx) |
| `next build` (ipv4first) | Pass (exit 0), run twice |
| One H1 per page (built HTML) | Pass on all 19 checked URLs |
| Titles | Unchanged on every page. Only /case-studies' meta description changed |
| Robots / canonical | Unchanged. No page's indexation was touched |
| New wording present / old wording absent (built HTML) | Pass on every page. The checker flagged five false alarms: React's `<!-- -->` inside "10 parts"; "Part 10" sitting in a tab not in the initial HTML; the reporting H2 split by a styling span; the lowercase "real examples" (client's own examples) on /solutions/ai-agents; and per-post `sources` not rendered by design (§6) |
| Claims checked against the child pages' text (/industries) | Pass (counts recorded in §2.1) |
| Facts checked on primary sources | Anthropic "Building effective agents"; n8n AI Agent node docs; Make AI Agent help; Zapier help (model tiers, agents); all on 15 Dec 2026 |
| Mobile layout | **Not visually tested**: no browser automation is installed. Only text inside existing responsive components changed; no markup or classes were added or changed. The /industries card descriptions are 1–2 sentences longer, in a flex column that already wraps. Check /industries at 375px before deploy |
| Compared against audit findings | Every Phase 1 item and Phase 2 items 2.1–2.4, 2.6 and 2.7 (partial) addressed; see §7 |

## 6. Remaining issues

1. **Deploy (Phase 0, needs approval).** The live site still serves the with-* pages as indexable, lacks the company facts, carries the "13-year-old" claim and the n8n licence error, and does not have the 5 new posts or this pass.
2. **Blog `sources` are not rendered.** Commit 93ee979 (12 Dec) removed the Sources block from app/blog/[slug]/page.tsx. 20 posts define sources that readers never see. This pass works around it with inline links where a post promises them. Restoring the block is a one-block template change (the old code is in commit beda9ef). It was not done because the removal looks deliberate. **Owner decision needed.**
3. **Case study docx.** content/case-studies/clickmasters-ai-lead-response-case-study.ts is generated. Copy the 15 Dec edits into doc/Clickmasters-AI-Lead-Response-Case-Study.docx before re-running scripts/build_case_study.py.
4. **Phase 3 structural decisions (owner approval):**
   - noindex or consolidate the 17 old-template product pages
   - the product industry hub
   - the document cluster merge
   - intelligent process automation into intelligent business automation
   - the "Products" label
   - the 6 unrouted /services content files
5. **Phase 4 differentiation, still open:**
   - shorten the four group-hub service pages into routers
   - move the commercial answer up on the service pages
   - cut EU/UK-first material (BPA e-invoicing block; bookkeeping and finance UK content)
   - RPA length and its unsupported "Why work with Clickmasters" section
   - re-angle the industry product pages and the strong product guides
6. **Phase 5 proof (owner inputs):** real case-study results, price ranges, named authors, directory or partner listings. None was invented.
7. **US spelling elsewhere.** Only four service pages were fixed in this pass. "Enquiry" also appears on /blog/inbound-lead-funnel-audit (×24) and /blog/sales-automation-vs-marketing-automation (×8), and UK spellings appear across product pages.
8. **Pending GSC data** (SEO_CONTENT_ROOT_CAUSE_AUDIT.md §8) is needed to confirm cannibalisation and to measure these changes.

## 7. Roadmap items: status

| Item | Status |
|---|---|
| 1.1 /industries contradictions | Done |
| 1.2 /services count | Done |
| 1.3 /platforms claims | Done ("Thousands of app connectors" kept: true) |
| 1.4 Zapier tier | Done (hedged; Zapier's own docs conflict) |
| 1.5 "Real Examples" H1s | Done |
| 1.6 /case-studies copy | Done |
| 1.7 Case-study internal rows | Done (plus the metric formula fix) |
| 1.8 custom-ai "open-source workflow automation" keyword | **No change needed.** The page already answers that keyword accurately ("n8n is source-available, not…") |
| 2.1 Homepage stuffing | Done |
| 2.2 Agents vs workflow post | Done |
| 2.3 n8n vs Zapier vs Make post | Done (inline pricing links; no new price table, because the repo version was re-checked on 15 Dec and keeps live prices on the vendor pages) |
| 2.4 Reporting H1 | Done |
| 2.5 BPA/RPA comparison | Done for BPA (H2 + FAQ link). RPA grid kept: it answers a different question (bot vs API vs AI), not BPA vs RPA |
| 2.6 Shared example | Done |
| 2.7 US wording | Partly done: 4 service pages |
