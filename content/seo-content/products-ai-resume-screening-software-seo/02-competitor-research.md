# 02 · Search results and competitor research

Searched 10 December 2026 (titles and domains from the search tool, approximate order, not true Google positions).

## "AI resume screening software"
Workable resources (vendor), G2 (reviews), Dice hiring (vendor blog), Metaview (vendor listicle), People Managing People ("10 Best AI Resume Screening Software 2026"), 100hires (vendor), TestGorilla (vendor listicle), Willo (vendor listicle), dev.to (listicle).

## "AI CV screening"
UNU C3 research prototype, Employment Hero UK (vendor blog), ERE.net, Rippling (vendor listicle, UK), Jotform AI screener, Teamdash help, JOIN glossary, HR Headquarters IE, Bryq.

## "automated resume screening"
Indeed Hire, arXiv LLM screening papers, Workable, Workato, Toggl, hireEZ, TestGorilla, Oleeo glossary, IEEE paper.

## "AI resume screening bias"
Brookings (Wilson & Caliskan write-up), arXiv fairness survey, Stanford News (secondary, not opened), TechRepublic, Fisher Phillips, SHRM.

## Likely "People also ask"
What is AI resume screening? Is AI resume screening legal? Is AI resume screening biased? How do I get my resume past AI screening? What are knockout questions? What is the best AI resume screening software? How accurate is resume parsing? What is blind resume screening? How can I screen resumes faster? Can ChatGPT screen resumes?

## What ranking pages cover
"Best tools" listicles with feature tables; "rank hundreds of CVs in seconds" and "reduces bias" claims; parse-score-rank pipelines; ATS integrations; bias pages citing Amazon and university LLM studies.

## Gaps this page fills
- What vendors' own documentation says their tools do (score, grade, rank, auto-advance, silent knockouts).
- Knockout questions in depth, including silent disqualification and UK indirect discrimination.
- Parsing failure modes from a vendor help page.
- Prompt injection in CVs (OWASP LLM01:2025).
- Selection research (Sackett et al. 2022) on where time is better spent.
- An openly stated position: no scoring or ranking AI, people read every application.

## 11 Dec 2026, research round 2

Searched with WebSearch (US results, not Google rank). No volumes or rankings are claimed.

- **What the results show.** The head term and "best tools" searches are mostly vendor-written listicles, vendor product pages and G2 or SourceForge. "AI resume screening" brings up vendor explainers. Searches on bias and legality bring up research, news and law firms. There is no agency service page in the results, only n8n templates that score candidates.
- **Honest view.** A buyer's guide that refuses to score candidates is unlikely to reach page 1 for "AI resume screening software". Its best chances are "AI resume screening", "AI CV screening", the legality and bias questions, and longer buyer questions.
- **Competitors analysed:**
  - Workable screening assistant
  - Indeed guide
  - 100Hires (the strongest vendor page)
  - Manatal (parsing)
  - Metaview listicle (the closest to a buyer's guide)
  - Willo listicle
  - Recruiterflow guide
  - n8n template 8646 (a scoring pipeline)
  - Not loaded: People Managing People (403)
- **Where we lead:**
  - Only 2 of the 8 mention the law, in one or two lines (NYC and the EU). We cover NYC, California, Colorado, the EU and the UK.
  - None cite primary bias research, and 3 claim AI *reduces* bias.
  - None cover prompt injection or automation bias.
  - None critique vendor features using the vendors' own documentation.
- **Gaps found (count):**
  - ATS relationship (5)
  - keyword vs contextual matching (5)
  - buyer checklist (4)
  - "does it auto-reject?" (4)
  - accuracy and false negatives (4)
  - cost (4; ours NEEDS OWNER)
  - test on a closed role (4)
  - data privacy and model training (3)
  - AI-written CVs (3; owned by the sibling ai-recruitment-software)
- **Added:**
  - "candidate screening", "applicant screening" and "applicant tracking system (ATS)" in the intro
  - keyword matching vs inferred matching in the explainer
  - a new section, "Questions to Ask Before Buying AI Resume Screening Software": what the tool does alone, evidence per criterion, bias audit, unreadable CVs, data and training, testing on a closed role
  - OCR for photographed CVs in the parsing section
  - a link to the sibling's section on application fraud
  - FAQs: does it auto-reject, is it the same as an ATS, how accurate is it (15 FAQs in total)
- **NEEDS OWNER:**
  - our pricing
  - how our builds handle candidate data (no training on CVs, DPAs, residency)
  - timelines and results
  - any change to the testing step
  - any promise of a reasonable-adjustments route
