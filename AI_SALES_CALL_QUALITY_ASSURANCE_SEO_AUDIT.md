# AI Sales Call Quality Assurance: SEO Audit and Implementation Report

**Date:** 16 December 2026
**Status:** Implemented and verified locally.
- I did not commit, push, merge or deploy, and created no pull request.
- Note: during this session, commit `218ece8` ("Add images and fact-check for ecommerce returns automation blog") appeared on the branch. It was made outside this session and includes the earlier ecommerce returns and three-way matching work. This article's files are uncommitted.

| Item | Value |
|---|---|
| Editorial score | **88 / 100** (section 20). The site's scoring script gives 100/100. |
| Length | About 2,950 words of running text and 443 words of FAQs (about 3,400). The 11 tables add about 1,490. |

---

## 1. Final article title

- **SEO title:** AI Sales Call Quality Assurance: A Guide | Clickmasters (55 characters)
- **H1:** AI Sales Call Quality Assurance: Scorecards, Evidence and Coaching (66 characters)

The brief's working title ("How to Score Conversations, Find Coaching Gaps, and Improve Follow-Up") was too long for the 70-character H1 limit. The final H1 keeps its three ideas: scoring backed by evidence, coaching, and follow-up through the CRM.

## 2. Final article URL

`/blog/ai-sales-call-quality-assurance`. The canonical is `https://clickmastersaiautomation.com/blog/ai-sales-call-quality-assurance`. The slug returned 404 on the live site before implementation and matches no existing route.

## 3. Final primary keyword

**AI sales call quality assurance.** It appears in:
- the title, meta description and H1;
- the first part of the intro;
- the definition sentence;
- 4 H2s ("What is…", "How … works", "Common … mistakes", "… roadmap");
- the slug and the figure's alt text.

The fallback, "AI sales call scoring", is used as a secondary phrase.

## 4. Secondary keyword map

All 11 secondary phrases appear verbatim (scoring script: 11/11).

| Phrase | Section |
|---|---|
| AI sales call scoring | Definition, calibration |
| sales call scorecard | Build the scorecard (H2 uses "sales call scorecard") |
| sales call evaluation criteria | Build the scorecard |
| sales call quality assurance | Throughout |
| AI call scoring | Evidence-based scoring (H2), calibration (H2) |
| discovery call scorecard | Scorecard table, worked example |
| calibrate AI call scoring | Calibration section |
| speaker diarization | Pipeline section |
| conversation intelligence | Definitions table |
| AI sales coaching | Coaching section (prose only; its search results lean toward role-play tools) |
| sales conversation analysis | Definitions section |

**Kept out of the title, H1, H2s and keywords field because other pages own them:**
- "AI call summaries", "CRM updates from calls", "call recording consent" and "AI meeting notes to CRM": the AI sales assistant product page.
- "AI quality assurance for customer support" and "auto QA scoring": the AI customer support software page.
- "voice agent accuracy testing": the voice agent testing post.
- "BANT questions": the lead qualification post.
- "audit scorecard": the inbound funnel audit post.
- "CRM automation", "sales automation" and "AI reporting automation": used only as anchor text to their own pages.

## 5. Search intent and target audience

- **Intent:** informational with commercial investigation. Readers want to know how AI reviews sales calls, how scorecards work, how accurate AI scoring can be, and how findings become coaching.
- **Audience:** sales managers and directors, RevOps, sales enablement, contact-center managers handling sales calls, and owners of businesses with recorded sales conversations.
- **The question the article answers:** how to review more calls consistently without treating an AI score as the truth.

## 6. Live blog audit findings

- I read https://clickmastersaiautomation.com/blog on 16 Dec 2026. It lists 34 posts.
- No post targets sales call QA, call scoring or sales scorecards.
- The posts with partial overlap:

| Post | What it covers | Overlap |
|---|---|---|
| ai-voice-agent-testing | Testing an AI voice agent: latency, turn-taking, misheard details, legal moments, cost | Different subject (the agent, not human reps). Linked once for testing the agent itself. |
| ai-agent-evaluation-checklist | Test sets, pass marks and sign-off for AI agents | The calibration method is related; linked for test sets and pass marks. Agreement measures for scoring are new here. |
| ai-automation-monitoring | Alerts and failure monitoring | Linked for pipeline alerts |
| how-to-automate-business-reporting | Data checks and scheduled reports | Linked for reporting checks; this article adds the QA-specific dashboard |
| inbound-lead-funnel-audit | Funnel audit with an "audit scorecard" | Different scorecard, for the funnel rather than calls; not linked, and "audit scorecard" avoided |
| lead-qualification-questions | Qualification question set | Linked as a source for qualification criteria |
| crm-erp-integration | Data sync between CRM and ERP | Not needed; the CRM link goes to the solution page |
| ai-governance-framework-growing-businesses | AI policy and oversight | Linked for written rules on use of scores |

The slug is unused.

## 7. Existing content overlap assessment

- **/products/ai-sales-crm/ai-sales-assistant** is the closest page. It covers AI call summaries, CRM updates from calls (reps approve), and an H2 on recording consent. This article does not repeat its consent section or its summary workflow. It links there once ("AI sales assistant") and keeps that page's rule that reps approve next steps written to the CRM.
- **/services/ai-voice-agents** positions voice agents as inbound-first phone agents that log calls. The article says a voice agent's calls can enter the QA loop with their own scorecard, and states plainly that a voice agent does not evaluate human reps.
- **/products/ai-customer-support/ai-customer-support-software** owns QA for support. This article is about sales calls only.
- **Copy overlap:** the scoring script found 2.1% overlap with the nearest sibling (ai-meeting-action-item-tracking).

## 8. Final differentiation strategy

The article covers the full ten-step QA and coaching loop from the brief. It adds things competitors leave out (section 9):
1. **Five results:** met, partly met, not met, not applicable and insufficient evidence, with rules for how each affects the score.
2. **Evidence:** an evidence record per criterion, plus a list of conditions that must produce "insufficient evidence" rather than a forced score.
3. **Call types:** a criteria-by-call-type matrix covering seven call types.
4. **Calibration:** a calibration procedure and a table of agreement measures, including chance-corrected agreement, false passes and false fails on critical criteria, human inter-rater agreement as the ceiling, drift, and evidence validity.
5. **Coaching:** a table that separates a recurring skill gap from a one-off mistake, a data problem and an unfair call.
6. **CRM:** a CRM field table with who writes and who owns each field. Scores never change deal stages on their own.
7. **Reporting:** a dashboard specification that reports exclusions, overrides and disagreement, not just averages.
8. **Responsible use:** privacy and responsible-use guidance by jurisdiction (US federal, Florida, UK, EU), with no universal legal statement.

## 9. Competitor research summary

Full notes: `02-competitor-research.md`. 7 of the 8 assigned pages loaded; CallScribe returned 404. Three more pages were added from searches: Aircall's QA guide, Gong's AI Call Reviewer help page and Revenue.io's scorecard guide.

| Page | Strength | Gap |
|---|---|---|
| Lumeor, AI sales call coaching | A quote and timestamp per rating, "insufficient evidence", AI compared with managers per criterion | No agreement measures or held-out set |
| Acta, AI scorecard for sales calls | "Not discussed" and N/A treated differently from zero; no use in performance reviews at first | Its own 0–2 scales; no calibration method |
| Samu, AI sales call scoring | Templates per call type; score inflation | No third state between met and not met |
| Revenue.io (coaching and scorecard guides) | An evidence rule per criterion; one coaching action | No CRM field model |
| Replicate Labs, Heed, Cresta, Aircall | Pipeline basics; QA at contact-center scale | Vendor claims (Aircall's "41%" has no source); little on transcript limits |

**Gaps across all of them:**
- no named agreement measures or critical false-pass and false-fail rates;
- no CRM write-back fields;
- no complete result model;
- no routine for detecting drift;
- little on transcript limits and call-type detection;
- no rules on using scores for employment decisions;
- no retention and redaction guidance.

**Not copied:** Samu's weight templates, Acta's scales and example, Lumeor's four-level scale and reschedule example, Revenue.io's evidence-rule table, Heed's headings, Aircall's question examples and Cresta's heading sequence. No vendor statistic is used.

## 10. Authoritative sources reviewed

Evidence: `06-evidence.md`. Independent fact check: `fact-check-2026-12-16.md` (39 claims).

| Source | Used for | Access |
|---|---|---|
| Microsoft Learn, Transparency Note: Speech to text | Causes of lower accuracy; "expect a certain level of inaccuracy"; speaker labels can't identify individuals; audio is personal information; test on your own calls | Full text |
| Amazon Transcribe, Call Analytics | Two-channel audio (agent and customer on separate channels) | Full text |
| McHugh 2012, Biochemia Medica (PMC) | Percent agreement may overestimate; calculate both percent agreement and kappa; kappa below 0.60 is inadequate (health research) | Full text |
| Zheng et al. 2023 (arXiv, NeurIPS D&B) | 2023 LLM judges "may be prone to" verbosity bias | Full text |
| Mäntyvaara et al. 2026, *Array* 30:100755 | 5,183 Finnish B2B calls; a temporal model identified a 60-second window with 78.4% AUC; bias audit. **Cited from the abstract only:** ScienceDirect and repository copies returned 403, so the methods and limitations were not verified and are not described. | Abstract via OpenAlex and Crossref |
| NIST AI 600-1, NIST AI RMF 1.0 | Confabulation definition; MAP 3.5 human-oversight outcome (voluntary framework) | Full text |
| Gong Help, Create a scorecard | AI suggests an answer the reviewer can keep or change; optional automatic review | Short quotes |
| HubSpot Knowledge Base (two pages) | Automatic transcription depends on seat type; inbound recording consent message | Short quotes |
| 18 U.S.C. § 2511(2)(d), Florida § 934.03 | One-party consent federally ("not unlawful under this chapter", with the criminal or tortious purpose exception); all-party consent in Florida | Full text |
| UK GDPR Articles 22A and 22C | "No meaningful human involvement"; safeguards to make representations, obtain human intervention and contest | Full text |
| ICO, monitoring workers | Tell workers before monitoring; a DPIA is sometimes required and recommended even when it isn't | Live site 403; read from Wayback copies dated 28 Nov and 4 Dec 2026 |
| EU AI Act Annex III 4(b) and Article 113 as amended | Worker monitoring and evaluation listed as high-risk; Annex III obligations from 2 Dec 2027 (Regulation (EU) 2026/1744, confirmed on the European Parliament Legislative Train) | AI Act Explorer; EUR-Lex did not load |

## 11. Keyword research findings

No keyword metrics tool was available (Ubersuggest is not authorized). Search volume, difficulty, CPC, traffic and rankings are **unavailable**, and none are claimed. The findings below come from 22 standard-mode searches (`03-keyword-research.md`), with intent judged from the types of page returned.

- **"AI sales call quality assurance":** informational, but contact-center guides dominate the results. The article's sales focus is the gap.
- **"AI sales call scoring":** the most sales-specific results.
- **"Sales call scorecard" and "sales call evaluation criteria":** build guides. Safe for headings.
- **Excluded as targets:**
  - "automated quality monitoring": mixes support QA, ML monitoring and manufacturing;
  - "sales call monitoring software": tool lists, and "monitoring" there means live listening;
  - "conversation intelligence for sales teams": product pages;
  - "CRM call logging automation": Zapier templates;
  - "sales coaching insights": generic coaching guides;
  - "call transcription speaker diarization accuracy": only patents came back.
- **Recording consent:** sources disagree on which US states require all-party consent, so the article names only Florida, from its statute.

## 12. Selected service destinations and their role

All three were checked live on 16 Dec 2026: each returned 200 and its canonical is its own URL. None was edited.

| Page | Role in the article | Anchor and location |
|---|---|---|
| /services/ai-voice-agents | Voice agents answer, route and log calls. Their calls can enter the QA loop with their own scorecard; they don't evaluate human reps. | "AI voice agent", definition section; related links |
| /services/ai-reporting-automation | Gathers stored results, builds dashboards, tracks criteria over time and alerts managers; verified figures first, AI narrative second | "AI reporting automation", reporting section; related links |
| /solutions/crm-automation | Matches calls to rep, contact and deal; logs outcomes; creates coaching and follow-up tasks with owners; records next steps; prevents duplicates; sends unmatched calls to a review queue | "CRM automation", CRM section; related links |

## 13. Internal links added

The script counts 15 unique contextual internal links, the minimum it requires. The rendered page has 46 internal hrefs, all returning 200.

| Anchor | Target |
|---|---|
| AI voice agent | /services/ai-voice-agents |
| AI voice agent testing | /blog/ai-voice-agent-testing |
| AI workflow automation | /services/ai-workflow-automation |
| lead qualification questions | /blog/lead-qualification-questions |
| AI agent evaluation checklist | /blog/ai-agent-evaluation-checklist |
| CRM automation | /solutions/crm-automation |
| AI sales assistant | /products/ai-sales-crm/ai-sales-assistant |
| AI meeting action item tracking | /blog/ai-meeting-action-item-tracking |
| sales automation | /solutions/sales-automation |
| AI reporting automation | /services/ai-reporting-automation |
| how to automate business reporting | /blog/how-to-automate-business-reporting |
| AI automation monitoring | /blog/ai-automation-monitoring |
| AI governance framework | /blog/ai-governance-framework-growing-businesses |
| AI strategy and advisory | /services/ai-strategy-advisory |
| free automation audit | /free-automation-audit (CTA in the site's approved wording) |

- FAQ answers contain no links, as the template requires.
- There are 17 external source links.

## 14. Final article structure

- H1: AI Sales Call Quality Assurance: Scorecards, Evidence and Coaching
- Intro, key takeaways
- H2 Why sales call reviews often fail (A)
- H2 What is AI sales call quality assurance? (B, approaches table)
- H2 How AI sales call quality assurance works (C, figure, 15-step pipeline table)
- H2 Build the right sales call scorecard (D)
  - H3 Five results, not two
  - H3 Critical and weighted criteria (illustrative weighted scorecard)
- H2 Evidence-based AI call scoring (E, evidence record, "insufficient evidence" conditions)
- H2 Different call types need different evaluation rules (F, 7-call-type matrix)
- H2 How to calibrate AI call scoring before you trust it (G, 10 steps, measures table)
- H2 Turn sales call scores into coaching (H, 9 steps, "what a low result might mean" table, example)
- H2 What a scored call writes to the CRM (I, field table)
- H2 Reporting: what a call quality dashboard should show (J, dashboard specification)
- H2 Illustrative example: one discovery call, start to finish (K, 13 steps)
- H2 Privacy, consent and who sees the scores (L)
- H2 Common AI sales call quality assurance mistakes (M)
- H2 AI sales call quality assurance roadmap, in seven phases (N, CTA)
- FAQ, 10 questions (O)

The rendered page has 23 H2s and 7 H3s, counting layout sections. All examples are labeled hypothetical, with fictional names: Jordan Lee, Sam Patel, Larkfield Logistics, Elena and Alex.

## 15. Metadata and structured data details

All of this comes from the existing blog template; no template code changed.
- Meta description: 152 characters.
- Canonical; `index, follow`; Open Graph type `article` with a 1200 px `og.webp`.
- Structured data:
  - BlogPosting: headline, datePublished 2026-12-16, Organization author as on other posts.
  - BreadcrumbList: Home > Blog > article.
  - FAQPage: 10 questions.
- Category "Business Growth Automation", so the post is listed under that topic on /blog.
- The template's "On this page" table of contents and related links.
- Sitemap: included automatically (`sitemap_blogs.xml`, 38 URLs). There's no menu entry, as intended since the menu redesign.

## 16. Featured image and diagram details

- **`call-qa-workflow`:** made with the site's image generator (`scripts/content-images/generate.mjs`) at 1920×2721, plus 960 and 2560 widths.
  - It shows six stages down the left (collect, transcribe, classify, score with evidence, manager review, coaching/CRM/reports), each with its exit path on the right.
  - Its closing line reads "A score is a claim. The quote is the evidence."
  - Its heading matches the H2 "How AI sales call quality assurance works".
  - It has descriptive alt text, and the template adds a text version below it.
- **`og.webp`:** 1200×630, with the labels "Score / Evidence / Coach".
- Readable at 390 px in the mobile screenshot.

## 17. Files created

- `content/blog/ai-sales-call-quality-assurance.ts`: the article
- `scripts/content-images/pages/blog-ai-sales-call-quality-assurance.mjs`: figure and OG definitions
- `public/images/blog/ai-sales-call-quality-assurance/`: call-qa-workflow (4 files) and og.webp
- `seo-content/blog-ai-sales-call-quality-assurance-seo/`: 02 competitor research, 03 keyword research, 06 evidence, fact-check-2026-12-16.md, image notes
- `AI_SALES_CALL_QUALITY_ASSURANCE_SEO_AUDIT.md`: this report

## 18. Files modified

- `content/blog/index.ts`: one import and one array entry
- `seo-content/blog.md`: one URL line

No existing article, service page, navigation, site metadata, robots, redirect or sitemap logic changed.

## 19. Lint, test, type-check and build results

| Check | Command | Result |
|---|---|---|
| Type check | `npx tsc --noEmit -p .` | Pass, no errors |
| Lint | `npx eslint` on the article, index.ts and the figure script | Pass, no warnings |
| Tests | No test suite covers blog content in this repository | Not applicable |
| Production build | `NEXT_DIST_DIR=.next/score npx next build` (IPv4 first) | Pass, exit 0; page prerendered as SSG |
| Scoring script | `blog-score.mjs ai-sales-call-quality-assurance` | 100/100. The first run scored 96: 14 links and "speaker diarization" missing. After the fixes: 15 links, 11/11 secondary phrases, Flesch 50.8. |
| Rendered page | `next start` on :3127 plus verification script | 200; one H1; title, meta, canonical, OG, BlogPosting, BreadcrumbList and FAQPage (10) correct; 3 images, none missing alt; 46 internal hrefs all 200; in the sitemap and on /blog |
| Layout | Headless Chrome at 1440, 820 and 390 px | No page overflow, CLS 0, no console errors, no failed requests. The 8-column call-type table scrolls inside its own container on mobile. |
| External links | curl on all 17 | 200 for all except ico.org.uk (403 to automated requests; content checked through Wayback copies) |

**Fact check:** 9 required and 8 optional fixes, all applied.
- **Required:**
  1. Named the 0.60 kappa cut-off and noted it comes from health research.
  2. Hedged the verbosity-bias claim and completed the quote.
  3. Corrected the paraphrase of the paper's 78.4% AUC.
  4. Attributed the UK safeguards to Article 22C, with its own link.
  5. Strengthened the ICO DPIA wording.
  6. Renamed the coaching-section rep to Alex, so the two examples don't conflict.
  7. Stopped writing an undated next step to the CRM in the worked example.
  8. Changed "enquiry" to "inquiry".
  9. Described NIST's MAP 3.5 as a voluntary outcome.
- **Optional:**
  - wording fixes ("agrees on an agenda"; "paper", not "review");
  - completed the worked example's criteria;
  - softened the Florida wording;
  - named a jurisdiction in the FAQ;
  - made the FAQ's CRM API point match the body;
  - "usually contain personal data".

## 20. SEO score with category breakdown

This is an editorial assessment, not a ranking prediction.

| Category | Max | Score | Reason |
|---|---:|---:|---|
| Keyword research and search-intent alignment | 15 | 13 | −2: no verified metrics; the primary term's results lean toward contact-center QA, so it may be harder to rank for than the sales-specific "AI sales call scoring" |
| Competitor research and differentiation | 10 | 9 | −1: Lumeor and Acta already cover evidence and N/A; the differentiation is calibration, CRM, reporting and responsible use |
| Content depth and practical usefulness | 20 | 18 | −2: no downloadable scorecard template; audio-based signals (tone, pace) are flagged but not covered in depth |
| Technical accuracy and source quality | 10 | 9 | −1: the research paper is cited from its abstract only; the ICO page and EUR-Lex could not be loaded directly |
| Internal linking and service relevance | 10 | 8 | −1: exactly at the script's 15-link minimum. −1: no existing page links here yet (the brief forbids editing them) |
| On-page SEO | 10 | 9 | −1: the title's "A Guide" is generic |
| Technical SEO and structured data | 10 | 10 | None |
| Readability and user experience | 10 | 8 | −2: 11 tables, including an 8-column matrix that scrolls sideways on mobile; long page |
| Conversion relevance | 5 | 4 | −1: one CTA near the end; no mid-article prompt |
| **Total** | **100** | **88** | |

**Final editorial score: 88/100**, scored after verification.

## 21. Remaining limitations and recommendations

These are recommendations only; none of them has been done.

1. **Inbound links (owner decision):** add a link to this post from:
   - the "How to Measure an AI Sales Assistant" section of /products/ai-sales-crm/ai-sales-assistant;
   - the reporting examples on /services/ai-reporting-automation;
   - /blog/ai-voice-agent-testing ("where to go next").
2. **Research paper:** once the full text is accessible, check its methods and limitations, and whether it compares models with human raters. Update the calibration section if it does.
3. **Keyword metrics:** connect a keyword tool or check Google Search Console after deployment. Consider moving "AI sales call scoring" into the title if it proves stronger.
4. **Sources to recheck when the article is updated:**
   - the EU AI Act dates on EUR-Lex;
   - the ICO guidance on the live site;
   - HubSpot seat rules;
   - Gong scorecard behavior.
5. **Possible additions later:** a downloadable discovery call scorecard and calibration worksheet; a short section on audio-based signals once a verifiable source is found.
6. **Nothing committed, pushed, merged or deployed by me, and no pull request.**
