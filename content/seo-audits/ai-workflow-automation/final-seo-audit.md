# Final SEO audit: /services/ai-workflow-automation

**Date:** 17 December 2026
**Measured on:** the production build (`.next/server/app/services/ai-workflow-automation.html`).

## Scripted on-page score: 97/100 (before: 92/100)

The score uses the site's 27-check rubric (`seo-content/product-parents-seo-scores-2026-12-09.md`).

**The 3 points still lost:** the URL slug does not contain "services". The brief requires this route to stay, so this check cannot pass.

**About the "before" score:** the script printed 87, but 5 of those points were a false duplicate. It compared the live copy of this page with the rebuilt copy of the same page. The comparable figure is 92.

| Check | Before | After |
|---|---|---|
| Secondary keyword coverage | 5/13 (fail) | 11/13 (pass) |
| Unique internal links in body | 37 | 48 |
| Primary keyword density | 0.49% (7 uses) | 0.35% (6 uses) |
| Readability (Flesch) | 58.2 | 56.3 |
| Visible words (tables counted once) | 5,772 | 6,901 |
| Copy overlap: /solutions/ai-workflow-automation | 3.7% | 2.3% |
| Copy overlap: /services/business-process-automation | 8.2% | 5.0% |
| Copy overlap: /services/ai-automation | 7.9% | 4.4% |
| Title, meta and H1 unique across 375 built pages | Pass | Pass |

## Scores by area

These scores are judgement scores, based only on the checks above, the source review and the screenshots taken.

| Area | Score | Basis |
|---|---|---|
| Content quality | 8/10 | Repetition removed; examples now give trigger, systems, AI role, approval and outcome; industry rows name the real bottleneck. The page is long (~6,400 words) |
| On-page SEO | 9.7/10 | Scripted 97/100 |
| Search intent | 9/10 | "AI workflow automation services" returns mostly agency pages. The page leads with what we build, how, what it costs and how to start, and leaves examples, ROI method and software intent to the pages that own them |
| Trust and expertise | 6/10 | Strong method and sourced technical facts. Company facts are owner-confirmed. No third-party proof (case study, testimonial, rating, partner listing), which all 8 competitors show |
| Conversion | 7.5/10 | Audit format and contents now stated in 3 places, consistent with the audit page. Hero form unchanged. No proof near the CTA |
| Technical SEO | 8/10 | Indexable, canonical, valid schema matching visible content, responsive lazy images, CLS 0, Lighthouse SEO 100. Mobile performance 60–62, LCP about 5 s and TBT about 900 ms, mostly site-wide JavaScript |

## Keyword coverage

| Keyword | Where it is used |
|---|---|
| AI workflow automation services (primary) | Title, meta, H1, 3 H2s, hero, FAQ |
| AI workflow automation agency | H2 of the "Why choose" section |
| AI workflow automation company | At a Glance, once |
| Business workflow automation services | Integration section, once |
| AI workflow integration | Integration H2 and body |
| Workflow automation consulting | Ways to Work, advisory row |
| CRM workflow automation | Anchor to /solutions/crm-automation |
| Automated invoice processing | Example row, linked to /solutions/invoice-automation |
| AI email automation | Follow-ups row, linked to the email automation product |
| Human-in-the-loop | At a Glance, once |
| Workflow automation solutions, custom workflow automation | Not targeted. The search results show software and help-doc intent; mentioned in natural wording only |
| Document processing automation, business process automation solutions | Not used as exact phrases. Owned by /solutions/document-automation and /services/business-process-automation, which the page links to |

## Remaining issues

### Needs the owner

1. **Third-party proof:** there is no real, permissioned case study, rating or testimonial. This is the largest trust gap against competitors. The case study at /case-studies/ai-receptionist-lead-response-automation stays unlinked while `signOff.caseStudyReady` is false.
2. **App list:** confirm the team builds with the apps named as examples (Gmail, Outlook, Google Workspace, SharePoint, Slack, Teams, QuickBooks Online, Xero, Shopify, Zendesk, Freshdesk, HubSpot, GoHighLevel). The page says they are examples, not partnerships.
3. **Not added until confirmed:**
   - Salesforce and Power Automate
   - NDA
   - Handover training
   - Partner status
   - Running-cost estimate before a build
   - Any timeline range
4. **Company-facts line:** "founded in 2022, with 1,000+ projects delivered across the company" now appears in the "Why choose" table subheading. It uses the owner-confirmed wording from `lib/company-facts.ts` and should be checked once in context.

### Site-wide (not changed here; each change would affect every page)

5. **Brand colour contrast:** brand red #ee343b on small text is 4.04:1, below the WCAG AA 4.5:1 minimum. This is a brand decision.
6. **Navbar chevrons:** the menu toggle buttons are 16×24 px, below the 24×24 px minimum target size. This fails the desktop accessibility check.
7. **Mobile performance:** TBT of about 900 ms and LCP of about 5 s come mostly from site-wide JavaScript. The pillar template also sends the page copy in an inline data payload (about half of the 509 KB HTML). Making more of the pillar template server-only would help every service page.
8. **Tablet tables:** at 768–1023 px, the 4-column tables are cramped because `PillarTable` switches to table layout from 768 px. Switching at 1024 px would fix it for all pages.
9. **Analytics cookies:** Microsoft Clarity sets third-party cookies, which lowers the best-practices score. This is a tracking decision.

### Data not available in this session

10. **No search volumes:** there is no GSC export or keyword tool, so this report has no search volumes or rankings. After deployment, re-check GSC for "ai workflow automation services" and see which URL Google shows for "ai workflow automation".
11. **No field data:** the PageSpeed Insights quota was exhausted, so no field Core Web Vitals were collected.

## Recommendations

1. Publish one real client outcome with permission. It would do more for this page than any further copy change.
2. Answer the owner questions above, then add the confirmed items (NDA line, training, partner listings).
3. After deployment, request indexing in GSC and compare impressions for the primary and secondary terms after 4–6 weeks.
4. Re-check the dated platform facts (Zapier, Make, n8n, OWASP) in January 2027.
5. Decide whether to delete the unused `failure-modes` diagram files.
