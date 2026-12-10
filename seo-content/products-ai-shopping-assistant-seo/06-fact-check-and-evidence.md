# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (47 entries).

## Notes

- Shopify Inbox agent pricing was not found on a primary page; the page states no price and no billing basis for it.
- California bot-disclosure law, Utah AI law and Moffatt v Air Canada were blocked at source and are not used.
- EU AI Act Art 50(1) applies from 2 August 2026 and is unchanged by Regulation (EU) 2026/1744; the Omnibus grace period to 2 December 2026 concerns Art 50(2) only and is not stated on the page.
- PECR wording follows Schedule A1 as inserted on 5 February 2026 (strictly necessary; appearance or functionality exception with information and a free way to object).
- Billing bases only: no third-party prices on the page.

## Appendix A · Vendor facts

Method: curl of primary vendor pages, saved to `C:/Users/pc/AppData/Local/Temp/claude/s/451142287310/scratchpad/shop/raw/v_*.txt`. help.shopify.com and shopify.dev were fetched as `.md`. No WebFetch fallback was used, so nothing below is marked [WF]. WebSearch was used only to find URLs; every quote comes from a curl-saved page. Prices are left out on purpose.
"Date" is the date the page shows. Where a page shows no date, it says "undated (accessed 10 Dec 2026)".

## Renames and retirements found (important)
- **Shopify Storefront MCP was removed.** shopify.dev: "The catalog and cart tools on `https://{shop}/api/mcp` were removed. Use Shop MCP instead, or build directly on the Universal Commerce Protocol (UCP)." Its replacements are Storefront Catalog MCP, Cart MCP, Checkout MCP, Ask MCP (`ask_business`) and Order MCP, all at `/api/ucp/mcp`. The cart tools were deprecated on 24 Jun 2026 and "maintained until August 31, 2026". The `search_shop_policies_and_faqs` tool is "deprecated".
- **Shopify's AI chat for merchants is now called the "Inbox agent"** (inside Shopify Inbox). The doc URL slug still says "ai-staff-member", so the old name was probably "AI staff member". That old name is inferred and NOT VERIFIED.
- **Shopify Knowledge Base:** facts are managed under **Sales channels > Agentic > Knowledge base**. Inbox docs also mention a "Shopify Knowledge Base app", but its App Store listing URL `apps.shopify.com/knowledge-base` returned 404.
- **Intercom Fin is now billed "per outcome", not "per resolution".** A resolution is now one type of outcome.
- **OpenAI Instant Checkout was scaled back on 24 Mar 2026.** Merchants may use their own checkout. OpenAI added "Business Agents" in ChatGPT (beta, Nov–Dec 2026).
- **alby (Bluecore)** is "not currently available on the Shopify App Store".

## 1. Shopify

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Shopify Inbox agent | What it is | "Shopify Inbox includes an Inbox agent that can chat with customers who visit your online store. You can choose whether to activate the Inbox agent and which types of conversations it handles." | https://help.shopify.com/en/manual/inbox/assigning-your-ai-staff-member | undated (accessed 10 Dec 2026) |
| Shopify Inbox agent | Data sources | "The Inbox agent uses your store's product catalog, store policies, and page content to respond to customer questions in real time through the chat widget on your online store. The Inbox agent can answer product questions, make personalized recommendations, help with order lookups, and add items to a customer's cart." | same | same |
| Shopify Inbox agent | Data sources (list) | "Your product catalog / Your store policies / Facts from the Shopify Knowledge Base app / Published storefront content such as pages, blog posts, and product care guides" + "For a specific product in your store catalog, the Inbox agent can also use cited web search for qualitative reviews, feedback, ratings, or social proof." | https://help.shopify.com/en/manual/inbox | undated |
| Shopify Inbox agent | Channel scope | "It only operates within your online store's chat widget." | assigning-your-ai-staff-member | undated |
| Shopify Inbox agent | Order status needs sign-in | "Order lookups: Help customers check the status of an existing order. The customer is prompted to sign in before the Inbox agent shares order information." | same | same |
| Shopify Inbox agent | Requirements | "Your store uses new customer accounts. The Inbox agent doesn't work with legacy customer accounts." Plan note: "Shopify Inbox is available only for stores on the Basic, Grow, Advanced, or Shopify Plus plan." | same | same |
| Shopify Inbox agent | Handoff | "If staff handoff is available, then the conversation moves to your staff. The AI's prior context carries over to your staff." / "If staff aren't available, then the Inbox agent shares your store's sender email address so the customer can email you." | same | same |
| Shopify Inbox agent | Handoff detail | "The Inbox agent can't send email on your behalf. The customer must initiate email contact." | https://help.shopify.com/en/manual/inbox/conversations | undated |
| Shopify Inbox agent | Assignment modes | "All conversations" / "Only when your staff is unavailable" / "Never ... This is the default setting for stores that had Inbox installed before the Inbox agent was available." | assigning-your-ai-staff-member | undated |
| Shopify Inbox agent | AI disclosure | "Customers receive a notice that the chat is powered by Shopify and that they're chatting with AI. This notice is displayed automatically and can't be removed or customized." | same | same |
| Shopify Inbox agent | Responsibility | "You're responsible for the accuracy of the information that the Inbox agent provides to your customers." | same | same |
| Shopify (dev) | Storefront MCP removed | "The catalog and cart tools on `https://{shop}/api/mcp` were removed. Use Shop MCP instead, or build directly on the Universal Commerce Protocol (UCP)." / "If you're a merchant and want to add AI chat to your online store without writing code, then use the Inbox agent in Shopify Inbox." | https://shopify.dev/docs/apps/build/storefront-mcp | undated |
| Shopify (dev) | Deprecation notice | "The deprecated tools will be maintained until August 31, 2026, but all documentation will refer to the Cart MCP tools." | https://shopify.dev/changelog/storefront-mcp-cart-tools-are-being-deprecated-in-favour-of-ucp-cart-mcp | 24 Jun 2026 |
| Shopify (dev) | Storefront Catalog MCP | "The Storefront Catalog MCP server enables AI agents to search and discover products from a single merchant's catalog, helping buyers find and purchase products from that store." / "use Storefront Catalog MCP when building a storefront AI agent." | https://shopify.dev/docs/agents/catalog/storefront-catalog | undated |
| Shopify (dev) | Global vs Storefront Catalog | "Global Catalog searches across all Shopify merchants, while Storefront Catalog is scoped to a single merchant's store." | https://shopify.dev/docs/agents/catalog | undated |
| Shopify (dev) | Ask MCP (policy/FAQ) | "Use Ask MCP to answer buyer questions about a store's products, policies, and services. The `ask_business` tool returns an answer from the store's knowledge base, policies, and product information." / "Ask answers questions. It doesn't change carts, place orders, or start returns." | https://shopify.dev/docs/agents/ask | undated |
| Shopify (dev) | Knowledge base location | "Merchants manage the store information that Ask uses to answer buyer questions on the Knowledge base page of the Sales channels > Agentic section in the Shopify admin." | same | same |
| Shopify (dev) | Checkout MCP | "The Checkout MCP server enables AI agents to create and manage checkout sessions, convert carts into checkouts, and refer buyers to the merchant storefront to complete purchases." | https://shopify.dev/docs/agents/carts-and-checkout/checkout-mcp | undated |
| Shopify (dev) | Order MCP | "The Order MCP server enables AI agents to fetch the current state of an order placed through their agent, including line items, fulfillment events, and post-purchase adjustments." | https://shopify.dev/docs/agents/orders/order-mcp | undated |
| Shopify (dev) | Shop MCP (for outside agents) | "Shop MCP is a hosted Model Context Protocol (MCP) server from Shopify, accessed at `https://mcp.shop.com/`, that lets your agent find products from Shopify merchants, check out with them, and use the buyer's Shop account." | https://shopify.dev/docs/agents/shop-mcp | undated |
| Shopify (dev) | UCP definition | "The Universal Commerce Protocol (UCP) is an open standard for agents to shop on behalf of buyers." | https://shopify.dev/docs/agents | undated |

## 2. Gorgias AI Agent: Shopping Assistant

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Gorgias | What it is | "Shopping Assistant is AI Agent's sales capability. It engages shoppers in real-time conversations to help them find products, understand their options, and complete a purchase." | https://docs.gorgias.com/en-US/shopping-assistant-explained-1216108 | "Updated 14 days ago" (~26 Nov 2026) |
| Gorgias | Channels | "Shopping Assistant can engage with shoppers across chat, email, and SMS." | same | same |
| Gorgias | Capabilities | "Answer product questions ... Recommend products ... Use discounts — share your Shopify automatic discounts, share Shopify discount codes you add (beta), or create its own single-use discount codes to help close a sale" | same | same |
| Gorgias | Data sources | "Shopping Assistant draws on your Shopify product catalog, your store website, and any custom product information you've added in Gorgias to understand what you sell." | same | same |
| Gorgias | Platform / plan | "Can be used with Shopify stores connected to Gorgias" / "Shopping Assistant is included with AI Agent — there's no separate setting to turn it on." / "If you subscribed to AI Agent before May 28, 2025, your plan may not include Shopping Assistant." | same | same |
| Gorgias | Control: selling style | "Educational ... Moderate ... Promotional" (controls "how quickly it makes recommendations, how early it mentions your Shopify discounts, and how assertively it tries to close a sale") | same | same |
| Gorgias | Control: discount codes | "Never, Conservative, Strategic, Generous" / "Shopping Assistant offers at most one created code per conversation." | https://docs.gorgias.com/en-US/how-shopping-assistant-uses-discounts-4996871 | "Updated 6 days ago" (~4 Dec 2026) |
| Gorgias | Control: products | "Promote products you want Shopping Assistant to prioritize" / exclude products / tag `gorgias_do_not_recommend` "will prevent it from ever discussing the product with shoppers." | https://docs.gorgias.com/en-US/control-which-products-shopping-assistant-recommends-2439361 | "Updated 2 months ago" |
| Gorgias | Handoff | "Hand over. When it can't or shouldn't handle the conversation, AI Agent hands it over to your team." | https://docs.gorgias.com/en-US/ai-agent-explained-497772 | "Updated 14 days ago" |
| Gorgias | Billing basis | "An automated interaction occurs when a customer issue or request is fully handled by AI Agent or another automation feature including Flows, Order Management and Article Recommendations." / "An additional outcome-based automation fee applies when AI Agent resolves a ticket without handing over the conversation to a human agent." | https://docs.gorgias.com/en-US/how-youre-billed-for-using-gorgias-199385 | "Updated 16 days ago" |
| Gorgias | Billing basis (pricing page) | "AI Agent on every plan, pay only when it resolves a conversation." / "Per automated interaction" | https://www.gorgias.com/pricing | undated |

## 3. Klaviyo Customer Agent

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Klaviyo | What it is + tasks | "Customer Agent is Klaviyo's AI agent that resolves shopper inquiries on your behalf — on every channel your shoppers use to reach you: web chat, email, SMS, and WhatsApp. ... It can track orders, answer product and brand questions, recommend products, process returns and exchanges, manage subscriptions, and hand off to a human when something needs personal attention." | https://help.klaviyo.com/hc/en-us/articles/37659268052635 | "Updated Jan 27, 2026" on page; Zendesk API updated_at 17 Nov 2026 |
| Klaviyo | Web chat surface | "Web chat — Customer Agent answers shoppers in the Customer Hub chat widget on your site." | same | same |
| Klaviyo | Tools/data | "Tools are specific capabilities Customer Agent uses to fetch data or take actions during a conversation — like looking up an order, searching your catalog, or retrieving customer subscriptions." | same | same |
| Klaviyo | Handoff controls | "Behavior is where you manage how Customer Agent handles workflows, communicates, and decides when to hand off to a human." / "Escalation rules define situations that should start a handoff to a human." | https://help.klaviyo.com/hc/en-us/articles/48155927563547 | "Updated Nov 12, 2026" |
| Klaviyo | Billing basis | "Customer Agent An AI agent that answers customer questions and resolves requests 10 resolutions/mo" (free plan includes "Customer Agent for 10 resolutions"). So billing is per resolution. | https://www.klaviyo.com/pricing | undated |

## 4. Tidio Lyro, Zendesk, Intercom Fin

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Tidio Lyro | Product/order questions | "Lyro detects and answers questions about order status, shipping policies, product availability, and more, within seconds." Also "Product Recommendations: Guide shoppers to products they want instantly in real time, directly from your store." | https://www.tidio.com/lyro/ | undated |
| Tidio Lyro | Handoff | "Set flexible handoff and escalation rules to chat personally with high value customers or discuss sensitive topics." | same | same |
| Tidio | Billing basis | "Lyro AI handles customer questions and hands off to your team when needed. AI and human conversations share one plan limit." Premium: "Pay-per-resolution billing (by agreement)". So it is per conversation on standard plans, and per resolution only by agreement on Premium. | https://www.tidio.com/pricing/ | undated |
| Zendesk | Agentic shopping assistant (EAP) | "An agentic shopping assistant is the part of a commerce agent that proactively reaches out to buyers at the right time to help make purchase decisions with intent-based product discovery, answer product questions, and offer side-by-side comparisons." | https://support.zendesk.com/hc/en-us/articles/11253879062810 | created 16 Sep 2026; updated 8 Dec 2026 (API) |
| Zendesk | Shopify-only, data | "During the EAP, the agentic shopping assistant integrates with Shopify only. This integration pulls data from your Shopify platform, such as your product catalogue, cart status, customer profiles, order history, pricing, and policies from your storefront." | same | same |
| Zendesk | Billing basis | "Zendesk AI agents are included in every Suite and Support plan, with pricing based on the successful outcomes they deliver." | https://www.zendesk.com/service/ai/ai-agents/ | undated |
| Intercom Fin | Ecommerce / Shopify | "Fin for Ecommerce connects seamlessly with your Shopify store to aid with product discovery and reduce buying friction." / "Fin for Ecommerce natively integrates with Shopify. It can also be deployed on other platforms (WooCommerce, Magento, BigCommerce, Salesforce Commerce Cloud, and custom-built stores) via a catalog connector." | https://www.intercom.com/help/en/articles/14997821-fin-for-ecommerce-explained | "Updated over 2 weeks ago" |
| Intercom Fin | Billing basis | "An outcome is counted when: A customer confirms their issue is resolved, or They don't ask for more help after Fin responds, or Fin completes a workflow (Procedure), including handoffs" / "You're only charged once per conversation" | https://fin.ai/pricing | undated |
| Intercom Fin | Resolution definition | "A resolution is a type of outcome that is counted when, following Fin's last answer in a conversation, the customer either confirms the answer was satisfactory (confirmed resolution), or exits the conversation without requesting further assistance (assumed resolution)." | https://www.intercom.com/help/en/articles/8205718-fin-resolutions (title now "Fin AI Agent outcomes") | "Updated over 2 weeks ago" |

## 5. Shopify shopping-assistant apps

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Rep AI | What it does | "It answers on web chat, email, Instagram, Messenger and WhatsApp: order status, returns, exchanges, cancellations, address changes and order edits. It also sells: it starts a chat when a shopper hesitates, recommends from your live catalog, upsells and edits the cart. Rep Inbox, the built-in helpdesk, holds the tickets that need a person" | https://apps.shopify.com/rep-ai-sales-associate | undated |
| Rep AI | Billing basis | Billed per 1,000 sessions; "AI for email & social: ... per AI-resolved conversation" | same | same |
| Manifest AI | What it does | "Manifest AI adds a ChatGPT AI chat to your store that answers customer queries, organises a quiz, recommend products, reduce cart drop offs" | https://apps.shopify.com/manifest-ai-shopping-assistant | undated |
| alby (Bluecore) | Status | "This app is not currently available on the Shopify App Store. If you have support questions, contact alby by Bluecore directly." | https://apps.shopify.com/alby | accessed 10 Dec 2026 |

## 6. WooCommerce

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| WooCommerce AI | Admin-side, NOT customer-facing | "WooCommerce AI brings a conversational assistant directly into your WooCommerce dashboard." / "a built-in assistant that helps you manage your store through natural conversation. Ask about orders, update products, create coupons" | https://woocommerce.com/products/woocommerce-ai/ | undated |
| WooCommerce AI | Availability | "WooCommerce AI is currently in private beta. ... only available to stores in the U.S., not hosted on WordPress.com, and has English as the primary store language." | same | same |
| WooCommerce AI | Agentic direction | "Capabilities like native checkout on Google's AI surfaces are in active development and will roll out to beta users first." | same | same |
| WooCommerce AI | Docs confirm admin | "WooCommerce AI adds an assistant to your WordPress admin so you can ask questions about your store" | https://woocommerce.com/document/woocommerce-ai/ | undated |

## 7. Assistants outside your store

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| OpenAI | Instant Checkout launch (historic) | "Instant Checkout, powered by the Agentic Commerce Protocol, built with Stripe." | https://openai.com/index/buy-it-in-chatgpt/ | 29 Sep 2025 |
| OpenAI | Instant Checkout scaled back | "We've found that the initial version of Instant Checkout did not offer the level of flexibility that we aspire to provide, so we're allowing merchants to use their own checkout experiences while we focus our efforts on product discovery." | https://openai.com/index/powering-product-discovery-in-chatgpt/ | 24 Mar 2026 |
| OpenAI | Shopify data in ChatGPT | "For merchants on Shopify, product data is already integrated into ChatGPT through Shopify Catalog ... No additional work is required from individual merchants." | https://help.openai.com/en/articles/11128490-improved-shopping-results-from-chatgpt-search | "Updated: 4 days ago" (~6 Dec 2026) |
| OpenAI | Business Agents | "After claiming their business in ChatGPT, eligible organizations can build, test, and launch a Business Agent—a new way to answer questions and help people explore their offerings." / "Update on November 19, 2026: Ecommerce and online service businesses based outside the U.S. are now eligible" | https://openai.com/index/introducing-businesses-chatgpt/ | 10 Nov 2026 (updates 19 Nov and 7 Dec 2026) |
| Google | Agentic checkout | "Google's agentic checkout feature buys things on the customer's behalf directly on a merchant's website at the customer's direction." / "The checkout feature enabled by UCP is available for select merchants at this time." | https://support.google.com/merchants/answer/16837055?hl=en | undated |
| Google | UCP scale | "UCP already enables direct checkout for hundreds of thousands of brands and retailers across Google." | https://blog.google/products-and-platforms/products/shopping/google-shopping-updates-holiday-shopping/ | 16 Sep 2026 |
| Google | Original launch | "If the merchant is eligible, we'll now give you the option to have Google buy it for you on the merchant's site using Google Pay. We'll always ask for your permission first" | https://blog.google/products/shopping/agentic-checkout-holiday-ai-shopping/ | 13 Nov 2025 |

## NOT VERIFIED
- Shopify Inbox agent **billing or cost basis**: no statement found on the pages fetched.
- Whether "AI staff member" was the official former name of the Inbox agent. This is only inferred from the URL slug.
- The "Shopify Knowledge Base app" App Store listing: `apps.shopify.com/knowledge-base` returned 404. The app is named in Inbox docs, but the listing URL is unconfirmed.
- Shopify "Shop app" in-app AI assistant for consumers: not checked.
- Whether OpenAI Instant Checkout is **fully retired** as of Dec 2026. The 24 Mar 2026 post only lets merchants use their own checkout. No explicit end-of-service notice was found.
- Google AI Mode agentic checkout **countries**: the pages say U.S. now, with Australia and Canada next. The full list is unconfirmed.
- Zendesk **general** (non-EAP) AI agent Shopify product-question capability and the exact outcome-tier definitions: not fetched.
- Tidio: which plans include Lyro product recommendations, and the definition of a Lyro "conversation".
- Klaviyo: the precise definition of a Customer Agent "resolution". The pricing page only gives counts.
- Manifest AI's billing basis: its own site returned 403, and the listing was not parsed for plan basis.
- Rep AI and Manifest AI listing dates or review counts: not captured.
- Item 8 (chat widget accessibility / WCAG): no vendor statement was fetched, so it is not verified.


## Appendix B · Rules

# Legal rules: product recommendations, personalisation and AI shopping assistants (US / UK / EU)
Checked 10 Dec 2026. Primary sources only. Raw text is in scratchpad/rec/raw/r_*.txt. [WF] means fetched with WebFetch because curl was blocked.

## UK
| # | Rule | Verbatim | Source (fetched 10 Dec 2026) |
|---|---|---|---|
| 1a | PECR reg 6(1), substituted on **5.2.2026** | "Subject to Schedule A1, a person must not store information, or gain access to information stored, in the terminal equipment of a subscriber or user." Note: "Reg. 6 substituted (5.2.2026) by Data (Use and Access) Act 2025 (c. 18), ss. 112(2), 142(1); S.I. 2026/82, reg. 2(w)" | https://www.legislation.gov.uk/uksi/2003/2426/regulation/6 |
| 1b | PECR Sch A1 para 2: consent | "Regulation 6(1) does not prevent a person storing information … if the subscriber or user— (a) is provided with clear and comprehensive information about the purpose of the storage or access, and (b) gives consent to the storage or access." Sch A1 "inserted (5.2.2026) by Data (Use and Access) Act 2025 … Sch. 12; S.I. 2026/82, reg. 2(z13)" | https://www.legislation.gov.uk/uksi/2003/2426/schedule/A1 |
| 1c | Sch A1 para 4: strictly necessary | "Regulation 6(1) does not apply to … where the storage or access is strictly necessary for the provision of an information society service requested by the subscriber or user." Examples include "(ii) maintaining a record of selections made on a website, or information put into a website, by the subscriber or user." | same |
| 1d | Sch A1 para 5: **statistical purposes** (new) | "the sole purpose of the storage or access is to enable the person— (i) to collect information for statistical purposes about how the service is used with a view to making improvements to the service …" plus conditions: info "not shared with any other person except for the purpose of enabling that other person to assist with making improvements to the service or website", "clear and comprehensive information", and "(e) the subscriber or user is given a simple means of objecting, free of charge, to the storage or access and does not object." | same |
| 1e | Sch A1 para 6: **website appearance / functionality** (new) | "the sole purpose of the storage or access is— (i) to enable the way the website appears or functions when displayed on, or accessed by, the terminal equipment to adapt to the preferences of the subscriber or user, or (ii) to otherwise enable an enhancement of the appearance or functionality of the website …" plus the same clear-information and "simple means of objecting, free of charge" conditions. | same |
| 6a | UK GDPR Art 21(2) | "Where personal data are processed for direct marketing purposes, the data subject shall have the right to object at any time to processing of personal data concerning him or her for such marketing, which includes profiling to the extent that it is related to such direct marketing." | https://www.legislation.gov.uk/eur/2016/679/article/21 |
| 6b | UK GDPR Art 21(3) | "Where the data subject objects to processing for direct marketing purposes, the personal data shall no longer be processed for such purposes." | same |
| 6c | UK GDPR Art 22A–22D (replaced Art 22) | Art 22A: "a decision is based solely on automated processing if there is no meaningful human involvement in the taking of the decision" and is significant if "it produces a legal effect for the data subject, or … a similarly significant effect". Art 22C(2) safeguards must "enable the data subject to make representations…; … obtain human intervention…; … contest such decisions." Note: "substituted for Art. 22 (19.6.2025 for specified purposes, 5.2.2026 in so far as not already in force) by Data (Use and Access) Act 2025 … ss. 80(1)" | https://www.legislation.gov.uk/eur/2016/679/article/22A ; …/article/22C |
| 3-UK | Personalised-pricing disclosure | No UK equivalent found. DMCC Act 2024 Sch 20 (banned practices) has no "personalis" wording; its only price items are bait/bait-and-switch (paras 5–6). | https://www.legislation.gov.uk/ukpga/2024/13/schedule/20 (see NOT VERIFIED) |

## EU
| # | Rule | Verbatim | Source |
|---|---|---|---|
| 2 | ePrivacy Directive 2002/58 Art 5(3) (as amended 2009) | "Member States shall ensure that the storing of information, or the gaining of access to information already stored, in the terminal equipment of a subscriber or user is only allowed on condition that the subscriber or user concerned has given his or her consent, having been provided with clear and comprehensive information, in accordance with Directive 95/46/EC, inter alia, about the purposes of the processing. This shall not prevent any technical storage or access for the sole purpose of carrying out the transmission of a communication over an electronic communications network, or as strictly necessary in order for the provider of an information society service explicitly requested by the subscriber or user to provide the service." | https://publications.europa.eu/resource/celex/02002L0058-20091219 |
| 3 | Consumer Rights Directive 2011/83 Art 6(1)(ea) (inserted by 2019/2161) | Art 6(1): "Before the consumer is bound by a distance or off-premises contract, or any corresponding offer, the trader shall provide the consumer with the following information in a clear and comprehensible manner: … (ea) where applicable, that the price was personalised on the basis of automated decision-making;" | https://publications.europa.eu/resource/celex/02011L0083-20220528 |
| 4a | DSA 2022/2065 Art 27(1) | "Providers of online platforms that use recommender systems shall set out in their terms and conditions, in plain and intelligible language, the main parameters used in their recommender systems, as well as any options for the recipients of the service to modify or influence those main parameters." | https://publications.europa.eu/resource/celex/32022R2065 |
| 4b | DSA Art 3(i): who is an "online platform" | "'online platform' means a hosting service that, at the request of a recipient of the service, stores and disseminates information to the public, unless that activity is a minor and purely ancillary feature of another service …" A single-seller web shop is not a hosting service for third-party content, so Art 27 generally does not reach it. (This is our reading, not a quote.) | same |
| 4c | DSA Art 19(1): micro/small exemption | "This Section, with the exception of Article 24(3) thereof, shall not apply to providers of online platforms that qualify as micro or small enterprises as defined in Recommendation 2003/361/EC." Art 27 sits in this Section (Ch III, Section 3, Arts 19–28). Art 19(2): the exemption does not apply to designated very large online platforms. | same |
| 5a | AI Act 2024/1689 Art 50(1) | "Providers shall ensure that AI systems intended to interact directly with natural persons are designed and developed in such a way that the natural persons concerned are informed that they are interacting with an AI system, unless this is obvious from the point of view of a natural person who is reasonably well-informed, observant and circumspect, taking into account the circumstances and the context of use." | https://publications.europa.eu/resource/celex/32024R1689 |
| 5b | AI Act Art 113: application date | "It shall apply from 2 August 2026." (Art 50 is not one of the listed exceptions.) | same |
| 5c | Digital Omnibus on AI: **Regulation (EU) 2026/1744** of 8 July 2026, OJ L 24.7.2026 | Art 50(1) is unchanged. The Omnibus replaces only Art 50(7) (codes of practice) and adds a grace period to Art 111: "Providers of AI systems … generating synthetic audio, image, video or text content, that have been placed on the market before 2 August 2026 shall take the necessary steps in order to comply with Article 50(2) by 2 December 2026." It does not amend the Art 113 general date (2 Aug 2026); it changes points (a) and (c) and adds (d). In force "on the third day following that of its publication". | https://publications.europa.eu/resource/celex/32026R1744 |

## US
| # | Rule | Verbatim | Source |
|---|---|---|---|
| 7a | FTC, Operation AI Comply (press release, 25 Sep 2024) [WF] | "Using AI tools to trick, mislead, or defraud people is illegal," said FTC Chair Lina M. Khan. The release calls the sweep "its new law enforcement sweep called Operation AI Comply." | https://www.ftc.gov/news-events/news/press-releases/2024/09/ftc-announces-crackdown-deceptive-ai-claims-schemes |
| 7b | 16 CFR 465.4 | "It is an unfair or deceptive act or practice and a violation of this part for a business to provide compensation or other incentives in exchange for, or conditioned expressly or by implication on, the writing or creation of consumer reviews expressing a particular sentiment, whether positive or negative …" | https://www.ecfr.gov/current/title-16/part-465 (fetched via the eCFR renderer API) |
| 7c | 16 CFR 465.7(b): relevant if an assistant shows or summarises reviews | Violation "(b) For a business to materially misrepresent, expressly or by implication, that the consumer reviews … displayed in a portion of its website or platform … represent most or all the reviews submitted … when reviews are being suppressed (i.e., not displayable) based upon their ratings or their negative sentiment." | same |

## NOT VERIFIED
- **3-UK**: no UK rule requiring disclosure of personalised pricing was found. The DMCC Act 2024 Sch 20 text contains no such item. I did not check the CPUTR/DMCC general "material information" omission test for this point. Do not claim a UK equivalent of CRD Art 6(1)(ea).
- **8 California B&P Code §17941 (bot disclosure)**: leginfo.legislature.ca.gov returned a Cloudflare challenge to curl and 403 to WebFetch. Wording not verified.
- **8 Utah Code 13-75 (AI disclosure, 2025 amendments)**: le.utah.gov refused the connection. Not verified.
- **9 Moffatt v Air Canada, 2024 BCCRT 149**: CanLII and decisions.civilresolutionbc.ca both returned 403. No verbatim quote.
- **7 FTC "Keep your AI claims in check" blog (Feb 2023)**: ftc.gov blocked curl, and I did not try WebFetch on this page. Not verified.
- The secondary sources had conflicting dates for the Omnibus Art 50(2) grace period. The primary OJ text above settles it: **2 December 2026**, not 2027.
