# 02 — Competitor research

Checked 5 Dec 2026. Rankings come from the search tool's result order, which approximates Google. Search volumes were not available. MindInventory returned 403 and was not scored.

## SERPs

| Query | What ranks | Intent |
|---|---|---|
| business process automation services | process.st, Toptal, N-iX, IBM guide, NTT Data, ScienceSoft, Zignuts, Innowise, Suntec | **Mostly service pages.** Our target |
| business process automation company | process.st listicle, CB Insights, Workday, N-iX, Toptal, Automation Anywhere, Kissflow | Split between services and SaaS |
| business process automation consulting | IBM Consulting (5 locales), Toptal, itransition, Centric | Enterprise consultancy; IBM dominates |
| BPA services for small business | CBIZ (BPO), blogs, Capterra, Clutch list | **Almost no strong SMB service page.** This is the gap |
| end-to-end process automation | SAP, Workato, Appian, Camunda, UiPath | Platform intent. Avoid |
| order to cash / procure to pay automation | Workato, Esker, Coupa, Tipalti, Ramp, enterprise BPO | SaaS. Use as examples only |
| employee onboarding automation services | ADP, monday.com, Paylocity, Zapier | HR SaaS. Use as a use case |

A probe for "BPA agency Zapier Make n8n done-for-you" returned only Fiverr and Upwork gigs.

## Scored pages (/100, same rubric as file 10)

| Page | ~Words | Score |
|---|---|---|
| innowise.com/services/business-process-automation | 2,000–2,500 | **80** |
| n-ix.com/business-process-automation-services | 1,500–1,800 | 77 |
| hackceleration.com/agency/ops | ~2,000 | 76 |
| scnsoft.com/operations-management/business-process-automation | ~2,000 | 74 |
| toptal.com …/business-process-automation-services | 1,500–2,000 | 69 |
| radixweb.com/services/business-process-automation | 1,500–1,800 | 69 |
| sigosoft.com/services/n8n-make-zapier-automation | ~1,000 | 69 |
| zignuts.com …/business-process-automation-services | ~1,900 | 60 |
| centricconsulting.com …/enterprise-automation-services | 1,500–1,800 | 59 |
| suntecindia.com/business-process-automation-services | ~1,350 | 55 |

Accuracy was weak everywhere. The pages carry unsourced claims such as "reduce errors by 95%" (Suntec), "up to 50%" (Innowise) and "80% of manual tasks in 30 days" (Radixweb). No page shows a published or updated date.

## Top three

- **Innowise (80):**
  - **Strengths:** a full taxonomy, a 7-step process, a six-factor cost table, a CTO byline, Clutch reviews and ISO certifications.
  - **Pricing:** none published, only budget tiers on the form.
  - **Gaps:** enterprise stack only (UiPath, SAP, Mendix), no SMB examples, no human-approval design.
- **N-iX (77):**
  - **Strengths:** a 5-stage journey, statistics that name their sources, and FAQs including "BPA vs RPA" and "how to choose a BPA company".
  - **Pricing:** none.
  - **Gaps:** Fortune-500 framing, no worked process flows.
- **Hackceleration (76), the closest analogue to us:**
  - **Strengths:** "fix the process, then automate it", a tool-neutral n8n/Make/Zapier FAQ, and "When is automating NOT the right move?"
  - **Pricing:** "A project starts from $2,000"; "one week to six months"; "free 60-minute audit".
  - **Gaps:** thin E-E-A-T, no end-to-end process blueprints, no AI governance.

## Price anchors competitors publish (for the price decision)

| Source | Price / time |
|---|---|
| Contra listing | from $1,299 |
| Hackceleration | from $2,000; one week to six months |
| Clutch (Bravado) | retainers of about $2,500–$4,500/month |
| Radixweb | 2–6 weeks (limited scope), 6–12 weeks (mid), 3–6+ months (enterprise) |
| Innowise form tiers | under $15K up to more than $500K |

## Gaps we took

1. **SMB-sized, worked process flows.** The worked example (purchase-to-payment) goes step by step from trigger to approvals, AI step, exceptions and record. Competitors list process names but never show the flow.
2. **Human approvals and AI guardrails.** Segregation of duties, named approvers, exception queues and AI output checked against records. This is missing from every enterprise page.
3. **A decision framework and honest "don't automate" guidance.** BPA vs workflow vs RPA vs integration, five readiness questions, a "not a fit" section, and ownership and handover.

**Not taken:** published prices and timelines. That decision is yours (file 08).

## Round 2, 12 Dec 2026

See `research-round-2-2026-12-12.md`, which has 8 SERPs, 8 competitors (Makeitfuture, Brewster, Janea, Velvetech, Imaginovation, N-iX, Innowise, Zignuts) and 16 gaps ranked by count.
