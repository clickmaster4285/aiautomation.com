# 06 - Evidence: /blog/construction-submittal-management-automation

Every third-party statement in the post, checked on 2026-12-28 against the page named, with the wording relied on.

| # | Source | Status | Wording relied on | Used for |
|---|---|---|---|---|
| 1 | UFGS 01 33 00 Submittal Procedures, August 2026 (USACE / NAVFAC / AFCEC; supersedes Aug 2018), via WBDG: https://www.wbdg.org/FFC/DOD/UFGS/UFGS%2001%2033%2000.pdf (read with pdftotext) | 200 | "Each submittal is to be complete and in sufficient detail to allow ready determination of compliance with contract requirements"; contractor reviews submittals "including those provided by a subcontractor"; SD-01 to SD-11 descriptions (SD-02 "specifically prepared to illustrate some portion of the work"); register fields "Contractor Approval Needed By Date, and Contractor Material Needed By Date"; list "may not be all-inclusive and additional submittals may be required"; resubmission suffix "submittal 18 would become 18.1"; returned without review when dependent on "separate subsequent submittals"; review period is a bracketed project value ("[___] [30] calendar days"); "The review period for each resubmittal is the same as for the initial submittal"; review notations: approved as noted authorizes proceeding "provided that the Contractor takes no exception to the corrections", revise and resubmit "Do not proceed with work for this item until the resubmittal is approved"; approval "is not to be construed as a complete check"; "Approval of a separate material, product, or component does not imply approval of the assembly in which the item functions" (NAVFAC tailoring); "Payment for materials incorporated in the work will not be made if required approvals have not been obtained"; sustainability submittals "throughout the course of construction as provided; do not wait until closeout" | Definition, types table, register, intake, completeness, deadlines, response categories, approval limits, closeout |
| 2 | FAR 52.236-21: https://www.acquisition.gov/far/52.236-21 | 200 | Contractor shall "review them for accuracy, completeness, and compliance with contract requirements and shall indicate its approval thereon"; drawings without that evidence "may be returned for resubmission"; variations described "in writing, separate from the drawings"; approved variation may need a contract modification | Roles, submittal vs change order |
| 3 | FAR 2.101: https://www.acquisition.gov/far/2.101 | 200 | Change order definition (quoted in full) | Comparison |
| 4 | NASBP, Marc A. Sanchez (Frantz Ward LLP): https://www.nasbp.org/post/submittals-shop-drawings-and-rfis-oh-my/ | 200 | "Submittals are not contract documents and cannot alter the contract." | Comparison |
| 5 | Procore support, Submittal Builder: https://v2.support.procore.com/product-manuals/specifications-project/tutorials/generate-submittal-log/ | 200 | "allows you to automatically create the submittal registry from the specification book"; only vector PDFs; submittals must sit "under a header that contains the English word, 'Submittals.'"; review the Type and Description fields Procore fills | Extraction |
| 6 | Procore support, configure settings (Submittals): https://v2.support.procore.com/product-manuals/submittals-project/tutorials/configure-settings-submittals-tool/ | 200 | Default "14 days"; due date "respects which days are set as 'working days' for the project"; custom submittal responses | Deadlines, response categories |
| 7 | Procore support, respond as an approver: https://v2.support.procore.com/product-manuals/submittals-project/tutorials/respond-to-a-submittal-as-an-approver | 200 | "The system waits until all required users in each step of a submittal's workflow respond before shifting the Ball In Court to the next step." | Routing |
| 8 | Procore blog, "What's new in Submittals" (Sep 15, 2026): https://www.procore.com/blog/whats-new-in-submittals-2026 | 200 | AI Submittal Builder: "You review and refine a draft instead of building one from a blank page"; Review Agent: "A person stays the decision-maker; the agent does the reading"; Dynamic Submittal Plan "now available in Open Beta", works back from the date materials need to be on site | Extraction, register dates, AI boundaries |
| 9 | Autodesk help, Process submittal items: https://help.autodesk.com/cloudhelp/ENU/Build-Submittals/files/work-submittals/Process_Submittal.html | 200 | "Add up to 30 required reviewers and 20 optional reviewers to each review step. A workflow can have up to 6 steps."; planning dates Required date, Required approval date, Required on job site date, Lead time; "Create new revision"; Close and distribute | Routing, register dates, revisions, distribution |
| 10 | Autodesk help, Submittal attachments: https://help.autodesk.com/cloudhelp/ENU/Build-Submittals/files/work-submittals/Submittal_Attachments.html | 200 | Annotating "creates a copy of the attachment and flattens the PDF" | Revisions |
| 11 | Autodesk Platform Services, Submittals field guide: https://aps.autodesk.com/en/docs/acc/v1/overview/field-guide/submittals/ | 200 | Create, update and retrieve items; retrieve revisions; limitations include "Batch create and batch update (including importing)" and "Retrieving item activities" | Integration |
| 12 | APS, GET submittals items/:itemId: https://aps.autodesk.com/en/docs/acc/v1/reference/http/submittals-items-itemId-GET/ | 200 | `revision` int; `requiredOnJobDate`; `leadTime` "The duration (in days) from the approval of the submittal to delivery of materials or products to the construction site"; `permittedActions` | Integration |

## Added in keyword round 2

- Procore settings page: "if the spec section is 03-3000-Concrete, the first submittal with that spec section will be numbered 03-3000-1" (numbering example).
- UFGS 1.6.1 Transmittal Form: "identifying each item submitted" and listing "the specification paragraph and sheet number of the contract drawings" (transmittal FAQ).
- UFGS 1.12 d: the Government will "stamp and date submittals" (review stamp sentence).

## Framing rules

- UFGS is a federal guide specification with bracketed, agency-tailored options; the post presents it as one example framework, never as a US standard for private projects. Bracketed review periods are not quoted as norms.
- Response categories and what they allow are stated as project-specific.
- Approval never presented as automatic authority to buy, fabricate or install; procurement release is a project manager decision.

## Deliberately not used

- Remy "Cut submittal review time by 65% on average" and customer quotes (vendor claims).
- Survey statistics cited in the Procore 2026 post (AGC, Arcadis): secondary citations, not checked at source.
- AIA A201 / G-series submittal provisions: AIA text not read; no AIA claims.
- Autodesk AutoSpecs help page (404) and Autodesk blog guides (403): no AutoSpecs claims.
- APS submittal transitions tutorial (404).
- NPS submittal review page (500).
- MasterFormat section titles: the example uses "23 74 00" in a fictional project manual, with no claim about MasterFormat names.

## Company claims

- Founded 2022, 1,000+ projects (owner-confirmed), "not specific to construction".
- "We connect around your existing systems; we do not implement or migrate them" matches the live data-and-integration page.
- "One agreed version to automate" mirrors the live BPA page.
- No construction clients, products, partnerships or named integrations claimed.
