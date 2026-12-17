# Internal linking and cannibalization audit: RPA page

Date: 17 December 2026. Measured on the local production build.

## 1. Search Console status

- **No current Search Console access.** The only data is the 15 December export (`GSC_RPA_BPA_INVESTIGATION_2026-12-15.md`): about 419 impressions for RPA service queries and 368 for BPA, with 0 clicks.
- That export has **no page-level or position data**, so it cannot show which URL Google ranks for which query.
- **Cannibalization is therefore assessed from content overlap and intent only. It is not verified against ranking data.**

## 2. Overlap with related pages

8-word shingle overlap of visible `<main>` text, final build:

| Page | Overlap with the RPA page | Intent it owns |
|---|---|---|
| /services/business-process-automation | 3.5% | Redesigning and automating whole processes across tools |
| /services/ai-workflow-automation | 2.3% | AI steps inside workflows (reading, classifying, drafting) |
| /solutions/business-process-automation | 1.2% | Solution hub (outcome-led) |
| /blog/processes-suitable-for-rpa | 0.1% | Informational: which processes suit RPA |
| /blog/bpa-vs-rpa-vs-workflow-automation | 0.0% | Informational comparison |

**Every overlap is under 4%.** The RPA page owns "hire someone to build bots for systems without an API" (legacy systems, desktop applications, portals). It sends readers to the BPA page for whole-process redesign and to the AWA page for AI steps. Neither sibling targets the RPA head terms.

## 3. Outbound internal links from the RPA page

- 36 internal links in `<main>` (35 unique targets excluding the page itself); 0 broken. Checked against the built pages and the dev server.
- 22 hash anchors (contents bar), 0 missing.
- No links to noindexed pages.

| Target group | Examples |
|---|---|
| Sibling services | BPA, AWA, AI automation (parent), data and integration, AI agents, AI voice agents, AI chatbots, custom AI development, reporting, strategy |
| Products | Intelligent process automation, document processing, data extraction, IDP, HR automation, logistics |
| Solutions and industries | Invoice, document and customer-support automation; finance, healthcare and e-commerce industries |
| Guides | Processes suitable for RPA, BPA vs RPA vs workflow automation, workflow automation ROI, how to automate a business process, AI agents vs workflow automation |
| Conversion and trust | /free-automation-audit (2), /contact, /about, /about/our-process |

**Changed in this pass:**
- The contact center row now links to /services/ai-voice-agents and /services/ai-chatbots. These links were moved there with the content of the removed "RPA in the Contact Center" section, so none was lost.
- The free-audit links now use the same anchor as their destination ("free automation audit").

## 4. Inbound links to the RPA page

- **Every built page links to it through the global navigation.**
- **Contextual links:** 45 content files link to it in body text (48 files reference the URL in total), including:
  - BPA and AWA services (4 and 3 links)
  - the two RPA guides
  - document, finance, HR, e-commerce and workflow product pages
  - several blog posts
- **Anchors** are descriptive and varied, for example:
  - "robotic process automation" (43)
  - "robotic process automation services" (2)
  - "RPA bots for systems without an API" (2)
  - "custom RPA development"
  - "the five questions we ask before building a bot"

  None is generic ("click here"). None was changed: the brief says not to modify unrelated pages, and these anchors need no fix.
- The related-services rail in `lib/internal-links.ts` already lists the RPA page for its siblings.

## 5. Recommendations (not done, outside this page)

1. **After deployment, export page-level Search Console data** (query × page, with positions) for RPA terms, to confirm that the RPA page, not the BPA page or a guide, ranks for "rpa services" and "robotic process automation services".
2. **If a guide ranks for a commercial RPA term,** add one sentence near its top linking to the service page. Do this only with data.
3. **Do not create new RPA child pages** (for example, a separate legacy automation page) until data shows demand that the current page does not capture.
