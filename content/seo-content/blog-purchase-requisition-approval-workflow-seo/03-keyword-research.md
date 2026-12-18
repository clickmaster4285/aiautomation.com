# 03 — Keyword and search-intent research: purchase requisition approval workflow

- Date: 2026-12-16
- Planned blog scope: the approval stage **before** a purchase order is issued (request -> budget check -> routing by amount/category -> approve/reject/escalate -> hand-off to PO).
- Method: 26 WebSearch queries, mode "standard", run 2026-12-16.

## Read this first: limits of this research

1. **The search tool is not Google.** It returns a US-only result set from its own index. **Result order is not rank data** and must not be read as Google positions. Where this file says "results returned", it means "pages the tool returned", in the order it returned them, nothing more.
2. **No paid SEO tool was available.** Search volume, keyword difficulty, CPC, traffic and rankings are **unverified** for every term in this file. No free public page encountered showed a metric for these terms, so no third-party estimate is quoted. Do not add numbers to this file without a named source.
3. Snippets were read; pages were not fetched. Facts quoted from snippets (thresholds, product behaviour) must be re-verified on the primary page before they go into the article (per the research-and-scoring standard).
4. "Dominant intent" and "SERP format" below are judgements from the returned page types, not from a live Google SERP (no featured snippet / PAA box data was available).

## Queries run (26)

| # | Query | Notes |
|---|---|---|
| 1 | purchase requisition approval workflow | ERP documentation dominated |
| 2 | purchase requisition approval process | ERP documentation + one university PDF |
| 3 | purchase approval workflow | mixed docs + vendor blogs |
| 4 | purchase request approval process | vendor help docs + university guides |
| 5 | procurement approval matrix | university policy PDFs + vendor glossaries/templates |
| 6 | purchase approval matrix example | vendor blogs/templates |
| 7 | purchase approval limits | ERP/vendor docs + public-sector policy |
| 8 | approval limits by amount purchasing | ERP docs + state policy |
| 9 | automated purchase approvals | vendor product pages + ERP docs |
| 10 | automated purchase requisition approvals | ERP docs + one vendor guide |
| 11 | purchase requisition software workflow | vendor product pages + templates |
| 12 | purchase approval bottlenecks | vendor blogs only |
| 13 | delegated purchasing authority | university/state policy only |
| 14 | delegation of authority matrix procurement | government regulation + policy + 2 guides |
| 15 | purchase requisition vs purchase order | vendor blogs/glossaries + Oracle doc |
| 16 | who approves purchase requisitions | ERP docs + university policy |
| 17 | purchase requisition form fields | ERP field documentation |
| 18 | requisition approval escalation | ERP docs + university guides |
| 19 | purchase requisition approval Business Central | Microsoft Learn + AppSource add-ons |
| 20 | Odoo purchase requisition approval | Odoo Apps store modules only |
| 21 | spend approval workflow | spend-management vendor help docs |
| 22 | budget check purchase requisition | ERP docs + university how-tos |
| 23 | segregation of duties purchasing | university/government internal-control pages |
| 24 | purchase requisition approval workflow reddit | no Reddit threads returned |
| 25 | purchase requisition approval best practices | vendor blogs + Microsoft doc |
| 26 | NetSuite purchase requisition approval routing purchase limit | NetSuite help + Oracle community forum |

## SERP records for 10 key queries

Type codes: **DOC** = vendor/ERP documentation, **VPP** = vendor product page, **VB** = vendor blog/learn page, **PUB** = independent publication, **UNI** = university/government policy, **FOR** = forum, **APP** = app-store listing, **TPL** = template page.

### Q1 — purchase requisition approval workflow
| Title | Domain | Type |
|---|---|---|
| Purchase requisition workflow | learn.microsoft.com (D365 SCM) | DOC |
| Approving Requisitions With PeopleTools Workflow Technology | docs.oracle.com | DOC |
| About purchase requisition workflows | learn.microsoft.com (AX 2012) | DOC |
| Overview of a purchase requisition workflow | technet.microsoft.com | DOC |
| Understanding Requisition Approvals | docs.oracle.com (PeopleSoft) | DOC |
| Setting up SuiteFlow Workflow-Based Approvals for Requisitions | docs.oracle.com (NetSuite) | DOC |
| Requisition Approval Workflow / ... Workflow States | docs.oracle.com (NetSuite) | DOC |
| Example of a purchase requisition business process | ibm.com (Maximo) | DOC |
| Approval Workflows | docs.oracle.com (EBS) | DOC |

- Dominant intent: informational-technical ("how does the routing work / how do I configure it").
- SERP format: almost entirely ERP documentation; no general explainer from a neutral publisher returned. **Gap**: a system-neutral explainer of the stage before the PO.

### Q2 — purchase requisition approval process
| Title | Domain | Type |
|---|---|---|
| Purchase requisition workflow | learn.microsoft.com | DOC |
| Purchase requisition approval process | docs.infor.com (LN) | DOC |
| Approving Requisitions With the Approval Framework | docs.oracle.com | DOC |
| PO.020.920 Approving Purchasing Requisition | usg.edu | UNI |
| Create a purchase requisition (training) | learn.microsoft.com | DOC |
| Understanding Requisition Approval and Rejection | docs.oracle.com (JD Edwards) | DOC |

- Dominant intent: informational (process steps). Format: documentation + institutional how-to PDFs.

### Q3 — purchase approval workflow
| Title | Domain | Type |
|---|---|---|
| Custom Workflow-based Approvals for Purchases | docs.oracle.com (NetSuite) | DOC |
| Walkthrough: Set up and use a purchase approval workflow | learn.microsoft.com (Business Central) | DOC |
| Purchase Approval Workflows: A Comprehensive Guide | procurify.com | VB |
| Purchase approval (blog) / PO approval workflow | business.amazon.com | VB |
| Approval Process for Purchasing Applications | help.deltek.com | DOC |
| Purchase Order Approval | help.myob.com.au | DOC |
| Configure the purchase approval process | help.servicetitan.com | DOC |

- Dominant intent: mixed informational + commercial investigation; vendor blogs appear here and not in Q1. Broad term that blends requisition and PO approval.

### Q4 — purchase request approval process
| Title | Domain | Type |
|---|---|---|
| Approving a Purchase Request | docs.oracle.com (NetSuite) | DOC |
| Purchase request process | smartsuite.com | VB |
| Approvals for my requests | zoho.com (Procurement) | DOC |
| Approve or Reject a Purchase Request | zoho.com (Expense) | DOC |
| Manage and approve purchase order requests | help.servicetitan.com | DOC |
| Approval Process Overview | bu.edu | UNI |
| PeopleSoft approver guide | sc.edu | UNI |

- Dominant intent: informational. "Purchase request" is used as a synonym of "purchase requisition" (SmartSuite snippet states this).

### Q5 — procurement approval matrix
| Title | Domain | Type |
|---|---|---|
| Procurement approval matrix (PDF) | hccc.edu | UNI |
| What Is an Approval Matrix and How Does It Work? | tipalti.com | VB |
| DOT approval matrix (PDF) | dot.alaska.gov | UNI |
| Contract approval chart | uvm.edu | UNI |
| Approval matrix template | spendflo.com | TPL |
| procure_flow | apps.odoo.com | APP |
| Authorization matrix template with real examples | tallyfy.com | VB |
| Approval Matrix templates | lapasar.com | TPL |
| Give your procurement AI a credit limit | scmr.com | PUB |
| Appendix A – Approval and Delegation Matrix | acquisition.gov | UNI |
| What is Procurement Approval Matrix? | hyperbots.com | VB (glossary) |

- Dominant intent: informational + "give me an example/template". Format: real policy PDFs, templates and glossaries. Strong subtopic for the article (an example matrix table).

### Q6 — purchase approval matrix example
| Title | Domain | Type |
|---|---|---|
| What Is an Approval Matrix and How Does It Work? | tipalti.com | VB |
| Approval matrix | jotform.com | VB/TPL |
| Approval matrix | bill.com | VB |
| Procurement approval matrix and how it works | gep.com | VB |
| Approval workflow | smartsuite.com | VB |
| Approval Matrix Template: Roles, Limits & Escalation Rules | fitsmallbusiness.com | PUB |
| purchase_approval_matrix | apps.odoo.com | APP |
| Approval matrix template | formaloo.com | TPL |
| Approvals matrix | nutrient.io | VB |
| What is an approval matrix? A guide | spendesk.com | VB |

- Dominant intent: informational with template/example need. Format: vendor guides + templates; all thresholds shown are illustrative.

### Q9 — automated purchase approvals
| Title | Domain | Type |
|---|---|---|
| Approvals insights / Purchase approval | business.amazon.com | VB |
| Custom Workflow-based Approvals for Purchases | docs.oracle.com (NetSuite) | DOC |
| Purchase order approval rules | experienceleague.adobe.com | DOC |
| Purchase order approval software | tipalti.com | VPP |
| About purchasing approvals | intacct.com | DOC |
| How to streamline purchase approval process | relayfi.com | VB |
| Pipefy for purchasing | help.pipefy.com | DOC |
| Control every purchase before it happens | factorialhr.com | VPP |
| PO automation | corpay.com | VPP |

- Dominant intent: **commercial** (software evaluation). Format: product pages and vendor docs. Not a blog target.

### Q11 — purchase requisition software workflow
| Title | Domain | Type |
|---|---|---|
| Purchase requisition workflow | learn.microsoft.com | DOC |
| Purchase Requisition use case | zoho.com (Creator) | VPP |
| Purchase Requisition App | appsource.microsoft.com | APP |
| Purchase requisition workflow | jotform.com | VPP |
| Purchase requisition software | acumatica.com | VPP |
| Purchase requisition workflow | kissflow.com | VPP |
| Purchase Requisition Software | tradogram.com | VPP |
| Purchase requisition approval workflow template | jotform.com | TPL |

- Dominant intent: **commercial/transactional** (tool selection). Not a blog target.

### Q15 — purchase requisition vs purchase order
| Title | Domain | Type |
|---|---|---|
| What's the difference between an order and a requisition? | docs.oracle.com | DOC |
| Purchase requisition vs purchase order | sage.com | VB |
| How is a purchase requisition form different from a PO | zoho.com | VB |
| Purchase order vs purchase requisition | pandadoc.com | VB |
| Difference between a purchase requisition & a purchase order | tipalti.com | VB |
| Purchase requisition vs purchase order key differences | gep.com | VB |
| Difference between a requisition & a purchase order | smallbusiness.chron.com | PUB |
| Purchase Requisitions vs Purchase Orders 101 | news.thomasnet.com | PUB |
| Purchase requisition (glossary) | paylocity.com | VB (glossary) |
| Purchase requisition vs purchase order | nanonets.com, ivalua.com, order.co, unleashedsoftware.com | VB |

- Dominant intent: informational / **glossary-comparison**. Saturated by vendor blogs; a dedicated post would compete with many. Cover in one short section of the article, do not target as primary.

### Q16 — who approves purchase requisitions
| Title | Domain | Type |
|---|---|---|
| Purchase requisition approval process | docs.infor.com | DOC |
| Purchasing approvals and the approval hierarchy | rockefeller.edu | UNI |
| PeopleSoft requisition approvals overview | docs.oracle.com | DOC |
| 11.17 Requisitions | opsmanual.uiowa.edu | UNI |
| Purchase requisition workflow | learn.microsoft.com | DOC |
| Approvals workflow | northwestern.edu | UNI |
| Approve/return/reject requisition QRG | humboldt.edu | UNI |
| Banner Finance Requisition Approval Policy | mcneese.edu | UNI |

- Dominant intent: informational (roles). Format: policy pages and ERP docs; answer is "depends on amount, category, cost centre and policy". Good H2/FAQ for the article.

### Other queries — format notes
- **purchase approval bottlenecks**: vendor blogs only (Spendesk, Amazon Business, Procurify, Planergy, Payhawk, Zycus, Vroozi, Pipefy, Spendflo, Peakflo). Commercial-leaning informational. Use as a section, not a target.
- **delegated purchasing authority / delegation of authority matrix procurement**: university and government policy pages dominate (TAMU, Iowa, UW, CSULB, Oregon DAS, Georgia, acquisition.gov AFARS/DARS, WA gov). Policy/glossary intent; public-sector audience. Mention, don't target.
- **requisition approval escalation**: ERP docs (PeopleSoft, JD Edwards) + university guides (Kennesaw, UC Merced, Stanford). Technical informational. Good section.
- **budget check purchase requisition**: ERP docs (PeopleSoft commitment control, Infor LN, Dynamics AX) + university how-tos. Technical/how-to in a specific system. Good section (pre-encumbrance concept).
- **segregation of duties purchasing**: university/government internal-control pages + ISACA. Control/audit intent. Good section; do not target (audit topic).
- **Business Central / NetSuite / Odoo**: product documentation (Microsoft Learn, NetSuite help) and add-on listings (AppSource, Odoo Apps). Navigational/technical per platform. Note: Microsoft's 2026 wave 1 release plan (learn.microsoft.com, "approve requisition worksheets, item journals") says requisition worksheet batches gained approval workflow support — verify on the primary page before citing. Odoo results returned only third-party modules, no official Odoo docs for native requisition approval (unverified either way).
- **spend approval workflow**: spend-management vendor help centres (Ramp, Payhawk, Airwallex, Spendesk, Airbase) + Make/n8n templates. Commercial/product intent. Do not target.
- **reddit**: no forum threads were returned; the only forum content seen was the Oracle NetSuite community (Q26). Practitioner-voice coverage is thin in this index.

## Related questions harvested (from titles/snippets)

| # | Question | Source(s) seen |
|---|---|---|
| 1 | What is a purchase requisition approval workflow? | learn.microsoft.com D365 "Purchase requisition workflow"; procurify.com |
| 2 | What are the steps in the purchase requisition approval process? | smartsuite.com purchase-request-process; docs.infor.com |
| 3 | Who approves purchase requisitions? | rockefeller.edu; northwestern.edu; opsmanual.uiowa.edu |
| 4 | What is the difference between a purchase requisition and a purchase order? | docs.oracle.com; sage.com; tipalti.com; thomasnet.com |
| 5 | Should approval happen at the requisition or the PO stage? | tipalti.com requisition-process ("problematic" to approve only at PO) |
| 6 | What is a procurement approval matrix? | hyperbots.com glossary; tipalti.com; controlhub.com |
| 7 | What does a purchase approval matrix look like (example)? | bill.com; smartsuite.com; hccc.edu PDF |
| 8 | How are approval limits set by amount? | intacct.com value approval rules; flowlens help; NAV "Set Up Amount Limits" |
| 9 | What is the difference between a spending limit and an approval limit? | learn.microsoft.com AX "About signing limits" |
| 10 | What happens when a requisition exceeds the approver's limit? | NetSuite "Supervisors, Approvers, and Approval Limits"; PeopleSoft docs |
| 11 | What happens if an approver doesn't respond (escalation)? | docs.oracle.com PeopleSoft "Requisition Escalation"; JD Edwards escalation |
| 12 | Can requisitions be auto-approved below a threshold? | NetSuite approval routing; technet D365 overview; usg.edu |
| 13 | When is the budget checked on a requisition? | docs.oracle.com "Budget Checking Requisitions"; bowiestate.edu; usg.edu |
| 14 | What fields should a purchase requisition form include? | Sage field descriptions; Oracle "Common Elements"; ServiceNow docs |
| 15 | Can lines on one requisition go to different approvers? | learn.microsoft.com D365 (line-level routing) |
| 16 | What happens when a rejected requisition is resubmitted? | learn.microsoft.com D365 (review restarts) |
| 17 | What is delegated purchasing authority? | bussvc.wisc.edu "What is Delegation of Purchasing Authority?"; oregon.gov "What is Procurement Authority?" |
| 18 | What is a delegation of authority (DoA) matrix and how is it different from RACI? | tallyfy.com DoA matrix |
| 19 | How does segregation of duties apply to purchasing? | afs.ucdavis.edu; finance.cornell.edu; isbe.net |
| 20 | Why do purchase approvals take so long? | zaggle.in "Why procurement approvals take so long..."; spendesk.com |
| 21 | How do you set up purchase approval in Business Central? | learn.microsoft.com BC walkthrough |
| 22 | How does NetSuite route requisitions by purchase limit? | docs.oracle.com NetSuite Requisition Approval Workflow |
| 23 | How do you automate purchase requisition approvals? | zoho.com Procurement academy guide; pipefy.com |
| 24 | How often should an approval matrix be reviewed? | lapasar.com template guide |

## Keyword clusters

### A. One informational article (target cluster for this blog)
Core topic: designing and automating the approval stage between "request raised" and "PO issued".
- purchase requisition approval workflow
- purchase requisition approval process
- requisition approval workflow
- purchase request approval process (synonym)
- who approves purchase requisitions
- purchase approval matrix example / procurement approval matrix (as a section with an example table)
- purchase approval limits / approval limits by amount (section)
- requisition approval escalation (section)
- budget check purchase requisition (section)
- segregation of duties purchasing (section, requester ≠ approver ≠ buyer)
- purchase requisition form fields (section: what the approver needs to see)
- purchase approval bottlenecks (section)
- purchase requisition approval in ERP (Business Central / NetSuite / Odoo / D365) — one comparison section, neutral

### B. Commercial / product intent (procurement software) — do not target with the blog
- automated purchase approvals
- purchase requisition software / purchase requisition software workflow
- purchase order approval software
- spend approval workflow / spend management approvals
- procurement software, purchase requisition app, approval workflow template (Jotform/Kissflow-type)

### C. Glossary / definition intent — mention, link, do not target
- purchase requisition vs purchase order
- what is a purchase requisition
- approval matrix (definition)
- delegated purchasing authority / delegation of authority matrix (public-sector policy-heavy)
- signing limits / spending limit vs approval limit

## Recommendation

**Primary keyword:** `purchase requisition approval workflow`
- Exact scope match (stage before the PO). Returned results are ERP-specific documentation; no system-neutral explainer was returned in this index, which is an opening for a vendor-neutral guide. Volume/difficulty: unverified.

**Secondary keywords (7):**
1. purchase requisition approval process
2. requisition approval workflow
3. purchase approval matrix (with example)
4. purchase approval limits (approval limits by amount)
5. who approves purchase requisitions
6. requisition approval escalation
7. budget check purchase requisition

(Supporting entities to use naturally, not as targets: segregation of duties, delegation of authority, spending limit vs approval limit, purchase requisition form fields, auto-approval threshold, line-level routing.)

**Do NOT target:**
- approval workflow automation, purchase to payment automation — owned by the Business Process Automation service page.
- invoice approval workflow, three-way matching / 3-way match — owned by the invoice automation solutions page (after the PO; out of scope).
- approval workflow software — owned by a product page.
- finance approval workflows — owned by a product page.
- purchase order approval workflow / PO approval — adjacent but post-requisition; avoid in title/H1 to stay in scope and to avoid overlap with the above.
- automated purchase approvals, purchase requisition software, spend approval workflow — commercial/software-selection intent; a blog will not match it.
- purchase requisition vs purchase order — saturated glossary SERP; cover in a short section only.
- delegated purchasing authority / delegation of authority matrix — public-sector policy intent.
- generic "purchase approval workflow" as primary — broader term that mixes requisition, PO and spend approvals and vendor blogs; use only as a supporting phrase.

**Internal linking implication:** the blog should link up to the BPA service page (anchor around approval workflow automation), the invoice automation page (when explaining what happens after the PO), and the approval-workflow-software / finance-approval-workflows product pages, without using their owned phrases as its own headings.

## Sources (query result pages cited above)
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow
- https://technet.microsoft.com/EN-US/library/gg242844
- https://learn.microsoft.com/en-us/dynamicsax-2012/appuser-itpro/about-signing-limits
- https://learn.microsoft.com/en-us/dynamics365/business-central/walkthrough-setting-up-and-using-a-purchase-approval-workflow
- https://learn.microsoft.com/en-us/dynamics365/release-plan/2026wave1/smb/dynamics365-business-central/approve-requisition-worksheets-item-journals
- https://docs.oracle.com/en/applications/peoplesoft/financials-and-supply-chain-management/9.2.056/peoplesoft-purchasing/approving-requisitions-peopletools-workflow-technology.html
- https://docs.oracle.com/en/applications/peoplesoft/financials-and-supply-chain-management/9.2.056/peoplesoft-eprocurement/requisition-escalation.html
- https://docs.oracle.com/en/applications/peoplesoft/financials-and-supply-chain-management/9.2.056/peoplesoft-purchasing/budget-checking-requisitions.html
- https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_3960249592.html
- https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N2395573.html
- https://docs.oracle.com/en/cloud/saas/procurement/24d/oaprc/Chunk16042382.html
- https://docs.infor.com/ln/10.6/en-us/lnolh/help/td/onlinemanual/000025.html
- https://www.intacct.com/ia/docs/en_US/help_action/Purchasing/Setting_up_Purchasing/Approvals/set-up-approvals-for-purchasing-transactions.htm
- https://www.procurify.com/blog/purchase-approval-workflows/
- https://www.smartsuite.com/blog/purchase-request-process
- https://tipalti.com/resources/learn/approval-matrix/
- https://tipalti.com/resources/learn/requisition-process/
- https://www.bill.com/learning/approval-matrix
- https://www.hccc.edu/abouthccc/resources/documents/procurement-approval-matrix.pdf
- https://tallyfy.com/delegation-of-authority-matrix-template/
- https://www.northwestern.edu/procurement/source-purchase/approvals-workflow
- https://opsmanual.uiowa.edu/administrative-financial-and-facilities-policies/purchasing/requisitions
- https://afs.ucdavis.edu/finance/controls-accountability/int-controls/practices/purchasing
- https://finance.cornell.edu/node/904268
- https://www.spendflo.com/blog/ultimate-guide-to-purchase-requisitions-approval-process
- https://www.pipefy.com/blog/purchase-requisition-approval/
- https://www.stampli.com/blog/accounts-payable/purchase-requisition-best-practices/
- https://apps.odoo.com/apps/modules/19.0/gb_purchase_requisition_approval_matrix
