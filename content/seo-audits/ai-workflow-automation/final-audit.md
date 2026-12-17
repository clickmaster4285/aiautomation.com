# Final audit (second pass): /services/ai-workflow-automation

**Date:** 17 December 2026

**Related reports:**
- `second-pass-audit.md`: issues found
- `second-pass-changes.md`: what was changed
- `technical-validation.md`: test evidence

## Scores

Each score is a judgement based only on checks that were actually run. These are the scripted rubric, the rendered HTML and schema checks, the link checks, the screenshots at 6 widths, Lighthouse lab runs, and a read-through against the brief. No search-volume, ranking or field data was available, so none of the scores rely on it.

| Area | Score | Basis | What holds it back |
|---|---|---|---|
| Content quality | 90 | Each topic explained once in one primary place; deliverables in one list; support types separated; readability 55.7; illustrations labelled | Long page (19 sections); the length is in proportion to the topic, but some readers will skim |
| On-page SEO | 95 | Scripted rubric 97/100; title, description, H1 and H2s cover the primary and 11/13 secondary terms at 0.31% density; no overlap above 5% with sibling pages | Slug has no "services" (must not change); 2 secondary terms not covered, both owned by other pages |
| Search intent | 92 | Commercial "services" intent throughout: what you get, cost drivers, ways to work, process, fit, audit CTA. Concept and examples intent is left to /solutions/ai-workflow-automation | No published price range (owner decision) |
| Trust and expertise | 70 | Method explained in technical detail with 11 dated primary sources; company facts from approved wording; no invented proof | No real client result, testimonial, review or named reviewer; the only case study is not approved |
| Conversion | 84 | Audit CTA in the hero, form, contents bar, mobile bar, FAQ and closing band; the audit is described the same way everywhere | "Book" with no scheduler; required phone field; no proof near the CTAs |
| Technical SEO | 94 | Indexable; self-canonical; schema valid (0 errors, 0 warnings) with no duplicate IDs; FAQ matches visible text; 50 internal links clean; DOM down 11%; CLS 0 | Lab mobile performance 57–62 from site-wide scripts; no field data |

**Average of the six: 87.5.**

### Compared with the previous 87/100

The earlier 87 was a manual assessment with its own method, so the two numbers are not directly comparable. What changed in this pass:

**Better:**
- **Duplicate markup removed:** 34 hidden H3s and 377 DOM elements fewer.
- **Readable tables:** they are no longer cramped from 768 to 1,535 px.
- **Clearer deliverables:** the ten Phase 4 items sit in one place, and implementation, monitoring, maintenance and new workflows are separated.
- **AI method in the comparison:** the "Why choose" table now covers how AI steps are configured and checked.
- **Brand spelling:** matches the brief.
- **Meta description:** carries the brand.
- **Linking:** one more contextual link.
- **Schema:** checked with an external validator.

**Not better, and why:** trust is the lowest score and could not be raised honestly. The page now explains its method about as fully as it can. What it lacks is evidence that only the owner can supply.

## Remaining issues

### Needs the owner (cannot be fixed in code)

1. **Client proof:** one permissioned client result, testimonial or review. The case study at /case-studies/ai-receptionist-lead-response-automation needs `signOff.caseStudyReady` before it can be linked, and it currently has no measured results.
2. **Reviewer or author:** a named reviewer for the page, for example the founder from `lib/company-facts.ts`. This would add a visible expertise signal and a schema `reviewedBy`.
3. **Booking:** "Book a Free Audit" with no scheduler. Either add a booking calendar or relabel the button "Request".
4. **Form:** whether the phone field must stay required (shared form and CRM), and whether "reply within a few hours" is accurate.
5. **Sign-offs:** `ownershipTerms` (S-7) and `supportAfterLaunch` (S-9). The page is consistent with what is approved today. Approving them would allow firmer wording.
6. **Open questions:**
   - Does the app list match what the team builds with?
   - Is a HIPAA BAA available?
   - Any partner status?
   - Should a price or timeline range be published?
   - Should the unused `failure-modes` images be deleted?

### Site-wide decisions (outside this page's scope)

7. **Brand spelling:** the page now says "ClickMasters". The rest of the site still uses "Clickmasters" in about 1,850 places, including:
   - nav and footer
   - shared form and CTA band mascot alt
   - `og:site_name`
   - other routes

   Pick one spelling and apply it site-wide.
8. **Brand red contrast:** 4.04:1 on small text and on white-on-red buttons, below the WCAG AA 4.5:1 minimum.
9. **Nav chevrons:** 16×24 px targets, below the 24×24 px minimum.
10. **Mobile JavaScript:** Google Tag Manager, Clarity and framework scripts are behind the lab TBT. Delaying the tags until after the page has loaded would need a tracking review.
11. **Single-markup tables elsewhere:** `singleTables` is opt-in. Turning it on for the other pillar pages would remove the same duplication there. Check each page's tables at 1024–1536 px first.
12. **Contents list rendered twice:** `PillarToc` is in the HTML twice (inline and sticky). Merging the two would mean redesigning a shared component.

### Data not available

13. **Search data:** no GSC export or keyword tool, so no queries, impressions, volumes or positions.
14. **Field data:** no CrUX data (PageSpeed Insights quota exhausted). All performance figures are lab data.

## Recommendations

1. **Deploy, then check:** after deploying, confirm the table layout on a real phone and tablet, and request indexing in GSC.
2. **Watch GSC for 4–6 weeks:** check that "ai workflow automation services" and its variants land on this URL, and that /solutions/ai-workflow-automation keeps the "examples" queries.
3. **Get one client proof point:** this is the highest-value next step for this page, and only the owner can supply it.
4. **Decide the brand spelling site-wide.**
5. **Re-check the dated platform facts in January 2027:** Zapier, Make, n8n, OpenAI, Anthropic and OWASP.
