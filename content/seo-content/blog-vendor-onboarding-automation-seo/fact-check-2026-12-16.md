# Fact check: /blog/vendor-onboarding-automation (16 Dec 2026)

Article checked: `content/blog/vendor-onboarding-automation.ts`, the version on disk at 2026-12-16 12:15 (+05:00). The file changed while this check was running (sentences were split into shorter ones). Every "old text" below is copied from that later version. If the file changes again, match on the quoted wording rather than on line numbers.

Method: every external URL in the article was fetched live on 16 Dec 2026. For the four PDFs (NIST CSWP 29, GAO-25-107721, OFAC Framework, UC Berkeley COI guide), the official file was downloaded and its text extracted with pypdf, and quotes were checked against that text. All sites loaded and none refused a fetch, so nothing below relies only on the evidence files. Quotes were compared word for word.

## Claims table

| # | Claim in article | Source | Verdict | Note |
|---|---|---|---|---|
| 1 | Oracle Fusion: a supplier created after registration approval needs a separate spend authorization approval before transactions; until approved “the supplier’s business relationship is maintained as None.” | Oracle 26A supplier-creation page | OK | The quote is verbatim. Oracle starts the extra approval only "If the newly created supplier has a business relationship of spend authorized". The article's wording is still true, because a prospective supplier cannot transact either. Optional tightening in S10. |
| 2 | NCSC warns against forcing all suppliers to meet “the same set of security requirements when it may not be proportionate or justified to do so.” | NCSC supply chain principle II | OK | The quote is verbatim. The source says "force all your suppliers to deliver"; "meet" is outside the quotation marks, so that paraphrase is acceptable. |
| 3 | NIST CSF 2.0 lists, "as voluntary outcomes", “suppliers are known and prioritized by criticality” and that due diligence is done before formal supplier relationships begin | NIST CSWP 29, GV.SC-04, GV.SC-06 | fix (should) | The quote is verbatim (lowercase "s" mid-sentence). CSF 2.0 says it "may be adopted voluntarily and through governmental policies and mandates", so "voluntary outcomes" slightly overstates it. The article does not call the CSF mandatory. See S1. |
| 4 | IRS: Form W-9 is the form a payee uses to provide its correct TIN to a payer who must file an information return | IRS About Form W-9 | OK | Accurate paraphrase of "Use Form W-9 to provide your correct Taxpayer Identification Number (TIN) to the person who is required to file an information return". |
| 5 | If a payee does not provide a correct TIN, the payer may have to withhold at 24 percent | IRS Backup withholding | OK | Source: "the current rate of 24 percent"; trigger "failed to provide a correct taxpayer identification number (TIN) to the payer". "May have to" is properly hedged. |
| 6 | "Foreign entities use Form W-8BEN-E instead." | IRS About Form W-8 BEN-E | fix (should) | Source: "used by foreign entities to document their status for purposes of chapter 3 and chapter 4". Foreign individuals use W-8BEN, and some entities use other W-8 forms, so "use ... instead" reads as universal. See S2. |
| 7 | IRS TIN Matching is offered to payers that file information returns and checks a name and TIN combination | IRS TIN Matching | OK | "TIN Matching is only for payers and their authorized agents that submit information returns"; "Validate TIN and name combinations". The article states plainly that a match does not show legitimacy. |
| 8 | EU VIES reports whether an EU VAT number is valid | Your Europe VIES page | OK | The page describes "valid" and "invalid" results. It is not presented as proof of identity. The source label "name and address not supplied" matches the page. |
| 9 | Certificate header quote: “This certificate is issued as a matter of information only and confers no rights upon the certificate holder.” | UC Berkeley COI guidelines PDF (Oct 2016) | OK (wording fix advised) | Verbatim, but the source is ALL CAPS and the article uses sentence case (acceptable, noted). The guide does not call this the "standard" header or name ACORD, so "standard" is the writer's description. See S3. |
| 10 | OFAC: U.S. persons are generally prohibited from dealing with people and entities on the SDN List | OFAC FAQ 91 | OK | "Additionally, U.S. persons are generally prohibited from dealing with the individuals and entities on the SDN List." "Generally" is kept. |
| 11 | OFAC's "free" Sanctions List Search returns possible matches using approximate string matching | OFAC Sanctions List Search | unverifiable ("free") / OK (rest) | The page says "uses approximate string matching to identify possible matches". It says nothing about cost. The tool is a free public site, but the cited page does not say so. See S4. |
| 12 | OFAC warns that using it “is not a substitute for undertaking appropriate due diligence.” | OFAC Sanctions List Search | OK | The source has "use of Sanctions List Search is not a substitute for undertaking appropriate due diligence." The quoted part is verbatim. |
| 13 | OFAC framework encourages a risk-based program that considers the supply chain | OFAC Framework PDF (2019) | OK | "strongly encourages ... to employ a risk-based approach"; the risk assessment may cover "(i) customers, supply chain, intermediaries, and counter-parties". It is presented as encouragement, not as law. |
| 14 | GAO describes segregation of duties as dividing key duties “so that no one individual controls all key aspects of a transaction or event.” It also notes that this cannot prevent collusion. | GAO-25-107721, Table 1 and para 10.22 | OK quote; fix (should) for paraphrase | The quote is verbatim. GAO actually says segregation of duties mitigates management override risk "but cannot absolutely prevent it because of the risk of collusion". The standard is written for federal entities; the article does not say it binds private companies, but saying so explicitly is safer. See S5. |
| 15 | BC: when the same user is both requester and approver, “their requests are always approved automatically.” | BC Set up approval users | OK | Verbatim apart from a case change at the start of the quote ("Their" in the source). The source adds the context "in a workflow user group". |
| 16 | Azure retry guidance warns that retrying a non-idempotent operation can run it more than once | Azure Retry pattern | OK | "Otherwise, retries could cause the operation to be executed more than once, with unintended side effects." It also says to log failures. |
| 17 | BC Blocked field: “Payment” stops new payments and “All” stops all transactions | BC Block vendors | OK | "New payments can't be created" / "No transactions are allowed". Microsoft's example reason is insolvency. The article correctly presents create-blocked as a design option ("ERPs handle this differently"). |
| 18 | BC ships a Vendor Approval Workflow template | BC workflow templates | OK | "Business Central provides workflow templates"; the "Vendor Approval Workflow" template is named. The article does not say it is on by default. |
| 19 | D365 SCM vendor onboarding routes each vendor request for approval; “when the vendor request is approved, a vendor record is created.” | D365 SCM Onboard vendors | OK | Verbatim apart from a case change ("When" in the source). The page also requires the number sequence to be set to *Auto*; the article's "depends on your product and configuration" covers this. |
| 20 | Microsoft training puts desktop automation after connectors and APIs: “If an API isn’t available, then Power Automate for desktop flows are available.” | MS Learn training, RPA introduction | OK | Verbatim. The article correctly calls it "training". |
| 21 | Dataverse shows “possible duplicate records” and lets the user decide | Dataverse detect duplicates | OK (precision fix advised) | "The Matched records section shows the possible duplicate records"; the user can "Ignore and save" or merge. This only happens when duplicate detection rules are set up. See S6. |
| 22 | BC: “Merging records can’t be undone.” | BC Merge duplicates | OK | Verbatim. |
| 23 | FBI IC3 advises “verify all payment changes and transactions in person or via a known telephone number.” | IC3 PSA I-040620-PSA (6 Apr 2020) | OK | Verbatim apart from a case change ("Verify" in the source). No loss figure from the PSA title is used. |
| 24 | NCSC board toolkit case study: bank details for new and updated suppliers should be verified by a phone call | NCSC Board Toolkit | OK | Source: "Bank detail for new and updated suppliers to be verified by a phone call" (a charity case study, "Lessons learned"). It is unquoted and correctly framed as a case-study lesson. |
| 25 | “Known” means a number you already hold from before the request, never one supplied in it. | (writer's guidance) | fix (should) | IC3 does not define "known". As written, the sentence reads like IC3's definition. See S7. |
| 26 | D365 Finance vendor bank account approval workflow: a new bank account “isn’t available for use until an approver approves it.” The feature must be turned on, and an import setting can let data bypass it. | D365 Finance vendor bank account workflow | OK (precision fix advised) | The quote is verbatim, and the feature-management prerequisite is confirmed. The bypass is "Data entity behavior (update) > Allow changes without approval", which covers imported updates. Separately, "Bank account approval (create) = No" lets new accounts skip approval. See S8. |
| 27 | BC change log and field monitoring can record and alert on changes to fields you choose | BC Auditing changes | OK | "You specify each table and field..."; field monitoring sends "an email when someone changes a value". |
| 28 | UK Confirmation of Payee compares the account name with the name given; Pay.UK says it “does not automatically guarantee that a fraudulent payment will be detected.” | Pay.UK CoP FAQs | OK | The page says the PSP checks "the name, sort code, account number". The quote is verbatim. |
| 29 | A US EIN has nine digits | (general fact) | OK | Correct. No source is cited, and none is needed. |
| 30 | Sources list includes IRS W-9 requester instructions (backup withholding, requester liability) | IRS iw9 | OK | Confirmed: "If you don’t collect backup withholding from affected payees as required, you may become liable for any uncollected amount." This source is listed but not linked in the body. That is acceptable. |

### Overstatement checks (brief item 2)
- TIN match: explicitly "does not show the business is legitimate". OK.
- Sanctions search: "never an automatic rejection or clearance". OK.
- Certificate of insurance: "not proof of rights"; "your policy may need more than the certificate". OK.
- VIES: presented only as a validity check. OK.
- OCR/AI extraction: "reading a document correctly is not proof that the document is genuine". OK. S9 softens one absolute sentence.
- ERP features: each is named per product, with configuration caveats (D365 bank workflow "must be turned on"; "depends on your product and configuration"). OK. S6 and S8 add precision.
- NIST CSF: not called mandatory. S1 fixes "voluntary outcomes".
- GAO: not called binding on private companies. S5 makes the federal scope explicit.

### Internal consistency (brief item 3)
- Tier table vs approval matrix: Low, High and Critical match. Medium lists "signed terms" in the tier table, but the matrix's "Required reviews" omits terms (see S11).
- Matrix vs example: the example is Medium tier, with procurement and budget owner approving. This matches. The example's documents (W-9, bank letter, insurance, license) match the Medium tier, apart from signed terms not being mentioned (acceptable in a walk-through).
- 12 steps vs figure: the figure shows six gates; the list has 12 steps. The order is consistent: the duplicate check sits beside gate 1, before classification, which matches steps 3 and 4. Approval comes before exception resolution and record creation, which matches steps 9 to 11. The figure groups steps 1–2, 5–6, 8–10 and 11–12, but the text does not say so (see S12).
- Example vs 12 steps: example step 9 says "with payments blocked", while step 11 says "blocked from use" and the key takeaway says "Create the ERP record blocked". In BC terms, "Payment" blocking still allows purchase orders. See S13. The key takeaway also prescribes blocked creation only, while the body allows "only after the approval gates, or create it blocked" (S14).
- Example is clearly labeled invented: yes ("an invented scenario", "not a Clickmasters client project", "no measured results"). OK.
- Invented statistics: none. The only figure is 24 percent (IRS). No loss statistics. OK.
- US spelling: checked for licence, organisation, behaviour, programme, judgement, cheque, -ise/-isation forms. None found ("Centre" appears only in the UK agency's proper name). "Adviser" is acceptable US usage. OK.
- CTA: "30-minute call with no obligation", "map one workflow with you", "straight answer", "proposal only if it is a fit". Within the allowed promises. The link text "free automation audit" is the page's name; it is not an added promise. OK.

### Legal/tax wording (brief item 4)
No sentence reads as legal or tax advice. "Your tax adviser, not the workflow, should decide which form applies" and "generally prohibited" are correctly hedged. The only near-blanket statement is "Foreign entities use Form W-8BEN-E instead" (S2).

## MUST FIX

None. Every quotation matches the live source word for word, apart from acceptable case changes: #9 (all caps to sentence case), #15, #19 and #23 (first letter of the quote). No factual errors were found.

## SHOULD FIX

1. **NIST "voluntary outcomes"** (CSF can also be adopted through government mandates)
   - Old: `NIST’s Cybersecurity Framework 2.0 lists, as voluntary outcomes, that [`
   - New: `NIST’s Cybersecurity Framework 2.0, which most private organizations adopt voluntarily, lists among its outcomes that [`

2. **W-8BEN-E presented as the universal foreign form**
   - Old: `'). Foreign entities use [Form W-8BEN-E](' +`
   - New: `'). Foreign entities generally use [Form W-8BEN-E](' +`
   - and in the same block, old: `') instead. Your tax adviser, not the workflow, should decide which form applies to which supplier.',`
   - New: `') or another W-8 form instead. Your tax adviser, not the workflow, should decide which form applies to which supplier.',`

3. **"standard" certificate header** (the UC Berkeley guide does not use that word or name ACORD)
   - Old: `The standard certificate of insurance header shown in [UC Berkeley’s supplier guidance](`
   - New: `The sample certificate of insurance header shown in [UC Berkeley’s supplier guidance](`

4. **"free" is not stated on the cited OFAC page**
   - Old: `') from dealing with people and entities on its SDN List. Its free [Sanctions List Search](' +`
   - New: `') from dealing with people and entities on its SDN List. Its [Sanctions List Search](' +`

5. **GAO collusion paraphrase and federal scope**
   - Old: `') as dividing key duties “so that no one individual controls all key aspects of a transaction or event.” It also notes that this cannot prevent collusion.`
   - New: `') as dividing key duties “so that no one individual controls all key aspects of a transaction or event.” The standard is written for federal agencies, but it is widely used as a reference, and it notes that collusion between employees can still defeat segregation of duties.`

6. **Dataverse duplicate detection depends on configured rules**
   - Old: `Microsoft Dataverse, for example, shows [“possible duplicate records”](' +`
   - New: `Microsoft Dataverse, for example, when duplicate detection rules are set up, shows [“possible duplicate records”](' +`

7. **"Known" reads as IC3's own definition**
   - Old: `“Known” means a number you already hold from before the request, never one supplied in it.`
   - New: `In practice, treat “known” as a number you already held before the request, never one supplied in it.`

8. **D365 bypass precision**
   - Old: `The feature must be turned on, though, and an import setting can let data bypass it.`
   - New: `The feature must be turned on, though, and its settings can let new accounts or imported updates bypass approval.`

9. **Absolute OCR claim**
   - Old: `OCR will read a forged bank letter as accurately as a real one.`
   - New: `OCR can read a forged bank letter as accurately as a real one.`

10. **Oracle condition (optional)**
    - Old: `In Oracle Fusion Procurement, a supplier created after registration approval needs a separate spend authorization approval before it can be used for transactions.`
    - New: `In Oracle Fusion Procurement, a supplier registered as spend authorized goes through a separate spend authorization approval after it is created, before it can be used for transactions.`

11. **Matrix vs tier table (Medium signed terms)**
    - Old: `['Medium', 'Plus insurance and licenses', 'Procurement and budget owner', 'Yes, but not for missing insurance before on-site work'],`
    - New: `['Medium', 'Plus insurance, licenses and signed terms', 'Procurement and budget owner', 'Yes, but not for missing insurance before on-site work'],`

12. **Figure (six gates) vs list (12 steps)**
    - Old: `text: 'These are the vendor onboarding process steps in order. Each one has a condition that must be true before the supplier moves on.',`
    - New: `text: 'The figure groups the workflow into six gates. The list below breaks those gates into the 12 vendor onboarding process steps, in order. Each one has a condition that must be true before the supplier moves on.',`

13. **Example step 9 vs step 11 ("blocked from use")**
    - Old: `'The approved data is written to the ERP with payments blocked; the write is read back and checked'`
    - New: `'The approved data is written to the ERP with the record blocked; the write is read back and checked'`

14. **Key takeaway vs body (create after approval OR create blocked)**
    - Old: `'Approval authority comes from your written policy. Create the ERP record blocked and release it last.',`
    - New: `'Approval authority comes from your written policy. Create the ERP record only after approval, or create it blocked, and release it last.',`

15. **Duplicate records "cause"**
    - Old: `text: 'Duplicate vendor records cause duplicate payments, split spend reporting and confusion about which bank details are current.`
    - New: `text: 'Duplicate vendor records can cause duplicate payments, split spend reporting and confusion about which bank details are current.`
