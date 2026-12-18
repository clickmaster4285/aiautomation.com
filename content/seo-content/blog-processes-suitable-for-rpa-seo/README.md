# Blog research: which processes are suitable for RPA (process selection and scoring)

Supports: https://clickmastersaiautomation.com/services/robotic-process-automation
Research date: 12 Dec 2026. Research only: nothing written into content/.

**Method caveat.** SERPs come from the WebSearch tool (US results, standard mode). This is **not** a Google rank check: order is the tool's result order, and the tool returns links, not a positioned SERP with PAA. No keyword tool is connected: search volume, keyword difficulty, CPC and traffic are **Not available** for every term, and none were estimated. Competitor word counts are approximate, as reported by the fetch tool.

Read first (existing coverage): content/services/robotic-process-automation.ts, content/Solutions/business-process-automation.ts, content/products/general-ai-automation/ai-process-optimization.ts, content/products/ai-workflow-business-process-automation/ai-task-automation.ts and intelligent-process-automation.ts, content/blog/bpa-vs-rpa-vs-workflow-automation.ts, how-to-automate-a-business-process.ts, workflow-automation-roi.ts; content/seo-content/robotic-process-automation-seo/03 and 05.

---

## 0. Decision in one paragraph

**Keep the brief's topic** (process selection for RPA). Primary keyword **"processes suitable for RPA"**. It has the clearest informational intent of the candidates (section 2: 8 of the top 10 are selection guides, factor lists or assessment material, no product pages), no Clickmasters page targets it in keywords, title, H1 or a heading, and the service page only gives a five-question go/no-go figure on it. Every alternative topic is already owned by an H2, table, FAQ or keyword on the RPA service page (attended vs unattended, use cases, implementation stages, cost and ROI, mistakes, exception handling, monitoring), so a post on any of them would compete with the page it is meant to support. The post must stay a **selection-and-scoring** guide and link out for those topics.

---

## 1. Existing coverage and cannibalisation rules

### 1.1 What each page owns

| Page (file) | Title / H1 | Keywords field (owned terms) | Relevant H2s / blocks |
|---|---|---|---|
| /services/robotic-process-automation (services/robotic-process-automation.ts) | "Robotic Process Automation Services (RPA) \| Clickmasters" / "Robotic Process Automation Services for Business Workflows" | robotic process automation services, RPA services, RPA development / consulting / implementation / integration services, managed RPA services, RPA as a service, custom RPA solutions, **attended and unattended RPA**, RPA for legacy systems | "Business Processes You Can Automate With RPA" (8-row use-case grid by department); "Example: Order Entry From a Supplier Portal Into a Legacy ERP"; "RPA vs API Integration vs AI Automation vs Document Processing vs AI Agents"; **"Which Approach Fits Each Step?"** (5 rows: API → integrate; no API + stable screens → RPA; no API + changing screens → ask vendor or keep manual; documents → AI reads, bot enters; judgement → person); "Attended and Unattended RPA: When Each Makes Sense"; platforms; **"Is RPA the Right Tool for This Task? Five Questions"** (figure: API/import? screens change often? only a few times a month? portal terms prohibit automated access? documents/free text?); "RPA Implementation Stages" (8 stages incl. "Discovery and process assessment", "Automation feasibility analysis"); "Why a Good Bot Stops Instead of Guessing" (business vs system exceptions, selectors, virtual desktops); "After Launch: How to Tell If Your Bots Are Working"; **"Three Common RPA Mistakes"**; **"What RPA Services Cost, and How to Judge the Return"** (cost drivers + three benefit/cost/effort-saved formulas + "Prioritise tasks that are frequent, high in volume, rule-stable and error-prone"); FAQs incl. "What types of business processes can RPA automate?", "When should a business use API integration instead of RPA?", "Is RPA suitable for small businesses?"; CTA "Find Out Which Business Processes Are Ready for RPA" |
| /solutions/business-process-automation (Solutions/business-process-automation.ts) | H1 "Business Process Automation: Examples by Department and How to Choose Your First Process" | business process automation, examples, use cases, **which processes to automate**, process mapping for automation, JML, month-end close, quote to cash, end to end process automation | **"How to Choose Which Process to Automate First: Six Factors"** (volume, hand-offs, errors and rework, clear rules, system access, risk; first vs wait figure); "How to Map a Process Before You Automate It"; "Built-in Automation, a Workflow Platform, a BPM Suite or RPA: Which Fits?"; FAQs "Which processes should we automate first?", "Which processes should not be automated?" |
| /products/general-ai-automation/ai-process-optimization | "AI Process Optimization Before You Automate" | AI process optimization, process mapping for automation, **automation opportunity assessment**, as-is/to-be mapping, bottleneck analysis, process redesign, removing steps | "Automation Opportunity Assessment, Step by Step" (5 hub questions + 3 step-level incl. "whether the system involved offers an API"; four outcome groups: rules / AI with check / person supported / leave alone) |
| /products/ai-workflow-business-process-automation/ai-task-automation | "AI Task Automation for Recurring Work" | AI task automation, repetitive task automation, **which tasks to automate first**, automate data entry, **desktop task automation** | "Which Tasks to Automate First" (five traits: frequent, consistent, structured input, safe to get wrong, worth the time); "Desktop Task Automation for Older Systems" (Power Automate for desktop limits; "last resort") |
| /products/ai-workflow-business-process-automation/intelligent-process-automation | "Intelligent Process Automation (IPA)" | intelligent process automation, IPA, **RPA and AI**, IDP, human-in-the-loop, **exception handling automation** | "Traditional Automation vs Intelligent Process Automation"; "Exceptions Go to People" |
| /blog/bpa-vs-rpa-vs-workflow-automation | "BPA vs RPA vs Workflow Automation, Explained" | bpa vs rpa, rpa vs bpa, difference between rpa and bpa, **rpa vs workflow automation**, is zapier rpa, **desktop flows vs cloud flows** | "RPA vs workflow automation: screens versus APIs" (incl. "When there is no API"); supplier-invoice-to-payment built 3 ways; "Which do you need? A decision table by situation"; billing incl. Power Automate per-bot prices; "Common mistakes when choosing between them" |
| /blog/how-to-automate-a-business-process | "How to Automate a Business Process in 9 Steps" | how to automate a business process (+ plural, steps, implementation steps) | Steps 1-9; client onboarding example |
| /blog/workflow-automation-roi | "Workflow Automation ROI: How to Calculate It" | workflow automation roi, **how to calculate automation roi**, automation payback period, is workflow automation worth it | baseline; cost of time (BLS); hidden costs incl. maintenance and failed runs; worked example |
| Industry pages (6) | — | — | "What to Automate First: ..." H2s with "six signals" per industry (not RPA-specific) |

Grep of content/ (12 Dec 2026): "suitable for RPA", "RPA candidate", "processes for RPA", "RPA use cases" — **0 hits**. "which process" — BPA blog (prose), how-to post (link to solutions six factors, FAQ "Which business process should I automate first?"). "automate first" — solutions hub, sales-vs-marketing post, every industry page, platform pages (CTA copy). "attended" — RPA service (H2 + keyword), BPA blog (pricing table), ai-task-automation, many /with-* pages (prose).

### 1.2 Rules for the new post

| Topic | Owner | What the post may do |
|---|---|---|
| "processes suitable for RPA", RPA process / candidate / feasibility assessment, identifying processes for RPA | **No owner** (this post) | Primary + secondaries |
| Five go/no-go questions (API, screen change, frequency, portal terms, documents) | RPA service | Turn them into **gates before scoring** in its own wording; do not reproduce the five-question figure or its order; link "five questions we ask before building a bot" |
| "Which Approach Fits Each Step?" table | RPA service | No per-step approach table. One sentence + link |
| Use-case grid by department / "What types of business processes can RPA automate?" | RPA service | No department list. "Good candidates" H2 describes **traits** with 4-5 short one-line examples not in the grid (rate-sheet upload, status look-ups, bulk record corrections, report downloads from a portal). Link "RPA use cases by department" |
| Attended vs unattended | RPA service (H2 + keyword) | One H3 "Does it need a person at the keyboard?" (2-3 sentences) as a scoring note; link. No comparison table |
| Implementation stages / RPA implementation steps | RPA service; how-to post | "What happens after you pick a candidate" = 4 short bullets ending at the hand-off to the build; link the service stages and the how-to post. No stage names as headings |
| RPA vs workflow automation / desktop vs cloud flows | BPA vs RPA post | "Check for an API first" H2 frames it as a **gate**, not a comparison; one sentence + link for the full comparison. Do not use "RPA vs" in any heading. Do not target "RPA vs API integration" in title/H1/meta (it is the service FAQ and comparison block) |
| ROI method, payback, labour cost | ROI post (method), RPA service (RPA formula) | One H2 "Estimate the return per candidate" with **RPA-specific inputs only** (per-bot licence, machine, screen-change maintenance, exception handling time) and one illustrative calculation that uses round placeholder numbers labelled as such. No ROI formula block copied from the service; no BLS figure; link ROI post. Do not put "RPA ROI" in title/H1/meta |
| Common mistakes | RPA service (3 mistakes), BPA vs RPA post | No mistakes H2. Selection mistakes can appear as "red flags" inside "Processes not to automate with RPA" |
| Exception handling, monitoring | RPA service, IPA product | Exception **rate** as a scoring factor only; link "why a good bot stops instead of guessing" |
| Six factors for first process | Solutions hub | Name the difference: those choose a **process**; this post scores a **screen task for a bot**. One sentence + link. Factor names must differ (avoid "hand-offs"; keep "volume" and "rules" — unavoidable, but phrased per screen task) |
| Automation opportunity assessment | ai-process-optimization | Do not use the phrase in a heading; link once |
| Which tasks to automate first | ai-task-automation | Do not use the phrase |
| Supplier portal order entry (service), supplier invoice to payment (BPA post), JML (hub), client onboarding (how-to), expense claims (process-optimization), architecture practice admin (task automation) | various | **Do not reuse** any as the worked example |

---

## 2. SERPs (WebSearch, US, standard, 12 Dec 2026)

Types: G = guide/blog; V = vendor explainer or product; D = vendor documentation; A = academic/thesis; B = book excerpt; F = forum; T = training course; L = listicle of examples.

| # | processes suitable for RPA | how to identify processes for RPA | RPA process assessment | RPA candidate assessment | RPA feasibility assessment |
|---|---|---|---|---|---|
| 1 | Chalmers thesis PDF (A) | MuleSoft "How to Identify RPA Opportunities" (G) | Leiden thesis (A) | Trailhead "Identify suitable candidates" (T) | arXiv 2007.10900 viability framework (A) |
| 2 | UiPath "Five Characteristics..." (G, now redirects to 5 Factors) | Packt "Identifying processes for RPA" (B) | Springer ISeB article (A) | Adaface RPA skills test (hiring) | V-Soft "How to Conduct an RPA Feasibility Assessment" (G) |
| 3 | Deloitte CA RPA (V) | Udemy course (T) | Springer (dup) (A) | Adaface (dup) (hiring) | arXiv (dup) (A) |
| 4 | Deloitte CA (dup) (V) | Trailhead (T) | Packt (B) | Salesforce PDF (T) | Trailhead (T) |
| 5 | UiPath "5 Factors in Choosing Which Processes to Automate" (G) | MuleSoft blog (G) | AISeL WI2022 (A) | ServiceNow community "right RPA candidate" (F) | ETS thesis (A) |
| 6 | MuleSoft "How to Identify RPA Opportunities" (G) | Packt (dup) (B) | Acuvate RPA assessment tool, MS Marketplace (V) | WeCreateProblems test (hiring) | Acuvate tool (V) |
| 7 | Packt Blue Prism "finding a process suitable" (B) | UiPath forum (F) | MuleSoft docs on GitHub (D) | arXiv (A) | Emerald BPMJ (A) |
| 8 | red.ht (Red Hat short link) (G) | Chalmers (A) | core.ac.uk (A) | arXiv (dup) (A) | MuleSoft docs "Configuring Process Evaluations" (D) |
| 9 | Trailhead (T) | Hyland RPA docs "About Process Identification" (D) | MuleSoft docs (D) | WeCreateProblems (hiring) | MuleSoft GitHub (D) |
| 10 | MuleSoft blog (G) | UiPath "5 Factors" (G) | arXiv (A) | Leiden thesis (A) | Salesforce PDF (T) |
| Next | ICAEW, Packt UiPath, UiPath forum, **Zoho "Key processes perfect for RPA"**, Fortra, djplaner | Blue Prism process discovery, slideshare, Augsburg, Medium ibtech, Nintex docs, **Enterprisers Project** | WWT workshop, c-sharpcorner, PwC TR, Damco | Blueprint checklist, opus4 thesis, MuleSoft docs | Centric, **UiPath Automation Hub "Detailed Assessment Algorithm"** (D), Blue Prism community, Nagarro |

| # | which processes to automate with RPA | RPA use cases | RPA examples in business | attended vs unattended RPA | RPA implementation steps |
|---|---|---|---|---|---|
| 1 | UiPath 5 Factors (G) | IBM "Five Ways to Use RPA in Finance" (V) | MuleSoft "RPA Examples" (L) | TechTarget AMP (G) | MuleSoft "Comprehensive Guide to RPA Implementation" (G) |
| 2 | UiPath 5 Factors (alt URL) (G) | Workato (L) | Celonis "5 Examples" (L) | TechTarget "unattended vs attended vs hybrid" (G) | Fortra implementation (V) |
| 3 | MuleSoft Identify RPA Opportunities (G) | AIMultiple (L) | Appian "6 real world examples" (L) | TechTarget (G) | Fortra (dup) (V) |
| 4 | MuleSoft docs "Considering Which Processes to Automate" (D) | TechTarget "9 RPA use cases in finance" (L) | Google Cloud "What is RPA" (V) | TechTarget searchcio (G) | GSA RPA playbook PDF (gov) |
| 5 | Fortra "Determining the Best Processes" (G, 404 on fetch) | MuleSoft "RPA Examples" (L) | Workato (L) | UiPath "Attended or Unattended" (V) | Baker Tilly step-by-step (G) |
| 6 | red.ht (G) | Hyland "50+ RPA use cases" (L) | Workato (dup) (L) | Sutherland (G) | UiPath "Key Milestones" (V) |
| 7 | ICAEW (G, 404 on fetch) | Digital.gov use case inventory (gov) | Appian (L) | UiPath (dup) (V) | UiPath (dup) (V) |
| 8 | Fortra (alt) (G) | NICE (L) | Built In "22 Examples" (L) | CIO.com (G) | EY "Ten essentials" (G) |
| 9 | Towards Data Science (G) | Digital.gov (dup) | AIMultiple (L) | Nintex (V) | Inc42 5-step (G) |
| 10 | TechTarget ultimate guide (G) | Blue Prism use cases (L) | Smartsheet guide (L) | Pega community (V) | Devoteam (G) |
| Next | Packt x2, Medium ibtech, Zoho, startupsmagazine, Computerworld AU, c-sharpcorner, **Logic20/20** | Workato 25, Appian, UiPath unattended use cases, Innowise, itransition | SAP, NICE, G2 | Automation Anywhere, educative, Blue Prism, UiPath scenarios PDF, AIMultiple, TTEC | Wipro, InformationWeek, Signavio, Ranorex, Cutter, SAP, Oliver Wyman |

Extra checks for the alternative topics (top results only): **how to calculate RPA ROI** — Keyence, Automation Anywhere, Fortra, UiPath forum, Blue Prism guide, Zoho/Datamatics/Fortra calculators, Appian docs, Trailhead "estimate financial costs and ROI for candidate RPA processes" (calculator-heavy, vendor). **common RPA mistakes to avoid** — Pega, UiPath "5 pitfalls", InfoWorld, EY, NICE, Keysight, Naviant, TechTarget (vendor opinion, 2017-2023). **RPA exception handling** — IBM RPA docs, UiPath blog and docs, Camunda docs, CAI, tutorialspoint (technical documentation intent).

### 2.1 Overlap and intent

| Query | Dominant type | Overlap with "processes suitable for RPA" top 10 | Fit |
|---|---|---|---|
| processes suitable for RPA | selection guides + academic + training | — | **Primary** |
| how to identify processes for RPA | same guides (MuleSoft, UiPath, Packt, Trailhead, Chalmers, MuleSoft blog) | 6/10 | Secondary (same intent) |
| which processes to automate with RPA | same guides (UiPath, MuleSoft, Fortra, ICAEW, Zoho) | 4/10 (+ 4 in "next") | Secondary (same intent) |
| RPA feasibility assessment | academic + vendor docs + 1 guide | 1/10 (Trailhead) | Secondary, H2 |
| RPA process assessment | academic + tool docs | 2/10 (Packt, Trailhead) | Secondary, body/H3 |
| RPA candidate assessment | **split intent**: half are RPA developer hiring tests | 1/10 | Body only, never title |
| RPA use cases / RPA examples in business | listicles by department/industry | 0/10 | **Not this post**; owned by service grid; link |
| attended vs unattended RPA | definitional comparison | 0/10 | Owned by service H2; link |
| RPA implementation steps | step guides, playbooks | 0/10 | Owned by service stages + how-to post |

**Dominant intent of the primary cluster:** "give me the criteria (and ideally a way to score) for deciding which process to hand to a bot". Mostly short, older vendor posts; strongest current pages are vendor docs (MuleSoft, UiPath Automation Hub) and academic frameworks. No ranking page is written for a small or mid-sized business, and none shows a worked score.

### 2.2 Why not the alternatives

| Candidate | SERP intent | Clickmasters overlap | Verdict |
|---|---|---|---|
| RPA use cases / examples | listicles (L) | Service grid "Business Processes You Can Automate With RPA" + FAQ "What types..." | Cannibalises the service page; skip |
| Attended vs unattended RPA | comparison explainers | Service H2 + keywords field + FAQ | Owned; skip |
| RPA implementation steps | step guides | Service "RPA Implementation Stages" (8) + keyword "RPA implementation services" + how-to post | Owned twice; skip |
| RPA cost and ROI | calculators, vendor | Service cost/ROI H2 with formulas + ROI post | Owned twice; skip |
| Common RPA mistakes | opinion lists | Service "Three Common RPA Mistakes" + BPA post mistakes | Owned; skip |
| RPA exception handling / monitoring | technical docs | Service "Why a Good Bot Stops", "After Launch"; IPA "exception handling automation" | Owned; developer intent; skip |
| **Processes suitable for RPA** | selection guides | Partial: service five-question figure, hub six factors (BPA, not RPA) | **Choose**, with gate+score angle |

---

## 3. Competitors (8 fetched for the selection intent)

| # | Page | Title | Date / author | ~Words | H2 outline (short) | Scoring | Examples | Templates | FAQs |
|---|---|---|---|---|---|---|---|---|---|
| 1 | uipath.com/blog/rpa/5-factors-in-choosing-which-processes-to-automate (the "Five Characteristics..." URL now serves the same article) | 5 Factors in Choosing Which Processes to Automate | 29 Sep 2016; Nick Ostdick (Trekk) | ~1,000 | employee involvement; complexity; volume; standardization and stability; difficulty of outsourcing; differences in use | none (qualitative) | order/claims processing, data migration, AP, fraud detection | none | none |
| 2 | mulesoft.com/automation/identify-rpa-opportunities | How to Identify RPA Opportunities | no date/author | ~1,700 | demand check by department; as-is documentation; workflow modelling; optimise; "Candidates for automation: evaluate tasks with the right criteria" (I capability, II profitability); product pitch | pass/fail lists: 7 capability (digital input, structured input, defined trigger, system stability, process stability, rules-based, few variants) + 4 profitability (manual effort, repetitive, volume, process cost vs RPA cost) | web form intake, email shipment notice → invoice, payroll peaks, pizza BPMN | none | none |
| 3 | blog.zoho.com/rpa/processes-suitable-for-robotic-process-automation.html | Key processes perfect for Robotic Process Automation (RPA) | 4 Feb 2025 (upd. 6 Feb 2025); Rudhra Veena | ~550-600 | 6 traits (repetitive/rule-based; high volume; structuring disparate data; routine; multiple systems; high accuracy); "Processes that are not suitable for RPA"; conclusion | none | fraud monitoring, AP/AR reconciliation, onboarding, order transfer, price comparison across websites, compliance reports | none | none |
| 4 | enterprisersproject.com/article/2019/6/rpa-robotic-process-automation-find-use-cases | How to identify Robotic Process Automation (RPA) opportunities | 4 Jun 2019; Kevin Casey | ~800 | how to identify use cases; questions to ask; qualitative questions | yes/no lists (4 criteria; 7 questions) | banking, insurance, logistics, 30 invoice approval processes | none | none |
| 5 | logic2020.com/insight/rpa-choosing-best-processes/ | Choosing the right processes for RPA and AI in 2026 | 3 Jan 2026 (orig. Mar 2020); Logic20/20 | ~1,000-1,100 | Phase 1 suitability; Phase 2 business value; Phase 3 prioritise; selection matrix; RPA → intelligent automation | partial: 3 yes/no suitability + 4 value areas; complexity × value matrix (image only, no scale) | call-centre account lookup (running example) | gated playbook only | none |
| 6 | vsoftconsulting.com/blog/how-to-conduct-an-rpa-feasibility-assessment | How to Conduct an RPA Feasibility Assessment | 1 Oct 2020; Charan Sai Dasagrandhi | ~450-500 | process examination; technical feasibility; components (process level, metrics, applications and data, support) | none | none | checklist-style list in text | none |
| 7 | c-sharpcorner.com/article/what-processes-to-automate | Deciding Which Processes To Automate | 15 Jan 2021; Lahiru Fernando | ~550 | what is a business process; factors; conclusion | matrix as image only | none | 7 questions incl. **exception %** | none |
| 8 | automationanywhere.com/.../discovering-what-to-automate-with-rpa | Discovering What to Automate with RPA | 25 Jun 2020; Semyon Sergunin | ~500 | what makes a good candidate; opportunity assessment | 4 yes/no questions (repetitive, high-volume, rule-based, error-prone) | none | none | none |

Not usable: icaew.com "where could RPA work" (**404**), fortra.com/node/18615 (**404**), Medium ibtech (**403**, not retried), Trailhead unit (**404**), Blueprint checklist URL now an estate-assessment product page (no criteria). Packt pages are paywalled book excerpts (not fetched).

### What they all miss

| Topic | Covered | Partial | Missing |
|---|---|---|---|
| **API / import check first** | Enterprisers (one question: "lacks an API") | Logic20/20 ("software-based") | UiPath, MuleSoft, Zoho, V-Soft, c-sharpcorner, AA (6/8) |
| **Website / portal terms prohibiting automated access** | none | none | **all 8** (Zoho even suggests price comparison across websites with no caveat) |
| **Screen / application stability** as its own factor | MuleSoft ("Any change will require redevelopment") | UiPath (standardisation), Zoho ("highly dynamic"), c-sharpcorner (planned changes) | Enterprisers, Logic20/20, V-Soft, AA |
| **Exception rate** as a measured input | c-sharpcorner (% of exceptions) | MuleSoft ("lowest possible rate of special cases"), V-Soft (count errors), Zoho | UiPath, Enterprisers, Logic20/20, AA |
| **Maintenance cost** of bots | MuleSoft (maintenance + licence fees) | — | 7/8 |
| **Numeric scoring scale** | none | MuleSoft docs (2-5 levels, not in the article), Logic20/20 (matrix without scale) | all articles |
| **One worked scoring of real candidates** | **none** | Logic20/20 (one running example, not scored) | all |
| **What NOT to automate with RPA** | Zoho (one H2) | — | 7/8 |
| Attended vs unattended as a selection input | none | — | all |
| Written for small/mid-sized businesses | none | — | all (enterprise CoE framing) |
| Date freshness | Logic20/20 (2026), Zoho (2025) | — | 6/8 are 2016-2021 |

---

## 4. Facts on primary sources (verified 12 Dec 2026)

Use only these wordings. No statistics are recommended for the post.

| Source | Fact | Verbatim | URL / date on page |
|---|---|---|---|
| Microsoft Learn (training) | RPA is for apps without a usable API | "RPA enables the automation of applications that don't have an API that can be used for such automation tasks." | https://learn.microsoft.com/en-us/training/modules/robotic-process-automation/1-introduction (updated 27 Oct 2026) |
| same | Order of preference | "If a connector isn't available, you can create a custom connector if the service has a modern REST API. If an API isn't available, then Power Automate for desktop flows are available." | same |
| same | Partial APIs | "Desktop flows can also be used for situations where an API is available, but the API doesn't expose all operations that are available in the application's UI." | same |
| same | Microsoft's candidate traits | "Good opportunities exhibit the following characteristics:" Standard process; High frequency ("if the ROI exists to spend build cycles on it"); Predictable processes ("or if they might require judgment calls by humans"); Prone to human error; High risk of failures and impact | same |
| same | Smaller automations | "the solution architect should separate flows into smaller automations so that you don't have a single automation that covers the entire process." Reasons include "Error handling doesn't need to be as sophisticated." "Maintenance is simpler." | same |
| same (**do not use**) | Statistics on the same page ("60 percent of all occupations...", "Almost 50 percent...", "64 percent") | carry no source on the page | not primary; excluded |
| Microsoft Learn (docs) | What desktop flows automate | "It allows you to automate both legacy applications, such as terminal emulators, modern web and desktop applications, Excel files, and folders. You can interact with the machine by using application UI elements, images, or coordinates." | https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction (updated 24 Aug 2026) |
| UiPath Automation Hub docs | Assessment factors | Feasibility from "Process Stability" and "Applications Stability"; Automation Potential from "Degree to which the input data is structured", "Process Variability", "The input has a high level of digitization"; Ease of Implementation adds "Process Length" and "Number of Applications used" | https://docs.uipath.com/automation-hub/automation-cloud/latest/user-guide/information-about-the-detailed-assessment-algorithm (no date) |
| same | Bands | "Easy" if the result is between 65%-100%; "Medium" difficulty if between 35%-65%; "Difficult" if between 0%-35% | same |
| same | Starting assumption | "We start from the assumption that the majority of the process is 100% automatable." | same |
| UiPath Automation Hub docs 2022.4 (older version only) | Major change → On Hold | page states that if Process or Applications Stability is marked "Major change expected" the idea is set to On Hold (rule **not present** on the latest page; cite only as "older versions of UiPath's Automation Hub" or omit) | https://docs.uipath.com/automation-hub/automation-suite/2022.4/user-guide/information-about-the-detailed-assessment-algorithm |
| UiPath Orchestrator docs | Exception types | "A Business Exception describes an error rooted in the fact that certain data which the automation project depends on is incomplete or missing." "An Application Exception describes an error rooted in a technical issue, such as an application that is not responding." | https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/business-exception-vs-application-exception (no date) |
| same | Retry default | "By default, Orchestrator does not retry transactions which are failed due to Business Exceptions." | same (already used on the service page; post may reference, not repeat at length) |
| MuleSoft RPA Manager docs | Stability | "You can only automate a process if it always runs predictably, that is, if it is *stable*." | https://docs.mulesoft.com/rpa-manager/processevaluation-consider (no date) |
| same | Cost driver | "A process is costly if either one manual execution takes a lot of time or if it is carried out very often." | same |
| MuleSoft RPA Manager docs | Scale | criteria gradations run from 2 to 5 levels; "The higher the level, the better the rating for the process automation's feasibility respectively benefits." | https://docs.mulesoft.com/rpa-manager/processevaluation-configure (no date) |
| SS&C Blue Prism docs | Process Assessment Tool | PAT "simplifies the task of assessing and qualifying processes for automation readiness and potential business value"; it gives "a prioritization recommendation and ROI in terms of potential hours and cost savings." Sections: Process Profile, Automation Potential, Ease of Implementation, Benefit Opportunity | https://documentation.blueprism.com/pat/en-us/pat-about.htm (updated 27 Nov 2024) |
| Automation Anywhere blog (vendor, 2020) | Four questions | "Is the process repetitive?" "Is it high-volume?" "Is it a rule-based process?" "Is it prone to human error?" ... "If the answer to all four questions is yes, the process you're considering automating is probably a good RPA candidate." | https://www.automationanywhere.com/company/blog/rpa-thought-leadership/discovering-what-to-automate-with-rpa (25 Jun 2020) |
| LinkedIn User Agreement (example of site terms) | Terms can forbid bots | §8.2: "Develop, support or use software, devices, scripts, robots or any other means or processes ... to scrape or copy the Services"; "Use bots or other unauthorized automated methods to access the Services ..." | https://www.linkedin.com/legal/user-agreement (effective 3 Nov 2025) |

**Points the post can make (no invention):** all three big vendors' own tools score stability, input structure and variability before value (UiPath, MuleSoft, Blue Prism) → the post's gates and factors align with vendor practice; Microsoft ranks connector → custom connector → desktop flow, so the API check comes first; some sites' terms forbid bots outright (LinkedIn as a named example; the reader must read their own portal's terms, and the post is not legal advice); business exceptions are not fixed by retrying, so a high business-exception rate lowers the score.

**Deliberately not used:** any "% of RPA projects fail" figure (only secondary snippets); Microsoft training statistics (no source); vendor ROI/case claims (Bancolombia, insurers, Logic20/20 "$5 million"); Deloitte, ICAEW, Fortra (not fetched / 404).

---

## 5. Recommendation

| Item | Recommendation |
|---|---|
| Final topic | How to identify which processes are suitable for RPA: gates first (API, terms, imminent change), then score seven factors, with a worked score of four candidates |
| Primary keyword | **processes suitable for RPA** |
| Secondary (8) | how to identify processes for RPA; which processes to automate with RPA; RPA process assessment; RPA feasibility assessment; business process suitability for RPA (body); RPA automation opportunities (body, once); RPA candidate assessment (body only: split SERP with hiring tests); RPA ROI assessment (body only, in the return H2; link out) |
| Not targeted (owned) | RPA use cases, attended vs unattended RPA, RPA implementation steps, RPA vs API integration, RPA vs workflow automation, which processes to automate first, automation opportunity assessment, how to calculate automation ROI |
| Title | **Processes Suitable for RPA: How to Choose \| Clickmasters** (56 chars incl. suffix) |
| H1 | **How to Identify Processes Suitable for RPA: Seven Factors** (57) |
| Meta | "Which processes are suitable for RPA? Rule out API and terms issues first, then score seven factors, with a worked example, ROI inputs and what to avoid." (153) |
| Slug | /blog/processes-suitable-for-rpa |
| Category | Business Process Automation (existing value; the RPA-adjacent BPA vs RPA post uses it) |
| Research folder | content/seo-content/blog-processes-suitable-for-rpa-seo/README.md |

### 5.1 Outline (H2/H3)

1. **Processes suitable for RPA: the short answer** (H2, primary)
   - Five-line summary: screen work, no usable API, stable screens, rules, structured digital input, enough volume, low exception rate, terms allow it.
   - One line distinguishing this from choosing a business process ([which process to automate first] → solutions hub).
2. **What makes a process suitable for RPA** (H2, primary) — the bot works the screen a person uses (Microsoft quote on apps without an API); so suitability is about the **screens and inputs**, not only the process. 2 short paragraphs.
3. **Three gates to pass before you score anything** (H2)
   - H3 Is there an API, import or vendor feature? (Microsoft order of preference; partial-API exception quote; link "API integration" to /services/data-and-integration; one sentence + link to BPA vs RPA post for the full comparison)
   - H3 Do the site's or application's terms allow automated access? (LinkedIn §8.2 as a named example; read your portal's terms or ask the vendor in writing; not legal advice)
   - H3 Is a major change coming? (system replacement, portal redesign, process redesign; vendor tools put these on hold — cite UiPath only as "older Automation Hub versions" or drop)
   - Link once: "the five questions we ask before building a bot" → service page.
4. **Seven factors that decide whether RPA fits** (H2, primary variant "business process suitability for RPA" in body)
   - Volume and frequency; Clear rules (variability); Structured, digital input; Exception rate (business exceptions retrying will not fix — UiPath definition); Screen and application stability; Number of applications and screens (length); Cost of a mistake.
   - H3 Does it need a person at the keyboard? (attended vs unattended as a note, 2-3 sentences, link to service H2)
   - Note: UiPath, MuleSoft and Blue Prism assessment tools use similar inputs (section 4 facts).
5. **Good candidates for RPA** (H2) — traits + 4-5 one-line examples not in the service grid: monthly rate-sheet upload into a legacy desktop system; status look-ups across a few portals where terms allow; bulk record corrections in an app with no bulk import; scheduled report downloads from a vendor portal; data entry into a terminal/green-screen app. Link "RPA use cases by department" → service grid.
6. **Processes not to automate with RPA** (H2) — API exists; terms forbid; judgement per case; unstructured inputs without an AI reading step (link IDP / IPA); rare tasks; process about to change; high-cost errors without a review step; screens that change often (Citrix/virtual desktop note → link service reliability section). Short bullet list with reason each.
7. **How to score and prioritise RPA candidates** (H2; "RPA process assessment" / "RPA feasibility assessment" in H3s)
   - H3 A simple scoring sheet (gates pass/fail; seven factors scored 1-3; total /21; tie-break on cost of a mistake). Explain it ranks, it does not predict.
   - H3 Worked example: four candidates at a 50-person freight forwarder (section 5.2), labelled illustrative.
   - H3 Feasibility vs value: plot score against hours per month (diagram 2).
8. **Estimate the return per candidate** (H2; "RPA ROI assessment" once in body)
   - RPA-specific cost lines only: per-bot licence (link to service platforms section for prices; do not quote prices), a machine for unattended runs, maintenance after screen changes, time spent on exceptions, build spread over the bot's life.
   - One illustrative calculation for the winning candidate with round placeholder numbers clearly labelled "your figures go here" (no BLS rate, no formula block). Link "how to calculate automation ROI" → ROI post for the method.
9. **What happens after you pick a candidate** (H2) — 4 bullets: record the task with the person who does it, odd cases included; collect 20-30 real past items as the test set; agree the exception route and owner; decide attended or unattended. Then link "how we build and run bots" → service stages; "how to automate a business process" → how-to post. No stage names as headings.
10. **FAQs** (H2) — 8 below.
11. Where to go next / CTA → /services/robotic-process-automation (two anchors) and /free-automation-audit.

(Primary phrase in H2s 1, 2 and the H1; variant in H2 4 body. Body H2s: 9 + FAQ.)

### 5.2 Worked scoring example (illustrative, not a client case)

50-person freight forwarder; legacy Windows freight system with no API or import for rates; staff use carrier websites and Excel. Score 1 (poor) to 3 (good) on each factor after gates.

| Candidate | Gate: API/import? | Gate: terms? | Gate: change coming? | Vol | Rules | Input | Exceptions | Screens stable | Apps/screens | Cost of mistake | Total /21 | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A. Monthly carrier rate sheets (Excel) keyed into the freight system's rate screens | none in freight system → pass | own system → pass | no | 2 (monthly, hundreds of rows) | 3 | 3 (Excel) | 3 | 3 | 3 (2 apps) | 2 (wrong rate visible on quote; review sample) | **19** | **Build first** (attended or scheduled) |
| B. Container status look-ups on 4 carrier sites, typed into shipments | 2 carriers offer tracking APIs/feeds → those use integration | check each carrier's terms; one forbids bots → fail for that carrier | no | 3 | 3 | 3 | 2 | 1 (sites redesign) | 1 (5 apps) | 2 | 15 for the remaining carriers | **Integrate where an API exists; RPA only for allowed portals, later** |
| C. Customs entry data keyed from supplier commercial invoices (PDF) into a desktop filing app | none → pass | pass | no | 3 | 2 | 1 (varied PDFs) | 1 | 3 | 2 | 1 (penalty risk) | 13 | **AI reads + person checks + bot enters**; after A proves out (link IDP) |
| D. Approving customer credit limits | — | — | — | 1 | 1 | 2 | 1 | 3 | 2 | 1 | 11 | **Not RPA**: judgement; support the person instead |

Do not reuse: supplier-portal order entry (service example), supplier invoice to payment (BPA post). Avoid naming real carriers.

### 5.3 FAQs (8)

1. What processes are suitable for RPA? (rule-based screen work with structured digital input, no usable API, stable screens, enough volume)
2. How do you identify processes for RPA? (list screen tasks people repeat; pass the three gates; score seven factors)
3. What is an RPA feasibility assessment? (checks whether a bot can do the task reliably: API, terms, stability, inputs, exceptions; separate from value)
4. Which processes should not be automated with RPA? (API exists, terms forbid, judgement, rare, changing screens, unstructured inputs without AI)
5. Should I use RPA or an API integration? (API whenever it covers the operation; RPA for what it does not — Microsoft's partial-API point; one line, link-free per house rule)
6. How many exceptions are too many for RPA? (no published threshold; if people would still handle a large share by hand, the saving shrinks; count them on 20-30 real items first)
7. Can small businesses use RPA? (yes for one task in one legacy app; desktop flow tools; start attended) — careful: service has "Is RPA suitable for small businesses?" → reword as "Is RPA worth it for a single task?" to avoid duplicating the FAQ
8. How do you prioritise RPA candidates? (score, then compare against hours a month; start with the highest score, not the biggest process)

### 5.4 Diagram ideas

1. **Gate then score funnel:** candidate tasks → three gates (API? terms? change coming?) with exits to "integrate", "don't automate", "wait" → seven-factor score → shortlist.
2. **Score vs hours matrix:** x = suitability score (/21), y = hours per month; the four example candidates plotted; quadrants "build first / build later / integrate instead / leave with people". Label "Illustrative example".
3. **Seven factors scorecard** (blank, copyable): rows = factors, columns 1/2/3 with one-line descriptors.

### 5.5 Internal links (files checked under d:\AI Automation on 12 Dec 2026)

| # | Anchor | URL | Source file |
|---|---|---|---|
| 1 | robotic process automation services | /services/robotic-process-automation | content/services/robotic-process-automation.ts |
| 2 | the five questions we ask before building a bot | /services/robotic-process-automation (second anchor) | same |
| 3 | RPA use cases by department | /services/robotic-process-automation (third, only if service allows 3; else drop) | same |
| 4 | which process to automate first | /solutions/business-process-automation | content/Solutions/business-process-automation.ts |
| 5 | BPA vs RPA vs workflow automation | /blog/bpa-vs-rpa-vs-workflow-automation | content/blog/bpa-vs-rpa-vs-workflow-automation.ts |
| 6 | how to calculate automation ROI | /blog/workflow-automation-roi | content/blog/workflow-automation-roi.ts |
| 7 | how to automate a business process | /blog/how-to-automate-a-business-process | content/blog/how-to-automate-a-business-process.ts |
| 8 | API integration | /services/data-and-integration | content/services/data-and-integration.ts |
| 9 | connecting your CRM and ERP | /blog/crm-erp-integration | content/blog/crm-erp-integration.ts |
| 10 | fix the process before you automate it | /products/general-ai-automation/ai-process-optimization | content/products/general-ai-automation/ai-process-optimization.ts |
| 11 | intelligent document processing | /products/ai-document-data-intelligence/intelligent-document-processing | content/products/ai-document-data-intelligence/intelligent-document-processing.ts |
| 12 | intelligent process automation | /products/ai-workflow-business-process-automation/intelligent-process-automation | content/products/ai-workflow-business-process-automation/intelligent-process-automation.ts |
| 13 | desktop task automation for older systems | /products/ai-workflow-business-process-automation/ai-task-automation | content/products/ai-workflow-business-process-automation/ai-task-automation.ts |
| 14 | business process automation services | /services/business-process-automation | content/services/business-process-automation.ts |
| 15 | AI process automation services | /services/ai-automation | content/services/ai-automation.ts |
| 16 | AI agents vs workflow automation | /blog/ai-agents-vs-workflow-automation | content/blog/ai-agents-vs-workflow-automation.ts |
| 17 | n8n vs Zapier vs Make | /blog/n8n-vs-zapier-vs-make | content/blog/n8n-vs-zapier-vs-make.ts |
| 18 | invoice automation | /solutions/invoice-automation | content/Solutions/invoice-automation.ts |
| 19 | AI logistics automation | /products/industry-specific-ai-automation/ai-logistics-automation | content/products/industry-specific-ai-automation/ai-logistics-automation.ts |
| 20 | automation for accounting firms | /industries/ai-automation-for-finance-accounting | content/Industries/finance-accounting.ts |
| 21 | enterprise AI automation | /products/general-ai-automation/enterprise-ai-automation-solutions | content/products/general-ai-automation/enterprise-ai-automation-solutions.ts |
| 22 | free automation audit | /free-automation-audit | app/free-automation-audit/ |

Rules: no /solutions/*/for-* links (noindexed); no links in FAQ answers (house rule); one link per target except the service page (2, max 3). Inbound after publishing: a "Guides" line on /services/robotic-process-automation (near "Is RPA the Right Tool..." and in "Related Services and Guides"), the BPA vs RPA post ("When there is no API"), the solutions hub RPA row, ai-task-automation "Desktop Task Automation for Older Systems" (remember the product file's internalLinks array), intelligent-process-automation.

---

## 6. Open items

- Keyword metrics: Not available. When a tool is connected, compare "processes suitable for RPA" with "how to identify processes for RPA" and "which processes to automate with RPA"; swap the title if one is clearly larger (H1 already covers "identify").
- Owner: confirm the freight forwarder example (generic tools, no real carrier names) and whether the service page's RPA cost formulas may be referenced by link from the return H2.
- Consider retitling the service CTA H2 "Find Out Which Business Processes Are Ready for RPA" only if it later competes; currently commercial, leave as is.
- Re-verify Microsoft, UiPath, MuleSoft, Blue Prism and LinkedIn quotes on the publish date.

---

## 7. Published (12 Dec 2026)

- File: content/blog/processes-suitable-for-rpa.ts; diagrams: scripts/content-images/pages/blog-processes-suitable-for-rpa.mjs (gates 2678, matrix 2316, og).
- Meta changed to "Find processes suitable for RPA: rule out API and terms issues first, then score seven factors, with a worked example, ROI inputs and what to avoid." (148) so the exact keyword is in it.
- Fact check: fact-check-2026-12-12.md (24 rows; 5 required fixes applied, plus optional: candidate C's applications named, "usually", LinkedIn ellipsis). UiPath "On Hold" rule not used.
- Inbound: /services/robotic-process-automation (2), /solutions/business-process-automation, /blog/bpa-vs-rpa-vs-workflow-automation, /products/ai-workflow-business-process-automation/ai-task-automation (+ internalLinks), nav Resources menu, /blog hub, sitemap_blogs.
- Score 100. Byline: team (no author set). Owner: confirm the freight forwarder example.
