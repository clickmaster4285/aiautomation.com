# Evidence: every external fact in the article

All checked 28 Dec 2026 on the page itself.

| Claim in article | Source | Quote or element |
|---|---|---|
| 820 can make a payment, send a remittance advice, or both; remittance advice identifies detail for cash application; can go payer to payee, via a financial institution or third party | https://x12.org/products/transaction-sets | "a remittance advice identifying the detail needed to perform cash application to the payee's accounts receivable system. The remittance advice can go directly from payer to payee, through a financial institution, or through a third party agent" |
| 835 is from a health insurer to a provider with an EOB | same | "send an Explanation of Benefits (EOB) remittance advice ... only from a health insurer to a health care provider" |
| 820 segment structure | https://www.stedi.com/edi/x12/transaction-set/820 | BPR, TRN, CUR, REF, DTM, N1, ENT, RMR, ADX, IT1, SAC |
| BPR carries total payment amount | https://www.stedi.com/edi/x12/segment/BPR | "total payment amount"; BPR02 |
| RMR specifies open items for cash application; amount paid and invoice amount separate; partners agree content in advance | https://www.stedi.com/edi/x12/segment/RMR | "To specify the accounts receivable open item(s) to be included in the cash application"; RMR04 amount paid, RMR05 invoice amount; "Parties using this segment should agree on the content of RMR01 and RMR02" |
| ADX carries signed adjustment and reason code for cash application incl. debit/credit memos | https://www.stedi.com/edi/x12/segment/ADX | "To convey accounts-payable adjustment information for the purpose of cash application, including payer-generated debit/credit memos" |
| Document AI field confidence; low-confidence review before open item matching; best on semi-structured/structured | SAP Learning (URL in article sources) | "accompanied by a confidence score for each field"; "Low-confidence extractions require human review before the data is used for open item matching"; "Performance is highest for semi-structured or structured remittance advice formats" |

**Deliberately omitted:** Nacha CTX addenda limits and CCD+ details (Nacha and FRB pages returned 403/404; no primary source reached). Vendor STP and FTE figures.
**Fictional:** Lakeshore Supply, Brightmart Stores, Brightmart Shared Services and every figure in the example. Labelled in text, caption and image.
**Company facts:** founded 2022, 1,000+ projects (owner-confirmed), stated as not remittance-specific.
