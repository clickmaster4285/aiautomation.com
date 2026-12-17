# Final audit: /services/custom-ai-development

Date: 17 December 2026.

| Item | Detail |
|---|---|
| Branch | `improve/custom-ai-development-seo` |
| File changed | `content/services/custom-ai-development.ts` |
| Git state | **Not committed, pushed or deployed** |

**Related reports:**
- [initial-audit.md](initial-audit.md) (issues C1–C20)
- [keyword-research.md](keyword-research.md)
- [competitor-analysis.md](competitor-analysis.md)
- [provider-verification.md](provider-verification.md)
- [compliance-verification.md](compliance-verification.md)
- [content-structure-audit.md](content-structure-audit.md)
- [internal-linking-audit.md](internal-linking-audit.md)
- [technical-seo-audit.md](technical-seo-audit.md)
- [changes-made.md](changes-made.md)
- [testing-results.md](testing-results.md)

## 1. Score

**Method:** editorial judgement out of 10 per category, backed only by the evidence listed. These are not Google ranking scores. No ranking, traffic or indexing improvement is claimed, because there is no Search Console data before or after.

| Category | Initial | Final | Evidence |
|---|---|---|---|
| Content quality and accuracy | 7.0 | 9.0 | Over 20 claims checked on official sources (provider and compliance reports). Corrected: model switching, ownership, Art 22, Art 50 duties, token pricing, the Stanford figure, OWASP date. Worked example labelled at the start |
| On-page SEO | 8.5 | 9.5 | Score script 88 → 97/100 (only the fixed slug fails). Brand and title fixed; primary phrase in meta and 2 H2s; density 0.15% → 0.31% |
| Search intent | 8.0 | 9.0 | The page now answers what is built, how it differs from an API integration, and which other service fits. Commercial intent is matched by cost, ways to work, comparison and the audit FAQ |
| Keyword coverage | 7.0 | 8.5 | 28/30 secondary terms. RAG, generative AI and internal tools added as real offerings. "Custom AI development company" used once |
| Originality | 8.5 | 9.0 | Build/buy/integrate questions, standard vs project-specific OWASP controls, honest third-party licensing. None of the 7 competitors read covers the last two |
| Trust and expertise | 6.0 | 6.5 | Dated sources line, non-absolute claims, legal disclaimers. Still capped by no client evidence, no named reviewer and unconfirmed practices (owner) |
| Internal linking | 8.0 | 9.0 | Explicit routing to 5 related services; overlap with agent and knowledge pages 4.4/4.2% → 2.7/2.7%; 24 links, 0 broken |
| Conversion | 7.0 | 8.0 | One audit offer everywhere, matching the audit page; new FAQ on what it covers. Form accepts US, UK and PK numbers (14/14) |
| Technical SEO | 7.5 | 9.0 | One markup per grid; Service `@id`, serviceType and areaServed; WebPage `dateModified`; `og:image:alt`; no duplicate H3s or numbering; DOM 2,783 → 2,618 |
| Mobile experience | 8.0 | 8.0 | 390 and 1440 px: 0 console errors, no overflow. Lighthouse mobile accessibility 97, CLS 0. Performance about 60, limited by site-wide scripts |
| **Overall (editorial)** | **7.6** (75.5 / 100) | **8.6** (85.5 / 100) | Mean of the ten categories |

## 2. Initial problems and what happened to each

| # | Problem | Status |
|---|---|---|
| C1 | Grids rendered twice in the HTML | **Fixed** (`singleTables`) |
| C2 | "01 1. Scope" numbering | **Fixed** |
| C3 | "Clickmasters" in title, hero and comparison | **Fixed on this page.** Global nav, footer and `og:site_name`: owner |
| C4 | Duplicate H3s | **Fixed** |
| C5 | Process prose and diagram repeating the phase table | **Merged** into the table |
| C6 | "Three common mistakes" with no unique content | **Removed.** Its points are covered in routes, testing and measuring |
| C7 | Absolute model-switching claim | **Corrected** |
| C8 | "Roughly per word", input-only prices | **Corrected** and dated |
| C9 | Art 22, Art 50 and high-risk wording | **Corrected** |
| C10 | OWASP edition and controls | **Corrected:** all ten risks; standard vs project-specific controls |
| C11 | Provider privacy and FAQ consistency | **Fixed:** section and FAQ agree |
| C12 | Absolute ownership | **Corrected:** contract-based, by component |
| C13 | Worked example structure and label | **Fixed:** eight steps; labelled first |
| C14 | Testing depth; Stanford figure | **Fixed** |
| C15 | Positioning and routing | **Fixed** |
| C16 | Audit promise mismatch | **Fixed** |
| C17 | Primary keyword placement | **Fixed** |
| C18 | `og:image:alt`, schema | **Fixed** |
| C19 | Menlo statistic | **Verified:** 495 respondents, 76% purchased; report dated December 2025 |
| C20 | Owner items | **Open** (section 5) |

## 3. Claims verified, corrected and removed

**Verified and kept:**
- OpenAI and Anthropic deprecation notice periods; the Sonnet 4.5 retirement dates.
- OpenAI, Anthropic and Gemini API training terms.
- Output ownership "if any".
- The OpenAI accuracy-guide quotes.
- The US Copyright Office January 2025 quotes.
- Art 3(3) "provider"; Art 25; the Art 50 start date of 2 August 2026.
- The Menlo Ventures figures.

**Corrected:**

| Claim | Correction |
|---|---|
| Switching is "a configuration change… not a rewrite" | It may need adapter, prompt and integration changes, plus regression tests |
| "You own the code…" | Ownership set by contract, by component |
| Tokens "roughly per word"; input-only prices dated 7 December | Token ratios per provider; input and output prices dated 17 December; batch and caching |
| Art 22 "decisions about people keep a person in the loop" | The right, its exceptions and safeguards; not every AI-assisted decision is in scope; UK Arts 22A–22D |
| Art 50 as one duty | Provider and deployer duties separated |
| High-risk "2 December 2027 for most stand-alone systems" | Both Omnibus dates, with Annex III vs Annex I |
| OWASP "published 3 August 2026" | "Released in August 2026": resource page dated 3 August, announced 2 September |
| Stanford "17–33%" | "More than 17%" (the 33% came from the preprint) |
| FAQ "generally do not train by default" | Matches the section; consumer vs API; "does not by itself make an application compliant" |

**Removed:**
- The "Model Integrations" and "Agents and Assistants" cards, which belonged to other services.
- The "Three common mistakes" section and its diagram.
- The "Our process" prose and diagram.
- The hero stat "YOU OWN".
- The closing CTA's promise of a written answer and first deliverable from the free audit.

**Not added (no evidence):**
- client names, results, testimonials, ratings
- certifications or partnerships
- accuracy percentages for ClickMasters' own work
- prices for ClickMasters' services
- keyword volumes

## 4. Tests

All tests below were executed. Details are in [testing-results.md](testing-results.md).

| Test | Result |
|---|---|
| Build | `next build` 387/387, exit 0 |
| `tsc`, `eslint` | Pass, re-run after the final byte-order-mark removal |
| Routes | Page and 7 related routes 200; legacy URL 308 |
| Links | 24 internal links, 0 broken; 18 anchors, 0 missing; 15 sources (13 × 200, 2 × EUR-Lex 202 bot challenge) |
| Head and schema | Title, description, canonical, og:image:alt and JSON-LD correct; 13/13 FAQs visible; no duplicate `@id` |
| Rendering | 390 and 1440 px: 0 console errors, no overflow |
| Form | 14/14 PASS (US, UK, PK, invalid inputs), CRM intercepted |
| Lighthouse | Local: mobile 60/61, desktop 86. SEO 100 in all runs; CLS 0 |

## 5. Owner items

1. **Providers:** which AI providers are actually used. The page gives OpenAI, Anthropic and Google terms as the ones recorded in a design.
2. **Practices to confirm:** the page states these as practice:
   - no free-tier APIs for business data
   - provider accounts in the client's name
   - test set and documentation handed over
   - custom code normally assigned and reusable components licensed
3. **Audience and scope:** "roughly 10 to 500 staff" and the four ways to work.
4. **Contracts and data:** whether a DPA is offered, and on whose template.
5. **Evidence:** any real client evidence (with permission) and a named technical reviewer for the page. These are the only route past the trust ceiling.
6. **Legal review:** have a lawyer review the Art 22 and Art 50 wording before sector-specific marketing.
7. **Site-wide fixes** (outside this brief):
   - brand spelling "Clickmasters" in nav, footer, `og:site_name` and mascot alt
   - nav "Consultation" label
   - mobile bar "workflow" wording
   - "Book" with no scheduler
   - no spam protection on the lead form
   - brand-red contrast on dark backgrounds
   - leftover "Looker Studio" in `content/Industries/marketing-agencies.ts`
8. **Recommended links** (other pages' files):
   - a link back from `/services/ai-knowledge-assistants`
   - review the "custom AI assistant" inbound anchor
9. **Deploy and measure:** commit, deploy, request indexing, then compare Search Console impressions for "custom AI development services" and "custom AI development company" after 4 to 6 weeks.

## 6. Remaining issues

- **Page length:** the visible text is somewhat longer than before, even after removing two sections, two cards and the duplicated grid markup.
  - The brief said not to aim for length. The growth comes from the verified material it required (legal duties, all ten OWASP risks, provider terms, ownership by component, evaluation by application type, routing, sources).
  - If a trim is wanted, review the measuring section and the comparison table first for overlap with testing and ways to work.
- **Secondary terms:** "custom AI solutions" and "tool calling" are not used; no place found where either reads naturally.
- **Slug:** the URL lacks "services". It is fixed by design.
- **Mobile performance** of about 60 comes from shared site scripts (TBT), not this page.
- **Lead form:** CRM error responses were not tested.
- **Deployment:** the shared form's international phone change (2a4c12e) is committed but not live.
- **Prices and model names** on the page are dated 17 December 2026 and will go out of date. Review them each quarter.

## 7. Git state

- **Modified:** `content/services/custom-ai-development.ts` (+92 / −126).
- **New, untracked:** `reports/custom-ai-development/` (11 reports).
- **Carried over untouched** from the reporting pass: `reports/ai-reporting-automation/final-audit.md` and `testing-results.md`, still untracked.
- Nothing staged, committed, pushed or deployed by this task.
