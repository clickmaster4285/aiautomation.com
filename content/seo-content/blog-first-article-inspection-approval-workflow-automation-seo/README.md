# /blog/first-article-inspection-approval-workflow-automation: research record

Written 1 Jan 2027. Article: `content/blog/first-article-inspection-approval-workflow-automation.ts`. Images: `public/images/blog/first-article-inspection-approval-workflow-automation/` (banner, workflow, workflow-mobile, all SVG).

## 1. Decision

| Item | Value |
|---|---|
| URL | `/blog/first-article-inspection-approval-workflow-automation` (not in the live sitemap before this work) |
| Title | First Article Inspection Automation Guide \| Clickmasters |
| H1 | First Article Inspection Automation: From Trigger to Approval |
| Category | Business Process Automation |
| Primary keyword | first article inspection |
| Supporting keywords | AS9102 first article inspection, first article inspection report, process, requirements, checklist, software; FAI vs PPAP; FAI approval workflow |
| Audience | US aerospace, defense and precision manufacturers: quality, supplier quality, manufacturing engineering, operations |
| Intent | Informational (meaning, requirements, forms, process), with commercial investigation (software) |
| Angle | The workflow around the report, from trigger to authorized disposition |

## 2. Query evidence (Google US autocomplete, 1 Jan 2027)

Suggestions show that people search a phrase, not how many. Volume, difficulty and CPC were unavailable (Ubersuggest is not signed in), so none is stated.

| Seed | Relevant suggestions | Use |
|---|---|---|
| first article inspection | report, meaning, report template, checklist, as9102, (fai), template excel, requirements | Primary keyword, definition H2, forms H2 |
| first article inspection automation | none | Describes the article, not a demand target |
| first article inspection software | free, report software, ballooning software, as9102 software | Architecture section: when to buy specialist software |
| first article inspection process | flow chart, procedure pdf, fai process | Workflow H2 and diagram |
| when is a first article inspection | required, "should ... be done" | Trigger H3, FAQ |
| as9102 | first article inspection, form, fair, as9102c, form 3, fai requirements | Forms H2, Rev C H3 |
| fai vs | fair, ppap (the rest are medical: FAI is also a hip condition) | Comparison H2. Spell out the full term, because "FAI" alone is ambiguous |

The other candidates in the brief were not queried.

## 3. Competitors

Read through a page reader that summarizes.

| Page | Strong at | Missing |
|---|---|---|
| Quality Magazine 2019 | Ballooning, four-step process | Review, approval, exceptions. Covers Rev B only |
| Quality Magazine 2021 | Planning, calibrated tools | Approval, nonconformance handling, current revision |
| Ideagen | Forms, CMM import, Rev C signatures | Approval roles, exceptions, deviations |
| Capvidia | Model-based definition, automatic characteristics | Approval workflow |
| 1factory | Form fields, FAI vs PPAP, full vs partial | Signers, Rev C |
| Net-Inspect (product) | Submission, field-level review comments | Triggers, release control in other systems |
| Cartograph | Triggers, customer approval | AI limits, internal routing |
| Engineering.com | 3D measurement | The page returned 403. Only search excerpts were seen, so it is not cited |

## 4. Gaps filled

| Gap in the pages above | In the article |
|---|---|
| One list of triggers for everyone | Four sources of a requirement, and two customers with different rules for the same production gap |
| Revision control assumed | Step 4: match the order, not the latest |
| Exceptions are "flagged" | Example result checks and a routing table with an owner and closing rule |
| Part disposition confused with FAI status | Steps 7 to 9 |
| Release not covered | Status table with the effect on production, default on hold |
| Federal first article approval not separated from AS9102 | Step 10 |

## 5. Overlap check

Checked the live blog (118 articles) and searched the repository for first article, AS9102 and PPAP. There were no articles, only one-line mentions in two research files.

| Existing page | Already owns | Treatment here |
|---|---|---|
| manufacturing-nonconformance-capa-automation | Failures, causes, corrective action | Linked for failed characteristics |
| supplier-quality-incident-scar-automation | Supplier defects and SCARs | Linked from scenario D |
| engineering-change-order-management-automation | The change itself. Mentions first-unit inspection in one table row | Linked as a trigger |
| equipment-calibration-management-automation | Gauge status and out-of-tolerance response | Linked for the gauge check |
| manufacturing-production-rescheduling-automation | Schedules | Not linked |

There is no new product launch readiness article on the site, although the brief lists one as a possible link.

## 6. Facts checked on 1 Jan 2027

| Point | How it was checked |
|---|---|
| AS9102C is current, 28 Jun 2023 | SAE Mobilus page. Search excerpts of the IAQG register (May 2026) agree |
| Conditional approval, notice and risk | FAR 52.209-3 on acquisition.gov |
| ITAR technical data includes drawings | 22 CFR 120.33, Cornell LII |
| PPAP purpose | AIAG manual page |
| Quotes on ballooning and first production run | Quality Magazine, 2019 and 2021 |
| CMM import | Ideagen and Net-Inspect product pages |
| **Rev C form changes; two different signers; repeat FAI until no nonconformances; Boeing evaluation; Lockheed Martin RMS two-year rule; ballooned drawings not mandatory (Rev B FAQ)** | **Search excerpts of the official PDFs only.** The PDFs could not be opened as text. Confirm these against the PDFs |

- **AS9102C itself is paywalled and was not read.** The article says so and tells readers to buy it.
- Sources disagree on the name of Form 1 field 20 ("Verified By" or "Reviewed By"). The article follows IAQG and gives no field numbers.
- "Should not be the same individual" is a recommendation in the Lockheed Martin guidebook. Some vendor pages call it mandatory. The article quotes the guidebook.
- Lockheed Martin RMS's general quality document (Procure-2-011) is looser on the two-year gap than its FAI guidelines. The article cites the FAI guidelines.

Our own reasoning, not sourced: status model, routing table, KPI definitions, system ownership table, and every value in the examples.

Left out on purpose: vendor time-saving claims, AS9145 and PPAP submission levels (seen only in secondary sources).

## 7. Links

Services and solutions: business-process-automation, data-and-integration, ai-reporting-automation, solutions/document-automation, and /free-automation-audit. The service and solution pages and all linked posts are in the live sitemaps.

Inbound link opportunity (not made, because the brief says not to change other pages): /blog/engineering-change-order-management-automation, section "9. Verify that the change was implemented".

## 8. Checks

| Check | Result |
|---|---|
| ESLint (article, index, image script) | Pass |
| Title, H1 and meta description length | Within the limits in `types.ts` |
| Production build, type check, page render, SVG render, JSON-LD validation | Not run: the commands were not permitted in the session |
| Share image (og.webp) | Not generated; the site default is used until the image script is run and ogImage is set |
| Length | About 5,000 words with tables and FAQs, above the 2,800 to 3,500 target, because of the number of sections the brief requires |

## 9. Next

1. Have someone with a copy of AS9102C review the forms and Rev C sections.
2. Run the build, and check the page and diagram on desktop and mobile.
3. Add volume and difficulty to section 2 when Ubersuggest is available.
4. Four to six weeks after publishing, compare Search Console queries with section 2.
