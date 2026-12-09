# Page content status and SEO scores (9 December 2026)

Every page in the sitemap (150), split into pages whose content was rewritten in the rewrite programme ("new") and pages that still have their original content ("old"). Scores come from the production build of branch `seo/internal-external-link-optimization`.

**Two scorers, both out of 100:**
- **Strict** (all 70 `/products` pages): the scorer used for the product rewrites. It also checks 3,500+ words, 15+ in-text links, secondary-keyword coverage, a 1200px share image and planned links being live. The "48–52 before, 92+ after" scores of the product parents came from this scorer.
- **General** (the other 80 pages): `scripts/seo/score-all-pages.mjs`, 26 on-page checks from the rendered HTML only: title, meta, H1, keyword placement, headings, length, structured data, canonical, image alt text, links, external sources, readability, site-wide duplicates and text overlap with the most similar page. Target keyword is the page's first meta keyword, or its title.

A high score means the page is technically sound. It does not mean the facts are correct: old pages were not checked against primary sources, and several have known content problems (listed below).

## Summary

| Status | Group | Pages | Average | Lowest | Highest | Scorer |
|---|---|---|---|---|---|---|
| New | Service pages | 15 | 95.3 | 91 | 97 | general |
| New | Solution topic pages | 14 | 97.0 | 97 | 97 | general |
| New | Industry pages | 8 | 90.8 | 83 | 97 | general |
| New | Platform pages | 6 | 93.2 | 83 | 97 | general |
| New | Product parent pages | 11 | 97.7 | 95 | 100 | strict |
| Old | Product child pages | 59 | 80.6 | 71 | 88 | strict |
| Old | With-platform solution pages | 21 | 86.2 | 82 | 93 | general |
| Old | Blog posts | 2 | 93.0 | 88 | 98 | general |
| Old | Hub and utility pages | 14 | 68.8 | 53 | 81 | general |
| **New** | **All** | **54** | **95.3** | | | |
| **Old** | **All** | **96** | **80.4** | | | |

## Old pages: weakest first

### Product child pages (59): strict average 80.6

Known content problems the score can't see (from the parent rewrites):
- every set was generated with an "exactly N links" rule;
- several target keywords owned by other pages (`ai-accounting-automation` targets "accounting and finance automation"; product `ai-agent-development` targets the services keyword);
- claims that need checking (`ai-resume-screening-software` "suggested shortlists", `intelligent-document-processing` "confidence scoring", the healthcare page's BAA facts);
- `ai-automation-tools-for-businesses` overlaps the blog;
- industry children don't link their industry pages.

All 59 fail: share image not 1200px, and fewer than 15 in-text links. 52 are under 3,500 words. 43 cover under 70% of their secondary keywords.

| Score | Page | Words | Failed checks |
|---|---|---|---|
| 71 | /products/industry-specific-ai-automation/ai-real-estate-automation | 2663 | Visible words ≥ 3,500; FAQPage schema with 8+ questions; Open Graph title, description, 1200px image; 15+ unique contextual internal links; All link targets built and linked; Primary keyword words in URL slug; 70%+ of secondary keywords covered |
| 72 | /products/industry-specific-ai-automation/ai-legal-automation | 2738 | Visible words ≥ 3,500; FAQPage schema with 8+ questions; Open Graph title, description, 1200px image; 15+ unique contextual internal links; All link targets built and linked; Readability (Flesch ≥ 45); Primary keyword words in URL slug |
| 74 | /products/ai-hr-recruitment/ai-employee-management-software | 3206 | Primary keyword in title; Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 74 | /products/industry-specific-ai-automation/ai-logistics-automation | 2713 | Visible words ≥ 3,500; FAQPage schema with 8+ questions; Open Graph title, description, 1200px image; 15+ unique contextual internal links; All link targets built and linked; 70%+ of secondary keywords covered |
| 74 | /products/industry-specific-ai-automation/ai-education-automation | 2942 | Primary keyword in title; Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; All link targets built and linked; Readability (Flesch ≥ 45) |
| 74 | /products/general-ai-automation/enterprise-ai-automation-solutions | 2408 | Visible words ≥ 3,500; FAQPage schema with 8+ questions; Open Graph title, description, 1200px image; 15+ unique contextual internal links; Readability (Flesch ≥ 45); 70%+ of secondary keywords covered |
| 75 | /products/general-ai-automation/ai-automation-solutions | 2546 | Visible words ≥ 3,500; FAQPage schema with 8+ questions; Open Graph title, description, 1200px image; 15+ unique contextual internal links; Primary keyword words in URL slug; 70%+ of secondary keywords covered |
| 75 | /products/general-ai-automation/ai-automation-tools-for-businesses | 2620 | Primary keyword in 2+ H2s; Visible words ≥ 3,500; FAQPage schema with 8+ questions; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 77 | /products/ai-customer-support/ai-chatbot-software | 2811 | Title length 30–60 chars; Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 77 | /products/ai-hr-recruitment/ai-hr-automation | 2775 | Title length 30–60 chars; Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 77 | /products/ai-document-data-intelligence/ai-document-processing-software | 3366 | Title length 30–60 chars; Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 77 | /products/ai-agents-platforms/ai-agent-development | 3383 | Title length 30–60 chars; Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 78 | /products/ai-finance-accounting/ai-bookkeeping-software | 3123 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; All link targets built and linked; 70%+ of secondary keywords covered |
| 78 | /products/ai-ecommerce-automation/ai-ecommerce-automation-software | 3146 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; All link targets built and linked; 70%+ of secondary keywords covered |
| 78 | /products/ai-ecommerce-automation/ai-inventory-management-software | 3183 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; All link targets built and linked; 70%+ of secondary keywords covered |
| 78 | /products/ai-ecommerce-automation/ai-order-processing-automation | 3380 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; All link targets built and linked; 70%+ of secondary keywords covered |
| 78 | /products/ai-ecommerce-automation/ai-product-recommendation-software | 3179 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; All link targets built and linked; 70%+ of secondary keywords covered |
| 78 | /products/ai-ecommerce-automation/ai-shopping-assistant | 3234 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; All link targets built and linked; 70%+ of secondary keywords covered |
| 78 | /products/ai-document-data-intelligence/ai-ocr-software | 3377 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; All link targets built and linked; 70%+ of secondary keywords covered |
| 78 | /products/general-ai-automation/custom-ai-automation-software | 2459 | Visible words ≥ 3,500; FAQPage schema with 8+ questions; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 78 | /products/general-ai-automation/ai-powered-business-software | 2897 | Visible words ≥ 3,500; FAQPage schema with 8+ questions; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 78 | /products/general-ai-automation/intelligent-business-automation | 2558 | Visible words ≥ 3,500; FAQPage schema with 8+ questions; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 78 | /products/general-ai-automation/ai-integration-services | 2827 | Visible words ≥ 3,500; FAQPage schema with 8+ questions; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 78 | /products/general-ai-automation/end-to-end-ai-automation | 2849 | Visible words ≥ 3,500; FAQPage schema with 8+ questions; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 78 | /products/general-ai-automation/ai-process-optimization | 2753 | Visible words ≥ 3,500; FAQPage schema with 8+ questions; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 79 | /products/ai-hr-recruitment/ai-resume-screening-software | 3059 | Primary keyword in 2+ H2s; Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 79 | /products/ai-hr-recruitment/ai-interview-scheduling-software | 2560 | Primary keyword in 2+ H2s; Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 80 | /products/ai-finance-accounting/ai-accounting-automation | 4249 | Primary keyword in title; Open Graph title, description, 1200px image; 15+ unique contextual internal links; All link targets built and linked |
| 80 | /products/industry-specific-ai-automation/ai-healthcare-automation | 3701 | Primary keyword in title; Open Graph title, description, 1200px image; 15+ unique contextual internal links; All link targets built and linked; Primary keyword words in URL slug |
| 82 | /products/ai-sales-crm/ai-sales-assistant | 2279 | Title length 30–60 chars; Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links |
| 82 | /products/ai-customer-support/ai-customer-support-software | 2624 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 82 | /products/ai-customer-support/ai-customer-service-automation | 2722 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 82 | /products/ai-customer-support/ai-voice-agent | 2768 | Title length 30–60 chars; Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links |
| 82 | /products/ai-marketing-automation/ai-marketing-automation-software | 2490 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 82 | /products/ai-marketing-automation/ai-email-automation | 2554 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 82 | /products/ai-marketing-automation/ai-social-media-automation | 2618 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 82 | /products/ai-marketing-automation/ai-campaign-management-software | 2637 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 82 | /products/ai-hr-recruitment/ai-recruitment-software | 2725 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 82 | /products/ai-workflow-business-process-automation/business-process-automation-software | 2728 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 82 | /products/ai-workflow-business-process-automation/ai-task-automation | 2753 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 82 | /products/ai-workflow-business-process-automation/enterprise-workflow-automation | 2659 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 82 | /products/ai-finance-accounting/ai-invoice-processing-software | 3395 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 82 | /products/ai-finance-accounting/ai-expense-management-software | 3334 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 82 | /products/ai-finance-accounting/ai-financial-automation | 3375 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 82 | /products/ai-document-data-intelligence/ai-data-extraction-software | 3599 | Title length 30–60 chars; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 82 | /products/ai-agents-platforms/enterprise-ai-agents | 3338 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 87 | /products/ai-sales-crm/ai-sales-automation-software | 2336 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links |
| 87 | /products/ai-sales-crm/ai-crm-software | 2580 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links |
| 87 | /products/ai-sales-crm/ai-lead-generation-tools | 2791 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links |
| 87 | /products/ai-sales-crm/ai-lead-management-software | 2520 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links |
| 87 | /products/ai-customer-support/ai-virtual-assistant | 2852 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links |
| 87 | /products/ai-marketing-automation/ai-seo-automation-tools | 2570 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links |
| 87 | /products/ai-workflow-business-process-automation/ai-workflow-automation-software | 2927 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links |
| 87 | /products/ai-workflow-business-process-automation/intelligent-process-automation | 2804 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links |
| 87 | /products/ai-document-data-intelligence/intelligent-document-processing | 3559 | Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 87 | /products/ai-agents-platforms/ai-agent-platform | 3608 | Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 87 | /products/ai-agents-platforms/autonomous-ai-agents | 3542 | Open Graph title, description, 1200px image; 15+ unique contextual internal links; 70%+ of secondary keywords covered |
| 87 | /products/ai-agents-platforms/multi-agent-systems | 3251 | Visible words ≥ 3,500; Open Graph title, description, 1200px image; 15+ unique contextual internal links |
| 88 | /products/ai-document-data-intelligence/ai-contract-analysis | 3701 | Open Graph title, description, 1200px image; 15+ unique contextual internal links; All link targets built and linked |

### With-platform solution pages (21): general average 86.2

The weakest content on the site that is meant to rank. Generated from one template: each shares 50–60% of its text with a sibling page and has about 1,150 words. Rewrite, merge into the topic page, or noindex.

| Score | Page | Words | Failed checks |
|---|---|---|---|
| 82 | /solutions/ai-chatbots/with-salesforce | 1150 | Keyword in H1; Word count 1500+ [1150]; Cites external sources [0]; Text overlap with closest page under 20% [58% /solutions/ai-workflow-automation/with-salesforce] |
| 82 | /solutions/ai-chatbots/with-zapier | 1181 | Keyword in H1; Word count 1500+ [1181]; Cites external sources [0]; Text overlap with closest page under 20% [60% /solutions/ai-workflow-automation/with-zapier] |
| 82 | /solutions/lead-generation-automation/with-hubspot | 1199 | Keyword in H1; Word count 1500+ [1199]; Cites external sources [0]; Text overlap with closest page under 20% [59% /solutions/crm-automation/with-hubspot] |
| 82 | /solutions/lead-generation-automation/with-salesforce | 1174 | Keyword in H1; Word count 1500+ [1174]; Cites external sources [0]; Text overlap with closest page under 20% [60% /solutions/crm-automation/with-salesforce] |
| 85 | /solutions/document-automation/with-airtable | 1157 | Word count 1500+ [1157]; Cites external sources [0]; Readability (Flesch 30+) [29]; Text overlap with closest page under 20% [58% /solutions/crm-automation/with-airtable] |
| 87 | /solutions/ai-workflow-automation/with-hubspot | 1202 | Word count 1500+ [1202]; Cites external sources [0]; Text overlap with closest page under 20% [57% /solutions/crm-automation/with-hubspot] |
| 87 | /solutions/ai-workflow-automation/with-n8n | 1173 | Word count 1500+ [1173]; Cites external sources [0]; Text overlap with closest page under 20% [59% /solutions/reporting-automation/with-n8n] |
| 87 | /solutions/ai-workflow-automation/with-salesforce | 1174 | Word count 1500+ [1174]; Cites external sources [0]; Text overlap with closest page under 20% [59% /solutions/crm-automation/with-salesforce] |
| 87 | /solutions/ai-workflow-automation/with-zapier | 1194 | Word count 1500+ [1194]; Cites external sources [0]; Text overlap with closest page under 20% [59% /solutions/ai-chatbots/with-zapier] |
| 87 | /solutions/crm-automation/with-airtable | 1151 | Word count 1500+ [1151]; Cites external sources [0]; Text overlap with closest page under 20% [58% /solutions/document-automation/with-airtable] |
| 87 | /solutions/crm-automation/with-hubspot | 1166 | Word count 1500+ [1166]; Cites external sources [0]; Text overlap with closest page under 20% [61% /solutions/sales-automation/with-hubspot] |
| 87 | /solutions/crm-automation/with-salesforce | 1153 | Word count 1500+ [1153]; Cites external sources [0]; Text overlap with closest page under 20% [61% /solutions/lead-generation-automation/with-salesforce] |
| 87 | /solutions/customer-support-automation/with-zapier | 1207 | Word count 1500+ [1207]; Cites external sources [0]; Text overlap with closest page under 20% [57% /solutions/ai-workflow-automation/with-zapier] |
| 87 | /solutions/document-automation/with-n8n | 1145 | Word count 1500+ [1145]; Cites external sources [0]; Text overlap with closest page under 20% [61% /solutions/reporting-automation/with-n8n] |
| 87 | /solutions/document-automation/with-salesforce | 1159 | Word count 1500+ [1159]; Cites external sources [0]; Text overlap with closest page under 20% [60% /solutions/reporting-automation/with-salesforce] |
| 87 | /solutions/marketing-automation/with-hubspot | 1159 | Word count 1500+ [1159]; Cites external sources [0]; Text overlap with closest page under 20% [61% /solutions/sales-automation/with-hubspot] |
| 87 | /solutions/marketing-automation/with-salesforce | 1148 | Word count 1500+ [1148]; Cites external sources [0]; Text overlap with closest page under 20% [61% /solutions/crm-automation/with-salesforce] |
| 87 | /solutions/reporting-automation/with-n8n | 1131 | Word count 1500+ [1131]; Cites external sources [0]; Text overlap with closest page under 20% [62% /solutions/document-automation/with-n8n] |
| 87 | /solutions/reporting-automation/with-salesforce | 1134 | Word count 1500+ [1134]; Cites external sources [0]; Text overlap with closest page under 20% [61% /solutions/crm-automation/with-salesforce] |
| 87 | /solutions/sales-automation/with-hubspot | 1172 | Word count 1500+ [1172]; Cites external sources [0]; Text overlap with closest page under 20% [61% /solutions/crm-automation/with-hubspot] |
| 93 | /solutions/sales-automation/with-salesforce | 1638 | Keyword in meta; Cites external sources [0] |

### Blog posts (2): general average 93.0

| Score | Page | Words | Failed checks |
|---|---|---|---|
| 88 | /blog/ai-agents-vs-workflow-automation | 2456 | Keyword in meta; Keyword in an H2; 10+ internal links in body [9]; Cites external sources [0] |
| 98 | /blog/n8n-vs-zapier-vs-make | 2804 | 10+ internal links in body [9] |

### Hub and utility pages (14): general average 68.8

Low scores are expected for contact, legal and audit-form pages: they aren't meant to rank for a keyword, so ignore their keyword checks. The ones worth improving are the section hubs (`/services`, `/solutions`, `/industries`, `/platforms`, `/products`, `/blog`, `/case-studies`) and the home page.

| Score | Page | Words | Failed checks |
|---|---|---|---|
| 53 | /contact | 226 | Keyword in meta; Keyword in H1; Keyword in opening text; Keyword density 0.2–2.5% [0.00%]; 4+ H2 headings [3]; Keyword in an H2; Word count 1500+ [226]; FAQPage schema; 10+ internal links in body [1]; Cites external sources [0]; Text overlap with closest page under 20% [83% /free-automation-audit] |
| 53 | /free-automation-audit | 227 | Keyword in meta; Keyword in H1; Keyword in opening text; Keyword density 0.2–2.5% [0.00%]; 4+ H2 headings [3]; Keyword in an H2; Word count 1500+ [227]; FAQPage schema; 10+ internal links in body [1]; Cites external sources [0]; Text overlap with closest page under 20% [83% /contact] |
| 59 | /case-studies | 381 | Keyword in meta; Keyword in H1; Keyword in opening text; Keyword density 0.2–2.5% [0.00%]; Keyword in an H2; Word count 1500+ [381]; FAQPage schema; 10+ internal links in body [3]; Cites external sources [0]; Text overlap with closest page under 20% [26% /services] |
| 61 | /privacy-policy | 273 | Keyword in meta; Keyword in H1; Keyword in opening text; Keyword density 0.2–2.5% [0.00%]; Keyword in an H2; Word count 1500+ [273]; FAQPage schema; 10+ internal links in body [1]; Cites external sources [0]; Readability (Flesch 30+) [28] |
| 64 | /about | 500 | Keyword in meta; Keyword in H1; Keyword in opening text; Keyword density 0.2–2.5% [0.00%]; Keyword in an H2; Word count 1500+ [500]; FAQPage schema; 10+ internal links in body [2]; Cites external sources [0] |
| 65 | /platforms | 565 | Keyword in meta; Keyword in H1; Keyword in opening text; Keyword density 0.2–2.5% [0.00%]; Keyword in an H2; Word count 1500+ [565]; FAQPage schema; 10+ internal links in body [8]; Cites external sources [0]; Readability (Flesch 30+) [27] |
| 69 | /services | 496 | Keyword in meta; Keyword in H1; Keyword in opening text; Keyword density 0.2–2.5% [0.00%]; Keyword in an H2; Word count 1500+ [496]; FAQPage schema; Cites external sources [0] |
| 71 | /solutions | 1138 | Keyword in meta; Keyword in H1; Keyword in opening text; Keyword density 0.2–2.5% [0.00%]; Keyword in an H2; Word count 1500+ [1138]; FAQPage schema; Cites external sources [0] |
| 73 | /terms-conditions | 343 | Keyword in meta; Keyword density 0.2–2.5% [4.37%]; Keyword in an H2; Word count 1500+ [343]; FAQPage schema; 10+ internal links in body [1]; Cites external sources [0] |
| 76 | /case-studies/ai-receptionist-lead-response-automation | 3804 | Keyword in meta; Keyword in H1; Keyword in opening text; Keyword density 0.2–2.5% [0.00%]; Keyword in an H2; 10+ internal links in body [7]; Cites external sources [0] |
| 77 | /industries | 573 | Keyword in meta; Keyword in an H2; Word count 1500+ [573]; FAQPage schema; Cites external sources [0]; Readability (Flesch 30+) [6] |
| 80 | /blog | 202 | Keyword in meta; Keyword in an H2; Word count 1500+ [202]; FAQPage schema; Cites external sources [0] |
| 81 | / | 1825 | Keyword in meta; Keyword in H1; Keyword in an H2; BreadcrumbList schema; Cites external sources [0] |
| 81 | /products | 1492 | Keyword in meta; Keyword in an H2; Word count 1500+ [1492]; FAQPage schema; Cites external sources [0]; Readability (Flesch 30+) [28] |

## New pages (rewritten)

Most common gap: no links to sources. Only the six product parents re-verified on 9 December have a Sources list (48 of the 54 rewritten pages have none). Their 06 fact-check files already list the sources to add.

| Score | Page | Group | Words | Failed checks |
|---|---|---|---|---|
| 83 | /industries/ai-automation-for-healthcare | Industry pages | 6008 | Keyword in meta; Keyword in H1; Keyword density 0.2–2.5% [0.08%]; Keyword in an H2; Cites external sources [0] |
| 83 | /industries/ai-automation-for-real-estate | Industry pages | 6177 | Keyword in meta; Keyword in H1; Keyword density 0.2–2.5% [0.10%]; Keyword in an H2; Cites external sources [0] |
| 83 | /platforms/make-automation-services | Platform pages | 6887 | Keyword in title; Keyword in meta; Keyword in H1; Cites external sources [0] |
| 87 | /industries/ai-automation-for-professional-services | Industry pages | 5563 | Keyword in H1; Keyword density 0.2–2.5% [0.11%]; Keyword in an H2; Cites external sources [0] |
| 90 | /industries/ai-automation-for-ecommerce | Industry pages | 5543 | Keyword in H1; Keyword density 0.2–2.5% [0.18%]; Cites external sources [0] |
| 91 | /services/ai-knowledge-assistants | Service pages | 6169 | Keyword in meta; Keyword density 0.2–2.5% [0.19%]; Cites external sources [0] |
| 92 | /services/ai-agents-and-assistants | Service pages | 7033 | Keyword in title; Cites external sources [0] |
| 92 | /services/robotic-process-automation | Service pages | 6407 | Keyword in title; Cites external sources [0] |
| 92 | /services/ai-reporting-automation | Service pages | 6170 | Title length 30–60 [61]; Brand in title; Cites external sources [0] |
| 92 | /services/ai-lead-generation | Service pages | 6628 | Keyword in title; Cites external sources [0] |
| 92 | /industries/ai-automation-for-saas | Industry pages | 5868 | Keyword density 0.2–2.5% [0.17%]; Keyword in an H2; Cites external sources [0] |
| 92 | /platforms/gohighlevel-automation-services | Platform pages | 7126 | Keyword in title; Cites external sources [0] |
| 93 | /platforms/zapier-automation-services | Platform pages | 6041 | Cites external sources [0]; Text overlap with closest page under 20% [21% /platforms/make-automation-services] |
| 95 | /products/ai-customer-support | Product parent pages | 5452 | 70%+ of secondary keywords covered |
| 95 | /products/ai-workflow-business-process-automation | Product parent pages | 5357 | 70%+ of secondary keywords covered |
| 97 | /products/ai-hr-recruitment | Product parent pages | 5325 | Primary keyword words in URL slug |
| 97 | /products/ai-finance-accounting | Product parent pages | 5755 | Primary keyword words in URL slug |
| 97 | /products/ai-agents-platforms | Product parent pages | 5919 | Primary keyword words in URL slug |
| 97 | /products/industry-specific-ai-automation | Product parent pages | 5527 | Primary keyword words in URL slug |
| 97 | /products/general-ai-automation | Product parent pages | 5558 | Primary keyword words in URL slug |
| 97 | /services/ai-automation | Service pages | 6228 | Cites external sources [0] |
| 97 | /services/business-growth-automation | Service pages | 6544 | Cites external sources [0] |
| 97 | /services/data-and-integration | Service pages | 6964 | Cites external sources [0] |
| 97 | /services/ai-workflow-automation | Service pages | 6350 | Cites external sources [0] |
| 97 | /services/business-process-automation | Service pages | 6050 | Cites external sources [0] |
| 97 | /services/ai-agent-development | Service pages | 6698 | Cites external sources [0] |
| 97 | /services/ai-chatbots | Service pages | 6241 | Cites external sources [0] |
| 97 | /services/ai-voice-agents | Service pages | 6212 | Cites external sources [0] |
| 97 | /services/ai-strategy-advisory | Service pages | 6235 | Cites external sources [0] |
| 97 | /services/custom-ai-development | Service pages | 6092 | Cites external sources [0] |
| 97 | /solutions/ai-agents | Solution topic pages | 7463 | Cites external sources [0] |
| 97 | /solutions/ai-chatbots | Solution topic pages | 7128 | Cites external sources [0] |
| 97 | /solutions/ai-voice-agents | Solution topic pages | 6762 | Cites external sources [0] |
| 97 | /solutions/ai-workflow-automation | Solution topic pages | 6971 | Cites external sources [0] |
| 97 | /solutions/appointment-booking-automation | Solution topic pages | 7566 | Cites external sources [0] |
| 97 | /solutions/business-process-automation | Solution topic pages | 6431 | Cites external sources [0] |
| 97 | /solutions/crm-automation | Solution topic pages | 6799 | Cites external sources [0] |
| 97 | /solutions/customer-support-automation | Solution topic pages | 7318 | Cites external sources [0] |
| 97 | /solutions/document-automation | Solution topic pages | 6676 | Cites external sources [0] |
| 97 | /solutions/invoice-automation | Solution topic pages | 6637 | Cites external sources [0] |
| 97 | /solutions/lead-generation-automation | Solution topic pages | 7410 | Cites external sources [0] |
| 97 | /solutions/marketing-automation | Solution topic pages | 7121 | Cites external sources [0] |
| 97 | /solutions/reporting-automation | Solution topic pages | 6761 | Cites external sources [0] |
| 97 | /solutions/sales-automation | Solution topic pages | 6952 | Cites external sources [0] |
| 97 | /industries/ai-automation-for-finance-accounting | Industry pages | 5747 | Cites external sources [0] |
| 97 | /industries/ai-automation-for-law-firms | Industry pages | 6458 | Cites external sources [0] |
| 97 | /industries/ai-automation-for-marketing-agencies | Industry pages | 5644 | Cites external sources [0] |
| 97 | /platforms/n8n-automation-services | Platform pages | 7146 | Cites external sources [0] |
| 97 | /platforms/hubspot-automation-services | Platform pages | 6445 | Cites external sources [0] |
| 97 | /platforms/airtable-automation-services | Platform pages | 6576 | Cites external sources [0] |
| 100 | /products/ai-sales-crm | Product parent pages | 5207 | — |
| 100 | /products/ai-marketing-automation | Product parent pages | 5719 | — |
| 100 | /products/ai-ecommerce-automation | Product parent pages | 5348 | — |
| 100 | /products/ai-document-data-intelligence | Product parent pages | 5717 | — |
