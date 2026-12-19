# Owner decisions: production audit (ranking-audit-2026-12-16.xlsx)

Checked on 19 Dec 2026 against https://clickmastersaiautomation.com. Full results table: `reports/production-audit-fixes-2026-12-19.md`.

**19 Dec 2026, owner instruction:** "skip server and git … it's up to you, pick anything and put everywhere and save it so I know."
So server and git items are skipped. Every other question below has been **decided** and, where code could do it, **applied sitewide**. Anything that would mean inventing a fact (a profile URL, an address, a LinkedIn link, a review) was decided as "keep as is", because publishing made-up facts is worse than leaving them out.

Nothing is committed, pushed or deployed. The changes are in the working tree.

## Decision summary

| # | Item | Decision | Done in code? |
|---|---|---|---|
| 1 | PF-01 www certificate | Skipped (server) | No |
| 2 | AIA-04 CDN / HTTP/2 | Skipped (server) | No |
| 3 | PF-02 / G3 own sameAs + address | Keep as is: no own profiles, no street address | Nothing to change |
| 4 | PF-05 Amjad Khan LinkedIn | None added: no URL was given; will not invent one | Nothing to change |
| 5 | PF-05 case-study author | **Amjad Khan**, same as the blog posts | **Yes** |
| 6 | AIA-01 byline on product hub | No bylines on service/product/solution pages | Nothing to change |
| 7 | PF-06 counter source | **Link "1,000+ projects delivered" to clickmasters.pk** in the footer of every page | **Yes** |
| 8 | PF-06 evidence badges | Keep the existing written labels ("Illustrative example, not a client case") | Nothing to change |
| 9 | PF-06 unused mock-up images | **Delete both** | **Yes** |
| 10 | PF-03 pages over 300 KB | Accept: no content cuts, no risky rendering rewrite | Nothing to change |
| 11 | PF-07 noindex pages | Keep noindex until each page is rewritten; no 410s | Nothing to change |
| 12 | C4 / AIA-06 GA4 event tag | Skipped on instruction ("leave that as well") | No |
| 13 | G5 / S11 off-site | Off-site work; Ubersuggest connector needs authorizing | No |

## Details

### Server and hosting (skipped on instruction)

1. **PF-01, www certificate.** `https://www.clickmastersaiautomation.com/` fails TLS because the certificate covers only the apex domain. A ready nginx config is in `deploy/nginx/`. It needs root SSH. **Skipped.**
2. **AIA-04, CDN and HTTP/2.** Pages already come from the Next.js cache. The remaining delay is network. **Skipped.**

### Entity and schema

3. **PF-02 / G3, sameAs and address.** **Decision: keep as is.** The AI site has no profiles of its own, and no street address is published. The parent organization (clickmasters.pk) carries the profiles and the address in the schema. Adding profiles that do not exist would be fabricated. The audit check G3 will keep failing until real profiles exist. If you create them later, add the URLs to `lib/company-facts.ts`.
4. **PF-05, author LinkedIn.** **Decision: none added.** No URL was given, and a guessed URL could point to someone else. If you send the real URL, add it to `COMPANY_FACTS.founder.sameAs` in `lib/company-facts.ts`. It then appears on every article and the case study at once.
5. **PF-05, case-study author.** **Decision: Amjad Khan, Founder and CEO.** Applied in `app/case-studies/[slug]/page.tsx`:
   - The Article schema author is now the founder Person node, the same `@id` the blog posts use.
   - The hero shows a visible byline, "By Amjad Khan, Founder and CEO · Published …", linked to `/about#founder`.
6. **AIA-01, product hub byline.** **Decision: no bylines on commercial pages.** A byline on a service or product page would claim that a named person wrote or reviewed it, which we cannot confirm page by page. Authors stay on articles and the case study.

### Evidence and claims

7. **PF-06, counter source.** **Decision: link the counter to the parent agency's site, where the figure comes from.** Applied in `components/landingPage/Footer.tsx`, so it appears on every page. The footer now reads: "Founded in 2022. [1,000+ projects delivered](https://clickmasters.pk/) across Clickmasters." "Across Clickmasters" makes it clear that the figure is company-wide.
8. **PF-06, evidence badges.** **Decision: keep the existing written labels.** Every worked example already carries text such as "Illustrative example, not a client case". A separate badge system would add a template change with no extra honesty.
9. **PF-06, unused mock-up images.** **Decision: deleted.** `public/case-study/dashboard.jpeg` and `public/case-study/ai-reception.jpeg` showed invented-looking figures and were referenced nowhere. Both now return 404. Backups are in the session scratchpad `img-backup/` folder.

### Page weight

10. **PF-03, pages over 300 KB.** **Decision: accept.** 44 of 171 pages stay over the 300 KB target. Meeting it would mean cutting content, which you have ruled out, or a rendering rewrite with its own SEO risk. Revisit only if Core Web Vitals in Search Console show a real problem.

### Retired pages

11. **PF-07, noindex pages.** **Decision: (a) keep them noindex until each one is rewritten.** No 410s. They are unlinked, not in the sitemap and marked `noindex, follow`. Re-index each page only after its rewrite (see `lib/solution-indexing.ts`).

### Analytics (skipped on instruction)

12. **C4 / AIA-06, GA4 events in GTM.** **Skipped:** the owner said to leave this one too. Kept here for reference. The site already sends `generate_lead` (all forms, including the new homepage form with `form_location: homepage`) and `audit_cta_click`. Container GTM-5KDWQXP7 has no GA4 Event tag, so GA4 never receives them. This is done in the GTM web interface, not in code. Steps:
    1. Add a GA4 Event tag per event, with a Custom Event trigger of the same name.
    2. Publish the container.
    3. Submit one test form and confirm the event appears in GA4 Realtime.

### Off-site

13. **G5 / S11, third-party mentions and rankings.** These depend on other sites, not on this repo. To re-measure S11, first authorize the Ubersuggest connector in your claude.ai connector settings.

### Already answered earlier (recorded, not re-asked)

- **AIA-05, price ranges:** no. The site stays quote-based.
- **Founded 2022 and "1,000+ projects delivered":** confirmed.
