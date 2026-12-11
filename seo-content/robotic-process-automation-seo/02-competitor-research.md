# 02 — Competitor research

Checked 5 Dec 2026. Rankings come from the search tool's result order, which approximates Google. Search volumes were not available. Some pages could not be fetched: HCLTech (connection reset), Itransition (404), and Yalantis, Bacancy and Armanino (403).

## SERPs

| Query | What ranks | Service pages |
|---|---|---|
| robotic process automation services | HCLTech, Infosys BPM, CGI, Protiviti, RSM | All service pages, **all enterprise consultancies** |
| RPA services | IBM guide, gov.ie, CGI, PwC, AWS Marketplace, Future Processing guide, N-iX, Yalantis | Mixed |
| RPA consulting services | G2 and Clutch directories, Centric, N-iX, Bacancy, HCLTech | Yes, below the directories |
| RPA as a service | Celonis guide, UiPath cloud RPA, G-Cloud, Automation Anywhere blogs | Almost none. **Read as cloud RPA**, not a managed service |
| RPA implementation services | AWS, Deloitte, HCLTech, CGI, Protiviti, MSPs | Yes |
| RPA for small business | UiPath blog, G2 forum, listicles | No. Informational |
| RPA contact center | TechRepublic, Forrester, NICE, CX Today | No. CCaaS vendors and media |
| UiPath vs Power Automate | Zapier blog, UiPath, review sites | No |

**Pattern:** service pages rank only for "services", "consulting" and "implementation", and those SERPs belong to enterprise firms. No SMB agency ranks.

## Scored pages (/100, same rubric as file 10)

| Page | ~Words | Score |
|---|---|---|
| purrweb.com/services/rpa-development-services | 2,000–2,500 | **78** |
| velvetech.com/robotic-process-automation-services | 1,300–1,500 | 75 |
| centricconsulting.com (RPA consulting) | 1,600 | 70 |
| cloud4c.com …/rpa-implementation-services | 1,100 | 63 |
| n-ix.com/rpa-services | 1,000 | 61 |
| wiserbrand.com/services/rpa-consulting | 1,500 | 60 |
| intellias.com/robotic-process-automation-services | 1,000 | 58 |
| petronellatech.com …/rpa-implementation-services | 300 | 58 |
| protiviti.com/us-en/robotic-process-automation | 750 | 55 |
| rsmus.com …/robotic-process-automation | 450 | 55 |

## Top three

- **Purrweb (78):**
  - **Strengths:** nine buyer-led FAQs (legacy systems without APIs, maintenance frequency, attended vs unattended), governance and exception paths, and an honest note on compliance.
  - **Prices quoted:** "$25,000–$80,000 implementation benchmark, excluding licenses"; "2–4 weeks for one-process PoC".
  - **Gaps:** no RPA case study, no SMB framing, no managed-bot pricing.
- **Velvetech (75):**
  - **Strengths:** ten FAQs, including RPA vs agentic AI. It is the only page that covers agents in the body, and it has a "When to Choose RPA" section.
  - **Prices quoted:** "a small-scale RPA implementation can cost between $5,000 and $15,000"; "3-day proof of concept".
  - **Gaps:** enterprise framing, vague maintenance.
- **Centric (70):**
  - **Strengths:** the only top page that explains RPA as a service (consumption pricing, low-risk pilot), plus a named case study.
  - **Gaps:** unsourced "ROI in as little as 3 months" and "up to 30%"; no prices.

**Other anchors:**

| Source | Figure |
|---|---|
| Petronella | "2-6 weeks" for a single bot |
| Wrk (managed) | "$1,000 build fee + $250/month" (unverified, via a listicle) |
| Automation Anywhere | Cloud Starter $750/month (unverified) |

## Gaps we took

1. **"Bots for systems with no API" as the core message.** RPA is the last resort, with a feasibility check first and an API/RPA/AI decision table. Only Velvetech partly does this.
2. **A production bot vs a demo, plus who fixes breakage.** Covered by a dedicated machine, a credential vault, a check after every step, exceptions to people, monitoring, a rescue-and-take-over engagement, and fixes included in RPA as a service.
3. **RPA as a *managed* service**, explained plainly with project vs service. The SERP reads "RPAaaS" as cloud RPA, so the page pairs it with "we build and keep running them".
4. **RPA vs AI agents:** an FAQ only, not targeted.

**Not taken:** published prices. That decision is yours (file 08).

## 11 Dec 2026 refresh

Web search tool, not a live Google results page; no volumes or rankings. Ten queries (primary plus the brief's nine secondaries). Large consultancies (HCLTech, CGI, Protiviti, RSM, Infosys) dominate "robotic process automation services"; dev shops dominate development, consulting, implementation and custom queries; "RPA integration services" returns vendor docs; "company" and "enterprise" queries return lists and directories.

Eight service pages analysed (Protiviti, RSM, Innowise, N-iX, Trinetix, Radixweb, Accelirate, Centric). None publishes prices; case studies are vague or off-topic; five of eight give no clear RPA definition; only one explains attended vs unattended; none compares RPA, API and AI properly. Their statistics are unsourced or dated and were not reused.

Gaps the revision fills: an honest RPA vs API vs AI vs IDP vs agents comparison, cost drivers and a return formula, licensing facts, bot maintenance, concrete security practice, task selection criteria, department use cases, small-business fit and a clearly labelled example.
