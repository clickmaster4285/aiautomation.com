# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (38 entries).

## Notes

- help.shopify.com blocks curl on HTML pages; the `.md` version of each page was fetched instead, so Shopify quotes are verbatim. No page dates are shown.
- Stocky: delisted 2 Feb 2026; stopped 31 Aug 2026; read-only export for at least 90 days; APIs stopped. Shopify's own list of native gaps is used on the page.
- Inventory Planner: Brightpearl bought it in 2021 and Sage bought Brightpearl in January 2022. The page says "Brightpearl, part of Sage, offers ... through Inventory Planner". "Inventory Planner by Sage" as a name was not confirmed on a primary page (inventory-planner.com blocked; ownership line via a summarising fetch).
- US threshold: $32 million for 2026 from the 2026 Schedule C instructions and Rev. Proc. 2025-32. Pub 538 (Jan 2022 revision) still says $26 million and is cited only for methods and physical counts.
- UK cash basis: the guide does not mention unsold stock directly; the page says goods for resale are an expense when paid (gov.uk) and does not claim more.
- The safety stock rule of thumb (max × max − average × average) is standard arithmetic, presented as "a common rule of thumb", not attributed to a vendor.
- 26 CFR 1.471-2 is linked on law.cornell.edu, not eCFR.

## Deliberately not used

Amazon IPI and restock recommendations (login wall); Shopify blog forecasting minimums and error targets (secondary); every price and statistic in 02.

---

# Appendix A · Vendor research notes

Checked 10 Dec 2026. Raw text: C:/Users/pc/AppData/Local/Temp/claude/s/451142287310/scratchpad/inv/raw/
Method: help.shopify.com HTML pages return a Cloudflare challenge (403) to curl, but the `.md` version of each page (append `.md` to the URL) returns plain markdown via curl, so Shopify quotes are verbatim from those `.md` files. None of the Shopify `.md` pages shows a "last updated" date, so "Date" = fetched 10 Dec 2026 (n.d.). [WF] = WebFetch (summarised by a model, so quotes are less reliable).

## 1. Shopify native inventory

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Shopify | Five inventory states | "Definitions of the five inventory states in Shopify: on hand, available, committed, unavailable, and incoming." | https://help.shopify.com/en/manual/inventory-and-locations/fundamentals/inventory-states | n.d. (fetched 10 Dec 2026) |
| Shopify | On hand | "On hand inventory refers to all inventory units that you have at a location. On hand inventory is made up of the total of your Committed, Unavailable, and Available inventory." | same | n.d. |
| Shopify | Available | "Available inventory refers to inventory that you can sell. Available inventory isn't committed or set aside as Unavailable. It also doesn't include inventory that's considered Incoming." | same | n.d. |
| Shopify | Committed | "Committed inventory refers to the number of units that are set aside and can't be sold, such as units in an unfulfilled order, reserved in a draft order, or in a transfer that's marked as ready to ship." | same | n.d. |
| Shopify | Unavailable (includes safety stock) | "Unavailable inventory refers to the number of units set aside by apps or held for other reasons, such as damaged, quality control, or safety stock. Unavailable inventory is stocked at your location but isn't available to sell." | same | n.d. |
| Shopify | Incoming | "Incoming inventory refers to inventory that's on its way to your location from inventory transfers or apps. Incoming inventory isn't available to sell until it has been received and its state has been changed to Available." | same | n.d. |
| Shopify | Native admin covers quantities, transfers and POs | "You can manage inventory quantities, transfers, and purchase orders directly from your Shopify admin." | https://help.shopify.com/en/manual/inventory-and-locations | n.d. |
| Shopify | Location needed for tracking | "You need at least one location to track inventory." | same | n.d. |
| Shopify | Multiple locations | "You can use locations to do the following: Track inventory separately at each physical location / Fulfill orders from the location closest to your customer ..." | https://help.shopify.com/en/manual/inventory-and-locations/locations | n.d. |
| Shopify | Location limit by plan | "The maximum number of locations depends on your store's Shopify subscription plan." | same | n.d. |
| Shopify | Tracking setting name | "In the Inventory section, activate the Track quantity setting." | https://help.shopify.com/en/manual/inventory-and-locations/setup/initial-inventory-setup | n.d. |
| Shopify | Why track | "Inventory tracking is useful when you need to monitor stock levels and prevent overselling, but some product types work better without it." | same | n.d. |
| Shopify | Out of stock definition | "An item is out of stock when inventory is tracked and the inventory level is at zero or below. By default, customers can't purchase an item until you adjust the inventory levels to add more stock." | https://help.shopify.com/en/manual/inventory-and-locations/setup/selling-when-out-of-stock | n.d. |
| Shopify | Continue selling setting | "Select Continue selling when out of stock from the Inventory section of a product or variant in your Shopify admin." / "You can select the Continue selling when out of stock option only when you turn on the Inventory tracked setting." | same | n.d. |
| Shopify | Setting doesn't apply to POS | "Continue selling when out of stock doesn't apply to orders placed from Shopify POS." | same | n.d. |
| Shopify | Native purchase orders | "You can create purchase orders in your Shopify admin to record the commercial agreements that you make with your suppliers." | https://help.shopify.com/en/manual/inventory-and-locations/purchase-orders/creating-purchase-orders | n.d. |
| Shopify | PO + transfer split | "The purchase order records the commercial agreement, and the linked inventory transfer records the actual movement." | same | n.d. |
| Shopify | PO CSV import | "You can bulk import products to a new or existing purchase order using a CSV file." | same | n.d. |
| Shopify | Transfers | "You can create inventory transfers to move and track inventory between your store locations, or to and from external locations such as suppliers." | https://help.shopify.com/en/manual/inventory-and-locations/inventory-transfers | n.d. |
| Shopify | Stock counts (native stocktake) | "A stock count is a record of the stock that you physically count at one of your store locations, checked against the on-hand quantity that's recorded in Shopify for each product." | https://help.shopify.com/en/manual/inventory-and-locations/inventory-counts | n.d. |
| Shopify | Stock counts in POS need POS Pro | "At locations with a Shopify POS Pro subscription, staff can also perform the count in the Shopify POS app." | same | n.d. |
| Shopify | Inventory report list | Report headings include "Month-end inventory snapshot", "ABC product analysis", "Products by sell-through rate", "Inventory remaining per product" | https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/inventory-reports | n.d. |
| Shopify | Reports switched to On hand (Oct 2026) | "Starting October 1, 2026, inventory reports measure stock by On hand quantity instead of Available quantity." | same | n.d. |
| Shopify | Reports need tracking on | "Reports that measure stock levels, such as Month-end inventory snapshot and Products by sell-through rate, include only product variants that have inventory tracking turned on." | same | n.d. |
| Shopify | ABC grades | "A-grade - Your top selling products that collectively account for 80% of your revenue. B-grade - ... the next 15% ... C-grade - ... the last 5% of your revenue." Grades use "the last 28 days". | same | n.d. |
| Shopify | Days of inventory remaining formula | "Days of inventory remaining is calculated as: Total quantity of items still in inventory (ending quantity) divided by the average quantity of items sold per day." / "...calculated based on its sales over the last 28 days." | same | n.d. |
| Shopify | ABC plan availability | "If your store is on the Basic or Lite plan, then you can download a reporting app with ABC analysis from the Shopify App Store." | https://help.shopify.com/en/manual/inventory-and-locations/fundamentals/abc-analysis | n.d. |
| Shopify | Analytics generally | "Shopify Analytics' main features are available to merchants on any Shopify subscription plan." | https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports | n.d. |

## 2. Stocky (retired)

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Shopify | Stocky retired | "Stocky is no longer available as of August 31, 2026. You now need to manage inventory in the Shopify admin and Shopify POS." | https://help.shopify.com/en/manual/inventory-and-locations/transitioning-from-stocky | n.d. |
| Shopify | Delisted | "On February 2, 2026, Stocky was delisted from the Shopify App Store. This means you can't reinstall Stocky." | same | n.d. |
| Shopify | Read-only export window | "As of August 31, 2026, you can no longer use the Stocky app to manage inventory. You'll have read-only access to export your data for at least 90 days after that date." | same | n.d. |
| Shopify | APIs | "Stocky APIs stopped working on August 31, 2026." | same | n.d. |
| Shopify | Replacement: Sidekick for forecasting/POs | "Use Sidekick to help you forecast demand, identify which products need replenishing, and make more informed inventory planning decisions. Sidekick can also create purchase orders for you automatically." | same | n.d. |
| Shopify | Sidekick reorder | "Sidekick recommends items based on sales data and drafts the purchase order or transfer for you." | same | n.d. |
| Shopify | Gaps | "You can't email a purchase order from your Shopify admin." / "You can't convert a customer order into a purchase order or merge multiple purchase orders." / "There isn't a dedicated native report for total purchase order spend by supplier." / "Depending on your plan, you might need an app for ABC analysis." | same | n.d. |
| Shopify | PO API is read-only | "The Purchase Order Read API is available in GraphQL Admin API version 2026-10 and later. ... This API is read-only, so apps can't create or update purchase orders with it." | same | n.d. |
| Shopify App Store | Listing still reachable via direct URL (historic) | Listing text: "Create and manage purchase orders and communicate with suppliers." Pricing: "Included with Shopify POS Pro subscription". No retirement notice in the scraped listing text; a merchant review (2 Feb 2026) asks about August 2026 shutdown — not primary. | https://apps.shopify.com/stocky | fetched 10 Dec 2026 |

## 3. Shopify Flow

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Shopify | Flow plans (note current plan names) | "Shopify Flow is a free app available on the Basic, Grow, Advanced, and Plus plans." | https://help.shopify.com/en/manual/shopify-flow | n.d. |
| Shopify | Inventory templates (titles) | "Get notified when product inventory is low" / "Hide and republish products based on inventory level" / "Merchandise low stock products and hide when out of stock" / "Get notified when demand increases for out of stock products" | https://help.shopify.com/en/manual/shopify-flow/getting-started/workflow-examples | n.d. |
| Shopify | What they do | "...you can use workflows collections to create a collection of low-stock products, standardize your product tags, or receive notifications when a product variant is out of stock." | same | n.d. |
| Shopify | Trigger / prior-quantity trick | "The Inventory quantity changed trigger, which tracks inventory changes." / "When you create this type of workflow, the condition needs to check both the amounts before and after the inventory changes." | same | n.d. |
| Shopify | Other triggers | "Product variant out of stock", "Product variant back in stock", "Inventory transfer completed" (trigger list) | https://help.shopify.com/en/manual/shopify-flow/reference/triggers | n.d. |

## 4. WooCommerce

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| WooCommerce | Manage stock | "Tick this box to enable managed inventory counts for physical products. You enter quantities, and WooCommerce subtracts items as sales are made or orders are returned." | https://woocommerce.com/document/configuring-woocommerce-settings/products/ | modified 2026-09-04 |
| WooCommerce | Stock management off | "With stock management disabled, stock status for physical products can only be set to "in stock" "Out of Stock" or "On backorder". Inventory counts will not be kept by the system." | same | 2026-09-04 |
| WooCommerce | Hold stock (minutes) | "Hold products (for unpaid orders) for X minutes. When your entered limit is reached, the pending order will be canceled and held stock released back to available inventory. Leave blank to disable. Please note that this only applies to orders in the "Pending payment" status, and not orders that are "On hold"." | same | 2026-09-04 |
| WooCommerce | Low stock threshold | "Enter the inventory count that will trigger a low stock notification. When product stock reaches this amount you will be notified via email if enabled." | same | 2026-09-04 |
| WooCommerce | Out of stock threshold | "Enter the inventory count that will trigger the out of stock status, and an out of stock notification, if enabled." | same | 2026-09-04 |
| WooCommerce | Hide out of stock | "Tick this box to hide out of stock items from the store catalog/customer view." | same | 2026-09-04 |

## 5. Dedicated inventory apps

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Cin7 | ForesightAI built into Core and Omni | "Cin7 ForesightAI is an advanced inventory forecasting software, built-in to Cin7 Core and Cin7 Omni, designed to predict future inventory demand, optimize stock levels, and minimize waste." | https://www.cin7.com/foresightai/ | fetched 10 Dec 2026 (no date) |
| Cin7 | Horizon | "Cin7 ForesightAI uses AI and machine learning to predict inventory demand up to 24 months ahead" | same | same |
| Cin7 | Add-on | "Yes, basic inventory forecasting and planning features are included in every package. For advanced capabilities like AI-driven forecasting and optimization, you can add on Cin7 ForesightAI." | same | same |
| Cin7 | Reorder points / safety stock | "...analyze demand, evaluate risk levels, and recommend optimized reorder points. Safety stock recommendations and automated replenishment..." | same | same |
| Katana | AI + sync | "Control stock across locations and plan replenishment with personalized AI recommendations." / "Keep orders and stock aligned across Shopify, wholesale, retail, and 3PLs without double entry." | https://katanamrp.com/ | fetched 10 Dec 2026 |
| Katana | Overselling | "Keep stock updated automatically across all sales channels and inventory locations. ... stop stockouts and overselling." | same | same |
| inFlow | AI | "inFlow's built-in AI Report Assistant gets you fast, insightful answers about your orders and inventory. Or hook up Claude through inFlow's MCP to create orders or update pricing by just chatting." | https://www.inflowinventory.com/ | fetched 10 Dec 2026 |
| Zoho Inventory | Multichannel / reorder | "Sell on multiple channels and track all your sales within Zoho Inventory." / "Receive low stock alerts with reorder points" | https://www.zoho.com/inventory/ | fetched 10 Dec 2026 |
| Linnworks | Multichannel sync | "Every sale on Amazon, eBay, Shopify, or any of 600+ channels updates your stock instantly. Oversells stop." | https://www.linnworks.com/ | fetched 10 Dec 2026 |
| Brightpearl | Sage-owned; brand | "In January 2022, Brightpearl was acquired by Sage, officially becoming part of the Sage Group plc." / "In July, Brightpearl had a makeover, becoming known as 'Brightpearl, by Sage'." | https://www.brightpearl.com/brightpearl-history | modified 2023-09-27 |
| Brightpearl | Acquired Inventory Planner (2021) | "In the latter part of the year [2021], Brightpearl acquires Inventory Planner, a popular market-leading demand planning tool that enables e-commerce retailers to predict demand and optimise inventory." | same | same |
| Brightpearl | Forecasting | "Replace min/max spreadsheets with seasonal demand forecasting and suggested purchase orders, built into your retail stack with Inventory Planner." | https://www.brightpearl.com/ | fetched 10 Dec 2026 |
| Inventory Planner | Ownership [WF] | "Both Inventory Planner and Brightpearl are owned by our parent company, Sage." (published 31 Oct 2024) | https://help.inventory-planner.com/en/articles/6601207-understanding-the-relationship-between-inventory-planner-brightpearl-and-sage | 2024-10-31 [WF] |
| Prediko | AI agent | "Pia, your AI inventory agent, runs planning, buying and transfers on your ops data." | https://www.prediko.io/ | fetched 10 Dec 2026 |

Acquisition note: Sage did not buy Inventory Planner directly per Brightpearl's own history — Brightpearl bought Inventory Planner (late 2021), then Sage bought Brightpearl (Jan 2022). Correct phrasing: "Inventory Planner, now owned by Sage (via its 2022 Brightpearl acquisition)".

## 6. Amazon
NOT VERIFIED — sellercentral help (G202174810) returned only the public landing/sign-in shell via curl and [WF]; IPI/restock text not publicly fetchable.

## 7. Reorder point / safety stock formulas

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Zoho | ROP formula | "To calculate a reorder point with safety stock, multiply the daily average usage by the lead time and add the amount of safety stock you keep." Example: "ROP = (200 x 7) + 1000 = 2400 bottles" | https://www.zoho.com/inventory/academy/inventory-management/what-is-a-reorder-point.html | fetched 10 Dec 2026 (no date) |
| Katana | Restock trigger formula | "Calculated stock = In stock − Committed + Expected − Safety stock level" (restock notification when it reaches zero) | https://support.katanamrp.com/en/articles/7125336-restock-notifications | modified 2025-08-14 |
| Katana | Reorder from Stock screen | "Safety stock level – Your reorder threshold (set per product)" / "If negative (highlighted in red), it's time to reorder." | https://support.katanamrp.com/en/articles/13616974-how-to-replenish-inventory-non-manufacturers-resellers | modified 2026-02-04 |
| Shopify | Safety stock definition | "Safety stock is a small surplus of inventory kept on hand to guard against variability in market demand or supply delays." | https://help.shopify.com/en/manual/inventory-and-locations/fundamentals/understanding-inventory-management | n.d. |

## NOT VERIFIED
- Amazon FBA IPI / restock recommendations (login wall).
- Which Shopify plans get each inventory report beyond the ABC note (Basic/Lite need an app for ABC); no per-plan table on the inventory-reports page. Days-of-inventory-remaining plan availability not stated.
- Whether Shopify native purchase orders/transfers/stock counts have plan restrictions (no plan note found on those pages).
- Inventory Planner own site (inventory-planner.com) — Cloudflare-blocked; rename "Inventory Planner by Sage" not confirmed on a primary page fetched here.
- inFlow, Zoho, Prediko multichannel overselling claims beyond the lines above; Cin7 Core multichannel line (page text only had nav "Manage all channels from one place").
- Shopify help page "last updated" dates (not exposed in .md).
- Zoho/Cin7 in-product reorder-point help docs (Zoho help URLs tried 404'd); formula above is Zoho Academy (vendor-authored educational page, not product help).

---

# Appendix B · Rules research notes


All fetched 10 Dec 2026 with curl (no WebFetch fallback was needed). Raw text is in `C:/Users/pc/AppData/Local/Temp/claude/s/451142287310/scratchpad/inv/raw/`.

## US

| # | Claim | Verbatim | Source (raw file) |
|---|---|---|---|
| 1a | Small business exception, IRC 471(c) | "(c) Exemption for certain small businesses (1) In general In the case of any taxpayer (other than a tax shelter prohibited from using the cash receipts and disbursements method of accounting under section 448(a)(3)) which meets the gross receipts test of section 448(c) for any taxable year— (A) subsection (a) shall not apply with respect to such taxpayer for such taxable year, and (B) the taxpayer's method of accounting for inventory for such taxable year shall not be treated as failing to clearly reflect income if such method either— (i) treats inventory as non-incidental materials and supplies, or (ii) conforms to such taxpayer's method of accounting reflected in an applicable financial statement of the taxpayer with respect to such taxable year or, if the taxpayer does not have any applicable financial statement with respect to such taxable year, the books and records of the taxpayer prepared in accordance with the taxpayer's accounting procedures." | https://www.law.cornell.edu/uscode/text/26/471 (usc471.txt) |
| 1b | Applies to sole proprietors per trade or business | "(3) ... In the case of any taxpayer which is not a corporation or a partnership, the gross receipts test of section 448(c) shall be applied in the same manner as if each trade or business of such taxpayer were a corporation or partnership." | same |
| 1c | IRS plain-language version (2026 Sch C instructions) | "If you are a small business taxpayer, you can choose not to keep an inventory, but you must still use a method of accounting for inventory that clearly reflects income. If you choose not to keep an inventory, you won't be treated as failing to clearly reflect income if your method of accounting for inventory treats inventory as nonincidental material or supplies or conforms to your financial accounting treatment of inventories." | https://www.irs.gov/instructions/i1040sc (2026 Instructions; page updated 03-Dec-2026) (schc.txt) |
| 1d | 2026 threshold: $32 million | "You qualify as a small business taxpayer if you (a) have average annual gross receipts of $32 million or less for the 3 prior tax years (indexed for inflation), and (b) are not a tax shelter (as defined in section 448(d)(3))." | https://www.irs.gov/instructions/i1040sc (schc.txt) |
| 1e | Rev. Proc. 2025-32 sec. .30 | "For taxable years beginning in 2026, a corporation or partnership meets the gross receipts test of § 448(c) for any taxable year if the average annual gross receipts of such entity for the 3-taxable-year period ending with the taxable year which precedes such taxable year does not exceed $32,000,000." | https://www.irs.gov/pub/irs-drop/rp-25-32.pdf (rp2025-32.txt) |
| 1f | Non-incidental supplies = deduct when used | "If you account for inventories as materials and supplies that are not incidental, you deduct the amounts paid to acquire or produce the inventoriable items (treated as materials and supplies) in the year in which they are first used or consumed in your operations." | https://www.irs.gov/instructions/i1040sc |
| 2a | Valuation bases (reg.) | "(c) The bases of valuation most commonly used by business concerns and which meet the requirements of section 471 are (1) cost and (2) cost or market, whichever is lower." | 26 CFR 1.471-2(c): https://www.ecfr.gov/current/title-26/section-1.471-2 (cfr1471-2.txt) and https://www.law.cornell.edu/cfr/text/26/1.471-2 |
| 2b | Physical inventory at reasonable intervals | "The balances shown by such book inventories should be verified by physical inventories at reasonable intervals and adjusted to conform therewith." | 26 CFR 1.471-2(d), same URLs |
| 2c | Consistency | "In respect of normal goods, whichever method is adopted must be applied with reasonable consistency to the entire inventory of the taxpayer's trade or business except as to those goods inventoried under the last-in, first-out method authorized by section 472 ..." | 26 CFR 1.471-2(d) |
| 2d | Unsaleable/damaged goods | "...should be valued at bona fide selling prices less direct cost of disposition ... Bona fide selling price means actual offering of goods during a period ending not later than 30 days after inventory date." | 26 CFR 1.471-2(c) |
| 2e | IRS Pub 538: methods | "The following methods, described below, are those generally available for valuing inventory. Cost. Lower of cost or market. Retail." / "The FIFO (first-in first-out) method assumes the items you purchased or produced first are the first items you sold, consumed, or otherwise disposed of." / "The LIFO (last-in first-out) method assumes the items of inventory you purchased or produced last are the first items you sold..." / "Use the specific identification method when you can identify and match the actual cost to the items in inventory." | https://www.irs.gov/publications/p538 (p538.txt) |
| 2f | Pub 538: physical inventory | "You must take a physical inventory at reasonable intervals and the book amount for inventory must be adjusted to agree with the actual inventory." | https://www.irs.gov/publications/p538 |
| 2g | LIFO needs election | "File Form 970, Application To Use LIFO Inventory Method, or a statement with all the information required on Form 970 to adopt the LIFO method." | Pub 538 |
| 3a | Schedule C Part III COGS (2026 form) | "35 Inventory at beginning of year." / "36 Purchases less cost of items withdrawn for personal use" / "37 Cost of labor..." / "38 Materials and supplies" / "39 Other costs" / "40 Add lines 35 through 39" / "41 Inventory at end of year" / "42 Cost of goods sold. Subtract line 41 from line 40. Enter the result here and on line 4" | https://www.irs.gov/pub/irs-pdf/f1040sc.pdf (2026 form) (f1040sc.txt) |
| 3b | Line 33 methods | Form: "33 Method(s) used to value closing inventory: a Cost b Lower of cost or market c Other (attach explanation)". Instructions: "Your inventories can be valued at cost, the lower of cost or market, or any other method approved by the IRS." | f1040sc.pdf; i1040sc |

Caution: Pub 538 is "Revised: January 2022" (page reviewed 30-Apr-2026) and still says "$26 million or less (indexed for inflation)". Do NOT cite Pub 538 for the threshold; use the 2026 Schedule C instructions or Rev. Proc. 2025-32 ($32M). Also note Rev. Proc. 2025-32 states the $32M test for corporations/partnerships; it applies to sole proprietors via 471(c)(3) (row 1b) and the Sch C instructions (row 1d).

## UK

| # | Claim | Verbatim | Source (raw file) |
|---|---|---|---|
| 4a | Acceptable tax bases | "There are two acceptable valuation bases for stock and work in progress as follows: the lower of cost or net realisable value (CIR v Cock Russell & Co Ltd [1949] 29TC387), see BIM33135, mark to market, see BIM33160." ... "All other bases are not acceptable for tax purposes." | https://www.gov.uk/hmrc-internal-manuals/business-income-manual/bim33115 (bim33115.txt) |
| 4b | NRV = FRS 102 term | "'Net realisable value' is a term used in old UK GAAP and IAS. FRS 102 and FRS 105 use the equivalent term 'estimated selling price less costs to complete'." | BIM33115 |
| 4c | Non-allowable bases | "All bases of stock valuation other than the lower of cost and net realisable value and mark to market are not acceptable for the purposes of Income Tax or Corporation Tax on trade profits." | https://www.gov.uk/hmrc-internal-manuals/business-income-manual/bim33125 |
| 4d | LIFO not allowed for tax | "LIFO is not an allowable method for valuing stock for tax purposes." | https://www.gov.uk/hmrc-internal-manuals/business-income-manual/bim33100 |
| 4e | Stock at beginning and end of period | (quoting Lord Clyde in Whimster & Co v CIR, as cited by HMRC) "the ordinary principles of commercial accounting require that in the profit and loss account of a merchant's or manufacturer's business the values of the stock in trade at the beginning and at the end of the period covered by the account should be entered at cost or market price, whichever is the lower" | https://www.gov.uk/hmrc-internal-manuals/business-income-manual/bim33120 |
| 4f | Retail method acceptable | "...value the items at current selling price less the normal gross profit margin ... This method of valuation is acceptable if it can be demonstrated that it gives a reasonable approximation of the actual cost." | https://www.gov.uk/hmrc-internal-manuals/business-income-manual/bim33135 |
| 5a | Cash basis is default (from 2024-25) | "All eligible businesses (see BIM72010) must start using the cash basis from 6 April 2024, unless they elect to calculate their profits in accordance with generally accepted accounting principles." | https://www.gov.uk/hmrc-internal-manuals/business-income-manual/bim70000 |
| 5b | gov.uk guide | "Cash basis accounting is the standard way to record your income and expenses if you're a sole trader or partnership without corporate partners." / "With cash basis you only record income or expenses when you receive money or pay a bill." / "Some businesses cannot use cash basis, for example, limited companies." | https://www.gov.uk/simpler-income-tax-cash-basis |
| 5c | Stock purchases deducted when paid | Allowable cash-basis expenses include "buying goods for resale"; "Only count the expenses you've actually paid." | https://www.gov.uk/simpler-income-tax-cash-basis/income-and-expenses-under-cash-basis |
| 5d | Expenses = paid in the year | "The total amount of expenses of the trade to be brought into account in calculating profits under the cash basis are those paid during the tax year, subject to any adjustment required or authorised by law." | https://www.gov.uk/hmrc-internal-manuals/business-income-manual/bim72030 |
| 5e | Stock only valued on cessation | "If a person to whom cash basis applies for a tax year permanently ceases carrying on a trade in that tax year, the value of any trading stock at the time of cessation is brought into account as a receipt." | https://www.gov.uk/hmrc-internal-manuals/business-income-manual/bim72025 (cites S97A, S97B ITTOIA 2005) |
| 5f | When you might choose accruals | "You might choose this method if your business: is complex, for example, it has high levels of stock" | https://www.gov.uk/simpler-income-tax-cash-basis |
| 6a | FRS 102 13.4 | "13.4 An entity shall measure inventories at the lower of cost and estimated selling price less costs to complete and sell." | FRS 102 (September 2024 edition), https://www.frc.org.uk/documents/7668/FRS_102_September_2024_tmKYWO6.pdf (frs102.txt) |
| 6b | FRS 102 13.18 | "An entity shall measure the cost of inventories, other than those dealt with in paragraph 13.17, by using the first-in, first-out (FIFO) or weighted average cost formula. ... The last-in, first-out method (LIFO) is not permitted by this FRS." | same |
| 6c | FRS 102 13.19 impairment | "Paragraphs 27.2 to 27.4 require an entity to assess at the end of each reporting period whether any inventories are impaired, ie the carrying amount is not fully recoverable (eg because of damage, obsolescence or declining selling prices)." | same |
| 7 | Companies Act 2006 s.386(4) | "(4) If the company's business involves dealing in goods, the accounting records must contain— (a) statements of stock held by the company at the end of each financial year of the company, (b) all statements of stocktakings from which any statement of stock as is mentioned in paragraph (a) has been or is to be prepared, and (c) except in the case of goods sold by way of ordinary retail trade, statements of all goods sold and purchased, showing the goods and the buyers and sellers in sufficient detail to enable all these to be identified." | https://www.legislation.gov.uk/ukpga/2006/46/section/386 (ca386.txt) |

## NOT VERIFIED / caveats

- Item 4, second half: no HMRC page found stating in its own words "stock must be valued at the end of the period" as a rule. Only the Whimster quote in BIM33120 (4e) and CA 2006 s.386(4)(a) for companies (7). Say "at the end of the period" only with those citations.
- Item 5: the gov.uk cash basis guide does not mention "unsold stock" directly. That unsold stock at year end is not valued (cost deducted when paid) is an inference from 5c/5d plus 5e (stock valued only on cessation). The statutory sections (ITTOIA 2005 s.97A/97B, cash basis expense rules) were not fetched.
- FRS 102 effective date for the Sept 2024 edition (periods beginning on or after 1 January 2026) appears in the PDF but was not checked line by line.
- Item 8 skipped as instructed (Wayfair, GPSR).
- Pub 538 threshold ($26M) is out of date; see caution above.
