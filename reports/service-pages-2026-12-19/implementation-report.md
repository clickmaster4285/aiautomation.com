# Six AI service pages: implementation report (19 Dec 2026)

Pages:
- /services/ai-workflow-automation
- /services/business-process-automation
- /services/robotic-process-automation
- /services/ai-reporting-automation
- /services/custom-ai-development
- /services/ai-strategy-advisory

Everything is local and uncommitted; nothing is deployed. The URLs are unchanged.

## Starting point

These pages had already been rewritten two or three times (5, 12 and 17 Dec), with research and fact-check packages in reports/<slug>/. Before today they already had:
- 4,900 to 9,300 words each
- one H1, FAQ structured data, a Service and WebPage node, a self canonical and an Open Graph image
- a labelled worked example
- "not a fit" sections, ownership, cost, security and phase tables
- no fabricated statistics or testimonials

What they lacked, measured against this brief:
- Worked examples were prose only, without the requested fields (systems, validation, benefits, limitations).
- There were no interface, dashboard, run-log or roadmap visuals; only static diagrams.
- CTAs were generic. Five pages used "Book a Free Automation Audit", and the mobile bar said "Free 30-minute audit of one workflow" on every page.
- Headings were templated across pages: "…Five Questions" ×5, "Six Phases, Each With a Gate" ×5 and "When We Are Not the Right Fit" ×6.

The competitor review (competitor-ux-review.md, 18 agency pages) agreed on these gaps:
- 0/18 show a real workflow diagram.
- No RPA competitor shows a bot run.
- 2/18 have a service-specific closing CTA.

## 1. Files inspected

- **Routing and metadata:** app/services/[serviceSlug]/page.tsx, lib/seo.ts (social defaults), lib/erp-edits.ts (ERP SEO override), lib/analytics.ts (CTA tracking), lib/internal-links.ts.
- **Pillar template:** components/pillar/* (PillarPage, PillarHero, PillarProse, PillarTable, PillarCards, PillarToc, PillarMobileCta, shared).
- **Shared components:** components/landingPage/CtaBand.tsx, components/products/ProductLeadForm.tsx, components/shared/HeroCta.tsx.
- **Types and styles:** content/type.ts, app/globals.css (tokens and pillar classes).
- **Content:** the six content/services/*.ts files, every section read in full, plus the 17 Dec reports and research notes.

## 2. Files changed

| File | Change |
|---|---|
| content/type.ts | New optional `Section.example` (ExampleBrief), `Section.visuals` (PillarVisual union), `ServiceContent.conversion` |
| components/pillar/PillarExample.tsx | **New.** Example strip (situation, challenge, implementation) and spec block (systems, validation, benefits, oversight, plus an honesty note) |
| components/pillar/PillarVisuals.tsx | **New.** Five server-rendered demonstrations: before/after, run log, reporting dashboard, AI drafting-tool screen, roadmap |
| components/pillar/PillarProse.tsx | Renders the example and visuals when a section has them |
| components/pillar/PillarPage.tsx, PillarHero.tsx, PillarToc.tsx, PillarMobileCta.tsx | Pass page-specific CTA wording; the old wording is still the default |
| components/products/ProductLeadForm.tsx | Optional `intro` and `messagePlaceholder` props; defaults unchanged |
| content/services/*.ts (all six) | Example briefs, visuals, CTA wording, heading changes, cross-links, lastReviewed 2026-12-19 |
| reports/service-pages-2026-12-19/ | This report, keyword-ownership.md, competitor-ux-review.md |

Other pages using the same shared components look the same as before, because every new prop is optional and the defaults are the old values.

## 3. Changes per page

**AI workflow automation:**
- Job-to-invoice example now has a labelled brief.
- Added a before/after comparison and a run log for one job: AI step, unknown part flagged, approval pending, send not started.
- CTAs: "Discuss a Workflow Opportunity" (hero) and "Book a Free Workflow Audit" (end). Hero form offer: "workflow automation audit".
- Headings: "Is This Workflow Worth Automating?", "…Process, From Discovery to Monitoring" and "When to Use an Agent, a Chatbot or a Specialist Instead".
- Related links now include custom AI and strategy.

**Business process automation:**
- Purchase-to-payment brief added.
- Added a before/after comparison and a trace of one $6,800 request: budget check, two approvals, purchase order, $120 invoice mismatch held for the clerk.
- CTAs: "Assess a Process for Automation" and "Book a Free Process Audit".
- Headings: "…From Process Map to Pilot and Go-Live" and "When a Checklist or an ERP Partner Beats Process Automation".
- Related links now include strategy and custom AI.

**Robotic process automation:**
- Portal-to-ERP brief added.
- Added a before/after comparison and a bot run log: 4 orders, 1 stopped with a screenshot and handed to a person.
- CTAs: "Discuss a Legacy-System Task" and "Book a Free RPA Audit". The hero's existing link to the implementation stages is kept.
- Heading: "When an API, a Rebuild or No Bot Is the Better Answer".
- Related links now include strategy.

**AI reporting automation:**
- Agency monthly report brief added.
- Added a review-screen dashboard with synthetic figures that reconcile:
  - $12,400 / 188 leads = $65.96 per lead, +17.4%, which is flagged against the 15% threshold.
  - Sources: 104 + 61 + 23 = 188.
  - Data checks, one flagged.
  - An AI commentary draft that quotes only table figures and marks its explanation as unconfirmed.
- Added a before/after comparison.
- CTAs: "Assess Your Reporting Workflow" and "Book a Free Reporting Audit".
- Headings: "…From Metric Dictionary to Scheduled Report" and "When an Accountant, an Analyst or a Data Team Is the Better Fit".
- Related links now include custom AI and strategy.

**Custom AI development:**
- Proposal-tool brief added.
- Added a drafting-tool screen:
  - extracted requirements (one not covered)
  - permitted sources [1]–[3]
  - a cited draft
  - rule checks run by software, not the AI
  - "waiting for bid lead, not submitted"
- CTAs: "Discuss a Custom AI Requirement" and "Discuss Your AI Requirement". The hero keeps "Start with AI strategy".
- Headings: "Should You Build Custom AI? Check These First", "…From Scope and Test Set to Hand-Over" and "When to Buy a Tool or Hire a Larger Team Instead".

**AI strategy consulting:**
- Accounting-firm brief added.
- Added a roadmap one-pager built from the page's own opportunity register: do first, quick wins without AI, investigate, rejected with reason.
- Hero CTA: "Request an AI Strategy Consultation". The end CTA keeps "Book a Free AI Strategy Audit".
- Headings: "…From Discovery to a Measured First Project" and "When You Need a Large Consultancy, a Lawyer or No Strategy Yet".

**All six:**
- The hero's second link is now "See a worked example", jumping to the example section. It replaces "See all AI automation services" on the four pages that had it; that hub is still linked in Related.
- Each hero form has its own intro line and placeholder.
- The mobile bar and contents-bar button have their own wording.

## 4. Keyword targeting

See keyword-ownership.md. In short:
- Each page owns its commercial "services" query.
- The bare or informational terms stay with the /solutions pages and the blog.
- Titles, descriptions and H1s were reviewed and kept, because they are unique, within length limits and start with the primary keyword.
- No keywords were added to the copy for density.

## 5. Internal links

- Added cross-links where the visitor would actually need the sibling service:
  - **Workflow:** custom AI ("when one step needs its own AI application") and strategy ("not sure which workflow to start with").
  - **BPA:** strategy and custom AI.
  - **RPA:** strategy.
  - **Reporting:** custom AI ("a tool that answers questions about your reports") and strategy.
- Each example's honesty note links to /case-studies.
- No exact-match anchors were repeated, and no links were added to noindexed pages.
- All 114 unique internal links on the six pages return 200 on the production build. Every in-page anchor resolves.

## 6. E-E-A-T

- **Experience:** every page now has an example with the requested fields: business situation, operational challenge, proposed implementation, systems, stages (the existing numbered steps), validation and quality controls, expected operational benefits, and limitations and human oversight.
- **Labelling:**
  - Each example is labelled "Illustrative example: not a client project".
  - Every demonstration frame is labelled "Demonstration · synthetic data", "Illustrative comparison" or "Illustrative deliverable".
  - A note under each example says it "reports no measured results".
- **Expertise:** the visuals show the mechanics the pages describe in text:
  - which steps are rules, AI or a person
  - stop-instead-of-guess behaviour
  - reconciliation checks before reporting
  - permission-limited retrieval with citations
  - rejected ideas recorded with a reason
- **Trust:** the security, ownership and limits sections from 17 Dec are unchanged. Nothing new claims security, compliance, certifications, partnerships, clients or results. The company facts (founded 2022, 1,000+ projects across Clickmasters) were not touched.

## 7. Visual components added

All five are HTML and CSS, rendered on the server with no images and no client JavaScript.

| Visual | Pages |
|---|---|
| Before/after comparison | workflow, BPA, RPA, reporting |
| Run log or process trace | workflow, BPA, RPA |
| Reporting dashboard (review screen) | reporting |
| AI application screen | custom AI |
| Roadmap one-pager | strategy |

How they are built:
- Status is written in words, never shown by colour alone.
- The text is readable by screen readers and search engines.
- Inner columns switch at breakpoints that allow for the contents bar, so nothing overflows at 1440, 820 or 390 (checked).
- The scroll animation honours reduced motion, as before.

## 8. Technical SEO, checked on the production build

- **Status and indexing:** all 200; self canonical; no noindex.
- **Social metadata:** og:title, description, image and url present; twitter card is summary_large_image with title and image.
- **Headings:** one H1 per page; 25–32 H2s; no duplicate H2s on any page.
- **Uniqueness:** 6 unique titles, 6 unique descriptions, 6 unique H1s.
- **Structured data:** parses with 0 errors. Types: Organization, WebSite, BreadcrumbList, Service, WebPage (dateModified now 2026-12-19) and FAQPage. FAQ counts match the visible FAQs: 15/16/12/13/13/13.
- **Images:** all have alt text and width and height. The diagrams still load lazily.
- **Sitemap:** all six pages are in it.
- **Not added:** no AggregateRating, Review or rating markup.
- **Scripted score** (scripts/seo/score-all-pages.mjs):

| Page | Score | Why not 100 |
|---|---|---|
| AI workflow automation | 100 | |
| Business process automation | 100 | |
| Robotic process automation | 86 | Pre-existing: the script's target keyword is the first meta keyword, the singular "robotic process automation service", and the title, description and an H2 use "services". Left alone, because the singular H1 was a deliberate 17 Dec choice. |
| AI reporting automation | 95 | The ERP title override (below). |
| Custom AI development | 100 | |
| AI strategy consulting | 100 | |

## 9. Conversion

- Hero buttons, closing buttons, hero form intro and placeholder, mobile bar and contents-bar button are now specific to each service.
- Every one of them still goes to /free-automation-audit or the on-page form.
- Tracking still works:
  - The click event is keyed on the link and its `data-cta-position`; only its `link_text` value changes.
  - `generate_lead` and the CRM payload are unchanged.
- Nothing was added that creates urgency, availability or guarantees.

## 10. Build and testing

- `tsc --noEmit`: pass. eslint on the changed files: pass. `next build`: exit 0; the only error lines are the known ERP fetch failures.
- Headless Chrome on all six pages at 1440, 820 and 390:
  - 0 console errors or warnings
  - 0 horizontal overflow
  - mobile bar wording verified at 820 and 390
  - screenshots of every example strip, spec block and demonstration reviewed
- One fix came out of testing: status chips now stack under their label on phones.
- The lead form was **not submitted**, because that would post a real lead to the CRM. Only optional text props changed, and their rendering was checked.
- Lighthouse, PageSpeed and Search Console were **not run**.

## 11. Needs Search Console or external verification

- Rankings, impressions and click-through after deployment (Search Console).
- Core Web Vitals on the live site (PageSpeed or Search Console field data). No new JavaScript or images were added.
- Rich-result eligibility in Google's Rich Results Test after deployment.
- Search volumes for the keyword plan: the Ubersuggest connector needs authorizing in claude.ai connector settings.

## 12. Placeholders to replace with real evidence

1. **Case-study slot, one per page.** Marked `TODO(evidence)` above each `example:` in the six content files, and in components/pillar/PillarExample.tsx. Until a client approves a published case study for the service, the note reads "not a Clickmasters client project … Published client work is on our case studies page".
2. **Named expert block.** The competitor review found strategy, RPA and custom AI competitors rely on named, credentialed experts. Nothing was added, because credentials can't be invented. The owner needs to supply a real person, role and verifiable background.
3. **Proof the review found we lack:** client logos, testimonials and certifications. Intentionally absent until real ones exist.

## 13. Risks and deliberate non-changes

- **AI reporting title and description come from the ERP, not the code.** The live title is "AI Reporting Automation Services | Automated Business Reports" (61 characters). The description is "Automate reports, dashboards, and data summaries … Save time and get faster business insights with Clickmasters." This was set in the ERP SEO editor and overrides content/services/ai-reporting-automation.ts at runtime. The owner should decide whether to clear it in the ERP so the code's 47-character title and specific description show again. I did not change ERP data.
- **Not changed:**
  - URLs, titles and meta descriptions in code, H1s, FAQ text, the facts in the 17 Dec sections, and the pricing wording.
  - Third-party facts: none were added, so the 17 Dec fact-checks still apply.
  - The offer name: body copy still says "free automation audit". Only button wording varies by page, so the RPA naming decision from 17 Dec still holds.
  - "Three … Mistakes" sections on BPA and strategy: kept, because the owner does not want content cut.
- **Shared-component risk:** PillarToc, PillarMobileCta and ProductLeadForm are used site-wide. Their defaults are the previous values, so other pages render the same; I spot-checked the six pages, not every page that uses them.
