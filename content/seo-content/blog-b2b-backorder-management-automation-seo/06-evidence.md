# 06 Evidence: B2B backorder management automation

Collected 2026-12-23. Every quote below was copied from the page text as retrieved that day. Status is the HTTP status returned on retrieval. Vendor documentation describes how one product works. It is not an industry standard, and the article must attribute product behavior to the named product.

---

## 1. Uniform Commercial Code § 2-307: Delivery in Single Lot or Several Lots

- URL: https://www.law.cornell.edu/ucc/2/2-307
- Status: 200 (read in full, 2026-12-23)
- Supports: the US default rule that a sale is delivered in one lot unless otherwise agreed, which is why partial shipment needs to be agreed or allowed.
- Exact quote (full section text):
  > "Unless otherwise agreed all goods called for by a contract for sale must be tendered in a single delivery and payment is due only on such tender but where the circumstances give either party the right to make or demand delivery in lots the price if it can be apportioned may be demanded for each lot."
- Caveats: This is the model UCC text published by LII. Each state enacts its own version, and contract terms ("unless otherwise agreed") override it. Not legal advice. The article should describe it as the UCC default and point readers to their contracts and counsel.

## 2. Uniform Commercial Code § 2-612: "Installment contract"; Breach

- URL: https://www.law.cornell.edu/ucc/2/2-612
- Status: 200 (read in full, 2026-12-23)
- Supports: the definition of a contract that authorizes delivery in separate lots, and the buyer's right to reject a non-conforming installment.
- Exact quotes:
  > "(1) An "installment contract" is one which requires or authorizes the delivery of goods in separate lots to be separately accepted, even though the contract contains a clause "each delivery is a separate contract" or its equivalent."
  > "(2) The buyer may reject any installment which is non-conforming if the non-conformity substantially impairs the value of that installment and cannot be cured"
- Caveats: Same as section 1. Use only as background. The article should not interpret how courts apply it.

## 3. FTC Mail, Internet, or Telephone Order Merchandise Rule: 16 CFR 435.1 (Definitions)

- URL: https://www.law.cornell.edu/cfr/text/16/435.1
- Status: 200 (read in full, 2026-12-23). The eCFR URL (https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-435) returned 302 to a bot-check page and was not read.
- Supports: the scope of the rule.
- Exact quotes:
  > "(a) Mail, Internet, or telephone order sales shall mean sales in which the buyer has ordered merchandise from the seller by mail, via the Internet, or by telephone , regardless of the method of payment or the method used to solicit the order."
  > "(e) Shipment shall mean the act by which the merchandise is physically placed in the possession of the carrier."
- **Scope finding (B2B):** § 435.1 defines (a) through (g): sales, prompt refund, receipt of a properly completed order, refund, shipment, telephone, and time of solicitation. **It does not define "buyer."** No sentence in §§ 435.1, 435.2 or 435.3 limits the rule to consumers or individuals, or excludes business buyers. **No source read for this file says either way whether the rule covers B2B orders.** The article must not say that it covers B2B orders, and must not say that it doesn't.

## 4. 16 CFR 435.2: Mail, Internet, or telephone order sales (requirements)

- URL: https://www.law.cornell.edu/cfr/text/16/435.2
- Status: 200 (read in full, 2026-12-23)
- Supports: reasonable basis for shipping claims, the 30-day default, delay option notices, revised dates and records.
- Exact quotes:
  > "the seller has a reasonable basis to expect that it will be able to ship any ordered merchandise to the buyer: (i) Within that time clearly and conspicuously stated in any such solicitation; or (ii) If no time is clearly and conspicuously stated, within thirty (30) days after receipt of a properly completed order from the buyer."
  > "where, at the time the merchandise is ordered the buyer applies to the seller for credit to pay for the merchandise in whole or in part, the seller shall have fifty (50) days, rather than thirty (30) days"
  > "To provide any buyer with any revised shipping date ... unless, at the time any such revised shipping date is provided, the seller has a reasonable basis for making such representation regarding a definite revised shipping date." (ellipsis replaces "as provided in paragraph (b) of this section,")
  > "the failure of a respondent-seller to have records or other documentary proof establishing its use of systems and procedures which assure the shipment of merchandise in the ordinary course of business within any applicable time set forth in this part will create a rebuttable presumption that the seller lacked a reasonable basis"
  > "Where a seller is unable to ship merchandise within the applicable time ... to fail to offer to the buyer, clearly and conspicuously and without prior demand, an option either to consent to a delay in shipping or to cancel the buyer`s order and receive a prompt refund ." (ellipsis replaces "set forth in paragraph (a)(1) of this section,")
  > "Said offer shall be made within a reasonable time after the seller first becomes aware of its inability to ship within the applicable time ..., but in no event later than said applicable time." (ellipsis replaces "set forth in paragraph (a)(1) of this section")
- Caveats: Scope as in section 3. Treat the rule as a model of good practice for delay notices ("documented basis for every revised date"). Do not present it as a binding obligation for B2B sellers.

## 5. 16 CFR 435.3: Limited applicability

- URL: https://www.law.cornell.edu/cfr/text/16/435.3
- Status: 200 (read in full, 2026-12-23)
- Exact quote:
  > "(a) This part shall not apply to: (1) Subscriptions, such as magazine sales, ordered for serial delivery, after the initial shipment is made in compliance with this part; (2) Orders of seeds and growing plants; (3) Orders made on a collect-on-delivery (C.O.D.) basis; (4) Transactions governed by the Federal Trade Commission `s Trade Regulation Rule entitled "Use of Prenotification Negative Option Plans," 16 CFR Part 425 ."
- Supports: the listed exemptions. Business buyers are not among them. Being left off the list does not, by itself, establish that B2B orders are covered.

## 6. FTC: Business Guide to the FTC's Mail, Internet, or Telephone Order Merchandise Rule

- URL: https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule
- Status: Mixed. A direct HTTP request (curl) returned 404, which looks like bot filtering. The WebFetch tool returned the page and its content was read. Section and question headings and the quotes below come from that read. Exact status for the successful fetch was not shown, so treat it as "readable through a fetch tool, 404 to a plain request."
- Supports: what a delay option notice contains, the meaning of reasonable basis, and backorder handling.
- Exact quotes:
  > "It applies to most goods a customer orders from the seller by mail, telephone, fax, or on the Internet."
  > "'Reasonable basis' means that the merchant has, at the time of making the representation, such information as would" ... "satisfy a reasonable and prudent businessperson, acting in good faith, that the representation is true."
  > "a definite revised shipment date or, if unknown, a statement that you are unable to provide a revised shipment date;"
  > "For backorders, the Rule provides only two ways of responding to a properly completed order" ... "obtain the customer's agreement to delayed shipment" ... "or provide a full and prompt refund."
  > "Unless the customer expressly agrees to the substitution beforehand, you do not have the option" ... "of substituting merchandise that is materially different from your advertised merchandise."
  > "If you ship some, but not all, of the merchandise ordered, you must refund the difference between the total amount paid"
- **Scope finding:** The guide's headings and full text were checked for "business," "consumer," "individual" and "commercial." No section or question addresses business-to-business sales. "What the Rule Does Not Cover" lists exemptions and services, and does not mention business buyers. **B2B coverage is not stated.**
- Caveats: The quotes are fragments because the fetch tool returned long sentences in parts. Re-read the page before quoting a full sentence.

## 7. FTC Business Alert: "Selling on the Internet: Prompt Delivery Rules" (October 2001)

- URL: https://www.ftc.gov/system/files/documents/plain-language/alt051-selling-internet-prompt-delivery-rules.pdf
- Status: 200 (PDF read in full, 2 pages, 2026-12-23)
- Exact quotes:
  > "If you can't ship within the promised time (or within 30 days if you made no promise), you must notify the customer of the delay, provide a revised shipment date and explain his right to cancel and get a full and prompt refund."
  > "It's a good idea to keep a record of what your notice states, when you provide it, and the customer's response."
- Caveats: Dated 2001 and written about consumer internet sales. It does not address B2B. Use at most to support "keep a record of each delay notice and the response."

## 8. Microsoft Dynamics 365 Business Central: Calculate order promising dates

- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-to-calculate-order-promising-dates
- Status: 200 (read in full, 2026-12-23)
- Supports: definitions of ATP and CTP, how the dates are calculated, and that order promising writes a reservation.
- Exact quotes:
  > "Available to promise (ATP) calculates dates based on the reservation system. It performs an availability check of the unreserved quantities in inventory about planned production, purchases, transfers, and sales returns."
  > "Capable to promise (CTP) assumes a "what if" scenario, which only applies to item quantities that aren't in inventory or on scheduled orders."
  > "If there's an order for 10 pieces, and 6 pieces are available in inventory or on scheduled orders, then the capable to promise calculation will be based on 4 pieces."
  > "Shipment Date + Outbound Warehouse Handling Time = Planned Shipment Date" / "Planned Shipment Date + Shipping Time = Planned Delivery Date"
  > "If the item is unavailable, it returns a blank date and the order processor can then use the CTP functionality."
  > "The order processor finishes the CTP process by accepting the dates. This means that a planning line and a reservation entry are created for the item before the calculated dates to ensure that the order is fulfilled."
  > "Before an item can be included in the order promising calculation, it must be marked as critical."
- Caveats: Business Central only.

## 9. Microsoft Dynamics 365 Business Central: Reserve items

- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-to-reserve-items
- Status: 200 (read in full, 2026-12-23)
- Supports: reservations, bulk reservation, and allocation policies, including customer priority.
- Exact quotes:
  > "The status also helps reduce the risk of accidental partial shipments or hold-ups due to missing stock for production and assembly orders."
  > "Use the Reservation Worksheet page to reserve and allocate incoming goods in bulk."
  > Allocation policies: "Basic (No Conflicts) Allocates stock to a demand if there are no conflicts and the demand can be fully covered." / "Equally Distributes available stock to demand equally." / "By Customer Priority Distribution based on the Priority field on the Customer Card page. In cases of low inventory quantities, Business Central supplies higher-priority customers first."
  > Example: "you have a sales order with a quantity of 10, and a job with a quantity of 7. If your stock level is 20, then both demands receive full quantity. If your stock is 12, both demands get 6."
- Caveats: Business Central only.

## 10. Microsoft Dynamics 365 Business Central: Process partial shipments

- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-send-partial-shipments
- Status: 200 (read in full, 2026-12-23; page "Last updated on 2026-11-16")
- Supports: partial shipments, the Shipping Advice field (Partial or Complete), and Qty. to Ship.
- Exact quotes:
  > "In a partial shipment, an order isn't all shipped at once. For example, from an order for 100 units, you ship 40 units immediately and 60 units later."
  > "you must specify that the customer accepts partial shipments by setting the Shipping Advice field on the Customer Card page."
  > "By default, Business Central sets the field in the Customer Card page as Partial , which allows partial shipments. However, if the field is set to specify Complete , the Qty. to Ship field appears blocked in sales orders for that customer."
  > "if the customer only accepts complete shipments but then requests or agrees with a partial shipment for a specific sales order, you can change the Shipping Advice field before posting."

## 11. Microsoft Dynamics 365 Business Central: Sell products with a customer sales order

- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-sell-products
- Status: 200 (read in full, 2026-12-23)
- Exact quotes:
  > "If your sales process requires you to only ship part of an order, perhaps because the full quantity isn't available right away, you must process that sale by making a sales order."
  > "To ship only part of the order quantity, enter that quantity in the Qty. to Ship field."
  > "If the Shipping Advice field is set as Complete in the Shipping and Billing FastTab, you can't post partial shipments."
- Also read: https://learn.microsoft.com/en-us/dynamics365/business-central/warehouse-how-ship-items (200). Quote: "you can't ship more items than the number in the Qty. Outstanding field on the source document line or the Qty. Picked field if picking is required."
- Not found: https://learn.microsoft.com/en-us/dynamics365/business-central/warehouse-shipping-advice returned 404. No facts were taken from it.

## 12. Microsoft Dynamics 365 Supply Chain Management: Order promising

- URL: https://learn.microsoft.com/en-us/dynamics365/supply-chain/sales-marketing/delivery-dates-available-promise-calculations
- Status: 200 (read in full, 2026-12-23; page "Last updated on 2026-04-21")
- Supports: a definition of ATP, the ATP formula, a definition of CTP, the delivery date control methods, and when promising is recalculated.
- Exact quotes:
  > "ATP (available-to-promise) – ATP is the quantity of an item that is available and can be promised to a customer on a specific date. The ATP calculation includes uncommitted inventory, lead times, planned receipts, and issues."
  > "Sales lead time ... doesn't consider stock availability, known demand, or planned supply." (ellipsis replaces "– Sales lead time is the time between creation of the sales order and shipment of the items. The delivery date calculation is based on a default number of days, and")
  > "In the first period, ATP includes on-hand inventory minus customer orders that are due and overdue."
  > "ATP = ATP for the previous period + Receipts for the current period – Issues for the current period – Net issue quantity for each future period until the period when the sum of receipts for all future periods, up to and including the future period, exceeds the sum of issues up to and including the future period."
  > "If the calculation returns a negative ATP quantity (for example, if the quantity that was previously promised exceeds the available quantity), the quantity is automatically set to 0."
  > "When a sales order is updated, the order promising information is only updated if the existing order promising date can't be fulfilled"
  > "Whereas ATP considers only material availability and assumes infinite capacity resources, CTP considers availability of both materials and capacity."
- Caveats: Supply Chain Management only. The method is called "cumulative ATP with look-ahead." Name it only with that attribution.
- Not found: .../sales-marketing/delivery-date-control and .../sales-marketing/order-promising both returned 404.

## 13. Oracle NetSuite: Setting Inventory Allocation Preferences

- URL: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_3765927337.html
- Status: 200 (read in full, 2026-12-23)
- Supports: the commit options and commitment ordering (by ship date, priority or transaction date).
- Exact quotes:
  > "Available Qty - Items for this order are committed as available. Available items are shipped, and items that are not available are placed on backorder."
  > "Complete Qty - This order ships only when all items are committed."
  > "Do Not Commit - Items are not committed to this transaction until this setting is changed."
  > "These preferences default to the selection Available Qty."
  > "Order by Order Priority - Commits based on set customer priority regardless of transaction date or expected ship date."
  > "When this box is checked, NetSuite performs automatic inventory allocation when new item quantities become available."
- Caveats: Applies only if the Supply Allocation feature is not enabled (the page says so). NetSuite only.

## 14. Oracle NetSuite: Committing Orders

- URL: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_3765928460.html
- Status: 200 (read in full, 2026-12-23)
- Exact quotes:
  > "Check the Set Order Line to Firm box to firm each order line you select. Quantities on lines that are firmed cannot be reallocated to other orders."
  > "Kits and their components cannot be set to Do Not Commit."
  > "When order lines with the Commit Criteria setting Do Not Commit are selected, NetSuite changes the setting to Available Quantity during processing."
  > "Changing the sales order quantity below the quantity committed. For example, a sales order has a quantity of 10, and 10 units are already allocated. Then you change the sales order quantity to 9. NetSuite automatically updates the quantity committed to the order to 9 and the one removed returns to the quantity available count for reallocation."
  > "Select All Orders ... restricts the committed orders to 200 at one time to enhance commit time." (ellipsis replaces "- Check this box to select all orders in the list. Note: This option")

## 15. Oracle NetSuite: Reallocating Items

- URL: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N2263567.html
- Status: 200 (read in full, 2026-12-23)
- Exact quotes:
  > "When you receive items from your vendors, inventory can be automatically committed to fill backorders."
  > "For example, you commit 70 out of 100 widgets from your available quantity to a sales order. However, you get an incoming order for 50 widgets from an important customer. You can reallocate the items committed to the previous order to fill the new order."
  > "The total Quantity Committed of all orders cannot exceed the Quantity On Hand."
  > "Items are committed to sales orders based on order of entry. For example, the oldest sales order has items committed first."
  > "This amount is calculated as Quantity Committed + Backorders."
  > "When you reallocate items and commit less than the complete quantity, NetSuite adjusts the Commit column setting of the order. The setting switches from Complete Qty to Available Qty for the affected order lines."

## 16. Oracle NetSuite: Handling Backorders

- URL: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N2263962.html
- Status: 200 (read in full, 2026-12-23)
- Exact quotes:
  > "You can commit backordered items from items that you receive on purchase orders. After you commit items on backorder, you can process them for fulfillment."
  > "When committed orders are still open, you can change these commitments to fill other open orders."
  > "Sales Back Order Report - shows items that are backordered grouped by transaction."
  > "Inventory Back Order Report - shows items that are backordered grouped by item."

## 17. Oracle NetSuite: Creating Allocation Strategies (Supply Allocation feature)

- URL: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_156433189079.html
- Status: 200 (read in full, 2026-12-23)
- Exact quotes:
  > "For example, you want to allocate e-commerce orders quickly and allocate wholesale orders close to the Supply Required By Date."
  > "To consider future inventory for allocation, under Inventory Options, check the Future Inventory box. This includes inventory that is on-order and in-transit, but not yet received."
  > "Reserved Allocation - NetSuite commits inventory, but can also reallocate it to other orders."
  > "Firm Allocation - NetSuite commits inventory and cannot reallocate it to other orders by the system. You can only reallocate this inventory manually."
  > "Complete Quantity - Allocate items only when the total amount needed for the line is available for commitment."
- Also retrieved: section_4588373194.html (Adding Items on a Sales Transaction), 200. Not quoted.

## 18. Oracle Global Order Promising Implementation and User's Guide, Release 12.1: Glossary

- URL: https://docs.oracle.com/cd/E18727_01/doc.121/e13378/T474179T478108.htm
- Status: 200 (glossary read, 2026-12-23)
- Supports: a vendor definition of ATP.
- Exact quote:
  > "available to promise (ATP) The quantity of current on-hand stock, outstanding receipts and planned production which has not been committed through a reservation or placing demand."
- Caveats: This is a legacy on-premises release (12.1). Cite it as "Oracle's Global Order Promising glossary."

## 19. Oracle Fusion Cloud SCM 25D: Overview of Global Order Promising

- URL: https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/fascp/overview-of-global-order-promising.html
- Status: 200 (read in full, 2026-12-23)
- Exact quotes:
  > "Capable-to-promise is the capacity to build inventory that isn't currently available in your supply chain."
  > "If there isn't enough supply to fulfill the item from a single location, then Promising can split the order line according to location, time, substitution."
  > "Principle 2: Consume Supply That Already Exists Before Creating New Supply"
  > "Allocate 60% of your supply to your high priority customers, and 40% of it to lower priority customers." (This is a configuration example on the page, not a recommendation or a benchmark.)

## 20. SAP Help Portal

- https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/f132c385e0234fe68ae9ff35b2da178c/73a1a457ef816b10e10000000a441470.html (S/4HANA Backorder Processing): 200, but the page is a JavaScript shell with no readable body (curl and WebFetch both tried). **Unreadable. No facts taken.**
- https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/21aead0c98bd4755abdacd91c99e3393/6b77b6535fe6b74ce10000000a174cb4.html (Availability Check According to ATP Logic): 200, JavaScript shell. **Unreadable. No facts taken.**
- https://help.sap.com/docs/SAP_ERP/85d3fce10e264972a0155c8b46ecf93b/8badce5314894208e10000000a174cb4.html (Process Backorders, SAP ERP): 200, JavaScript shell. **Unreadable.**
- Readable legacy page: https://help.sap.com/saphelp_SCM700_ehp02/helpdata/en/89/42c95360267614e10000000a174cb4/content.htm?no_cache=true ("Backorder Processing," SAP APO / SCM 7.0 EhP2): 200, read 2026-12-23.
  > "Backorder processing in SAP Advanced Planning and Optimization (SAP APO) fulfils a basic requirement of Supply Chain Management: changing confirmed quantities and dates/times as part of the ATP Check."
  > "You can use backorder processing to redistribute confirmed quantities according to priorities, and to override results of the ATP Check."
  - Caveat: This is legacy SAP APO documentation, not S/4HANA. If used, cite it as SAP APO. Do not describe S/4HANA aATP backorder processing features from this page.

---

## Claims the article must NOT make (no source read supports them)

1. That the FTC Mail, Internet, or Telephone Order Rule **applies** to B2B orders. Also that it **does not** apply to B2B orders. Neither the rule text nor the FTC guide addresses it. The safe wording is: "The FTC rule's definitions do not define 'buyer' or expressly exclude business buyers. Confirm with counsel whether it applies to your order channels. Either way, its delay-notice structure is a useful model."
2. Any statement of what UCC § 2-307 or § 2-612 means in a particular state or in court practice, or that partial shipment is "illegal" without consent. The article may quote the default rule and say contract terms govern.
3. Any industry statistic: backorder rates, fill rates, cost of stockouts, customer churn from delays, percentage of B2B orders backordered, or the ROI of automation. None was sourced.
4. That ATP has one universal formula. The Microsoft SCM formula is specific to that product's "cumulative ATP with look-ahead" method, and Oracle's 12.1 glossary gives a different formula.
5. How SAP S/4HANA advanced ATP (aATP), Backorder Processing (BOP), Product Allocation, or "Release for Delivery" work. The pages were unreadable.
6. That any ERP **automatically** sends customer delay notices or revised-date emails. No source read says so.
7. That NetSuite's or Business Central's allocation features are available in every edition or license. Feature prerequisites apply (e.g., NetSuite Demand Planning and Supply Allocation, and BC items marked "Critical" for order promising).
8. Fabricated integrations: that ClickMasters has built connectors to, or holds partnerships with, NetSuite, Business Central, D365 SCM, SAP or Oracle.
9. A fixed customer-notification deadline for B2B, such as "you must notify within 30 days." The 30-day and 50-day periods are FTC rule terms whose B2B application is not established.
10. That partial shipments always need separate freight, or that invoicing must follow shipment in all ERPs. Business Central's "can't invoice before shipment on the Sales Orders page" applies to that product's Sales Orders page only.
