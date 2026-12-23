# 06 - Evidence: US legal, payroll-tax and accounting facts on sales commissions

Collected 22 Dec 2026. Primary sources only. Where a primary page was denied, it is marked
NOT VERIFIED and no secondary source has been substituted. Denied fetches were not retried.

Fetch method: curl (eCFR versioner API, point-in-time 2026-12-01; irs.gov HTML).

---

## 1. FLSA: commissions are part of the regular rate (29 CFR 778.117-778.122) - VERIFIED

### 778.117 Commission payments - general
URL: https://www.ecfr.gov/api/versioner/v1/full/2026-12-01/title-29.xml?part=778&section=778.117
(human page: https://www.ecfr.gov/current/title-29/chapter-V/subchapter-B/part-778/subpart-C/section-778.117)

> "Commissions (whether based on a percentage of total sales or of sales in excess of a specified amount, or on some other formula) are payments for hours worked and must be included in the regular rate. This is true regardless of whether the commission is the sole source of the employee's compensation or is paid in addition to a guaranteed salary or hourly rate, or on some other basis, and regardless of the method, frequency, or regularity of computing, allocating and paying the commission."

> "The fact that the commission is paid on a basis other than weekly, and that payment is delayed for a time past the employee's normal pay day or pay period, does not excuse the employer from including this payment in the employee's regular rate."

Safe to say: For FLSA non-exempt employees, commissions count toward the regular rate used for overtime, however and whenever they are calculated or paid.

### 778.118 Commission paid on a workweek basis
URL: https://www.ecfr.gov/api/versioner/v1/full/2026-12-01/title-29.xml?part=778&section=778.118

> "When the commission is paid on a weekly basis, it is added to the employee's other earnings for that workweek ... and the total is divided by the total number of hours worked in the workweek to obtain the employee's regular hourly rate for the particular workweek."

### 778.119 Deferred commission payments - general rules
URL: https://www.ecfr.gov/api/versioner/v1/full/2026-12-01/title-29.xml?part=778&section=778.119

> "If the calculation and payment of the commission cannot be completed until sometime after the regular pay day for the workweek, the employer may disregard the commission in computing the regular hourly rate until the amount of commission can be ascertained."

> "When the commission can be computed and paid, additional overtime compensation due by reason of the inclusion of the commission in the employee's regular rate must also be paid. To compute this additional overtime compensation, it is necessary, as a general rule, that the commission be apportioned back over the workweeks of the period during which it was earned."

Safe to say: A commission calculated after payday can be left out of overtime at first, but once it is known, extra overtime must be computed by spreading it back over the workweeks in which it was earned. A payout workflow for non-exempt reps must hand payroll the earning period and hours, not just an amount.

### 778.120 Deferred commissions not identifiable as earned in particular workweeks
URL: https://www.ecfr.gov/api/versioner/v1/full/2026-12-01/title-29.xml?part=778&section=778.120

> "If it is not possible or practicable to allocate the commission among the workweeks of the period in proportion to the amount of commission actually earned or reasonably presumed to be earned each week, some other reasonable and equitable method must be adopted."

Methods listed: "(a) Allocation of equal amounts to each week" and "(b) Allocation of equal amounts to each hour worked."

### 778.121 Delayed credits and debits
URL: https://www.ecfr.gov/api/versioner/v1/full/2026-12-01/title-29.xml?part=778&section=778.121

> "If there are delays in crediting sales or debiting returns or allowances which affect the computation of commissions, the amounts paid to the employee for the computation period will be accepted as the total commission earnings of the employee during such period ... even though there may be credits or debits resulting from work which actually occurred during a previous period."

Safe to say: The FLSA rules recognise that returns and allowances can be debited in a later commission period; the amount actually paid for that period is what counts for the overtime allocation. (This is not a statement that clawbacks are lawful under state law.)

### 778.122
URL: https://www.ecfr.gov/api/versioner/v1/full/2026-12-01/title-29.xml?part=778&section=778.122

> "Overtime pay for employees paid wholly or partly on a commission basis may be computed on an established basic rate, in lieu of the method described above. See § 778.400 and part 548 of this chapter."

---

## 2. FLSA deductions: 29 CFR 531.35 "free and clear" - VERIFIED; DOL fact sheets NOT VERIFIED

URL: https://www.ecfr.gov/api/versioner/v1/full/2026-12-01/title-29.xml?part=531&section=531.35

> "Whether in cash or in facilities, "wages" cannot be considered to have been paid by the employer and received by the employee unless they are paid finally and unconditionally or "free and clear.""

> "... there would be a violation of the Act in any workweek when the cost of such tools purchased by the employee cuts into the minimum or overtime wages required to be paid him under the Act."

Safe to say: Under the FLSA, wages must be paid "free and clear"; amounts recovered from an employee for the employer's benefit cannot cut into the minimum wage or overtime owed for a workweek. Do not claim more than this (e.g. do not say clawbacks are generally banned or generally allowed).

DOL WHD Fact Sheet #16 (https://www.dol.gov/agencies/whd/fact-sheets/16-flsa-deductions) and #23 (https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay): HTTP 403. NOT VERIFIED. Not used.

---

## 3. California Labor Code 2751 and 221 - NOT VERIFIED

- https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=LAB&sectionNum=2751. : HTTP 403
- https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=LAB&sectionNum=221. : HTTP 403
- Attempted alternative primary page https://www.dir.ca.gov/dlse/FAQ_Commissions.htm : HTTP 404 (URL does not exist).

Do not quote or paraphrase Labor Code 2751 or 221 in the article. At most: "some states, including California, have specific rules for written commission agreements; confirm with counsel" - and only if the article links the statute index, not a quoted provision. Recommended: omit state-specific claims.

---

## 4. New York Labor Law §191(1)(c) - NOT VERIFIED

- https://www.nysenate.gov/legislation/laws/LAB/191 : HTTP 403
- https://dol.ny.gov/commission-salespeople : HTTP 404 (URL does not exist)

Further guessed dol.ny.gov URLs were not attempted (fetch blocked by the session's permission layer). Do not quote §191 terms in the article.

---

## 5. IRS Publication 15 (Circular E), section 7 Supplemental Wages - VERIFIED (2027 edition)

URL: https://www.irs.gov/publications/p15
Note: the page currently served is "Publication 15 (2027), (Circular E), Employer's Tax Guide For use in 2027". The 22%/37% rates are stated as unchanged ("remains"), so they also describe 2026.

Definition (section 7):
> "Supplemental wages are wage payments to an employee that aren't regular wages. They include, but aren't limited to, bonuses, commissions, overtime pay ..., payments for accumulated sick leave, severance pay, awards, prizes, back pay, reported tips ..., retroactive pay increases, and payments for nondeductible moving expenses."

Rates (What's New):
> "Withholding on supplemental wages. The withholding rate on supplemental wages remains 22% (37% if supplemental wages paid to an employee during the calendar year exceed $1 million) because P.L. 119-21 permanently extended the individual tax rates enacted in P.L. 115-97."

Optional flat rate condition (section 7):
> "If you withheld income tax from an employee's regular wages in the current or immediately preceding calendar year, you can use one of the following methods for the supplemental wages. Withhold a flat 22% (no other percentage allowed)."

Mandatory rate over $1 million (section 7):
> "If a supplemental wage payment, together with other supplemental wage payments made to the employee during the calendar year, exceeds $1 million, the excess is subject to withholding at 37% (or the highest rate of income tax for the year). Withhold using the 37% rate without regard to the employee's Form W-4."

Safe to say: The IRS lists commissions as supplemental wages. Federal income tax withholding on them may use an optional flat 22% rate when conditions are met, with a mandatory 37% rate on supplemental wages above $1 million in a calendar year. The commission system should tell payroll which amounts are supplemental (and whether paid with or separately from regular wages); payroll applies the withholding method.

---

## 6. FASB ASC 340-40 (incremental costs of obtaining a contract) - NOT VERIFIED

- https://www.fasb.org/page/getarchivedpdf?pdf=ASU%202014-09_Section%20A.pdf : HTTP 403.
- A second fasb.org URL was blocked by the session permission layer and not fetched. The FASB codification (asc.fasb.org) requires login.

Paragraphs 340-40-25-1, 25-2 and 25-4 could not be quoted from a primary source. Do not state ASC 340-40 treatment (capitalisation, amortisation, one-year practical expedient) in the article, or state only that "accounting treatment of commission costs is governed by applicable standards; confirm with your accountant" without citing paragraphs.

## Update 22 Dec 2026: retry approved by the owner

**FASB ASC 340-40 is now verified.** Source: https://storage.fasb.org/ASU%202014-09_Section%20A.pdf (HTTP 200, 1.27 MB; ASU No. 2014-09, May 2014; text extracted with pdftotext).
- 340-40-25-1: "An entity shall recognize as an asset the incremental costs of obtaining a contract with a customer if the entity expects to recover those costs."
- 340-40-25-2: "...costs that an entity incurs to obtain a contract with a customer that it would not have incurred if the contract had not been obtained (for example, a sales commission)."
- 340-40-25-4: "As a practical expedient, an entity may recognize the incremental costs of obtaining a contract as an expense when incurred if the amortization period of the asset that the entity otherwise would have recognized is one year or less."
- 340-40-55-3 (example): commissions to sales employees ($10,000) are recognized as an asset. Discretionary annual bonuses to sales supervisors are not, "because the bonuses are not incremental to obtaining a contract."
- **Caveat:** this is the text as issued in ASU 2014-09. Later ASUs may have amended the codification; the article tells readers to confirm with their accountant.

**Still unverified:**
- https://dol.ny.gov/commission-salespeople returned 404.
- leginfo.legislature.ca.gov (Labor Code 2751) returned 403.
- https://www.nysenate.gov/legislation/laws/LAB/191 returned 403.

State law stays generic in the article.

## Update 23 Dec 2026: state law

**New York Labor Law 191(1)(c) is now verified.** Source: https://www.nysenate.gov/legislation/laws/LAB/191 (HTTP 200; the page says "most recent revision (from 2014-09-22)").
- "The agreed terms of employment shall be reduced to writing, signed by both the employer and the commission salesperson, kept on file by the employer for a period not less than three years..."
- "Such writing shall include a description of how wages, salary, drawing account, commissions and all other monies earned and payable shall be calculated." and "Where the writing provides for a recoverable draw, the frequency of reconciliation shall be included."
- The writing must also cover payment "in the case of termination of employment by either party."
- Commissions are paid "not less frequently than once in each month and not later than the last day of the month following the month in which they are earned", with an exception when monthly pay is substantial.
- The article cites this in Stage 8 and lists it in the sources.

**California Labor Code 2751: final decision, not cited.** leginfo.legislature.ca.gov and law.justia.com return 403. Only FindLaw, an unofficial mirror, could be read (written contract, method of computing and paying commissions, signed copy and receipt). It is not a primary source, so the article does not cite California specifically.
