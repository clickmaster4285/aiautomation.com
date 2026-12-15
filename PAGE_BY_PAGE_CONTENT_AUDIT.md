# Page-by-Page Content Audit

**Scope:** all 163 URLs in the live sitemap, crawled 15 Dec 2026.
**Read with:** SEO_CONTENT_ROOT_CAUSE_AUDIT.md, which has the method, limits and missing data.

## How to read the table

**Scores**
- **Content Quality /10** measures originality, usefulness, implementation detail, sources, and how well examples are labelled, with filler and boilerplate counting against. Word count is not a factor.
- **Search Intent Match /10** measures how well this page type serves what the results for its primary keyword reward (WebSearch, US index; this is not Google and gives no positions).
- Every score is followed by a short reason.

**Keyword Targeting**
- **Clear**: one page clearly owns the keyword.
- **Shared**: other live pages target the same keyword.
- **Wrong**: the keyword's results want a different page type.
- **Stuffed**: variants are forced into the text.

**Priority**
- **Critical**: false or contradictory content, or a live thin duplicate.
- **High**: a large ranking or trust risk, or a clear opportunity.
- **Medium**: worth doing after Critical and High.
- **Low**: retain the page; small polish only.

"Owner approval" marks any action that changes indexation, URLs or business claims.

---

## 1. Core, trust and utility pages

| URL | Page Type | Primary Keyword | Search Intent | Content Quality | Keyword Targeting | Search Intent Match | Main Problem | Recommended Action | Priority |
|---|---|---|---|---|---|---|---|---|---|
| / | Homepage | ai automation agency | Commercial / navigational | 5 – clear structure; generic benefit list ("Less manual work… Room to grow"); no proof; repo has confirmed facts not yet live | Stuffed – "AI automation agency" ×9, e.g. "Our AI automation agency chatbot builds answer…" | 6 – agency results reward named proof and prices, which the page lacks | Forced keyword insertion and no proof | Rewrite the proof layer; remove forced phrases; deploy repo company facts | Critical |
| /about | About / trust | Clickmasters | Navigational / trust | 5 – good ownership definition; manifesto tone; founder only; confirmed facts missing live | Clear | 5 – no team, credentials or history | Thin trust page | Expand with confirmed facts and people (owner input) | High |
| /blog | Blog hub | ai automation guides | Navigational | 6 – flat card list; 13 of 15 posts dated 11–12 Dec | Clear | 6 – no grouping by topic | No cluster structure | Group by cluster; add bylines | Medium |
| /case-studies | Case study hub | ai automation case studies | Trust / commercial | 3 – "Fully Documented" and "Every build we ship is written up the same way" over one design with no results | Clear | 3 – promises proof it does not show | Misleading copy | Rewrite as "reference builds" | Critical |
| /case-studies/ai-receptionist-lead-response-automation | Case study | ai receptionist for small business | Commercial (results show vendor products with measured results) | 4 – detailed design, but self-described "measured test results not yet published"; internal rows "Upwork brief", "SEO pack", "Website page — Draft"; duplicate section 06; "13-year-old" live | Clear | 3 – a design, not a case | No outcomes; internal documents published | Deploy repo fix; relabel as a reference architecture; remove internal rows; publish test results when real | Critical |
| /contact | Contact | contact clickmasters | Navigational | 6 – short, functional | Clear | 7 – fits | — | Retain | Low |
| /free-automation-audit | Conversion | free automation audit | Transactional | 6 – short; the deliverable is not specific | Clear | 6 – competitors state the deliverable and turnaround | Offer underspecified | State the deliverable and turnaround (owner-confirmed) | Medium |
| /privacy-policy | Legal | — | — | n/a | n/a | n/a | — | Retain | Low |
| /terms-conditions | Legal | — | — | n/a | n/a | n/a | — | Retain | Low |

## 2. Services (16)

| URL | Page Type | Primary Keyword | Search Intent | Content Quality | Keyword Targeting | Search Intent Match | Main Problem | Recommended Action | Priority |
|---|---|---|---|---|---|---|---|---|---|
| /services | Service hub | ai automation services | Commercial | 4 – generic blurbs ("End-to-end automation of business processes"); says "Eleven focused services" but lists 15 | Clear | 6 – a hub is the right type but does not route by need | Factual error; generic | Fix the count; group by need; short honest blurbs | High |
| /services/ai-automation | Group hub as service | ai process automation services | Commercial / informational | 6 – useful "integration beats a bot…" ladder; the rest repeats its children | Shared – workflow, BPA, RPA | 4 – a 6,154-word hub competing with its own children | Duplicates children | Shorten to a router of about 1–1.5k words; keep the ladder | High |
| /services/ai-workflow-automation | Service | ai workflow automation services | Commercial | 7 – strong Zapier/Make/n8n detail; unlabelled "commercial cleaning company" example reused on lead-gen; "postcode" | Shared – /solutions/ai-workflow-automation, product page | 6 – agency results exist; no proof; cost at 65% | Example duplicated; answer buried | Differentiate the example; move scope and price approach up; US wording | High |
| /services/business-process-automation | Service | business process automation services | Commercial | 7 – best ROI illustration on site; EU/UK e-invoicing and Bank of England interest | Shared – /solutions/business-process-automation, 2 product pages | 5 – the results include small agencies; off-market sections dilute | Has GSC impressions (368) but EU/UK material; comparison repeated from blog | Cut the EU/UK block; summarise the BPA-vs-RPA section and link the blog; keep ROI | High |
| /services/robotic-process-automation | Service | robotic process automation services | Commercial (enterprise) | 7 – strong API-first and exception content; 10,192 words; 15 meta keywords; "Why work with Clickmasters" with no evidence | Clear – but the comparison section overlaps the blog | 6 – enterprise and directory results | Most GSC impressions (419), cost at 79% | Shorten; summarise the comparison and link the blog; remove unsupported claims | High |
| /services/ai-agent-development | Service | ai agent development services | Commercial | 8 – permission tiers, lethal trifecta, τ-bench, partner questions | Shared – /products/…/ai-agent-development | 6 – results are Clutch plus mid shops; no proof | Long; many dated facts to maintain | Keep; shorten the regulatory part; add proof when available | Medium |
| /services/ai-agents-and-assistants | Group hub as service | ai agents and assistants | Informational | 6 – six-layer model; duplicates agent dev, chatbot and voice choosers | Shared | 4 – hub posing as service | Duplicate chooser | Shorten to a router; move "agents vs assistants" depth to the blog | High |
| /services/business-growth-automation | Group hub as service | business growth automation | Informational | 6 – good consent section; unlabelled home-renovation scenario retells lead-gen | Shared – lead-gen | 4 – vague head term | Duplicates lead-gen | Shorten to a router; move consent detail to lead-gen | High |
| /services/data-and-integration | Group hub as service | data and integration services | Informational | 5 – H2 "The Two Services…" over 6 cards; full template | Shared – ai-integration-services product page | 4 – vague term | Template hub | Shorten to a router; fix the H2 count | Medium |
| /services/ai-reporting-automation | Service | ai reporting automation services | Commercial | 7 – "verified data first, AI narrative second"; 13 synonym meta keywords; example not labelled | Shared – /solutions/reporting-automation, blog | 5 – how-to results | Three-way overlap | Own "services"; leave "how to" to the blog | Medium |
| /services/ai-chatbots | Service | ai chatbot development services | Commercial | 7 – labelled furniture example; Meta pricing note | Shared – solution, product | 6 – mid dev shops rank | Cost at 69%; one proof link | Shorten; move the answer up | Medium |
| /services/ai-voice-agents | Service | ai voice agent development | Commercial / technical | 8 – latency, turn-taking, dated per-minute prices (fixed in repo 15 Dec) | Shared – solution, product, 2 blog posts | 6 – results are technical guides | Price upkeep; no measured results | Keep; scheduled price checks | Medium |
| /services/ai-lead-generation | Service | ai lead generation services | Commercial (results are tool comparisons) | 7 – best statistics critique on site; "enquiry" ×26; example reused from workflow | Wrong – results want tools and outbound | 5 – page is inbound only | Intent gap and duplicate example | Retarget to lead qualification / speed-to-lead; state outbound is out of scope; new example | High |
| /services/ai-knowledge-assistants | Service | ai knowledge assistant development | Commercial | 7 – permission-aware retrieval; UK idiom ("tenanted flat") | Shared – custom-ai (RAG) | 6 – how-to and examples results | Length; RAG overlap | Shorten; US wording; own RAG here | Medium |
| /services/ai-strategy-advisory | Service | ai strategy consulting | Commercial | 7 – labelled accounting example; Census BTOS; Eurostat/ONS dilute | Clear | 6 – no adviser credentials | US focus diluted | Keep; trim EU/UK statistics | Medium |
| /services/custom-ai-development | Service | custom ai development services | Commercial | 6 – good proposal-drafting example; mostly template | Shared – knowledge assistants (RAG), product custom-ai-automation-software | 6 | Undifferentiated | Differentiate as build vs buy; drop RAG targeting | Medium |

## 3. Solutions hubs (15)

| URL | Page Type | Primary Keyword | Search Intent | Content Quality | Keyword Targeting | Search Intent Match | Main Problem | Recommended Action | Priority |
|---|---|---|---|---|---|---|---|---|---|
| /solutions | Solutions hub | ai automation solutions | Mixed | 4 – "help your team scale with confidence"; links 21 with-* pages | Clear | 5 | Generic; routes to thin pages | Rewrite the intro; remove with-* cards after noindex ships | Medium |
| /solutions/ai-workflow-automation | Examples hub | ai workflow automation examples | Informational / mixed | 8 – AI-step checks, sourced statistics; says Zapier AI defaults to "middle tier" (contradicts the Zapier page) | Shared – service, product, with-* | 7 – results are vendor guides | H1 "Real Examples" over illustrations; Zapier tier conflict | H1 → worked examples; verify the Zapier tier; own "examples" | High |
| /solutions/business-process-automation | Examples hub | business process automation examples | Informational | 8 – process-choice factors, mapping method | Shared – service, product | 7 | Near-tie with the service page (35 vs 40 mentions) | Own examples and choosing a process; de-target "services" | High |
| /solutions/ai-agents | Examples hub | ai agent examples | Informational | 8 | Shared – 13 pages carry "ai agents" | 6 – big-tech explainers in the results | Head-term crowding | Make "ai agent examples / use cases" primary; H1 off "Real Examples" | High |
| /solutions/ai-chatbots | Examples hub | ai chatbot examples | Informational | 7.5 | Shared – service, product | 6 | "Real Examples" H1 | H1 fix; examples-only angle | Medium |
| /solutions/ai-voice-agents | Examples hub | ai voice agent examples | Informational | 7.5 – H2 "What Drives the Cost of an AI Voice Agent" | Shared – service, product, blog, unreleased cost post | 6 | Three-way overlap; "Real Examples" H1 | H1 fix; hand cost depth to the cost post when deployed | High |
| /solutions/appointment-booking-automation | Solution | appointment booking automation | Commercial | 7.5 – no-show evidence | Clear | 7 | Illustrative example only | Retain; add proof when available | Low |
| /solutions/crm-automation | Solution | crm automation services | Commercial | 8 – Validity data, HubSpot limits, handover risk | Shared – 3 with-*, product ai-crm-software | 5 – the bare term returns CRM vendors | Head term too broad | Target "crm automation services / consultant" | Medium |
| /solutions/customer-support-automation | Solution | customer support automation | Mixed | 7.5 | Shared – product parent and customer-service page | 6 – help-desk vendors | Overlap with products | Differentiate (build on your help desk) | Medium |
| /solutions/document-automation | Solution | document automation | Mixed | 7.5 – about document *generation* | Shared – with-* and product pages about *extraction* | 6 | Generation vs extraction blurred | Keep generation; route extraction to the document products | Medium |
| /solutions/invoice-automation | Solution | invoice automation | Mixed | 8 | Shared – product ai-invoice-processing-software, finance industry | 6 | Overlap | Own "invoice automation" (bills in and invoices out) | Medium |
| /solutions/lead-generation-automation | Examples hub | lead generation automation | Mixed | 7.5 | Shared – service, product lead-gen tools | 6 | "Real Examples" H1 | H1 fix; differentiate from the service | Medium |
| /solutions/marketing-automation | Solution | marketing automation services | Commercial (the bare term is vendor-owned) | 8 – honest measurement, holdouts | Shared – product ×2, blog, with-* | 4 | Head term owned by vendors | Retarget to "marketing automation services / consultant" | High |
| /solutions/reporting-automation | Examples hub | reporting automation examples | Mixed | 7.5 – H1 "…How to Automate Your First Report" | Shared – service, blog (same how-to) | 7 | Same how-to as /blog/how-to-automate-business-reporting | Remove the how-to framing from the H1; link the blog | High |
| /solutions/sales-automation | Solution | b2b sales automation services | Commercial | 7.5 | Shared – product, blog, with-* | 5 – CRM vendors | Head term too broad | Target "B2B sales automation services" | Medium |

## 4. /solutions/*/with-* (21): one set treatment

All 21 pages share these traits:
- About 1,140 words, 12 H2s.
- 79–94% of sentences shared with other with-* pages.
- Pairwise 8-word shingle overlap of 56–63%.
- No platform-specific facts.
- Noindexed in the repo but **live, indexable, self-canonical and in the sitemap**.
- Content Quality 2–3: template copy ("this combination is hard to beat", "The build quality determines reliability, which is where an experienced partner matters").
- Search Intent Match 2–3: these keywords mostly return vendor documentation.
- **Action for all:** deploy the noindex already in the repo; remove the pages from the sitemap and from the /solutions cards (technical, owner approval).

| URL | Page Type | Primary Keyword | Search Intent | Content Quality | Keyword Targeting | Search Intent Match | Main Problem | Recommended Action | Priority |
|---|---|---|---|---|---|---|---|---|---|
| /solutions/ai-chatbots/with-salesforce | Platform variant | salesforce chatbot | Vendor / navigational | 2 – no Agentforce mention | Shared | 2 | Template | Deploy noindex | Critical (set) |
| /solutions/ai-chatbots/with-zapier | Platform variant | zapier chatbot | Vendor | 2 – "largest app library" | Shared | 2 | Template; superlatives | Deploy noindex | Critical (set) |
| /solutions/ai-workflow-automation/with-hubspot | Platform variant | hubspot workflow automation | Vendor | 2 – "hard to beat" | Shared | 3 | Template | Deploy noindex | Critical (set) |
| /solutions/ai-workflow-automation/with-n8n | Platform variant | n8n workflow automation | Vendor | 2 – **false "open-source"** | Shared | 3 | Factual error | Deploy noindex | Critical |
| /solutions/ai-workflow-automation/with-salesforce | Platform variant | salesforce workflow automation | Vendor | 2 – no Flow | Shared | 3 | Template | Deploy noindex | Critical (set) |
| /solutions/ai-workflow-automation/with-zapier | Platform variant | zapier workflow automation | Vendor | 2 | Shared | 3 | Template | Deploy noindex | Critical (set) |
| /solutions/crm-automation/with-airtable | Platform variant | airtable crm automation | Vendor | 2 | Shared | 3 | Template | Deploy noindex | Critical (set) |
| /solutions/crm-automation/with-hubspot | Platform variant | hubspot crm automation | Vendor | 2 – a cost FAQ answered with "transparent, documented, yours" | Shared | 3 | Non-answer | Deploy noindex | Critical (set) |
| /solutions/crm-automation/with-salesforce | Platform variant | salesforce crm automation | Vendor | 2 – "enterprise-grade reliability" | Shared | 3 | Template | Deploy noindex | Critical (set) |
| /solutions/customer-support-automation/with-zapier | Platform variant | zapier support automation | Vendor | 2 – "24/7 First-Line Resolution" | Shared | 2 | Overclaim | Deploy noindex | Critical (set) |
| /solutions/document-automation/with-airtable | Platform variant | airtable document automation | Vendor | 2 – extraction, while the parent covers generation | Shared | 2 | Topic mismatch | Deploy noindex | Critical (set) |
| /solutions/document-automation/with-n8n | Platform variant | n8n document automation | Vendor | 2 – **"open-source"** | Shared | 2 | Factual error | Deploy noindex | Critical |
| /solutions/document-automation/with-salesforce | Platform variant | salesforce document automation | Vendor | 2 | Shared | 2 | Topic mismatch | Deploy noindex | Critical (set) |
| /solutions/lead-generation-automation/with-hubspot | Platform variant | hubspot lead generation | Vendor | 2 | Shared | 3 | Template | Deploy noindex | Critical (set) |
| /solutions/lead-generation-automation/with-salesforce | Platform variant | salesforce lead generation | Vendor | 2 | Shared | 3 | Template | Deploy noindex | Critical (set) |
| /solutions/marketing-automation/with-hubspot | Platform variant | hubspot marketing automation | Vendor | 2 – "dashboards that assemble themselves" | Shared | 2 | Template | Deploy noindex | Critical (set) |
| /solutions/marketing-automation/with-salesforce | Platform variant | salesforce marketing automation | Vendor | 2 | Shared | 2 | Template | Deploy noindex | Critical (set) |
| /solutions/reporting-automation/with-n8n | Platform variant | n8n reporting automation | Vendor | 2 – **"open-source"** | Shared | 3 | Factual error | Deploy noindex | Critical |
| /solutions/reporting-automation/with-salesforce | Platform variant | salesforce reporting automation | Vendor | 2 | Shared | 3 | Template | Deploy noindex | Critical (set) |
| /solutions/sales-automation/with-hubspot | Platform variant | hubspot sales automation | Vendor | 2 – "perfect consistency" | Shared | 3 | Template | Deploy noindex | Critical (set) |
| /solutions/sales-automation/with-salesforce | Platform variant | sales automation with salesforce | Vendor | 2 – unsourced "~80%" and "1–2 weeks"; older template | Shared | 3 | Unsupported numbers | Deploy noindex | Critical |

## 5. Platforms (7)

| URL | Page Type | Primary Keyword | Search Intent | Content Quality | Keyword Targeting | Search Intent Match | Main Problem | Recommended Action | Priority |
|---|---|---|---|---|---|---|---|---|---|
| /platforms | Platform hub | automation platforms we implement | Commercial | 3 – live "Open Source n8n" (fixed in repo); "Thousands of app connectors", "Most Popular", "Enterprise-grade" | Clear | 4 | Unsupported claims | Remove unsupported claims; rebuild from platform-page facts | High |
| /platforms/n8n-automation-services | Platform service | n8n automation agency / developers | Commercial | 9 – licence, CVE, queue mode, execution maths | Shared – blog, product, with-* | 8 – the most winnable agency results | No proof; "Experts" unsupported | Keep; add proof and a directory listing if real | High |
| /platforms/zapier-automation-services | Platform service | zapier automation services / expert | Commercial | 8 – task maths | Shared – with-zapier | 8 – the results are Zapier's expert directory and marketplaces | AI-tier contradiction with the workflow hub; no proof | Verify the tier and align both pages; proof | High |
| /platforms/make-automation-services | Platform service | make.com automation services | Commercial | 8 – credits change, error handlers | Clear | 8 – partner directory and marketplace results | No proof | Retain; add proof | Medium |
| /platforms/hubspot-automation-services | Platform service | hubspot automation consultant | Commercial | 8 | Shared – with-hubspot ×4 | 8 | "Consultants" with no partner status | State partner status honestly | High |
| /platforms/gohighlevel-automation-services | Platform service | gohighlevel automation services | Commercial | 8 – A2P 10DLC, rebilling | Shared – agencies industry page | 8 | Overlap with the agencies page | Agencies page links here instead of repeating | Medium |
| /platforms/airtable-automation-services | Platform service | airtable automation services | Commercial | 8 | Shared – with-airtable ×2 | 8 | No proof | Retain; add proof | Medium |

## 6. Industries (9)

| URL | Page Type | Primary Keyword | Search Intent | Content Quality | Keyword Targeting | Search Intent Match | Main Problem | Recommended Action | Priority |
|---|---|---|---|---|---|---|---|---|---|
| /industries | Industry hub | ai automation by industry | Mixed | 3 – promises "legal research workflows" and "HIPAA-compliant communication workflows", which its child pages reject; "READY TO TRANSFORM YOUR INDUSTRY?" | Shared – /products/industry-specific-ai-automation | 4 | Contradicts children on regulated topics | Rewrite the cards from the child pages' facts | Critical |
| /industries/ai-automation-for-healthcare | Industry | ai automation for healthcare | Informational (use-case lists, vendors) | 8.5 – CMS-0057-F, BAAs, minimum necessary | Shared – product ai-healthcare-automation | 7 | Industry vs product duplicate; no reviewer | Own organisations and revenue cycle; product owns the front desk | High |
| /industries/ai-automation-for-law-firms | Industry | ai automation for law firms | Informational (Clio, Upwork listicle) | 8.5 – ABA 512, Mata v. Avianca | Shared – product ai-legal-automation | 7 | Duplicate topic | Differentiate; consider the "ways law firms use AI automation" format | High |
| /industries/ai-automation-for-finance-accounting | Industry | ai automation for accounting firms | Mixed | 8 – UK anti-money-laundering rules and Companies House lead the onboarding section | Shared – product finance parent ×5, invoice solution | 6 | Two audiences; UK first | US first; firms here, in-house teams on the product page | High |
| /industries/ai-automation-for-real-estate | Industry | ai automation for real estate | Mixed | 8 | Shared – product ai-real-estate-automation (17 vs 15 mentions) | 7 | Duplicate | Differentiate | High |
| /industries/ai-automation-for-ecommerce | Industry | ai automation for ecommerce | Mixed | 8 | Shared – product ecommerce pages | 7 | Partial overlap | Differentiate | Medium |
| /industries/ai-automation-for-saas | Industry | ai automation for saas | Mixed | 8 – failed payments, renewals | Clear | 7 | — | Retain | Low |
| /industries/ai-automation-for-marketing-agencies | Industry | ai automation for marketing agencies | Mixed | 7.5 | Shared – /platforms/gohighlevel | 7 | Repeats GHL content | Link instead of repeating | Medium |
| /industries/ai-automation-for-professional-services | Industry | ai automation for professional services | Mixed | 7.5 | Shared – document automation solution | 6 | Overlap | Differentiate | Medium |

## 7. Products (71)

"Old template" means no Sources section, about 2.3–3.7k words, 0 dated facts, and the agency's work described as if it were a product. Noindex and consolidation require owner approval.

| URL | Page Type | Primary Keyword | Search Intent | Content Quality | Keyword Targeting | Search Intent Match | Main Problem | Recommended Action | Priority |
|---|---|---|---|---|---|---|---|---|---|
| /products | Hub | ai automation products | Navigational | 3 – generic; "Products" for an agency that sells none | Clear | 2 | Label is untrue | Rename the section label (owner decision); honest intro | High |
| /products/ai-agents-platforms | Hub/guide | ai agents for business | Mixed | 7 – agent-register angle, 10 sources | Shared – /solutions/ai-agents, services | 6 | Overlap | Own "AI agent governance / register" | Medium |
| /products/ai-agents-platforms/ai-agent-development | Guide | ai agent development | Informational (IBM, Salesforce, Databricks guides) | 8 – 29 sources | Shared – service with the same head term | 7 | Same head term as the service | Re-angle to "how to test AI agents / development process" | High |
| /products/ai-agents-platforms/ai-agent-platform | Old template | ai agent platform | Commercial (vendor platforms) | 5 – no sources | Wrong | 3 | Old template | Re-angle to build vs buy, or consolidate | Medium |
| /products/ai-agents-platforms/autonomous-ai-agents | Old template | autonomous ai agents | Informational | 5 | Shared | 4 | Repeats the parent | Consolidate into the parent (owner approval) | Medium |
| /products/ai-agents-platforms/enterprise-ai-agents | Old template | enterprise ai agents | Commercial | 5 | Shared – enterprise-ai-automation-solutions | 4 | Overlap | Consolidate into enterprise-ai-automation-solutions | Medium |
| /products/ai-agents-platforms/multi-agent-systems | Old template | multi-agent systems | Technical | 5 | Clear | 4 | Agency pitch on a technical query | Consolidate | Low |
| /products/ai-customer-support | Hub | ai customer support | Commercial (help-desk vendors) | 7 | Shared – /solutions/customer-support-automation | 4 | Head term vendor-owned | Re-angle to "AI already in your help desk" | High |
| /products/ai-customer-support/ai-chatbot-software | Guide | how to choose ai chatbot software | Commercial (G2, listicles) | 8 – per-resolution billing, 46 sources | Shared (low) | 4 – no shortlist or price table | Head-term mismatch | Re-angle to pricing compared; add a comparison table | High |
| /products/ai-customer-support/ai-customer-service-automation | Guide | ai customer service automation | Mixed | 7 – checks-before-acting angle; UK example | Shared | 5 | Overlap | Target refund/cancellation automation; US example | Medium |
| /products/ai-customer-support/ai-customer-support-software | Guide | ai customer support software | Commercial | 7 | Shared – parent, chatbot | 4 | Overlap | Re-angle to agent-assist in the help desk, or merge | Medium |
| /products/ai-customer-support/ai-virtual-assistant | Old template | ai virtual assistant | Mixed (consumer, human VAs) | 4 | Wrong | 2 | Agency pitch | Noindex or consolidate (owner approval) | Medium |
| /products/ai-customer-support/ai-voice-agent | Guide | how to choose ai voice agent software | Commercial | 8 – 44 sources | Shared – 4 other voice URLs | 4 | Five-URL spread | Re-angle strictly to choosing software | High |
| /products/ai-document-data-intelligence | Hub | document ai | Mixed | 7 | Clear (the related /services files are not live) | 4 | Coined phrase | Make it the document-AI hub | Medium |
| /products/ai-document-data-intelligence/ai-contract-analysis | Old template | ai contract analysis | Commercial (legal-AI vendors) | 5 | Wrong | 3 | Old template | Noindex or consolidate | Medium |
| /products/ai-document-data-intelligence/ai-data-extraction-software | Guide | ai data extraction | Commercial | 7 – 34 sources; 8,518 words | Shared – processing, IDP | 4 | Bloat; overlap; has GSC impressions (43) | Differentiate: PDF/PO extraction into ERP; trim | High |
| /products/ai-document-data-intelligence/ai-document-processing-software | Guide | ai document processing | Commercial | 7 – 7,443 words | Shared – IDP | 4 | Same scope as IDP | Consolidate with IDP | High |
| /products/ai-document-data-intelligence/ai-ocr-software | Guide | ocr engine comparison | Tools | 8 – DPI, Tesseract vs Textract | Clear | 4 | Head-term mismatch | Re-angle to engine comparison and accuracy checks | Medium |
| /products/ai-document-data-intelligence/intelligent-document-processing | Old template | intelligent document processing | Commercial (G2 IDP, vendors) | 5 | Shared | 3 | Old template | Rebuild as the single IDP page absorbing processing, or noindex | High |
| /products/ai-ecommerce-automation | Hub | ai product catalog automation | Mixed | 7 | Shared – /industries ecommerce | 5 | Slug ≠ H1 | Keep the catalog angle | Medium |
| /products/ai-ecommerce-automation/ai-ecommerce-automation-software | Guide | shopify flow vs zapier | Commercial | 8 – 45 sources; UK example | Shared | 5 | — | Re-angle to Shopify Flow vs Zapier/Make/n8n | Medium |
| /products/ai-ecommerce-automation/ai-inventory-management-software | Guide | shopify inventory after stocky | Commercial | 8 – reorder maths; FRS 102/HMRC | Wrong as head term | 4 | UK accounting on a US page | Re-angle; US first | High |
| /products/ai-ecommerce-automation/ai-order-processing-automation | Guide | email purchase order to sales order | How-to | 7 – UK example | Clear | 5 | — | Retain; US example | Low |
| /products/ai-ecommerce-automation/ai-product-recommendation-software | Guide | shopify product recommendations | Commercial | 7 | Wrong as head term | 3 | No vendor comparison | Re-angle | Low |
| /products/ai-ecommerce-automation/ai-shopping-assistant | Guide | shopify store assistant | Mixed | 7 | Shared – chatbot | 3 | Overlap | Re-angle | Low |
| /products/ai-finance-accounting | Hub | ai finance automation for in-house teams | Mixed | 7 | Shared – /industries finance | 5 | Two pages, one audience | Split: products = in-house, industry = firms | High |
| /products/ai-finance-accounting/ai-accounting-automation | Guide | month-end close automation | Mixed | 7 | Shared – financial automation | 5 | Overlap | Re-angle to close/reconciliation | Medium |
| /products/ai-finance-accounting/ai-bookkeeping-software | Guide | bank rules vs ai categorization | Commercial (Xero, QuickBooks, G2) | 8 – but MTD, HMRC, £ ×9; UK example | Wrong as head term | 4 | UK-first on a US site | Re-angle; US first | High |
| /products/ai-finance-accounting/ai-expense-management-software | Old template | ai expense management software | Commercial (Ramp, Brex) | 4 – "What Our AI Expense Management Software Handles" | Wrong | 2 | Product claim | Noindex or consolidate | Medium |
| /products/ai-finance-accounting/ai-financial-automation | Old template | ai financial automation | Vague | 4 | Shared | 3 | Duplicates the parent | Consolidate into the parent | Medium |
| /products/ai-finance-accounting/ai-invoice-processing-software | Old template | ai invoice processing | Commercial (AP vendors) | 5 | Shared – invoice solution | 3 | Duplicate | Consolidate into /solutions/invoice-automation, or noindex | Medium |
| /products/ai-hr-recruitment | Hub | ai hr and recruitment automation | Mixed | 7 | Clear | 5 | — | Retain | Low |
| /products/ai-hr-recruitment/ai-employee-management-software | Guide | joiner mover leaver automation | Commercial (HRIS) | 7 | Wrong as head term | 3 | Content ≠ keyword | Re-angle to JML provisioning | Medium |
| /products/ai-hr-recruitment/ai-hr-automation | Guide | hr service delivery automation | Mixed | 8 – 32 sources | Clear | 5 | — | Retain | Low |
| /products/ai-hr-recruitment/ai-interview-scheduling-software | Guide | ats vs dedicated scheduling tool | Commercial | 7 | Clear | 4 | — | Re-angle | Low |
| /products/ai-hr-recruitment/ai-recruitment-software | Guide | indeed feed policy 2026 / ats ai settings | Commercial (Indeed, Workable guides) | 8 – Indeed policy verified | Wrong as head term | 4 | UK right-to-work section | Re-angle; US first | Medium |
| /products/ai-hr-recruitment/ai-resume-screening-software | Buyer's guide | is ai resume screening legal | Commercial + legal | 8 | Clear | 5 | — | Retain; target the legality angle | Medium |
| /products/ai-marketing-automation | Hub | ai marketing automation | Commercial | 7 | Shared – /solutions/marketing-automation | 4 | Overlap | De-target the head term; hub of guides | High |
| /products/ai-marketing-automation/ai-campaign-management-software | Guide | campaign approval workflow | Commercial | 7 | Wrong as head term | 3 | Content ≠ keyword | Re-angle | Low |
| /products/ai-marketing-automation/ai-email-automation | Guide | email deliverability requirements | Tools | 7 | Shared | 4 | — | Re-angle | Low |
| /products/ai-marketing-automation/ai-marketing-automation-software | Guide | marketing automation software comparison | Commercial | 7 | Shared – solution | 5 | No table | Add a comparison table | Medium |
| /products/ai-marketing-automation/ai-seo-automation-tools | Old template | ai seo automation tools | Commercial (tool lists) | 3 – names no SEO tool; "Your existing tools" ×3 | Wrong | 2 | Cannot answer the query | Noindex, or rewrite as a real tool comparison | High |
| /products/ai-marketing-automation/ai-social-media-automation | Guide | social media approval workflow | Tools | 7 | Clear | 4 | — | Re-angle | Low |
| /products/ai-sales-crm | Hub | ai sales crm | Commercial | 7 | Shared – solutions crm/sales | 3 | Overlap | Hub only | Medium |
| /products/ai-sales-crm/ai-crm-software | Old template | ai crm software | Commercial (HubSpot, listicles) | 4 – "Our AI CRM software adds an intelligence layer"; no sources | Wrong | 2 | Product claim; duplicates /solutions/crm-automation | Noindex and consolidate into /solutions/crm-automation | High |
| /products/ai-sales-crm/ai-lead-generation-tools | Old template | ai lead generation tools | Commercial (Apollo, ZoomInfo roundups) | 4 – "Clickmasters AI Lead Generation Software"; names no tools | Wrong | 2 | Redefines the term | Consolidate into /services/ai-lead-generation, or noindex | High |
| /products/ai-sales-crm/ai-lead-management-software | Old template | ai lead management | Commercial | 4 | Shared – crm solution | 3 | Old template | Consolidate or noindex | Medium |
| /products/ai-sales-crm/ai-sales-assistant | Guide | ai sales assistant vs ai sdr | Commercial | 7 | Shared – lead-gen | 4 | — | Re-angle | Low |
| /products/ai-sales-crm/ai-sales-automation-software | Old template | ai sales automation software | Commercial | 4 – "AI sales automation software from Clickmasters" | Shared – /solutions/sales-automation | 2 | Product claim | Noindex and consolidate | High |
| /products/ai-workflow-business-process-automation | Hub | which kind of automation software | Mixed | 7 | Shared – BPA and workflow services | 5 | Overlap | Differentiate as a tool-type chooser | Medium |
| /products/ai-workflow-business-process-automation/ai-task-automation | Guide | automate data entry | Mixed | 7 – 37 sources | Shared | 5 | Overlap | Re-angle | Medium |
| /products/ai-workflow-business-process-automation/ai-workflow-automation-software | Old template | ai workflow automation software | Commercial (vendors) | 4 – "n8n vs Make vs Zapier" duplicates the blog | Shared – 2 services, solution, blog | 3 | Old template; duplicate | Noindex and consolidate | High |
| /products/ai-workflow-business-process-automation/business-process-automation-software | Guide | bpm vs workflow automation | Commercial | 7 – keyword "end-to-end process automation" duplicates the solution | Shared | 5 | Crossover keywords | Re-angle; drop crossover keywords | High |
| /products/ai-workflow-business-process-automation/enterprise-workflow-automation | Guide | enterprise workflow automation | Commercial | 7 – segregation of duties, idempotency | Clear | 5 | — | Retain | Medium |
| /products/ai-workflow-business-process-automation/intelligent-process-automation | Old template | intelligent process automation | Informational | 4 | Shared – intelligent-business-automation | 3 | Duplicate concept | Consolidate into intelligent-business-automation | High |
| /products/general-ai-automation | Hub | ai automation for business | Mixed | 7 | Shared – homepage, /services/ai-automation | 5 | Which URL owns the term | Differentiate as a department map | High |
| /products/general-ai-automation/ai-automation-solutions | Guide | ai automation for small business | Informational (no agency in the results) | 8 – real tool costs, A2P 10DLC | Clear | 6 | Slug ≠ H1 | Retain; US-first statistics | Medium |
| /products/general-ai-automation/ai-automation-tools-for-businesses | Guide | ai automation tools for business | Commercial listicle | 7 – 43 sources | Shared – n8n blog | 5 | No table | Add a comparison table | Medium |
| /products/general-ai-automation/ai-integration-services | Guide/service | ai integration services | Commercial – agency results | 8 | Clear on the live site (the /services file is 404) | 7 | Under /products, an agency-intent term | Keep as owner; strengthen proof | High |
| /products/general-ai-automation/ai-powered-business-software | Guide | copilot gemini what to switch on | Vague | 7 | Clear | 4 | — | Re-angle | Low |
| /products/general-ai-automation/ai-process-optimization | Guide | ai process optimization | Informational | 6 | Shared – blog | 5 | Overlap | Differentiate | Low |
| /products/general-ai-automation/custom-ai-automation-software | Guide | outgrowing zapier | Commercial | 7 – keyword "open-source workflow automation" | Shared – custom-ai-development | 6 | Overlap; n8n keyword inaccurate | Differentiate; fix the keyword | High |
| /products/general-ai-automation/end-to-end-ai-automation | Methodology | end-to-end ai automation | Vague | 7 | Shared – /services/ai-automation | 4 | Restates the process | Fold into the service, or noindex | Medium |
| /products/general-ai-automation/enterprise-ai-automation-solutions | Guide | enterprise ai automation | Commercial | 7 | Shared – enterprise agents/workflow | 5 | Overlap | Keep as enterprise owner | Medium |
| /products/general-ai-automation/intelligent-business-automation | Guide | human-in-the-loop automation | Informational | 8 – research citations | Shared – IPA | 5 | — | Retain; absorb IPA | Medium |
| /products/industry-specific-ai-automation | Hub | industry-specific ai solutions | Mixed | 7 | Shared – /industries | 4 | Duplicate hub | 301 to /industries, or noindex | High |
| /products/industry-specific-ai-automation/ai-education-automation | Guide | admissions office automation | Mixed | 7 | Clear (no /industries page) | 5 | — | Retain | Low |
| /products/industry-specific-ai-automation/ai-healthcare-automation | Guide | medical practice front desk automation | Mixed | 7 | Shared – /industries healthcare | 5 | Duplicate topic | Re-angle to the front desk only | High |
| /products/industry-specific-ai-automation/ai-legal-automation | Guide | law firm intake and conflict-check automation | Commercial | 7 | Shared – /industries law | 5 | Duplicate | Re-angle | High |
| /products/industry-specific-ai-automation/ai-logistics-automation | Guide | freight office automation | Commercial | 7 | Clear | 5 | — | Retain | Low |
| /products/industry-specific-ai-automation/ai-real-estate-automation | Guide | follow up boss automation | Commercial | 7 | Shared – /industries real estate | 4 | Overlap | Re-angle | Medium |

## 8. Blog (15 live posts)

| URL | Page Type | Primary Keyword | Search Intent | Content Quality | Keyword Targeting | Search Intent Match | Main Problem | Recommended Action | Priority |
|---|---|---|---|---|---|---|---|---|---|
| /blog/ai-agent-evaluation-checklist | Checklist | ai agent evaluation checklist | Informational | 8.5 | Clear | 7 – developer-documentation results | Audience gap | Retain; add a downloadable sheet | Low |
| /blog/ai-agents-vs-ai-assistants | Comparison | ai agents vs ai assistants | Informational | 7.5 | Shared – FAQs on 2 hubs | 8 | Big brands rank | Trim the hub FAQs to a link here | Medium |
| /blog/ai-agents-vs-workflow-automation | Comparison | ai agents vs workflow automation | Informational | 5.5 – variants ×9/8/8/7; no sources; no worked example | Stuffed | 7 – winnable (small sites rank) | Keyword stuffing | Remove forced variants; add primary sources and a labelled example | High |
| /blog/ai-chatbot-testing | How-to | ai chatbot testing | How-to | 8.5 – UK "holiday park" example | Clear | 7 | Off-market example | US example | Low |
| /blog/ai-voice-agent-testing | How-to | ai voice agent testing | How-to | 8.5 – "postcode" | Clear | 8 | US wording | Retain; US wording | Low |
| /blog/bpa-vs-rpa-vs-workflow-automation | Comparison | bpa vs rpa | Informational | 8 | Shared – BPA, RPA and ai-automation sections | 8.5 | Service pages repeat it | Make this the owner; services summarise and link | High |
| /blog/crm-erp-integration | How-to | crm and erp integration | How-to | 8 – "VAT" | Clear | 8 | — | Retain; US terms | Low |
| /blog/how-to-automate-a-business-process | How-to | how to automate a business process | How-to | 8.5 | Shared (partial) – BPA solution | 8.5 | — | Retain | Medium |
| /blog/how-to-automate-business-reporting | How-to | how to automate business reporting | How-to | 8.5 | Shared – solution H1 | 7.5 | Same how-to as the solution H1 | Make this the how-to owner | High |
| /blog/inbound-lead-funnel-audit | Method | inbound lead funnel audit | Informational (results read it as a marketing funnel) | 8.5 – "enquiry" ×24 | Wrong | 6 | Term means something else in search | Re-angle to lead response / leakage audit (check GSC first); US spelling | Medium |
| /blog/n8n-vs-zapier-vs-make | Comparison | n8n vs zapier vs make | Commercial investigation | 7 – rotated variants; no prices; promised pricing links missing; "checked 2026-11-26" | Stuffed; Shared – product page | 8 – winnable | Missing prices; stuffing | Remove variants; add a dated, sourced price table | High |
| /blog/processes-suitable-for-rpa | Assessment | processes suitable for rpa | Informational | 8.5 | Clear | 8.5 | — | Retain | Low |
| /blog/rag-evaluation | Technical | rag evaluation | Technical (developer documentation) | 8.5 | Wrong as head term | 6.5 | Head term owned by developer docs | Re-angle to permission/freshness testing | Medium |
| /blog/sales-automation-vs-marketing-automation | Comparison | sales vs marketing automation | Informational | 7.5 – "enquiry" ×8 | Shared – 3 hub FAQs | 8 | Least differentiated | Lead with the handoff test and sender rules | Medium |
| /blog/workflow-automation-roi | Calculator-style | workflow automation roi | Informational | 8.5 – BLS $46.89/h, half-saving test | Clear | 8.5 – winnable | — | Retain; consider a calculator | Low |

## 9. Score summary

| Group | Pages | Median Content Quality | Median Intent Match | Dominant issue |
|---|---|---|---|---|
| Core / trust | 9 | 5 | 5 | No proof |
| Services | 16 | 7 | 6 | Template, buried answer, hub-as-service |
| Solution hubs | 15 | 7.5 | 6 | Head-term overlap; "Real Examples" H1s |
| with-* | 21 | 2 | 3 | Thin duplicates live |
| Platforms | 7 | 8 | 8 | Proof |
| Industries | 9 | 8 | 7 | Industry vs product duplication; hub contradicts children |
| Products | 71 | 7 | 4 | Page type ≠ query type; 17 old-template pages |
| Blog | 15 | 8.5 | 8 | 2 stuffed posts; 3 overlaps |
