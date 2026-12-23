# 06 Evidence: freight invoice audit automation

All sources read on 2026-12-23. Status is the HTTP status seen on that date (curl, IPv4, browser user agent) unless noted. Quotes are exact text from the page. Where a quote is split into parts, the parts appear in the same order as on the page. No secondary blogs are used as evidence.

---

## 1. 49 U.S.C. § 13710, Miscellaneous provisions (billing disputes, 180-day rule)

- URL: https://www.law.cornell.edu/uscode/text/49/13710
- Status: 200
- Supports: the 180-day windows for carriers to bill more and for shippers to contest bills; the shipper's right to request the rate basis.
- Exact quotes:
  - (a)(1): "A motor carrier of property (other than a motor carrier providing transportation in noncontiguous domestic trade)" ... "shall provide to the shipper, on request of the shipper, a written or electronic copy of the rate, classification," "rules, and practices, upon which any rate applicable to its shipment or agreed to between the shipper and carrier is based."
  - (a)(3)(A) Initiated by motor carriers: "A carrier must issue any bill for charges in addition to those originally billed within 180 days" "of the receipt of the original bill in order to have the right to collect such charges."
  - (a)(3)(B) Initiated by shippers: "If a shipper seeks to contest the charges originally billed or additional charges subsequently billed," "the shipper may request that the Board determine whether the charges billed must be paid." "A shipper must contest the original bill or subsequent bill within 180 days of receipt of the bill" "in order to have the right to contest such charges."
- Scope and caveats:
  - It applies to motor carriers of property. (a)(3)(A) excludes household goods carriers and noncontiguous domestic trade. (a)(1) excludes noncontiguous domestic trade.
  - The section itself does not mention § 14101(b). Contract carriage can be taken outside these rights only through the express written waiver in § 14101(b) (see section 3). Whether a given contract waives them depends on its wording.
  - The 180-day clock runs from "receipt of the bill". It is a statutory right to contest, not a payment term.
  - Article wording: "Federal law (49 U.S.C. § 13710) generally gives shippers 180 days from receipt of a motor carrier's bill to contest it, unless a contract has waived that right." Add a line that this is not legal advice.

## 2. 49 U.S.C. § 14705, Limitation on actions by and against carriers

- URL: https://www.law.cornell.edu/uscode/text/49/14705
- Status: 200
- Supports: the 18-month limit for civil actions to recover overcharges; when a claim accrues.
- Exact quotes:
  - Heading: "Limitation on actions by and against carriers"
  - (a): a carrier "must begin a civil action to recover charges for transportation or service" "within 18 months after the claim accrues."
  - (b) Overcharges: "A person must begin a civil action to recover overcharges within 18 months after the claim accrues." "If the claim is against a carrier providing transportation subject to jurisdiction under chapter 135" "and an election to file a complaint with the Board or Secretary, as applicable, is made under section 14704(c)(1)," "the complaint must be filed within 3 years after the claim accrues."
  - (g) Accrual Date: "A claim related to a shipment of property accrues under this section on delivery or tender of delivery by the carrier."
- Scope and caveats:
  - These are limits for court actions or complaints. They are not deadlines for filing a claim with the carrier.
  - § 14705 does not define "overcharge". The related liability in § 14704(b) is tied to tariff rates (see section 4a). For contract freight, the statutory "overcharge" concept may not map directly onto contract-rate disputes.
  - The article may say an 18-month limitation generally applies to civil actions to recover overcharges. It should not present this as a universal deadline for all freight billing disputes.

## 3. 49 U.S.C. § 14101(b), Contracts with shippers (waiver of rights)

- URL: https://www.law.cornell.edu/uscode/text/49/14101
- Status: 200
- Supports: carrier-shipper contracts can expressly waive rights and remedies under Part B, which includes §§ 13710 and 14705.
- Exact quotes:
  - A carrier subject to chapter 135 jurisdiction "may enter into a contract with a shipper, other than for the movement of household goods"
  - If the parties in writing "expressly waive any or all rights and remedies under this part for the transportation covered by the contract," ...
  - "The parties may not waive the provisions governing registration, insurance, or safety fitness."
- Caveats: whether the 180-day and 18-month rules apply to a contracted lane depends on the transportation contract. The article should tell readers to check their carrier agreements.

## 4. 49 CFR Part 370 and 49 CFR Part 378

### 4a. Context: 49 U.S.C. § 14704(b) and § 13702(a)
- URLs: https://www.law.cornell.edu/uscode/text/49/14704 (200); https://www.law.cornell.edu/uscode/text/49/13702 (200)
- § 14704(b): "A carrier providing transportation or service subject to jurisdiction under chapter 135" "is liable to a person for amounts charged that exceed the applicable rate" "for transportation or service contained in a tariff in effect under section 13702."
- § 13702(a): carriers may provide transportation "(1) in noncontiguous domestic trade, except with regard to bulk cargo, forest products," "recycled metal scrap, waste paper, and paper waste; or" "(2) for movement of household goods;" "only if the rate for such transportation or service is contained in a tariff that is in effect under this section."
- Caveat: required tariffs now cover only noncontiguous domestic trade and household goods. The statutory "overcharge" definition is narrow. Most general LTL and truckload pricing is set by contracts, rules tariffs and pricing agreements. The article should use "overcharge" in its plain business sense and should not suggest that every contract-rate variance is a statutory overcharge.

### 4b. 49 CFR Part 370 (loss and damage only)
- URL: https://www.law.cornell.edu/cfr/text/49/370.1
- Status: 200
- Note: eCFR (https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-370) returned 302 to unblock.federalregister.gov (a bot block) and was not read. No facts were taken from eCFR.
- Exact quotes (§ 370.1): "The regulations set forth in this part shall govern the processing of claims for loss, damage, injury, or delay" ... "transported or accepted for transportation, in interstate or foreign commerce, by each motor carrier"
- Conclusion: Part 370 covers loss, damage, injury or delay claims only. It does NOT cover overcharge claims. Do not cite Part 370 for billing disputes.

### 4c. 49 CFR Part 378, Procedures governing the processing, investigation, and disposition of overcharge, duplicate payment, or overcollection claims (EXISTS)
- URLs (all 200): https://www.law.cornell.edu/cfr/text/49/part-378 ; /378.1 ; /378.2 ; /378.3 ; /378.4 ; /378.7 ; /378.8
- eCFR part-378 URL returned 302 to the bot-block page and was not read.
- Sections listed: 378.1 Applicability; 378.2 Definitions; 378.3 Filing and processing claims; 378.4 Documentation of claims; 378.5 Investigation of claims; 378.6 Claim records; 378.7 Acknowledgment of claims; 378.8 Disposition of claims; 378.9 Disposition of unidentified payments, overcharges, duplicate payments, and overcollections not supported by claims.
- Exact quotes:
  - § 378.1: "The regulations set forth in this part govern the processing of claims for overcharge, duplicate payment, or overcollection" "for the transportation of property in interstate or foreign commerce by motor carriers" "and household goods freight forwarders subject to 49 U.S.C. subtitle IV, part B."
  - § 378.2(b): "Overcharge means an overcharge as defined in 49 U.S.C. 14704(b)." "It also includes duplicate payments as defined in paragraph (c) of this section" "and overcollections as defined in paragraph (d) of this section" "when a dispute exists between the parties concerning such charges."
  - § 378.2(c): "Duplicate payment means two or more payments for transporting the same shipment." "Where one or more payment is not in the exact amount of the applicable tariff rates and charges," "refunds shall be made on the basis of the excess amount over the applicable tariff rates and charges."
  - § 378.2(d): "Overcollection means the receipt by a household goods carrier of a payment in excess of" ... (overcollection applies to household goods only).
  - § 378.2(f): "Claimant means any shipper or receiver, or its authorized agent," "filing a request with a carrier for the refund of an overcharge, duplicate payment, or overcollection."
  - § 378.3: claims "shall not be paid unless filed in writing with the carrier that collected the transportation charges." A claim filed with another participating carrier must be forwarded "within 15 days after receipt of the claim."
  - § 378.4(b): "Claims for overcharge shall be accompanied by the freight bill." § 378.4(a) requires enough information to investigate, plus the claimant's name, its file number if any, and the refund amount sought if known (paraphrase).
  - § 378.7: the carrier must acknowledge a claim "within 30 days after the date of receipt," unless it has already paid or declined it in writing within that period.
  - § 378.8: the processing carrier must "pay, decline to pay, or settle each written claim within 60 days after its receipt by that carrier." A written extension can be agreed for extenuating circumstances.
- Caveats: § 378.3 sets no filing deadline. The definitions rest on tariff rates, so the same caveat as 4a applies. The article can safely say there is a federal regulation for processing motor carrier overcharge and duplicate-payment claims: written claim, freight bill attached, 30-day acknowledgment, 60-day disposition.

## 5. US EIA Gasoline and Diesel Fuel Update (fuel surcharge index)

- URLs: https://www.eia.gov/petroleum/gasdiesel/ and https://www.eia.gov/petroleum/gasdiesel/schedule.php
- Status: curl returned 403 to the scripted check. WebFetch read both pages in full on the same date. Treat them as read via WebFetch.
- Supports: EIA publishes a weekly US on-highway diesel average. The price is collected for Monday and released on Tuesday.
- Exact quotes:
  - Main page: prices "include all taxes." "Diesel Fuel Release Date: December 22, 2026 Next Release Date: December 29, 2026." (Shows US on-highway diesel at $4.786/gal for 12/21/26.)
  - Schedule page: "The prices are published around 10:00 a.m. Tuesday eastern time, except on government holidays," "when the data are released on Wednesday (but still represent Monday's price)."
- Caveats: the brief said prices are published on Monday. That is wrong. The price is Monday's, published Tuesday, or Wednesday after a government holiday. Do not quote the $4.786 figure as current. Whether a carrier's surcharge table uses EIA, and which region or lag, is carrier-specific. XPO's rules tariff names a separate fuel surcharge publication, "CNWY 190", but its index was not read.

## 6. X12 transaction sets 210 and 214

- URLs: https://x12.org/node/4210 (200); https://x12.org/node/4214 (200)
- Exact quotes (210): title "Motor Carrier Freight Details and Invoice". "The transaction set can be used to provide detail information for charges for services rendered by a motor carrier." "It is used both as a motor carrier invoice to request payment or as details pertaining to motor freight shipment(s) charges."
- Exact quotes (214): title "Transportation Carrier Shipment Status Message". "This transaction set can be used by a transportation carrier to provide shippers, consignees, and their agents" "with the status of shipments in terms of dates, times, locations, route, identifying numbers, and conveyance."
- Caveats: the segment-level specification was not read. Do not describe specific segments or elements. Not every carrier sends EDI 210s or 214s. Many invoice by PDF, portal or email.

## 7. Carrier accessorial definitions

### 7a. XPO Logistics Freight, Inc. Rules Tariff CNWY 199-AK.2, effective May 18, 2026 (read in full via PDF text extraction)
- URL: https://www.xpo.com/cdn/download_files/s1/p2831/CNWY_199-AK.2_Eff._05.18.2026.pdf
- Status: 200 (934,948 bytes)
- Caveat: these are one carrier's rules. Other carriers' definitions, triggers and amounts differ, and contract pricing can override them. Item numbers in the body differ from the table of contents. The body numbers are cited below. Dollar amounts are as published for this issue only. Do not repeat them in the article as typical.
- Exact quotes:
  - Overcharge claims (Item 23): "Claims for overcharge, duplicate payment, or overcollection shall be accompanied by sufficient information" "to allow Carriers to conduct an investigation and pay or decline the claim." Supporting information may include "(a) The rate, classification, or commodity description or weight claimed to have been applicable," "(b) Complete tariff authority for the rate, classification, or commodity description claimed," "(c) Freight bill payment information,". Item 23(5): "Debtor must contest the original bill" "within 180 days of the date of the original bill in order to have the right to contest such charges. Debtor shall" "not have the right to withhold or offset the payment of charges for any reason". (The tariff counts from the "date of the original bill". The statute counts from "receipt".)
  - Late payment: "An invoice dispute is insufficient grounds for debtor to withhold payment of any" "other valid invoices."
  - Inspection (Item 26): "All shipments handled by Carrier are subject to inspection by Carrier or governmental". Incomplete commodity descriptions mean shipments "will initially be billed/rated using class 150 and the shipment may be subject to inspection." "An inspection that results in a correction to the Bill of" "Lading including (1) density of the shipment, (2) the actual or released value of items as defined in the NMFC, (3)" "lineal foot, (4) cubic capacity, or (5) classification" triggers "a $47.85 correction fee" "plus all applicable freight, fuel surcharge, and accessorial charges will be modified accordingly" when "the linehaul portion of the charges increase by $1.00 or more".
  - Invoicing (Item 27): "Carrier shall reference its 9-digit shipping number, referred to as a PRO number on each invoice."
  - Detention with power (Item 211): "When the time" "required completing pickup and/or delivery takes longer than the standard free time, extra charges will apply." Free time per vehicle stop by actual weight: under 1,000 lb, 15 min; 1,000 to 4,999 lb, 30 min; 5,000 to 9,999 lb, 40 min; 10,000 lb or more, 60 min.
  - Inside pickup or delivery (Item 216): "the Carrier may move shipments or portions of shipments from or to positions beyond the immediately" "adjacent loading or unloading positions". "If the service is" "not performed, the charge will be cancelled."
  - Liftgate (Item 218): "Where Carrier is required or requested to use or employ its mechanical or hydraulic lifting, or any lifting or lowering" "devices ("Loading/Unloading Equipment"), this charge applies." Need "is subject" "to the reasonable discretion of Carrier."
  - Residential and limited access (Item 224): "What constitutes Residential or" "Limited Access is determined by Carrier in its reasonable discretion." "Failure to make advance arrangements or properly" "complete the bill of lading by the shipper or consignor does not, however, prohibit a fee for residential or limited" "access pickups or deliveries." "If a pickup or delivery address would meet the definition for more than one of CNWY 199 - Items 201, 202, 219, 224," "and 226, the Carrier will only apply a single charge per address, per shipment."
  - Redelivery (Item 229): "When a shipment is tendered for delivery and, through no fault of the Carrier, such delivery cannot be accomplished," "additional tenders and final delivery will be subject to the following provisions".
  - Reweigh (Item 239): "In the event Carrier reweighs the shipment and the difference in weight is an increase of 25 pounds or" "greater than the weight stated on the bill of lading, a reweigh fee of $47.85 applies plus all applicable" "freight, fuel surcharge, and accessorial charges will be modified accordingly."
- Article use: each accessorial has a trigger condition, such as a requested service, a delay beyond free time, or an inspection or reweigh result. An audit can check the invoice against the bill of lading, the delivery record and the contract. A single-charge rule for overlapping location fees, as in XPO Item 224, is a concrete check to cite as one carrier's rule.

### 7b. Old Dominion Rules Tariff 100-Q
- URL: https://www.odfl.com/content/dam/odfl/us/en/documents/rates-and-tariffs/Complete%20ODFL%20100-Q%20Tariff.pdf
- Status: 403 (curl and WebFetch). NOT read. No facts taken.

### 7c. UPS service terms and help pages
- https://assets.ups.com/.../terms-carriage-us-en.pdf returned 200 but only a 30-byte bot token, not the document. NOT read.
- https://www.ups.com/us/en/support/shipping-support/shipping-dimensions-weight/avoid-additional-shipping-fees: access denied. NOT read.
- https://www.ups.com/assets/resources/webcontent/en_US/Accessorial_Preview.pdf: 200 and read. It is only a 2024 rate-change preview, effective December 23, 2024, that lists charge names (for example "Additional Handling", "Address Correction (Maximum per Shipment)", "Residential Surcharge") with prices. It has no definitions. It shows only that these charge names exist as UPS accessorials. Do not use its prices.
- No UPS definitions are verified. Search-engine snippets are not evidence.

### 7d. FedEx Service Guide
- https://www.fedex.com/en-us/service-guide.html: access error page. The Service_Guide_2025.pdf and Service_Guide_2026.pdf URLs returned a 1,757-byte HTML block page. NOT read. No facts taken.

## 8. NMFTA, National Motor Freight Classification

- URL: https://nmfta.org/standards/classification/nmfc/
- Status: 200
- Exact quotes: the NMFC is about "setting the standard for how freight is identified and classified." Characteristics: Density "How heavy the freight is relative to the space it takes up."; Handling "How easy it is to move across a dock and into or out of a trailer."; Stowability "How effectively it can be stowed in a trailer for transport."; Liability "How likely the freight is to cause damage or be damaged." "Misclassify freight, and you could face reclassification charges, delays, or damage." Shippers should "use accurate measurements for weight and dimensions".
- Caveats: the page gives freight classes from 50 to 500 (per the fetch summary). It does not say the NMFC contains no rates, so do not claim that from this page. Inspection is not covered on this page. Use XPO Item 26 (7a) for inspection.

---

## Claims the article must NOT make (no verified source)

1. Any percentage of freight invoices that contain errors, or any typical recovery or savings rate from freight audit.
2. That 49 U.S.C. § 13710's 180-day rule or § 14705's 18-month limit applies to every shipment. They apply to motor carriers under Part B, can be waived by contract under § 14101(b), and § 13710(a)(3) excludes household goods and noncontiguous trade.
3. That § 14705 is a deadline for filing a claim with the carrier. It limits civil actions and complaints.
4. That 49 CFR Part 370 governs overcharge claims. It covers loss and damage only.
5. That Part 378 sets a deadline for shippers to file overcharge claims. It sets none. Its deadlines are the carrier's 30-day acknowledgment and 60-day disposition.
6. That EIA publishes diesel prices on Monday. The price is Monday's, released Tuesday around 10 a.m. ET, or Wednesday after a holiday.
7. That all carriers base fuel surcharges on the EIA national average, or any specific surcharge table or lag.
8. Any UPS or FedEx definition, trigger or threshold, such as Additional Handling size or weight triggers or the residential definition. These pages were not readable.
9. Any Old Dominion, Estes, Saia or ABF tariff rule or item number. Not read.
10. Accessorial dollar amounts presented as typical or industry-standard. XPO amounts are one carrier's, for one tariff issue.
11. X12 210 or 214 segment or element details, or that all carriers send EDI invoices.
12. That the NMFC contains no rates, or that NMFTA performs inspections. Neither is verified.
13. That a shipper may withhold or short-pay invoices during a dispute. XPO's tariff says the debtor may not withhold or offset, and other carriers' terms vary.
14. Any client results, named customers or ClickMasters integrations with specific freight audit or TMS products.
15. Any framing of the statutory "overcharge" definition (§ 14704(b), tariff-based) as covering contract-rate variances.
