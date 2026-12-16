# 02 — Competitor research: Purchase Requisition Approval Workflow

Planned article: "Purchase Requisition Approval Workflow: How to Set Rules, Prevent Bottlenecks, and Track Spend Before a PO Is Issued"
Scope: only the approval stage between a purchase request and PO creation.
Research date: 2026-12-16. Method: WebFetch of each page (content extracted and summarised by the fetch tool; headings reported verbatim by the tool), plus WebSearch (standard mode) for four queries.

Caveats on method:
- Word counts are approximate. Some are the fetch tool's estimate, and some are derived from the page's stated read time. They are not exact counts.
- Heading levels on Spendflo and parts of eProcurement Toolkit were inferred from formatting and are flagged as such.
- Statistics are recorded verbatim with the source each page names. They are for awareness only, **not for reuse**. Any number we use must be verified on its primary source, per the research standard.
- All pages were fetched successfully. None refused or returned a 404.

---

## A. Pages assigned in the brief

### 1. eProcurement Toolkit: procurement automation software
- **URL:** https://eprocurementtoolkit.org/procurement-software/procurement-automation-software
- **Publisher type:** A self-described independent guide site. The author, Seb Troz, is a source-to-pay consultant who discloses that he works as an Ivalua consultant. Updated 22 Oct 2026.
- **Intent and audience:** Commercial investigation (choosing software). Inferred audience: procurement and finance teams selecting tools.
- **Approx. words:** About 3,000.
- **Outline (verbatim):**
  - H1: How do you choose procurement automation software?
  - H2s: Short answer / Key takeaways / What is procurement automation software? / What can be automated along the source-to-pay line? / Which technologies do procurement automation tools use? / What types of procurement automation software are there? / What are the benefits and challenges of procurement automation? / How do you evaluate procurement automation options? / What should you look for in procurement automation software? / Which procurement automation software vendors are there? / How much does procurement automation software cost? / Questions
  - H3s under Questions: What is the difference between procurement automation and e-procurement? / Is RPA the same as procurement automation? / Can a small business automate procurement? / How do you measure procurement automation?
  - Apparent H3s under the technologies H2 (level unconfirmed): Workflow and rules engine / Catalogues and punchout / Electronic documents and networks / Integration / Robotic process automation (RPA) / Document capture and AI / Agents
- **Requisition vs PO vs invoice approval:** Partial. A table gives a different rule for each stage. POs are "Conversion of approved requests into orders". Invoices are handled by matching, not by an approval matrix.
- **Required request fields:** Not covered.
- **Approval matrix:** Partial. It mentions "routing by amount, category and cost centre" and "Minimum number of quotes by value band". No matrix is shown and there is no new-supplier trigger.
- **Delegation of authority:** Named only, as "Delegation of authority" in the requisition row. Not explained.
- **Backup approvers / OOO:** Not covered.
- **SoD / self-approval:** Segregation of duties is covered for payments: "the person or bot that changes bank details never approves the payment". Self-approval of requests is not covered.
- **Budget checks:** Brief. A "Budget check" appears in the requisition row.
- **Escalation / SLA:** Reminders only ("Receipt reminders to requesters"). No escalation or SLA.
- **Bottleneck diagnosis:** One line: "mark where people wait, retype data or chase documents".
- **Emergency purchases:** Not covered.
- **Duplicate requests:** Not covered. Duplicate checks are mentioned for invoices only.
- **Metrics:** "Shorter cycle times" and a baseline of "time from request to order". No median, percentile or ageing.
- **AI role:** Covered. It says "an AI model reads unstructured input" and "its output can be wrong", distinguishes AI from rules, and cites NIST on confabulation.
- **Audit trail:** Covered. The page asks whether "every automated action is logged with the rule that triggered it".
- **Statistics cited (verbatim; do not reuse):** "recorded about $3.05 billion of reported losses from business email compromise in 2025" (source: FBI IC3). Precoro "from $999 a month for the Automation plan, billed annually" and "Core plan starts at $499 a month" (source: vendor price pages).
- **Tables:** 4 (S2P stage rules, 5 software types, selection criteria, 11 vendors with prices).
- **Gaps:** A software-selection page, not a requisition approval guide. It has no matrix, no request fields, no delegation mechanics and no approval-stage metrics.

### 2. Zoho Procurement Academy: procurement automation
- **URL:** https://www.zoho.com/procurement/academy/procurement-automation.html
- **Publisher type:** Vendor educational guide (Zoho Procurement).
- **Intent and audience:** Informational and commercial. Audience: procurement managers, finance/AP staff and evaluators.
- **Approx. words:** About 2,300–2,500 (the page states a 9-minute read).
- **Outline (verbatim):**
  - H1: Procurement Automation: The Complete Guide (2026)
  - H2: What is procurement automation?
    - H3: Automation vs. digitization
  - H2: Why should you automate procurement activities?
    - H3s: Reduce manual work and errors / Speed up approval cycles / Improve policy compliance / Improve spend visibility / Make supplier management easier / Give procurement teams more time for strategic work
  - H2: 10 Things you can automate in procurement
    - H3s: 1. Purchase requisitions and intake / 2. Approval workflows / 3. Purchase order generation / 4. Supplier onboarding / 5. RFQs and sourcing events / 6. Contract management and renewal tracking / 7. Invoice processing and three-way matching / 8. Spend classification and coding / 9. Recurring and catalog-based purchases / 10. Procurement reporting and spend analytics
  - H2: What is procurement automation software and why should you use it?
  - H2: How to choose procurement automation software
    - H3s: Workflow flexibility / Ease of implementation / Integrations / Supplier management and spend visibility / Automation depth and AI / Controls, compliance, and reporting / Scalability and user experience / Total cost of ownership
  - H2: How to evaluate whether your procurement process is ready for automation
  - H2: Conclusion: Automate the work that shouldn't be manual
- **Requisition vs PO vs invoice approval:** Not explicitly distinguished. A PO can be generated from an approved requisition, and invoices are matched.
- **Required request fields:** "category, amount, supplier, department, justification, and required date".
- **Approval matrix:** Illustrative example only, not a table: "A request under $1,000 might only require manager approval, while a purchase above $25,000 could automatically trigger finance and legal review". Routing factors: department, spend amount, category and exceptions. "a request involving a new supplier could automatically trigger additional reviews".
- **Delegation of authority / backup approvers / SoD:** Not covered.
- **Budget checks:** "check the request against budgets, existing contracts, or preferred suppliers".
- **Escalation / SLA:** "Escalations can also happen automatically when an approval sits unanswered for too long". No SLA values.
- **Bottleneck diagnosis:** Only a mention of "visibility into bottlenecks, cycle times".
- **Emergency purchases:** Not covered.
- **Duplicate requests:** Not covered. The closest content is checking for an existing contract for a similar product.
- **Metrics:** Requisition-to-PO cycle time is mentioned. No median, percentile or ageing.
- **AI role:** Invoice extraction, anomalies, spend classification and flagging transactions.
- **Audit trail:** One line ("complete audit trail").
- **Statistics cited (verbatim; do not reuse):**
  - Ardent Partners, 2025 State of ePayables: "the average invoice costs $10.89 to process and takes 10.9 days to clear approval" / "$2.78 and 3.1 days at organizations that have automated the process"
  - Hackett Group, 2025 Digital World Class Procurement: "complete requisition-to-PO cycles 58% faster than average peers"
  - APQC (no year): "top-performing organizations can complete supplier setup in two days or less" / "compared with four or more days for bottom performers"
  - Ardent Partners 2025: "touchless invoice processing averages around 25%, while best-in-class AP teams exceed 35%"
  - Deloitte 2025 Global CPO Survey: "digitally mature procurement organizations allocate up to 24% of their budget to procurement technology"
- **Tables:** None.
- **Gaps:** Breadth over depth. Approvals get one H3. No delegation, SoD, emergency path or real metric definitions.

### 3. Process Street: automated procurement software
- **URL:** https://www.process.st/automated-procurement-software/
- **Publisher type:** Vendor blog (workflow platform). Last updated July 17, 2026.
- **Intent and audience:** Commercial and informational. Audience: procurement, finance and ops leaders.
- **Approx. words:** About 2,000 (article body).
- **Outline (verbatim):**
  - H1: Automated Procurement Software: A Practical Guide
  - H2: Automated procurement software guide
  - H2: What is automated procurement software?
  - H2: How does procurement automation work?
    - H3s: Request intake and validation / Policy-based approval routing / Supplier onboarding and due diligence / Purchase order, receipt, and invoice handoff
  - H2: Which procurement workflows should you automate first?
    - H3s: Purchase requests and approvals / New supplier onboarding / Contract and renewal tracking / Purchase order and invoice exceptions
  - H2: What are the benefits of procurement automation?
    - H3s: Faster cycle times without weaker controls / Policy enforcement and audit evidence / Cleaner data and cross-functional ownership / Better supplier risk management
  - H2: What features should procurement software include?
  - H2: When do you need a workflow platform or a full P2P suite?
  - H2: How do you implement procurement automation?
    - H3s: Map the current process and its exceptions / Define decision rights and policy rules / Build the minimum viable workflow / Test with real scenarios / Launch with measures and an improvement owner
  - H2: How does Process Street support procurement automation?
    - H3s: Standardize intake and evidence / Route approvals and exceptions / Connect the workflow to systems of record / Monitor work and improve the process
  - H2: How should you evaluate automated procurement software?
  - H2: Automated procurement software FAQs (seven H3 questions)
- **Requisition vs PO vs invoice approval:** Partial. It separates PO automation ("creating, approving, and tracking purchase orders") from broader procurement. No separate requisition approval stage is defined.
- **Required request fields:** "business need, category, expected timing, supplier status, budget owner..."
- **Approval matrix:** Routing factors only: "risk, spend, category, location, or another policy factor". New tech suppliers trigger extra review. No limits or matrix.
- **Delegation of authority:** Not covered, though one H3 is "Define decision rights and policy rules".
- **Backup approvers / OOO:** Only as a test case: "Can the workflow handle an absent reviewer?". "Reassignment" is a test item.
- **SoD:** Named as a test item and a control. Self-approval prevention is not described.
- **Budget checks:** "Budget owner review, thresholds" and "budget context".
- **Escalation / SLA:** Exceptions get "a decision deadline, and an escalation path". No SLA values.
- **Bottleneck diagnosis:** Reports to "find bottlenecks, investigate exceptions".
- **Emergency purchases:** Only indirectly. It says to understand why requesters bypass procurement "for urgent purchases", and urgent cases are a test scenario.
- **Duplicate requests:** Not covered. It mentions duplicate invoices and duplicate writes.
- **Metrics:** "cycle-time analysis", "approval time", "overdue work". No median, percentile or ageing.
- **AI role:** Not covered in the article body.
- **Audit trail:** Covered ("activity history", "retention", evidence attached to the decision).
- **Statistics cited:** None. Cites NIST SP 800-161 Rev. 1 with no figures.
- **Tables:** 1 (Capability / What it should do / What to test, 7 rows).
- **Gaps:** Strong on testing and implementation, but no concrete matrix, no delegation design and no metric definitions.

### 4. G2 Learn: how to automate purchase orders
- **URL:** https://learn.g2.com/how-to-automate-purchase-orders
- **Publisher type:** Review platform content hub (G2), with software rankings.
- **Intent and audience:** How-to plus commercial. Audience: procurement, finance and AP leaders.
- **Approx. words:** About 4,000.
- **Outline (verbatim):**
  - H1: How to Automate Purchase Orders in 6 Steps in 2026
  - H2: TL;DR: How to automate purchase orders in 2026?
  - H2: What are the challenges of manual PO processing?
  - H2: What purchase order tasks can you automate?
  - H2: How do you automate purchase orders in 6 steps?
    - H3s: Step 1: Digitize your purchase request intake / Step 2: Configure approval workflows and spending thresholds / Step 3: Auto-generate and send purchase orders to suppliers / Step 4: Track order status and manage receipts / Step 5: Automate three-way matching and invoice processing / Step 6: Sync your PO system with your accounting software or ERP
  - H2: What is the best software to automate purchase orders?
  - H2: How do you know if purchase order automation is working?
  - H2: What are the best practices for automating purchase orders?
  - H2: FAQs on automating purchase orders
    - H3s: Q1. How do you automate purchase orders without an ERP? / Q2. How do you automate purchase order approvals? / Q3. How do you automate PO creation? / Q4. How do you automate purchase order matching? / Q5. How do you automate purchase requisitions into purchase orders? / Q6. What is the difference between a purchase requisition and a purchase order?
  - H4: Build purchasing control that scales with your business
- **Requisition vs PO vs invoice approval:** Partial. It defines a requisition as "an internal request to approve a purchase" and a PO as "the formal document sent to the supplier once that request is approved". Invoice approval is covered only as "auto-approval for clean matches".
- **Required request fields:** "vendor, item, quantity, unit price, GL code, delivery date". Attachments are required for "quotes over a set threshold".
- **Approval matrix:** Routing by "department, spend amount, vendor type, or GL code", for example "routes anything above to a finance lead or VP". It advises "Create a separate approval path for new or unapproved vendors". No table.
- **Delegation of authority / backup approvers:** Not covered. Escalation to "the next approver" is the closest content.
- **SoD:** Not covered. It notes only that "Approvals can be bypassed".
- **Budget checks:** Commitment update after the PO ("approved POs reduce available budget immediately"). No pre-approval funds check.
- **Escalation / SLA:** Covered: "service-level agreement (SLA)", "Set automated reminders at 24 and 48 hours", and "escalation to the next approver if no action is taken within your defined window".
- **Bottleneck diagnosis:** Lists causes such as "incomplete approval routing configuration, intake forms requiring manual clarification".
- **Emergency purchases / duplicate requests:** Not covered. Duplicate payments are mentioned in the matching section only.
- **Metrics:** Cycle time and adoption rate. No median, percentile or ageing.
- **AI role:** Only in vendor blurbs.
- **Audit trail:** "creates an automatic audit trail of every decision".
- **Statistics cited (verbatim; do not reuse):**
  - "organizations spend approximately $14 to more than $54 to process one purchase order" (APQC)
  - "48% bring it up as something they like most about the platform" / "52% name it as a business problem the platform solved" (G2 purchasing review data)
  - "34.4% of all reviews that mention automation in G2's Purchasing review data reference approval workflows specifically"
  - "89% is the average approval routing feature score across G2's Fall 2026 Purchasing Grid® Report"
  - "the average matching satisfaction score across the category at 84%" (G2 Fall 2026 Grid)
  - "30.4%", "53.6%" and "40% of G2 reviewers who mention automation in the Purchasing dataset..." (G2 dataset)
  - "average payback period of 12 months across all purchasing platforms" / "Average user adoption across the category sits at 71%" / "Procurify records an average user adoption of 86%" (G2 Fall 2026 Grid)
- **Tables:** 2 (task automation levels, tool comparison with G2 ratings and payback).
- **Gaps:** PO-centred. Approvals are one step of six. No matrix, delegation, SoD, emergency path or duplicate-request handling.

### 5. Procurify: procurement automation
- **URL:** https://www.procurify.com/blog/procurement-automation/
- **Publisher type:** Vendor blog (Procurify), by Michele Kerr. Updated July 24, 2026.
- **Intent and audience:** Informational and commercial. Audience: finance, procurement and AP teams.
- **Approx. words:** About 5,000–6,000 (the page states a 24-minute read).
- **Outline (verbatim):**
  - H1: Procurement Automation: How It Works and What to Automate
  - H2: What is procurement automation?
  - H2: How does procurement automation work?
  - H2: Procurement automation vs. AI-assisted automation
    - H3s: Traditional procurement automation compared with AI-assisted automation / Where agentic procurement fits
  - H2: Which procurement workflows are best to automate?
    - H3s: Purchase requests and approval workflows / Purchase orders and receiving / Invoice processing and vendor payments
  - H2: How to decide which procurement tasks to automate
    - H3s: Start with the two-accountant test / Six factors for evaluating procurement automation candidates / How to use the readiness score / Fix the process before automating it / Monitor exceptions after rollout
  - H2: What procurement tasks should not be automated
  - H2: How to start automating procurement
    - H3s: Start with the bottleneck / Where to begin with procurement automation / Establish a baseline / Run a controlled pilot / Decide which end of the process goes first / Expand to the next handoff / What to check before you commit to a tool
  - H2: What connected procurement automation makes possible
  - H2: Frequently asked questions about procurement automation
    - H3s: Does automating procurement eliminate jobs? / What ROI can you expect from procurement automation? / Is AI required for procurement automation to work? / How do you evaluate whether an AI procurement feature works?
- **Requisition vs PO vs invoice approval:** Treated as separate stages, but a distinct approval step is not defined for each.
- **Required request fields:** Partial: "Collect the supplier, coding, budget and quotes before the request reaches an approver". "Required supporting documents" is a condition.
- **Approval matrix:** "Route each request by value, department, category or budget, the same way every time". Example: "Route requests over $5,000 to a director". New supplier is not a routing criterion.
- **Delegation / backup approvers / SoD:** Not covered.
- **Budget checks:** "Available budget" is a condition, and exceeding budget is an exception.
- **Escalation / SLA:** Out-of-policy requests go to the person responsible for the exception. No SLA or reminders.
- **Bottleneck diagnosis:** Covered: "Look for the point where work consistently slows down, information is entered more than once...". It distinguishes a manual process from a broken one.
- **Emergency purchases:** Not covered.
- **Duplicate requests:** Partial. AI may "identify a possible duplicate", and "A legitimate-looking duplicate" is a test case.
- **Metrics:** "Request-to-approval cycle time" and "Percentage of requests returned for missing information". No median, percentile or ageing.
- **AI role:** Covered in depth (AI vs rules, agentic). AI "should operate within structured workflows rather than replace them".
- **Audit trail:** Partial ("record of how a decision was made", one record across request, PO, receipt and invoice).
- **Statistics cited (verbatim; do not reuse):**
  - "scored 2.1 out of 5 across eight measures of AI readiness" / "83% operated without an enforced AI policy" (Procurement Tactics 2026 report)
  - "43% of respondents identified final approvals and accountability decisions" (Procurify 2026 AI Readiness in Finance Report)
  - "reduced its requisition cycle time from approximately 29 days to one day" / "a 96% improvement" (Canal Barge customer example; the page says it is not a benchmark)
  - "$30B+ in real spend data" (promotional banner)
- **Tables:** 3 (traditional vs AI automation, six evaluation factors, where to begin).
- **Gaps:** Good metric ideas (returned-for-missing-info %), but no matrix, delegation, SoD, emergency or OOO design. Wide scope.

---

## B. SERP observations (four queries, standard mode, 2026-12-16)

- **"purchase requisition approval workflow"** and **"purchase requisition approval process"**: Results are dominated by ERP vendor documentation: Microsoft Dynamics 365 (Learn, several locales), Oracle PeopleSoft, NetSuite, JD Edwards and EBS, Infor LN, and IBM Maximo. There is one university business-process PDF (University System of Georgia). Almost no editorial or blog content ranks. The intent is "how does the approval workflow mechanically work". The SERP rewards status models (Draft to Approved), roles, line-level vs document-level routing, and limit-based escalation.
- **"procurement approval matrix"**: A mix of public-sector and university matrix PDFs (HCCC, Alaska DOT, UVM, Cleveland schools, Radford, NDU, DARS appendix), vendor explainers (Tipalti, Hyperbots, ControlHub), templates (Spendflo, Lapasar, Tallyfy) and one SCMR article on AI decision-authority limits. The intent is template or example-driven. Searchers want a table of tiers and approvers.
- **"purchase approval limits"**: ERP and help-centre docs (Oracle Commerce, SAP Spartacus, Trimble Vista, Dynamics AX signing limits, Sage Intacct, Business Central, ServiceTitan, Flowlens, Concur, Amazon Business) plus public-sector policies (Idaho SCO, Redwoods). Microsoft draws a key conceptual distinction between a *spending limit* and an *approval limit* (signing limit).
- **Takeaway:** No blog-style page owns the requisition approval query. Software docs and PDFs dominate. A practitioner guide focused on the stage between request and PO has room if it is structured and table-rich.

## C. Additional ranking pages fetched

### 6. Microsoft Learn: Purchase requisition workflow (Dynamics 365 SCM)
- **URL:** https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow (updated 2026-11-12)
- **Publisher type:** ERP vendor product documentation.
- **Intent and audience:** Configuration how-to for Dynamics administrators and procurement leads.
- **Approx. words:** About 1,500 (estimate).
- **Outline (verbatim):**
  - H1: Purchase requisition workflow
  - H2: Add a line after requesting a change
  - H2: Workflow configuration examples
    - H3: Example 1: Route a purchase requisition as a single document for review
    - H3: Example 2: Route the individual purchase requisition lines for review
  - H2: Configuring a workflow for purchase requisitions
    - H3: Purchase requisition expenditure reviewers
  - H2: Related information
- **Requisition vs PO:** Explicit. "After a purchase requisition is approved, you can generate a purchase order". Invoice approval is not covered.
- **Required fields:** Not listed. The purchasing agent verifies "required information" and can add it or return the requisition to the preparer.
- **Approval matrix:** Mechanism, not a table. Roles are requester/preparer, purchasing agent, requester's manager, department manager and group manager. Escalation happens when an amount "exceeds the requester's spending limit" or "exceeds the department manager's approval limit". Expenditure reviewers route by project role or financial-dimension owner (cost centre), so assignments need no update when people change jobs. Cost split across departments: each department manager reviews only the line charged to them.
- **Delegation of authority:** Signing limits are referenced ("signing limit authority for department managers"). Not otherwise covered.
- **Backup approvers / OOO:** Raised only as a design question: "What process must be followed if a reviewer isn't available?"
- **SoD:** Not covered. Note: "Only the preparer of the purchase requisition can modify it".
- **Budget checks / escalation SLA / bottleneck / emergency / duplicates / metrics / AI:** Not covered.
- **Audit trail:** Not covered on this page.
- **Distinctive:** Line-level vs document-level routing. Recall vs request change (recall applies to the whole requisition). Auto-approval option. Statuses from Draft to Approved.
- **Statistics:** None.
- **Tables:** None (two GIF diagrams).
- **Gaps:** System-specific. It gives no policy guidance on what limits to set, how to handle absence, or what to measure.

### 7. Tipalti: What Is an Approval Matrix and How Does It Work?
- **URL:** https://tipalti.com/resources/learn/approval-matrix/ (dated October 14, 2026, Barbara Cook)
- **Publisher type:** AP/procurement vendor learning centre.
- **Intent and audience:** Informational. Audience: finance, AP and procurement leaders at growing organisations.
- **Approx. words:** About 1,700.
- **Outline (verbatim):**
  - H1: What Is an Approval Matrix and How Does It Work?
  - H2: What is an Approval Matrix?
  - H2: Examples of Approval Matrices
    - H3s: Supplier or Vendor Contract Approval / Inventory Purchasing / Invoice Payment Approval Matrix / Project Approvals / Major Capital Expenditures / Maverick Spend / Employee Expense Reports
  - H3: Automate your approval matrix to save time and reduce costs
  - H3s: Defining Your Policies / Defining Your Stakeholders / Ensuring it All Fits Within Your Organizational Structure
  - H2: Potential Obstacles When Implementing a Payment Approval Matrix
  - H2: Deploying Your New Approval Matrix
  - H2: Leveraging Automation for Seamless Approval Matrices
- **Requisition vs PO vs invoice approval:** Mentions PR, PO approval and invoice payment approval, but does not define the distinction.
- **Required fields:** Not covered.
- **Approval matrix:** One value example: "purchase requests between $15,000 and $25,000 require the approval of the VP of Finance". Approvers by department and budget item. Hierarchy: "The VP of Finance or CFO is typically at the top". CapEx goes up to CEO and Board. No full matrix or table.
- **Delegation of authority:** Not covered.
- **Backup / OOO:** The problem is named ("delays result when approvers are out of the office"), but no solution is given.
- **SoD / budget checks / escalation / emergency / duplicates / metrics / AI / audit trail:** Not covered (budget items drive assignment only).
- **Review cadence:** Says to update the matrix when structure changes. No schedule.
- **Statistics:** None in the body. The $15k–$25k figure is hypothetical.
- **Tables:** None.
- **Gaps:** A broad definition page across contract, inventory, invoice, expense and capex approval. Thin on requisition mechanics.

### 8. Stampli Finance Index: purchase request approval routing
- **URL:** https://www.stampli.com/resources/requisition-approval-routing/
- **Publisher type:** AP/P2P vendor reference article.
- **Intent and audience:** Practical Q&A. Audience: controllers, CFOs, AP and procurement leaders.
- **Approx. words:** About 1,100.
- **Outline (verbatim):**
  - H1: How do I set up purchase request approval routing by department, amount, and category?
  - H2: At a Glance
  - H2: Who should approve purchase requests - manager, budget owner, finance, or all three?
  - H2: How do I build dollar-threshold approval tiers?
  - H2: Approvers rubber-stamp everything - how do I make approvals meaningful?
  - H2: What is approval routing / a requisition approval workflow?
  - H2: How do I add conditional approvers - it for software, legal for contracts, security for data tools?
  - H2: Sequential vs parallel approvals - when to use each?
  - H2: Approvals bottleneck on one traveling vp - how do I handle delegation and out-of-office?
  - H2: How do I set up approval escalation when a request sits unapproved for x days?
  - H2: How many approval layers is too many?
  - H2: How do I handle the requester who is also the budget owner - self-approval controls?
  - H2: Can approvers act from email or mobile without logging in?
  - H2: How do I require re-approval when an amount changes after initial approval?
  - H2: Should procurement approvals mirror our invoice approval matrix or be separate?
  - H2: How do I document our purchase approval matrix for SOX or audit purposes?
  - H2: A request was approved but the wrong approver was in the chain - how do I fix routing after the fact?
  - H2: How should routing handle cross-department purchases two budget owners share?
  - H2: Stampli perspective
- **Requisition vs invoice approval:** Covered conceptually: "the procurement approval is the real spend decision - invoice approval then becomes largely a confirmation".
- **Required fields:** No list. Approvers need "what's being bought and why" and "the quote".
- **Approval matrix:** Illustrative tiers. Manager or budget owner "up to a low threshold (e.g., $1K - $5K)". Department head "a mid threshold (e.g., $10K - $25K)". VP/finance above that. CFO "the largest commitments (e.g., $50K+)". Category adds IT or legal. Calibrate "so 80% of requests clear in one or two steps" (unsourced target). New vendors are a finance trigger.
- **Delegation:** Covered for absence (delegation, mobile approval, escalation). No formal DoA schedule.
- **SoD / self-approval:** "Block self-approval in the system: requests route to the next level up (or a peer reviewer)".
- **Budget checks:** Shows budget context (allocated, committed, spent, remaining). No hard-stop.
- **Escalation / SLA:** "Automated reminders first, then escalation to an alternate or the approver's manager after your SLA lapses". No SLA value.
- **Bottleneck diagnosis:** Causes named (traveling approver, routing "in someone's head"). No method.
- **Emergency purchases / duplicates:** Not covered.
- **Metrics:** Cycle time mentioned only. No median, percentile or ageing.
- **AI role:** Not covered.
- **Audit trail:** Covered. Delegated actions show "both names", and decisions are traced to "a timestamped approval consistent with the matrix".
- **Also covered:** Re-approval when the amount changes, sequential vs parallel approval, layer count, cross-department split, and fixing wrong-approver routing after the fact.
- **Statistics:** None sourced. Thresholds and the 80% figure are illustrative or unsourced.
- **Tables:** 1 ("At a Glance").
- **Gaps:** **The closest competitor on scope.** Weaknesses: short answers, no worked matrix table, no metrics, no emergency path, no duplicate-request handling, and nothing on intake quality.

### 9. Spendflo: Approval Matrix Template
- **URL:** https://www.spendflo.com/template/approval-matrix-template (updated 7 Oct 2026)
- **Publisher type:** Procurement vendor template and lead-generation page.
- **Intent and audience:** Template download. Audience: procurement managers, controllers, CFOs, IT/security, legal ops and department heads.
- **Approx. words:** About 3,000–3,500.
- **Outline (verbatim; levels inferred):**
  - H1: Approval Matrix Template
  - H2: Five parts, one approval matrix
    - H3: Who it's for
  - H2: What is an approval matrix?
    - H3s: Key components / Thresholds / Roles / Category rules / Approval order / Delegation rules
  - H2: How an approval matrix works
  - H2: The approval matrix template
    - H3s: Category rules / Build the router yourself
  - H2s: Delegation of authority template / Software approval process template / Contract approval process template / Corporate approval matrix template / About this template / Approval matrix terms, explained / Do this, avoid that (H3s: Do / Avoid) / Build your matrix in a week (H3s: Pull last year's spend / Set the thresholds / Agree category rules / Publish and route) / One request through the matrix / Fit it to your organisation (H3s: Start-ups / Mid-market / Enterprise / Excel / Google Sheets / One-page matrix) / A matrix is only as good as its routing / Frequently asked questions / Related templates / Browse all procurement templates / The right approvers, every request, without the chasing.
- **Requisition vs PO vs invoice approval:** Not distinguished. "a PO or signed contract follows".
- **Required fields:** "vendor, annual value, category and whether it is in budget", plus Request ID and date.
- **Approval matrix:** The deepest on the SERP. A five-tier table by annual value (under $5,000 / $5,000–24,999 / $25,000–99,999 / $100,000–249,999 / $250,000+) across Budget owner, Dept VP, Finance, Procurement, CFO and CEO. Category rules table (Software to IT/security; personal data to privacy/legal; professional services to legal; unbudgeted to finance; multi-year/auto-renew to procurement). A spreadsheet router with formula columns. All thresholds are labelled illustrative. Internal inconsistency: "Each tier adds one approver" conflicts with the table, and a second "simpler" rule uses different cut-offs.
- **Delegation of authority:** A DoA table (approve spend up to / sign contracts up to / can sub-delegate). "Keep spend approval and contract signing in separate columns".
- **Backup / OOO:** A temporary delegation memo template (start, end, delegate, limit, exclusions, auto-expiry).
- **SoD:** "The person who requests a purchase cannot also approve or pay for it"; "A delegate should never approve their own request".
- **Budget checks:** A "Budgeted?" flag routes unbudgeted spend to finance.
- **Escalation / SLA:** "Give each approver a target, such as two working days, before the request escalates". Illustrative stage target days.
- **Bottleneck diagnosis:** Only "Run security and commercial reviews in parallel".
- **Emergency purchases:** Not covered.
- **Duplicate / split requests:** A split check ("same vendor twice in 30 days"). Exact duplicates are not covered.
- **Metrics:** Not covered.
- **AI role:** Minimal (vendor promotion).
- **Audit trail:** "Log every delegation memo next to the matrix".
- **Review cadence:** "Review it yearly"; "date every version".
- **Statistics:** "$3.7B in software spend processed through Spendflo, at 30% average savings" (own claim, no source). All thresholds are illustrative.
- **Tables:** 8.
- **Gaps:** Skewed to SaaS/software buying and annual contract value. No intake quality controls, metrics, emergency path or bottleneck diagnosis, and no requisition-to-PO handoff rules.

---

## D. Coverage matrix

Key: Y = covered substantively, P = partial/mention, N = not covered.

| Topic | eProc Toolkit | Zoho | Process St | G2 | Procurify | MS Learn | Tipalti | Stampli | Spendflo |
|---|---|---|---|---|---|---|---|---|---|
| Req vs PO vs invoice approval distinguished | P | N | P | P | P | Y (req→PO) | P | P | N |
| Required request fields | N | Y | Y | Y | P | P | N | N | Y |
| Approval matrix shown (table) | N | N | N | N | N | N | N | P (tiers in text) | Y |
| Routing by value | P | P | P | P | P | Y | P | Y | Y |
| Routing by category | P | P | P | N | P | N | P | Y | Y |
| Routing by department / cost centre | P | P | N | P | P | Y | P | Y | N |
| Budget-based routing / check | P | P | P | P | P | N | P | P | P |
| New supplier trigger | N | P | P | P | N | N | N | P | N |
| Delegation of authority (formal schedule) | P (named) | N | N | N | N | P (signing limits) | N | N | Y |
| Backup approvers / OOO | N | N | P | N | N | P (question) | P (problem only) | Y | Y |
| Separation of duties / self-approval | P (payments) | N | P | N | N | N | N | Y | Y |
| Escalation with SLA | N | P | P | Y | P | N | N | Y | P |
| Bottleneck diagnosis method | P | P | P | P | Y | N | P | P | N |
| Emergency purchases | N | N | P | N | N | N | N | N | N |
| Duplicate / split requests | N | N | N | N | P | N | N | N | P (split) |
| Re-approval on change | N | N | N | N | N | P (recall) | N | Y | N |
| Line-level / split-cost routing | N | N | N | N | N | Y | N | Y | N |
| Metrics: cycle time | P | P | P | P | P | N | N | P | N |
| Metrics: median / percentile / ageing | N | N | N | N | N | N | N | N | N |
| AI role | Y | Y | N | P | Y | N | N | N | N |
| Audit trail | Y | P | Y | Y | P | N | N | Y | P |
| Matrix review cadence | N | N | N | N | N | N | P | N | Y |

---

## E. Content gaps a new article could fill (with original analysis)

1. **A clear stage boundary.** No page defines what requisition approval decides compared with PO approval and invoice approval, or what must already be true before a PO is raised. Stampli gives one sentence on it. A three-column "what each approval decides / who / evidence" table would be unique.
2. **Approval-stage metrics, defined properly.** No page uses median, 90th-percentile, ageing buckets, first-pass approval rate or returned-for-information rate together. Procurify mentions the returned-for-missing-info % only. Defining each metric, its formula and what it diagnoses is uncontested.
3. **A bottleneck diagnosis method.** Pages name symptoms but give no structured method. A gap here is a diagnostic table (symptom, likely cause, check, fix) covering wait vs touch time, per-approver queue age, return loops and over-routing.
4. **Emergency and urgent purchases.** Not covered by any page beyond Process Street's single mention. A gap is a controlled emergency path: who can invoke it, retrospective approval deadline, cap and review of usage.
5. **Duplicate and split requests at intake.** Only Spendflo has a vendor/30-day split check, and Procurify mentions AI flagging. A gap is exact-duplicate vs near-duplicate vs threshold-splitting, with the rule each needs.
6. **Intake quality as an approval control.** Field lists exist, but no page ties each field to the routing decision it drives, or explains why a missing field causes delay.
7. **Spending limit vs approval limit vs contract signing limit.** Microsoft docs and the Spendflo DoA separate these. No editorial page explains the three plainly for a growing business.
8. **Delegation done safely.** Only Spendflo and Stampli cover it. A gap is time-boxed delegation, limit inheritance, no sub-delegation by default, no self-approval by delegates, and audit display of both names, all in one checklist.
9. **Re-approval triggers.** Only Stampli covers re-approval when the amount changes. A gap is the full trigger list (amount over tolerance, supplier change, category change, cost-centre change, split lines).
10. **Matrix sizing for a growing business.** Spendflo's tiers are SaaS/annual-value and enterprise-heavy. A gap is how to set tiers from your own spend distribution (for example, what share of requests and value each tier carries) and how many layers is too many. This needs our own worked example labelled illustrative.
11. **What AI should and should not do at this stage.** AI is discussed broadly or not at all. A gap is scope-specific uses (field extraction from quotes, duplicate flagging, coding suggestions, routing anomaly detection) and an explicit line that the approval decision stays human. Any survey figure must be verified on its primary source first.
12. **Audit evidence specific to the requisition stage.** A gap is exactly what record should exist per request (approver, limit at that time, delegation in force, timestamps, changes) so it can be tested.

## F. Heading patterns to avoid copying

- Stampli's question-style H2s, verbatim or near-verbatim (for example "How do I build dollar-threshold approval tiers?", "Sequential vs parallel approvals - when to use each?", "How many approval layers is too many?", "How do I handle the requester who is also the budget owner"). Same topics are fine, but use our own phrasing and structure.
- Spendflo's "Five parts, one approval matrix", "Build your matrix in a week", "One request through the matrix", "Do this, avoid that", "A matrix is only as good as its routing".
- G2's "How to ... in 6 Steps in 2026" and "TL;DR:" framing.
- Procurify's "two-accountant test", "readiness score", "Start with the bottleneck".
- Zoho's "10 Things you can automate in procurement" listicle and "The Complete Guide (2026)".
- Tipalti's "Examples of Approval Matrices" list across contract, inventory and expense types. This is also off-scope for us.
- The generic "What is procurement automation?" opener, which every vendor page uses.

## G. What the SERP rewards

- **Format:** For the core requisition queries, Google rewards mechanical, structured documentation (ERP docs: statuses, roles, limit-based routing, line vs document routing). For matrix queries, it rewards templates and tables (tier × role grids, DoA tables) and institutional PDFs showing real tiers.
- **Tables:** The richest competitor (Spendflo) has 8 tables. Our article should carry at least an approval matrix table, a DoA/limits table, a metrics table and a bottleneck diagnosis table.
- **Length:** Ranking editorial pages range from about 1,100 (Stampli) to about 6,000 words (Procurify). Scope-focused pages (Stampli, Tipalti, Microsoft) are about 1,100–1,700 words. A focused 2,500–3,500 word page with dense tables would exceed every competitor's depth on the narrow topic without padding.
- **Illustrative numbers:** Every competitor labels thresholds as illustrative. Do the same, and avoid presenting any threshold as a benchmark.
- **Q&A style:** Question-led headings (Stampli, the G2 FAQ) match long-tail queries. Use an FAQ with our own questions.
- **Recency:** Most competitor pages show 2026 update dates, so visible dating matters.
