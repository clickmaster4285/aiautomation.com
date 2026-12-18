// content/products/ai-ecommerce-automation/ai-product-recommendation-software.ts
// Copy + SEO for /products/ai-ecommerce-automation/ai-product-recommendation-software.
// Rewritten 10 December 2026. Package: content/seo-content/products-ai-product-recommendation-software-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Primary keyword is "AI product recommendation software", covered for SMALL online stores: built-in store
//   recommendations vs apps vs email-platform feeds, related vs complementary products, how recommenders choose
//   (collaborative vs content-based), cold start and data minimums, merchandising rules, placement, email
//   recommendations, honest measurement (attribution windows, holdouts), consent and privacy, cost bases, and a
//   worked example. Do NOT target terms owned elsewhere: AI e-commerce automation and shopping channels (parent);
//   AI shopping assistant and chat-based product finding (sibling); stock records and forecasting
//   (ai-inventory-management-software); tool choice across the store (ai-ecommerce-automation-software).
// - Clickmasters does NOT sell a recommendation engine. It helps stores choose and configure the platform’s own
//   features, apps and email-platform feeds, prepares the product data they use, writes the rules, and sets up
//   measurement. OUT of scope, never claim: a proprietary engine, behavioural tracking, real-time
//   personalisation, personalised pricing, voice shopping.
// - No statistics, uplift claims, prices, testimonials, guarantees or certifications. Third-party prices left
//   out (billing bases only, described generally).
// - Third-party facts (Shopify Search & Discovery and product recommendations API, report; WooCommerce linked
//   products; Klaviyo product feeds, onsite block, Customer Agent, attribution; Mailchimp purchase history
//   recommendations; Algolia Recommend models, minimums and rules; Rebuy rules, attribution and A/B tests;
//   Nosto filters; Also Bought listing; LimeSpot delisted; GA4 ecommerce events) and rules (PECR reg 6 and
//   Sch A1 from 5 Feb 2026; ePrivacy Directive Art 5(3); Consumer Rights Directive Art 6(1)(ea); DSA Arts 3(i),
//   19 and 27; UK GDPR Art 21) were opened on 10 December 2026 and are listed in the package’s 06 file and
//   content/products/sources.ts.
//   Not used: Wiser (status unknown), Shopify training time or minimum orders (not published), Rebuy’s p-value
//   wording (wrong), any UK rule on personalised pricing (none found), every statistic in the search results.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_PRODUCT_RECOMMENDATION_SOFTWARE_PATH =
  '/products/ai-ecommerce-automation/ai-product-recommendation-software';

export const aiProductRecommendationSoftwareSeo: HubSeo = {
  name: 'AI Product Recommendation Software',
  path: AI_PRODUCT_RECOMMENDATION_SOFTWARE_PATH,
  title: 'AI Product Recommendation Software for Stores | Clickmasters',
  description:
    'AI product recommendation software for small stores: built-in vs apps vs email, cold start, merchandising rules, placement, honest measurement and consent.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI E-commerce Automation', path: '/products/ai-ecommerce-automation' },
    { name: 'AI Product Recommendation Software', path: AI_PRODUCT_RECOMMENDATION_SOFTWARE_PATH },
  ],
};

export const aiProductRecommendationSoftwareKeywords = [
  'AI product recommendation software',
  'product recommendation engine',
  'ecommerce product recommendations',
  'personalized product recommendations',
  'Shopify product recommendations',
  'related vs complementary products',
  'frequently bought together recommendations',
  'cross-sell and upsell recommendations',
  'email product recommendations',
  'recommendation engine cold start',
  'rule-based vs AI product recommendations',
  'product recommendation rules',
  'where to place product recommendations',
  'A/B testing product recommendations',
  'collaborative filtering vs content-based filtering',
  'product recommendations for small stores',
  'product recommendations GDPR consent',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI e-commerce automation', href: '/products/ai-ecommerce-automation', section: 'What Is AI Product Recommendation Software?' },
  { anchor: 'AI shopping assistant', href: '/products/ai-ecommerce-automation/ai-shopping-assistant', section: 'What Is AI Product Recommendation Software?' },
  { anchor: 'AI ecommerce automation software', href: '/products/ai-ecommerce-automation/ai-ecommerce-automation-software', section: 'What Is AI Product Recommendation Software?' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'What Good Product Recommendation Software Does' },
  { anchor: 'AI inventory management software', href: '/products/ai-ecommerce-automation/ai-inventory-management-software', section: 'Product Recommendation Rules: What Never Gets Shown' },
  { anchor: 'AI email automation', href: '/products/ai-marketing-automation/ai-email-automation', section: 'Email Product Recommendations' },
  { anchor: 'marketing automation', href: '/solutions/marketing-automation', section: 'Email Product Recommendations' },
  { anchor: 'AI marketing automation', href: '/products/ai-marketing-automation', section: 'Email Product Recommendations' },
  { anchor: 'reporting automation', href: '/solutions/reporting-automation', section: 'A/B Testing Product Recommendations Honestly' },
  { anchor: 'AI automation for e-commerce businesses', href: '/industries/ai-automation-for-ecommerce', section: 'Product Recommendations, GDPR Consent and Privacy' },
  { anchor: 'AI order processing automation', href: '/products/ai-ecommerce-automation/ai-order-processing-automation', section: 'Example: A Bike Parts Shop With 400 Products' },
  { anchor: 'AI marketing automation software', href: '/products/ai-marketing-automation/ai-marketing-automation-software', section: 'Example: A Bike Parts Shop With 400 Products' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Tools Product Recommendations Connect' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Tools Product Recommendations Connect' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Tools Product Recommendations Connect' },
  { anchor: 'Airtable', href: '/platforms/airtable-automation-services', section: 'Tools Product Recommendations Connect' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'Tools Product Recommendations Connect' },
  { anchor: 'AI workflow automation', href: '/solutions/ai-workflow-automation', section: 'Tools Product Recommendations Connect' },
  { anchor: 'AI strategy advisory', href: '/services/ai-strategy-advisory', section: 'How We Set Up Your Recommendations' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Set Up Your Recommendations' },
] as const;

export const aiProductRecommendationSoftware: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 3 },

  hero: {
    badge: 'AI Product Recommendation Software',
    heading: 'AI Product Recommendation Software That Shows the Right Next Product',
    accentWords: 4,
    subheading:
      'AI product recommendation software picks the products shown under “You might also like”, “Pair it with” and “Recommended for you”, on your store and in your emails. For a small store, the built-in tools are often enough, and the rules you set matter more than the algorithm. This page covers the options, how they choose, cold start, merchandising rules, placement, email, measuring honestly and consent.',
    primaryCta: { text: 'Book a Free Recommendations Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See the Set-Up Steps', href: '#how-it-works' },
    image: '/images/products/ai-product-recommendation-software/og.webp',
    imageAlt:
      'AI product recommendation software explained by Clickmasters: related and complementary products, cold start, merchandising rules, placement, email feeds, measurement and consent',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Related and complementary', 'Rules you control', 'Cold-start fallbacks', 'Email feeds', 'Holdout tests', 'Consent-aware'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is AI Product Recommendation Software?',
    paragraphs: [
      'AI product recommendation software chooses which products to show a shopper next: similar items on a product page, add-ons in the cart, items bought together, and products picked for each customer in an email. A product recommendation engine does this from data: what sells together, what people view, and what products have in common in their descriptions, tags and collections. The “AI” part is usually a statistical model trained on your store’s orders and browsing; the rest is rules that you, the merchant, set.',
      'Ecommerce product recommendations come from three places in a small store. The store platform itself, such as Shopify’s Search & Discovery app or WooCommerce’s linked products. A dedicated app that adds widgets, rules and testing. And the email platform, such as Klaviyo or Mailchimp, which fills product blocks in emails. Most stores already have the first and third, and should use them well before buying the second.',
      'Recommendations shown without a conversation are this page’s subject. A chat helper that asks questions and suggests products is covered on [AI shopping assistant](/products/ai-ecommerce-automation/ai-shopping-assistant); choosing tools across the whole store is on [AI ecommerce automation software](/products/ai-ecommerce-automation/ai-ecommerce-automation-software), and the wider picture on [AI e-commerce automation](/products/ai-ecommerce-automation). Clickmasters does not sell a recommendation engine. We help you choose and configure the tools you have or need, prepare the product data they read, write the rules and measure the result.',
    ],
    problems: [
      'The same few best sellers appear under every product.',
      'Out-of-stock, discontinued or wrong-size items get recommended.',
      'Nobody has set complementary products, so only lookalikes show.',
      'Emails suggest the product the customer bought last week.',
      'The app reports large “recommendation revenue”, and nobody knows what it means.',
    ],
  },

  explainer: {
    eyebrow: 'How It Chooses',
    heading: 'How a Product Recommendation Engine Chooses',
    paragraphs: [
      'There are two main methods, and most tools blend them. Collaborative filtering vs content-based filtering is the core distinction. Collaborative filtering looks at behaviour: people who bought or viewed this also bought or viewed that. Content-based filtering looks at the products themselves: shared categories, tags, attributes, descriptions or even images. Algolia’s Recommend product says plainly that it uses both, and its “Looking similar” model works from product images alone, without any shopper events.',
      'Shopify describes its own automatic recommendations the same way. They are based on products commonly purchased together, products with a similar description, and products in related collections. Purchase history needs previous sales; description matching is only available to stores with an English storefront; related collections are used when the other two are not available. WooCommerce’s related products are simpler still: they are generated from the categories or tags a product shares with others. Behaviour needs volume; content needs good product data. A small store usually has more of the second than the first.',
    ],
    points: [
      { title: 'Bought Together', description: 'Behaviour: items that appear in the same orders.' },
      { title: 'Viewed Together', description: 'Behaviour: items people browse in the same visit.' },
      { title: 'Similar Products', description: 'Content: shared tags, attributes, descriptions or images.' },
      { title: 'Popular Products', description: 'Best sellers or trending items, the usual fallback.' },
    ],
  },

  features: {
    eyebrow: 'What It Does',
    heading: 'What Good Product Recommendation Software Does',
    intro:
      'Use this list to judge the tools you already have before trialling an app. Most of these depend on clean, consistent product data: tags, attributes, collections and images. Bringing catalog data into that shape is covered by our [data and integration](/services/data-and-integration) work.',
    items: [
      { title: 'Related Products', description: 'Alternatives to the item viewed, for shoppers still deciding.' },
      { title: 'Complementary Products', description: 'Add-ons that go with the item, chosen or learned.' },
      { title: 'Cart Cross-Sells', description: 'Suggestions based on what is already in the cart.' },
      { title: 'Manual Picks', description: 'Your own choices, shown alone or ahead of automatic ones.' },
      { title: 'Exclusions', description: 'Products, tags or collections that are never recommended.' },
      { title: 'Stock Awareness', description: 'Sold-out items left out, or shown only where you allow.' },
      { title: 'Fallbacks', description: 'Best sellers or collections when data is thin.' },
      { title: 'Email Feeds', description: 'Per-customer product blocks in campaigns and flows.' },
      { title: 'Purchase Exclusions', description: 'Items the customer already bought kept out of emails.' },
      { title: 'Placement Control', description: 'Different logic on the product page, cart and email.' },
      { title: 'Testing', description: 'A control and one or two variants, compared fairly.' },
      { title: 'Reporting', description: 'Clicks, add-to-carts and orders, with the window stated.' },
    ],
  },

  howItWorks: {
    eyebrow: 'Set-Up Steps',
    heading: 'How to Set Up Product Recommendations',
    intro:
      'The order matters: data and rules first, placement second, measurement from day one. These are the steps we follow.',
    steps: [
      { title: '1. Audit What You Have', description: 'Which recommendation sections the theme, apps and emails already show.' },
      { title: '2. Fix Product Data', description: 'Consistent tags, attributes, collections and images.' },
      { title: '3. Set Complementary Picks', description: 'Hand-pick add-ons for the products that sell most.' },
      { title: '4. Write the Rules', description: 'Exclusions, stock thresholds, margin floors and caps.' },
      { title: '5. Place Them', description: 'Related on product pages, add-ons in the cart, picks in email.' },
      { title: '6. Measure Fairly', description: 'Events tracked, a holdout or test where traffic allows.' },
      { title: '7. Review Monthly', description: 'Check what is shown, retire stale picks, update rules.' },
    ],
  },

  benefits: {
    eyebrow: 'What Changes',
    heading: 'What Changes With Well-Run Recommendations',
    intro:
      'Personalized product recommendations are worth having when they are relevant, in stock and measured honestly. These are the changes to look for.',
    items: [
      { title: 'Relevant Add-Ons', description: 'Shoppers see what goes with the item, not just lookalikes.' },
      { title: 'No Dead Ends', description: 'Sold-out and discontinued items stop appearing.' },
      { title: 'Variety', description: 'Fewer repeats of the same best sellers on every page.' },
      { title: 'Better Emails', description: 'Product blocks that skip what the customer already owns.' },
      { title: 'Margin in View', description: 'Rules that favour products you can afford to promote.' },
      { title: 'Numbers You Trust', description: 'Results read against a control, not only attributed revenue.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'Rules or AI',
    heading: 'Rule-Based vs AI Product Recommendations',
    paragraphs: [
      'The question of rule-based vs AI product recommendations is less either/or than it sounds. Rules are what you decide: these chargers go with this phone, never show gift cards, hide anything under five in stock. AI is what the software learns from data: shoppers who bought this kettle often bought this descaler. Every serious tool combines them. Rebuy describes its data sources as the rules engine behind every widget, each rule following an IF, THEN RETURN structure; Algolia lets you pin, hide, boost and bury items on top of its models; Nosto has inclusion and exclusion filters and global exclusions.',
      'For a small store the balance usually tips towards rules at first. Manual complementary picks for your top products, plus automatic related products, beat a model that has too few orders to learn from. As orders build up, let the model take more of the work, while the rules keep it away from mistakes. Shopify’s automatic recommendations cannot be edited, but you can add your own, show only yours, or show yours ahead of the automatic ones, and you can hide automatic results product by product.',
    ],
    aiDoes: [
      'Finds products often bought or viewed together',
      'Matches similar products by attributes and descriptions',
      'Ranks best sellers and trending items',
      'Picks per-customer products for email blocks',
      'Retrains as new orders and views arrive',
      'Falls back to popular items when data is thin',
    ],
    peopleDo: [
      'Choose complementary products for key items',
      'Write exclusions, stock and margin rules',
      'Decide where each type of suggestion appears',
      'Check that recommendations make sense',
      'Read results against a fair comparison',
    ],
  },

  spotlight: {
    eyebrow: 'Cold Start',
    heading: 'Recommendation Engine Cold Start: When You Have Little Data',
    paragraphs: [
      'Recommendation engine cold start is the problem of new products, new visitors and new stores: there is no behaviour to learn from yet. Vendors publish what their models need, and the numbers are worth reading before buying. Algolia’s “Frequently bought together” model needs at least 1,000 conversion events containing two or more items, its “Related items” model 10,000 click and conversion events, both looking back over 30 days and extending to 90 when that is not enough; “Trending items” needs 250 conversion events and starts from the last 15 days. Mailchimp shows purchase history recommendations only if the store sold at least 10 products to at least 50 customers, with 500 orders in the last year, and it can take up to 7 days after connecting a store. Klaviyo says its AI recommendation model typically takes 2 days to a week to train.',
      'So product recommendations for small stores lean on what does not need volume. Content-based similarity from good tags and attributes; collections; manual complementary picks; best sellers as a fallback; and new arrivals placed on purpose rather than waiting for a model to notice them. Shopify does not publish a minimum, saying only that the purchase history strategy needs previous sales; when it has none, it uses descriptions, then related collections. Klaviyo falls back to the secondary recommender you choose, such as best-selling or most viewed products. Pick the fallback deliberately, because for a small store it may be what most shoppers see.',
    ],
    points: [
      { title: 'Read the Minimums', description: 'Vendors publish the events or orders their models need.' },
      { title: 'Content First', description: 'Good tags and attributes work from day one.' },
      { title: 'Choose the Fallback', description: 'Best sellers, most viewed or a collection, on purpose.' },
      { title: 'Place New Products', description: 'New arrivals need a slot, not a wait for data.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Shopify and WooCommerce',
      heading: 'Shopify Product Recommendations: Related vs Complementary Products',
      accentWords: 4,
      paragraphs: [
        'Shopify product recommendations come in two intents, and the difference between related vs complementary products decides where each belongs. Related products are similar to the one viewed, potential substitutes for a “You might also like” section. Complementary products are often bought in addition to it, add-ons for a “Pair it with” section. Only related recommendations are generated automatically; complementary ones must be set up by hand in the Shopify Search & Discovery app, up to 10 per product. You can also pick up to 10 related products yourself, and bulk-edit these settings with metafields. Your theme must include the related and complementary sections, and you add them to product pages.',
        'Shopify applies its own eligibility rules. A recommended product cannot be sold out, though related products can still show if “continue selling when out of stock” is on, while complementary products must have inventory above zero, and it cannot already be in the visitor’s cart. Automatic recommendations change frequently. On WooCommerce, you choose upsells and cross-sells for each product in the Linked Products tab: upsells are alternatives shown instead of the item viewed, typically higher priced; cross-sells are complementary products shown based on the cart. Related products are generated from shared categories and tags and cannot be chosen directly, so the way to influence them is to tidy your categories and tags. WooCommerce also notes that the order you select products in does not guarantee the display order.',
      ],
      points: [
        { title: 'Related = Substitutes', description: 'Similar items for shoppers still choosing.' },
        { title: 'Complementary = Add-Ons', description: 'Set by hand on Shopify, up to 10 per product.' },
        { title: 'Theme Sections Needed', description: 'Shopify themes must include the sections.' },
        { title: 'WooCommerce Linked Products', description: 'Upsells and cross-sells by hand; related from tags.' },
      ],
    },
    {
      eyebrow: 'Apps',
      heading: 'When a Recommendation App Is Worth It',
      accentWords: 4,
      paragraphs: [
        'Apps add what the built-in tools lack: more placements (cart drawer, checkout, post-purchase, thank-you page), richer rules, frequently bought together recommendations shown as bundles, and built-in testing. Rebuy’s listing describes AI-powered recommendations and search across cart, checkout, post-purchase upsells and A/B testing. Nosto describes total control over product rankings. Also Bought, by Code Black Belt, analyses sales history and offers automatic, manual, last-seen and collection-based recommendation types. Algolia offers Recommend alongside its search.',
        'Check an app’s status before committing. LimeSpot, long a familiar name, is not currently available on the Shopify App Store, according to its listing there, although its own site still shows a Shopify rating. Ask any vendor how cross-sell and upsell recommendations are chosen, what data they need, how rules and exclusions work, how attribution is counted, and what happens to your theme when you uninstall. If the honest answer is that your order volume is below what its models need, the built-in tools plus good rules are the better choice for now.',
      ],
      points: [
        { title: 'More Placements', description: 'Cart, checkout, post-purchase and thank-you pages.' },
        { title: 'Richer Rules', description: 'Conditions, exclusions and fallbacks per widget.' },
        { title: 'Built-In Testing', description: 'Control and variants, if your traffic supports them.' },
        { title: 'Check Status', description: 'Listed, maintained and clean to uninstall.' },
      ],
    },
    {
      eyebrow: 'Merchandising Rules',
      heading: 'Product Recommendation Rules: What Never Gets Shown',
      accentWords: 4,
      paragraphs: [
        'Good product recommendation rules are mostly about what must never appear. Sold-out and discontinued items; gift cards, samples and spare parts sold only for repairs; products the shopper already has in the cart or has just bought; items with high return rates; and anything that is not compatible with the product being viewed. Then come the positive rules: a margin floor so low-margin items are not pushed, caps so one brand or category does not fill every slot, and seasonal overrides for promotions.',
        'Stock rules depend on stock records you can trust. A product with three units left recommended across the whole store can sell out in hours and leave shoppers with an error at checkout. Accurate stock counts, low-stock thresholds and slow-mover lists come from [AI inventory management software](/products/ai-ecommerce-automation/ai-inventory-management-software), and slow movers are a good candidate for a deliberate slot rather than a blanket boost. Write the rules down, give them an owner, and review them each month or before each sale.',
      ],
      points: [
        { title: 'Exclude', description: 'Sold out, discontinued, gift cards, samples, already bought.' },
        { title: 'Compatible Only', description: 'Add-ons that fit the model or size viewed.' },
        { title: 'Margin Floor', description: 'Do not push products you lose money on.' },
        { title: 'Owner and Review', description: 'Rules written down and checked monthly.' },
      ],
    },
    {
      eyebrow: 'Placement',
      heading: 'Where to Place Product Recommendations',
      accentWords: 4,
      paragraphs: [
        'Where to place product recommendations depends on what the shopper is doing. On a product page, a shopper is still deciding, so related products help, and complementary products help once they are close to buying. In the cart, the item is chosen, so add-ons and accessories fit, not alternatives that reopen the decision. After purchase, on the thank-you page or in the confirmation email, consumables and accessories for what was just bought make sense. On the home page and in collections, best sellers and new arrivals do more than personal picks for a first-time visitor.',
        'Use different logic for each placement, and fewer slots rather than more: two clear sections with four products each are easier to judge than six carousels. Shopify’s complementary block lets you choose to show between 1 and 10 products. Check every placement on a phone, where a carousel below the fold may never be seen.',
      ],
      points: [
        { title: 'Product Page', description: 'Related while deciding, complementary near the buy button.' },
        { title: 'Cart', description: 'Add-ons and accessories, not alternatives.' },
        { title: 'After Purchase', description: 'Consumables and accessories for what was bought.' },
        { title: 'Home and Collections', description: 'Best sellers and new arrivals for new visitors.' },
      ],
    },
    {
      eyebrow: 'Email',
      heading: 'Email Product Recommendations',
      accentWords: 3,
      paragraphs: [
        'Email product recommendations have one advantage over on-site ones: the email platform already knows each customer’s orders. In Klaviyo, product feeds use your catalog and customer behaviour, such as viewed or purchased products, and you can include or exclude products by category, price, stock level and engagement. Recently viewed and added-to-cart feeds look at the last 90 days; best sellers can be ranked over 90 days or, with more weight on recent purchases, 3 days, which is what Klaviyo used to call “trending”. Its “Products a customer may also like” option uses collaborative filtering. Items without images and items the recipient has already bought do not appear, and viewed-product recommendations need Viewed Product tracking set up.',
        'Mailchimp’s purchase history recommendations rank up to 10 products for each subscribed contact but cannot be customised or filtered, so check what they show; its best sellers block shows the 15 most popular products from the last 30 days, leaving out out-of-stock items and items without images. Keep email and on-site suggestions consistent, so the email does not push what the product page has stopped showing. Building email flows around these blocks is covered on [AI email automation](/products/ai-marketing-automation/ai-email-automation), and the wider picture on [AI marketing automation](/products/ai-marketing-automation) and [marketing automation](/solutions/marketing-automation).',
      ],
      points: [
        { title: 'Feeds With Filters', description: 'Category, price, stock and engagement filters in Klaviyo.' },
        { title: 'Skip What They Own', description: 'Already-purchased items left out.' },
        { title: 'Tracking First', description: 'Viewed-product events must be set up.' },
        { title: 'Consistent With Site', description: 'Email and store show the same rules.' },
      ],
    },
    {
      eyebrow: 'Measuring',
      heading: 'A/B Testing Product Recommendations Honestly',
      accentWords: 4,
      paragraphs: [
        'Every tool counts its own success, and they count differently. Shopify’s “Product recommendation conversions over time” report counts sessions in which a product was bought after being added to the cart following a click on a recommendation in that session, and it needs product URLs in the format the API specifies. Rebuy sets a cookie for a 24-hour attribution window after a click; an item added to the cart in that window keeps its attribution even if the purchase happens two days later. Klaviyo uses last-touch attribution with a default of 5 days for email clicks and opens. The same sale can be credited to several tools, and a shopper who clicks a recommendation may have bought the product anyway.',
        'A/B testing product recommendations is the fair way to judge them: a control without the widget, or with a simple best-seller list, against the version you want to test. Rebuy lets you test a control against at most two variations, recommends at least one to two weeks, and warns that low-traffic sites may struggle to reach significance; the winner is then used for all traffic automatically. With small traffic, test one change at a time, run longer, and judge on order value and margin, not on clicks. GA4 can record the events you need, such as view_item_list, view_item, add_to_cart and purchase, but these ecommerce events must be set up; they are not sent automatically. A short monthly summary can be built with [reporting automation](/solutions/reporting-automation).',
      ],
      points: [
        { title: 'Know the Window', description: 'Session, 24 hours or 5 days, depending on the tool.' },
        { title: 'Use a Control', description: 'No widget or a simple best-seller list.' },
        { title: 'One Change at a Time', description: 'Small traffic needs longer, simpler tests.' },
        { title: 'Margin Over Clicks', description: 'Judge on order value and margin.' },
      ],
    },
    {
      eyebrow: 'Privacy',
      heading: 'Product Recommendations, GDPR Consent and Privacy',
      accentWords: 6,
      paragraphs: [
        'Personal recommendations based on browsing usually rely on cookies or similar storage on the shopper’s device. In the EU, the ePrivacy Directive allows that storage only with consent, after clear and comprehensive information, unless it is strictly necessary for a service the user asked for. In the UK, since 5 February 2026, PECR says storage or access needs consent unless an exception in Schedule A1 applies: strictly necessary storage, which includes keeping a record of selections a visitor makes on a website, and two newer exceptions, for statistics used to improve the service and for adapting the website’s appearance or functionality to the visitor’s preferences, each with clear information and a simple, free way to object. Whether a given recommendation set-up fits an exception is a question for your adviser. The practical design is the same everywhere: product recommendations GDPR consent handled through your cookie banner, with non-personal recommendations, such as related products and best sellers, for visitors who decline.',
        'Email recommendations from purchase history are profiling for direct marketing. Under the UK GDPR, people can object at any time to processing for direct marketing, including related profiling, and the processing must then stop. In the EU, if a price is ever personalised on the basis of automated decision-making, the Consumer Rights Directive requires traders to tell consumers before they are bound; we do not set up personalised pricing. The DSA’s duty to explain recommender systems applies to online platforms, such as marketplaces, and Article 19 exempts micro and small platforms from that section; a single-seller shop is generally not an online platform in the DSA’s sense. Seller obligations by country are covered on [AI automation for e-commerce businesses](/industries/ai-automation-for-ecommerce).',
      ],
      points: [
        { title: 'Consent-Aware Fallback', description: 'Non-personal suggestions when visitors decline.' },
        { title: 'UK Exceptions Since 2026', description: 'Strictly necessary, statistics, appearance; check with an adviser.' },
        { title: 'Honour Objections', description: 'Marketing profiling stops when a customer objects.' },
        { title: 'No Personalised Prices', description: 'EU law requires disclosure; we do not set them up.' },
      ],
    },
    {
      eyebrow: 'Cost',
      heading: 'What Product Recommendations Cost',
      accentWords: 3,
      paragraphs: [
        'Cost depends on where the recommendations come from. Built-in store features are part of the platform or its own apps; check that your plan and theme support them. Email-platform recommendations come with the email plan you already pay for. Dedicated apps bill in different ways, so check what the bill is based on, such as a flat plan, order volume or revenue, and how it grows as the store does.',
        'The larger cost is usually time: setting complementary picks, cleaning tags and attributes, writing rules, and checking results each month. That is the work we do, and it is quoted in writing after the audit. We do not quote third-party prices on this page, because they change; check each vendor’s current pricing before choosing.',
      ],
      points: [
        { title: 'Built-In', description: 'Comes with the platform; may need theme support.' },
        { title: 'Email Platform', description: 'Part of the email plan you already have.' },
        { title: 'Apps', description: 'Check the billing basis and how it scales.' },
        { title: 'Time', description: 'Data, rules and reviews are the larger cost.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A Bike Parts Shop With 400 Products',
      accentWords: 6,
      paragraphs: [
        'An illustration, not a client case. A UK online bike parts shop on Shopify sells about 400 products: tyres, inner tubes, chains, brake pads, tools and lights. Its product pages show automatic related products, which often suggest a road tyre under a mountain bike tyre and inner tubes in the wrong valve type. Its emails recommend best sellers to everyone. Order volume is modest, well below what the larger recommendation models say they need.',
        'Tags are cleaned first: wheel size, tyre width, valve type and bike type on every relevant product. Complementary products are set by hand for the top 50 products, with matching inner tubes under each tyre and the right pads under each brake. Rules exclude workshop-only parts and anything with fewer than three in stock. In Klaviyo, a post-purchase flow suggests consumables for what was bought, with items already purchased excluded, and a shopper who objects to marketing is removed from it. Where the email platform supports split tests, a share of recipients gets the best-seller block instead, as a control, so the team can see whether the personal block does better. Order checks around these sales are covered on [AI order processing automation](/products/ai-ecommerce-automation/ai-order-processing-automation), and choosing the email tools themselves on [AI marketing automation software](/products/ai-marketing-automation/ai-marketing-automation-software).',
      ],
      points: [
        { title: 'Starting Point', description: 'Wrong-fit related items; best sellers to everyone.' },
        { title: 'Data First', description: 'Wheel size, width, valve and bike type on every product.' },
        { title: 'Hand-Picked Add-Ons', description: 'Complementary picks for the top 50 products.' },
        { title: 'Holdout in Email', description: 'A best-seller control group to compare against.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When Product Recommendations Will Not Help',
      accentWords: 4,
      paragraphs: [
        'Recommendations help when a store has a range to explore and products that go together. They help less for a store with a handful of products, where every product page can simply link to the others, and for one-off purchases with no natural add-ons. They do harm when product data is too thin to tell compatible from incompatible items, or when nobody checks what is being shown.',
        'They also do not replace good navigation, search or product pages. We do not provide a recommendation engine of our own, behavioural tracking, real-time personalisation or personalised pricing, and we do not give legal advice. We help you use the platform, app and email tools that fit your store, prepare the data they need, write the rules and measure honestly.',
      ],
      points: [
        { title: 'Tiny Range', description: 'A few products can simply link to each other.' },
        { title: 'No Add-Ons', description: 'One-off purchases with nothing to pair.' },
        { title: 'Thin Data', description: 'Compatibility cannot be judged from vague listings.' },
        { title: 'Outside Our Scope', description: 'Our own engine, tracking, personalised pricing, legal advice.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who Product Recommendation Software Is For',
    items: [
      { title: 'Stores With Add-Ons', description: 'Products with accessories, refills or parts that fit.' },
      { title: 'Shopify Stores', description: 'Stores ready to use Search & Discovery fully before buying an app.' },
      { title: 'WooCommerce Stores', description: 'Stores whose related products depend on tidy tags.' },
      { title: 'Email-Led Stores', description: 'Shops whose repeat sales come through email.' },
      { title: 'Growing Catalogs', description: 'Ranges too large for shoppers to browse fully.' },
      { title: 'Stores Selling to the UK and EU', description: 'Shops that need consent-aware recommendations.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Tools Product Recommendations Connect',
    paragraphs: [
      'The recommendations themselves live in your store, app or email platform. Our work is around them: tags and attributes cleaned in bulk, complementary picks kept in a sheet the team can edit, stock and margin data feeding the rules, and monthly reports. We connect these with tools such as [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) and [n8n](/platforms/n8n-automation-services), with [Airtable](/platforms/airtable-automation-services) for rule lists, and the patterns we use are described on [AI workflow automation](/solutions/ai-workflow-automation).',
      'Wider connections to stock, orders and other systems are covered by [AI integration services](/products/general-ai-automation/ai-integration-services). What can be connected in your set-up is confirmed during the audit.',
    ],
    groups: [
      { label: 'Stores', items: ['Shopify', 'Shopify Search & Discovery', 'WooCommerce'] },
      { label: 'Recommendation Apps', items: ['Rebuy', 'Nosto', 'Also Bought', 'Algolia Recommend'] },
      { label: 'Email', items: ['Klaviyo', 'Mailchimp'] },
      { label: 'Measurement', items: ['Google Analytics 4', 'Shopify reports'] },
      { label: 'Workflow', items: ['Zapier', 'Make', 'n8n', 'Airtable', 'Google Sheets'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Set Up Your Recommendations With Clickmasters',
    intro:
      'Clickmasters is an AI automation agency. We do not sell a recommendation engine, so we start with the tools your store already has and recommend an app only when they fall short.',
    items: [
      { title: 'Built-In First', description: 'We use your platform and email tools fully before adding apps.' },
      { title: 'Data Before AI', description: 'Tags, attributes and images are fixed before launch.' },
      { title: 'Rules Written Down', description: 'Exclusions, stock and margin rules agreed with you.' },
      { title: 'Honest Measurement', description: 'Controls and stated windows, not just attributed revenue.' },
      { title: 'Consent-Aware', description: 'Non-personal fallbacks for visitors who decline.' },
      { title: 'You Own Everything', description: 'Accounts and set-up are in your name. You pay software costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Set Up Your Recommendations',
    intro:
      'We start with what your store shows today and your order history. It begins with a [free automation audit](/free-automation-audit). If you want a wider plan for AI across the business first, our [AI strategy advisory](/services/ai-strategy-advisory) is the place to start.',
    steps: [
      { title: 'Free Audit', description: 'We review your recommendation sections, product data and emails.' },
      { title: 'Data Fixes', description: 'Tags, attributes and collections made consistent.' },
      { title: 'Tool Choice', description: 'Built-in, app or email platform, with reasons written down.' },
      { title: 'Rules and Picks', description: 'Exclusions, complementary picks and fallbacks set.' },
      { title: 'Measurement', description: 'Events, a control and a monthly report in place.' },
      { title: 'Handover', description: 'You get the rules, the picks sheet and a review routine.' },
    ],
    note: 'Your written quote covers scope, tools, deliverables, software costs and timeline. Software subscriptions are billed to you by each vendor.',
  },

  cta: {
    bandHeading: 'Find out what your store recommends, and whether it should',
    heading: 'Show Shoppers the Right Next Product',
    description:
      'Book a free, no-obligation recommendations audit. We will look at what your store and emails recommend today, and show what to fix first.',
    primary: { text: 'Book a Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Product Recommendation Software: Common Questions',
  faqSideText: 'Not sure your recommendations are working? Bring your store and email platform to a free audit.',
  faqs: [
    {
      question: 'What is AI product recommendation software?',
      answer:
        'Software that chooses which products to show a shopper next, on product pages, in the cart and in emails, using order and browsing data, product attributes and rules you set.',
    },
    {
      question: 'Does Shopify have built-in product recommendations?',
      answer:
        'Yes. Shopify generates related products automatically, and the Search & Discovery app lets you set up to 10 complementary and 10 related products per product. Your theme must include the recommendation sections.',
    },
    {
      question: 'What is the difference between related and complementary products?',
      answer:
        'Related products are similar alternatives to the item viewed. Complementary products are add-ons often bought with it. On Shopify, only related products are generated automatically.',
    },
    {
      question: 'How does WooCommerce choose related products?',
      answer:
        'From the categories and tags a product shares with others. You cannot pick them directly. Upsells and cross-sells are chosen by hand in the Linked Products tab.',
    },
    {
      question: 'How much data does a recommendation engine need?',
      answer:
        'It varies by vendor. Mailchimp needs at least 500 orders in the last year, among other conditions. Algolia publishes minimums per model, from 250 to 10,000 events. Content-based methods need good product data instead.',
    },
    {
      question: 'Should I use rules or AI?',
      answer:
        'Both. For a small store, start with hand-picked complementary products and clear exclusions, use automatic related products alongside, and let the model take more of the work as orders build up.',
    },
    {
      question: 'Where should recommendations appear?',
      answer:
        'Related products on product pages, add-ons in the cart, consumables after purchase, and best sellers or new arrivals for new visitors. Fewer, clearer sections work better than many carousels.',
    },
    {
      question: 'Can I recommend products in emails?',
      answer:
        'Yes. Klaviyo and Mailchimp both fill email product blocks per customer. Klaviyo lets you filter by category, price, stock and engagement; Mailchimp’s purchase history block cannot be filtered.',
    },
    {
      question: 'Is “recommendation revenue” real revenue?',
      answer:
        'It is revenue the tool links to a click within its attribution window. Some of those shoppers would have bought anyway, and several tools may claim the same sale. A test against a control is the fair measure.',
    },
    {
      question: 'Do personal recommendations need cookie consent?',
      answer:
        'Often. In the EU, device storage needs consent unless strictly necessary. The UK has added exceptions since February 2026. Check with your adviser, and show non-personal suggestions to visitors who decline.',
    },
    {
      question: 'Do I need a recommendation app?',
      answer:
        'Not always. Many small stores do well with the platform’s built-in tools, good rules and email blocks. An app is worth it for more placements, richer rules and testing, if your volume supports it.',
    },
    {
      question: 'Do you sell recommendation software?',
      answer:
        'No. We help you choose and configure the tools that fit, prepare the product data they use, write the rules and measure the results.',
    },
  ],
};
