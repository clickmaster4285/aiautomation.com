# 11 · Page content: /products/ai-ecommerce-automation/ai-product-recommendation-software

Generated from `content/products/ai-ecommerce-automation/ai-product-recommendation-software.ts`. Do not edit by hand.

**Title:** AI Product Recommendation Software for Stores | Clickmasters  
**Meta:** AI product recommendation software for small stores: built-in vs apps vs email, cold start, merchandising rules, placement, honest measurement and consent.

# AI Product Recommendation Software That Shows the Right Next Product

AI product recommendation software picks the products shown under “You might also like”, “Pair it with” and “Recommended for you”, on your store and in your emails. For a small store, the built-in tools are often enough, and the rules you set matter more than the algorithm. This page covers the options, how they choose, cold start, merchandising rules, placement, email, measuring honestly and consent.

## What Is AI Product Recommendation Software?

AI product recommendation software chooses which products to show a shopper next: similar items on a product page, add-ons in the cart, items bought together, and products picked for each customer in an email. A product recommendation engine does this from data: what sells together, what people view, and what products have in common in their descriptions, tags and collections. The “AI” part is usually a statistical model trained on your store’s orders and browsing; the rest is rules that you, the merchant, set.

Ecommerce product recommendations come from three places in a small store. The store platform itself, such as Shopify’s Search & Discovery app or WooCommerce’s linked products. A dedicated app that adds widgets, rules and testing. And the email platform, such as Klaviyo or Mailchimp, which fills product blocks in emails. Most stores already have the first and third, and should use them well before buying the second.

Recommendations shown without a conversation are this page’s subject. A chat helper that asks questions and suggests products is covered on [AI shopping assistant](/products/ai-ecommerce-automation/ai-shopping-assistant); choosing tools across the whole store is on [AI ecommerce automation software](/products/ai-ecommerce-automation/ai-ecommerce-automation-software), and the wider picture on [AI e-commerce automation](/products/ai-ecommerce-automation). Clickmasters does not sell a recommendation engine. We help you choose and configure the tools you have or need, prepare the product data they read, write the rules and measure the result.

- The same few best sellers appear under every product.
- Out-of-stock, discontinued or wrong-size items get recommended.
- Nobody has set complementary products, so only lookalikes show.
- Emails suggest the product the customer bought last week.
- The app reports large “recommendation revenue”, and nobody knows what it means.

## How a Product Recommendation Engine Chooses

There are two main methods, and most tools blend them. Collaborative filtering vs content-based filtering is the core distinction. Collaborative filtering looks at behaviour: people who bought or viewed this also bought or viewed that. Content-based filtering looks at the products themselves: shared categories, tags, attributes, descriptions or even images. Algolia’s Recommend product says plainly that it uses both, and its “Looking similar” model works from product images alone, without any shopper events.

Shopify describes its own automatic recommendations the same way. They are based on products commonly purchased together, products with a similar description, and products in related collections. Purchase history needs previous sales; description matching is only available to stores with an English storefront; related collections are used when the other two are not available. WooCommerce’s related products are simpler still: they are generated from the categories or tags a product shares with others. Behaviour needs volume; content needs good product data. A small store usually has more of the second than the first.

- **Bought Together:** Behaviour: items that appear in the same orders.
- **Viewed Together:** Behaviour: items people browse in the same visit.
- **Similar Products:** Content: shared tags, attributes, descriptions or images.
- **Popular Products:** Best sellers or trending items, the usual fallback.

## What Good Product Recommendation Software Does

Use this list to judge the tools you already have before trialling an app. Most of these depend on clean, consistent product data: tags, attributes, collections and images. Bringing catalog data into that shape is covered by our [data and integration](/services/data-and-integration) work.

- **Related Products:** Alternatives to the item viewed, for shoppers still deciding.
- **Complementary Products:** Add-ons that go with the item, chosen or learned.
- **Cart Cross-Sells:** Suggestions based on what is already in the cart.
- **Manual Picks:** Your own choices, shown alone or ahead of automatic ones.
- **Exclusions:** Products, tags or collections that are never recommended.
- **Stock Awareness:** Sold-out items left out, or shown only where you allow.
- **Fallbacks:** Best sellers or collections when data is thin.
- **Email Feeds:** Per-customer product blocks in campaigns and flows.
- **Purchase Exclusions:** Items the customer already bought kept out of emails.
- **Placement Control:** Different logic on the product page, cart and email.
- **Testing:** A control and one or two variants, compared fairly.
- **Reporting:** Clicks, add-to-carts and orders, with the window stated.

## How to Set Up Product Recommendations

The order matters: data and rules first, placement second, measurement from day one. These are the steps we follow.

1. **1. Audit What You Have:** Which recommendation sections the theme, apps and emails already show.
2. **2. Fix Product Data:** Consistent tags, attributes, collections and images.
3. **3. Set Complementary Picks:** Hand-pick add-ons for the products that sell most.
4. **4. Write the Rules:** Exclusions, stock thresholds, margin floors and caps.
5. **5. Place Them:** Related on product pages, add-ons in the cart, picks in email.
6. **6. Measure Fairly:** Events tracked, a holdout or test where traffic allows.
7. **7. Review Monthly:** Check what is shown, retire stale picks, update rules.

## What Changes With Well-Run Recommendations

Personalized product recommendations are worth having when they are relevant, in stock and measured honestly. These are the changes to look for.

- **Relevant Add-Ons:** Shoppers see what goes with the item, not just lookalikes.
- **No Dead Ends:** Sold-out and discontinued items stop appearing.
- **Variety:** Fewer repeats of the same best sellers on every page.
- **Better Emails:** Product blocks that skip what the customer already owns.
- **Margin in View:** Rules that favour products you can afford to promote.
- **Numbers You Trust:** Results read against a control, not only attributed revenue.

## Rule-Based vs AI Product Recommendations

The question of rule-based vs AI product recommendations is less either/or than it sounds. Rules are what you decide: these chargers go with this phone, never show gift cards, hide anything under five in stock. AI is what the software learns from data: shoppers who bought this kettle often bought this descaler. Every serious tool combines them. Rebuy describes its data sources as the rules engine behind every widget, each rule following an IF, THEN RETURN structure; Algolia lets you pin, hide, boost and bury items on top of its models; Nosto has inclusion and exclusion filters and global exclusions.

For a small store the balance usually tips towards rules at first. Manual complementary picks for your top products, plus automatic related products, beat a model that has too few orders to learn from. As orders build up, let the model take more of the work, while the rules keep it away from mistakes. Shopify’s automatic recommendations cannot be edited, but you can add your own, show only yours, or show yours ahead of the automatic ones, and you can hide automatic results product by product.

**AI does:**
- Finds products often bought or viewed together
- Matches similar products by attributes and descriptions
- Ranks best sellers and trending items
- Picks per-customer products for email blocks
- Retrains as new orders and views arrive
- Falls back to popular items when data is thin

**People do:**
- Choose complementary products for key items
- Write exclusions, stock and margin rules
- Decide where each type of suggestion appears
- Check that recommendations make sense
- Read results against a fair comparison

## Recommendation Engine Cold Start: When You Have Little Data

Recommendation engine cold start is the problem of new products, new visitors and new stores: there is no behaviour to learn from yet. Vendors publish what their models need, and the numbers are worth reading before buying. Algolia’s “Frequently bought together” model needs at least 1,000 conversion events containing two or more items, its “Related items” model 10,000 click and conversion events, and “Trending items” 250 conversion events, looking back over 30 days and extending to 90 when that is not enough. Mailchimp shows purchase history recommendations only if the store sold at least 10 products to at least 50 customers, with 500 orders in the last year, and it can take up to 7 days after connecting a store. Klaviyo says its AI recommendation model typically takes 2 days to a week to train.

So product recommendations for small stores lean on what does not need volume. Content-based similarity from good tags and attributes; collections; manual complementary picks; best sellers as a fallback; and new arrivals placed on purpose rather than waiting for a model to notice them. Shopify does not publish a minimum, saying only that the purchase history strategy needs previous sales; when it has none, it uses descriptions, then related collections. Klaviyo falls back to the secondary recommender you choose, such as best-selling or most viewed products. Pick the fallback deliberately, because for a small store it may be what most shoppers see.

- **Read the Minimums:** Vendors publish the events or orders their models need.
- **Content First:** Good tags and attributes work from day one.
- **Choose the Fallback:** Best sellers, most viewed or a collection, on purpose.
- **Place New Products:** New arrivals need a slot, not a wait for data.

## Shopify Product Recommendations: Related vs Complementary Products

Shopify product recommendations come in two intents, and the difference between related vs complementary products decides where each belongs. Related products are similar to the one viewed, potential substitutes for a “You might also like” section. Complementary products are often bought in addition to it, add-ons for a “Pair it with” section. Only related recommendations are generated automatically; complementary ones must be set up by hand in the Shopify Search & Discovery app, up to 10 per product. You can also pick up to 10 related products yourself, and bulk-edit these settings with metafields. Your theme must include the related and complementary sections, and you add them to product pages.

Shopify applies its own eligibility rules. A recommended product cannot be sold out, though related products can still show if “continue selling when out of stock” is on, while complementary products must have inventory above zero, and it cannot already be in the visitor’s cart. Automatic recommendations change frequently. On WooCommerce, you choose upsells and cross-sells for each product in the Linked Products tab: upsells are alternatives shown instead of the item viewed, typically higher priced; cross-sells are complementary products shown based on the cart. Related products are generated from shared categories and tags and cannot be chosen directly, so the way to influence them is to tidy your categories and tags. WooCommerce also notes that the order you select products in does not guarantee the display order.

- **Related = Substitutes:** Similar items for shoppers still choosing.
- **Complementary = Add-Ons:** Set by hand on Shopify, up to 10 per product.
- **Theme Sections Needed:** Shopify themes must include the sections.
- **WooCommerce Linked Products:** Upsells and cross-sells by hand; related from tags.

## When a Recommendation App Is Worth It

Apps add what the built-in tools lack: more placements (cart drawer, checkout, post-purchase, thank-you page), richer rules, frequently bought together recommendations shown as bundles, and built-in testing. Rebuy’s listing describes AI-powered recommendations and search across cart, checkout, post-purchase upsells and A/B testing. Nosto describes total control over product rankings. Also Bought, by Code Black Belt, analyses sales history and offers automatic, manual, last-seen and collection-based recommendation types. Algolia offers Recommend alongside its search.

Check an app’s status before committing. LimeSpot, long a familiar name, is not currently available on the Shopify App Store, according to its listing there, although its own site still shows a Shopify rating. Ask any vendor how cross-sell and upsell recommendations are chosen, what data they need, how rules and exclusions work, how attribution is counted, and what happens to your theme when you uninstall. If the honest answer is that your order volume is below what its models need, the built-in tools plus good rules are the better choice for now.

- **More Placements:** Cart, checkout, post-purchase and thank-you pages.
- **Richer Rules:** Conditions, exclusions and fallbacks per widget.
- **Built-In Testing:** Control and variants, if your traffic supports them.
- **Check Status:** Listed, maintained and clean to uninstall.

## Product Recommendation Rules: What Never Gets Shown

Good product recommendation rules are mostly about what must never appear. Sold-out and discontinued items; gift cards, samples and spare parts sold only for repairs; products the shopper already has in the cart or has just bought; items with high return rates; and anything that is not compatible with the product being viewed. Then come the positive rules: a margin floor so low-margin items are not pushed, caps so one brand or category does not fill every slot, and seasonal overrides for promotions.

Stock rules depend on stock records you can trust. A product with three units left recommended across the whole store can sell out in hours and leave shoppers with an error at checkout. Accurate stock counts, low-stock thresholds and slow-mover lists come from [AI inventory management software](/products/ai-ecommerce-automation/ai-inventory-management-software), and slow movers are a good candidate for a deliberate slot rather than a blanket boost. Write the rules down, give them an owner, and review them each month or before each sale.

- **Exclude:** Sold out, discontinued, gift cards, samples, already bought.
- **Compatible Only:** Add-ons that fit the model or size viewed.
- **Margin Floor:** Do not push products you lose money on.
- **Owner and Review:** Rules written down and checked monthly.

## Where to Place Product Recommendations

Where to place product recommendations depends on what the shopper is doing. On a product page, a shopper is still deciding, so related products help, and complementary products help once they are close to buying. In the cart, the item is chosen, so add-ons and accessories fit, not alternatives that reopen the decision. After purchase, on the thank-you page or in the confirmation email, consumables and accessories for what was just bought make sense. On the home page and in collections, best sellers and new arrivals do more than personal picks for a first-time visitor.

Use different logic for each placement, and fewer slots rather than more: two clear sections with four products each are easier to judge than six carousels. Shopify’s complementary block lets you choose to show between 1 and 10 products. Check every placement on a phone, where a carousel below the fold may never be seen.

- **Product Page:** Related while deciding, complementary near the buy button.
- **Cart:** Add-ons and accessories, not alternatives.
- **After Purchase:** Consumables and accessories for what was bought.
- **Home and Collections:** Best sellers and new arrivals for new visitors.

## Email Product Recommendations

Email product recommendations have one advantage over on-site ones: the email platform already knows each customer’s orders. In Klaviyo, product feeds use your catalog and customer behaviour, such as viewed or purchased products, and you can include or exclude products by category, price, stock level and engagement. Recently viewed and added-to-cart feeds look at the last 90 days; best sellers can be ranked over 90 days or, with more weight on recent purchases, 3 days, which is what Klaviyo used to call “trending”. Its “Products a customer may also like” option uses collaborative filtering. Items without images and items the recipient has already bought do not appear, and viewed-product recommendations need Viewed Product tracking set up.

Mailchimp’s purchase history recommendations rank up to 10 products for each subscribed contact but cannot be customised or filtered, so check what they show; its best sellers block shows the 15 most popular products from the last 30 days, leaving out out-of-stock items and items without images. Keep email and on-site suggestions consistent, so the email does not push what the product page has stopped showing. Building email flows around these blocks is covered on [AI email automation](/products/ai-marketing-automation/ai-email-automation), and the wider picture on [AI marketing automation](/products/ai-marketing-automation) and [marketing automation](/solutions/marketing-automation).

- **Feeds With Filters:** Category, price, stock and engagement filters in Klaviyo.
- **Skip What They Own:** Already-purchased items left out.
- **Tracking First:** Viewed-product events must be set up.
- **Consistent With Site:** Email and store show the same rules.

## A/B Testing Product Recommendations Honestly

Every tool counts its own success, and they count differently. Shopify’s “Product recommendation conversions over time” report counts sessions in which a product was bought after being added to the cart following a click on a recommendation in that session, and it needs product URLs in the format the API specifies. Rebuy sets a cookie for a 24-hour attribution window after a click; an item added to the cart in that window keeps its attribution even if the purchase happens two days later. Klaviyo uses last-touch attribution with a default of 5 days for email clicks and opens. The same sale can be credited to several tools, and a shopper who clicks a recommendation may have bought the product anyway.

A/B testing product recommendations is the fair way to judge them: a control without the widget, or with a simple best-seller list, against the version you want to test. Rebuy lets you test a control against at most two variations, recommends at least one to two weeks, and warns that low-traffic sites may struggle to reach significance; the winner is then used for all traffic automatically. With small traffic, test one change at a time, run longer, and judge on order value and margin, not on clicks. GA4 can record the events you need, such as view_item_list, view_item, add_to_cart and purchase, but these ecommerce events must be set up; they are not sent automatically. A short monthly summary can be built with [reporting automation](/solutions/reporting-automation).

- **Know the Window:** Session, 24 hours or 5 days, depending on the tool.
- **Use a Control:** No widget or a simple best-seller list.
- **One Change at a Time:** Small traffic needs longer, simpler tests.
- **Margin Over Clicks:** Judge on order value and margin.

## Product Recommendations, GDPR Consent and Privacy

Personal recommendations based on browsing usually rely on cookies or similar storage on the shopper’s device. In the EU, the ePrivacy Directive allows that storage only with consent, after clear and comprehensive information, unless it is strictly necessary for a service the user asked for. In the UK, since 5 February 2026, PECR says storage or access needs consent unless an exception in Schedule A1 applies: strictly necessary storage, which includes keeping a record of selections a visitor makes on a website, and two newer exceptions, for statistics used to improve the service and for adapting the website’s appearance or functionality to the visitor’s preferences, each with clear information and a simple, free way to object. Whether a given recommendation set-up fits an exception is a question for your adviser. The practical design is the same everywhere: product recommendations GDPR consent handled through your cookie banner, with non-personal recommendations, such as related products and best sellers, for visitors who decline.

Email recommendations from purchase history are profiling for direct marketing. Under the UK GDPR, people can object at any time to processing for direct marketing, including related profiling, and the processing must then stop. In the EU, if a price is ever personalised on the basis of automated decision-making, the Consumer Rights Directive requires traders to tell consumers before they are bound; we do not set up personalised pricing. The DSA’s duty to explain recommender systems applies to online platforms, such as marketplaces, and Article 19 exempts micro and small platforms from that section; a single-seller shop is generally not an online platform in the DSA’s sense. Seller obligations by country are covered on [AI automation for e-commerce businesses](/industries/ai-automation-for-ecommerce).

- **Consent-Aware Fallback:** Non-personal suggestions when visitors decline.
- **UK Exceptions Since 2026:** Strictly necessary, statistics, appearance; check with an adviser.
- **Honour Objections:** Marketing profiling stops when a customer objects.
- **No Personalised Prices:** EU law requires disclosure; we do not set them up.

## What Product Recommendations Cost

Cost depends on where the recommendations come from. Built-in store features are part of the platform or its own apps; check that your plan and theme support them. Email-platform recommendations come with the email plan you already pay for. Dedicated apps bill in different ways, so check what the bill is based on, such as a flat plan, order volume or revenue, and how it grows as the store does.

The larger cost is usually time: setting complementary picks, cleaning tags and attributes, writing rules, and checking results each month. That is the work we do, and it is quoted in writing after the audit. We do not quote third-party prices on this page, because they change; check each vendor’s current pricing before choosing.

- **Built-In:** Comes with the platform; may need theme support.
- **Email Platform:** Part of the email plan you already have.
- **Apps:** Check the billing basis and how it scales.
- **Time:** Data, rules and reviews are the larger cost.

## Example: A Bike Parts Shop With 400 Products

An illustration, not a client case. A UK online bike parts shop on Shopify sells about 400 products: tyres, inner tubes, chains, brake pads, tools and lights. Its product pages show automatic related products, which often suggest a road tyre under a mountain bike tyre and inner tubes in the wrong valve type. Its emails recommend best sellers to everyone. Order volume is modest, well below what the larger recommendation models say they need.

Tags are cleaned first: wheel size, tyre width, valve type and bike type on every relevant product. Complementary products are set by hand for the top 50 products, with matching inner tubes under each tyre and the right pads under each brake. Rules exclude workshop-only parts and anything with fewer than three in stock. In Klaviyo, a post-purchase flow suggests consumables for what was bought, with items already purchased excluded, and a shopper who objects to marketing is removed from it. Where the email platform supports split tests, a share of recipients gets the best-seller block instead, as a control, so the team can see whether the personal block does better. Order checks around these sales are covered on [AI order processing automation](/products/ai-ecommerce-automation/ai-order-processing-automation), and choosing the email tools themselves on [AI marketing automation software](/products/ai-marketing-automation/ai-marketing-automation-software).

- **Starting Point:** Wrong-fit related items; best sellers to everyone.
- **Data First:** Wheel size, width, valve and bike type on every product.
- **Hand-Picked Add-Ons:** Complementary picks for the top 50 products.
- **Holdout in Email:** A best-seller control group to compare against.

## When Product Recommendations Will Not Help

Recommendations help when a store has a range to explore and products that go together. They help less for a store with a handful of products, where every product page can simply link to the others, and for one-off purchases with no natural add-ons. They do harm when product data is too thin to tell compatible from incompatible items, or when nobody checks what is being shown.

They also do not replace good navigation, search or product pages. We do not provide a recommendation engine of our own, behavioural tracking, real-time personalisation or personalised pricing, and we do not give legal advice. We help you use the platform, app and email tools that fit your store, prepare the data they need, write the rules and measure honestly.

- **Tiny Range:** A few products can simply link to each other.
- **No Add-Ons:** One-off purchases with nothing to pair.
- **Thin Data:** Compatibility cannot be judged from vague listings.
- **Outside Our Scope:** Our own engine, tracking, personalised pricing, legal advice.

## Who Product Recommendation Software Is For

- **Stores With Add-Ons:** Products with accessories, refills or parts that fit.
- **Shopify Stores:** Stores ready to use Search & Discovery fully before buying an app.
- **WooCommerce Stores:** Stores whose related products depend on tidy tags.
- **Email-Led Stores:** Shops whose repeat sales come through email.
- **Growing Catalogs:** Ranges too large for shoppers to browse fully.
- **Stores Selling to the UK and EU:** Shops that need consent-aware recommendations.

## Tools Product Recommendations Connect

The recommendations themselves live in your store, app or email platform. Our work is around them: tags and attributes cleaned in bulk, complementary picks kept in a sheet the team can edit, stock and margin data feeding the rules, and monthly reports. We connect these with tools such as [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) and [n8n](/platforms/n8n-automation-services), with [Airtable](/platforms/airtable-automation-services) for rule lists, and the patterns we use are described on [AI workflow automation](/solutions/ai-workflow-automation).

Wider connections to stock, orders and other systems are covered by [AI integration services](/products/general-ai-automation/ai-integration-services). What can be connected in your set-up is confirmed during the audit.

- **Stores:** Shopify, Shopify Search & Discovery, WooCommerce
- **Recommendation Apps:** Rebuy, Nosto, Also Bought, Algolia Recommend
- **Email:** Klaviyo, Mailchimp
- **Measurement:** Google Analytics 4, Shopify reports
- **Workflow:** Zapier, Make, n8n, Airtable, Google Sheets

## Why Set Up Your Recommendations With Clickmasters

Clickmasters is an AI automation agency. We do not sell a recommendation engine, so we start with the tools your store already has and recommend an app only when they fall short.

- **Built-In First:** We use your platform and email tools fully before adding apps.
- **Data Before AI:** Tags, attributes and images are fixed before launch.
- **Rules Written Down:** Exclusions, stock and margin rules agreed with you.
- **Honest Measurement:** Controls and stated windows, not just attributed revenue.
- **Consent-Aware:** Non-personal fallbacks for visitors who decline.
- **You Own Everything:** Accounts and set-up are in your name. You pay software costs directly.

## How We Set Up Your Recommendations

We start with what your store shows today and your order history. It begins with a [free automation audit](/free-automation-audit). If you want a wider plan for AI across the business first, our [AI strategy advisory](/services/ai-strategy-advisory) is the place to start.

1. **Free Audit:** We review your recommendation sections, product data and emails.
2. **Data Fixes:** Tags, attributes and collections made consistent.
3. **Tool Choice:** Built-in, app or email platform, with reasons written down.
4. **Rules and Picks:** Exclusions, complementary picks and fallbacks set.
5. **Measurement:** Events, a control and a monthly report in place.
6. **Handover:** You get the rules, the picks sheet and a review routine.

Your written quote covers scope, tools, deliverables, software costs and timeline. Software subscriptions are billed to you by each vendor.

## AI Product Recommendation Software: Common Questions

### What is AI product recommendation software?

Software that chooses which products to show a shopper next, on product pages, in the cart and in emails, using order and browsing data, product attributes and rules you set.

### Does Shopify have built-in product recommendations?

Yes. Shopify generates related products automatically, and the Search & Discovery app lets you set up to 10 complementary and 10 related products per product. Your theme must include the recommendation sections.

### What is the difference between related and complementary products?

Related products are similar alternatives to the item viewed. Complementary products are add-ons often bought with it. On Shopify, only related products are generated automatically.

### How does WooCommerce choose related products?

From the categories and tags a product shares with others. You cannot pick them directly. Upsells and cross-sells are chosen by hand in the Linked Products tab.

### How much data does a recommendation engine need?

It varies by vendor. Mailchimp needs at least 500 orders in the last year, among other conditions. Algolia publishes minimums per model, from 250 to 10,000 events. Content-based methods need good product data instead.

### Should I use rules or AI?

Both. For a small store, start with hand-picked complementary products and clear exclusions, use automatic related products alongside, and let the model take more of the work as orders build up.

### Where should recommendations appear?

Related products on product pages, add-ons in the cart, consumables after purchase, and best sellers or new arrivals for new visitors. Fewer, clearer sections work better than many carousels.

### Can I recommend products in emails?

Yes. Klaviyo and Mailchimp both fill email product blocks per customer. Klaviyo lets you filter by category, price, stock and engagement; Mailchimp’s purchase history block cannot be filtered.

### Is “recommendation revenue” real revenue?

It is revenue the tool links to a click within its attribution window. Some of those shoppers would have bought anyway, and several tools may claim the same sale. A test against a control is the fair measure.

### Do personal recommendations need cookie consent?

Often. In the EU, device storage needs consent unless strictly necessary. The UK has added exceptions since February 2026. Check with your adviser, and show non-personal suggestions to visitors who decline.

### Do I need a recommendation app?

Not always. Many small stores do well with the platform’s built-in tools, good rules and email blocks. An app is worth it for more placements, richer rules and testing, if your volume supports it.

### Do you sell recommendation software?

No. We help you choose and configure the tools that fit, prepare the product data they use, write the rules and measure the results.

## Show Shoppers the Right Next Product

Book a free, no-obligation recommendations audit. We will look at what your store and emails recommend today, and show what to fix first.
