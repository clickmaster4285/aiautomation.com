# 05 · Cannibalization audit

Checked on 8 December 2026 by grepping `content/` for "ecommerce", "e-commerce" and "shopify".

## Pages that cover e-commerce

| Page | Indexed | Owns |
|---|---|---|
| /products/ai-ecommerce-automation | Yes | AI e-commerce automation, ecommerce automation, Shopify/WooCommerce automation, ecommerce automation agency, "what can be automated in an online store", "how to use AI in ecommerce" |
| /products/ai-ecommerce-automation/* (5 children) | Yes | software, order processing, inventory, recommendations, shopping assistant |
| /solutions/*/for-ecommerce (14 pages) | No (noindex) | Nothing; kept noindexed until rewritten (see solution-indexing) |
| /solutions/customer-support-automation, /solutions/marketing-automation | Yes | Their generic job terms |
| **/industries/ai-automation-for-ecommerce** | Yes | AI automation for ecommerce (businesses), ecommerce business/operations/back office automation, automation for online stores and retailers |

## How the pages are kept apart

- **The product hub** describes the software capability (what the automation does inside a store). **This page** is the industry hub: what an e-commerce business should automate first by store stage, the seller rules that apply, costs and the process. It links to the product hub with the anchor "AI e-commerce automation". "E-commerce automation" appears in this page's headings only inside long-tail phrases (examples by store stage, tools, mistakes, cost), never as the title or H1 term.
- **Scope matches the product hub's accuracy rules:** stock sync, WMS, automatic purchase orders, carrier integrations, label buying and payments are presented as dedicated apps we connect to, not things we build.
- **Job pages** keep their terms; this page links to them for depth.
- **Noindexed for-ecommerce pages** remain in the route's automatic "Solutions for this industry" links only.

## Risk

Low. The remaining overlap is the shared word "ecommerce" in titles. The product hub's title leads with "AI E-commerce Automation"; this page leads with "AI Automation for E-commerce Businesses".
