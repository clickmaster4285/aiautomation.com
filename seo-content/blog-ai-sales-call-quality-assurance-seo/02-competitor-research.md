# 02 Competitor research: AI Sales Call Quality Assurance

Researched: 16 December 2026
Primary keyword candidate: "AI sales call quality assurance"
Method: each page fetched with WebFetch, which returns a model-written extraction of the page rather than the raw HTML. Quotes below are as the extraction reported them. Re-check any quote against the live page before relying on it. Nothing here has been added from memory.

Labels used for claims:
- **[vendor]**: the publisher sells the product, or the figure comes from a vendor customer story.
- **[unsourced]**: the page gives no source.
- **[illustrative]**: the page presents the figure as an example, not as data.
- **[cited: X]**: the page names source X. We have not checked source X.

---

## 1. Replicate Labs: AI call scoring guide

- **URL:** https://replicatelabs.ai/blog/ai-call-scoring-guide
- **Load status:** loaded (200).
- **Date:** published 7 November 2026. No updated date.
- **Author:** James Pursey, CEO, Replicate Labs.
- **Title:** "AI call scoring: the complete guide, from more than 250,000 scoring decisions"
- **Apparent main keyword:** AI call scoring.
- **Intent:** informational guide with a commercial pitch for Replicate Labs' coaching experts.

**H2/H3 structure**

H2s:
- What AI call scoring is
- How an AI scorer reaches a score
- How accurate AI call scoring is
- Eight ways a scorer goes wrong
- What goes on the scorecard
- Scoring a discovery call
- From a score to a coaching conversation
- Choosing call scoring software
- Worked example: one call, one deal
- FAQ: seven H3 questions on accuracy, re-run changes, metrics, cost per call, switching models, and what happens after scoring
- More field notes
- CTA

**Scorecard**
- A 20-skill discovery scorecard with five whole levels.
- Named skills include agenda setting, problem discovery, impact, stakeholder mapping and gaining commitment.
- No weights.
- The worked example (illustrative) scores five skills from 2 to 4, each with call evidence.

**Evaluation method**
1. A checklist model answers 80 yes/no level questions per call, using marker reasons written by assessors.
2. A blind second LLM judge (named on the page as "GPT-6 Luna") scores the whole call.
3. The two rankings are averaged.
4. Feedback is written from the final scorecard.

**Coverage by topic**
- **Transcription and speaker attribution:** not covered.
- **Evidence:** feedback quotes are checked against the transcript before a rep sees them. Timestamps are not mentioned.
- **Human review and calibration:** PeerLab-trained assessors marked calls blind. The page recommends re-running calibration calls before switching models.
- **N/A:** a skill whose moment never came should be scored "not applicable".
- **Call types:** discovery calls and general sales calls. Separate scorecards are linked.
- **Coaching:** brief, observe, debrief, focused on the weakest skill that matters most for the deal. The page says: "The score has to arrive inside a conversation that knows the deal."
- **Reporting metrics:** rank agreement with trained assessors, stability across re-runs, and average error. The page warns that average error alone misleads.
- **CRM:** only a navigation link ("In Slack, Claude and the CRM").
- **Privacy and consent:** not covered.
- **Employment use:** not covered.
- **Drift:** a major theme. Scores shift with model swaps, prompt edits, reworded criteria, and long sessions ("harsher within 18 hours").

**Claims and statistics**
- Rank agreement of 0.89 with trained assessors, and 1.7% of scores changed on re-run. [vendor] [cited: the vendor's own field guide "Can AI judge a sales call?"]
- Two trained experts disagreed on 18% of scores. [vendor] [same field guide]
- The previous engine ranked at 0.74, and GPT-6 Luna alone at 0.77 to 0.82. [vendor]
- An August configuration averaged 0.55 across ten re-runs. The page says this headline was retracted. [vendor]
- A redesigned prompt moved up to 40% of scores on re-run, against 9% for the unedited prompt. [vendor] [unsourced beyond its own testing]
- About $0.007 per call, and single leading-model passes cost 6 to 28 times more. [vendor]
- Coaching skill predicted goal attainment "across 1,246 pharmaceutical reps". [cited: Dahling et al. 2016, as summarised in a Replicate Labs study]
- OpenAI model deprecation dates ("checked 21 October 2026"). [cited: OpenAI, per the page]
- Quotes Hyperbound: "Scoring without a practice loop is just expensive reporting." [cited: Hyperbound page]

**Weaknesses**
- Heavily vendor-specific. Its accuracy numbers come from its own study.
- No transcription or diarization discussion.
- No privacy or employment guidance.
- No CRM write-back.
- Long and promotional.
- The model-specific detail will date quickly.

---

## 2. Heed: How does AI sales call analysis work?

- **URL:** https://heedcalls.com/learn/ai-call-analysis-explained
- **Load status:** loaded (200).
- **Date:** last updated 5 December 2026. No publish date.
- **Author:** Tomas Tovey, Founder, Heed.
- **Title:** "How Does AI Sales Call Analysis Work? (Automated Coaching)"
- **Apparent main keyword:** AI sales call analysis (secondary: automated call coaching).
- **Intent:** informational explainer with commercial intent.

**H2/H3 structure**

H2s (no H3s):
- The six steps at a glance
- Step 1: Recording
- Step 2: Transcription
- Step 3: Speaker separation
- Step 4: Detection
- Step 5: Scoring
- Step 6: Coaching
- Post-call analysis vs live assistance
- Where Heed fits
- Questions
- Keep reading
- CTA

**Scorecard:** no criteria or weights. It says only: "Scores can be yes or no per criterion, a percentage of script steps completed, or a weighted total." A template is linked but not reproduced.

**Evaluation method:** none described. It advises: "Test any tool on a sample of your own calls before relying on its numbers."

**Coverage by topic**
- **Transcription:** "Accuracy is usually high on clear, dual-channel audio and lower on noisy mobile lines." A misheard competitor name matters more than a misspelt surname.
- **Speaker separation:** dual-channel audio is "straightforward". Single-channel is "harder and less reliable when people interrupt each other." The risk is listed as "Mixing up speakers, especially on mono recordings."
- **Evidence:** "Link each point to the exact call moments, so the manager can listen to 30 seconds instead of 30 minutes." [illustrative]
- **Human review:** the manager owns the coaching conversation. No calibration process.
- **N/A and call filtering:** voicemail, IVR, silence and hang-ups under 20 seconds are excluded from rep metrics. The 20-second "real conversation" rule is the vendor's own definition. [vendor] [unsourced]
- **Call types:** calls are classified as voicemail, IVR, wrong number or real conversation. No per-call-type scorecards.
- **Coaching:** one habit per rep, linked to evidence, and checked the following week.
- **Reporting:** meeting-ask rate per real conversation, objection recovery, script adherence by step, and time to ask.
- **CRM:** connects to the dialler, phone system or CRM "that already records calls". No write-back detail.
- **Privacy:** recording "comes with legal duties, such as telling people that calls are recorded". The page says this depends on country and use, and advises checking with a compliance adviser.
- **Employment use and drift:** not covered.

**Claims and statistics:** no external statistics.

**Weaknesses**
- No scorecard example.
- No calibration.
- No N/A rule inside the scorecard.
- No drift discussion.
- Thin on scoring reliability.
- Its strongest part, the transcription and speaker-separation steps, is short.

---

## 3. Samu: AI Sales Call Scoring

- **URL:** https://www.samu.ai/en/blog/ai-sales-call-scoring
- **Load status:** loaded (200).
- **Date:** 10 October 2026. The page does not say whether this is the publish or update date.
- **Author:** Andres Bruzzoni.
- **Title:** "AI Sales Call Scoring: How It Works, Plus Scorecard Templates by Call Type"
- **Apparent main keyword:** AI sales call scoring.
- **Intent:** informational how-to with a commercial goal (demo and pricing CTAs).

**H2/H3 structure**
- How does AI call scoring work for sales coaching?
- Why does everyone on the team score a 10?
  - Vague criteria
  - Wrong weights
  - One scorecard for everything
- What does a scorecard that doesn't discriminate cost?
- Sales call scorecard templates by call type
  - Cold call (SDR)
  - Discovery (AE)
  - Demo
  - Follow-up and negotiation
- How do you calibrate a scorecard in one hour?
- How does Samu automate call scoring?
  - Four product H3s
- What Samu doesn't do
- FAQ: five questions, including number of criteria, 1-to-5 vs yes/no, SPICED/MEDDIC/BANT, and languages
- Conclusion

**Scorecards:** four weighted yes/no templates, each adding up to 100.

| Template | Category weights |
|---|---|
| Cold call | Opening 20, Problem 35, Objections 15, Close 30 |
| Discovery | Opening 10, Situation 10, Problem and impact 35, Buying process 20, Urgency 10, Close 15 |
| Demo | Context 20, Demonstration 35, Attendees 15, Objections 10, Close 20 |
| Follow-up/negotiation | Status 15, Committee 25, Value 20, Negotiation 20, Close 20 |

- Criteria are written as yes/no questions, for example "Buyer gave a number that sizes the impact?" (15) and "Meeting ended with a dated next step?" (10).
- **Do not copy** these templates (see section C).
- Worked example: a discovery call that misses the impact number and the formal buying steps scores 75.

**Evaluation method:** the AI reads the transcript, marks each criterion met or not met, quotes the evidence, and sums the weights. The model is binary, with no third state.

**Coverage by topic**
- **Transcription:** calls are "transcribed with speaker labels". There is no accuracy or misattribution discussion.
- **Evidence:** a quote for each criterion. No timestamps for the AI output. The manual calibration step asks reviewers to note "the minute each thing happened".
- **Calibration:**
  1. Hand-score five calls of one type: two good, two bad, one middle.
  2. Rewrite any criterion that took more than ten seconds to decide.
  3. Have a second person score the same five calls.
  4. Recalibrate when the pitch, product or customer profile changes.
  - The page says: "Calibration is still the manager's job."
- **N/A:** not formally handled. It notes that with one scorecard, reviewers "mark them as met or skip them".
- **Call types:** strong. Four templates, field visits scored separately, and frameworks (SPICED, BANT, MEDDIC, Sandler) can be loaded.
- **Coaching:** "Main Gap", the criterion a rep misses most, is the one-to-one topic. Other features are Level Up (beta) and a best-call Library. Role-play remains the manager's job.
- **Reporting:** team traffic light, reps needing coaching, talk ratio, question rate, duration, and weekly, per-criterion and per-rep reports.
- **CRM, privacy and employment use:** not covered. A related article on buyer consent is teased.
- **Drift and inflation:** central theme. "Why does everyone score a 10". It says 1-to-5 scales converge on 4 over time.

**Claims and statistics**
- Team scores "between 8 and 9.5 out of 10". [illustrative]
- "Discovery-to-proposal conversion fell from 40% to 25%". [illustrative]
- "If a call you consider bad scores above 70, an easy criterion is overweighted". [rule of thumb] [unsourced]
- Nubox measures "30,000 to 40,000 interactions a month and coaches 50 reps". [vendor customer story]
- Nubox CRO quote. [cited: Samu case studies]
- An unnamed leader: "Now it looks like we all get a 10." [unsourced]

**Weaknesses**
- No insufficient-evidence state.
- No transcript-limits discussion.
- No AI-versus-human agreement measurement beyond five calls.
- No CRM.
- No privacy or employment guidance.
- Promotional.

---

## 4. Lumeor Studio: How to build AI sales call coaching

- **URL:** https://www.lumeor.studio/guides/ai-sales-call-coaching/
- **Load status:** loaded (200).
- **Date:** updated 14 October 2026. No publish date.
- **Author:** not stated (Lumeor Studio).
- **Title:** "How to build AI sales call coaching (2026 guide)"
- **Apparent main keyword:** AI sales call coaching.
- **Intent:** build how-to with commercial intent (agency services, pricing).

**H2/H3 structure**
- The short answer
- What this automation does
- When it is worth building
- Architecture
- How to build it
- What breaks in production
- Timeline and cost
- How to measure success
- FAQ (H3s):
  - Should I just buy Gong or a similar tool?
  - How reliable are AI call scores?
  - Do reps need to be told their calls are scored by AI?
  - Can this check required compliance disclosures?
  - What metrics should be computed without AI?
- Next steps
- Keep reading

**Scorecard**
- Six to ten observable criteria per call type (discovery, demo, renewal).
- Each criterion has met and not-met examples. Critical criteria are marked.
- Scale: met / partly met / not met / insufficient evidence.
- No weights.
- Example criterion: "asked about current process before demoing".

**Evaluation method**
- Classify the call type and stage first, then score each criterion.
- Talk metrics (talk ratio, longest monologue, questions, silence) are computed in code from timestamps, not by the model.

**Coverage by topic**
- **Transcription and speakers:** speech-to-text with diarization and word timestamps. Verify rep identity per call and discard calls where it is uncertain. Swapped speakers invert every metric. Drop short or poor-audio calls. The page says: "Accurate speaker turns are the foundation of every metric." No accuracy figures.
- **Evidence:** every met or not-met rating needs a quoted line and a timestamp. Scores without a valid timestamp are rejected. Criteria tied to the prospect's response are favoured, to reduce gaming.
- **Calibration:** two managers independently hand-score 20 calls before any AI is involved. Disagreement means the criterion is rewritten. Each month a blind sample is compared with the AI scores, and agreement is tracked per criterion.
- **N/A:** "insufficient evidence" applies when a call never reached the stage. Example: a 6-minute reschedule call should not be scored on discovery criteria.
- **Coaching:** flag calls with a missed critical criterion, a competitor mention, or a strong example. Each rep gets a weekly view with trends, two calls to review, and one teammate example.
- **Reporting:** first-pass review share, AI-manager agreement per criterion, manager hours spent finding calls, critical-criterion misses per quarter, and ramp time. No targets.
- **CRM:** HubSpot or Salesforce deal and owner lookup, to tie coaching to deal outcomes. No write-back of scores.
- **Privacy:** customer consent where state law requires it. New York employer notice of electronic monitoring. Tell reps what is scored and how scores are used. Involve HR and counsel if pay or employment is affected. The page states: "This is not legal advice."
- **Employment use:** do not judge people on AI scores alone. Keep the first quarter coaching-only. Scores shown in reviews too early "will end adoption".
- **Drift:** model upgrades shift scores. Pin model versions and re-run a fixed calibration set before switching.

**Claims and statistics**
- Build cost of $12,000 to $35,000, and 4 to 8 weeks. [vendor pricing] [unsourced]
- Best fit is teams of 5 to 60 reps. [vendor] [unsourced]
- Model named as "Claude Sonnet 5.5". [vendor] [unsourced]

**Weaknesses**
- Closest competitor to our angle.
- Does not define agreement metrics: no held-out set, and no false positives or false negatives on critical criteria.
- No worked example of an evaluation turned into one coaching action.
- No CRM write-back of QA fields.
- No tone or overlap limits.
- Build-cost framing is agency-specific.

---

## 5. Acta: AI Scorecard for Sales Calls

- **URL:** https://acta.ai/blogs/ai-scorecard-for-sales-calls
- **Load status:** loaded (200).
- **Date:** updated 26 November 2026. No publish date.
- **Author:** Sarma BKP, Founder & CEO, Acta.
- **Title:** "AI Scorecard for Sales Calls: Rubrics, Evidence and Coaching" (HTML title "... Rubrics and Coaching | Acta")
- **Apparent main keyword:** AI scorecard for sales calls.
- **Intent:** informational how-to with product promotion.

**H2/H3 structure**
- Key takeaways
- Table of contents
- An AI scorecard drafts the assessment, a person confirms it
- What goes on an AI scorecard depends on your sales method
- AI scorecards differ from manual and interview scorecards
- A fair call scoring rubric scores what the rep controls
- A worked example shows evidence beats the number
- Gaming, bias and over-trust are the main failure modes
- Managers should coach from the evidence, not the total
- Where Acta fits
- FAQ: five H3s (definition, accuracy, AI scorecard vs conversation intelligence, performance reviews, number of criteria)
- Roll out an AI scorecard in five steps

**Scorecard**
- 0/1/2 anchored scales, for example "Uncovered the business pain (0 none, 1 named, 2 quantified)".
- Options include "Not raised" and "Not discussed".
- First-discovery template: Problem, Current process, Decision process, Talk balance, Next step ("2 dated with attendees"). Each has an evidence line and a coaching note ("one thing to keep, one thing to try").
- Worked example (illustrative): Priya and Marco, 6 out of 8. The manager changed Talk balance from 1 to 0.

**Evaluation method**
1. Hand-score 10 to 15 past calls.
2. Run the AI on the same calls and compare criterion by criterion.
3. Rewrite criteria where the two often disagree.

**Coverage by topic**
- **Transcription:** models "can misread accents, overlapping speech and indirect styles". Vendors "rarely publish comparable figures". Transcripts carry speaker names and timestamps.
- **Evidence:** every rating should link to a quote or timestamp. No evidence leaves the field empty for a person to complete. A number without evidence is "an opinion nobody can coach from". This is the closest competitor statement to our angle.
- **Human review:** a manager confirms each score before the rep sees it. Monthly spot checks. Gong override permission is cited.
- **N/A:** "Not discussed" and "Not applicable" are kept separate from zero.
- **Call types:** first discovery, demo, negotiation and renewal, plus customer calls (onboarding, QBR, escalations) with swapped criteria.
- **Coaching:** one criterion per rep per fortnight, short replayed clips, best-scored examples, and rubric revision when criteria don't predict wins.
- **Reporting:** Acta reports include an "In short" summary, a confidence rating, key quotes and "Not discussed". Score distributions are reviewed by team, region and language each quarter.
- **CRM:** summary and deal report sent to Salesforce, HubSpot or Zoho. [vendor feature]
- **Privacy:** tell participants about recording and follow local rules (links a consent guide). Disclaimer: "general information, not legal advice".
- **Employment use:** not for reviews or pay at first. Use for coaching until the AI has been checked against humans over several months. Keep a person confirming each score if it is ever used for reviews or pay.
- **Drift:** not explicit. Quarterly distribution checks are the nearest coverage.

**Claims and statistics**
- Gong AI scoring has two modes. [cited: Gong help page, "as of November 2026"]
- Gong cannot score voicemails or transcripts under 100 words. [cited: Gong setup guide] This matches Gong's help page (see page 10).
- Acta costs $8 per seat per month, with a 15-day trial. [vendor]
- "45 minutes of audio". [illustrative]
- AI can amplify human bias. [cited: NIST AI RMF appendix, paraphrased]

**Weaknesses**
- No agreement metrics.
- No critical-criterion error analysis.
- Thin on transcription failure modes.
- Drift barely covered.
- No CRM field mapping for QA results.
- Strong on evidence and N/A, so we must not copy its phrasing.

---

## 6. Revenue.io: Conversation Intelligence Coaching (Manager's Weekly Playbook)

- **URL:** https://www.revenue.io/blog/the-sales-managers-guide-to-coaching-with-conversation-intelligence-data
- **Load status:** loaded (200).
- **Date:** 20 July 2026. No updated date.
- **Author:** not stated.
- **Title (H1):** "Conversation Intelligence Coaching: A Manager's Weekly Playbook"
- **Apparent main keyword:** conversation intelligence coaching.
- **Intent:** informational how-to for managers, with Revenue.io CTAs.

**H2/H3 structure**
- Choose a behavior, not a scoreboard position
- An adaptable weekly conversation-coaching cadence
- Inspect the finding before showing it to the rep
- A coaching-session worksheet
- Worked example: exploring an implementation objection
- Use roleplay to practice the weak moment
- Build a call library that teaches a skill
- Measure behavior change without claiming causation
- What to demonstrate in a coaching software evaluation
- FAQ: five H3s

**Scorecard:** none. Example target behaviors are given (a clarifying objection question, a buyer-confirmed consequence, a next step with an owner and timing).

**Evaluation method:** a weekly cadence (scan, evidence review, session, later-call check, program review). The inspection checklist covers call purpose, transcript and speakers, surrounding context, the criterion, and recording uncertainty. The page labels the cadence illustrative, with "no guaranteed time saving".

**Coverage by topic**
- **Transcription and speakers:** "Check the transcript and speakers". Make sure a rep's question was not "misattributed to the buyer". An "incomplete transcript" can explain a low score.
- **Evidence:** "Timestamp or short statement, speaker, and relevant context". Timestamps are used "where available".
- **Calibration:** a shared rubric version, with reviewer disagreement tracked.
- **N/A:** incomplete evidence is "a reason to investigate, not to invent a confident assessment". "Insufficient evidence" is a recordable outcome. Do not rank reps on "a handful of calls".
- **Call types:** discovery (links a separate scorecard). Qualification calls may not cover late-stage items.
- **Coaching:** one observable behavior per session, rep practice, a later comparable call, role-play with a changed buyer answer, and a labelled call library.
- **Reporting:** coaching actions, practice, review time, reviewer disagreement, and later-call behavior. Outcomes are reviewed over the sales cycle with like-for-like comparisons.
- **CRM:** insights connect "to the Salesforce record". Permissions should not be broadened unnecessarily.
- **Privacy:** a permitted recording reference, approved sharing and use, and an approved storage process. Consent law is not discussed.
- **Employment use:** "Do not use an automated score as the sole basis for a consequential personnel decision."
- **Drift:** "A changed rubric can produce a changed score even when execution is unchanged."

**Claims and statistics**
- "Equity Trust managers review 6x more calls, and span of control doubled from 6 to 12 reps." [vendor customer story] [cited: linked Equity Trust case study]

**Weaknesses**
- No scorecard.
- No AI-versus-human measurement.
- No call-recording-to-CRM pipeline.
- Salesforce-centric.
- Strong cautious tone and "one behavior" framing. We must differentiate, not echo.

---

## 7. Cresta: A guide to automating quality monitoring in contact centers

- **URL:** https://cresta.com/guides/automated-quality-monitoring
- **Load status:** loaded (200).
- **Date:** published 26 February 2026. Visible updated date is 1 December 2026, but the JSON-LD `dateModified` is 9 December 2026, so the two do not match.
- **Author:** Russell Banzon, CMO.
- **Title:** "A guide to automating quality monitoring in contact centers"
- **Apparent main keyword:** automated quality monitoring.
- **Intent:** informational, contact-center, with product promotion.

**H2/H3 structure**
- How automated quality monitoring works (H3s: Speech-to-text transcription; Conversation analytics; Behavior detection; Outcome detection; Auto-scoring)
- How to implement automated quality monitoring (H3s: 1. Connect your conversation data; 2. Design scorecards around behaviors and outcomes; 3. Weight criteria by business impact; 4. Calibrate AI scores with human reviewers; 5. Turn scores into coaching; 6. Measure ROI)
- Automate quality monitoring successfully with Cresta
- Demo CTA
- FAQ: eight H3s, including speech analytics, real-time vs post-call, compliance, channels, QM vs quality management, the 80/20 rule, and ROI timing
- Related guides

**Scorecard:** only an image, "Example scorecard for a call", which could not be read. The text says to "prioritize depth over breadth" and to prefer specific behaviors over "professionalism" or "tone". No weights in the text.

**Evaluation method**
- Outcome-driven QM, asking: "What behaviors does the data show correlate with sales, resolution, and customer satisfaction?"
- Score 100% of conversations.
- AI handles routine checks. Humans handle judgment calls and "low-confidence edge cases".

**Coverage by topic**
- **Transcription:** "speech recognition models fine-tuned on domain-specific customer data". No accuracy figures. No diarization.
- **Evidence:** only "conversation excerpts" in coaching.
- **Calibration:** humans score a sample, the AI is trained on it, and the two are compared "on a regular schedule". Weights are reviewed quarterly.
- **N/A:** only low-confidence routing.
- **Call types:** not covered.
- **Coaching:** sentiment targeting, adherence monitoring, behavioral patterns, and "closed-loop systems".
- **Reporting:** QM hours per evaluation, percentage of interactions evaluated, quality scores, FCR, CSAT, NPS, transfer rate and AHT.
- **CRM:** step 1 integrates the phone system, CRM, WFM, knowledge base and historical QM data.
- **Privacy, employment use, drift:** not covered.

**Claims and statistics**
- Traditional QA "typically covers 2% to 5% of assisted service volume". [cited: Gartner, via link]
- Brinks Home: QM costs down 50%, NPS up 30 points, transfer rate down 73%, AHT down 8%. [vendor customer story] [no separate source]

**Weaknesses**
- Written for contact centers, not B2B sales calls.
- No evidence rules.
- No N/A handling.
- No call-type scorecards.
- In the fetched content, the FAQ questions had no visible answers.
- Promotional.

---

## 8. CallScribe: Automate call QA

- **URL:** https://callscribe.me/en/guides/automate-call-qa
- **Load status:** **HTTP 404 Not Found.** Confirmed twice, with WebFetch and with curl (with redirects followed). https://callscribe.me/en/guides also returns 404.
- No content was recorded. Do not cite this page.

---

## Additional top-ranking pages, from standard web searches

Searches run on 16 December 2026:
- "AI sales call quality assurance": mostly Aircall, NICE, Dialpad, Quo, JustCall, CloudTalk and myaifrontdesk.
- "AI sales call scoring": Aircall, Quo, JustCall, Gong help, CloudTalk, Revenue.io, Orum help, Cresta.
- "sales call scorecard": Gong help, Claap, Speak AI, HubSpot, Revenue.io, Qwilr, Hivedesk, Kixie, Outdoo, Prospeo and others.

The SERP is dominated by vendor pages. There is almost no independent or editorial content.

### 9. Aircall: AI quality assurance for call centers

- **URL:** https://aircall.io/blog/ai-quality-assurance-call-center/
- **Load status:** loaded (200).
- **Date:** 10 July 2026. No updated date.
- **Author:** Sophie Gane.
- **Title:** "AI quality assurance for call centers: score every call automatically"
- **Apparent keyword:** AI quality assurance (call center).
- **Intent:** informational with product promotion.

**H2/H3 structure**
- Key takeaways
- What is AI quality assurance and how does it differ from manual QA?
- How does AI call scoring actually work?
- How do you build a QA scorecard that AI can score reliably?
- What is the implementation sequence for AI QA in a call center?
- What results should you expect from AI quality assurance?
- FAQ: six H3s
- What we are
- Where do you start with AI QA...

**Scorecard**
- 8 to 12 questions, mostly binary (yes/no or 1-5).
- Example question types: binary compliance (account number confirmed), specific behavior (no interrupting in the first 60 seconds), script adherence (disclosure within 3 minutes), outcome (next step confirmed), and subjective ("Was the agent empathetic", which goes to human review).
- No weights.

**Method**
1. Transcribe the call.
2. Evaluate each question.
3. Score the call and write the score to the call record.
4. Flag calls against a manager-set threshold and add them to the coaching queue.

**Coverage by topic**
- **Calibration:** compare AI with an analyst on 20 to 30 calls, and refine divergent questions. The page says the flag threshold should come from validation data, not a default.
- **Transcription, speakers, N/A, call types, privacy, employment use:** not covered.
- **CRM:** only a testimonial mention.
- **Reporting:** QA coverage rate, worked example 60 of 6,000 calls = 1%. [illustrative]
- **Coaching:** "AI QA handles coverage; the manager handles coaching."

**Claims and statistics**
- Manual QA covers under 5% of calls. [unsourced]
- 41% of contact centers monitor fewer than 4 calls per agent per month. [unsourced]
- 4 calls per agent per month standard. [cited: Plivo 2025 benchmarks, drawing on Call Centre Helper]
- 5 to 6 calls per agent sample. [cited: Call Centre Helper]
- 25% fewer repeat inquiries. [cited: BCG on AI agents]
- Testimonial from Astmoor Finance. [vendor customer]

**Internal inconsistencies:** the introduction gives 300 calls "this week" but a later example gives 300 "per day". The introduction cites 2% coverage, but the calculation gives 1%.

**Weaknesses**
- Contact-center framing.
- No evidence rule.
- No N/A handling.
- No call-type scorecards.
- No transcript limits.
- No privacy guidance.

### 10. Gong Help: Answer scorecard questions with AI Call Reviewer

- **URL:** https://help.gong.io/v1/docs/gong-ai-for-scoring
- **Load status:** loaded (200). Page metadata flags it as `stale: true`.
- **Date:** published and updated 2026-11-05.
- **Type:** product documentation, not a blog. Useful as a primary source on one vendor's behaviour.

**H2 structure (no H3s)**
- How AI Call Reviewer works
- What AI Call Reviewer can and can't do
- Where results appear
- What you need
- Frequently asked questions
- Related

**Content**
- **Two modes:** AI-suggested answers during manual review, which the reviewer can accept, change or override (the reviewer is the scorer). Automatic review scores every matching call, and results are labelled "Scored by Gong AI".
- **Question scope:** only questions configured "Get answer from AI" are answered. Questions without an AI source are left blank for manual completion.
- **Limits:** voicemail calls and transcripts under 100 words cannot be scored.
- **Evidence:** the "AI answer" view shows the rationale and the transcript evidence used.
- **Re-run variability:** identical inputs can produce slightly different outputs, which the page calls normal for LLMs.
- **Visibility:** if visibility is set to Scorer, the reviewed person or their manager may not see the result.
- **Coaching metrics:** automatic scores do not count as deliberate manager coaching.
- **Back-scoring:** "Apply to past calls" covers the last 90 days.
- **Not covered:** privacy, CRM, accuracy figures.

The search snippet said Gong updated its AI Call Reviewer model on 27 January 2026 and that this "may change scoring trends". **This was not visible in the fetched page.** Verify it on Gong's release notes before citing.

### 11. Revenue.io: How to Build a Sales Call Scorecard: Criteria and Calibration

- **URL:** https://revenue.io/blog/build-a-scorecard
- **Load status:** loaded (200).
- **Date:** 20 February 2026. No updated date.
- **Author:** not listed.
- **Apparent keyword:** sales call scorecard.
- **Intent:** informational how-to with CTAs.

**H2/H3 structure**
- Choose a call type and a coaching objective
- Review a representative set of conversations
- Define one behavior and an evidence rule per question
- Calibrate reviewers before trusting a total score
- Turn the finding into one coaching action
- Confirm AI scorecard requirements
- Maintain the rubric and measure results carefully
- FAQ: five H3s

**Scorecard**
- An illustrative three-column table: Criterion | Evidence rule | Common mistake.
- Rows: "Explored business impact", "Clarified the current approach", "Confirmed the next action".
- No weights or scales. **Do not copy** this table format or wording.

**Method**
- One call type and one behavior per question.
- Write what counts, what does not, and when a question does not apply.
- Use a sample of useful, weak and ambiguous calls.

**Coverage by topic**
- **Calibration:** at least two independent reviewers, then a five-step disagreement loop: record decisions, find the cause, refine the rule, retest on different calls, review AI separately. The page says this is not a statistically validated sample size. No agreement metrics.
- **N/A:** "not applicable" and "insufficient evidence" are kept separate from rep failure.
- **Call types:** prospecting, discovery, demonstration and late-stage. Do not penalise a short relevance call for lacking full discovery. Technical selling may need an SME reviewer.
- **Coaching:** "Turn the finding into one coaching action", illustrated by a delayed-onboarding example. A higher score without a better conversation means the rubric should be inspected.
- **Reporting:** reviewer disagreements, missing assessments, useful coaching actions, later behavior, and rubric version history. Commercial outcomes are assessed separately. The page says a rubric is "a coaching aid, not a validated predictor of win rate".
- **Privacy:** use only permitted material, limit reviewer access, and use no unapproved services.
- **Not covered:** transcription and speakers, CRM, employment use.

**Claims and statistics:** none.

**Weaknesses**
- No AI-specific measurement.
- No transcript limits.
- No CRM.
- Short on worked examples.

---

## (a) Summary table

Column key:
- **Evid. rule:** whether each score must carry a quote and/or timestamp.
- **N/A / insuff.:** whether "not applicable" or "insufficient evidence" is a distinct state.
- **Call-type cards:** whether there are separate scorecards per call type.
- **AI vs human:** whether AI scores are compared with human reviewers.
- **Drift:** whether score drift is discussed.
- **Transcript limits:** whether transcription and speaker-attribution limits are discussed.
- **Employment use:** whether the page gives guidance on using scores in employment decisions.

| # | Page | Status | Date | Main keyword | Scorecard example | Evid. rule | N/A / insuff. | Call-type cards | AI vs human | Drift | Transcript limits | CRM | Privacy | Employment use |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Replicate Labs | 200 | 7 Nov 2026 | AI call scoring | 20 skills, 5 levels, no weights | Quotes checked; no timestamps | Yes (N/A) | Discovery + general | Yes: rank agreement, re-run stability (vendor data) | Strong | No | Nav link only | No | No |
| 2 | Heed | 200 | upd. 5 Dec 2026 | AI sales call analysis | None | Link to moments | Call filtering only (<20s) | No | No | No | Yes (dual vs mono, interruptions) | Connects, no detail | Brief | No |
| 3 | Samu | 200 | 10 Oct 2026 | AI sales call scoring | 4 weighted yes/no templates | Quote per criterion | No (binary) | Yes (4) | 5-call manual calibration | Strong (inflation) | No | No | No | No |
| 4 | Lumeor Studio | 200 | upd. 14 Oct 2026 | AI sales call coaching | Criteria rules, 4-level scale, no weights | Quote + timestamp required | Yes (insufficient evidence) | Yes (named) | 20-call baseline, monthly blind sample, per-criterion agreement | Yes (pin model) | Yes (diarization, swapped speakers) | Deal/owner lookup | Yes (consent, NY notice) | Yes |
| 5 | Acta | 200 | upd. 26 Nov 2026 | AI scorecard for sales calls | 0/1/2 anchored discovery template | Quote or timestamp; empty if none | Yes (Not discussed / N/A) | Yes (5+ types) | 10-15 call comparison, monthly spot checks | Weak | Brief (accents, overlap) | Push to SF/HubSpot/Zoho | Brief | Yes |
| 6 | Revenue.io playbook | 200 | 20 Jul 2026 | conversation intelligence coaching | None | Timestamp/statement + speaker | Yes (insufficient evidence) | Discovery only | Reviewer disagreement tracked | Rubric version | Brief (misattribution) | Salesforce record | Brief | Yes (not sole basis) |
| 7 | Cresta | 200 | upd. 1 Dec (JSON-LD 9 Dec) 2026 | automated quality monitoring | Image only | No | Low-confidence routing only | No | Periodic comparison | No | No | Integrate CRM | No | No |
| 8 | CallScribe | **404** | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a |
| 9 | Aircall QA | 200 | 10 Jul 2026 | AI quality assurance | Question types, no weights | No | No | No | 20-30 call analyst comparison | No | No | Testimonial only | No | No |
| 10 | Gong Help | 200 | 5 Nov 2026 | (docs) | n/a | Rationale + evidence view | Blank if no AI source | n/a | Suggest vs auto modes | Re-run variability | <100 words, voicemail | No | No | No |
| 11 | Revenue.io scorecard | 200 | 20 Feb 2026 | sales call scorecard | 3-row evidence-rule table | Evidence rule per criterion | Yes | Yes (4 stages) | Two-reviewer loop | Version history | No | No | Brief | No |

---

## (b) Content gaps

1. **Why a score without evidence is unreliable.**
   - Partly covered. Acta has the "opinion nobody can coach from" line. Lumeor rejects scores without a valid timestamp. Heed and Samu attach quotes.
   - **Gap:** nobody explains *why* mechanically: unverifiable, uncorrectable, ungameable-proof, not auditable in disputes. Nobody separates "evidence exists" from "the evidence actually supports the criterion" (a quote can be real but irrelevant, or from the wrong speaker).
   - Opportunity: give a rule that the evidence must be the right speaker, at the right moment, and satisfy the criterion's definition.

2. **Different scorecards per call type.**
   - Covered well by Samu (weighted templates), Acta (call types including customer calls), Revenue.io scorecard (four stages) and Lumeor (named).
   - **Gap:** nobody explains how to *detect* call type reliably before scoring, or what happens when classification is wrong or a call changes type midway (for example, discovery that turns into a demo). Lumeor says only "classify first".

3. **Missing evidence vs poor performance (N/A, insufficient evidence).**
   - Covered by Lumeor, Acta, Revenue.io (both pages) and Replicate.
   - **Gap:** none defines a full state model: met / not met / not applicable (the stage never arose) / insufficient evidence (the stage arose but the audio or transcript cannot show it). None says how each state affects the total, the denominator and the reports.
   - Samu is binary only.

4. **Comparing AI with human reviewers.**
   - Lumeor (per-criterion agreement), Acta (10-15 calls), Aircall (20-30 calls), Samu (5 calls) and Replicate (rank agreement, re-run stability, average error, vendor data) touch it.
   - **Gap:** nobody names standard agreement measures per criterion (percent agreement, chance-corrected agreement), uses a **held-out** set the prompt was not tuned on, or separates **false positives and false negatives on critical criteria** (for example, AI says "disclosure given" when it was not).
   - Nobody sets an acceptance threshold before go-live. This is the clearest differentiator.

5. **Score inflation and drift.**
   - Samu covers inflation ("everyone scores a 10"). Replicate covers model and prompt drift. Lumeor covers pinning the model. Revenue.io covers rubric versions. Gong admits re-run variability.
   - **Gap:** nobody gives a single monitoring routine: a fixed regression set re-scored on every prompt, model or rubric change, score-distribution checks, and versioned scores so trends are not compared across versions.

6. **Turning an evaluation into one specific coaching action.**
   - Revenue.io scorecard ("Turn the finding into one coaching action"), the Revenue.io playbook (one behavior), Acta (one criterion per fortnight), Heed (one habit) and Samu (Main Gap) all cover it.
   - **Gap:** nobody shows the full chain from the criterion result and its evidence, to one action, to the next comparable call and a re-check. Nobody shows how the action is recorded so it can be followed up.
   - This angle is crowded, so differentiate with the operational record, not the idea itself.

7. **CRM and reporting connection.**
   - Weak across the board. Acta pushes a summary. Lumeor does a deal and owner lookup. Revenue.io ties insights to the Salesforce record. Cresta lists CRM integration. Aircall writes the score to the call record.
   - **Gap:** nobody specifies *which* QA fields to write to the CRM: scorecard version, call type, per-criterion state, evidence link, coaching action, owner and due date. Nobody covers QA reporting that separates rep behavior from data-quality problems (calls excluded, insufficient evidence rate, AI-human disagreement rate). Strong opportunity.

8. **Transcript limits (tone, overlap).**
   - Heed (mono audio, interruptions), Lumeor (diarization, swapped speakers, poor audio), Acta (accents, overlap, indirect styles), the Revenue.io playbook (misattribution, incomplete transcript), Gong (under 100 words) and Aircall/Cresta (avoid "tone" or "empathy" as AI criteria) each cover a piece.
   - **Gap:** nobody explains that a text transcript does not carry tone, pace or emphasis, so criteria that depend on them should be human-reviewed or excluded. Nobody gives a pre-scoring quality gate (speaker check, word count, audio quality, language) that routes calls to "insufficient evidence" rather than a low score.

9. **Responsible use of scores in employment decisions.**
   - Covered only by Lumeor (coaching-only first quarter, HR and counsel, NY notice), Acta (not for reviews or pay at first, a person confirms) and the Revenue.io playbook (not sole basis).
   - **Gap:** none gives a concrete policy:
     - minimum sample size before any rep-level comparison
     - the rep's right to see the evidence and dispute it
     - audit trail of overrides
     - disparity checks across accents and languages (only Acta hints at this, via NIST)
   - All legal points must be framed as "not legal advice" and verified on primary sources before we write them.

**Other observations**
- No competitor gives independent (non-vendor) accuracy data. Acta says vendors "rarely publish comparable figures". We should not invent any either.
- No competitor covers retention or redaction of recordings and transcripts used for QA.

---

## (c) Do NOT copy

These are distinctive headings, templates, tables, examples and phrases. Do not reuse them or close paraphrases of them.

**Samu**
- The four weighted templates (cold call 20/35/15/30, discovery 10/10/35/20/10/15, demo 20/35/15/10/20, negotiation 15/25/20/20/20) and their criterion wording.
- The "discovery call scores 75" example.
- The headings "Why does everyone on the team score a 10?" and "How do you calibrate a scorecard in one hour?".
- The 2-good/2-bad/1-middle five-call calibration.
- The "more than ten seconds to decide" rule.
- The "above 70 means overweighted" rule.
- "Main Gap".
- The "8 to 9.5" and "40% to 25%" illustrations.

**Acta**
- The 0/1/2 anchored scales ("0 none, 1 named, 2 quantified").
- The "Priya and Marco, 6 out of 8" worked example.
- "One thing to keep, one thing to try".
- "An opinion nobody can coach from".
- Headings such as "An AI scorecard drafts the assessment, a person confirms it", "A worked example shows evidence beats the number", "Gaming, bias and over-trust are the main failure modes" and "Managers should coach from the evidence, not the total".
- "Roll out an AI scorecard in five steps".

**Lumeor**
- The met / partly met / not met / insufficient evidence four-level scale, as a copied set. We may use our own state model with our own definitions.
- The "6-minute reschedule call" example.
- "Two managers independently score 20 calls".
- The "Accurate speaker turns are the foundation of every metric" line.
- The weekly view "two calls worth reviewing, and one good-practice example".
- The headings "What breaks in production" and "The short answer".

**Revenue.io (build-a-scorecard)**
- The Criterion | Evidence rule | Common mistake table and its three rows (business impact, current approach, next action).
- The heading "Turn the finding into one coaching action".
- The "delayed-onboarding" example.
- "A coaching aid, not a validated predictor of win rate".

**Revenue.io (playbook)**
- The headings "Choose a behavior, not a scoreboard position", "Inspect the finding before showing it to the rep" and "Measure behavior change without claiming causation".
- The coaching-session worksheet.
- The "implementation objection" worked example.
- "A reason to investigate, not to invent a confident assessment".

**Replicate Labs**
- "Eight ways a scorer goes wrong".
- The two-pass checklist-plus-blind-judge method.
- The "80 yes/no level questions".
- The 20-skill / five-level discovery scorecard.
- "The score has to arrive inside a conversation that knows the deal".
- Any of its agreement or re-run figures, unless cited to it explicitly as vendor data.

**Heed**
- The six-step structure (Recording / Transcription / Speaker separation / Detection / Scoring / Coaching) as headings.
- "Listen to 30 seconds instead of 30 minutes".
- The 20-second real-conversation rule.

**Aircall**
- The five question-type examples (account number, no interruption in 60 seconds, disclosure within 3 minutes, next step, empathy).
- "AI QA handles coverage; the manager handles coaching".
- The 60/6,000 coverage example.

**Cresta**
- The H3 sequence "Speech-to-text transcription / Conversation analytics / Behavior detection / Outcome detection / Auto-scoring".
- The six numbered implementation H3s.

**Gong**
- Do not describe Gong features beyond what its help page states.
- Do not reuse its UI labels as our terminology.

**General**
- Do not reuse any vendor statistic without labelling it as vendor-reported and citing it. This covers Brinks Home, Equity Trust, Nubox, the "2% to 5%" Gartner figure (verify on Gartner first) and Aircall's "41%" (unsourced, do not use).
