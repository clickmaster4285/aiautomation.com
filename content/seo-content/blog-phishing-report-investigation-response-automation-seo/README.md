# /blog/phishing-report-investigation-response-automation: research record

Written 1 Jan 2027. Article: `content/blog/phishing-report-investigation-response-automation.ts`. Images: `public/images/blog/phishing-report-investigation-response-automation/` (banner and workflow, both SVG).

## 1. Decision

| Item | Value |
|---|---|
| URL | `/blog/phishing-report-investigation-response-automation` (404 on the live site before this work) |
| Title | Phishing Report Automation: Triage & Response \| Clickmasters |
| H1 | Phishing Report Automation: Employee Report to Verified Response |
| Category | AI Workflow Automation |
| Primary keyword | phishing report automation |
| Strongest supporting keywords | phishing incident response playbook, phishing email triage |
| Audience | US IT managers, security teams, business owners |
| Intent | Informational (process, playbook, template), with commercial investigation (automation) |
| Angle | The work after the report button: one case per campaign, what people did, and proof that containment worked |

The proposed title is 82 characters. The site's H1 limit is 70, so it was shortened.

## 2. Query evidence (Google US autocomplete, 1 Jan 2027)

Full output: `autocomplete-2027-01-01.tsv` (22 seeds). Suggestions show that people search a phrase, not how many. Volume, difficulty and CPC were unavailable (Ubersuggest is not signed in), so none is stated.

| Finding | Use |
|---|---|
| "phishing automation" and "automated phishing" return nothing | The primary keyword names the subject exactly, but demand is not proven |
| "phishing incident response playbook", "phishing playbook template" and "...checklist" repeat across seeds | Playbook H2 |
| "phishing incident report template" | H3 with a completed example |
| "phishing email triage", "phishing triage agent" (many variants) | Manual triage H2, AI section, platform table |
| "what happens when you report phishing" | First H2 and FAQ. Many of these searchers are consumers |
| "phishing workflow diagram", "phishing playbook flowchart" | Workflow figure |
| "what to do if employee clicked on phishing link" | Own H2 |
| "user reported phishing" with Microsoft, Google Workspace, ServiceNow | Integration H2 |
| "phishing email investigation steps" | Workflow stages and playbook |
| "average phishing report rate" | Not targeted. Only secondhand figures were found |
| "report phishing button not showing in outlook" | Product support. Not targeted |

## 3. Keyword map

| Keyword | Intent | Ranking pages seen | Section | Priority |
|---|---|---|---|---|
| phishing report automation; employee-reported phishing automation | Commercial | Adaptive Security, Abnormal AI, Hoxhunt, Doppel, Material | Title, H1, definition H2, steps H2 | High |
| automated phishing email triage; phishing email triage process | Mixed | Torq, Tines, Abnormal AI, Sublime, Microsoft | Title, H2, FAQ | High |
| phishing incident response playbook; phishing incident response workflow | Informational, ready to use | Microsoft, NHIMG, CheckFlow, GitHub | Playbook H2 | High |
| what happens after an employee reports a phishing email | Informational | CISO Inc, Adaptive Security, CyberSierra | First H2, FAQ | High |
| what to do if an employee clicked | Informational | NetTech, Saint Secured, Netcosa | H2, FAQ | High |
| phishing incident report template | Informational, ready to use | Threatcop, MailScope, NHIMG | H3 | Medium |
| identify duplicate phishing reports; phishing campaign detection | Informational | Hoxhunt, NHIMG, research papers | Stages 1 to 3, stage 9, FAQs | Medium |
| verify phishing email remediation | Informational | Few direct answers | Own H2, FAQ | Medium |
| phishing alert enrichment; security operations automation | Informational | Tines and other vendors | Stages 4 to 7 | Low |

Ranking pages come from a US web search tool, so their order is not claimed.

## 4. Competitors read

Read through a page reader that summarizes, on 1 Jan 2027. Word counts are estimates.

| Page | Words | Strong at | Missing |
|---|---|---|---|
| NHIMG, triage guide | 3,000 | The closest competitor: evidence format, clustering, feedback | How to confirm a purge, approval roles, platforms other than Microsoft |
| Adaptive Security, email triage | 7,000 or more | Widest coverage, five categories, click investigation | How to confirm a purge, links to its statistics |
| Tines, response workflow | 2,500 | Response tiers by exposure, approval | Duplicate method, verification, privacy |
| Abnormal AI, user-reported phishing | 3,000 | Consolidating channels, feedback | Enrichment, click method, approval |
| AegisAI, automate triage | 1,500 | Microsoft settings, 50-remediation limit | Enrichment, click investigation |
| Hoxhunt, response automation | 4,000 | Grouping, feedback | Click investigation. Its accuracy figures are its own |
| SOC Authority, runbook | 1,000 | Click and sign-in checks | Duplicates, approval, KPIs |
| Zoevin, small business | 1,400 to 1,600 | Careful about click data and uncertain matches | Matching method, templates |
| MailScope, triage template | 550 | Technical fields | User interaction, scope, approval, verification |
| Tines, incident management and SOC best practices | Not estimated | General operations | Phishing is only an example |

Seen only as search excerpts, so nothing in the article relies on them: Torq, Material, Doppel, Sublime, CheckFlow, Threatcop, CyberReplay.

## 5. Gaps filled

| Gap in the pages above | In the article |
|---|---|
| Purge is treated as done once requested | Own H2: a "Completed" job with three copies still at risk, and weak vs better evidence for six actions |
| Duplicate matching is named, not explained | Four match levels, and when not to link |
| A click is treated as one event | Seven levels of interaction, each with a first response |
| Limits of click data are rarely stated | QR codes, personal devices and scanner clicks |
| Reports that never arrive are not mentioned | Outlook shared mailbox behavior |
| Public sandbox use is recommended without a warning | VirusTotal's own sharing terms, hash lookup first |
| AI verdicts are discussed by accuracy only | The attacker writes the input; sample the cases marked safe |
| Templates have no completed record | 15-field example with approval and verification |
| Blocking is shown as free of risk | Blocking a domain also stops outgoing mail, and blocks expire |
| Inconclusive cases are ignored | Scenario 3 closes as "likely malicious, not confirmed" |

## 6. Facts checked on 1 Jan 2027

Every source is listed at the end of the article file with its URL. The ones most likely to change:

| Point | Source |
|---|---|
| Report from a shared mailbox without Send As is not sent | Microsoft Learn, updated 5 Dec 2026. Applies to the versions marked with an asterisk there, so the article says "several versions" |
| Third-party tools must attach .EML or .MSG; forwarding strips headers | Microsoft Learn, updated 8 Dec 2026 |
| Reports from several users join one incident | Microsoft SecOps guide, updated 5 Dec 2026 |
| Automated investigation needs Plan 2; approval queue; auto-remediation of malicious clusters | Microsoft Learn, updated 5 Dec 2026 |
| Triage agent requirements, and alert tuning | Microsoft Learn, updated 19 Dec 2026 |
| "Completed" can include failures; on-premises and external not actionable | Microsoft Learn, updated 5 Dec 2026 |
| Block entries expire after 30 days by default, and also stop outgoing mail to the domain | Microsoft Learn, updated 5 Dec 2026 |
| Access token 1 hour by default; application sessions | Microsoft Entra, updated 19 Jun 2026 |
| Gmail alerts up to 4 hours; spike alert | Google Workspace Help |
| Reviewer for more than 300 items; expires after 72 hours | Google Workspace Help |
| Study: 10% of reports within 5 minutes; 7,191 real reports, 3,531 harmless, 2,371 spam or newsletters; feedback effect | arXiv 2112.07498, read in the HTML copy on ar5iv. The remaining 1,289 are not broken down in the paper, so the article does not call them malicious |

Left out on purpose: vendor accuracy and time-saving figures, reporting-rate benchmarks (no primary source confirmed), and the Microsoft study on its own agent (arXiv 2511.13860; sample size not seen).

Limits of this pass: the NIST SP 800-61 Rev. 3 and CISA phishing guide PDFs could not be opened here. The article cites the NIST landing page and CSF 2.0 outcome text from CSF Tools, and does not quote the PDFs.

## 7. Overlap check

Searched the live blog and the repository for phishing, suspicious email, security operations, SOAR, incident response and threat intelligence. No article covers reported phishing.

| Existing page | Already owns | Treatment here |
|---|---|---|
| support-ticket-triage-automation | Customer tickets. Phishing is one row in a table | Linked, and the difference explained |
| ai-security-questionnaire-automation | Answering customer questionnaires | Related link |
| cloud-security-misconfiguration-remediation-automation | Cloud findings | Related link |
| vendor-risk-monitoring-automation | Breaches at suppliers | Linked |
| vendor-bank-account-change-verification-automation | Payment-detail changes | Linked from scenario 2 |
| user-access-review-automation | Permission reviews | Linked |
| ai-automation-monitoring, ai-agent-evaluation-checklist | Monitoring and testing automations | Linked |
| customer-service-qa-automation | Scoring support conversations | Different subject |
| shared-inbox-automation | Business email ownership | Different subject, one line on phishing |

## 8. Links

Services: ai-workflow-automation, ai-agents-and-assistants, data-and-integration, business-process-automation, ai-reporting-automation, and /free-automation-audit. All the services are in the live services sitemap. Left out because it does not support a passage: ai-automation.

Inbound link opportunities (not made, because the brief says not to change unrelated pages):

| Page | Where |
|---|---|
| /blog/support-ticket-triage-automation | The "Security report" row |
| /blog/shared-inbox-automation | The line on attachments and phishing |
| /blog/vendor-bank-account-change-verification-automation | The incident response line |

## 9. Checks

| Check | Result |
|---|---|
| ESLint (article, index, image script) | Pass |
| Title, H1 and meta description length | Within the limits in `types.ts` |
| Internal links | Posts exist in the repository; services are in the live sitemap |
| `tsc`, `next build`, local render, mobile render, SVG render | Not run: the commands were not permitted in the session |
| Share image (og.webp) | Not generated; the site default is used until the image script is run and ogImage is set |
| Length | Well above the 2,500 to 3,500 word target. The brief asks for six details on each of 14 stages, three scenarios, 13 KPIs and ten FAQs |

### Audit, 1 Jan 2027

All 26 cited sources were reopened and compared with the article (the study in its ar5iv copy). Corrected:

| Found | Fix |
|---|---|
| Scenario 2 blocked a lookalike reply-to domain as if that stopped the emails. Microsoft's block list checks the From address | Explained what the block does (stops replies) and does not do |
| Automated investigation also resolves alerts with no threat found, and approves its own actions on malicious clusters | Platform table |
| Phishing Triage Agent is now the same agent as the Security Alert Triage Agent | Platform table |
| Microsoft prefers disabling a compromised account over a password reset | "Employee clicked" section |
| Reporter replies need Defender for Office 365; Plan 2 can send results automatically. Google reviewer approval is limited to certain editions | Platform table |
| CISA also tells people to delete the message | Reporting section |
| Removal example mixed forwarding with job results | Row now uses Microsoft's "not actionable" outcome |
| Stage numbers in the tables and the diagram differ | Explained under the diagram |
| SIEM, SOAR, SPF, DKIM and DMARC were not explained | Explained at first use |

Open: diagram text is small on phones (960 px wide, like the site's other workflow SVGs). The page shows a text version under it.

## 10. Next, when data is available

1. Sign in to Ubersuggest and add volume and difficulty to section 3.
2. Four to six weeks after publishing, compare Search Console queries with section 2. If playbook queries lead, consider a downloadable version.
3. Recheck section 6 twice a year, above all the Microsoft settings.
