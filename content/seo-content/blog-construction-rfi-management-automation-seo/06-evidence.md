# 06 - Evidence: /blog/construction-rfi-management-automation

Every third-party statement in the post, checked on 2026-12-28 against the page named, with the wording relied on.

| # | Source | Status | Wording relied on | Used for |
|---|---|---|---|---|
| 1 | Navigant Construction Forum, "Impact & Control of RFIs on Construction Projects", April 2013, PDF hosted by CMAA: https://www.cmaanet.org/sites/default/files/resource/Impact%20%26%20Control%20of%20RFIs%20on%20Construction%20Projects.pdf (read with pdftotext) | 200 | Definition: "A written request from the contractor to the owner seeking an interpretation or a clarification of some requirement of the contract documents"; contractor sets out "their interpretation or understanding of the requirement including reasons why they have reached such an understanding"; "Responses from the owner will not change any requirement of the contract documents unless so noted"; clause: "Each Request for Information shall be limited to a single subject of inquiry"; "within ten (10) working days of receipt of the request" (a proposed clause); "possibly titled the RFI Coordinator"; clarification that directs extra work: contractor "may still assert a constructive change claim"; data: ACONEX, 1,362 projects initiated 2001–2012, "some 79%" in Australia and New Zealand, "median reply time of 9.7 days" | Definition, intake rules, screening, deadlines, change flag, metrics caveat |
| 2 | Autodesk Build help, Process RFIs: https://help.autodesk.com/cloudhelp/ENU/Build-Rfis/files/work-rfis/Process_RFI.html | 200 | "The Manager assigns up to 10 reviewers"; default reviewers from RFI Types; optional reviewers "can respond without blocking the workflow"; "selects an official response"; Close and Distribute, select watchers; "You must fill required fields before the RFI can transition between certain statuses"; a submitted response "stays in the response box"; activity log "records all activity on an RFI in chronological order" | Validation, routing, clarification, official response, distribution, closure |
| 3 | Autodesk Platform Services, PATCH rfis/:id: https://aps.autodesk.com/en/docs/acc/v1/reference/http/rfis-rfis-id-PATCH/ | 200 with browser UA (406 to bare curl) | "For all other statuses, it can only be updated by the user who was assigned to the RFI"; check permittedActions via GET rfis/:id before transitioning | Integration section |
| 4 | Procore support, What is an RFI?: https://v2.support.procore.com/faq-what-is-an-rfi | 200 | "initiated by a contractor (for example a general contractor, subcontractor, or supplier) to request information or raise concerns that must be formally answered by that contractor's client or the project's architect" | Definition |
| 5 | Procore support, RFI field descriptions: https://v2.support.procore.com/fieldlist-rfi-field-descriptions | 200 | Cost Impact Yes / TBD / N/A; Location; Drawing Number; Due Date "automatically populated based on the default number of days" and "respects which days are set as 'working days' for the project" | Intake |
| 6 | Procore support, How is RFI response time calculated?: https://v2.support.procore.com/faq-how-average-rfi-response-time-is-calculated | 200 | "from when the RFI is initiated to when the primary assignee provides their last official response"; initiation = leaving draft; "multiple responses can be marked as official"; excludes "RFIs that took longer than 90 days to close" and RFIs closed, reopened and closed again | Official response, metrics |
| 7 | NASBP, "Submittals, Shop Drawings and RFIs, Oh My!" by Marc A. Sanchez of Frantz Ward LLP: https://www.nasbp.org/post/submittals-shop-drawings-and-rfis-oh-my/ | 200 | "Submittals are not contract documents and cannot alter the contract." | Comparison table |
| 8 | FAR 2.101 (acquisition.gov): https://www.acquisition.gov/far/2.101 | 200 | "Change order means a written order, signed by the contracting officer, directing the contractor to make a change that the Changes clause authorizes the contracting officer to order without the contractor's consent." | RFI vs change order |

## Deliberately not used

- AIA A201 response periods: the AIA text was not read (paywalled); secondary sources disagree (7 days vs none). Not mentioned.
- Navigant $1,080 average review cost and 21.9% unanswered figures: same dated, mostly non-US data set; only the median reply time is quoted, with its caveat.
- Buildern "7 to 10 business days", Fieldwire "up to 10%" delay, Datagrid dollar impacts, Procore "500+ integrations": vendor claims without sources.
- Procore REST API details: developer reference is a JavaScript shell (7 KB HTML); no Procore API claims made.
- FDOT CPAM 8.11, NTTA CON-01, NYSDOT RFI page: 403 to automated requests.
- Emerald literature review (CI-05-2023-0113), Autodesk blog pages: 403.

## Company claims

- Founded 2022, 1,000+ projects (owner-confirmed), worded "not specific to construction".
- "We connect around your existing systems; we do not implement or migrate them" matches the live data-and-integration FAQ.
- BPA service: "one agreed version to automate" mirrors the live BPA FAQ ("We do not automate a process that each team runs differently until there is one agreed version").
- No construction clients, products, deployments or named integrations claimed.
