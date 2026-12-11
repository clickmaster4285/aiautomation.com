# 01 — Page audit (before the rewrite)

**URL:** `/services/ai-workflow-automation`. Audited 5 Dec 2026 from `content/services/ai-workflow-automation.ts` (previous version in git history).

## Live metadata before

| | Value | Issue |
|---|---|---|
| Title | AI Workflow Automation for Operating Teams \| Clickmasters (57) | No "services"; "operating teams" is not a search term |
| Meta | AI workflow automation services: Clickmasters designs, builds and maintains workflows that connect your tools and move repetitive work without handoffs. (152) | Fine |
| H1 | AI Workflow Automation Services to Save Time and Reduce Manual Work | OK keyword use |
| Template | default (`ServiceTemplate`) | No contents bar, no figures, no tones |
| Size | about 1,760 words, 19 sections, 5 FAQs (one-line answers) | Thin answers |
| In-copy links | 0 (6 industry card links only) | No link to the pillar, siblings or platforms |

## Heading tree before

Hero → "Professional AI Workflow Automation Services — Needed by Every Business" → "Our AI Automation Services" → "Workflow Automation Problems & Automated Workflow Solutions" → "What Results Customers Get…" (stats) → "Workflow Automation Strategies…" → "The Three Categories…" → "Best Workflow Automation Software & … Platforms We Build On" → "Platform Comparison" → "How We Deliver…" (4 steps) → "Why Choose Us…" → "Industries We Serve…" → "Workflow Automation Case Studies" (×2 headings) → "Workflow Automation Packages" → "Workflow Automation Reviews" → FAQ → CTA.

## Factual claims before, and what happened to each

| Claim | Source on site | Verdict |
|---|---|---|
| "98%+ automation accuracy" | none | **Removed** (unapproved, unsourced) |
| "30–40+ hours time saved per week" | none | **Removed** |
| "Up to 45% lead conversion increase" | none | **Removed** |
| "20–35% operational cost reduction" | none | **Removed** |
| "built on real client outcomes, not marketing estimates" | none | **Removed** (no outcomes provided) |
| Case study: real estate, "+42% conversion", response "under a minute" | none | **Removed** (unnamed, unsourced) |
| Case study: finance, "processing time dropped by 80%" | none | **Removed** |
| Case study: SaaS, "onboarding time cut by 60%" | none | **Removed** |
| Five quoted reviews (Operations Director, Founder, Sales Manager, COO, Practice Manager) | none | **Removed** (unverifiable testimonials) |
| "a $20/month solution" | none | **Removed** (price) |
| "cutting processing time from days to minutes", "within seconds" | none | **Removed** |
| "30 days of optimisation" (Growth package) | none | **Removed** (duration/support promise not on site) |
| Three packages (Starter, Growth, Enterprise) | not on pricing pages | **Replaced** by "Ways to work" (engagement shapes, no prices) |
| "Best workflow automation software", "seamless" | — | **Removed** (hype) |
| Four-step delivery (Audit, Build, Test, Optimise) | conflicts with the six-phase process used across the site | **Replaced** by the six phases |
| "You own everything", "platform-honest", "ROI-first" | consistent with other pages | **Kept** in new wording |
| Platform list (Zapier, Make, n8n, HubSpot/GoHighLevel, LLMs, code) | — | **Kept and expanded** with dated billing facts |

Hero image `/images/aiworkflow.webp` is no longer used by this page (the pillar hero uses the audit form). The file was not deleted.

## Re-audit, 11 Dec 2026 (brief: "Audit and Improve AI Workflow Automation Service Page")

- GSC: 0 clicks, 2 impressions (from the brief). No Search Console integration in this session, so queries, position, countries, devices and URL Inspection need checking by hand. Two impressions are too few to judge CTR or rankings.
- The duplicates the brief lists (Process Mapping and Consulting, Speed-to-Lead, Human-in-the-Loop, repeated industry cards and case studies, packages vs ways to work) and its statistics (500+ projects, 120+ clients, 98%+ accuracy, 42%/45%/80%/60% results) are **not on the live page or in the code**. They came from the pre-5 Dec version. The live page (checked 11 Dec) is the 5 Dec rewrite: one H1, 19 content H2s, no statistics, testimonials or case studies.
- The text that appears twice in a text extraction is the PillarTable component (desktop table plus mobile cards, one shown per breakpoint) and the four-copy Marquee. Both are intended and were left alone.
- The old content file `content/services/ai-workflow-automation-service.ts` (with "500+" and "120+") is still registered in `content/services/index.ts`, but it isn't in `allServices`, so it isn't routed: /services/ai-workflow-automation-service returns 404 live. It wasn't deleted; that needs the owner's decision.
- Changes made:
  - Ownership wording now separates deliverables (workflows, custom code, configuration, AI instructions, documentation, accounts) from third-party platforms and AI models, in five places.
  - Added an AI agent development link to the "what it is" paragraph, next to the business process automation and RPA comparisons.
  - Platform facts re-verified (see 06).
  - GDPR article citations removed (couldn't be re-verified this session).
  - The audit CTA now mentions the existing tools.
  - The `keywords` field was cut to phrases the page actually covers.
- Score 92 → 97/100. The URL slug check can't pass without changing the URL.
