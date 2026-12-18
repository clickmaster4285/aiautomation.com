# Final SEO Roadmap Completion Audit: Clickmasters AI Automation

Audit date: 18 December 2026
Site: https://clickmastersaiautomation.com/
Scope: roadmap items AIA-01 to AIA-06 (54 individual requirements)
Type: read-only audit. No website files, metadata, content, Git state, server or deployment was changed. This report is the only file written.

## Update: fixes applied after this audit (18 Dec 2026, local only)

The audit below records the state found before fixing. The owner then asked for everything fixable to be fixed. The changes below are in the source code and a passing local production build. **None are deployed, committed or pushed.** So every fixed item is now **IMPLEMENTED BUT NOT FULLY VERIFIED** until it is live.

| ID | Fix | Local evidence (build of 18 Dec, port 3123) |
|---|---|---|
| 01.6 | Pillar FAQs cut from 12 to 8 | 8 visible FAQs, 8 in FAQPage schema |
| 01.9 | Pillar links added from AI voice agents, AI chatbots, AI knowledge assistants and custom AI development | 9 of 15 service pages link to the pillar, including every agent-related service |
| 01.12 | Criteria-based "best AI agents for business" answer in the choosing section and an FAQ, with no rankings | 2 mentions |
| 01.13 | "Custom AI agents for business" used in the custom-agent H2 and its first sentence | 2 mentions |
| 02.1 | H2s now cover operations, applications, automation and "best AI agents for business automation" | All 4 variations in H2s |
| 02.2 | AI agent development page cut to about 3,000 words | 5,764 → 3,288 core words |
| 02.7 | 4 FAQs that repeated the pillar removed; the definition now points to the pillar | Remaining FAQs are build, approval, safety, cost and ownership questions |
| 03.1 | RPA H1 now singular: "Robotic Process Automation Service for Legacy Systems and Portals" | The title keeps the plural keyword |
| 03.3 | RPA page cut to about 3,000 words | 7,388 → 3,148 core words |
| 03.5 | The RPA/BPA/workflow FAQ answer links to the BPA-vs-RPA post | The link is rendered inside the FAQ answer |
| 05.6 | Identical question and answer ("How much do AI automation services cost?") on the homepage and `/services/ai-automation` | Same text on both pages |
| 06.1–06.6, 06.8–06.10 | `/blog/what-is-an-ai-automation-agency` written (see details below) | 200, indexable, in the sitemap |
| 06.7 | Named author | Still **BLOCKED**: team byline used |

Details of the new post:

- 1,537 body words.
- The definition is the first sentence.
- Sections cover what an agency does, what it does not do, a comparison, when to hire one and how to choose.
- 5 FAQs.
- Links to `/services/ai-automation`.
- Linked from the homepage FAQ and from `/services/ai-automation`.

Supporting change: `components/landingPage/FAQ.tsx` now renders `[text](/path)` links in FAQ answers. FAQ schema still strips the markup, and no raw markdown is left on any checked page.

**Regression check:** full local crawl of 377 URLs (167 indexable pages before, plus the new post, plus the 209 noindex URLs):

- The only change is the new post.
- 0 non-200 responses, 0 orphans.
- 0 duplicate titles, H1s or meta descriptions.
- 0 H1s over 70 characters, 0 meta descriptions over 155 characters.
- 1 title over 60 characters: the reporting page, whose title is set in the ERP.

**Other checks:**

- Schema: 0 errors and 0 warnings on the 11 affected pages.
- Layout: 1440, 820 and 390 px show no overflow, no console errors and CLS 0.
- `tsc` and `eslint` pass, and `next build` exits 0.

**Still open:**

- 01.7 and 06.7: named authors.
- 05.2: price ranges.
- The two small homepage additions beyond roadmap scope (owner decision M6).
- Deployment, then a live re-run of this audit.

**Later pass ("fix all opens", 18 Dec 2026, local only):**

- Structured-data dates: the 7 site-wide warnings are fixed.
  - `/blog` listing cards now show each post's publish date, which is the date in the schema. Before, they showed the modified date.
  - The case study now shows "Published October 5, 2026" under the intro.
  - Full schema check across the 168 indexable pages: **0 errors, 0 warnings**. `tsc`, `eslint` and `next build` pass.
- Page weight: 45 indexable pages are still over 300 KB of HTML. The largest is `/services/business-process-automation` at 460 KB. About half of each page is the React Server Components payload. That payload is the page content itself, serialized a second time, and the App Router always sends it. Over the network, gzip brings these pages to about 60–80 KB, and Lighthouse mobile is 0.75–0.83. To get under 300 KB, either the long pages must be shortened or those pages must be rendered differently. Both need owner approval, so this item stays **OPEN**.
- These need owner input and stay **OPEN**:
  - the organization's own social profile URLs (`sameAs`);
  - the business address;
  - named authors;
  - price ranges;
  - a title of 60 characters or less for `/services/ai-reporting-automation`, which is set in the ERP;
  - a GA4 event tag in GTM, which needs GTM access;
  - TLS for `www`, which is server work and out of scope;
  - deployment, which is on hold.

## How the evidence was gathered

Two sources were checked for every target URL:

1. **Live site.** Each page was fetched on 18 Dec 2026 and the HTML was parsed for:
   - title, meta description, canonical, robots and Open Graph tags;
   - H1, H2 and H3 headings, and word counts inside `<main>`;
   - links, JSON-LD, FAQ questions, bylines and dates;
   - images and HTML size.

   The sitemap index and its 7 child sitemaps were also read.
2. **Current source code.** This is the production build of the current working tree. It was served locally on port 3123 and checked the same way. Source files under `content/` were read where needed.

Important context: **the live site does not yet contain the most recent source-code changes.** These include the pillar direct answer, comparison table, cost and how-to-choose sections, the homepage H2, the RPA direct answer and the pricing heading. They exist in source and in a passing local build, but have not been deployed.

Where a requirement is met in source but not live, it is marked **IMPLEMENTED BUT NOT FULLY VERIFIED**. A requirement is **COMPLETE AND VERIFIED** only when the live site shows it.

The following were reused from earlier on 18 Dec 2026, from the same build, and were not re-run:

- Lighthouse lab results.
- 390 px mobile screenshots of the local build.

Live pages were not opened in a real browser during this audit. That avoids sending test visits to the site's Google Analytics and Clarity accounts.

Word counts in this report use two measures:

- **"Core content":** rendered text from the H1 to the "Related Services and Guides" heading. It excludes navigation, related-link lists, FAQs and sources.
- **"Main":** all text inside `<main>`.

On the live service pages, tables are rendered twice (once as a desktop table and once as mobile cards). This inflates the live counts by roughly 10–15%.

---

## A. Executive summary

| Measure | Count |
|---|---|
| Total requirements audited | **54** (AIA-01: 13, AIA-02: 9, AIA-03: 8, AIA-04: 6, AIA-05: 8, AIA-06: 10) |
| COMPLETE AND VERIFIED | **20** |
| IMPLEMENTED BUT NOT FULLY VERIFIED | **11** |
| PARTIALLY COMPLETE | **6** |
| NOT COMPLETE | **15** |
| BLOCKED BY MISSING INFORMATION | **2** |
| NOT APPLICABLE | 0 |

**Overall completion: 37.0% (20 of 54).**

How this is calculated:

- Only COMPLETE AND VERIFIED counts as complete: 20 ÷ 54 = 37.0%.
- Blocked, partial, not-complete and not-yet-live requirements all count as incomplete.
- For reference, 31 of 54 (57.4%) are implemented in the current source code, counting COMPLETE AND VERIFIED plus IMPLEMENTED BUT NOT FULLY VERIFIED. That figure is not a completion claim: 11 of those 31 are not live.

By priority:

| Priority | Requirements | Complete and verified | Not fully verified | Partial | Not complete | Blocked |
|---|---|---|---|---|---|---|
| NOW (AIA-01 to AIA-04) | 36 | 14 | 11 | 5 | 5 | 1 |
| NEXT (AIA-05, AIA-06) | 18 | 6 | 0 | 1 | 10 | 1 |

Main findings:

1. Eleven NOW requirements are coded and build correctly but are **not deployed**. Deploying is the single biggest step toward completion.
2. **AIA-06 does not exist.** `/blog/what-is-an-ai-automation-agency` returns 404 live and locally. There is no source file for it.
3. **Neither service page is near the ~3,000-word target:**
   - AI agent development: 5,764 words of core content locally, 6,772 live.
   - RPA: 7,388 words locally, 7,865 live.
4. **"Best AI agents for business" and "custom AI agents for business"** do not appear anywhere on the pillar, either live or in source.
5. **The RPA page's FAQ does not link to the BPA-vs-RPA article.** The link exists only in body text and in a guides list.
6. **Named authors and price ranges are owner-dependent.** No approved information exists in the project, so none was assumed.

---

## B. Detailed completion matrix

Abbreviations:

- **CV:** COMPLETE AND VERIFIED.
- **INFV:** IMPLEMENTED BUT NOT FULLY VERIFIED.
- **PC:** PARTIALLY COMPLETE.
- **NC:** NOT COMPLETE.
- **BLK:** BLOCKED BY MISSING INFORMATION.

### AIA-01: /products/ai-agents-platforms (NOW)

| ID | Requirement | Status | Evidence | Remaining gap |
|---|---|---|---|---|
| 01.1 | Direct answer near the beginning | INFV | **Source:** the first paragraph after the H1 is a 57-word definition starting "AI agents for business are AI systems that complete multi-step work…". **Live:** the first paragraph is a 62-word intro starting "Your business probably already has AI agents…", which is not a definition. The definition sits under the second H2, "What Are AI Agents for Business?" | Deploy, then re-check live |
| 01.2 | Clearly explains AI agents for business | CV | **Live:** the H2s "What Are AI Agents for Business?", "How an AI Agent Handles a Task From Request to Result" and "Agent, Workflow or Both?" are present, plus the FAQ "What are AI agents for business?" | None |
| 01.3 | Agent-type comparison table | INFV | **Live:** 0 `<table>` elements; the "Three Types…" section is cards. **Source:** 1 table under the H2 "AI Agent Types Matched to Common Business Jobs" (7 rows, 4 columns) | Deploy |
| 01.4 | How-to-choose section | INFV | **Source:** the H2 "How to Choose AI Agents for Your Business" plus the FAQ "How do we choose the right AI agent for our business?". **Live:** no dedicated section; only partial guidance in "When a Custom Agent Is Worth Building" and "Match Your Agent Question to the Right Page" | Deploy |
| 01.5 | Cost information | INFV | **Source:** the H2 "What AI Agents for Business Cost, and What Drives the Price" (cost factors, no prices) plus the FAQ "How much do AI agents for business cost?". **Live:** only the FAQ "How are AI agents billed?" | Deploy |
| 01.6 | 6–8 relevant FAQ pairs | PC | 12 FAQ pairs live and in source. FAQPage schema matches the visible FAQs (0 mismatches) | 12 is outside the 6–8 range. Trim to 8, or the owner accepts 12 |
| 01.7 | Named author displayed | BLK | No byline on the page, live or in source. Schema has no author. No confirmed author exists in the project | Owner must provide a named author who consents to being named |
| 01.8 | Homepage links to the pillar | INFV | **Source:** the homepage intro links "AI agents for business" to `/products/ai-agents-platforms`. **Live:** no link from the homepage `<main>` | Deploy |
| 01.9 | Relevant service pages link to the pillar | PC | **Live:** 2 of 15 service pages link to the pillar (`/services/ai-agent-development`, `/services/ai-agents-and-assistants`). **Source:** 5 of 15 (adds `/services/ai-automation`, `/services/ai-workflow-automation`, `/services/business-process-automation`) | No link from `/services/ai-voice-agents`, `/services/ai-chatbots`, `/services/ai-knowledge-assistants` or `/services/custom-ai-development`, which are all agent-related |
| 01.10 | Distinguishes existing platforms from custom development | CV | **Live:** the H2s "Personal AI Agents at Work", "Agents Built Into the Software You License, as of December 2026" and "When a Custom Agent Is Worth Building", plus the FAQs "Our CRM already includes AI agents. Do we need a custom one?" and "Is this an AI agent platform we subscribe to?" | None |
| 01.11 | Comprehensive and useful | CV | **Live:** about 5,700 words, 25 H2s, a Sources section and an agent-register method. The worked example is labelled "This is an illustration, not a client case." | None |
| 01.12 | "Best AI agents for business" addressed without unsupported rankings | NC | The phrase appears 0 times live and in source. The word "best" appears once ("best builds combine…"). No rankings are present, which is good, but the "best" intent is not addressed | Add a criteria-based "what makes an agent the best fit" framing. No ranked list without evidence |
| 01.13 | "Custom AI agents for business" incorporated naturally | NC | The phrase appears 0 times live and in source. "Custom agents" appears 14 times | Use the full phrase naturally, for example in the custom-agent H2 or its intro |

**Primary-pillar check:** this is the only page with "AI agents for business" in its title or H1, live and in source. Its content is informational with an agency call to action. It is not a copy of the service page.

There is one adjacent overlap to watch:

- `/solutions/ai-agents` has the H1 "AI Agents: Worked Examples, Use Cases and How to Choose the First Task".
- Its "how to choose" angle overlaps the pillar's new how-to-choose section.

### AIA-02: /services/ai-agent-development (NOW)

| ID | Requirement | Status | Evidence | Remaining gap |
|---|---|---|---|---|
| 02.1 | H2 sections address the keyword variations | PC | **Source:** 1 of 4 variations is in an H2 ("AI Agents for Business Operations We Build Most Often"). "…automation" and "…applications" appear once each in body text only. "Best AI agents for business automation" appears 0 times. **Live:** 0 variations in any H2 or in body text | H2 coverage for automation and applications, a "best…" framing, and deployment |
| 02.2 | Content reduced to about 3,000 words | NC | Core content is 5,764 words in source and 6,772 live. Main text is 7,040 in source and 8,048 live | Roughly halve the core content |
| 02.3 | Comprehensive and technically useful | CV | **Live:** sections on permissions, testing, architecture, security, monitoring and cost, 6 tables and 12 FAQs | None |
| 02.4 | Links to the pillar | CV | **Live:** a link to `/products/ai-agents-platforms` with anchor "AI agents and platforms". Source adds an "AI agents for business" anchor | None |
| 02.5 | Pillar links back | CV | **Live:** the pillar links to `/services/ai-agent-development` with anchor "AI agent development services" | None |
| 02.6 | Explains custom development and implementation | CV | **Live:** "How We Build an AI Agent: Six Phases, Each With a Gate", "What Each Phase Delivers", "How an AI Agent Is Put Together and Connected to Your Systems" | None |
| 02.7 | Does not duplicate the pillar's informational content | PC | Overlapping FAQ intents: **service page** "What is an AI agent?", "…AI agent and workflow automation?", "…AI agent and a chatbot?", "Which systems can an AI agent connect to?" vs **pillar** "What are AI agents for business?", "How is an AI agent different from a chatbot or a workflow?" (and, live only, "Which systems can an AI agent connect to?"). Both pages also open with a definition of an AI agent | Keep the definitions and chatbot/workflow distinctions on the pillar; on the service page keep build, permission and testing content |
| 02.8 | Commercial service intent clear | CV | **Live:** title "AI Agent Development Services for Business", Service schema, a cost section, "Ways to Work With Us", "When We Are Not the Right Fit" | None |
| 02.9 | Internal links and conversion paths | CV | **Live:** several "Book a Free Automation Audit" calls to action; links to the RPA service, 4 pillar child pages and related services | None |

### AIA-03: /services/robotic-process-automation (NOW)

| ID | Requirement | Status | Evidence | Remaining gap |
|---|---|---|---|---|
| 03.1 | Singular "robotic process automation service" in the H1 and intro | PC | The H1 (live and source) is "Robotic Process Automation **Services** for Legacy Systems and Portals", which is plural. **Source intro:** "Our robotic process automation service builds and runs…" (singular). **Live intro:** "Our robotic process automation services cover…" (plural) | The H1 has no singular form. The singular intro is not deployed |
| 03.2 | Direct answer near the beginning | INFV | **Source:** a 58-word answer directly under the H1. **Live:** a 102-word intro that lists services before explaining them | Deploy |
| 03.3 | Content reduced to about 3,000 words | NC | Core content is 7,388 words in source and 7,865 live. Main text is 8,548 in source and 9,404 live | Reduce by more than half |
| 03.4 | Relevant FAQs included | CV | **Live:** 19 FAQs covering cost, platforms, legacy systems, security and managed RPA. **Source:** 12 after removing duplicates. Schema matches the visible FAQs | None |
| 03.5 | An FAQ links to the BPA-vs-RPA article | NC | The article exists: `/blog/bpa-vs-rpa-vs-workflow-automation` returns 200, is indexable, self-canonical and in the sitemap. The RPA page links to it twice, live and in source: once in body text ("…read BPA vs RPA vs workflow automation") and once in the "Guides" list. **No FAQ answer contains the link.** The new source FAQ "What is the difference between RPA, BPA and workflow automation?" has no link (`content/services/robotic-process-automation.ts:736-738`) | Add the link inside that FAQ answer |
| 03.6 | Explains the actual RPA service offering | CV | **Live:** the H2 "RPA Consulting, Development, Integration and Managed Services: What Each Includes", an eight-stage process, and managed RPA | None |
| 03.7 | Does not duplicate the comparison article | CV | **Live:** the page's comparison is "RPA vs API Integration vs AI Automation vs Document Processing vs AI Agents", a tool-choice table for buyers. It does not repeat the blog's BPA/RPA/workflow worked example. The source FAQ adds a 70-word summary that points readers to the topic | None |
| 03.8 | Internal linking and conversion paths | CV | **Live:** links to `/services/ai-automation`, `/services/ai-agent-development`, the blog and `/contact`, plus several audit calls to action | None |

### AIA-04: Homepage (NOW)

| ID | Requirement | Status | Evidence | Remaining gap |
|---|---|---|---|---|
| 04.1 | One relevant H2 | INFV | **Source:** the H2 "AI automation agency services for growing businesses". **Live:** the H2 "AI automation services" | Deploy |
| 04.2 | One introductory sentence | INFV | **Source:** "We provide AI automation services for businesses of any size, covering the full cycle…". **Live:** "We cover the full cycle…" (no target phrase) | Deploy |
| 04.3 | Target phrases incorporated naturally | INFV | **Source:** "AI automation agency services" ×1, "AI automation services for businesses" ×1, "top AI automation agency" ×1 (FAQ question). **Live:** only "top AI automation agency" ×1 | Deploy |
| 04.4 | Existing structure preserved | INFV | **Source vs live:** same 12 H2s in the same order; only the services H2 text changed. Body changes beyond the roadmap: one added sentence about AI lead generation and one added service card for Robotic Process Automation. Both are small and keep the structure | Deploy. The owner should note the two extra additions |
| 04.5 | Clearly communicates the AI automation offering | CV | **Live:** the H1 "AI Automation Agency for Sales, Support and Operations Teams", an intro naming AI agents, workflow automation and integrations, service cards and 11 FAQs | None |
| 04.6 | Relevant service and pillar links | INFV | **Live:** service cards link to services, but there is no pillar link and no `/services/ai-automation` link in the intro. **Source:** adds `/products/ai-agents-platforms`, `/services/ai-automation` and `/services/robotic-process-automation` | Deploy |

### AIA-05: /services/ai-automation pricing (NEXT)

| ID | Requirement | Status | Evidence | Remaining gap |
|---|---|---|---|---|
| 05.1 | Dedicated pricing section | CV | **Live:** the H2 "What AI Process Automation Costs". **Source:** renamed to "AI Automation Agency Pricing: What Does It Cost?" | The keyword-matched heading is not deployed |
| 05.2 | Price ranges for engagement types | BLK | No price or range appears, live or in source. No approved prices exist in the project, and the source header comment records that none have been approved | Owner decision 8: approved ranges per engagement type |
| 05.3 | Engagement types explained | CV | **Live:** "Ways to Work With Us on AI Automation" with 4 engagement types (free audit, single-process build, multi-process programme, advisory only). **Source** also adds "How each type of engagement is priced" (4 types) | None |
| 05.4 | Cost factors covered | CV | **Live:** "What moves the cost" with 5 factors. **Source** adds a sixth: "AI models, security and compliance" | None |
| 05.5 | Relevant FAQ content | CV | **Live:** the FAQ "How much does AI process automation cost?" (visible and in schema) | None |
| 05.6 | The specified FAQ pair reused on the homepage | PC | **Homepage:** "How much do AI automation services cost?". **Service page:** "How much does AI process automation cost?". The questions and answers differ in wording, so the same pair is not reused | Use one identical question-and-answer pair on both pages |
| 05.7 | Pricing consistent across homepage and service page | CV | **Live:** both say there is no fixed price, a written or scoped quote follows the free audit, and platform and AI usage costs are separate. No contradictions | Re-check once ranges are approved |
| 05.8 | Transparent, with no unsupported fixed-cost promises | CV | **Live and source:** "We do not publish fixed prices"; 0 currency amounts on the homepage or service page | None |

### AIA-06: /blog/what-is-an-ai-automation-agency (NEXT)

The page returns **404** live and locally. It is not in the sitemap, and no source file for this slug exists in the repository. All 10 requirements are therefore not met.

| ID | Requirement | Status | Evidence | Remaining gap |
|---|---|---|---|---|
| 06.1 | About 1,500 words | NC | The page does not exist (404) | Write the article |
| 06.2 | Definition within the first 50 words | NC | The page does not exist | Write the article |
| 06.3 | What an agency does | NC | The page does not exist | Write the article |
| 06.4 | What an agency does not do | NC | The page does not exist | Write the article |
| 06.5 | How to choose an agency | NC | The page does not exist | Write the article |
| 06.6 | Relevant FAQs | NC | The page does not exist | Write the article |
| 06.7 | Named author | NC | The page does not exist. Like 01.7, this also needs a named author from the owner | Write the article and get author details from the owner |
| 06.8 | Links to the AI automation service page | NC | The page does not exist | Write the article |
| 06.9 | Supports the homepage FAQ and informational intent | NC | The page does not exist. The homepage FAQ "What is an AI automation agency, and what does it do?" has no supporting article to link to | Write the article |
| 06.10 | Does not compete with the homepage commercial intent | NC | Nothing to assess until the page exists | Write the article |

---

## C. AI Agents Platforms pillar audit

| Check | Live | Source (not deployed) |
|---|---|---|
| Direct answer | 62-word intro, not a definition; the definition is under the second H2 | 57-word definition directly under the H1 |
| Agent-type comparison table | None (cards only) | 7×4 table, "AI Agent Types Matched to Common Business Jobs" |
| How-to-choose section | None dedicated | "How to Choose AI Agents for Your Business" plus an FAQ |
| Cost information | FAQ "How are AI agents billed?" | Cost section (factors only, no prices) plus a cost FAQ |
| FAQ count | 12 | 12 (target 6–8) |
| Named author | None | None (blocked) |
| Homepage link | No | Yes (anchor "AI agents for business") |
| Service-page links | 2 of 15 | 5 of 15 |
| "AI agents for business" | 7 mentions; in the title and H1 | 10 mentions (about 0.55% of words; not stuffed) |
| "Best AI agents for business" | 0 | 0 |
| "Custom AI agents for business" | 0 ("custom agents" ×14) | 0 |
| Intent differentiation | Informational; distinguishes personal, built-in and custom agents; agency call to action; Service schema | Same |

Metadata (live and source are identical):

- **Title:** "AI Agents for Business, Built and Governed | Clickmasters" (57 characters).
- **Meta description:** 149 characters.
- **H1:** "AI Agents for Business, With Every Agent Accounted For".
- **Canonical:** self.
- **Robots:** `index, follow`.
- **Sitemap:** included.
- **Open Graph:** full set.
- **HTML size:** 199 KB live, 222 KB in source.

## D. AI Agent Development service audit

**Word count:**

| Measure | Live | Source | Target |
|---|---|---|---|
| Core content | 6,772 | 5,764 | about 3,000 |
| Main text | 8,048 | 7,040 | n/a |

**H2 keyword coverage (source):**

| Variation | Coverage |
|---|---|
| Operations | In an H2 |
| Automation | Body text only |
| Applications | Body text only |
| "Best… automation" | Absent |

Live has no variation in any H2 or in body text.

**Pillar links:** both directions work on live.

- The service page links to the pillar with anchor "AI agents and platforms".
- The pillar links back with anchor "AI agent development services".

**Content overlap with the pillar:**

- Both pages define an AI agent.
- Both have chatbot and workflow comparisons in their FAQs.
- "Which systems can an AI agent connect to?" appears on both pages live. It has been removed from the pillar in source.

**Commercial intent:** clear. The page has Service schema, a cost section, engagement models, a "not a fit" section and a partner-selection section.

**Cost section:** "How much does AI agent development cost?" gives factors only and says "We do not publish fixed prices."

**Third-party prices:** the page quotes dated vendor prices (Copilot Credits $200, n8n €20, Salesforce $2 per conversation). These are vendor list prices, not Clickmasters prices. They need periodic re-checking.

**Conversion paths:** several audit calls to action plus a final call to action.

**Related URL to watch:** `/products/ai-agents-platforms/ai-agent-development` (H1 "AI Agent Development: How Agents Are Scoped, Tested and Run") covers a closely related topic. It is indexable. Its process focus keeps it distinct for now, but it is the most likely future overlap with this service page.

## E. RPA service audit

**H1 (live and source):** "Robotic Process Automation Services for Legacy Systems and Portals". This is plural. The singular form is not in the H1.

**Introduction:**

- Source opens "Our robotic process automation service builds and runs software bots…" (singular, 58 words, a direct answer).
- Live opens "Our robotic process automation services cover RPA consulting…" (plural, 102 words).

**Word count:**

| Measure | Live | Source | Target |
|---|---|---|---|
| Core content | 7,865 | 7,388 | about 3,000 |
| Main text | 9,404 | 8,548 | n/a |

**FAQ coverage:**

- Live has 19 FAQs. Several repeat body content.
- Source has 12 after removing 8 duplicates and adding the RPA/BPA/workflow FAQ.

**BPA-vs-RPA blog:**

- The article exists: `/blog/bpa-vs-rpa-vs-workflow-automation` returns 200, is self-canonical, is in the sitemap, and its title is "BPA vs RPA vs Workflow Automation, Explained".
- The RPA page links to it from body text and from the Guides list, but **not from any FAQ answer**.
- The blog links back to the RPA service.

**Service intent:** clear. The page covers the service tiers, an eight-stage process, managed RPA, cost and ROI, and ways to work together.

**Internal linking:** the page links to `/services/ai-automation`, `/services/ai-agent-development`, `/contact` and the blog, plus audit calls to action.

**Metadata:**

| Field | Live | Source |
|---|---|---|
| Title | "Robotic Process Automation Services \| ClickMasters" | "Robotic Process Automation Services \| Clickmasters" |
| Meta description | 158 characters (over the 155 guideline) | 146 characters |

The live brand capitalization ("ClickMasters") differs from the site's standard ("Clickmasters"); source has the fix.

## F. Homepage audit

**Required H2:**

- Source: "AI automation agency services for growing businesses". This meets the requirement once deployed.
- Live: "AI automation services".

**Required introductory sentence:**

- Source: "We provide AI automation services for businesses of any size, covering the full cycle…". It carries "AI automation services for businesses" and is followed by a link to `/services/ai-automation`.
- Live: no target phrase.

**"Top AI automation agency":** present live and in source, only as an FAQ question ("What should you look for in a top AI automation agency?"). That is natural and makes no claim to be "top".

**Scope:** the structure is preserved (12 H2s, same order; H1 and title unchanged). Changes beyond the roadmap's limited scope, all in source only:

1. The phrase "AI agents for business" plus its pillar link in an existing sentence. This supports AIA-01.8, so it is within the roadmap.
2. An added sentence: "For sales teams, a common first project is AI lead generation…". Not required by the roadmap.
3. An added service card: "Robotic Process Automation…". Not required by the roadmap.
4. The services H2 font size now depends on heading length, so the longer H2 doesn't wrap to 6 lines on desktop.

Items 2 and 3 are small. They are recorded here because the roadmap limited homepage changes.

## G. Pricing section audit

| Item | Finding |
|---|---|
| Dedicated section | Live: "What AI Process Automation Costs". Source: "AI Automation Agency Pricing: What Does It Cost?" |
| Price ranges | **None.** BLOCKED by owner decision 8. No approved prices were found in the project, and none were assumed |
| Engagement types | Live: 4 in "Ways to Work With Us". Source also explains how each of 4 types is priced, with no amounts |
| Cost factors | Live: 5. Source: 6 |
| FAQ reuse | Not the same pair: the homepage asks "How much do AI automation services cost?" and the service page asks "How much does AI process automation cost?", with different answers |
| Consistency | Consistent in substance: no fixed prices, quote after the audit, platform and AI fees paid separately |
| Transparency | No fixed-cost promises; 0 currency amounts on either page |
| "AI automation agency pricing" | 2 mentions in source, 0 live |
| "How much do AI automation services cost" | Homepage FAQ only (live and source) |

## H. Supporting blog audit

`/blog/what-is-an-ai-automation-agency`:

- Returns **404** live (797 ms) and locally.
- Not in the sitemap.
- No source file contains the slug.

So nothing can be checked for word count, the first-50-word definition, sections, author, date, FAQs or the service link. All AIA-06 requirements are NOT COMPLETE.

The homepage FAQ "What is an AI automation agency, and what does it do?" currently answers the question in 2 sentences and has no supporting article to link to.

## I. Keyword cannibalization and internal linking

**Title and H1 duplication among targets:** none. Each target has a distinct title and H1, live and in source.

| Phrase | Pages using it in title or H1 | Conflict |
|---|---|---|
| AI agents for business | Pillar only | None |
| AI agent development | `/services/ai-agent-development`; `/products/ai-agents-platforms/ai-agent-development` (H1 "AI Agent Development: How Agents Are Scoped…") | **Watch:** both are indexable and share the head term. The product child page is process-focused |
| Robotic process automation services | RPA service only | None |
| AI automation agency | Homepage only | None |
| How to choose (AI agents) | Pillar (source); `/solutions/ai-agents` H1 "…How to Choose the First Task" | **Mild:** decide which page owns "choose an AI agent" |

**Overlapping introductions:** the pillar and agent-development intros both define "an AI agent". In source the pillar uses the business-level definition and the service page the technical one. Acceptable, but the FAQ overlap (section D) should be removed.

**Keyword stuffing:** none found. The highest density is "AI agents for business" on the pillar, at about 0.55%.

**Internal links:**

| Link | Live | Source |
|---|---|---|
| Homepage → pillar | Missing | Present |
| Agent development → pillar | Present | Present |
| Pillar → agent development | Present | Present |
| Other agent services → pillar | Only ai-agents-and-assistants | Same, plus 3 non-agent services |
| `/services/ai-voice-agents`, `/services/ai-chatbots`, `/services/ai-knowledge-assistants`, `/services/custom-ai-development` → pillar | Missing | Missing |
| RPA FAQ → BPA-vs-RPA blog | Missing (body-text link only) | Missing (body-text link only) |
| Homepage → `/services/ai-automation` | Missing in intro | Present |
| Supporting blog → `/services/ai-automation` | Page does not exist | Page does not exist |

No broken, redirected or irrelevant links were found among the checked target links. All link destinations return 200.

## J. Technical SEO and content quality

**Metadata, live:**

| URL | Title (chars) | Meta (chars) | Canonical | Robots | Sitemap | Open Graph |
|---|---|---|---|---|---|---|
| / | 58 | 153 | self | default (index) | yes | yes |
| /products/ai-agents-platforms | 57 | 149 | self | index, follow | yes | yes |
| /services/ai-agent-development | 57 | 152 | self | default | yes | yes |
| /services/robotic-process-automation | 50 | **158** | self | default | yes | yes |
| /services/ai-automation | 45 | 143 | self | default | yes | yes |
| /blog/bpa-vs-rpa-vs-workflow-automation | 59 | 149 | self | default | yes | yes (article) |
| /blog/what-is-an-ai-automation-agency | 404 | n/a | n/a | n/a | no | n/a |

- Every target has exactly one H1.
- H2 and H3 nesting is logical.
- There are no duplicate titles or meta descriptions among the targets.

**Structured data** (all target pages, live and source):

- JSON-LD parse errors: 0.
- Schema-check errors: 0.
- Schema-check warnings: 0.

**Node types found:**

| Node type | Where | Notes |
|---|---|---|
| Organization, WebSite, ContactPoint, Person (founder) | All pages | |
| BreadcrumbList | Inner pages | Not on the homepage, which is normal |
| Service | Pillar and services | |
| WebPage | RPA | |
| BlogPosting | Blog | Author is the Organization, matching the visible byline "By the Clickmasters automation team" |
| FAQPage | 6 pages | Each matches its visible FAQs |

**Structured-data issues:**

- **Organization name differs live.** Live JSON-LD names the Organization "ClickMasters", while the visible brand is "Clickmasters". Source has "Clickmasters". Deploying fixes this.
- **FAQPage cannot produce rich results.** Since August 2023, Google shows FAQ rich results only for well-known government and health websites. The markup here is valid and matches the page, but it does not make this site eligible for FAQ rich results. FAQPage should not be counted as delivering a search feature.
- **No Person author anywhere.** No Person author exists on any target page (see section M).

**Indexability:** all targets except the missing blog are 200, self-canonical, indexable and in the sitemap. The live sitemap has 166 URLs; the source build has 167, adding one new blog post.

**Mobile usability:**

- All pages have a viewport meta tag.
- The 390 px check of the local build (home, pillar, RPA, 18 Dec) found no horizontal overflow, no console errors and no failed requests.
- Live pages were not browser-tested in this audit, so live mobile rendering is **not verified here**.

**Performance (measured):**

| URL | Live HTML | Source HTML | Live response (single fetch, 18 Dec) |
|---|---|---|---|
| / | 172 KB | 178 KB | 313 ms (cache HIT) |
| /products/ai-agents-platforms | 199 KB | 222 KB | 1,374 ms (first request, includes connection setup) |
| /services/ai-agent-development | 482 KB | 391 KB | 279 ms (STALE) |
| /services/robotic-process-automation | 571 KB | 441 KB | 751 ms (STALE) |
| /services/ai-automation | 409 KB | 339 KB | 467 ms (STALE) |

**Lighthouse lab data** (local Lighthouse 12.8.2, run 18 Dec):

| Page and device | Live score | Source build score | Notes |
|---|---|---|---|
| Home, mobile | 0.63–0.64 | 0.64–0.70 | Live: LCP 3.6 s, TBT about 800 ms, TTI 10.3 s, CLS 0 |
| RPA, mobile | 0.48–0.55 | 0.59–0.60 | Live: LCP 4.7–5.1 s, TTI 11.0 s |
| Home, desktop | 0.77 | 0.99 | |

With the tag manager blocked, mobile TTI falls to 4.1–4.9 s. The third-party tags add about 5 s.

**Core Web Vitals field data:** not available. The PageSpeed Insights API quota was exhausted and no Chrome UX Report access was available. No Core Web Vitals pass or fail is claimed.

**Images:**

- All 24 images and OG images on the targets return 200: 17 WebP, 5 JPEG, 2 PNG.
- All images have width, height and alt attributes.
- Below-the-fold images are lazy-loaded.

**Content quality and trust:**

- **No named authors** on the pillar, service pages or blog. The blog byline is "By the Clickmasters automation team".
- **No visible last-updated date** on the pillar or service pages. Vendor-price sections are dated ("checked on 17 December 2026").
- **Worked examples are labelled** as illustrations ("This is an illustration, not a client case").
- **No unsupported client outcomes, rankings or certifications** were found on the targets.
- **Service pages are long and partly repetitive.** This is the root of the word-count failures. On live RPA, 19 FAQs repeat body sections.
- **Accuracy:** the AI agent and RPA explanations are technically sound: agents are described as tool-using, goal-directed systems with permission limits; RPA as screen-level bots used where no API exists.

## K. Outstanding NOW work

| ID | URL | Status | Evidence |
|---|---|---|---|
| 01.1 | /products/ai-agents-platforms | INFV | 57-word definition in source; live intro is not a definition |
| 01.3 | /products/ai-agents-platforms | INFV | 1 table in source, 0 live |
| 01.4 | /products/ai-agents-platforms | INFV | How-to-choose H2 in source only |
| 01.5 | /products/ai-agents-platforms | INFV | Cost H2 in source only |
| 01.6 | /products/ai-agents-platforms | PC | 12 FAQs vs the 6–8 target |
| 01.7 | /products/ai-agents-platforms | BLK | No named author is available |
| 01.8 | / → pillar | INFV | Link in source only |
| 01.9 | /services/ai-voice-agents, /services/ai-chatbots, /services/ai-knowledge-assistants, /services/custom-ai-development | PC | 2 of 15 service pages link to the pillar live; 5 of 15 in source |
| 01.12 | /products/ai-agents-platforms | NC | "Best AI agents for business": 0 mentions |
| 01.13 | /products/ai-agents-platforms | NC | "Custom AI agents for business": 0 mentions |
| 02.1 | /services/ai-agent-development | PC | 1 of 4 variations in an H2 (source only) |
| 02.2 | /services/ai-agent-development | NC | 5,764 core words in source (6,772 live) vs about 3,000 |
| 02.7 | /services/ai-agent-development | PC | FAQ and definition overlap with the pillar |
| 03.1 | /services/robotic-process-automation | PC | The H1 is plural; the singular intro is in source only |
| 03.2 | /services/robotic-process-automation | INFV | 58-word direct answer in source only |
| 03.3 | /services/robotic-process-automation | NC | 7,388 core words in source (7,865 live) vs about 3,000 |
| 03.5 | /services/robotic-process-automation | NC | No FAQ answer links to `/blog/bpa-vs-rpa-vs-workflow-automation` |
| 04.1–04.4, 04.6 | / | INFV | H2, intro sentence, phrases and links are in source only |

## L. NEXT work

| ID | URL | Status |
|---|---|---|
| 05.1 Dedicated pricing section | /services/ai-automation | CV (the keyword-matched heading is in source only) |
| 05.2 Price ranges | /services/ai-automation | BLK (owner decision 8) |
| 05.3 Engagement types | /services/ai-automation | CV |
| 05.4 Cost factors | /services/ai-automation | CV |
| 05.5 Pricing FAQ | /services/ai-automation | CV |
| 05.6 FAQ pair reused on the homepage | / and /services/ai-automation | PC (different question and answer on each page) |
| 05.7 Consistency | / and /services/ai-automation | CV |
| 05.8 Transparency | / and /services/ai-automation | CV |
| 06.1–06.10 Supporting blog | /blog/what-is-an-ai-automation-agency | NC (404, not created) |

## M. Owner decisions and missing information

1. **Pricing approval (decision 8):** whether to publish price ranges at all. If yes, approved "from" prices or ranges for:
   - discovery and assessment;
   - small workflow automation;
   - multi-system business automation;
   - custom AI agent or enterprise automation.

   Also state the currency and whether platform and AI usage costs are excluded.
2. **Engagement models:** confirm the four engagement types and names used on `/services/ai-automation`. They are currently in source, not live.
3. **Author information:** for the pillar and the future AIA-06 blog, the name, role and relevant experience of each author, a profile URL, and consent to be named. Without this, AIA-01.7 stays blocked and AIA-06.7 cannot be met.
4. **Business facts still unconfirmed:**
   - the site's own social or profile URLs (`sameAs`);
   - whether a postal address may be published for this brand.

   ("Founded 2022" and "1,000+ projects" were confirmed earlier and are not in question.)
5. **Deployment authorization:** 11 requirements are complete in source but not live.
6. **Scope confirmation:** whether the two extra homepage additions (the lead-generation sentence and the RPA service card) may stay, given the roadmap's limited-change rule.
7. **FAQ count on the pillar:** trim to 8, or accept 12.
8. **H1 wording for RPA:** the roadmap asks for the singular "robotic process automation service" in the H1. The H1 is currently plural "Services", which matches the "robotic process automation services" keyword. Confirm the change is wanted.

## N. Final verdict

**Overall AIA status: NOT COMPLETE.** 20 of 54 requirements (37.0%) are complete and verified on the live site.

| Group | Count | Requirements |
|---|---|---|
| Completed NOW | 14 of 36 | 01.2, 01.10, 01.11; 02.3, 02.4, 02.5, 02.6, 02.8, 02.9; 03.4, 03.6, 03.7, 03.8; 04.5 |
| Incomplete NOW | 22 of 36 | Not deployed: 01.1, 01.3, 01.4, 01.5, 01.8, 03.2, 04.1, 04.2, 04.3, 04.4, 04.6. Partial: 01.6, 01.9, 02.1, 02.7, 03.1. Not complete: 01.12, 01.13, 02.2, 03.3, 03.5. Blocked: 01.7 |
| Completed NEXT | 6 of 18 | 05.1, 05.3, 05.4, 05.5, 05.7, 05.8 |
| Incomplete NEXT | 12 of 18 | 05.6 (partial); 06.1–06.10 (not complete); 05.2 (blocked) |
| Blocked | 2 | 01.7 (author), 05.2 (price ranges) |

**Recommended execution order:**

1. **Authorize and deploy the current source build.** Then re-run this audit. This should move 11 NOW requirements to verified.
2. **Quick NOW fixes on the pillar:**
   - use "custom AI agents for business" naturally (01.13);
   - add a criteria-based answer to "best AI agents for business" with no rankings (01.12);
   - trim to 8 FAQs (01.6);
   - add pillar links from ai-voice-agents, ai-chatbots, ai-knowledge-assistants and custom-ai-development (01.9).
3. **RPA page:**
   - put the BPA-vs-RPA link inside the comparison FAQ answer (03.5);
   - after owner confirmation, make the H1 singular (03.1);
   - reduce to about 3,000 words (03.3).
4. **AI agent development page:**
   - add H2 coverage for the "automation" and "applications" variations and a criteria-based "best" framing (02.1);
   - remove the FAQs and definitions that duplicate the pillar (02.7);
   - reduce to about 3,000 words (02.2).
5. **Pricing:** use one identical FAQ pair on the homepage and `/services/ai-automation` (05.6). Add ranges only after owner decision 8 (05.2).
6. **Write AIA-06** `/blog/what-is-an-ai-automation-agency`:
   - define the term in the first 50 words;
   - cover what an agency does and does not do;
   - explain how to choose an agency;
   - include FAQs;
   - link to `/services/ai-automation`.

   Link it from the homepage FAQ. Keep the homepage as the commercial target for "AI automation agency".
7. **Add named authors** to the pillar and the new blog once the owner supplies author details (01.7, 06.7).
