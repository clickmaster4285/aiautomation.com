# Second-pass changes: /services/ai-workflow-automation

**Date:** 17 December 2026
**Status:** uncommitted and not deployed. The issues these changes address are in `second-pass-audit.md`.

## Files changed

| File | Change | Affects other routes? |
|---|---|---|
| `content/services/ai-workflow-automation.ts` | Copy, metadata, `singleTables: true` | No |
| `components/pillar/PillarTable.tsx` | New opt-in single-markup table | No, opt-in only |
| `components/pillar/PillarPage.tsx` | Passes `data.singleTables` to the table | No |
| `content/type.ts` | New optional `singleTables` field on `ServiceContent` | No |

**Checked on three other routes:** /services/business-process-automation, /industries/ai-automation-for-saas and /platforms/n8n-automation-services still render the original markup.

## 1. Content repetition: tables rendered once (audit issue 1)

**Before:** each of the 7 tables was rendered twice, as a hidden-on-mobile `<table>` and as hidden-on-desktop cards with an H3 per row.

**After:** with `singleTables`, each table is one `<table>`:
- **Narrow screens:** the rows display as the same bordered cards as before, each cell with its column label.
- **From `xl` (1280 px):** 3-column tables display as a normal table.
- **From `2xl` (1536 px):** 4-column tables do the same. They need the room next to the contents bar.
- **Accessibility:** explicit ARIA roles (`table`, `rowgroup`, `row`, `columnheader`, `rowheader`, `cell`) keep table semantics while CSS changes `display`.

| Measure (production build) | Before | After |
|---|---|---|
| Table markup copies | 2 | 1 |
| H3s in `<main>` | 123 (43 were hidden card titles) | 89 (includes 5 new deliverable cards) |
| DOM elements (Lighthouse) | 3,290 | 2,913 |
| HTML document | 523 KB (76 KB gzipped) | 492 KB (75 KB gzipped) |

This also fixes audit issue 2. Tablets and laptops from 768 to about 1,535 px used to get 4-column tables only 524–793 px wide. They now get cards, as screenshots at 820, 1024, 1280, 1440 and 1600 px show.

**No copy was removed to achieve this.** Each topic already had one table and no second "detailed" version, so nothing else needed consolidating.

## 2. Repeated explanations consolidated (audit issues 4 and 5)

- **"What it is" is now the one primary list of what a client receives.** It has 10 short items that cover each point in the brief's Phase 4:
  - discovery and assessment
  - workflow architecture
  - integrations
  - AI steps, configured and checked
  - approval points
  - failure handling (now including the run log)
  - testing before launch
  - documentation and handover
  - ownership
  - monitoring and maintenance, if wanted
- **The FAQ "What do AI workflow automation services include?"** used to restate that list. It is now a one-sentence summary that ends by noting that monitoring and maintenance are optional.
- **Not removed, because each serves a different purpose:**
  - At a glance (summary)
  - Why choose (comparison)
  - Reliability (the technical method, with sources)
  - The direct-question FAQs ("Who owns the workflows?", "Will the workflow break…?")

## 3. Commercial clarity (brief Phase 4)

After Launch now separates four kinds of work:

| Kind of work | What the page says |
|---|---|
| Initial implementation | Discovery to deployment, including testing, documentation and handover. Scoped in the proposal |
| Monitoring | Reviewing the listed measures and responding to alerts |
| Maintenance | Fixing failures and adapting to app changes, expired connections and retired API versions |
| New workflows | Scoped separately, same six phases, reusing existing connections, logging and alerts |

**No new commitment was added:** support stays "agreed per project". `signOff.supportAfterLaunch` (S-9) is still unapproved, so the page does not say support is offered on every project.

## 4. Trust and expertise (brief Phase 3)

**Searched the repository for:**
- testimonials
- client results
- workflow screenshots
- case studies
- credentials

**Found:**
- The only case study (`content/case-studies/clickmasters-ai-lead-response-case-study.ts`) is a reference design with no measured results, and `signOff.caseStudyReady` is false. It was not used.
- No testimonials, client screenshots or certifications exist for this service. None were added or invented.

**Added:** a "Why choose" row, **AI steps**. It describes the actual method, in the same terms the page already uses in its Rules vs AI and Reliability sections:
- instructions and a required output format per step
- values checked against allowed values and your records
- uncertain cases sent to a person
- reviewer changes tracked if monitored

**Company facts:** unchanged, and only the approved wording ("founded in 2022, with 1,000+ projects delivered across the company").

**Illustrations:** the eight workflows, the worked example and the ROI numbers remain labelled as illustrations.

## 5. SEO changes (brief Phase 5)

| Item | Before | After |
|---|---|---|
| Brand in page copy, title, og:image:alt | Clickmasters | ClickMasters (as the brief requires; matches schema `brandName`) |
| Title | AI Workflow Automation Services \| Clickmasters | AI Workflow Automation Services \| ClickMasters (the brief's suggested title) |
| Meta description | "AI workflow automation services: we map, build and monitor custom workflows across your apps on Zapier, Make, n8n or code, with AI steps and human approval." (156) | "AI workflow automation services from ClickMasters: custom workflows across your apps on Zapier, Make, n8n or code, with AI steps and human approval." (148) |

**Why the brief's suggested description was not used:**
- It does not contain the primary keyword phrase.
- "Streamlines operations" says nothing specific.

The new version keeps the primary phrase at the start, adds the brand, and keeps the differentiators found in the SERP research. No search-volume data was available to support any other choice.

**Not changed (shared components or global settings, outside this page's scope):**
- The mascot alt "Clickmasters robot mascot" in the shared CTA band
- `og:site_name` "Clickmasters AI Automation" (global)
- The nav, footer and form

## 6. Internal linking (brief Phase 7)

**Added one contextual link:** [BPA vs RPA vs workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation), in the "What it is" paragraph that already separates those three services. The page returns 200 and is indexable.

**No link added for ERP automation:** no such page exists.

**Already linked from the brief's list:**
- AI CRM
- AI agents
- Business process automation
- Marketing automation
- Document automation
- Finance automation
- AI integration services

**Total:** 50 unique internal links in `<main>`.

## 7. Performance (brief Phase 8)

**What changed:** the only performance change is the DOM and HTML reduction in section 1. It was based on the DOM and document-parse evidence in `second-pass-audit.md`.

**What was not changed, and why:**
- **The hero:** the LCP element already paints at FCP.
- **Analytics:** must be preserved.
- **The RSC payload:** framework behaviour.
