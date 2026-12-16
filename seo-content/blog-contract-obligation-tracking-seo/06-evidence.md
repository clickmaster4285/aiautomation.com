# 06 – Evidence file: contract obligation tracking

Checked on 2026-12-16. Every quote below was copied from the text of a document I downloaded and read (PDF text extracted with pdftotext) or from the HTML of the page itself. I removed bullet glyphs and line-break artefacts. Where the source has a typo I have marked it [sic]. Page references give the **printed page number** (as shown on the page) and the **PDF page index**.

None of this is legal advice. Most sources are public-sector guidance written for government buyers. Where a quote is used in a vendor-neutral, private-sector article, frame it as "government guidance recommends..." and do not present it as a legal requirement for private businesses.

---

## 0. Source register and fetch log

| ID | Source | URL | Status on 2026-12-16 |
|---|---|---|---|
| UK-CMP | Cabinet Office, *The Contract Management Playbook: Government guidance on the effective management of contracts*, March 2026, Crown copyright, OGL v3 | https://assets.publishing.service.gov.uk/media/69c15da17e02b81c0d1c7682/20.47_CO_Contract_Management_Playbook_Final_Web.pdf | Downloaded (1.39 MB) and read: foreword, key policies, chapters 1–5 and 7. Printed page = PDF page − 4. |
| NISTA | NISTA PFI Centre of Excellence, *Contract Management Plan: A practical guide to building, using and maintaining your PFI contract management plan*, "Published 2026" | https://assets.publishing.service.gov.uk/media/69b828d1fdbfc4d58fc8d046/NISTA_Contract_Management_Guidance_CMP.pdf | Downloaded (1.10 MB) and read in full (13 text pages). **Note:** the document is guidance on **PFI** (Private Finance Initiative) contract management plans, not general contract management guidance. Printed page = PDF page. |
| AU-CMG | Australian Government Department of Finance, *Australian Government Contract Management Guide*, August 2025, © Commonwealth of Australia 2025, CC BY 4.0 | Requested URL: https://www.finance.gov.au/sites/default/files/2026-11/australian-contract-management-guide-august-2025.pdf | **Fetch failed.** finance.gov.au returned HTTP 403 to WebFetch, and curl got a connection reset or timeout. The guide landing page https://www.finance.gov.au/government/procurement/contract-management-guide also returned 403. |
| AU-CMG (copy used) | Same document, August 2025 edition, at the earlier official path | https://www.finance.gov.au/sites/default/files/2025-09/Australian-Contract-Management-Guide-August_2025.pdf, read from the Internet Archive capture of 28 Jan 2026: https://web.archive.org/web/20260128110807/https://www.finance.gov.au/sites/default/files/2025-09/Australian-Contract-Management-Guide-August_2025.pdf | Downloaded from the Wayback Machine (3.43 MB, 79 pp) and read: executive summary, introduction, steps 1–4. The cover reads "August 2025". **I could not confirm** that the 2026-11 file is byte-identical, or whether Finance has since updated it for the CPR changes of 17 Nov 2025. Before publishing, cite the live finance.gov.au URL and spot-check the quotes in a normal browser. Printed page = PDF page − 4. |
| FAR | U.S. Federal Acquisition Regulation, acquisition.gov (FAC 2026-01, effective 03/13/2026) | https://www.acquisition.gov/far/17.204 · https://www.acquisition.gov/far/17.207 · https://www.acquisition.gov/far/52.217-9 | Read (HTML). The site also displays a "FAR Overhaul" banner, so check again before publishing. |
| HCR | HCR Law (UK law firm), Amelia Anderson, "Don't get snowed in: check your renewal and termination dates before the year ends", datePublished 2026-11-19 | https://www.hcrlaw.com/news-and-insights/dont-get-snowed-in-check-your-renewal-and-termination-dates-before-the-year-ends/ | Read (HTML). |
| WCC1 | World Commerce & Contracting, "Contract Management Whitepaper – August 2025: An Overlooked Driver of Business Agility and Financial Performance" (landing page) | https://info.worldcc.com/contract-management-aug-2025 | Read the landing page only. The full whitepaper sits behind a form and I did not read it, so the methodology was **not** verified. |
| WCC2 | WorldCC news, "Contracting: The Overlooked Source of Procurement Value", 23 Jan 2026 | https://news.worldcc.com/news-from-worldcc/contracting-the-overlooked-source-of-procurement-value | Read (HTML). |
| — | Morgan Lewis "Contract Corner: Term (Part 2)" | https://morganlewis.com/blogs/sourcingatmorganlewis/2016/10/contract-corner-term-part-2 | **404**, not used. |

---

## 1. What contract management is, and that it runs for the whole life of the contract

**1.1**
> "Contract management refers to all the activities undertaken by an entity, after the contract has been signed or commenced, to manage the performance of the contract (including any corrective action) and to achieve the agreed outcomes."

- AU-CMG, "What is contract management?", printed p.5 (PDF p.9).
- **Safe to use as:** the definition for the article (post-signature focus). Attribute it to the Australian Government guide.

**1.2**
> "It is important that contracts are managed consistently and actively throughout their life in accordance with their terms."

- AU-CMG, "What is contract management?", printed p.5 (PDF p.9).
- **Safe to use as:** support for the claim that obligation tracking continues across the whole contract life.

**1.3**
> "Contract management does not necessarily end when the deliverables are achieved and the term expires, there may be further actions that are required such as: transition out activities; knowledge transfer and additional training; return of equipment; and disposal of assets."

- AU-CMG, printed p.5 (PDF p.9).
- **Safe to use as:** "Post-expiry obligations still need tracking."

**1.4**
> "It is important for officials to actively manage contracts throughout the contract's life to ensure that all contract requirements are met."

- AU-CMG, Executive summary, printed p.1 (PDF p.5).
- **Safe to use as:** a whole-life statement.

**1.5**
> "In order to fully realise the benefits of `getting it right at the start', there needs to be effective management of the contract through the whole of the life cycle."

- UK-CMP, Foreword (PDF p.5).
- **Safe to use as:** UK government statement on whole-life contract management.

**1.6**
> "Historically, contract management has been under-valued and underfunded, leading to a `let and forget' culture that neglects the necessary investment in time, resource, and skills."

- UK-CMP, Key policy 3, printed p.10 (PDF p.14).
- **Safe to use as:** the "sign and forget" problem framing. The Playbook's own phrase is "let and forget". Quote it exactly.

**1.7**
> "The main focus of contract management will begin once the contract has been awarded and mobilised, when the contract manager ensures the contract is performed according to its terms."

- UK-CMP, "What is contract management?", printed p.7 (PDF p.11).
- **Safe to use as:** the post-signing focus.

**1.8**
> "Ensuring seamless continuity in contract management from the business case to contract exit is critical for avoiding risks such as escalating costs, delays, performance declines, or even contract failure. Gaps in management, whether due to transitions in resource, inadequate systems, or unclear processes, increase these risks."

- UK-CMP, Key policy 8 "Maintain continuity throughout the life of the contract", printed p.12 (PDF p.16).
- **Safe to use as:** why handovers and systems matter.

**1.9**
> "Around one-third of public sector spend is with private suppliers"

- UK-CMP, Foreword (PDF p.5). The same section says "Around one-third of government spending is through contracts" (printed p.4, PDF p.8).
- **Safe to use as:** UK public-sector context only. The figure is the Playbook's own claim and has no cited dataset.

**1.10**
> "To deliver its programs, the Australian Government awards on average 75,000 contracts each year with an annual total value which has grown from $40 billion in 2012-13 to $99 billion in 2023-24."

- AU-CMG, Introduction, printed p.4 (PDF p.8). The footnote says the figures come from Department of Finance statistics on contracts reported on AusTender and "only refer to procurements valued at $10,000 and above."
- **Safe to use as:** scale context, cited to the guide and to AusTender as its stated source. This is a **secondary use** of AusTender data, and the original statistics page was not checked.

---

## 2. Contract management plan and obligations register (matrix): what they contain

**2.1 Australian CMP contents table (most useful single item)**
> "A contract management plan should contain:
> Key activities – A summary of key activities to be completed (including milestones/dates, contract expiry, notice periods, extension options, contract review timings and processes etc) and who is responsible for each activity.
> Roles and responsibilities – A list of the main individuals involved in the contract, their positions, contact details and their responsibilities (for both the procuring entity and the supplier).
> Risk management – Details of risks that have been identified and how and by whom they will be managed (for more complex contracts this may be a separate risk management plan and/or risk register).
> …
> Performance management – Details of how performance will be managed, including the reporting of Key Performance Indicators (KPIs) or Service Level Agreements (SLAs), how data will be gathered, verified and calculated, details of remedies or withholds etc.
> …
> Insurance and guarantees – Details of any insurance certificates, bank guarantees, indemnities or Statements of Tax Record provided by the supplier, any expiry or renewal dates and storage location details.
> Contract variations – Details of the process as defined in the contract for requesting variations to the contract and details of delegates.
> Extension options or contract renewal – Details of options and information about review of the contract and the process for extending the contract as well as the lead-time needed for any re-tender or contract renewal."

- AU-CMG, section 1.3 "Develop a contract management plan", table, printed p.25 (PDF p.29). The source is a two-column table. I joined each row as "Heading – text" and "…" marks rows left out: Contract governance, Supplier reporting, Meetings, Delivery and acceptance, Payments arrangements, Specified personnel, and Supplier access and security.
- **Safe to use as:** the backbone of "what to capture in an obligations register", attributed to the guide. It explicitly lists **notice periods**, **extension options**, **contract expiry**, and **who is responsible**.

**2.2**
> "It should not duplicate or replicate contract information, but instead provide references to agreed interpretations, relevant clauses, and other supporting information to help you manage the contract. This is to ensure that, should information change in the contract or other documents, it is not contradicted by the contract management plan."

- AU-CMG, s1.3, printed p.25 (PDF p.29).
- **Safe to use as:** "Link every register entry to its clause. Don't retype the contract."

**2.3**
> "Transactional and routine contracts may not need a written contract management plan. More complex or higher risk contracts would usually require a detailed contract management plan."

- AU-CMG, s1.3, printed p.25 (PDF p.29).
- **Safe to use as:** the proportionality point.

**2.4**
> "An obligations matrix is a document that captures each obligation, for both the supplier and the contracting authority, detailing the `who, what, where and when' for each obligation. The purpose of an obligations matrix is to assess deliverables and milestones. It evaluates delivery against timelines and quality standards, typically using a red, amber, or green (RAG) rating to indicate progress."

- UK-CMP, ch.4 "Obligations matrix", printed p.47 (PDF p.51).
- **Safe to use as:** the definition of an obligations register (UK government term: "obligations matrix"). The best single quote for the article.

**2.5**
> "Each obligation should be regularly managed and tracked to ensure it is fulfilled, with actions taken if necessary to address any shortcomings."

- UK-CMP, printed p.47 (PDF p.51).
- **Safe to use as:** the core thesis of obligation tracking.

**2.6**
> "A contract management plan is an instruction manual for how to manage a specific contract with the processes, obligations, points of contacts (internal/supplier) and recurring meetings clearly set out."

- UK-CMP, ch.3 "Contract management plans", printed p.37 (PDF p.41).
- **Safe to use as:** CMP definition (UK).

**2.7**
> "The plan should be regularly reviewed and updated to ensure that it accurately reflects the processes followed in practice. This has the added benefit of allowing for smooth handover where there is a change of personnel during the term of the contract."

- UK-CMP, printed p.37 (PDF p.41).
- **Safe to use as:** "Keep it live."

**2.8**
> "A contract management plan should track the contractual milestones and delivery schedules that are specified within the contract of the supplier(s). … The plan should also detail what the contracting authority's obligations are in relation to milestones to ensure that the supplier is supported to deliver and does not have an excuse for failing to deliver."

- UK-CMP, ch.3 "Contractual milestones and delivery schedules", printed p.39 (PDF p.43). "…" marks one omitted sentence.
- **Safe to use as:** the point that **your own** obligations belong in the register too.

**2.9 UK list of documents to set up at mobilisation**
> "Non-exhaustive documents that can be set up at this stage include: contract management plan (see below) contract handbook (discussed as part of the contract management plan section) risk register (see the risk chapter) contract budget monitor (see the managing contract delivery chapter) payment tracker obligations matrix (see the managing contract delivery chapter) relationship management plan (see the relationship management chapter) issues log (see the risk chapter) contingency plans and business continuity and disaster recovery plans (see the risk chapter) change control register and change notes and minutes (see the change chapter) continuous improvement plan (see the managing contract delivery chapter) exit plan (see the managing contract delivery chapter)"

- UK-CMP, ch.3 "Documentation and systems of contract management", printed p.36 (PDF p.40). This is a bulleted list in the source; render it as a list.
- **Safe to use as:** the "toolkit" list. In the same section: "It is vital that all the systems and documentation of contract management are set up correctly at the beginning of delivery because they act as the audit trail for the contract".

**2.10**
> "These include resources such as change logs, risk registers, obligations matrices, contract management plans, and a wider contract register for the contracting authority."

- UK-CMP, Key policy 4 "Invest in appropriate tools, systems, and software", printed p.11 (PDF p.15).

**2.11 NISTA (PFI) three-part structure**
> "The CMP typically comprises three interrelated parts: The CMP document. An obligations matrix (enabling compliance and tracking). A contract calendar (enabling forward planning and scheduling)."

> "Toolkit 3: Contract Calendar Template Converts time-based obligations into a calendar format to support planning, governance and continuity. It can be populated using Toolkit 2."

> "As you develop each section of the CMP, you should extract relevant obligations into the obligations matrix and then schedule time-based actions using the calendar."

- NISTA, s2 "Structure of the CMP and supporting tools", p.5.
- **Safe to use as:** "register plus calendar" as a two-tool pattern. Say "UK PFI guidance from NISTA". Don't present it as general UK guidance.

**2.12**
> "The CMP does not replace the contract but supports its delivery by detailing how obligations will be monitored, risks managed, and performance assured."

- NISTA, s1, p.4.

> "There is a risk that you may misinterpret the contract or that other parties may have different interpretations (see contract review guidance). You will need understand [sic] this risk and manage it. The contract is always authoritative."

- NISTA, s2.3, p.8.
- **Safe to use as:** "The register is a working summary, not the contract. The contract wins." Very useful for the not-legal-advice framing.

**2.13**
> "Make a note in the CMP to flag where you decide not to exercise your rights or other good practice activities with a rationale and review date."

- NISTA, s2.3, p.8.
- **Safe to use as:** "Log the decisions not to act as well."

**2.14**
> "Track key dates and obligations: Such as benchmarking reviews, expiry milestones or lifecycle works."

> "Use the CMP as your first reference point when planning actions, reviewing performance, or preparing for key events. It helps ensure consistency, avoid duplication, and reduce the risk of missed obligations."

- NISTA, s3.2, p.10.

**2.15**
> "A version control table should be maintained to track updates and ensure users are working from the most current version."

- NISTA, s3.3, p.10. Update triggers listed there: "Contractual changes (e.g. variations, refinancing, expiry planning)."

---

## 3. Who owns it: roles and responsibilities

**3.1**
> "Contract management may be carried out by a dedicated contract manager, by a small contract management team, or collectively by the integrated activities of a business unit. … The role of the contract manager is to proactively manage the activities and relationships required for the performance of the contract."

- AU-CMG, printed p.5 (PDF p.9). "…" marks one omitted sentence.

**3.2**
> "The contract management role may be undertaken by one or a number of individuals under different titles. … Where the contract management role is split between individuals, collaboration between all of those individuals is essential to ensure the full scope of contract management requirements are fulfilled effectively. Where parts of the contract management requirements are missed or delivery is disjointed, risks could materialise and opportunities to maximise value for money could be missed."

- UK-CMP, "What is contract management?", printed p.7 (PDF p.11).
- **Safe to use as:** "Split ownership causes missed obligations."

**3.3**
> "At the commencement of a contract a RACI matrix should be agreed to make it clear where the responsibility for delivering on contract obligations lies for suppliers and the contracting authority. It enables stakeholders to concentrate on their tasks and mitigates the risks of duplications of tasks, tasks getting missed and misunderstanding of responsibilities."

- UK-CMP, ch.4 "RACI matrix", printed p.46 (PDF p.50).
- **Safe to use as:** "Give every obligation a named owner."

**3.4**
> "RACIs should therefore be continuously reviewed throughout the life of the contract."

- UK-CMP, ch.3 "Obligations", printed p.38 (PDF p.42).

**3.5**
> "Clearly define and agree on the roles and responsibilities of the contract management team. Document appropriate delegates and authorised officers consistent with the contract terms."

- AU-CMG, s2.5 "Confirm contract management roles and responsibilities", printed p.33 (PDF p.37).

**3.6**
> "If at any time during the contract a member of the Contract Management team leaves (resigns or is reassigned) it is imperative that a handover is conducted between the outgoing and incoming Contract Managers, where possible."

- AU-CMG, s3.3 "Change of contract manager", printed p.39 (PDF p.43).

**3.7**
> "When a contract manager changes, thorough handovers and comprehensive, up-to-date documentation are essential to prevent gaps in management."

- UK-CMP, Key policy 3, printed p.10 (PDF p.14).

**3.8 (PFI)**
> "The CMP should be used as a shared reference point across the team, not just a document held by the contract manager."

- NISTA, s3.1, p.9.

---

## 4. Tracking deliverables, milestones and KPIs

**4.1**
> "KPIs and SLAs are important contractual tools to monitor how well suppliers meet their contract obligations."

- UK-CMP, ch.4 "KPIs and SLAs in contract management", printed p.50 (PDF p.54).

**4.2**
> "Generally, it's advisable to limit the number of KPIs to as few as it takes (while remaining compliant with PA) to ensure good performance. This is because a high number of KPIs doesn't equal more quality and the more there are, the harder it can be to track and measure performance. More than 10 to 15 KPIs could lead to over-complicated contracts and ambiguity with suppliers."

- UK-CMP, printed p.50 (PDF p.54).
- **Safe to use as:** a "fewer KPIs" tip. "PA" means the UK Procurement Act 2023, so drop or explain that parenthetical for a general audience.

**4.3**
> "KPIs and SLAs should be regularly reviewed during the contract's duration to ensure they are still relevant and achievable."

- UK-CMP, printed p.50 (PDF p.54).

**4.4 Worked KPI example**
> "95% of calls made to supplier helpdesk during business hours (08:30-18:30, Monday to Friday) are to be answered within 5 rings, during each measurement period (every 2 weeks)."

- UK-CMP, "KPIs and incentivisation", printed p.51 (PDF p.55).
- **Safe to use as:** an example of a SMART KPI, labelled as the Playbook's example.

**4.5**
> "Milestones and deliverables should have clear entry and exit criteria and due dates."

- AU-CMG, s3.4 "Milestones and deliverables", printed p.40 (PDF p.44).

**4.6 Measure, assess, adjust**
> "Performance measurement – collecting accurate and timely data on the supplier's performance.
> Performance assessment – deciding whether the supplier's performance meets the standards contained in the contract.
> Performance adjustment – taking appropriate action such as understanding features of good performance, correcting areas of underperformance, or amending the contract requirements to meet changing needs."

- AU-CMG, s3.4, table, printed p.40 (PDF p.44). This is a table; I joined each row as "term – definition".
- **Safe to use as:** a three-step monitoring loop.

**4.7**
> "Performance management should take place throughout the life of the contract and be based on the performance framework included in the contract."

- AU-CMG, s3.4, printed p.40 (PDF p.44).

**4.8**
> "You should ensure that any information you use to assess the supplier's performance is accurate, fair and verifiable, particularly if this is used to justify actions you are taking in response to unsatisfactory supplier performance."

- AU-CMG, s3.4, printed p.40 (PDF p.44).
- **Safe to use as:** "Evidence quality matters if you later act."

**4.9**
> "Both parties should agree on: what aspects of performance will be measured how they will be measured how frequently they will be measured who will do the measurement?"

- AU-CMG, "Managing supplier performance", printed p.42 (PDF p.46). This is a bulleted list in the source.

**4.10**
> "Performance reports should include details of: KPI performance against targets with narrative to support both achievement or under achievement. end-user or customer complaints management (volume, reason, resolution). details of end-user or customer engagement including customer satisfaction surveys. obligation tracking. opportunities (including savings and service/product improvement, etc.)."

- UK-CMP, "Contract management meetings", printed p.49 (PDF p.53). This is a bulleted list in the source.
- **Safe to use as:** evidence that "obligation tracking" is a named agenda/report item.

**4.11**
> "Contract managers should ensure that all checks on matters such as insurances, accreditations, and security standards (i.e. data protection and cyber security) are completed at intervals prescribed in the contract."

- UK-CMP, "Supplier assurance", printed p.48 (PDF p.52).
- **Safe to use as:** "Recurring compliance obligations (certificates, insurance) go in the register." This matches AU-CMG s2.2: "Set reminders to ask for these documents if they need renewing." (printed p.32, PDF p.36).

**4.12 Contract review cadence**
> "For long term or high risk contracts, you might require monthly performance reviews, and for low risk contracts, you might need an annual review."

- AU-CMG, s3.9 "Contract review", printed p.48 (PDF p.52).

---

## 5. Supplier performance: monitoring compared with remedies and breach

**5.1 Escalation ladder (informal first)**
> "Performance management arrangements contained in your contract might involve: discussions to hear the supplier's perspective on the performance gap agreeing on corrective actions to get performance back on track establishing a process for checking the required improvements are taking place."

- AU-CMG, "Managing supplier performance", printed p.42 (PDF p.46).

**5.2**
> "If the underperformance is repeated or is more serious in nature, you may need to take formal action. Your contract will include provisions dealing with default and remediation, as well as termination. Corrective action for serious underperformance could include: withholding payments until performance returns to a satisfactory level involving senior management from relevant parties in formal discussions developing strategies to address the problem, formally documenting them and following up implementing other formal mechanisms written into the contract. You may need to get legal or other specialist advice before taking any of these actions."

- AU-CMG, "Managing more serious underperformance", printed p.42 (PDF p.46).
- **Safe to use as:** the clearest monitoring-then-remedy distinction. Keep "You may need to get legal or other specialist advice".

**5.3**
> "Sometimes a supplier's apparent underperformance can be caused by the procuring entity … It is always sensible to approach a performance gap with an open mind - it could be a problem for the supplier to fix, but it may also be a problem for you to fix internally."

- AU-CMG, "Keeping an open mind on underperformance", printed p.41 (PDF p.45). "…" marks an omitted parenthetical list of examples.
- UK equivalent: "Contracting authorities should first determine if the issue has arisen in part due to its own failings to comply with its obligations under the contract." (UK-CMP, printed p.53, PDF p.57)
- **Safe to use as:** "Track your own obligations too."

**5.4 Service credits apply only if the contract provides for them**
> "Service credits are financial deductions or rebates applied when a supplier fails to meet agreed service levels or performance standards in a contract. … However, they can only be applied where they are provided for in the contract."

- UK-CMP, "Service credits", printed p.53 (PDF p.57).
- **Safe to use as:** "Remedies depend on the wording of the contract."

**5.5**
> "Holds and adjustments can only be applied if they are provided for in the financial provisions of the contract."

- UK-CMP, "Invoices", printed p.44 (PDF p.48).

**5.6 Rectification plans**
> "When there is consistent underperformance that can't be rectified fully in-house and if prescribed in the contract, a rectification plan can be developed in collaboration with the supplier with the objective of improving adherence to KPIs and overall performance."

- UK-CMP, "Rectification plans", printed p.53 (PDF p.57).

**5.7 Waiver and estoppel risk (monitoring can quietly erode rights)**
> "Contract managers need to understand the legal rules around their contracts. Their actions could unintentionally `waive' or remove/reduce the Commonwealths [sic] rights under a contract, for example by: failing to enforce rights, such as claiming compensation for delays accepting goods or services that do not meet requirements signaling, directly or indirectly to the supplier that certain requirements or deliverables are no longer needed."

> "It is important to note that an entity cannot reserve its rights forever. At some point, an entity will be taken to have waived its rights in relation to a matter. Accordingly, a decision as to whether an entity will enforce its rights in relation to a particular matter needs to be made within a reasonable timeframe."

- AU-CMG, s3.2 "Unintentional Contract Changes - waiver and Estoppel", printed p.37 (PDF p.41).
- **Safe to use as:** "Why logging issues and decisions promptly matters." Frame it as Australian government guidance. The legal effect depends on the jurisdiction and the contract, so it is not legal advice.

**5.8**
> "If you fail to address the non-performance with the supplier, it could inadvertently cause a waiver of that conduct/ breach"

- AU-CMG, s3.5, printed p.43 (PDF p.47).

**5.9 Termination is a last resort and needs legal advice**
> "You should never consider termination as the first or only option when a problem arises in a contract. Termination has consequences - not all of them may be favourable to the terminating party. You will need to get legal advice in this situation before considering terminating by breach."

- AU-CMG, "How can contracts end?", printed p.56 (PDF p.60).

> "Contract managers considering termination should seek advice from legal and commercial experts in their organisation before proceeding."

- UK-CMP, "Termination", printed p.57 (PDF p.61).

**5.10 Disputes**
> "Formal dispute resolution processes (e.g arbitration, litigation) are a last resort and should only be started after attempts to resolve the dispute by negotiation, escalation and mediation have failed to resolve the issues, subject to the processes required in the contract terms."

- AU-CMG, s3.10, printed p.48 (PDF p.52).

---

## 6. Records and evidence

**6.1**
> "There is a requirement to ensure accurate record keeping, including around performance measures. This includes minutes of meetings, agreed actions, variations to the contract, all which provide a clear audit trail. This not only makes any contract management handovers easy but helps avoid misunderstandings and provides evidence, disclosable in court in the event of a formal dispute. Record keeping is also important as, in certain circumstances, informal and/or verbal agreements between representatives of suppliers and the contracting authority can be contractually binding."

- UK-CMP, ch.4 "Accurate record keeping", printed p.47 (PDF p.51).
- **Safe to use as:** the main "why keep evidence" quote. "There is a requirement" refers to UK public bodies, so for private readers write "UK government guidance says...".

**6.2**
> "Contract managers should have defined and standardised processes for record keeping which can range from physical filing of documents and spreadsheet records to digital audit trails. Digitisation of contract management systems and processes helps to support accurate record keeping. Accuracy can be further improved by shared systems with the supplier."

- UK-CMP, printed p.47 (PDF p.51).
- **Safe to use as:** the spreadsheet-to-system spectrum (vendor-neutral).

**6.3**
> "Keep thorough written records of interactions, including key decisions, conversations, meetings, and emails."

- AU-CMG, s3.2 checklist, printed p.38 (PDF p.42).

**6.4**
> "Create a contract register or other documents to track contract performance and keep records."

> "Establish a correspondence log to ensure you don't miss key contractual dates and you appropriately action all issues."

- AU-CMG, s2.3 (printed p.32, PDF p.36) and s2.4 (same page).

**6.5**
> "keeping good records should be seen as an integral part of, rather than incidental to, contract management activities."

- AU-CMG, "Keeping records", printed p.47 (PDF p.51). The same passage cites the Archives Act 1983 (Cth) for Commonwealth entities, which is **public-sector specific**.

**6.6**
> "You must keep proper records of all negotiations during the life of the contract, whether the negotiation was successful in resolving the issue or not. Proper records will allow you to determine if the same issue keeps arising, if the supplier is performing in accordance with the agreements they made with you and if your entity is honouring commitments made to the supplier."

- AU-CMG, "What is negotiation?", printed p.50 (PDF p.54).

**6.7**
> "All governance decisions should be recorded and further required actions should be tracked and their outcomes recorded."

- UK-CMP, Key objective 2 "Effective governance", printed p.14 (PDF p.18).

**6.8**
> "Any minutes and actions should be accurately recorded to ensure there is a robust audit trial [sic]."

- UK-CMP, ch.3 "Meetings", printed p.39 (PDF p.43).

---

## 7. Variations and amendments

**7.1**
> "Making changes to an established contract is commonly called a variation, however it may also be called an amendment or a change proposal."

- AU-CMG, s3.11 "Managing contract variations", printed p.51 (PDF p.55).

**7.2**
> "Courts have ruled that a contract can be modified through actions, even if the contract states that changes must be in writing. … A good technique commonly used by contract managers to avoid making informal contract changes is to have discussions with the supplier about a potential change, but to make clear that no change to the contract is agreed until it is made in writing and signed by both parties."

- AU-CMG, s3.2, printed p.38 (PDF p.42).
- **Safe to use as:** the "informal variation" risk, attributed to the guide. No case law is cited in the source, and the legal position varies by jurisdiction.

**7.3**
> "For longer term or more complex contracts, you should keep a `master version' of the contract that includes any contract variations in mark up. This is important, especially when there has been several variations. Maintaining a `master version' means, you have a copy of the latest version of the contract, as well as a record of the evolution of the contract."

- AU-CMG, s3.11, printed p.52 (PDF p.56).
- **Safe to use as:** "Update the register when a variation changes an obligation."

**7.4**
> "Your entity must report contract variations on AusTender within 42 days of varying the contract if valued at or above the CPRs reporting threshold of $10,000."

- AU-CMG, s3.11, printed p.52 (PDF p.56).
- **Safe to use as:** Australian Commonwealth entities only. Use it, if at all, as an example of a public-sector reporting deadline.

**7.5 UK change control: record accepted and rejected changes**
> "Both accepted and rejected changes are stored in the project library and recorded in the change control register."

- UK-CMP, ch.5 "Change control process", table row "Record", printed p.66 (PDF p.70). Table adapted by the Playbook from CMCP Foundation Training.

> "Contracting authorities may have specific policies, including the use of specific templates, for contract managers to follow in addition to the change control process being set out in the contract. While these may be aligned, it should be noted that the contractual process will always take precedence."

- UK-CMP, printed p.66 (PDF p.70).

**7.6**
> "Informal changes: Changes that do not require a change to the contract terms, agreed upon through simple communication with the supplier to adjust to triggers and ensure contract deliverability. They should still be documented for clarity and auditability."

- UK-CMP, "Types of contractual change", printed p.62 (PDF p.66).

**7.7 Documents to update when change happens**
> "Some important documents to consult and update when managing change are: the contract general communication change log (or change control register) contract management plan obligations matrix lessons learned log risk register"

- UK-CMP, ch.5 "Document and record keeping", printed p.68 (PDF p.72). This is a bulleted list in the source.
- **Safe to use as:** "When a change is agreed, update the obligations register."

**7.8**
> "Change should be a standing agenda item in any contract review meetings to encourage early identification."

- UK-CMP, "Change triggers", printed p.63 (PDF p.67).

---

## 8. Renewals, extension options, notice periods and planning ahead of expiry

**8.1 Options have a deadline set by the contract**
> "Many contracts will include provisions allowing an entity to exercise an option (such as to buy additional quantities of the goods or particular `extra' items) or to extend the contract. Normally, the contract will state the timeframe or date by which an entity needs to decide whether to exercise the option or extension."

> "If an entity does not elect to exercise the option within the specified period, the supplier's offer will lapse."

- AU-CMG, s3.12 "Managing contract options or extensions", printed p.53 (PDF p.57).
- **Safe to use as:** "The contract wording sets the deadline. Miss it and the option lapses." Attribute it to the guide and keep the hedge "Normally".

**8.2 Once expired, it is too late**
> "Warning: Once a contract has expired, you cannot exercise an unused option to extend, or vary the contract. If required, you will need to establish a new contract and you should take care in making any promises to an incumbent supplier in any ongoing communications."

- AU-CMG, s3.7 (printed p.45, PDF p.49), repeated in s3.12 (printed p.53, PDF p.57).

**8.3**
> "Monitor the contract end date and options for extension. Take timely actions to ensure there is a continuous supply of goods or services required by your entity. Careful management of end dates is important"

- AU-CMG, s3.7 checklist, printed p.45 (PDF p.49).

**8.4 Plan ahead so extension is a choice**
> "Regular reviews of the contract throughout its lifespan and forward planning will ensure that contract management officials will be able to make a value for money based decision on whether a contract extension or variation should be exercised instead of a new approach to market, rather than be in a position where an extension or variation is the only choice due to lack of time or to maintain continuation of service."

- AU-CMG, "Maintaining value for money when considering the use of contract extensions and variations", printed p.54 (PDF p.58).
- **Safe to use as:** the strongest "why start early" quote.

**8.5**
> "Contracts should not be extended by variation due to a failure to appropriately plan procurement needs, continue supplier relationships, or with the intention of discriminating against a supplier, avoiding competition, or to avoid obligations under the CPRs."

- AU-CMG, s3.12, printed p.53 (PDF p.57). This applies to public procurement. In a private-sector article, use only the "failure to appropriately plan" idea, attributed to the guide.

**8.6**
> "You should also do a formal review when deciding whether to extend a contract"

- AU-CMG, s3.9, printed p.48 (PDF p.52).

**8.7 UK lead time: start exit 12 to 18 months out**
> "Start the exit process early (approximately 12 to 18 months prior to the contract expiry date) depending on size and complexity of the contract, in order to ensure all information is known prior to contract exit."

- UK-CMP, ch.4 "Exit management", 3-step framework graphic, printed p.56 (PDF p.60).
- **Safe to use as:** the one specific lead-time figure in the government sources. Make clear it is UK government guidance for public contracts, scaled to size and complexity. It is not a universal rule.

**8.8**
> "Exit should be planned for before the contract is awarded and should continue to be considered throughout the life of the contract. If exit is only being considered near contract end, it is too late."

- UK-CMP, printed p.55 (PDF p.59).

**8.9**
> "Consider the need for extension options for the contract." and "Account for the risks of exit in the risk register."

- UK-CMP, exit framework graphic, printed p.56 (PDF p.60).

**8.10**
> "On occasion contracts may require an extension due to delays in re-procurements or poor planning. While most contracts include extension options, it is essential to prepare for possible changes in scope, terms (e.g. social value requirements) and new legal requirements that may have occurred since the contract signing."

> "Contract managers considering extending their contract should seek advice from legal and commercial experts in their organisation before proceeding, especially if there is no option to extend in the contract."

- UK-CMP, "Contract extension", printed p.58 (PDF p.62).
- **Caution:** "most contracts include extension options" is the Playbook's unsourced generalisation about UK government contracts. Do not use it as a statistic.

**8.11 NISTA (PFI)**
> "Focus on the areas that are most relevant to your current priorities, for example, governance and performance during steady-state operations or expiry planning in the final years of the contract."

- NISTA, s2.1, p.6.

**8.12 US FAR: the option period and minimum notice are written into the contract**
> "(b) The contract shall state the period within which the option may be exercised.
> (c) The period shall be set so as to provide the contractor adequate lead time to ensure continuous production."

- FAR 17.204 "Contracts", paragraphs (b) and (c), https://www.acquisition.gov/far/17.204 (FAC 2026-01, effective 03/13/2026).

> "(a) When exercising an option, the contracting officer shall provide written notice to the contractor within the time period specified in the contract."

- FAR 17.207 "Exercise of options", paragraph (a), https://www.acquisition.gov/far/17.207.

> "(a) The Government may extend the term of this contract by written notice to the Contractor within _____ [insert the period of time within which the Contracting Officer may exercise the option]; provided that the Government gives the Contractor a preliminary written notice of its intent to extend at least _____ days[60days unless a different number of days is inserted] before the contract expires. The preliminary notice does not commit the Government to an extension."

- FAR 52.217-9 "Option to Extend the Term of the Contract (Mar 2000)", paragraph (a), https://www.acquisition.gov/far/52.217-9. The square-bracket fill-in instructions are part of the source clause. "60days" appears exactly like that, without a space, on the page.
- **Safe to use as:** a concrete example that notice deadlines are **fixed by the contract's own wording** and fall **before expiry**. The "60 days" is a default fill-in for US federal contracts that use this clause. It is not a general rule. FAR 17.207(c)(7) also requires, before exercise, that "The contractor's performance on this contract has been acceptable, e.g., received satisfactory ratings." That is a useful link between performance tracking and renewal decisions.

**8.13 UK law firm: auto-renewal windows close before expiry and are applied strictly**
> "Many commercial contracts, from software licences to supply and maintenance agreements, renew automatically at the end of their term unless one party gives notice to end them. That notice usually has to be served within a set window, for example 'no later than three months before the expiry date'. If that window is missed, the contract rolls over, locking the parties in for, typically, another term."

> "The courts generally expect businesses to stick to what they have agreed. Notice clauses are therefore applied strictly, and getting the detail slightly wrong can mean the notice is not valid at all."

> "if the contract says notice must be received by a certain date, a notice sent on that date may arrive too late. Check whether the deadline refers to sending or receiving, and how weekends and bank holidays are treated"

> "keep a central list of your key contracts recording the parties, start and end dates, renewal terms, notice periods and the notice requirements set out in each one"

> "put each deadline in the diary with reminders well in advance, ideally at least a month before the window closes, and make sure more than one person is responsible"

- HCR Law, Amelia Anderson, "Don't get snowed in: check your renewal and termination dates before the year ends", published 19 Nov 2026, https://www.hcrlaw.com/news-and-insights/dont-get-snowed-in-check-your-renewal-and-termination-dates-before-the-year-ends/. The page uses curly apostrophes and quotes.
- **Safe to use as:** a law-firm explanation (England & Wales perspective) that (a) notice depends on the contract wording, including sent versus received, form, method and recipient, (b) the window closes **before** expiry, (c) missing it rolls the contract over, and (d) it recommends a central register plus reminders at least a month before the window closes. This is general commentary, not legal advice, and it reflects UK law. "Three months" is the firm's example, not a norm.

---

## 9. Risk registers

**9.1**
> "Risks should be recorded on a risk register. It's best practice where suitable for a contracting authority to have a joint risk register with a supplier and share risks - it is especially useful for identifying interdependent and relationship risks. … The register should be regularly reviewed and updated to ensure it accurately portrays the live risks associated with the contract and that any mitigation actions are being taken. To ensure regular review of risk registers, they should be included as a standing agenda item in contract governance meetings."

- UK-CMP, ch.7 "Risk registers", printed p.84 (PDF p.88).

**9.2**
> "Any risk identified must be owned and risk ownership should sit with the party best equipped to deal with it. … The owner of each risk should be clearly identified in the risk register"

- UK-CMP, "Risk ownership and allocation", printed p.82 (PDF p.86).

**9.3**
> "When an internal handover occurs the risk register is one of the key documents that should be reviewed and updated as part of the handover process."

- UK-CMP, printed p.84 (PDF p.88).

**9.4 What a risk management plan includes (AU)**
> "A risk management plan specifies the approach, the activities and resources to be applied to managing the risks and will typically include: a summary description of the risks an assessment of the controls that are already in place to manage each risk an assessment of the likelihood of each risk occurring and the consequence if the risk occurs an evaluation of the overall level of risk, … a description of any risk treatments that will be applied, including a sequence of activities process for reporting and escalation assignment of responsibilities timeframes for activities and reviews."

- AU-CMG, s1.5, printed p.26 (PDF p.30). This is a bulleted list in the source; "…" marks an omitted clause.

**9.5**
> "Risk management should be an ongoing activity throughout your contract, and while transactional and routine contracts may not require a formal written risk management plan, you should still consider and document any risks and remediation actions as they arise."

- AU-CMG, s1.5, printed p.26 (PDF p.30).

**9.6**
> "Contract risk should be actively managed throughout the life of a contract."

- AU-CMG, s3.8, printed p.48 (PDF p.52).

---

## 10. Systems, tools and data

**10.1**
> "While many of the listed systems provide data to help manage contracts, using a specific contract management tool can better track performance, milestones, and organise important reports and meeting notes."

- UK-CMP, ch.1 "Contract management software and systems", printed p.23 (PDF p.27). The listed systems are "enterprise resource planning (ERP) system e-procurement system (usually included in ERP) contract management software payment system risk management system".
- **Safe to use as:** government guidance supports a dedicated tool. This stays vendor-neutral because no product is named.

**10.2**
> "Adequate tools and roadmaps also aid the recording of audit trails and can, when paired with digitisation, automate onerous and/or simple activities."

- UK-CMP, "Tools and roadmaps for efficient execution", printed p.23 (PDF p.27).

**10.3**
> "The digital transformation of the systems and processes of contract management enhances the contract management capacity and capability in organisations by streamlining and automating administrative tasks and records. Centralising these records in an auditable, consistent format is crucial for transparency and accountability … This approach prevents records from being lost or scattered across personal drives and ensures easy access for reporting needs."

- UK-CMP, Key objective 4 "Digital Transformation and Cyber Security", printed p.15 (PDF p.19). "…" marks an omitted UK-specific clause about the Procurement Act's Central Digital Platform.
- **Safe to use as:** the "centralise, don't scatter across personal drives" point. This is the best quote for the automation section.

**10.4**
> "Central dashboards serve as valuable tools for visualising data, providing strategic insights, and assisting decision-making. However, their effectiveness hinges on the quality of the data, which must be up-to-date, relevant, and validated."

- UK-CMP, "Leveraging data for proactive contract management", printed p.22 (PDF p.26).
- **Safe to use as:** the caveat that automation is only as good as the data.

**10.5**
> "A contract management plan should clearly set out the supplier's contractual obligations to report data and how that data is monitored, for example, in a log or on a software system. It is advisable for reporting data and other MI to be easily accessible in a central monitoring dashboard so that information on contract performance is readily available to support decision making and assurance."

- UK-CMP, ch.3 "Management information, reporting and performance monitoring", printed p.40 (PDF p.44).

**10.6**
> "Good quality data and information are key to enable good contract management. They facilitate evidence-based decision making which helps to deliver more favourable outcomes."

- UK-CMP, "Performance monitoring using MI and data", printed p.48 (PDF p.52).

**10.7**
> "Contracting authorities can implement risk management software tools to automate this process."

- UK-CMP, "Organisational risk reporting", printed p.22 (PDF p.26).

**10.8 AU: set up tracking systems at the start**
> "Set up record keeping and tracking systems (budget, funding, invoicing, performance, contract variations etc.)."

- AU-CMG, s2.2, printed p.31 (PDF p.35).

> "Proper systems for identifying, gathering and recording relevant information, including decision making and exercising relevant delegations, will help you to manage your contract effectively and provide a clear audit and accountability trail."

- AU-CMG, s2.3, printed p.32 (PDF p.36).

---

## 11. Industry research (WorldCC): treat with care

**11.1**
> "Our research shows the average business loses almost 9% of value annually through poor contract management. The best performers lose about 3%; the worst, 15% or more."

> "The average value erosion (the deviation from expected results) is 8.6%."

> "While poor contracting practices erode an average value equivalent to almost 9% of annual revenue, for those in more complex industries this is often 15% or more."

> "On average, contract-related data is scattered across 24 different systems, making it nearly impossible to track commitments or optimize decisions on a timely basis."

- WCC1: World Commerce & Contracting, "Contract Management Whitepaper - August 2025", landing page, https://info.worldcc.com/contract-management-aug-2025.
- **Flags:**
  - I read the landing page only. The full whitepaper is gated, so I could not check the sample size, method or survey dates.
  - The same page describes the base inconsistently: "9% of value" in one place and "9% of annual revenue" in another.
  - WorldCC is a membership and professional body, so these are its own survey-based estimates, not audited figures.
- **Safe to use as:** at most one hedged line, such as "World Commerce & Contracting estimates the average business loses almost 9% of value through poor contract management (WorldCC, Aug 2025)". Link the page and don't call it revenue. Better to leave it out than to overstate it.

**11.2**
> "First, WorldCC's 'Closing the procurement value gap' report identifying 11% value erosion in procurement contracts."

> "only 15% of organizations operate with shared contracting technology between Legal and Procurement."

- WCC2: WorldCC news, "Contracting: The Overlooked Source of Procurement Value", 23 Jan 2026, https://news.worldcc.com/news-from-worldcc/contracting-the-overlooked-source-of-procurement-value.
- **Flags:** this is a WorldCC summary of its own report, so it counts as secondary for the 11% figure. Search results suggest that report was produced with a CLM vendor (Ironclad), which I did not verify. The 11% and the ~9% come from **different studies** and must not be combined. **Not recommended** for a vendor-neutral article.

---

## 12. Do not use, or use only with care

- **The "2026-11" Australian guide URL** could not be accessed. The quotes come from the August 2025 edition (Wayback copy of the 2025-09 path). Before publishing, recheck them against whichever finance.gov.au URL is live.
- **UK legal duties** (Procurement Act 2023 KPI publication, the 30-day payment duty, UK9/UK11 notices) apply to UK contracting authorities only. Don't present them as obligations for private businesses.
- **Australian rules** (AusTender 42-day reporting, the CPRs, the Archives Act) apply to Commonwealth entities only.
- **FAR "60 days"** is a default blank in a US federal clause, not a general notice period.
- **"12 to 18 months"** is UK government guidance on starting the exit process for public contracts, scaled to size and complexity. It is not a legal deadline.
- **NISTA** is PFI-specific guidance. Say so if you cite it.
- No source here supports a claim that obligation tracking "prevents X% of losses". Don't create one.
