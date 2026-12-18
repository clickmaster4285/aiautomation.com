# 02 · Keyword verification (rendered HTML, production build of 11 Dec 2026)

Primary keyword = first entry of the page's meta keywords (industry pages declare none, so the primary from their package 03 file is used). Checks are exact-phrase, case-insensitive. "Intro" = first 160 words of the page body. "Alt" = in-body image alt text or the share-image alt (product pages render no in-body images). Density = primary-keyword words ÷ all body words.

Stuffing threshold: density above 2.5% or any 4-word phrase repeated 12+ times. **No page exceeds 2.5% density.** Three pages repeat a stock phrase heavily (listed in 03-missing-keywords.md).

| URL | Primary | Title | Meta | H1 | H2s | Intro | FAQs | Alt | Body uses | Density |
|---|---|---|---|---|---|---|---|---|---|---|
| /about | (brand page: no target keyword by design) | - | - | - | - | - | - | - | - | - |
| /industries/ai-automation-for-ecommerce | AI automation for ecommerce | yes | yes | yes | 2 | yes | 1 | **no** | 3 | - |
| /industries/ai-automation-for-finance-accounting | AI automation for finance and accounting | yes | yes | yes | 2 | yes | 1 | **no** | 5 | - |
| /industries/ai-automation-for-healthcare | AI automation for healthcare | yes | yes | yes | 2 | yes | 1 | **no** | 3 | - |
| /industries/ai-automation-for-law-firms | AI automation for law firms | yes | yes | yes | 2 | yes | 1 | **no** | 3 | - |
| /industries/ai-automation-for-marketing-agencies | AI automation for marketing agencies | yes | yes | yes | 2 | yes | 1 | **no** | 3 | - |
| /industries/ai-automation-for-professional-services | AI automation for professional services | yes | yes | yes | 2 | yes | 1 | **no** | 3 | - |
| /industries/ai-automation-for-real-estate | AI automation for real estate | yes | yes | yes | 2 | yes | 1 | **no** | 3 | - |
| /industries/ai-automation-for-saas | AI automation for SaaS | yes | yes | yes | 2 | yes | 1 | **no** | 3 | - |
| /platforms/airtable-automation-services | airtable automation services | yes | yes | yes | 3 | yes | 4 | **no** | 8 | 0.37% |
| /platforms/gohighlevel-automation-services | gohighlevel automation services | **no** | yes | yes | 3 | yes | 4 | **no** | 8 | 0.34% |
| /platforms/hubspot-automation-services | hubspot automation services | yes | yes | yes | 3 | yes | 4 | **no** | 8 | 0.38% |
| /platforms/make-automation-services | make automation services | **no** | **no** | **no** | 3 | yes | 4 | **no** | 7 | 0.31% |
| /platforms/n8n-automation-services | n8n automation services | yes | yes | yes | 3 | yes | 4 | **no** | 8 | 0.34% |
| /platforms/zapier-automation-services | zapier automation services | yes | yes | yes | 3 | yes | 4 | **no** | 8 | 0.4% |
| /products/ai-agents-platforms | AI agents for business | yes | yes | yes | 4 | yes | 2 | yes | 7 | 0.47% |
| /products/ai-agents-platforms/ai-agent-development | AI agent development | yes | yes | yes | 6 | yes | 2 | yes | 19 | 1.18% |
| /products/ai-customer-support | AI customer support | yes | yes | yes | 7 | yes | 7 | yes | 22 | 1.21% |
| /products/ai-customer-support/ai-chatbot-software | AI chatbot software | yes | yes | yes | 7 | yes | 4 | yes | 17 | 0.79% |
| /products/ai-customer-support/ai-customer-service-automation | AI customer service automation | yes | yes | yes | 2 | yes | 2 | yes | 7 | 0.56% |
| /products/ai-customer-support/ai-customer-support-software | AI customer support software | yes | yes | yes | 4 | yes | 2 | yes | 10 | 0.9% |
| /products/ai-customer-support/ai-voice-agent | AI voice agent | yes | yes | yes | 9 | yes | 6 | yes | 33 | 2.02% |
| /products/ai-document-data-intelligence | AI document and data intelligence | yes | yes | yes | 2 | yes | 2 | yes | 5 | 0.44% |
| /products/ai-document-data-intelligence/ai-data-extraction-software | AI data extraction software | yes | yes | yes | 2 | yes | 2 | yes | 7 | 0.33% |
| /products/ai-document-data-intelligence/ai-document-processing-software | AI document processing software | yes | yes | yes | 3 | yes | 0 | yes | 7 | 0.38% |
| /products/ai-document-data-intelligence/ai-ocr-software | AI OCR software | yes | yes | yes | 5 | yes | 2 | yes | 11 | 0.63% |
| /products/ai-ecommerce-automation | AI e-commerce automation | yes | yes | yes | 2 | yes | 2 | yes | 10 | 0.56% |
| /products/ai-ecommerce-automation/ai-ecommerce-automation-software | AI ecommerce automation software | yes | yes | yes | 2 | yes | 0 | yes | 6 | 0.41% |
| /products/ai-ecommerce-automation/ai-inventory-management-software | AI inventory management software | yes | yes | yes | 3 | yes | 0 | yes | 8 | 0.6% |
| /products/ai-ecommerce-automation/ai-order-processing-automation | AI order processing automation | yes | yes | yes | 3 | yes | 2 | yes | 8 | 0.63% |
| /products/ai-ecommerce-automation/ai-product-recommendation-software | AI product recommendation software | yes | yes | yes | 2 | yes | 2 | yes | 8 | 0.6% |
| /products/ai-ecommerce-automation/ai-shopping-assistant | AI shopping assistant | yes | yes | yes | 14 | yes | 6 | yes | 26 | 1.4% |
| /products/ai-finance-accounting | AI finance and accounting automation | yes | yes | yes | 2 | yes | 2 | yes | 5 | 0.44% |
| /products/ai-finance-accounting/ai-accounting-automation | AI accounting automation | yes | yes | yes | 3 | yes | 2 | yes | 8 | 0.52% |
| /products/ai-finance-accounting/ai-bookkeeping-software | AI bookkeeping software | yes | yes | yes | 4 | yes | 3 | yes | 13 | 0.68% |
| /products/ai-hr-recruitment | AI HR and recruitment automation | yes | yes | yes | 5 | yes | 2 | yes | 8 | 0.75% |
| /products/ai-hr-recruitment/ai-employee-management-software | AI employee management software | yes | yes | yes | 4 | yes | 2 | yes | 9 | 0.68% |
| /products/ai-hr-recruitment/ai-hr-automation | AI HR automation | yes | yes | yes | 6 | yes | 2 | yes | 13 | 0.6% |
| /products/ai-hr-recruitment/ai-interview-scheduling-software | AI interview scheduling software | yes | yes | yes | 2 | yes | 2 | yes | 6 | 0.42% |
| /products/ai-hr-recruitment/ai-recruitment-software | AI recruitment software | yes | yes | yes | 2 | yes | 2 | yes | 7 | 0.42% |
| /products/ai-hr-recruitment/ai-resume-screening-software | AI resume screening software | yes | yes | yes | 4 | yes | 6 | yes | 11 | 0.78% |
| /products/ai-marketing-automation | AI marketing automation | yes | yes | yes | 7 | yes | 4 | yes | 18 | 0.95% |
| /products/ai-marketing-automation/ai-campaign-management-software | AI campaign management software | yes | yes | yes | 2 | yes | 2 | yes | 6 | 0.49% |
| /products/ai-marketing-automation/ai-email-automation | AI email automation | yes | yes | yes | 2 | yes | 2 | yes | 7 | 0.47% |
| /products/ai-marketing-automation/ai-marketing-automation-software | AI marketing automation software | yes | yes | yes | 2 | yes | 2 | yes | 7 | 0.62% |
| /products/ai-marketing-automation/ai-social-media-automation | AI social media automation | yes | yes | yes | 2 | yes | 2 | yes | 7 | 0.63% |
| /products/ai-sales-crm | AI sales CRM | yes | yes | yes | 5 | yes | 10 | yes | 25 | 1.45% |
| /products/ai-sales-crm/ai-sales-assistant | AI sales assistant | yes | yes | yes | 8 | yes | 6 | yes | 18 | 1.16% |
| /products/ai-workflow-business-process-automation | AI workflow and business process automation | yes | yes | yes | 2 | yes | 2 | yes | 5 | 0.56% |
| /products/ai-workflow-business-process-automation/ai-task-automation | AI task automation | yes | yes | yes | 3 | yes | 2 | yes | 8 | 0.44% |
| /products/ai-workflow-business-process-automation/business-process-automation-software | business process automation software | yes | yes | yes | 3 | yes | 2 | yes | 8 | 0.67% |
| /products/ai-workflow-business-process-automation/enterprise-workflow-automation | enterprise workflow automation | yes | yes | yes | 4 | yes | 2 | yes | 9 | 0.56% |
| /products/general-ai-automation | AI automation for business | yes | yes | yes | 3 | yes | 2 | yes | 6 | 0.43% |
| /products/general-ai-automation/ai-automation-solutions | AI automation for small business | yes | yes | yes | 3 | yes | 0 | yes | 6 | 0.59% |
| /products/general-ai-automation/ai-automation-tools-for-businesses | AI automation tools for business | yes | yes | yes | 3 | yes | 0 | yes | 6 | 0.61% |
| /products/general-ai-automation/ai-integration-services | AI integration services | yes | yes | yes | 3 | yes | 2 | yes | 9 | 0.47% |
| /products/general-ai-automation/ai-powered-business-software | AI-powered business software | yes | yes | yes | 3 | yes | 2 | yes | 10 | 0.58% |
| /products/general-ai-automation/ai-process-optimization | AI process optimization | yes | yes | yes | 3 | yes | 2 | yes | 9 | 0.48% |
| /products/general-ai-automation/custom-ai-automation-software | custom AI automation software | yes | yes | yes | 3 | yes | 2 | yes | 9 | 0.67% |
| /products/general-ai-automation/end-to-end-ai-automation | end-to-end AI automation | yes | yes | yes | 4 | yes | 2 | yes | 10 | 0.49% |
| /products/general-ai-automation/enterprise-ai-automation-solutions | enterprise AI automation | yes | yes | yes | 4 | yes | 5 | yes | 15 | 0.81% |
| /products/general-ai-automation/intelligent-business-automation | intelligent business automation | yes | yes | yes | 5 | yes | 4 | yes | 13 | 0.63% |
| /products/industry-specific-ai-automation | industry-specific AI solutions | yes | yes | yes | 3 | yes | 2 | yes | 6 | 0.33% |
| /products/industry-specific-ai-automation/ai-education-automation | AI education automation | yes | yes | yes | 4 | yes | 4 | yes | 12 | 0.63% |
| /products/industry-specific-ai-automation/ai-healthcare-automation | AI healthcare automation | yes | yes | yes | 2 | yes | 2 | yes | 7 | 0.45% |
| /products/industry-specific-ai-automation/ai-legal-automation | legal workflow automation | yes | yes | yes | 4 | yes | 4 | yes | 11 | 0.57% |
| /products/industry-specific-ai-automation/ai-logistics-automation | AI logistics automation | yes | yes | yes | 4 | yes | 2 | yes | 11 | 0.56% |
| /products/industry-specific-ai-automation/ai-real-estate-automation | real estate automation software | yes | yes | yes | 4 | yes | 5 | yes | 11 | 0.86% |
| /services/ai-agent-development | ai agent development services | yes | yes | yes | 3 | yes | 2 | **no** | 5 | 0.3% |
| /services/ai-agents-and-assistants | ai agents and assistants | **no** | yes | yes | 7 | yes | 0 | **no** | 10 | 0.57% |
| /services/ai-automation | ai process automation | yes | yes | yes | 8 | yes | 7 | yes | 20 | 0.97% |
| /services/ai-chatbots | ai chatbot development services | yes | yes | yes | 3 | yes | 2 | **no** | 6 | 0.39% |
| /services/ai-knowledge-assistants | ai knowledge assistant development | yes | **no** | yes | 1 | yes | 2 | **no** | 3 | 0.2% |
| /services/ai-lead-generation | ai lead generation services | **no** | yes | yes | 4 | yes | 4 | **no** | 8 | 0.49% |
| /services/ai-reporting-automation | AI reporting automation | yes | yes | yes | 5 | yes | 5 | yes | 14 | 0.69% |
| /services/ai-strategy-advisory | ai strategy consulting | yes | yes | yes | 5 | yes | 5 | yes | 12 | 0.58% |
| /services/ai-voice-agents | ai voice agent development | yes | yes | yes | 4 | yes | 2 | **no** | 7 | 0.45% |
| /services/ai-workflow-automation | AI workflow automation services | yes | yes | yes | 3 | yes | 4 | **no** | 7 | 0.4% |
| /services/business-growth-automation | business growth automation | yes | yes | yes | 7 | yes | 5 | yes | 17 | 0.79% |
| /services/business-process-automation | business process automation services | yes | yes | yes | 4 | yes | 4 | **no** | 8 | 0.53% |
| /services/custom-ai-development | custom ai development | yes | yes | yes | 4 | yes | 7 | **no** | 12 | 0.6% |
| /services/data-and-integration | data and integration services | yes | yes | yes | 3 | yes | 5 | **no** | 8 | 0.46% |
| /services/robotic-process-automation | robotic process automation services | yes | yes | yes | 3 | yes | 0 | **no** | 5 | 0.21% |
| /solutions/ai-agents | ai agents | yes | yes | yes | 7 | yes | 14 | **no** | 33 | 0.89% |
| /solutions/ai-chatbots | ai chatbots | yes | yes | yes | 7 | yes | 7 | **no** | 19 | 0.54% |
| /solutions/ai-voice-agents | ai voice agents | yes | yes | yes | 6 | yes | 11 | **no** | 20 | 0.89% |
| /solutions/ai-workflow-automation | ai workflow automation | yes | yes | yes | 8 | yes | 10 | **no** | 27 | 1.17% |
| /solutions/appointment-booking-automation | appointment booking automation | yes | yes | yes | 10 | yes | 7 | yes | 23 | 0.92% |
| /solutions/business-process-automation | business process automation | yes | yes | yes | 10 | yes | 13 | yes | 36 | 1.69% |
| /solutions/crm-automation | crm automation | yes | yes | yes | 12 | yes | 12 | yes | 49 | 1.45% |
| /solutions/customer-support-automation | customer support automation | yes | yes | yes | 9 | yes | 5 | yes | 22 | 0.91% |
| /solutions/document-automation | document automation | yes | yes | yes | 15 | yes | 10 | yes | 40 | 1.21% |
| /solutions/invoice-automation | invoice automation | yes | yes | yes | 11 | yes | 11 | yes | 30 | 0.91% |
| /solutions/lead-generation-automation | lead generation automation | yes | yes | yes | 12 | yes | 12 | yes | 31 | 1.26% |
| /solutions/marketing-automation | marketing automation | yes | yes | yes | 18 | yes | 13 | yes | 52 | 1.47% |
| /solutions/reporting-automation | reporting automation | yes | yes | yes | 10 | yes | 10 | yes | 29 | 0.86% |
| /solutions/sales-automation | sales automation | yes | yes | yes | 15 | yes | 12 | yes | 46 | 1.33% |

**Reading the "no" cells:** several are near-misses rather than real gaps: "AI Agents & Assistants" vs "and"; "GoHighLevel (GHL) Automation" splitting the phrase; "Make.com" vs "make"; "AI Lead Generation & Qualification Services". Search engines treat these as equivalent. Real gaps are listed per page in 07-page-reports.md.
