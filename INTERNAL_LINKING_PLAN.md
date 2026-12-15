# Internal Linking Plan

**Site:** https://clickmastersaiautomation.com/ · **Prepared:** 15 December 2026 · **Status: PROPOSED — no link has been changed.**

**How this was measured:**
- Source: the local production build of branch `seo/internal-external-link-optimization`.
- Every `<a href="/…">` inside `<main>` was counted, after removing header, nav and footer. These are the **contextual** links.
- Links from the 182 noindexed for-* pages are counted where stated and excluded from anchor statistics.
- Site-wide nav and footer links are not counted. They reach every page and do not express hierarchy.

---

## 1. The hierarchy links must express

```
Main service (/services/<x>)                 owns hire intent
   ⇅ reciprocal
Supporting solution (/solutions/<x>)         owns examples / use cases
   → blog posts that own the how-to, vs, cost and checklist questions
        → back to the service (one contextual link) and to the solution
Industry page (/industries/<x>)              links down to the services and solutions it uses,
                                             one or two relevant blog posts, and proof
Case study (/case-studies/<x>)               linked from the services, solutions and industries it supports
Product guides (/products/<x>)               link up to the service that delivers the work
Platforms (/platforms/<x>)                   link to the comparison post and the services built on them
```

**Rules:**
1. **One owner per anchor phrase.** A primary or supporting keyword from `KEYWORD_OWNERSHIP_MAP.csv`, used as an anchor, points only at the page that owns it.
2. **Service ⇄ solution pairs link both ways**, once each, high on the page.
3. **Each blog post links to its owner service once** in the body, with a descriptive anchor, plus one CTA. Each owner service links to its post once, where the topic comes up.
4. **No internal link points at a noindex or redirected URL.** The existing `isNoindexHref()` rule covers /solutions; groups B1 and B2 extend the same behaviour to /products.
5. **Anchors are the words already in the sentence.** No new keyword-stuffed sentences are written just to hold a link. The existing linker in `lib/inline-links-core.ts` already follows this rule.
6. **Limits:** the linker's existing caps stay (16 automatic links per page, 2 per paragraph).

## 2. Current state: what already works

Reciprocal contextual links exist between every service/solution pair:
- ai-workflow-automation
- business-process-automation
- ai-chatbots
- ai-voice-agents
- ai-agent-development ↔ ai-agents
- ai-lead-generation ↔ lead-generation-automation
- ai-reporting-automation ↔ reporting-automation

They also exist between every service and its blog post(s), except the two gaps in §4, and between each industry page and its matching product guide (healthcare, legal, real estate).

| Measure | Value |
|---|---|
| Services with ≥2 contextual links to blog posts | 15 of 15 |
| Industry pages with a contextual link to a blog post | 2 of 8 (finance, professional services) |
| Industry pages with a contextual link to the case study | **0 of 8** |
| Pages linking to the case study from main content | 17 (services: voice, chatbots, lead generation, agents & assistants; 2 blog posts; 2 product guides; GoHighLevel; 3 solutions) |
| Homepage → case study contextual link | **None** |

## 3. Anchor conflicts found (anchor points away from the keyword owner)

These are counted as distinct source pages, excluding for-* pages.

| Anchor | Pages using it | Points to | Owner | Fix | Group |
|---|---|---|---|---|---|
| ai workflow automation | 41 pages, 55 links (mostly from /products and /services pages; 4 from /solutions) | /services/ai-workflow-automation | /solutions/ai-workflow-automation (head term, informational SERP) | In the linker used on /services and /products pages, send the bare phrase to the solution; keep "AI workflow automation services" → the service. Trace the exact rule source (`lib/internal-links.ts`, `lib/inline-links-core.ts`) before editing | F |
| intelligent document processing | 15 | …/intelligent-document-processing | …/ai-document-processing-software | Retarget with B1-4 (`PAGE_PHRASES` + content links) | B1 |
| intelligent process automation | 15 | …/intelligent-process-automation | …/intelligent-business-automation | Retarget with B1-11 (`PAGE_PHRASES` line for IPA) | B1 |
| ai workflow automation software | 14 | …/ai-workflow-automation-software | …/ai-automation-tools-for-businesses | Retarget with B1-10 | B1 |
| ai crm software / AI CRM | 12 | …/ai-crm-software | /products/ai-sales-crm | Retarget with B1-7 (`PAGE_PHRASES` 'CRM software', 'AI CRM') | B1 |
| ai financial automation | 7 | …/ai-financial-automation | /products/ai-finance-accounting | Retarget with B1-5 (`PAGE_PHRASES` 'financial reporting', 'month-end close') | B1 |
| enterprise ai agents | 6 | …/enterprise-ai-agents | …/enterprise-ai-automation-solutions | Retarget with B1-2 | B1 |
| ai sales automation software | 5 | …/ai-sales-automation-software | /solutions/sales-automation | Retarget with B1-9 | B1 |
| multi-agent systems | 5 + site nav | …/multi-agent-systems | /products/ai-agents-platforms | Retarget with B1-3; repoint `components/landingPage/navConfig.ts:231` | B1 |
| autonomous ai agents | 3 | …/autonomous-ai-agents | /products/ai-agents-platforms | Retarget with B1-1 | B1 |
| document automation | 3 | /services/robotic-process-automation | /solutions/document-automation | Point the phrase at the solution | F |
| crm automation | 2 | /services/ai-workflow-automation | /solutions/crm-automation | Point the phrase at the solution | F |
| reporting automation | 2 | /services/ai-reporting-automation | /solutions/reporting-automation | Leave as is: the service delivers this topic and the linker's "hub → service" rule is deliberate | — |

**Links that point at B2 pages:**
- ai-agent-platform: 12 source pages
- ai-virtual-assistant: 40
- ai-contract-analysis: 25
- ai-expense-management-software: 9
- ai-seo-automation-tools: 8 (the `PAGE_PHRASES` rule sends the bare word "SEO" there)
- ai-lead-generation-tools: 25 (`PAGE_PHRASES` 'lead generation tools', 'prospect research', 'prospecting')

With B2, these render as plain text, the way for-* links do today. The `PAGE_PHRASES` entries for B2 pages are removed, so no new links are created.

## 4. Links to add (group F)

Each link goes where the topic is already discussed. Anchors are given as the intended wording; the exact sentence is chosen at implementation.

| # | From | To | Proposed anchor | Why |
|---|---|---|---|---|
| F1 | /solutions/ai-voice-agents (cost section) | /blog/ai-voice-agent-cost | what an AI voice agent costs to run | Post owns "ai voice agent cost"; the solution's cost section should defer to it |
| F2 | /services/ai-strategy-advisory | /blog/how-to-scope-an-ai-project | a one-page AI project brief | Scoping is a strategy deliverable; the post links to the service but not back |
| F3 | / (proof or how-we-work section) | /case-studies/ai-receptionist-lead-response-automation | AI receptionist reference build | The only proof page; the homepage has no contextual link. The anchor must say "reference build" because no measured results are published |
| F4 | /industries | /products/industry-specific-ai-automation | industry-specific guides for education, logistics and medical practices | The product hub links to /industries, but not the reverse (§5 of the cannibalization report) |
| F5 | /industries/ai-automation-for-ecommerce | /blog/ai-chatbot-testing | testing a store chatbot before launch | Industry → blog layer is missing on 6 of 8 industry pages |
| F6 | /industries/ai-automation-for-healthcare | /blog/ai-voice-agent-testing | testing a phone agent before it takes patient calls | Same |
| F7 | /industries/ai-automation-for-law-firms | /blog/lead-qualification-questions | intake qualification questions | Same |
| F8 | /industries/ai-automation-for-marketing-agencies | /blog/how-to-automate-business-reporting | automating client reporting | Same |
| F9 | /industries/ai-automation-for-real-estate | /blog/inbound-lead-funnel-audit | finding where inbound leads go unanswered | Same |
| F10 | /industries/ai-automation-for-saas | /blog/crm-erp-integration | connecting CRM and billing data | Same |
| F11 | /industries/ai-automation-for-healthcare | /case-studies/ai-receptionist-lead-response-automation | AI receptionist reference build | Industry → case study layer is empty; call answering is a front-desk use case on all three pages |
| F12 | /industries/ai-automation-for-law-firms | /case-studies/ai-receptionist-lead-response-automation | AI receptionist reference build | Same |
| F13 | /industries/ai-automation-for-real-estate | /case-studies/ai-receptionist-lead-response-automation | AI receptionist reference build | Same |
| F14 | linker rule | — | bare "AI workflow automation" → /solutions/ai-workflow-automation | §3 conflict (41 pages) |
| F15 | linker rule | — | "document automation" → /solutions/document-automation; "CRM automation" → /solutions/crm-automation | §3 conflicts |

**Not proposed:**
- Industry → case-study links on finance, e-commerce, SaaS, marketing agencies or professional services. The one case study is a call-answering design and does not match those pages' main use cases; adding it there would be a forced link.
- A case study → industry link. The case study's text names no industry, and inventing one is not allowed.

## 5. Link changes inside group B (applied with each consolidation)

For each B1 pair:
1. Repoint every contextual link to the source URL so it points at the target. Counts are in `CANNIBALIZATION_RESOLUTION_REPORT.md` §4.1.
2. Update the `PAGE_PHRASES` entry in `lib/inline-links-core.ts`.
3. Update the product category hub card that lists the page.
4. Update `lib/link-graph.ts` and `lib/internal-links.ts` if they list it.
5. Rebuild, then confirm with the link counter that the source URL has **0** contextual in-links.

The 301 is a safety net for external links and bookmarks, not a substitute for updating internal links.

For B2: remove the `PAGE_PHRASES` entries for the six pages, add their paths to the new noindex list, and confirm that links render as plain text in the build.

## 6. How the plan is verified after implementation

The same script that produced the numbers above (`ctxlinks.mjs` in the session scratchpad; it can be copied into `scripts/` if wanted) is run on the new build. Pass conditions:
- 0 contextual links to any B1 source, B2 page or with-* page.
- Every link in §4 is present exactly once.
- The anchor-conflict table in §3 shows only the "reporting automation" row.
- One H1 per page; robots and canonical are unchanged on every page not in groups A and B.
