# Evidence: /blog/construction-change-order-automation

All sources were read on 22 Dec 2026, with curl or headless Chrome (Procore developer reference, a JavaScript app) and pdftotext (Washington PDF). Quotes are verbatim, except that straight apostrophes were changed to curly ones and one sentence-initial capital was lowercased.

| Claim in the post | Verbatim source text | Source |
|---|---|---|
| FAR definition of change order | "Change order means a written order, signed by the contracting officer, directing the contractor to make a change that the Changes clause authorizes the contracting officer to order without the contractor's consent." | FAR 2.101. https://www.acquisition.gov/far/2.101 |
| Only contracting officers execute modifications | "(a) Only contracting officers acting within the scope of their authority are empowered to execute contract modifications on behalf of the Government." | FAR 43.102. https://www.acquisition.gov/far/part-43 |
| Notice and assertion periods | "However, except for an adjustment based on defective specifications, no adjustment for any change under paragraph (b) of this clause shall be made for any costs incurred more than 20 days before the Contractor gives written notice as required." / "(e) The Contractor must assert its right to an adjustment under this clause within 30 days after (1) receipt of a written change order under paragraph (a) of this clause or (2) the furnishing of a written notice under paragraph (b) of this clause" | FAR 52.243-4. https://www.acquisition.gov/far/52.243-4 |
| Oregon: change request vs change order | "Change request – A mutually agreed upon change in the contracted work within the general scope of a contract. A change request may be initiated by the agency, the contractor or both parties and must be mutually agreed to by both parties. Change order – A unilateral written order or directive issued by the agency to the contractor requiring a change in the contracted work within the general scope of a contract." | https://www.oregon.gov/das/opm/pages/change-orders.aspx |
| Oregon: contract provisions govern | "The process for executing a change order is specified in the change provisions of the original contract." | same page |
| Caltrans approval threshold | "Division of Construction approval is required as follows: Any change order that has a total absolute value exceeding $350,000, except change orders for supplemental work funds until the allocated funds are exceeded by $350,000." | https://dot.ca.gov/programs/construction/construction-manual/section-5-3-change-orders |
| WisDOT sequential approval | "Change orders are reviewed and approved in approval level order." / "A change order can be rejected during the approval process but only by the current approval level." | https://awpkb.dot.wi.gov/Content/constr/LETContract/ContractProgress/ChangeOrderAppr.htm |
| Washington CPARB workgroup | "In 2022 the BE/DBI Committee conducted a survey of items that cause failure of prompt payment for contractors on public works projects. One area that was identified was the change order process." / "the most significant contributing factors appeared to be lack of clear communication and process transparency." / "Receive written authorization to perform this changed work prior to commencing." (time and material changes) | https://des.wa.gov/sites/default/files/2025-09/2025-09-11-BEDBI-CO-workgroup-best-practices-w-preamble.pdf. The PDF is headed "Capital Projects Advisory Review Board … BE/DBI Committee - Change Order Workgroup" and carries a "DRAFT 06.13.25" page header. The post calls it a workgroup guideline, not adopted rules. |
| Procore: who initiates change orders | "Change orders can also be initiated by a variety of entities, such as your project's funding source, a project owner, contractor, subcontractor, and more." | https://support.procore.com/products/online/user-guide/project-level/change-orders |
| Procore API: create change events, event origin | "Create Change Event POST /rest/v1.1/change_events". Example response includes "event_origin": { "origin_id": 1234, "origin_type": "Rfi::Header", "display_name": "RFI #91: Drawings Missing" … } | https://developers.procore.com/reference/rest/change-events |
| Procore API: commitment change order tier limit | "Create Commitment Change Order POST /rest/v1.0/projects/{project_id}/commitment_change_orders … This endpoint currently only supports projects using 1 and 2 tier change order configurations." | https://developers.procore.com/reference/rest/commitment-change-orders |
| Autodesk ACC change order types | "Retrieves a list of all change orders in a specified project, including PCO (potential change orders), RFQ (requests for quote), SCO (supplier change orders), RCO (requests for change order), and OCO (owner change orders)." / "Note that requests for change order (RCO) may be referred to as "change order requests" (COR) in some Construction Cloud contexts." | https://aps.autodesk.com/en/docs/acc/v1/reference/http/cost-change-orders-GET/ |
| Sage Intacct change request status | "Use change requests to revise original amounts in a primary project estimate." / "Leaving the status blank or selecting a status mapped to the None workflow type won't revise (change) any project estimate amounts." | https://www.intacct.com/ia/docs/en_US/help_action/Construction/change_mgmt/change-management-basics.htm |

## Not used

- **AIA and ConsensusDocs contract text:** these are licensed standard forms, and no free primary text was read. The post says private projects follow their own contract's change clauses and does not describe any form's provisions.
- **American Bar Association "Construction 101: change orders":** returned 403. Not quoted.
- **TxDOT approval authority manual:** connection failed. Not quoted; Caltrans and WisDOT illustrate the same point.
- **Procore webhooks documentation:** the page rendered without readable content. The post does not claim webhook support for any product.
- **Vendor claims about time or cost savings** (Procore, Autodesk, Buildertrend, JobTread pages in the SERP): not used. The post makes no savings or speed claims.

## Company facts

"Founded in 2022" and "1,000+ projects" are owner-confirmed (memory: company-facts-confirmed), and the brief supplies them too. The post says they are company-level facts, not construction results.

## Fictional

The Denver renovation, project P-2307, CR-0412, grid lines, sheet A-201, the two-day impact, the review period and the people are hypothetical and labeled in a callout.
