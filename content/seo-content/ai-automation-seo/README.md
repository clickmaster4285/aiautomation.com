# AI Automation pillar: /services/ai-automation

**Status:** built and verified on the local dev server on 5 Dec 2026. Not committed or deployed.

| | |
|---|---|
| URL | `/services/ai-automation` (linked from the "AI Automation" heading in the AI Services menu) |
| Title | AI Process Automation Services \| Clickmasters AI |
| Meta | AI process automation: workflows, RPA bots, reporting, custom AI and strategy, built in your own tools, with a person approving judgment calls. |
| H1 | AI Process Automation Services for Workflows, Bots, Reports and Custom AI |
| Primary keyword | AI process automation (volume not verified) |
| Size | 3,364 body words; 12 FAQs (825 words); 5 diagrams + OG image |
| Links | 57 internal links to 28 destinations, all returning 200 |
| SEO score | 0 (no page) → 88 self-assessed. Top competitors: 71, 69, 65. |

## Files

| File | Contents |
|---|---|
| 01-page-audit.md | Gap audit and nearest pages |
| 02-competitor-research.md | SERP make-up, 9 scored competitors, gaps |
| 03-keyword-research.md | Primary, secondary, long-tail, questions, exclusions, placement |
| 04-audience-and-search-intent.md | Segments and intent |
| 05-cannibalization-audit.md | Keyword ownership, price/timeline sources, conflicts |
| 06-fact-check-and-evidence.md | Every claim with its source and date; what was left out |
| 07-content-strategy.md | Positioning and outline |
| 08-recommended-page-draft.md | Metadata, the [CONFIRM] list and the full body |
| 09-on-page-seo-and-internal-links.md | Metadata checks, heading tree, link table, schema |
| 10-images.md | Generated image list with alt text |
| 10-quality-review.md | Verification, scores, issues, re-verify dates |
| 11-page-content.md | Rendered copy. The source of truth is `content/services/ai-automation.ts`. |

No `registration.json` was needed, because the site registers services in `content/services/index.ts`.

## Code touched

**New files:**
- `content/services/ai-automation.ts`: the page.
- `scripts/content-images/{lib,generate}.mjs` and `pages/ai-automation.mjs`: the diagram generator. Run `node scripts/content-images/generate.mjs ai-automation`.
- `public/images/services/ai-automation/*`: the generated images.

**Registration:**
- `content/services/index.ts`
- `app/sitemap_utils.ts`
- `lib/internal-links.ts` (related solutions and products)

**Nav:**
- `components/landingPage/navConfig.ts`: optional `href` on a group.
- `components/landingPage/Nav.tsx`: renders the heading as a link on desktop and mobile.

**Renderers:**
- `components/services/{TextSec,GridSec,FAQSec}.tsx` now render `[text](/path)` links through the existing `RichText`. Content without links renders as before.
- `TextSec` and `GridSec` can show an optional `figure` diagram.

**Pillar template (`template: 'pillar'`):**
- `components/pillar/`: the homepage/industry design system. It has:
  - the dot-pattern hero with breadcrumb, audit form and marquee
  - numbered section labels and display headings with an italic brand tail
  - white and ink (black) sections with hairline dividers, card-grid lists, tables that stack on mobile, linked service cards
  - the homepage FAQ (answers in the HTML) and the CTA band
- **"On this page" bar:**
  - sticky in the right gutter at ≥1280px, with active-section highlight and progress; turns dark over black sections
  - collapsible under the hero on smaller screens
- **Per-section fields:** `eyebrow` (label and contents entry) and `tone` (background).
- **Scope:** other service pages still use `ServiceTemplate`.

**Route:**
- `app/services/[serviceSlug]/page.tsx`: opt-in FAQPage schema (`faqSchema`) and a per-page OG image (`ogImage`). Both fields were added to `content/type.ts`.

## Key decisions

- **Primary keyword is "AI process automation".** "AI automation services" is owned by `/services`, "AI automation agency" by the homepage, and "AI automation for business" by `/products/general-ai-automation`.
- **No prices or durations.** No page on the site publishes them.
- **No third-party statistics.** This follows the site's content rules. Regulatory facts are dated instead.
- **EU AI Act dates updated for the adopted Digital Omnibus (Reg. 2026/1744).** Annex III high-risk obligations now start 2 Dec 2027.

## Next steps

1. Approve the [CONFIRM] items in file 08.
2. Add links back to this page from the six child pages and from `/products/general-ai-automation`.
3. Resolve the conflicts listed in file 05:
   - "a few weeks" timelines on three service pages
   - the RPA monthly plan
   - "500+ projects" on the strategy page
4. Validate keyword volume in Search Console after 4–6 weeks. Watch for `/services` and this page competing for the same queries.
5. Consider rendering FAQ answers in the DOM while collapsed (a site-wide improvement).
