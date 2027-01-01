# /blog/disaster-recovery-exercise-coordination-automation: research record

Written 1 Jan 2027. Article: `content/blog/disaster-recovery-exercise-coordination-automation.ts`. Images: `public/images/blog/disaster-recovery-exercise-coordination-automation/` (banner, workflow, workflow-mobile, all SVG).

## 1. Decision

| Item | Value |
|---|---|
| URL | `/blog/disaster-recovery-exercise-coordination-automation` (not in the live sitemap before this work) |
| Title | Disaster Recovery Exercise Automation Guide \| Clickmasters |
| H1 | Disaster Recovery Exercise Automation: From Schedule to Verified Fixes |
| Category | Business Process Automation |
| Primary keyword | disaster recovery exercise |
| Supporting keywords | disaster recovery testing, tabletop exercise, exercise types, exercise scenarios, testing checklist, test report, RTO and RPO testing, business continuity exercise |
| Audience | US CTOs, CIOs, IT directors, continuity and recovery coordinators |
| Intent | Informational (types, checklist, frequency, report), with some commercial investigation (software) |
| Angle | Running the exercise as a managed process, up to verified fixes |

The working title ended in "Verified Readiness". It was changed because the brief also says a workflow must not declare an organization ready.

## 2. Query evidence (Google US autocomplete, 1 Jan 2027)

Suggestions show that people search a phrase, not how many. Volume, difficulty and CPC were unavailable (Ubersuggest is not signed in), so none is stated.

| Seed | Relevant suggestions | Use |
|---|---|---|
| disaster recovery exercise | scenarios, template, report, types, plan | Primary keyword, types table, scenarios H2, stage 12 |
| disaster recovery exercise automation | none | Describes the article, not a demand target |
| disaster recovery testing | methods, checklist, meaning, template, best practices, plan | Checklist H3, types table |
| disaster recovery testing automation | testing tools, types of, methods | Supporting |
| disaster recovery test | example, report, report template, types, plan | Worked timeline, finding record |
| disaster recovery tabletop exercise | template, examples | Types table, FAQ |
| how often should disaster recovery | "...plans be tested", "...plan be updated" | Frequency H2, FAQ |
| disaster recovery drill | report, plan, test | Natural use only |
| business continuity exercise | examples, scenarios, template, report, plan | Secondary |

The other candidates in the brief were not queried.

## 3. Search intent

The results seen were mainly vendor and consultancy guides to test types, checklists and frequency, plus product pages for exercise software. Order of results is not claimed, because they came from a US web search tool.

## 4. Competitors read

Read through a page reader that summarizes.

| Page | Strong at | Missing |
|---|---|---|
| Cutover, DR audit checklist | Plan tests vs recovery tests, evidence, approval gates | How findings are verified and overdue ones escalated |
| Flamingo, DR testing | Pass criteria, limits of automated checks, owner and retest per fix | Communication, complex dependencies, scheduling of people |
| Toolkit Cafe, testing checklist | 12-month calendar, gap register | Evidence; unsourced cost figures |
| Veeam, SMB playbook | Evidence fields, failback, failure triage | Program owner, closing findings |
| Resilience Hub (product) | FEMA-style reports, injects, action tracking | How closure and escalation work |

## 5. Gaps filled

| Gap in the pages above | In the article |
|---|---|
| Findings are "tracked", rarely verified | Stages 10 and 11: example record, separate reviewer, when a retest is required |
| Prerequisites are a list | Go or no-go table with what happens when each is missing |
| Status and proof are mixed | "Unproven" status |
| RTO is treated as server recovery | Worked timeline: servers up in time, service late |
| Little on safety of the automation itself | Controls by exercise type, drill vs recovery mode |
| KPIs without limits | Twelve KPIs with what each cannot prove |

## 6. Facts checked on 1 Jan 2027

| Point | How it was checked |
|---|---|
| CP-4 text, frequency set by the organization | CSF Tools copy of SP 800-53 Rev. 5 |
| Tabletop, RTO, RPO definitions | NIST glossary |
| Related plans | Canadian Centre for Cyber Security, CP-04(01) |
| Michigan exercise findings | USENIX article, March 2025 |
| Facebook outage quotes | Meta Engineering post, October 2021 |
| HIPAA wording | 45 CFR 164.308(a)(7)(ii)(D), Cornell LII |
| Drill or recovery mode, instances not cleaned up | AWS DRS docs |
| Test failover and isolated network | Microsoft Learn, updated 29 Nov 2026 |
| Calendar availability APIs | Microsoft Graph and Google Calendar docs |
| **CISA Volume 6** quotes and frequency; **FEMA** tracking quote; **SP 800-34** and **SP 800-84** frequency | **Search excerpts of the official PDFs only,** searched again in the audit. The PDFs could not be opened as text in either session. Confirm these against the PDFs |

Audit, 1 Jan 2027:

- Removed "CISA uses once a year as a default". No excerpt supports it: the yearly minimum seen is for plan reviews, and yearly testing appears only in a sample policy. Section V, Step 2 of the guide was not visible.
- SP 800-34 also contains yearly wording, apparently in its sample templates. The article follows the main text, which says "organization-defined frequency".
- HIPAA testing is now described as addressable, and the USENIX "too obvious to list" point follows the source more closely.
- Fixed in the article: sign-in finding wording, who receives overdue actions, no override of the safety check, and drill permissions that could also start a real recovery.

Our own reasoning, not sourced: the go or no-go rules, when to require a retest, the KPI definitions, the controls by exercise type, and every value in the examples.

Left out on purpose: outage cost figures, failure-rate statistics, DORA and FFIEC (seen only in secondary sources), and the AWS Well-Architected page on testing recovery (the current URL returned 404 and the older copy is marked historical).

## 7. Overlap check

Checked the live blog (118 articles listed) and searched the repository for disaster recovery, tabletop, business continuity, failover and restore verification.

| Existing page | Already owns | Treatment here |
|---|---|---|
| automated-backup-failure-management | Backup jobs, restore tests, RTO and RPO for backups. States that it is not a disaster recovery plan | Nearest neighbor. Boundary explained, linked |
| it-service-request-fulfillment-automation | Requests and access | Linked from stage 6 |
| production-deployment-readiness-automation | Release gates | Linked |
| cloud-security-misconfiguration-remediation-automation | Security findings | Different subject |
| phishing-report-investigation-response-automation | Security incident response | Different subject |
| ai-automation-monitoring | Health of automations | Linked |
| vendor-risk-monitoring-automation | Supplier risk | Linked |

## 8. Links

Services: business-process-automation, ai-workflow-automation, data-and-integration, ai-agents-and-assistants, ai-reporting-automation, and /free-automation-audit. All the services are in the live services sitemap. Of the linked posts, automated-backup-failure-management was not yet in the live blog sitemap. It is in this repository, so publish it before or with this article.

Inbound link opportunity (not made, because the brief says not to change other pages): /blog/automated-backup-failure-management, section "What a passed restore test does not prove".

## 9. Checks

| Check | Result |
|---|---|
| ESLint (article, index, image script) | Pass |
| Title, H1 and meta description length | 58, 70 and about 149 characters, within the limits in `types.ts` |
| Production build, type check, page render, SVG render, JSON-LD validation | Not run: the commands were not permitted in the session |
| Share image (og.webp) | Not generated; the site default is used until the image script is run and ogImage is set |
| Length | About 5,300 words with tables and FAQs, above the 2,800 to 3,500 target, because of the number of sections the brief requires |

## 10. Next

1. Confirm the four PDF-based points in section 6.
2. Run the build and check the page and diagram on desktop and mobile.
3. Add volume and difficulty to section 2 when Ubersuggest is available.
4. Four to six weeks after publishing, compare Search Console queries with section 2.
