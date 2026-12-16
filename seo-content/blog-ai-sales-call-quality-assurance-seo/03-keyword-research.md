# 03 — Keyword and search-intent research: AI sales call quality assurance

- Date: 2026-12-16
- Planned blog scope: an informational guide to running quality assurance on sales calls with AI, for US small and mid-size B2B sales teams. It runs from recording and transcription (with speaker labels) through a sales call scorecard, evidence-based scoring, call types, accuracy and calibration against human reviewers, coaching, what goes into the CRM, QA reporting, a worked example, privacy and consent, mistakes and a roadmap.
- Method: 22 WebSearch queries, mode "standard", run 2026-12-16 (the 20 requested plus 2 support queries). I read result titles and snippets but fetched no pages. I checked the repo for keyword ownership by grepping `content/` for every candidate phrase and reading the keyword fields, header comments and relevant sections of: `content/products/ai-sales-crm/*.ts` (all five) and the parent `content/products/ai-sales-crm.ts`, `content/products/ai-customer-support/ai-voice-agent.ts`, `content/products/ai-customer-support/ai-customer-support-software.ts` (found by the grep: it owns support QA), `content/services/ai-voice-agents.ts`, `content/services/ai-reporting-automation.ts`, `content/Solutions/crm-automation.ts`, `content/Solutions/sales-automation.ts`, and the blogs `ai-voice-agent-testing.ts`, `ai-agent-evaluation-checklist.ts`, `inbound-lead-funnel-audit.ts`, `lead-qualification-questions.ts`, `how-to-automate-business-reporting.ts` and `ai-meeting-action-item-tracking.ts` (found by the grep).

## Read this first: limits of this research

1. **No keyword tool with real metrics was available.** Search volume, keyword difficulty, CPC, trend and ranking data are **unavailable** for every term in this file. None are estimated. Do not add numbers here unless a named source supports them.
2. **The WebSearch tool is not Google.** It returns a US-only result set from its own index. **Result order is not rank data**, so do not read it as Google positions. No featured snippet, People Also Ask or related-searches data was available. The FAQ questions below come from result titles and snippets, the sub-topics results answer, and question queries I ran myself.
3. The "dominant intent" and "page types" columns are judgements based only on the types of page returned.
4. Every fact quoted from a snippet is a lead only. Re-verify it on the primary page before it goes into the article (research-and-scoring standard). Leads seen, almost all vendor marketing with no visible method: CloudTalk "manual QA reviews 1 to 3% of calls" and "$9/user/month" call-scoring add-on; Aircall's "all 300 calls, not 6" example and "10-15 calls per agent per week" manual review; Gong "updates to the AI model for AI Call Reviewer (Scorecards) on January 27, 2026"; a JustCall/eesel-type guide's "run the new scorecard against 100 to 200 calls" for calibration and "the 10% of calls where AI scoring is uncertain"; "5 to 8 criteria per call type" (scorecard guide); Revenue.io "a rubric is a coaching aid, not a validated predictor of win rate"; Demodesk "talk ratio 40/60 in the customer's favour" vs Salesforce Trailhead "60/40 listen-talk ratio" (they agree in direction; check wording); Gartner abstracts (QA "overemphasize rep behavior adherence and procedural compliance"; "only 19% of organizations cite rep performance as the main source of QA value", which is service QA, not sales); HubSpot "28% higher win rates" for formal coaching; MySalesCoach 2025 "14% receive no coaching, 39% say it is too generic"; Salesforce State of Sales "83% vs 66% revenue growth" (vendor survey, correlation only); IBM "speech recognition and sentiment analysis might not always be 100% accurate"; Dialpad "Quality Calls" criteria (length, external connection, business-related); Aircall scoring triggered by call tags; Kore.ai calibration sessions with "AutoQA AI Justification". Do not use any percentage or win-rate claim unless the primary source and its method are opened.
5. **No independent accuracy benchmark** for AI call scoring or for speaker diarization on phone audio was found. The diarization query (#16) returned only USPTO patents. Section G must not state an accuracy figure for any tool.

## Queries run (22)

| # | Query | Page types returned | Dominant intent | Use |
|---|---|---|---|---|
| 1 | AI sales call quality assurance | Aircall "AI quality assurance call center" guide (3 locales), NICE "AI call quality monitoring", Dialpad help "AI Spotlight: Quality Calls", Quo and Aircall "what is AI call scoring", a Frontdesk "sales QA" page, JustCall best-practices and "automated call monitoring software" posts, CloudTalk "best AI call scoring software", a Hugging Face essay on call-centre QC, a SoftwareOne product listing | **Mixed**: informational guides, but the guide set leans **contact-centre QA**; sales-specific pages are a minority | **Primary** (see Decision 1); differentiate hard on "sales" |
| 2 | sales call quality assurance | HubSpot "what is call quality", Gartner abstract, MaestroQA "how QA is transforming sales", Dialpad "call center quality assurance" (3 locales) + QM feature page, Process Street "call center sales QA form", Kixie "call QA scorecard template", CallRail "call quality score", Gong "ultimate call scoring checklist", CloudTalk QA call monitoring, a podcast episode | Informational, but **split**: sales QA, contact-centre QA, and CallRail's "call quality score" (marketing lead quality, a different meaning) | Secondary in prose (A, B). Shows the "sales vs support criteria differ" angle |
| 3 | AI sales call scoring | Aircall "what is AI call scoring" (3 locales) + feature post, Quo, JustCall product + glossary + Challenger-method post, Gong help "AI for scoring", CloudTalk listicle, Taskade converter, Revenue.io discovery scorecard template + glossary, Orum help "AI scorecards", Cresta guide | **Informational (what it is, how it works)** with heavy product layer; the closest sales-specific SERP | **Lead secondary**; fallback primary |
| 4 | AI call scoring | Quo, Aircall, JustCall, Gong help (x2), CloudTalk product + listicle, Apify actor, Cresta guide, ContractorMag "What AI call scoring still needs a human to hear", TechRound, SteerCRM help, Ringover, Voiso, RingCentral, Revenue.io | Commercial investigation + definitional; **not sales-specific** (support, receptionists, trades) | Secondary in prose (B, G). Not in headings without "sales" |
| 5 | sales call scorecard | Gong help "All about scorecards" (x2), Claap, Speak AI template, HubSpot "sales team assessment scorecard", Revenue.io "build a scorecard" + discovery template, Skipcall tool, Qwilr, Taskade, ZoomInfo "sales rep scorecard", Highspot, HiveDesk template (x2), Cleverly cold-calling QA scorecard, Kixie, Sales Enablement Collective "discovery call scorecard", Laxis, Teamgate, Analytics-365, Outdoo guide, Prospeo "build one that works (2026)", a Google Doc | **Informational / template**: build guides and downloadable templates | **Secondary, heading-safe** (D). Watch the split with "sales rep scorecard" (KPI scorecards for reps, not calls) |
| 6 | sales call evaluation criteria | Close "sales call evaluation" + call review checklist PDF + junior-rep post, ATD "raise the bar on every sales call", Purdue agribusiness, Gong checklist, Inc. "8 questions for evaluating reps", Salesforce Trailhead, MarketingProfs, Sales Gravy "Buyer's Score Card", Google Docs/Sheets | **Informational**: criteria lists from sales trainers and CRMs; few AI pages | Secondary (D, E) |
| 7 | sales call monitoring checklist | CBS News, Gong checklist (x4 mirrors), CloudTalk coaching plan, Revenue.io evaluation checklist, Scribd, checklist.com PDF, Lumiform templates (x2), Balto, Close PDF + "call monitoring: listen, whisper, barge", Salesforce, JustCall | Informational (checklist/template); "monitoring" also means **live listen/whisper/barge** | Prose only (D, mistakes). Do not target "monitoring" (live-supervision meaning) |
| 8 | automated call evaluation | Aircall support + developer docs "QA & Call Evaluations", USPTO patents (x3), Google Patents, AWS Contact Center "automatically evaluate agent interactions using Amazon Connect APIs", JustCall, Apify, ACL paper, Revinate (hotels), CX Today (x2), CloudTalk, Enreach (contact centre), CallMiner | **Contact-centre / product docs**; patents and APIs | Prose only once (B approaches table). Not a target |
| 9 | automated quality monitoring | USPTO patents, monday.com and Zendesk "automated quality management", arXiv (industrial), Databricks MLflow, Fraunhofer, McKinsey, Cresta guide, AWS SageMaker data quality, O'Reilly data-quality book, GitHub, Google Cloud, Fin "monitor AI agent quality" | **Off-topic / multi-domain**: customer-service AQM, data/ML monitoring, manufacturing | **Excluded**. Support QA (AQM) at best, and it brushes the owned "AI quality assurance for customer support" |
| 10 | sales conversation quality monitoring | Microsoft Dynamics 365 conversation intelligence docs (x3), RingCentral, Vonage, HubSpot "best conversation intelligence software" (x4 variants), Salesforce CI software, Dialpad QM (x2) + "Gong alternatives", CallMiner sales effectiveness, Pipedrive, Demodesk metrics benchmarks, Call Centre Helper | Commercial investigation (CI software lists, product docs) | **Excluded** as a target; HubSpot's "sales CI = coaching, contact-centre CI = QA and compliance" split is a useful framing lead for B |
| 11 | AI sales coaching | Salesforce "AI sales coaching: a complete guide" (2 locales), RingCentral, DEV, Aircall (2), Pipedrive, Highspot (2), Rox (2), Whatfix "6 best tools", Revenue.io, YC launch (Demodesk), Salesmate, Cirrus Insight, Outreach, Reply.io, Duke career blog, TechnologyAdvice, Demand Gen Report, Programming Insider | Mixed informational + commercial; **a large share is AI role-play / practice tools**, not call review | Secondary in **prose** (H). Not a heading target (pulls toward role-play software) |
| 12 | sales conversation analysis | USPTO patents (x2), Salesforce CI guide + software, IBM "what is conversation intelligence", ZoomInfo "sales call analysis", Pipedrive, Microsoft Dynamics docs (x2), Zoom CI guide (2), Gong Labs manifesto, CallMiner (2), Zapier template, Revenue.io | Informational (CI definition) + commercial | Prose (B, J). "Conversation intelligence" is the category name to define in B |
| 13 | sales call performance analysis | Purdue, ATD (x2), Salesmate, ZoomInfo, CloudTalk (x2), HubSpot "sales call reports", EY (banking), Revenue.io call analytics guide, Allego metrics, Bain "better questions, better sales calls", CallRail, Dialpad, Dovetail templates, Nextiva, WebFX | Informational (metrics, post-call review, call reports) | Prose (J). Shows that "call analytics" metrics (talk ratio, question rate, monologue) sit beside scorecards |
| 14 | conversation intelligence for sales teams | Zoom CI guide (2 locales), Salesforce CI software page (9 locale variants) + "what is conversation intelligence" blog | **Commercial**: platform-owned product pages | **Excluded** as a target. Use "conversation intelligence" generically once in B |
| 15 | sales coaching insights | Salesforce, Salesloft coaching platform, HubSpot sales coaching (2), Freshworks, Outreach, Highspot (2), Forrester, Mindtickle, Zendesk, Close, RAIN Group | Informational (generic coaching guides) | **Excluded** as a target; "coaching insights" fine in prose (H) |
| 16 | call transcription speaker diarization accuracy | **Only USPTO patents** (10) on diarization and labelling of call audio | Technical / patent; no benchmarks | **Excluded** as a target. "speaker diarization" in prose once (C, G) with a plain gloss ("which speaker said what") |
| 17 | CRM call logging automation | Zapier automation templates (11), Nutshell "5 ways to log sales calls in your CRM", Zoho One, HubSpot call logging app (2), RingCentral App Connect | **Transactional / how-to-configure** (templates and product features) | **Excluded** as a target; also crowds CRM-owned phrases. Prose once in I ("call logging") |
| 18 | sales call monitoring software | JustCall, Close (3), Salesforce recording strategies, Zendesk (2), RingCentral (3), Nutshell, CallRail, CloudTalk (2), Quo (2), GetApp category, Aircall | **Commercial investigation**: tool listicles and feature pages | **Excluded** (tool lists; live-monitoring meaning) |
| 19 | how to calibrate AI call scoring | Retell glossary "call calibration", JustCall calibration + agent-scoring automation posts, Dialpad "what is call calibration" (4 locales), Aircall AI QA, UNT web archive (howto.gov contact centres), Kore.ai docs "calibration sessions", Kixie "calibration call agreement hides your worst criterion", Demodesk "configure scorecard scoring criteria for AI evaluation", Quo, Observe.AI glossary, Medallia docs, eesel "support QA calibration" | **Informational (how-to)**; contact-centre calibration practice adapted to AI | Secondary (G). Real question for FAQ |
| 20 | can AI score sales calls accurately | Aircall what-is + AI QA (several locales), JustCall glossary + Challenger post, Claap, Quo, Gong help, CloudTalk, Cresta guide, Apify, Revenue.io | Informational (question) with vendor framing; consensus: **objective yes/no criteria score well, subjective criteria (empathy) need a person; scorecard wording and transcript quality drive accuracy** | FAQ + G. Supports the "evidence-based scoring" angle (E) |
| 21 | sales call recording consent laws two-party states (support) | Constant Contact KB, Revenue.io, Wikipedia, Vonage, Gong, Kixie (2), 800.com, tl;dv (2), NICE, Vibe, Rev | Informational (legal explainer) | L only, body. **State lists disagree across sources** (Gong 10 states; Kixie 11 incl. Illinois; Constant Contact adds Connecticut and a "conditional" group). Do not publish a state list without opening statutes |
| 22 | sales QA program for sales teams (support) | MaestroQA, CloudTask (slides + blog), Aircall support-QA programme, Telvista, Gartner abstract, Zendesk and Pipedrive support-QA programmes, Revenue.io glossary, Dialpad sales coaching | Informational, mostly **support** programmes | Roadmap (N) framing only |

Not queried separately (lower confidence): "discovery call scorecard", "sales call QA", "call calibration", "talk to listen ratio", "MEDDIC/SPICED scorecard", "inter-rater reliability", "AI sentiment analysis sales calls". Pages in #3, #5, #12, #13 and #19 use these phrases.

## Observations

### Who answers these queries
- **Cloud phone and call-QA vendors** (Aircall, JustCall, CloudTalk, Dialpad, Quo, Kixie, Ringover, Voiso) dominate "AI call scoring", "AI sales call quality assurance" and "can AI score sales calls accurately". Their guides are definitional, short on method and end in a product pitch. Several are written for contact centres and relabelled for sales.
- **Revenue intelligence platforms** (Gong, Revenue.io, Orum, Demodesk, Salesforce, Microsoft Dynamics, Zoom, HubSpot) own "sales call scorecard", "conversation intelligence" and the scorecard help docs.
- **Sales trainers and CRMs** (Close, ATD, Purdue, Salesforce Trailhead, Sales Gravy, Inc.) own "sales call evaluation criteria". Almost no AI.
- **Contact-centre QA vendors** (NICE, Cresta, CallMiner, Observe.AI, Kore.ai, Medallia, MaestroQA) own calibration, "automated call evaluation" and "automated quality monitoring". Their calibration method (AI vs human scores on the same calls, then fix the criteria) is the best available how-to and is transferable to sales.
- **The gap.** No result in the set joins the parts: a sales-specific scorecard written as evidence rules, AI scores tied to transcript quotes, calibration against managers, scores kept out of pay and discipline decisions, and what reaches the CRM. Vendor-neutral, method-first, and honest about what AI cannot judge is the slot this article can take.

### Terminology notes (check before writing)
- **Quality assurance (QA)** vs **call monitoring**: in this SERP "monitoring" often means live supervision (listen, whisper, barge: Close #7, CloudTalk #18). QA here means reviewing completed calls against a scorecard. Say so once in B.
- **Call scoring** vs **lead scoring** vs **call quality score**: "call scoring" grades the rep's conduct on a call; "lead scoring" grades the prospect (owned by `/products/ai-sales-crm/ai-lead-management-software` as "AI lead scoring"); CallRail's "call quality score" grades marketing-call lead quality. Never write "scoring" without "call" nearby in headings.
- **Call quality** can also mean audio quality (VoIP jitter, dropped calls). Avoid "call quality" alone in headings; use "sales call quality assurance".
- **Speaker diarization** = separating who spoke when, then labelling rep vs prospect. Gloss it in plain words; patents (#16) describe the "blind" separation then role assignment pattern. No accuracy numbers.
- **Calibration** has two meanings: QA calibration (people and AI agreeing on how to score the same call) and statistical probability calibration (confidence matching accuracy; used on `/blog/saas-customer-health-score` and `/blog/support-ticket-triage-automation`). This post means the first; say so.
- **Conversation intelligence (CI)** = the software category (recording, transcription, analysis). Use as a category name in B, not as a target.
- Scorecard frameworks named in results: BANT, SPICED, MEDDIC, Challenger. Mention as inputs only; `/blog/lead-qualification-questions` owns "BANT questions".

### Recurring sub-questions (question-style long-tails)
1. What is AI sales call quality assurance, and how is it different from contact-centre QA?
2. What is AI call scoring, and how does it work? (record, transcribe, label speakers, score against a rubric)
3. What should a sales call scorecard include, and how many criteria? (5 to 8 per call type in one guide; one call type first)
4. How do you write scoring criteria an AI can apply? (observable behaviour, yes/no, evidence rule per criterion)
5. Can AI score sales calls accurately? Which criteria can it score and which need a person?
6. How do you calibrate AI call scoring against managers? (same calls, compare, fix low-agreement rows, recalibrate)
7. How does transcription and speaker labelling affect scores?
8. Do discovery, demo, renewal and cold calls need different scorecards?
9. How do you turn scores into coaching without turning them into surveillance?
10. What goes into the CRM from a scored call? (and who approves it)
11. What should managers report on? (score trends by criterion, agreement rate, disputes, coverage)
12. Do you need consent to record and score sales calls? Who may see the scores?
13. Can AI call scores be used in performance reviews or pay decisions?
14. What is the difference between call monitoring and call scoring?

## Repo keyword ownership

### Owned elsewhere: keep out of our title, H1, H2s and `keywords` field (body text and anchor text only)

| Phrase | Owner (file) | Treatment in our post |
|---|---|---|
| AI call summaries, AI meeting notes to CRM, **CRM updates from calls**, **call recording consent**, AI follow-up emails, AI meeting prep, **how to measure an AI sales assistant**, AI sales assistant, AI assistant for sales reps, AI sales agent, AI SDR, AI sales copilot, AI outreach review, sales email rules, AI training on CRM data | `/products/ai-sales-crm/ai-sales-assistant` (`aiSalesAssistantKeywords`; H2s "Call Recording Consent and AI Note-Takers", "CRM Updates From Calls Without Polluting the Record", "How to Measure an AI Sales Assistant") | Section I heading must not say "CRM updates from calls"; suggest "What a Scored Call Writes to the CRM". Section L heading must not say "call recording consent"; suggest "Privacy, Consent and Who Sees the Scores". Section J must not say "how to measure". Anchor "CRM updates from calls" (from I) or "call recording consent" (from L) for one link to the product page |
| AI quality assurance for customer support, **auto QA scoring**, AI agent assist, measuring AI in customer support, help desk AI | `/products/ai-customer-support/ai-customer-support-software` (keywords; H2 "AI Quality Assurance for Customer Support") | Never use bare "AI quality assurance" or "auto QA" in headings or keywords; always "sales call". One anchor link from B or L ("AI quality assurance for customer support") for the support-side version |
| AI voice agent, AI voice agent software, AI phone agent, AI calling agent, AI voice assistant, AI voice agent human handoff, AI voice agent data privacy, AI voice agent disclosure and consent, AI voice agent containment rate | `/products/ai-customer-support/ai-voice-agent` | If F mentions AI voice agent calls as a call type, body only; one anchor to the product or service |
| AI voice agent development (services), custom AI voice agent, **ai call handling**, AI receptionist development, after hours AI answering | `/services/ai-voice-agents` | Avoid "AI call handling". Anchor "AI voice agents" for a link from F |
| AI voice agent testing, voice AI testing checklist, test AI phone agent, **voice agent accuracy testing**, voice agent call transfer testing | `/blog/ai-voice-agent-testing` | Do not use "accuracy testing" phrasing in G's heading; say "accuracy and calibration" of call scores. Link only if F covers voice-agent calls |
| AI agent evaluation checklist, AI agent evaluation, how to test AI agents, AI agent evaluation metrics (owned by the agent-development product), AI agent shadow mode, AI agent pass rate, pass^k | `/blog/ai-agent-evaluation-checklist`, `/products/ai-agents-platforms/ai-agent-development` | G and N must not re-teach the general test-set / pass-marks / shadow-mode method; keep calibration call-scoring-specific. One link from G or N |
| inbound lead funnel audit, lead response time audit, lead routing audit, lead source tracking, inbound lead qualification, lead follow-up process; H2 "Inbound lead funnel audit **scorecard**" | `/blog/inbound-lead-funnel-audit` | "Scorecard" is free when qualified as "sales call scorecard". Never "audit scorecard" or "lead scorecard". Do not re-teach funnel metrics in J |
| lead qualification questions, sales qualifying questions, **BANT questions**, lead qualification checklist, how to qualify inbound leads, AI to human handoff | `/blog/lead-qualification-questions` | D may name BANT/SPICED/MEDDIC as frameworks a scorecard can reflect; no question bank. One anchor link from D |
| AI lead scoring, lead management system, lead routing software, speed to lead | `/products/ai-sales-crm/ai-lead-management-software` | Never "lead scoring"; this post is call scoring |
| AI reporting automation, automated management reporting, KPI report automation, automated KPI reporting, AI-generated report summaries, automated dashboard reporting | `/services/ai-reporting-automation` | J heading: "QA Reporting for Sales Managers" or similar, not "automated reporting". Anchor for one link from J |
| how to automate business reporting, business reporting automation, scheduled report delivery, AI report summaries, semantic layer | `/blog/how-to-automate-business-reporting` | Avoid; optional link from J for scheduled QA reports |
| CRM automation, CRM workflow automation, automated CRM, CRM data hygiene automation, CRM lead routing | `/solutions/crm-automation` (its card "Activity Logging and AI Notes") | I body only; anchor "CRM automation" |
| AI CRM software, CRM data hygiene, CRM data enrichment, CRM with AI | `/products/ai-sales-crm/ai-crm-software` | Avoid |
| sales automation, sales pipeline automation, B2B sales automation, discount approval workflow | `/solutions/sales-automation` | Avoid; optional link from N |
| AI sales automation software, automated sales sequences, sales process automation | `/products/ai-sales-crm/ai-sales-automation-software` | Avoid |
| AI sales CRM, AI sales platform, sales pipeline management software | `/products/ai-sales-crm` (parent) | Avoid |
| AI meeting action item tracking, meeting notes to tasks, action item owner and due date | `/blog/ai-meeting-action-item-tracking` | Next steps found in a call are scored in E, not extracted into tasks; link once from I if tasks are mentioned |

### Scope and positioning constraints found in owner files (affect wording, not just keywords)
- **Reps approve every CRM update** (`ai-sales-assistant.ts`, rules and "What the Assistant Does and What Reps Keep"): summaries are filed as notes; stage, amount and close date are never changed without the rep's approval; the rep confirms which deal a call belongs to. Section I must follow this: QA scores and flags are stored as a QA record or note, and any field suggestion from a scored call waits for the rep.
- **AI QA scores are never used on their own for decisions about staff** (`ai-customer-support-software.ts`: "never used on their own for decisions about pay, discipline or dismissal"; "the team knows what is scored and how"). Apply the same rule to sales reps in H, L and M. That page cites the EU AI Act listing worker-monitoring/evaluation AI as high-risk "from 2 December 2027" and UK safeguards on solely automated significant decisions. **Re-verify on EUR-Lex and the ICO before reusing**; the research standard forbids carrying the fact over.
- **Do not re-teach the sales assistant's consent section** (federal one-party rule, Florida all-party example, HubSpot Notetaker / Teams / Google Meet / Gong consent settings). Section L should cover what is new for QA: telling reps and prospects calls are analysed and scored, who can see scores, retention of recordings and scores, and the all-party question in one line with a link. `ai-meeting-action-item-tracking.ts` deliberately names no all-party states (unverified); the SERP (#21) shows the lists disagree. Name none unless statutes are opened.
- **Do not reuse the Microsoft quote** on sentiment as "a supporting signal only" (already on the sales assistant page). Find a different primary source for G if needed.
- **Voice agents are inbound-first** (`services/ai-voice-agents.ts`: "inbound calls first; outbound only to people who have given the right consent"; product page: callers can always reach a person, the agent says it is AI at the start). If F lists AI voice agent calls as a call type to QA, frame them as inbound calls and keep these controls.
- **Measurement split**: the sales assistant page measures admin time, follow-up speed, field completeness and suggestion rejection rate. J must measure QA itself: coverage, score by criterion over time, AI-vs-manager agreement, disputed scores, calls routed to human review.
- **Calibration split**: `/blog/support-ticket-triage-automation` and `/blog/saas-customer-health-score` cover confidence/probability calibration. G covers QA calibration (agreement between AI and human scorers on the same calls). Do not repeat their method.
- Site-wide blog rules seen in every blog header: no Clickmasters prices, statistics, client names or results; worked example labelled illustrative; no links inside FAQ answers; vendor facts dated and sourced.

### Free to use (no owner found in `content/`)
AI sales call quality assurance, sales call quality assurance, AI sales call scoring, AI call scoring (prose), sales call scorecard, sales call evaluation criteria, evidence-based scoring / evidence rule, call calibration, calibrate AI call scoring, AI vs human scorer agreement, speaker diarization, call transcription, conversation intelligence, sales conversation analysis, sales call performance analysis, AI sales coaching, coaching insights, discovery call scorecard, call types (discovery, demo, renewal), QA coverage, sales QA program. (Grep for "call scor", "scorecard", "quality assurance", "sales coaching", "conversation intelligence", "diarization", "call monitoring", "calibrat" found only the owners listed above.)

## Decision 1: primary keyword

**Recommended primary: "AI sales call quality assurance".**

- **Why this term.** It names the planned scope exactly: a QA programme (pipeline, scorecard, calibration, coaching, CRM, consent), not only the scoring step. Its SERP (#1) is informational guides, which is the right format, and no page on the site owns it.
- **The risk.** The SERP leans contact-centre (Aircall's call-centre QA guide, NICE, Dialpad). Win the sales-specific slot by using "sales call" in every heading that carries the term, sales call types (discovery, demo, renewal), and sales criteria (next step with a date, discovery depth, qualification). Never shorten to "AI quality assurance" or "auto QA" (owned by the support software page).
- **Lead secondary: "AI sales call scoring"** (#3). The most sales-specific SERP of all, informational with a product layer. Use it in B, E and G and in the meta description.
- **Fallback primary if the team prefers the narrower, more sales-specific SERP: "AI sales call scoring".** Then use "AI sales call quality assurance" in A and N only.
- Slug: `ai-sales-call-quality-assurance` (fallback: `ai-sales-call-scoring`).
- Spelling: "quality assurance" in the title, H1 and keywords; "QA" allowed in body after first expansion, and in H2s as "sales call QA" if space is tight.

## Decision 2: secondary phrases (each natural enough to appear verbatim in body text)

| # | Phrase (verbatim) | Where | Why |
|---|---|---|---|
| 1 | AI sales call scoring | B, E, G | Most sales-specific SERP (#3); lead secondary |
| 2 | sales call scorecard | D, K | Template/build SERP (#5); heading-safe when qualified |
| 3 | sales call evaluation criteria | D | Trainer/CRM SERP (#6); bridges classic sales review and AI |
| 4 | sales call quality assurance | A, B | Head term without "AI" (#2); natural in the definition |
| 5 | AI call scoring | B, G | Generic term in vendor guides (#4); prose only |
| 6 | evidence rule (for each criterion) | E | Revenue.io advice in #5; the core of section E |
| 7 | calibrate AI call scoring | G | How-to SERP (#19); FAQ question |
| 8 | speaker diarization | C, G | Transcript dependency (#12, #16, #20); gloss in plain words |
| 9 | conversation intelligence | B | Category name (#12, #14); once or twice |
| 10 | AI sales coaching | H | Mixed SERP (#11); prose only |
| 11 | sales conversation analysis | B or J | Informational SERP (#12); prose |
| 12 | discovery call scorecard | D, F | Seen as titles in #3 and #5 (Revenue.io, Sales Enablement Collective) |

Use once each in prose (not headings): "automated call evaluation", "call monitoring" (to separate live listening from QA), "call calibration", "coaching insights", "sales call performance analysis", "call logging", "talk-to-listen ratio" (only if sourced).

## Decision 3: keyword-to-section map

| Section | Heading direction (no owned phrases) | Primary / secondary phrases | Question long-tails answered |
|---|---|---|---|
| A Intro | (no H2; opening paragraphs) | **AI sales call quality assurance** in the first 100 words; sales call quality assurance; one line separating it from contact-centre QA | Q1 |
| B Definition + approaches table | "What Is AI Sales Call Quality Assurance?" then a table "Manual Review, Keyword Rules, AI Scoring and Human Review Compared" | AI sales call quality assurance, AI sales call scoring, AI call scoring, conversation intelligence, automated call evaluation (once), call monitoring vs QA; anchor "AI quality assurance for customer support" (support version) | Q1, Q2, Q14 |
| C 15-stage pipeline | "The AI Sales Call QA Pipeline in 15 Stages, From Recording to Coaching" | recording and notice, transcription, speaker diarization, call-type tagging, scoring, evidence, human review queue, coaching, CRM, reporting; AI sales call scoring | Q2, Q7 |
| D Scorecard design | "How to Design a Sales Call Scorecard" | sales call scorecard, sales call evaluation criteria, discovery call scorecard; BANT/SPICED/MEDDIC named as inputs; anchor "lead qualification questions" | Q3, Q4 |
| E Evidence-based scoring | "Evidence-Based Scoring: Every Score Tied to a Moment in the Call" | evidence rule, AI sales call scoring, transcript quote and timestamp, "not observed" vs "failed" | Q4, Q5 |
| F Call types | "Discovery, Demo, Renewal and Cold Calls Need Different Scorecards" | discovery call scorecard, sales call scorecard; inbound AI voice agent calls as an optional type (inbound-first, disclosure); anchor "AI voice agents" | Q8 |
| G Accuracy and calibration | "How Accurate Is AI Sales Call Scoring, and How to Calibrate It" | calibrate AI call scoring, call calibration, speaker diarization, AI call scoring; objective vs subjective criteria; anchor "AI agent evaluation checklist" (general method) | Q5, Q6, Q7 |
| H Coaching | "From Scores to Coaching Reps Actually Use" | AI sales coaching, coaching insights; scores guide coaching, never pay or discipline on their own | Q9, Q13 |
| I CRM | "What a Scored Call Writes to the CRM" | call logging (once); QA record or note, rep approves any field change; anchors "CRM updates from calls" (sales assistant) and/or "CRM automation" | Q10 |
| J Reporting | "QA Reporting for Sales Managers: What to Track" | sales conversation analysis or sales call performance analysis (prose); coverage, score by criterion, AI-manager agreement, disputes; anchor "AI reporting automation" | Q11 |
| K Worked example | "Worked Example: Scoring One Discovery Call" (labelled illustrative) | sales call scorecard, evidence rule, AI sales call scoring | Q4, Q5, Q6 |
| L Privacy and consent | "Privacy, Consent and Who Sees the Scores" | recording notice, telling reps what is scored, access, retention; anchor "call recording consent" (sales assistant page); worker-evaluation rules re-verified | Q12, Q13 |
| M Mistakes | "Common AI Sales Call QA Mistakes" | AI sales call quality assurance; vague criteria, scoring subjective traits, no calibration, scores used for discipline, scoring calls without notice, treating "monitoring" as QA | Q5, Q13 |
| N Roadmap | "Rolling Out AI Sales Call Quality Assurance: A Phased Roadmap" | AI sales call quality assurance, sales call scorecard, calibrate AI call scoring (one call type first, pilot, calibrate, expand) | Q3, Q6 |
| O FAQ | — | Questions below, phrased as searched; no links in FAQ answers (site rule) | — |

Primary-phrase placement: title, H1, first 100 words, B and N headings, M heading (as "AI sales call QA"), meta description, image alt for the pipeline diagram (C), and the slug. Roughly one exact use per 150–200 words; elsewhere vary with "sales call QA", "AI call scoring" and "scoring sales calls".

## FAQ: real question-form searches

Run as queries here or seen as result titles (source in brackets). Items marked "inferred" were not seen verbatim; keep or drop at writing time.

1. Can AI score sales calls accurately? (query #20)
2. How do you calibrate AI call scoring? (query #19)
3. What is AI call scoring? (Aircall "What is AI call scoring" titles, #1, #3, #4)
4. What is a sales call scorecard? (Sales Enablement Collective "What is a discovery call scorecard?", #5)
5. How many criteria should a sales call scorecard have? (snippet "5 to 8 criteria per call type", #5)
6. How do you evaluate a sales call? (Close "sales call evaluation", ATD, #6)
7. What is call calibration? (Dialpad "What is call calibration", Observe.AI glossary, #19)
8. What does AI call scoring still need a human for? (ContractorMag title, #4)
9. What is conversation intelligence? (IBM and Salesforce titles, #12, #14)
10. Do you need consent to record and score sales calls? (query #21; do not phrase as "call recording consent", which is owned)
11. Can AI call scores be used in performance reviews? (inferred from #2 Gartner snippet and the support page's rule)
12. What is the difference between call monitoring and call scoring? (inferred from Close "listen, whisper, barge" in #7 vs scoring pages)

## Title, H1 and meta

Titles (≤60 characters including " | Clickmasters"; counted with a shell length check):
- **Recommended: "AI Sales Call Quality Assurance: A Guide | Clickmasters"** (55)
- Alternative: "AI Sales Call Quality Assurance and Scoring | Clickmasters" (58)
- Alternative: "AI Sales Call QA: Scoring, Calibration | Clickmasters" (53)
- Fallback primary: "AI Sales Call Scoring and QA: A Guide | Clickmasters" (52)
- Rejected (61, over limit): "AI Sales Call Quality Assurance: Scoring Guide | Clickmasters"

H1 (≤70; counted):
- **Recommended: "AI Sales Call Quality Assurance: Scorecards, Evidence and Coaching"** (66)
- Alternative: "AI Sales Call Quality Assurance: From Recording to Coaching" (59)
- Alternative: "AI Sales Call Quality Assurance: Scoring Calls You Can Check" (60)
- Fallback: "AI Sales Call Scoring: Scorecards, Calibration and Coaching" (59)

Meta description direction: scoring every sales call against a scorecard, tying each score to a moment in the transcript, calibrating AI against managers, coaching from the results, and keeping scores out of pay decisions. No "auto QA", "AI quality assurance" without "sales call", "call recording consent", "CRM updates from calls" or "software" wording.

## How to keep our intent distinct
- The sales assistant product page answers "what AI does for reps after a call" (notes, CRM suggestions, follow-ups). The support software page covers support QA. This blog answers "how should a sales team score calls with AI so the scores are right, fair and useful for coaching". Keep it vendor-neutral and method-first.
- Do not write a tool list or compare named QA products (the commercial SERPs #14, #18 belong to listicles). Vendor features appear only as dated, sourced examples.
- The worked example (K) uses its own scorecard and invented transcript lines, labelled illustrative. Do not reuse the sales assistant's "12-rep software reseller" scenario.
- Link once each to: the sales assistant product page (CRM updates / consent), the support software page (support QA), the lead-qualification-questions blog (frameworks), the AI agent evaluation checklist (general testing method), the AI reporting automation service (QA reports), and CRM automation or AI voice agents where the section needs them. Owner phrases as anchors.
