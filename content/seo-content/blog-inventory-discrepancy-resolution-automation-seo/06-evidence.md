# Evidence: every external fact in the article (checked 28 Dec 2026)

| Claim | Source | Quote or element |
|---|---|---|
| Blind cycle counts in D365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/cycle-counting | "The system never shows the expected quantity to count. This design prevents intentional miscounts." |
| No two open/in-process/pending-review counts per location | same | "there can't be two Open, In process, or Pending review cycle counting work records for the same location" |
| Per-user deviation limits; 50 on hand, limit 10 → 40–60; rejected if not approved | same | "Maximum percentage limit or Maximum quantity limit ... The counted value is rejected if you don't approve the difference." |
| Reason code policies optional/mandatory by warehouse or item; mandatory blocks journal completion; codes can drive offset accounts | https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/reason-codes-for-counting-journals | "the counting journal can't be completed and closed until a reason code is provided"; "Should the reason codes drive financial offset account posting?" |
| SYSPRO recount prompt over bin variance %; eSignatures on confirmation | https://help.syspro.com/syspro-8-2024/topics/cycle-count/cycle-counts-ovr.htm | "You are prompted to recount if the discrepancy exceeds the percentage specified at the Cycle count variance % field" |
| SYSPRO confirmation status; confirm only when all lines accepted | https://help.syspro.com/syspro-8-2024/g_programs/inv/invpcd/invpcd.htm | "The Confirm cycle count option on the toolbar is only enabled when all lines in the listview have been accepted"; status Successful / Unsuccessful |
| Oracle +/- quantity % and +/- value tolerances; $10 item, −10%, $250; 88 vs 100 violates negative % only | https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26c/famml/how-cycle-count-approval-tolerances-are-calculated.html | Example table row "100 88 -12% -12 -$120 Negative Quantity Percentage" |
| JDE variance definition; filter by absolute value or percentage | https://docs.oracle.com/en/applications/jd-edwards/supply-chain-manufacturing/9.2/eoaim/reviewing-cycle-count-variances.html | "A variance is the difference between the on-hand quantity and the counted quantity." |

These describe how those products work. They are not Clickmasters integrations, partnerships or certifications.
**Fictional:** Ridgeway Industrial Supply, bins A-14-03/A-14-04, all quantities, times, costs and tolerances in the example; labelled in text, caption and image.
**Not used:** vendor accuracy results (EasyEcom customer figures), benchmark accuracy targets, shrinkage statistics.
**Company facts:** founded 2022, 1,000+ projects (owner-confirmed), stated as not inventory-specific.
