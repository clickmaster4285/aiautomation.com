# Production audit fixes: clickmastersaiautomation.com (19 Dec 2026)

Source: `ranking-audit-2026-12-16.xlsx` (Tickets and Checks sheets). Every item was checked live before any change. Server items and git work were skipped on instruction ("ignore server and git ones"). One commit (AIA-02, `5a00dbf`) was made before that instruction; it is local and not pushed. Nothing is deployed. Questions for the owner: `OWNER-DECISIONS.md`.

Scratch scripts are in the session scratchpad (`aiacheck.mjs`, `pf05.mjs`, `pf06*.mjs`, `s14.mjs`, `g7.mjs`, `cdp-form.mjs`). "Local" means `next start -p 3456` on a fresh build.

| ID | Audit claim | Live check command | Actual result | Action taken | Re-check result | Status |
|---|---|---|---|---|---|---|
| PF-01 | www host fails TLS | `curl -svI https://www.clickmastersaiautomation.com/` | `SEC_E_WRONG_PRINCIPAL`; cert covers apex only (expires 11 Mar 2027); `http://www` 301 → broken `https://www` | None (server item, skipped). Config ready in `deploy/nginx/` | n/a | OWNER-DECISION (Q1) |
| PF-02 | Organization schema lacks sameAs/address/contact | `aiacheck.mjs` (parses homepage JSON-LD) | name, founder Amjad Khan, parentOrganization clickmasters.pk, contactPoint with 3 phones + email matching footer; no own sameAs/address, by earlier owner decision | None | same | OWNER-DECISION (Q3) |
| PF-03 | Pages over 300 KB | `sfcrawl.mjs` + `sizes.mjs` over 171 indexable URLs | 44 of 171 over 300 KB; 4 over 400 KB; RSC payload 218–236 KB per page | None: owner forbids content cuts | same | OWNER-DECISION (Q10) |
| AIA-01 | AI-agents hub lacks answer/table/FAQ; no homepage link | `aiacheck.mjs` | 57-word answer under H1, table, "How to Choose" and "Cost" H2s, 8 FAQ pairs; homepage links "AI agents for business"; agent-dev has all 3 variant H2s | None | same | PASS (author: OWNER-DECISION Q6) |
| AIA-02 | Homepage lacks "ai automation agency services" / "ai automation services for businesses" | `aiacheck.mjs` (H2 + first 100 words) | Second phrase missing | Hero sentence in `content/services/homepage.ts` now reads "…providing AI automation services for businesses…"; commit `5a00dbf` | Both phrases present; cdp: no overflow, no console errors | FIXED (committed, not pushed) |
| AIA-03 | RPA page plural H1, no direct answer, no RPA/BPA FAQ | `aiacheck.mjs` | Singular H1, 58-word direct answer, FAQ "difference between RPA, BPA and workflow automation" present, 287 KB | None | same | ALREADY FIXED |
| AIA-04 | Slow responses, TTI | `curl -w` timings on 20 pages; Lighthouse JSON (mobile, 19 Dec 05:19 UTC) | Median total 1.24 s, network-dominated (robots.txt 0.73 s); TTI 4.1 s home, 4.4–4.5 s agent-dev (target ≤ 7 s); pages are cache HITs | None | same | PASS (TTI); CDN/HTTP2 OWNER-DECISION (Q2) |
| AIA-05 | No pricing section/FAQ | `aiacheck.mjs` | H2 "AI Automation Agency Pricing: What Does It Cost?" + homepage FAQ "How much do AI automation services cost?" present; no ranges by owner decision | None | same | ALREADY FIXED (ranges: answered, no) |
| PF-04 | Long titles/H1s/descriptions | `sfcrawl.mjs` over 171 URLs | 0 titles > 60, 0 H1 > 70, 0 descriptions > 155 | None | same | ALREADY FIXED |
| PF-05 | Article bylines "automation team", no Person author | `pf05.mjs` over 48 article-like pages | 47 have Person author Amjad Khan (image + URL); 0 team bylines; case study author = Organization; no LinkedIn sameAs | None | same | PASS (Q4, Q5 OWNER-DECISION) |
| PF-06 | Unlabelled outcome figures / unsupported claims | `pf06.mjs`, `pf06b.mjs`, `pf06local.mjs` | 51 pages carry illustrative labels; case-study dashboard mock-ups showed precise figures (248 calls, 73 bookings, "$150K") | Removed both mock-up images from the case study; timeline image now optional; og/card image → recompressed `steps.jpeg` (132 → 68 KB) | Local: case study 200, 0 `dashboard.jpeg` refs, og:image + schema image = steps.jpeg; no overflow/console errors | FIXED (local, uncommitted); Q7–Q9 OWNER-DECISION |
| G3 | Organization sameAs + PostalAddress | Same as PF-02 | Same as PF-02 | None | same | OWNER-DECISION (Q3) |
| G4 | About names real people and location | `curl -s /about` | Names Amjad Khan, Pakistan base; homepage "USA, the UK and Pakistan" | None | same | PASS |
| G5 | Third-party corroboration | Off-site (search results, profiles) | No change possible in repo | None | n/a | OWNER-DECISION (Q13) |
| G7 | Facts consistent across site | `g7.mjs` (all 171 sitemap URLs) | Phones `+1 325 202 4074`, `+44 7988 576086`, `+92 332 5394285`: one format each, on every page; only counter "1,000+ projects delivered" (owner-confirmed) | None | same | PASS |
| C4 | Measurement installed | `curl gtm.js?id=GTM-5KDWQXP7` | GTM live; contains GA4 config G-4YTCQ78SGH (`__googtag`) and Clarity; **no GA4 Event tag** | None in code (dataLayer events already exist) | same | PASS (install); events OWNER-DECISION (Q12) |
| AIA-06 | Homepage has no form; conversion not tracked as GA4 event | `curl -s / \| grep -c '<form'` | 0 forms | Added the existing lead form (`ProductLeadForm`, same CRM endpoint) to the homepage final CTA block, with `form_location: homepage` on `generate_lead`. Files: `app/(landing)/page.tsx`, `components/landingPage/CTA.tsx` (optional `leadForm` slot), `components/products/ProductLeadForm.tsx` (optional `formLocation` prop, default `product`) | Local: 1 `<form>` with name/email/phone/message; cdp at 1440/820/390: no overflow, no console errors. "Done when" (GA4 event) needs the GTM tag | FIXED (form, local, uncommitted); GA4 event OWNER-DECISION (Q12) |
| AIA-07 | 3 external links fail | `curl -L -A "<Chrome UA>" -w '%{http_code}'` on each | legislation.gov.uk reg 19: 200; ellucian ethos PDF: 200 (application/pdf); europa.eu accessibility: 200 | None (crawler-side failures: rate limit / bot blocking) | same | ALREADY FIXED (links open) |
| PF-07 | Unlinked pages left live | `curl -D -` on sampled `/solutions/*/for-*` + sitemap grep | 200 `noindex, follow`, not in sitemap, not linked; `with-*` sample is 308 | None: noindex is deliberate until rewrite | same | OWNER-DECISION (Q11) |
| S11 | ≥ 10 ranking keywords (Ubersuggest) | Ubersuggest connector | Connector needs authorization; not re-measured (16 Dec: 3 keywords) | None | n/a | OWNER-DECISION (Q13) |
| S13 | Named authors with credentials | `g7.mjs` byline scan + `pf05.mjs` | 0 "By the Clickmasters automation team" bylines; Amjad Khan named on 47 of 48 articles; credentials/profile URL missing | None | same | PASS (credentials: Q4) |
| S14 | ≥ 50% of curated keywords on target page | `s14.mjs` (33 Keyword-map rows, exact phrase in title/H1/body) | 19 of 33 present (58%); 16 Dec was 9 of 33. Missing ones are mostly ungrammatical variants ("what is a ai automation agency") | None | same | PASS |

## Not done, by instruction

- No server changes (PF-01, AIA-04 CDN/HTTP2).
- No commits after `5a00dbf`. PF-06 and AIA-06 changes are in the working tree, uncommitted.
- Nothing pushed or deployed. The PF-06 and AIA-06 fixes go live only after commit and deploy.
