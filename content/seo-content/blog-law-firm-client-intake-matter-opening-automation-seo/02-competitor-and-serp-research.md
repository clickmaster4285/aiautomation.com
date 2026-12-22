# Competitor and SERP research: law firm client intake process

Research date: 22 December 2026. US web search (four queries) and curl downloads of the ranking pages.
- **Not assessed:** Clio's pages (403 to automated requests) and the LexisNexis post (404 at the listed URL).
- **Named in the brief but not found:** an OpenLaw intake guide and Clerx conflict-check content. Searches for both returned no such pages, so neither is assessed.

## Queries checked

| Query | What ranks |
|---|---|
| law firm client intake process automation | ABA Law Practice Magazine article; Clio (7 results: guides, features, PDFs); LexisNexis; Texas Bar blog (sponsored) and Texas Bar knowledge resource (Law Ruler); Zapier use case; National Law Review (marketing) |
| law firm conflict check procedure | Clio how-to (several locales); ABA Young Lawyers article; FindLaw; Smokeball; CBA (Canada, archived 2007); ABA Journal; INTA |
| law firm new matter opening process | Checklists (Law Society of BC, Manifest, Lawyerist); Intapp intake leading practices PDF; LexisNexis UK; ILTA blog; NALP handouts; trade press |
| ABA Model Rule 1.18 duties to prospective client | State rule pages (NH, MA, ND, MN, D.C., NY, OR); ABA Ethics 2000 page; ABA Journal on Opinion 492; bar journal articles |

## SERP type

- **Process queries:** a mix of vendor guides (Clio dominates) and bar or professional-association practice articles.
- **Automation queries:** vendor product and feature pages, plus vendor how-to guides.
- **Matter opening queries:** checklists and templates.
- **Rule queries:** state rule texts and bar commentary.
- **No neutral, implementation-level guide** joins all four parts: intake, conflicts, engagement and matter opening.

## Coverage of the pages that loaded

The table is a pattern check of each page's text, navigation included, and was not read line by line. A Y means the term appears on the page. For US Tech Automations, Vida and Smokeball, the headings were also read.

| Page | Words | Prospective client | Rule 1.18 | Data minimization | Name variants | Related entities | Duplicates | Conflict gate before next steps | Human decides | Engagement | Signed status | Matter opening | Opinion 512 | Retries | Audit | Metrics |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US Tech Automations, conflict check automation | 4,209 | Y | N | N | Y | Y | Y | N | Y | Y | Y | Y | N | N | N | Y |
| Vida, client intake software guide | 5,935 | Y | N | N | N | Y | Y | N | Y | Y | Y | N | N | N | Y | Y |
| Smokeball, conflict check how-to | 2,082 | Y | N | N | Y | N | N | N | N | Y | Y | N | N | N | N | N |
| Lawmatics, intake automation | 2,112 | N | N | N | N | N | N | N | N | Y | Y | N | N | N | N | Y |
| Actionstep, conflict check | 1,424 | Y | N | N | N | N | N | N | N | Y | Y | N | N | N | N | N |
| FindLaw, checking for conflicts | 1,626 | Y | N | N | N | N | N | N | N | Y | N | N | N | N | N | N |
| iManage, conflicts check processes | 1,811 | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N |
| Lawyerist, file opening checklist | 1,790 | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N |
| DEV Community, n8n intake tutorial | 1,089 | Y | N | N | N | N | N | N | Y | N | N | Y | N | N | N | Y |
| Zapier, legal intake use case | 800 | N | N | N | N | N | N | N | N | N | N | N | N | N | N | N |

## Competitor strengths

- **US Tech Automations:** a 12-step conflict automation guide with fuzzy matching, an entity-relationship model and escalation. Strong on matching technique. It carries 37 percentage figures; its cost-benefit and "hours to seconds" framing are vendor claims.
- **Vida:** a 7-step intake journey from first contact to case management, with a feature checklist. Commercial investigation intent, with 43 percentage figures.
- **Smokeball:** a clear conflict-check setup with trigger points and non-engagement letters.
- **Clio** (from search snippets only; pages blocked): defined intake stages, AI for reminders and fit scoring, and conflicts, acceptance and advice kept with lawyers. Its "capture 50% more potential clients" is a vendor claim.

## Competitor weaknesses and gaps this post fills

1. **No professional-rule grounding.** None of the loaded pages cites Rule 1.18, Opinion 510, Opinion 512 or state guidance. The post quotes Minnesota's Rule 1.18 and Comment [4], D.C.'s variant wording, the Business Law Today account of Opinion 510, Opinion 512 as reproduced by NCBE, and California's 2026 guidance.
2. **Data minimization before conflicts.** No loaded page covers it. The post has a before/after table and a stage 2 control.
3. **An explicit gate.** No page locks later steps until a recorded decision. The post has a six-outcome gate table and "never writes cleared on its own".
4. **Sent vs executed engagement.** E-signature is mentioned, but no page uses status as a condition for opening a matter. The post ties matter creation to all acceptance conditions.
5. **Integration failure handling.** No page covers retries, expiring webhooks or duplicate-safe matter creation. The post cites Docusign Connect retries and Clio webhook expiry.
6. **Exceptions table, metrics with a baseline method, and no invented benchmarks.**

## Not targeted

- Intake form templates ("law firm intake form template", "client intake form law firm pdf"): template pages own these.
- Intake software lists ("best legal intake software"): product pages own these.
- Intake specialist jobs and salaries.
