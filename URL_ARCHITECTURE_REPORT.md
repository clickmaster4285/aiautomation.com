# URL Architecture Report

**Site:** https://clickmastersaiautomation.com/ · **Prepared:** 15 December 2026 · **Status: PROPOSED — no URL, robots or redirect change has been applied.**

This report categorizes every URL the site builds, states the role of each section, and gives the proposed decision per URL. The keyword each URL owns comes from `KEYWORD_OWNERSHIP_MAP.csv`, and the reasoning for every overlap decision is in `CANNIBALIZATION_RESOLUTION_REPORT.md`.

## 1. Inventory

| Section | URLs built | Indexable in the repo build | In repo sitemaps | Live today (15 Dec crawl) | Change proposed |
|---|---|---|---|---|---|
| Overview and hub pages (/, /services, /solutions, /products, /platforms, /industries, /blog, /case-studies) | 8 | 8 | 8 | 8 | None |
| Utility (/about, /contact, /free-automation-audit, /privacy-policy, /terms-conditions) | 5 | 5 | 5 | 5 | None |
| Services: 11 leaf services + 4 overview hubs | 15 | 15 | 15 | 15 | Copy only (E) |
| Solutions: 14 function pages | 14 | 14 | 14 | 14 | Copy only (E, F) |
| Solutions: with-<platform> | 21 | **0** (noindex, committed) | 0 | **21 indexable** (not deployed) | Deploy (A) |
| Solutions: for-<industry> | 182 | 0 (noindex since Nov 2026) | 0 | 0 in sitemap | None |
| Products: 11 category parents | 11 | 11 | 11 | 11 | None |
| Products: guides | 59 | 59 | 59 | 59 | 11 consolidated (B1), 6 noindexed (B2) |
| Platforms | 6 | 6 | 6 | 6 | None |
| Industries | 8 | 8 | 8 | 8 | Copy only (D) |
| Blog articles | 20 | 20 | 20 | about 15 (5 posts not yet deployed) | None |
| Case studies | 1 | 1 | 1 | 1 | None |
| Unrouted /services entries in `content/services/index.ts` | 6 | — (404, noindex) | 0 | 404 | None |
| **Total indexable** | | **147** | **147** | **163** (sitemap) | **130** after A + B |

*Source:* `.next/server/app` (local production build of branch `seo/internal-external-link-optimization`), the repo sitemap routes, and the live crawl of 15 December 2026. The "live today" blog count comes from the earlier deploy audit, which found five posts committed but not deployed.

After groups A and B, the indexable set falls from 163 live URLs to **130**: 147 in the repo, minus 11 redirected and 6 noindexed. The 21 with-* pages also leave the index. Every page that remains owns exactly one primary keyword, except the utility pages and the section hubs, which are navigational.

## 2. Page types and what each section is for

| Section | Page type | Intent it should serve | Should not target |
|---|---|---|---|
| / | Agency homepage | "ai automation agency" | Specific services, software queries |
| /services/* (11 leaf) | Agency service (transactional) | "<X> services", "<X> development", "<X> consulting" | Head terms whose SERP is vendor explainers or tool lists |
| /services/* (4 overview hubs) | Router | Broad category queries; pass links to leaf services | Leaf-service queries |
| /solutions/* | Hybrid: examples + offer | "<X> examples", "<X> use cases", and "<X> automation services" where no /services page exists | Hire-intent queries that a /services page owns |
| /products/* | **Buyer's guide** (despite the label) | "<X> software", "how to choose <X>", tool and category comparisons | Claims that the agency sells a software product |
| /platforms/* | Agency service, platform-specific | "<platform> automation services / expert / consultant" | Generic workflow queries |
| /industries/* | Industry solution | "ai automation for <industry>" | Narrow function queries (the product guides own those) |
| /blog/* | Informational guide, tutorial or comparison | How-to, vs, cost, checklist | Hire-intent queries |
| /case-studies/* | Proof | Brand and supporting links only | "ai receptionist for small business" until measured results exist |

**The "Products" label.** The /products section holds buyer's guides, not products the agency sells. Renaming the **nav label** only (for example to "Guides", keeping every URL) would make the page type honest to visitors. This is a site-wide nav change, so it is listed as optional group G and needs approval. **No URL change is proposed.** Moving 71 URLs is not justified by any evidence: there is no page-level GSC data showing the /products path is a problem.

## 3. Hierarchy

```
/                                   agency homepage – "ai automation agency"
├── /services                       hub – "ai automation services"
│   ├── 4 overview hubs             routers (ai-automation, agents-and-assistants, business-growth, data-and-integration)
│   └── 11 leaf services            hire intent
│       └── matching /solutions/*   examples and use cases (reciprocal links exist)
│           └── /blog/*             the how-to, vs and cost questions
├── /platforms/*                    platform-specific hire intent
├── /industries/*                   industry overviews
│   └── /products/industry-specific-ai-automation/*   narrow industry guides
├── /products/*                     buyer's guides by category
└── /case-studies/*                 proof, linked from the services it supports
```

The link rules that support this hierarchy are in `INTERNAL_LINKING_PLAN.md`.

## 4. Decisions that need approval

| Group | What | URLs affected | Type of change |
|---|---|---|---|
| **A** | Deploy the with-* noindex already committed in ce58bca | 21 | Deploy only |
| **B1** | Consolidate 11 old-template product guides (move unique sections, 301, update links, nav, sitemap and hub cards) | 11 sources + 10 targets | Redirects (URL change) |
| **B2** | Noindex 6 old-template product guides (new `lib/product-indexing.ts`, sitemap exclusion, link handling) | 6 | Robots change |
| **D** | Differentiate industry duplicates (finance H1, e-commerce software opening, product industry hub) | 4 | Copy |
| **E** | Definition-first openings on 5 solution pages; meta keyword clean-up on 2 services | 7 | Copy |
| **F** | Add 13 contextual links (service/solution gaps, homepage → case study, industry → blog, industry → case study) and fix 2 linker rules that send head-term anchors to the wrong page (F1–F15 in `INTERNAL_LINKING_PLAN.md`) | 13 pages + linker | Links |
| **G** (optional) | Rename the "Products" nav label | nav | Label only |

Group H (the unrouted /services entries) is **retained without change**.

## 5. Full URL inventory with proposed decisions

**Columns:**
- *Words*: visible words in the main content of the built page.
- *Ctx in-links*: distinct built pages linking from their main content (header, nav and footer excluded; noindexed for-* pages included).
- *Primary keyword owned*: from `KEYWORD_OWNERSHIP_MAP.csv`.

The 182 for-* pages are left out (all noindex, no change), as are the 6 unrouted /services entries (404, no change).

| # | URL | Type | Words | Ctx in-links | Robots (build) | Primary keyword owned | Proposed decision |
|---|---|---|---|---|---|---|---|
| 1 | /blog/ai-agent-evaluation-checklist | Blog article | 3957 | 10 | index | ai agent evaluation checklist | Retain |
| 2 | /blog/ai-agents-vs-ai-assistants | Blog article | 3375 | 12 | index | ai agents vs ai assistants | Retain |
| 3 | /blog/ai-agents-vs-workflow-automation | Blog article | 2390 | 41 | index | ai agents vs workflow automation | Retain |
| 4 | /blog/ai-chatbot-testing | Blog article | 3975 | 8 | index | ai chatbot testing | Retain |
| 5 | /blog/ai-readiness-assessment-checklist | Blog article | 4285 | 3 | index | ai readiness assessment | Retain |
| 6 | /blog/ai-voice-agent-cost | Blog article | 3823 | 3 | index | ai voice agent cost | Retain |
| 7 | /blog/ai-voice-agent-testing | Blog article | 4043 | 7 | index | ai voice agent testing | Retain |
| 8 | /blog/bpa-vs-rpa-vs-workflow-automation | Blog article | 3661 | 6 | index | bpa vs rpa vs workflow automation | Retain |
| 9 | /blog/crm-erp-integration | Blog article | 2995 | 15 | index | crm and erp integration | Retain |
| 10 | /blog/how-to-automate-a-business-process | Blog article | 3967 | 14 | index | how to automate a business process | Retain |
| 11 | /blog/how-to-automate-business-reporting | Blog article | 3816 | 5 | index | how to automate business reporting | Retain |
| 12 | /blog/how-to-scope-an-ai-project | Blog article | 3658 | 3 | index | how to scope an ai project | Retain |
| 13 | /blog/inbound-lead-funnel-audit | Blog article | 4395 | 4 | index | inbound lead funnel audit | Retain |
| 14 | /blog/lead-qualification-questions | Blog article | 3999 | 3 | index | lead qualification questions | Retain |
| 15 | /blog/n8n-vs-zapier-vs-make | Blog article | 2625 | 43 | index | n8n vs zapier vs make | Retain |
| 16 | /blog/prepare-documents-for-ai-knowledge-base | Blog article | 3792 | 4 | index | prepare documents for ai knowledge base | Retain |
| 17 | /blog/processes-suitable-for-rpa | Blog article | 3834 | 6 | index | processes suitable for rpa | Retain |
| 18 | /blog/rag-evaluation | Blog article | 4321 | 7 | index | rag evaluation | Retain |
| 19 | /blog/sales-automation-vs-marketing-automation | Blog article | 3137 | 12 | index | sales automation vs marketing automation | Retain |
| 20 | /blog/workflow-automation-roi | Blog article | 3419 | 23 | index | workflow automation roi | Retain |
| 21 | /case-studies/ai-receptionist-lead-response-automation | Case study | 3326 | 17 | index | — | Retain |
| 22 | /industries/ai-automation-for-ecommerce | Industry | 6638 | 62 | index | ai automation for ecommerce | F Add contextual links |
| 23 | /industries/ai-automation-for-finance-accounting | Industry | 8411 | 49 | index | ai automation for accounting firms | D Differentiate (H1) |
| 24 | /industries/ai-automation-for-healthcare | Industry | 5395 | 44 | index | ai automation for healthcare | F Add contextual links |
| 25 | /industries/ai-automation-for-law-firms | Industry | 5786 | 39 | index | ai automation for law firms | F Add contextual links |
| 26 | /industries/ai-automation-for-marketing-agencies | Industry | 5031 | 11 | index | ai automation for marketing agencies | F Add contextual links |
| 27 | /industries/ai-automation-for-professional-services | Industry | 4976 | 31 | index | ai automation for professional services | Retain |
| 28 | /industries/ai-automation-for-real-estate | Industry | 5521 | 40 | index | ai automation for real estate | F Add contextual links |
| 29 | /industries/ai-automation-for-saas | Industry | 5238 | 36 | index | ai automation for saas | F Add contextual links |
| 30 | / | Overview / hub | 1524 | 0 | index | ai automation agency | F Add contextual link |
| 31 | /blog | Overview / hub | 1133 | 0 | index | — | Retain |
| 32 | /case-studies | Overview / hub | 318 | 1 | index | — | Retain |
| 33 | /industries | Overview / hub | 505 | 5 | index | ai automation by industry | D Differentiate (link to product hub); F |
| 34 | /platforms | Overview / hub | 419 | 4 | index | — | Retain |
| 35 | /products | Overview / hub | 1164 | 0 | index | — | Retain |
| 36 | /services | Overview / hub | 689 | 6 | index | ai automation services | Retain |
| 37 | /solutions | Overview / hub | 485 | 10 | index | ai automation solutions | Retain |
| 38 | /platforms/airtable-automation-services | Platform | 5846 | 34 | index | airtable automation services | Retain |
| 39 | /platforms/gohighlevel-automation-services | Platform | 6301 | 21 | index | gohighlevel automation services | Retain |
| 40 | /platforms/hubspot-automation-services | Platform | 5740 | 51 | index | hubspot automation services | Retain |
| 41 | /platforms/make-automation-services | Platform | 6170 | 74 | index | make.com automation services | Retain |
| 42 | /platforms/n8n-automation-services | Platform | 6426 | 93 | index | n8n automation services | Retain |
| 43 | /platforms/zapier-automation-services | Platform | 5463 | 82 | index | zapier automation services | Retain |
| 44 | /products/ai-agents-platforms | Product (category parent) | 5446 | 20 | index | ai agents for business | Retain |
| 45 | /products/ai-customer-support | Product (category parent) | 5021 | 19 | index | ai customer support | Retain |
| 46 | /products/ai-document-data-intelligence | Product (category parent) | 5220 | 16 | index | ai document and data intelligence | Retain |
| 47 | /products/ai-ecommerce-automation | Product (category parent) | 4945 | 13 | index | ai product data and catalog automation | Retain |
| 48 | /products/ai-finance-accounting | Product (category parent) | 5288 | 16 | index | ai finance and accounting automation | Retain |
| 49 | /products/ai-hr-recruitment | Product (category parent) | 4898 | 11 | index | ai hr and recruitment automation | Retain |
| 50 | /products/ai-marketing-automation | Product (category parent) | 5307 | 16 | index | ai marketing automation | Retain |
| 51 | /products/ai-sales-crm | Product (category parent) | 4803 | 17 | index | ai crm | Retain |
| 52 | /products/ai-workflow-business-process-automation | Product (category parent) | 4918 | 20 | index | ai workflow and business process automation | Retain |
| 53 | /products/general-ai-automation | Product (category parent) | 5065 | 14 | index | ai automation for business | Retain |
| 54 | /products/industry-specific-ai-automation | Product (category parent) | 5037 | 69 | index | industry-specific ai solutions | D Differentiate |
| 55 | /products/ai-agents-platforms/ai-agent-development | Product (guide) | 4348 | 30 | index | ai agent development process | Retain |
| 56 | /products/ai-agents-platforms/ai-agent-platform | Product (guide) | 3233 | 12 | index | — | B2-1 Noindex |
| 57 | /products/ai-agents-platforms/autonomous-ai-agents | Product (guide) | 3168 | 19 | index | — | B1-1 Consolidate → /products/ai-agents-platforms |
| 58 | /products/ai-agents-platforms/enterprise-ai-agents | Product (guide) | 2954 | 8 | index | — | B1-2 Consolidate → /products/general-ai-automation/enterprise-ai-automation-solutions |
| 59 | /products/ai-agents-platforms/multi-agent-systems | Product (guide) | 2891 | 15 | index | — | B1-3 Consolidate → /products/ai-agents-platforms |
| 60 | /products/ai-customer-support/ai-chatbot-software | Product (guide) | 5966 | 38 | index | ai chatbot software | Retain |
| 61 | /products/ai-customer-support/ai-customer-service-automation | Product (guide) | 4537 | 44 | index | ai customer service automation | Retain |
| 62 | /products/ai-customer-support/ai-customer-support-software | Product (guide) | 3967 | 25 | index | ai customer support software | Retain |
| 63 | /products/ai-customer-support/ai-virtual-assistant | Product (guide) | 2490 | 40 | index | — | B2-2 Noindex |
| 64 | /products/ai-customer-support/ai-voice-agent | Product (guide) | 4436 | 28 | index | ai voice agent software | Retain |
| 65 | /products/ai-document-data-intelligence/ai-contract-analysis | Product (guide) | 3313 | 25 | index | — | B2-3 Noindex |
| 66 | /products/ai-document-data-intelligence/ai-data-extraction-software | Product (guide) | 7681 | 45 | index | ai data extraction software | Retain |
| 67 | /products/ai-document-data-intelligence/ai-document-processing-software | Product (guide) | 6741 | 32 | index | ai document processing software | Retain |
| 68 | /products/ai-document-data-intelligence/ai-ocr-software | Product (guide) | 4677 | 12 | index | ai ocr software | Retain |
| 69 | /products/ai-document-data-intelligence/intelligent-document-processing | Product (guide) | 3189 | 31 | index | — | B1-4 Consolidate → …/ai-document-processing-software |
| 70 | /products/ai-ecommerce-automation/ai-ecommerce-automation-software | Product (guide) | 5272 | 22 | index | ai ecommerce automation software | D Differentiate (opening) |
| 71 | /products/ai-ecommerce-automation/ai-inventory-management-software | Product (guide) | 4860 | 36 | index | ai inventory management software | Retain |
| 72 | /products/ai-ecommerce-automation/ai-order-processing-automation | Product (guide) | 4565 | 38 | index | ai order processing automation | Retain |
| 73 | /products/ai-ecommerce-automation/ai-product-recommendation-software | Product (guide) | 4875 | 21 | index | ai product recommendation software | Retain |
| 74 | /products/ai-ecommerce-automation/ai-shopping-assistant | Product (guide) | 5024 | 18 | index | ai shopping assistant | Retain |
| 75 | /products/ai-finance-accounting/ai-accounting-automation | Product (guide) | 4176 | 22 | index | ai accounting automation | Retain |
| 76 | /products/ai-finance-accounting/ai-bookkeeping-software | Product (guide) | 5212 | 28 | index | ai bookkeeping software | Retain |
| 77 | /products/ai-finance-accounting/ai-expense-management-software | Product (guide) | 2962 | 9 | index | — | B2-4 Noindex |
| 78 | /products/ai-finance-accounting/ai-financial-automation | Product (guide) | 2987 | 26 | index | — | B1-5 Consolidate → /products/ai-finance-accounting |
| 79 | /products/ai-finance-accounting/ai-invoice-processing-software | Product (guide) | 3021 | 51 | index | — | B1-6 Consolidate → /solutions/invoice-automation |
| 80 | /products/ai-hr-recruitment/ai-employee-management-software | Product (guide) | 4815 | 9 | index | ai employee management software | Retain |
| 81 | /products/ai-hr-recruitment/ai-hr-automation | Product (guide) | 5948 | 13 | index | ai hr automation | Retain |
| 82 | /products/ai-hr-recruitment/ai-interview-scheduling-software | Product (guide) | 5126 | 17 | index | ai interview scheduling software | Retain |
| 83 | /products/ai-hr-recruitment/ai-recruitment-software | Product (guide) | 4410 | 8 | index | ai recruitment software | Retain |
| 84 | /products/ai-hr-recruitment/ai-resume-screening-software | Product (guide) | 5129 | 8 | index | ai resume screening software | Retain |
| 85 | /products/ai-marketing-automation/ai-campaign-management-software | Product (guide) | 4339 | 17 | index | ai campaign management software | Retain |
| 86 | /products/ai-marketing-automation/ai-email-automation | Product (guide) | 3982 | 44 | index | ai email automation | Retain |
| 87 | /products/ai-marketing-automation/ai-marketing-automation-software | Product (guide) | 4049 | 25 | index | ai marketing automation software | Retain |
| 88 | /products/ai-marketing-automation/ai-seo-automation-tools | Product (guide) | 2239 | 8 | index | — | B2-5 Noindex |
| 89 | /products/ai-marketing-automation/ai-social-media-automation | Product (guide) | 3957 | 8 | index | ai social media automation | Retain |
| 90 | /products/ai-sales-crm/ai-crm-software | Product (guide) | 2244 | 44 | index | — | B1-7 Consolidate → /products/ai-sales-crm |
| 91 | /products/ai-sales-crm/ai-lead-generation-tools | Product (guide) | 2453 | 25 | index | — | B2-6 Noindex |
| 92 | /products/ai-sales-crm/ai-lead-management-software | Product (guide) | 2180 | 47 | index | — | B1-8 Consolidate → /solutions/crm-automation |
| 93 | /products/ai-sales-crm/ai-sales-assistant | Product (guide) | 4182 | 24 | index | ai sales assistant | Retain |
| 94 | /products/ai-sales-crm/ai-sales-automation-software | Product (guide) | 2004 | 26 | index | — | B1-9 Consolidate → /solutions/sales-automation |
| 95 | /products/ai-workflow-business-process-automation/ai-task-automation | Product (guide) | 4939 | 78 | index | ai task automation | Retain |
| 96 | /products/ai-workflow-business-process-automation/ai-workflow-automation-software | Product (guide) | 2571 | 33 | index | — | B1-10 Consolidate → …/ai-automation-tools-for-businesses |
| 97 | /products/ai-workflow-business-process-automation/business-process-automation-software | Product (guide) | 4256 | 24 | index | business process automation software | Retain |
| 98 | /products/ai-workflow-business-process-automation/enterprise-workflow-automation | Product (guide) | 4287 | 22 | index | enterprise workflow automation | Retain |
| 99 | /products/ai-workflow-business-process-automation/intelligent-process-automation | Product (guide) | 2430 | 27 | index | — | B1-11 Consolidate → …/intelligent-business-automation |
| 100 | /products/general-ai-automation/ai-automation-solutions | Product (guide) | 4614 | 10 | index | ai automation for small business | Retain |
| 101 | /products/general-ai-automation/ai-automation-tools-for-businesses | Product (guide) | 4392 | 10 | index | ai automation tools for business | Retain |
| 102 | /products/general-ai-automation/ai-integration-services | Product (guide) | 5196 | 42 | index | ai integration services | Retain |
| 103 | /products/general-ai-automation/ai-powered-business-software | Product (guide) | 4607 | 9 | index | ai powered business software | Retain |
| 104 | /products/general-ai-automation/ai-process-optimization | Product (guide) | 5194 | 35 | index | ai process optimization | Retain |
| 105 | /products/general-ai-automation/custom-ai-automation-software | Product (guide) | 4817 | 12 | index | custom ai automation software | Retain |
| 106 | /products/general-ai-automation/end-to-end-ai-automation | Product (guide) | 5550 | 11 | index | end-to-end ai automation | Retain |
| 107 | /products/general-ai-automation/enterprise-ai-automation-solutions | Product (guide) | 5036 | 13 | index | enterprise ai automation | Retain |
| 108 | /products/general-ai-automation/intelligent-business-automation | Product (guide) | 5670 | 26 | index | intelligent business automation | Retain |
| 109 | /products/industry-specific-ai-automation/ai-education-automation | Product (guide) | 5220 | 19 | index | ai education automation | Retain |
| 110 | /products/industry-specific-ai-automation/ai-healthcare-automation | Product (guide) | 4138 | 21 | index | medical practice automation | Retain |
| 111 | /products/industry-specific-ai-automation/ai-legal-automation | Product (guide) | 5315 | 23 | index | legal workflow automation | Retain |
| 112 | /products/industry-specific-ai-automation/ai-logistics-automation | Product (guide) | 5431 | 52 | index | ai logistics automation | Retain |
| 113 | /products/industry-specific-ai-automation/ai-real-estate-automation | Product (guide) | 4699 | 20 | index | real estate automation software | Retain |
| 114 | /services/ai-agent-development | Service | 7213 | 45 | index | ai agent development services | Retain |
| 115 | /services/ai-chatbots | Service | 7449 | 60 | index | ai chatbot development services | Retain |
| 116 | /services/ai-knowledge-assistants | Service | 8140 | 42 | index | ai knowledge assistant development | Retain |
| 117 | /services/ai-lead-generation | Service | 7148 | 69 | index | ai lead generation services | Retain |
| 118 | /services/ai-reporting-automation | Service | 7970 | 34 | index | ai reporting automation services | Retain |
| 119 | /services/ai-strategy-advisory | Service | 5498 | 79 | index | ai strategy consulting | F Add contextual link |
| 120 | /services/ai-voice-agents | Service | 6754 | 58 | index | ai voice agent development | Retain |
| 121 | /services/ai-workflow-automation | Service | 6328 | 92 | index | ai workflow automation services | Retain |
| 122 | /services/business-process-automation | Service | 7903 | 57 | index | business process automation services | Retain |
| 123 | /services/custom-ai-development | Service | 5378 | 30 | index | custom ai development services | E Differentiate (copy) |
| 124 | /services/robotic-process-automation | Service | 9023 | 59 | index | robotic process automation services | Retain |
| 125 | /services/ai-agents-and-assistants | Service (overview hub) | 6293 | 24 | index | ai assistant development services | Retain |
| 126 | /services/ai-automation | Service (overview hub) | 5483 | 38 | index | ai process automation services | E Differentiate (copy) |
| 127 | /services/business-growth-automation | Service (overview hub) | 5792 | 17 | index | business growth automation | Retain |
| 128 | /services/data-and-integration | Service (overview hub) | 6225 | 74 | index | data and integration services | Retain |
| 129 | /solutions/ai-agents | Solution | 6611 | 42 | index | ai agent examples | Retain |
| 130 | /solutions/ai-chatbots | Solution | 6249 | 37 | index | ai chatbot examples | Retain |
| 131 | /solutions/ai-voice-agents | Solution | 5974 | 40 | index | ai voice agent examples | F Add contextual link |
| 132 | /solutions/ai-workflow-automation | Solution | 6176 | 46 | index | ai workflow automation examples | Retain |
| 133 | /solutions/appointment-booking-automation | Solution | 6701 | 107 | index | appointment booking automation | E Differentiate (copy) |
| 134 | /solutions/business-process-automation | Solution | 5743 | 45 | index | business process automation examples | Retain |
| 135 | /solutions/crm-automation | Solution | 5973 | 104 | index | crm automation services | E Differentiate (copy) |
| 136 | /solutions/customer-support-automation | Solution | 6470 | 131 | index | customer support automation | E Differentiate (copy) |
| 137 | /solutions/document-automation | Solution | 5835 | 147 | index | document automation services | Retain |
| 138 | /solutions/invoice-automation | Solution | 5824 | 123 | index | invoice automation | E Differentiate (copy) |
| 139 | /solutions/lead-generation-automation | Solution | 6522 | 69 | index | lead generation automation | Retain |
| 140 | /solutions/marketing-automation | Solution | 6259 | 40 | index | marketing automation services | Retain |
| 141 | /solutions/reporting-automation | Solution | 5994 | 139 | index | reporting automation examples | Retain |
| 142 | /solutions/sales-automation | Solution | 6106 | 35 | index | sales automation services | E Differentiate (copy) |
| 143 | /solutions/ai-chatbots/with-salesforce | Solution (with-platform) | 962 | 0 | noindex, follow | — | A Noindex (deploy) |
| 144 | /solutions/ai-chatbots/with-zapier | Solution (with-platform) | 1011 | 0 | noindex, follow | — | A Noindex (deploy) |
| 145 | /solutions/ai-workflow-automation/with-hubspot | Solution (with-platform) | 1013 | 0 | noindex, follow | — | A Noindex (deploy) |
| 146 | /solutions/ai-workflow-automation/with-n8n | Solution (with-platform) | 1058 | 0 | noindex, follow | — | A Noindex (deploy) |
| 147 | /solutions/ai-workflow-automation/with-salesforce | Solution (with-platform) | 985 | 0 | noindex, follow | — | A Noindex (deploy) |
| 148 | /solutions/ai-workflow-automation/with-zapier | Solution (with-platform) | 1026 | 0 | noindex, follow | — | A Noindex (deploy) |
| 149 | /solutions/crm-automation/with-airtable | Solution (with-platform) | 974 | 0 | noindex, follow | — | A Noindex (deploy) |
| 150 | /solutions/crm-automation/with-hubspot | Solution (with-platform) | 983 | 0 | noindex, follow | — | A Noindex (deploy) |
| 151 | /solutions/crm-automation/with-salesforce | Solution (with-platform) | 970 | 0 | noindex, follow | — | A Noindex (deploy) |
| 152 | /solutions/customer-support-automation/with-zapier | Solution (with-platform) | 1039 | 0 | noindex, follow | — | A Noindex (deploy) |
| 153 | /solutions/document-automation/with-airtable | Solution (with-platform) | 970 | 0 | noindex, follow | — | A Noindex (deploy) |
| 154 | /solutions/document-automation/with-n8n | Solution (with-platform) | 1016 | 0 | noindex, follow | — | A Noindex (deploy) |
| 155 | /solutions/document-automation/with-salesforce | Solution (with-platform) | 967 | 0 | noindex, follow | — | A Noindex (deploy) |
| 156 | /solutions/lead-generation-automation/with-hubspot | Solution (with-platform) | 1011 | 0 | noindex, follow | — | A Noindex (deploy) |
| 157 | /solutions/lead-generation-automation/with-salesforce | Solution (with-platform) | 986 | 0 | noindex, follow | — | A Noindex (deploy) |
| 158 | /solutions/marketing-automation/with-hubspot | Solution (with-platform) | 975 | 0 | noindex, follow | — | A Noindex (deploy) |
| 159 | /solutions/marketing-automation/with-salesforce | Solution (with-platform) | 963 | 0 | noindex, follow | — | A Noindex (deploy) |
| 160 | /solutions/reporting-automation/with-n8n | Solution (with-platform) | 1007 | 0 | noindex, follow | — | A Noindex (deploy) |
| 161 | /solutions/reporting-automation/with-salesforce | Solution (with-platform) | 947 | 0 | noindex, follow | — | A Noindex (deploy) |
| 162 | /solutions/sales-automation/with-hubspot | Solution (with-platform) | 990 | 0 | noindex, follow | — | A Noindex (deploy) |
| 163 | /solutions/sales-automation/with-salesforce | Solution (with-platform) | 1517 | 0 | noindex, follow | — | A Noindex (deploy) |
| 164 | /about | Utility | 843 | 2 | index | — | Retain |
| 165 | /contact | Utility | 199 | 6 | index | — | Retain |
| 166 | /free-automation-audit | Utility | 330 | 346 | index | — | Retain |
| 167 | /privacy-policy | Utility | 245 | 0 | index | — | Retain |
| 168 | /terms-conditions | Utility | 312 | 0 | index | — | Retain |
