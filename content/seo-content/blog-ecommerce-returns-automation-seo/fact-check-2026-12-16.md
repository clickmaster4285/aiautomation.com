# Fact check: ecommerce-returns-automation (16 Dec 2026)

Article: `content/blog/ecommerce-returns-automation.ts`. Each source was fetched on 16 Dec 2026 and checked directly. The 06-evidence notes were not relied on.
Method: curl and text extraction for shopify.dev, WooCommerce, BigCommerce, Stripe, legislation.gov.uk, WA AG, OWASP, the NIST PDF (pdftotext), the NRF page and report PDF (pdftotext), and Dickinson Wright. help.shopify.com returns HTTP 403 to curl, so those pages were read with the fetch tool. Curly and straight quotes are treated as the same.

## Claims table

| # | Claim in article | Source | Verdict | Fix |
|---|---|---|---|---|
| 1 | Shopify self-serve: customers request, “you can approve or decline the request” in the admin | SHOP_SELF_SERVE (“Managing self-serve returns and cancellations”) | Verified. Verbatim: “You can approve or decline the request in your Shopify admin.” The page does not mention auto-approval, and the article does not claim it | None |
| 2 | Shopify return rules: return window, final sale, percentage restocking fee, return shipping fee; quote “can’t submit return or cancellation requests for final sale items.” | SHOP_RULES | Verified. Verbatim: “Your customers can’t submit return or cancellation requests for final sale items.” The restocking fee is “a percentage of the return”. The rule list also includes window overrides. The page H1 is “Setting up return and cancellation rules”, which differs slightly from the source label | Optional label tweak (O6) |
| 3 | “You can’t cancel or reverse a refund after you initiate a refund from your Shopify admin.” | SHOP_REFUNDS | Verified, verbatim | None |
| 4 | Shopify lets you refund to the original payment method, store credit or both | SHOP_REFUNDS | Verified. Verbatim: “you can refund to the original payment method, store credit, or both.” The page also says “Some payment methods can’t be refunded to the original payment method.” | Optional (O4) |
| 5 | Shopify Flow Return requested trigger fires when a customer requests a return through self-serve returns | SHOP_FLOW | Verified. Verbatim: “The Return requested trigger starts a workflow when a return is requested by a customer using self-serve returns.” | None |
| 6 | ReturnStatus uses “exactly these five”: requested, open, declined, closed, canceled | SHOP_STATUS (API 2026-10) | Verified. The valid values are exactly CANCELED, CLOSED, DECLINED, OPEN and REQUESTED | None |
| 7 | Dispositions: restocked, not restocked, processing required and “missing”, meaning “an item that was expected but absent.” | SHOP_DISPOSITION | Verified. The enum has exactly these four values. The MISSING description is verbatim | None |
| 8 | “In Shopify, refunds are issued after that step: ‘After you receive and inspect your return items, you need to process your return.’” | SHOP_PROCESS | **Partly.** The quote is verbatim. However, the quote is about processing the return, not about refunds. The same page says: “When you process a return, you can issue a refund immediately or choose to issue a refund later.” The returns overview (SHOP_RETURNS) is the page that says “issue refunds after inspecting the returned items.” | **Required fix 2** |
| 9 | Shopify webhooks may be delivered more than once; quote “Process webhooks using idempotent operations so that receiving the same webhook twice doesn’t produce a different outcome.” | SHOP_WEBHOOKS | Quote verified verbatim. **The URL is mislabeled:** `/docs/apps/build/webhooks/ignore-duplicates` returns 301 to `/docs/apps/build/webhooks/verify-deliveries` (page title “Verify webhook deliveries”, section `#ignoring-duplicates`). That page does not cover “out of order” delivery. The ordering statement (“Shopify doesn’t guarantee ordering within a topic…”) is on `/docs/apps/build/webhooks` | **Required fix 3**; optional O2 |
| 10 | WooCommerce: “manual refunds do not refund the customer via the payment gateway”; automatic refunds need a compatible gateway | WOO_REFUNDS | Verified. Verbatim: “Manual refunds do not refund the customer via the payment gateway.” and “your customer must have paid via a compatible payment gateway.” The page H1 is “Refunding orders in WooCommerce” | Optional label tweak (O6) |
| 11 | BigCommerce lists “Refunding items via return request is not supported” among its limitations | BC_REFUNDS | Verified. The sentence is verbatim and sits in the “Limitations” section | None |
| 12 | BigCommerce lets customers submit return requests from their account but does not generate return labels from the control panel | BC_RETURNS | Verified. The page says customers can submit return requests “from their storefront account area” once returns are enabled, and that “BigCommerce does not generate return labels from the control panel, you can use apps…” | Optional (O5) |
| 13 | Stripe: refund seen “approximately 5-10 business days later, depending upon the bank”; refunds go only to the original payment method; a refund can fail | STRIPE_REFUNDS | Verified. All three statements are on the page, the quoted one verbatim. The page also allows cancelling eligible card refunds within 30 minutes, which is consistent with “hard to undo” | None |
| 14 | Stripe idempotency keys let you retry “without accidentally performing the same operation twice,” “but expire after 24 hours” | STRIPE_IDEMPOTENCY | **Partly.** The quote is verbatim. Stripe actually says “For API v1, Stripe automatically removes keys after they’re at least 24 hours old.” That means keys are removed at some point after 24 hours, not at exactly 24 hours, and the statement is limited to API v1 | **Required fix 6** |
| 15 | UK: “for most goods bought online, the refund is due within 14 days of receiving the goods back or, if earlier, of the customer supplying evidence of having sent them” | UK_CCR_34 | **Partly.** Reg 34(5) is quoted correctly. But it applies only when the consumer cancels a distance contract under the Regulations, and only “if… the trader has not offered to collect the goods”. Otherwise reg 34(6) sets 14 days from being informed of the cancellation. Reg 28 excludes some goods (for example personalized goods and goods that deteriorate rapidly). “For most goods bought online” overstates the scope, because the rule covers only change-of-mind cancellations within the cancellation period, not every return | **Required fix 1** |
| 16 | WA AG: “no law requires sellers to accept items for refund, exchange or credit unless merchandise is defective or misrepresented.” | WA_AG | Verified verbatim. The full sentence begins “But apart from those situations” (telemarketing and door-to-door sales), and that qualifier is dropped. The article attributes the quote to Washington, so it is not presented as a universal US rule | Optional (O3) |
| 17 | OWASP excessive agency is the weakness that lets damaging actions happen after unexpected or manipulated model output; quote “Implement authorization in downstream systems rather than relying on an LLM to decide if an action is allowed or not.” | OWASP_LLM06 | Verified. The definition paraphrase is faithful (“unexpected, ambiguous or manipulated outputs”). The quote is verbatim, from the “Complete mediation” mitigation | None |
| 18 | OWASP prompt injection: user prompts can “alter the LLM’s behavior or output in unintended ways.” | OWASP_LLM01 (title “LLM01:2025 Prompt Injection”) | Verified, verbatim | None |
| 19 | NIST confabulation: “the production of confidently stated but erroneous or false content” | NIST AI 600-1 PDF | Verified, verbatim | None |
| 20 | NRF/Happy Returns 2025 defines return fraud as when “a customer purposefully exploits a retailer’s return process,” separate from returns abuse such as wardrobing | NRF report PDF | Verified. Verbatim: “Retail return fraud occurs when a customer purposefully exploits a retailer’s return process.” and “Returns abuse seeks to exploit a retailer’s return policy, as in the case of wardrobing.” | None |
| 21 | “large US merchants that track it estimated fraudulent returns at 9% of returns on average” | NRF report PDF, p.19 | Verified (faithful). PDF: “Among those that track these incidents, fraudulent returns -- which exclude bracketing and wardrobing -- are estimated to account for 9% of returns on average in 2025.” The sample is 358 ecommerce professionals at US merchants with $500M+ revenue. The landing page itself uses looser wording (“the report found 9% of all returns are fraudulent”). The article correctly follows the report’s framing | Optional (O1) |
| 22 | NRF landing URL `https://nrf.com/research/2025-retail-returns-landscape` | NRF | Verified. Returns 200 with the title “2025 Retail Returns Landscape \| NRF”. Its “DOWNLOAD REPORT” button returns the same PDF byte-for-byte (`a-us.storyblok.com/.../2025-retail-returns-landscape.pdf`), and no form gates the download | None |
| 23 | Moffatt v. Air Canada (2024): a BC tribunal held the airline liable after its website chatbot gave wrong information about a fare refund policy | Dickinson Wright | Verified. The decision is dated 14 Feb 2024 by the BC Civil Resolution Tribunal. The chatbot wrongly said a bereavement fare could be applied retroactively, and the customer claimed a partial refund. “Fare refund policy” is a fair paraphrase; “bereavement fare policy” is more precise | Optional (O7) |
| 24 | Worked example arithmetic: $36 − $6 = $30 | Internal | Verified | None |
| 25 | Day numbers vs 30-day window (request day 3, scan day 5, received day 9) | Internal | Verified. Everything falls within the window, which is checked at request on day 3 | None |
| 26 | Lamp $120 vs $100 damage rule and $150 auto-approval | Internal | Consistent. $120 is under $150, but the damage-over-$100 rule routes the lamp to review. However, the $100 rule and the $6 fee are described as part of “the sample policy above”, and **neither appears in the eligibility table or the approval matrix** | **Required fix 5** |
| 27 | AI agent table: “Do not use it for: Issuing refunds without limits or overriding policy” | Internal and scope | **Implies an AI agent may issue refunds within limits.** That contradicts the FAQ (“approval should come from rules you have written or from a person”) and the file’s scope note (Clickmasters does not build AI that decides refunds) | **Required fix 4** |
| 28 | Approval vs refund kept separate | Internal | Verified. The Decide and Resolve rows are separate, a key takeaway states the difference, and the matrix says “refunds after receipt” | None |
| 29 | Illustrative thresholds labeled | Internal | Verified. Both tables’ captions say “Illustrative”, “sample policy” or “examples each business must set”, and the worked example says “hypothetical” | None |
| 30 | British spellings | Internal | None found. The article uses authorization, summarized, color, catalog and canceled | None |
| 31 | Sources list: every source used? | Internal | **SHOP_RETURNS (“Returns and exchanges”) is listed but never cited in the body.** Required fix 2 cites it, which resolves this. All other sources are cited | Required fix 2 (or remove the source) |

## Required fixes

Old text is shown exactly as it appears in the .ts source.

**1. UK statement (scope and exceptions).**
Old:
```
In the UK, for most goods bought online, the refund is due within 14 days of receiving the goods back or, [if earlier, of the customer supplying evidence of having sent them](
```
New:
```
In the UK, when a customer cancels an online order within the statutory cancellation period and you have not offered to collect the goods, the refund is due within 14 days of receiving the goods back or, [if earlier, of the customer supplying evidence of having sent them](
```
And old:
```
), so a workflow that always waits for inspection can miss the deadline. In the US,
```
New:
```
), so a workflow that always waits for inspection can miss the deadline. Some goods, such as personalized or perishable items, are excluded from that cancellation right. In the US,
```

**2. Shopify processing sentence (refund timing misattributed; also cites the unused SHOP_RETURNS).**
Old:
```
In Shopify, refunds are issued after that step: “After you receive and inspect your return items, you need to [process your return](' +
            SHOP_PROCESS +
            ').”',
```
New:
```
Shopify’s [returns overview](' +
            SHOP_RETURNS +
            ') describes issuing “refunds after inspecting the returned items,” and its guide says: “After you receive and inspect your return items, you need to [process your return](' +
            SHOP_PROCESS +
            ').” The refund can be issued when the return is processed or later.',
```

**3. Shopify webhook source URL and label (old URL 301-redirects to a differently titled page).**
Old:
```
const SHOP_WEBHOOKS = 'https://shopify.dev/docs/apps/build/webhooks/ignore-duplicates';
```
New:
```
const SHOP_WEBHOOKS = 'https://shopify.dev/docs/apps/build/webhooks/verify-deliveries#ignoring-duplicates';
```
Old:
```
{ label: 'Shopify Dev, Ignore duplicate webhooks', url: SHOP_WEBHOOKS, checked: '2026-12-16' },
```
New:
```
{ label: 'Shopify Dev, Verify webhook deliveries: ignoring duplicates', url: SHOP_WEBHOOKS, checked: '2026-12-16' },
```

**4. AI agent row: remove the implication that an AI agent may issue refunds within limits.**
Old:
```
'Issuing refunds without limits or overriding policy'
```
New:
```
'Approving returns or refunds, or overriding policy'
```

**5. Worked example: the $100 damage rule and $6 fee are not in “the sample policy above”.**
Old:
```
A US home goods store uses the sample policy above: a 30-day window, automatic approval up to $150, a photo for damage claims, damaged items over $100 reviewed by an agent, and a $6 label fee for change-of-mind returns.
```
New:
```
A US home goods store uses the sample policy above (a 30-day window, automatic approval up to $150 and a photo for damage claims) plus two example rules of its own: damaged items over $100 are reviewed by an agent, and change-of-mind returns carry a $6 label fee.
```

**6. Stripe idempotency key lifetime.**
Old:
```
but expire after 24 hours, so keep your own “refund issued” record too.
```
New:
```
but Stripe can remove API v1 keys once they are 24 hours old, so keep your own “refund issued” record too.
```

## Optional fixes

- **O1 (NRF framing).** Old: `estimated fraudulent returns at 9% of returns on average.` New: `estimated fraudulent returns, excluding bracketing and wardrobing, at 9% of returns on average in 2025.`
- **O2 (out-of-order webhooks).** “webhooks can arrive twice or out of order” is not supported by the cited page. Either add a source, `const SHOP_WEBHOOK_ORDER = 'https://shopify.dev/docs/apps/build/webhooks';` (the page says “Shopify doesn’t guarantee ordering within a topic, or across different topics for the same resource.”), with a sources entry labeled `Shopify Dev, About webhooks (event ordering)`; or change `webhooks can arrive twice or out of order.` to `webhooks can arrive twice.`
- **O3 (WA AG qualifier).** Old: `Washington’s Attorney General, for example, says [“no law` New: `Washington’s Attorney General, for example, says that apart from a few cases such as telemarketing and door-to-door sales, [“no law`
- **O4 (Shopify original payment method).** Old: `It also lets you refund to the original payment method, store credit or both.` New: `It also lets you refund to the original payment method, store credit or both, although some payment methods can’t be refunded to the original method.`
- **O5 (BigCommerce labels).** Old: `') from the control panel. Check what` New: `') from the control panel; apps can add them. Check what`
- **O6 (source labels matching page titles).** `'Shopify Help Center, Return and cancellation rules'` → `'Shopify Help Center, Setting up return and cancellation rules'`; `'WooCommerce, WooCommerce Refunds'` → `'WooCommerce, Refunding orders in WooCommerce'`.
- **O7 (Moffatt precision).** Old: `wrong information about a fare refund policy.` New: `wrong information about its bereavement fare refund policy.`
- **O8 (AI triggering refunds).** Old: `An AI system can only trigger a refund if the connected platform, its permissions and your rules allow it, and that permission should be narrow.` New: `An automated refund step can only run if the connected platform, its permissions and your rules allow it, and that permission should be narrow and held by the workflow, not the AI model.`
- **O9 (matrix and damage claims).** The approval matrix has no row for damage claims, so the lamp case relies only on the example’s own rule. Consider adding the row `['Damage claim', 'Example: over $100', 'Support agent', 'Attaches photo and summary; waits for decision']`.
