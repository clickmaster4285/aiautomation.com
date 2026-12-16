# SEO Audit: Purchase Requisition Approval Workflow (blog article)

- Date: 2026-12-16
- Status: built and checked on a local build only. **Not committed, not pushed, not deployed.** Google has not seen it.
- Research files: `seo-content/blog-purchase-requisition-approval-workflow-seo/` (02 competitors, 03 keywords, 06 evidence, fact-check-2026-12-16, 10 images)

---

## 1. Title and URL

| Item | Value |
|---|---|
| URL | https://clickmastersaiautomation.com/blog/purchase-requisition-approval-workflow |
| Slug | `purchase-requisition-approval-workflow` |
| SEO title (59 characters) | Purchase Requisition Approval Workflow Guide \| Clickmasters |
| H1 (67 characters) | Purchase Requisition Approval Workflow: Control Spend Before the PO |
| Meta description (154 characters) | How to design a purchase requisition approval workflow: request fields, an approval matrix, routing, escalation and metrics, so no PO goes out unapproved. |
| Category | Business Process Automation |
| Published / modified | 2026-12-16 / 2026-12-16 |
| Read time | 12 minutes |

The working title in the brief was "Purchase Requisition Approval Workflow: How to Set Rules, Prevent Bottlenecks, and Track Spend Before a PO Is Issued" (113 characters). It was too long for both the title tag and the H1, so it was shortened. The keyword stays at the front of both.

## 2. Search intent and primary keyword

- **Primary keyword:** purchase requisition approval workflow.
- **Intent:** informational and how-to. The reader is a finance, procurement or operations lead who wants to know how the approval stage should work before a PO goes out: who approves what, how to route and escalate, and how to tell whether it is working.
- **What the search results show:** this check used the available search tool, which is not Google. Results for the primary keyword were almost all ERP documentation (Microsoft Learn D365 and AX, Oracle PeopleSoft, NetSuite and EBS, IBM Maximo). These pages explain one product's configuration. None of them is a system-neutral guide to designing the stage. The article fills that gap. Searchers who want screen-by-screen setup for one ERP will still prefer that vendor's documentation.
- **Scope kept:** request intake to approved requisition to PO handoff. Invoice approval, three-way matching and payment are named only as the stages that come after, and the article links out for them.

## 3. Secondary keyword decisions

**All metrics are unverified.** No keyword tool was reachable (the Ubersuggest connector was unavailable). No volume, difficulty, CPC or ranking figure is claimed anywhere.

**Targeted (7 of 7 appear in the body; all 8 terms, including the primary, are in the `keywords` array):**

| Term | Where it is used |
|---|---|
| purchase requisition approval process | H2 "What should a purchase requisition approval process include?" |
| requisition approval workflow | body text |
| purchase approval matrix | H2 "How to build a purchase approval matrix" |
| purchase approval limits | approval-limits bullet and the matrix section |
| who approves purchase requisitions | FAQ question |
| requisition approval escalation | escalation step and bottleneck table |
| budget check purchase requisition | budget-check step |

**Deliberately not targeted:**
- **Avoided because another page owns the term:**
  - "approval workflow automation" and "purchase to payment automation" belong to the Business Process Automation service page.
  - "invoice approval workflow" and "three-way matching" belong to /solutions/invoice-automation.
  - "approval workflow software" is a planned product page.
  - "finance approval workflows" belongs to ai-financial-automation.
- **Too broad:** "purchase approval workflow".
- **Commercial or software-buying intent:** "automated purchase approvals", "purchase requisition software", "spend approval workflow".
- **Crowded and off-scope:** "purchase requisition vs purchase order". It gets one comparison table, not a section.
- **Public-sector intent:** "delegated purchasing authority". The concept is used (delegated authority), but the term is not targeted.

## 4. Competitors reviewed

Nine pages were fetched and analysed (full notes are in `02-competitor-research.md`):

| # | Page | Type | Main gap |
|---|---|---|---|
| 1 | eProcurement Toolkit: procurement automation software | Independent guide | Software selection. No matrix, request fields, delegation or approval metrics |
| 2 | Zoho Procurement Academy: procurement automation | Vendor guide | Approvals get one H3. No delegation, segregation of duties, emergency route or metric definitions |
| 3 | Process Street: automated procurement software | Vendor blog | Good on testing. No concrete matrix, delegation design or metrics |
| 4 | G2 Learn: how to automate purchase orders | Publication | Centred on the PO. No matrix, delegation, segregation of duties or duplicate handling |
| 5 | Procurify: procurement automation | Vendor blog | Good metric ideas, but no matrix, delegation, segregation of duties, emergency route or out-of-office design |
| 6 | Microsoft Learn: Purchase requisition workflow (D365 SCM) | ERP docs | Specific to one system. No policy guidance on limits, absence or measurement |
| 7 | Tipalti: What is an approval matrix | Vendor glossary | Covers many approval types; little on requisitions |
| 8 | Stampli: purchase request approval routing | Vendor index | Closest in scope. Short answers, no worked matrix, metrics, emergency route or intake quality |
| 9 | Spendflo: Approval matrix template | Vendor template | Focused on SaaS buying. No intake controls, metrics or bottleneck diagnosis |

**Gaps the article fills:**
- A table comparing requisition, PO and invoice approval.
- Request fields linked to the routing decision each one drives.
- A worked illustrative matrix, with value, budget, supplier, category, legal and emergency conditions.
- Spending, approval and signing limits treated as three separate things.
- Backups and safe delegation.
- Segregation of duties and no self-approval.
- Exact, near and split duplicate requests.
- Triggers that send a changed request back for re-approval.
- A named emergency route with review afterwards.
- A bottleneck table with cause, fix and the indicator to watch.
- Median and 90th-percentile approval time, plus ageing buckets.
- Waiting time split between requester and approver.
- Where AI helps and where it does not.

## 5. Overlap check

Method: share of 8-word sequences in the main text that also appear on each page.

| Page | Overlap | Result |
|---|---|---|
| /services/business-process-automation | 0.0% | Pass |
| /solutions/invoice-automation | 0.0% | Pass |
| /products/ai-finance-accounting | 0.0% | Pass |
| ai-financial-automation | 0.4% | Pass |
| /solutions/business-process-automation | 0.0% | Pass |
| /blog/how-to-automate-a-business-process | 2.0% | Pass |
| Highest overlap with any blog post (scoring script) | 3.1% | Pass |

No competitor text was reused. The competitor files are marked "do not reuse".

## 6. How the article avoids competing with the BPA service page

- The service page sells business process automation across processes and owns "approval workflow automation" and "purchase to payment automation". The article targets one narrower, informational question about the stage before the PO, and uses neither owned phrase as a target.
- The service page's 50-staff purchase-to-payment example and its GAO segregation-of-duties quote are not repeated. The article quotes a different GAO line about authorization, in a different context.
- The article links to the service page once, in context ("[business process automation](/services/business-process-automation)"), and again in the related cards. Readers ready to buy are sent to the money page; the article does not try to rank for buying intent.
- There are no pricing, packages or service claims in the article.

## 7. Service relevance

| Service | Role | How the article supports it |
|---|---|---|
| Business Process Automation | Primary | Intake, validation, routing, escalation, system updates and audit history are the 9-step section. It is linked once in the text and in the related cards. |
| AI Reporting Automation | Secondary | The metrics section (ageing, bottlenecks, spend, exceptions, dashboards) leads to it. The article states plainly that ordinary metrics need no AI. |
| AI Strategy & Advisory | Strategic | The implementation section ("map the current process, set priorities, choose measurable controls") links to it. |

## 8. Files created and modified

**Created:**
- `content/blog/purchase-requisition-approval-workflow.ts`, the article (export `purchaseRequisitionApprovalWorkflow`).
- `scripts/content-images/pages/blog-purchase-requisition-approval-workflow.mjs`, the figure and OG image script.
- `public/images/blog/purchase-requisition-approval-workflow/`, containing:
  - `approval-flow.webp` (3840×5358);
  - `approval-flow-2560.webp`, `approval-flow-1920.webp` and `approval-flow-960.webp`;
  - `og.webp` (1200×630).
- `seo-content/blog-purchase-requisition-approval-workflow-seo/`, containing:
  - 02-competitor-research.md;
  - 03-keyword-research.md;
  - 06-fact-check-and-evidence.md;
  - fact-check-2026-12-16.md;
  - 10-images.md.
- `PURCHASE_REQUISITION_APPROVAL_WORKFLOW_SEO_AUDIT.md` (this report).

**Modified (additions only):**
- `content/blog/index.ts`: import and registry entry. Registration feeds the /blog listing, `sitemap_blogs.xml` and static params. No sitemap entry was added by hand.
- `components/landingPage/navConfig.ts`: a `Stamp` icon import and one Resources menu entry ("Purchase Requisition Approvals").
- `seo-content/blog.md`: URL appended.

No service page, existing article, redirect, robots.txt, indexing setting or global SEO setting was changed.

Note: the same working tree also holds the uncommitted Employee Lifecycle Automation post from the earlier task. The three modified files above contain additions for both posts.

## 9. Links

**15 internal links in the article text (all returned 200 on the local build):**
- Services:
  - /services/business-process-automation
  - /services/ai-reporting-automation
  - /services/ai-strategy-advisory
- Solutions, products and industries:
  - /solutions/invoice-automation
  - /products/ai-finance-accounting (twice: invoice context and finance automation controls)
  - /industries/ai-automation-for-finance-accounting (CTA callout)
- Blog posts:
  - /blog/how-to-automate-a-business-process
  - /blog/bpa-vs-rpa-vs-workflow-automation
  - /blog/how-to-automate-business-reporting
  - /blog/workflow-automation-roi
  - /blog/crm-erp-integration
  - /blog/document-extraction-accuracy
  - /blog/ai-governance-framework-growing-businesses
  - /blog/ai-automation-monitoring
- Conversion: /free-automation-audit (CTA callout)

**Related cards:**
- BPA service, AI reporting automation and AI strategy and advisory;
- how-to-automate a business process;
- workflow automation ROI.

**Whole-page check:** 96 internal links on the rendered page, all returning 200.

**External links (primary sources, linked inline at the claim):**
- Microsoft Learn:
  - D365 SCM purchase requisitions overview;
  - Business Central approval users;
  - Business Central approval workflows;
  - Power Automate approvals how-to;
  - Power Automate get started with approvals;
  - Power Automate limits and configuration.
- GAO-25-107721.
- HM Treasury, Managing Public Money.

Status: 7 return 200 to curl. gao.gov returns 403 to curl because it blocks bots. The fact-check agent opened it in a browser-style fetch and confirmed the quote.

**Inbound links:** the article is reachable from /blog, the sitemap and the Resources menu. **No existing article links to it yet**, because the brief forbids editing existing articles. See section 12.

## 10. Metadata and schema checks (rendered page, local production build)

| Check | Result |
|---|---|
| HTTP status | 200 |
| `<title>` and meta description | Match the values in section 1 |
| Canonical | https://clickmastersaiautomation.com/blog/purchase-requisition-approval-workflow |
| Robots | No noindex |
| og:image | og.webp, 1200×630 |
| H1 count | 1 |
| H2 order | Matches the planned outline (10 content H2s plus FAQ) |
| BlogPosting | headline = H1; datePublished/dateModified 2026-12-16; author = ClickMasters Organization (no named author exists); articleSection Business Process Automation |
| BreadcrumbList | Present |
| FAQPage | 8 questions, matching the visible FAQ |
| Figure | alt "Purchase requisition approval flow"; full text version below the image |
| Sitemap | URL appears once; 0 duplicate `<loc>` entries |
| Listing and menu | /blog and the homepage menu both link to it |
| Images | All 4 image URLs return 200 |
| Layout (headless Chrome at 1440, 820 and 390 px) | 0 horizontal overflow, 0 console errors, 0 failed requests. Screenshots checked by eye: the matrix table renders cleanly at 1440; the 4-column bottleneck table scrolls sideways inside its wrapper at 390. |

## 11. Build, lint and typecheck

| Check | Command | Result |
|---|---|---|
| Typecheck | `npx tsc --noEmit` | Pass, no errors |
| Lint | `npx eslint` on the 4 created/modified code files | Pass, exit 0, no warnings (the anonymous default export in the image script was fixed) |
| Build | `next build` (IPv4-first, separate dist dir) | Pass, exit 0 |
| Content scoring script | `blog-score.mjs purchase-requisition-approval-workflow` | 100/100: 15 links, Flesch 45.6, 7/7 secondary keywords, 3.1% blog overlap |
| Regression | Employee lifecycle post re-scored | 100/100 (unchanged) |

**Word count (visible article):**
- Main text: 2,297, within the 2,000–2,500 target.
- Tables: 804.
- FAQ: 336.
- Total with template text: about 4,070.

## 12. Remaining issues

1. **Keyword metrics are unverified.** No keyword tool was available, and the search tool is not Google. Check the primary and secondary terms in Search Console or a paid tool after launch.
2. **No contextual inbound links.** Good candidates are:
   - /blog/how-to-automate-a-business-process;
   - /blog/workflow-automation-roi;
   - /blog/bpa-vs-rpa-vs-workflow-automation;
   - the BPA service page.

   These were not added because the brief forbids editing existing pages. This needs an owner decision.
3. **gao.gov returns 403 to automated checks.** The link works in a browser, but link checkers will flag it.
4. **SAP and Odoo were not used.** Odoo approval behaviour was verified only for version 13.0, and the SAP pages were not opened, so neither is named. The system examples are Microsoft only (D365, Business Central, Power Automate), which may look vendor-skewed.
5. **Length.** The main text is in range, but tables and the FAQ add about 1,140 words. The 12-minute read is long for mobile readers.
6. **Mobile tables.** The bottleneck and metrics tables scroll sideways at 390 px. This is the site's standard behaviour, but the 4-column table is harder to read on phones.
7. **The approval-matrix thresholds are hypothetical**, and they are labelled as such. There is no real client example or first-party data. This limits experience signals.
8. **No named author.** The byline is the team and the schema author is the Organization, which is weaker for E-E-A-T than a named finance or automation specialist.
9. **Not done yet:** not deployed; Google Rich Results Test not run; not indexed; no Search Console data. The cdp CLS reading is unreliable, so CLS was not measured.

## 13. Score (out of 100)

| Category | Weight | Score | Reason |
|---|---|---|---|
| Search intent | 15 | 13 | Matches the informational "how should this stage work" intent and stays within the stage before the PO. Searchers who want one ERP's setup screens will still prefer that vendor's docs. |
| Originality | 15 | 12 | Covers real gaps (field-to-routing link, three kinds of limit, split duplicates, re-approval triggers, emergency route, percentile ageing). It has no first-party data or client case. |
| Practical depth and accuracy | 20 | 17 | Every product and authority claim was checked on a primary source and then fact-checked separately, and 5 corrections were applied. Points lost for Microsoft-only examples and for illustrative rather than tested thresholds. |
| SERP competitiveness | 10 | 6 | The results are led by Microsoft and Oracle documentation with very strong domain authority. This site has little topical history in procurement and no backlinks to the post. |
| Internal linking | 10 | 8 | 15 relevant contextual outbound links, each service linked once, all returning 200. Points lost for zero contextual inbound links. |
| On-page | 10 | 9 | Title, meta, H1, H2s, alt text and keyword placement are all clean. The title is a little generic ("Guide") next to the H1. |
| Technical | 10 | 9 | Build, lint and typecheck pass; schema is complete; canonical and sitemap are correct; no overflow. The Rich Results Test and real-world CLS/LCP measurements have not been done. |
| Readability | 10 | 8 | Flesch 45.6 (finance and procurement terms keep it from going higher), short paragraphs and clear tables. It is long overall, and wide tables scroll on mobile. |
| **Total** | **100** | **82** | |

The scoring script gives 100/100 because it checks mechanical rules only. The 82 above is the critical assessment. The main limits are the strength of the competing results and the lack of inbound links, not the content itself.
