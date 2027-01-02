# /blog/trade-show-lead-follow-up-automation: research record

Written 2 Jan 2027. Article: `content/blog/trade-show-lead-follow-up-automation.ts`. Images: `public/images/blog/trade-show-lead-follow-up-automation/` (banner, workflow, workflow-mobile, all SVG).

## 1. Decision

| Item | Value |
|---|---|
| Title | Trade Show Lead Follow-Up Automation Guide \| Clickmasters |
| H1 | Trade Show Lead Follow-Up Automation: From Badge Scan to CRM |
| Primary keyword | trade show lead follow-up |
| Secondary keywords | trade show follow up, trade show follow up email (and template), trade show follow up best practices, post trade show follow up, trade show leads, trade show lead capture, trade show lead retrieval |
| Intent | Informational and procedural, with some commercial investigation |
| Audience | B2B sales, marketing and operations leads who exhibit at events |
| Primary solution | /solutions/lead-generation-automation |
| Supporting solutions | /solutions/crm-automation, /solutions/marketing-automation |
| Angle | Reconcile the show: every row gets a status, and customers and open deals come out before any email |

## 2. Query evidence (Google US autocomplete, 2 Jan 2027)

Suggestions show that people search a phrase, not how many. Ubersuggest was not signed in, so there is no volume, difficulty or CPC.

| Seed | Relevant suggestions |
|---|---|
| trade show follow up | follow up email, follow up email template, follow up best practices, post trade show follow up |
| trade show lead | leads, capture app, capture software, generation, retrieval, form, form template |
| how to follow up trade show | how to write a follow up email after a trade show |
| how to trade show leads | how to collect leads at a trade show |
| trade show lead follow up | none (search results are still dedicated guides to this exact topic) |

Keywords left to the solution pages: "lead generation automation", "lead capture automation" and "lead routing automation" (lead generation); "CRM automation" and "CRM workflow automation" (CRM); "marketing automation" and "B2B marketing automation" (marketing).

## 3. Competitors

Read through a page reader that summarizes, so "missing" means not found in that reading.

| Page | Strong at | Missing |
|---|---|---|
| eventiq.io/blog/trade-show-leads | Ownership, grading, day 1 to 30 checklist | Matching method, consent, failed imports |
| blinq.me/blog/following-up-on-trade-show-leads | 16 practices, templates, long FAQ | Deduplication, open deals, consent, review of AI output |
| default.com/post/following-up-on-trade-show-leads | Cadence, routing, tools | Open deals, consent, suppression, roadmap |
| lensmor.com/blog/following-up-on-trade-show-leads | Three-phase timeline, metrics | Deduplication, open deals, consent, suppression |
| outport.ai/blog/automate-trade-show-follow-up-emails | Email automation, templates, CASL | Deduplication, open deals, failed imports, CAN-SPAM |
| morsof.com/en/insights/trade-show-lead-capture-automation | Card capture to CRM, basic deduplication | Open deals, consent, suppression, roadmap |
| purexhibits.com/how-to-follow-up-with-trade-show-leads | Templates, sequence by tier, long FAQ | Deduplication, named laws, failed imports |

## 4. Overlap check

Searched the repository and the live blog sitemap. No article covers trade shows. The lead generation solution page mentions them in a few rows and its packaging example.

| Existing page | Already owns | Treatment here |
|---|---|---|
| b2b-lead-routing | Rule order, SLAs, fallback queues | Linked from step 5 |
| crm-data-quality-automation | Matching and merging | Linked from step 4 |
| inbound-lead-funnel-audit | Audit across all sources | Linked from the roadmap |
| lead-qualification-questions | Question wording | Linked from step 2 |
| sales-automation-vs-marketing-automation | The handoff | Linked from the definition section |

## 5. Facts checked on 2 Jan 2027

| Source | How it was checked |
|---|---|
| FTC CAN-SPAM guide | Page read |
| HubSpot deduplication and import errors | Pages read |
| Salesforce duplicate rules on import | Page read |
| Salesforce campaign member statuses | Page read (audit) |
| CRTC CASL FAQ (business cards) | **Search excerpt only**; the site blocked the page reader |
| ICO business-to-business marketing | **Search excerpt only**; the site blocked the page reader |
| FCC ruling on AI voices | **Search excerpt only** |
| Harvard Business Review, 2011 | Only the summary sentence quoted is visible without a subscription |

- Competitors quote reply rates, close rates and decay figures without a traceable source. None is used.
- Our own reasoning, labeled as suggestions: the deadlines, roadmap timing, division of work and KPI definitions. The 412-row example is fictional.

## 6. Audit and changes, 2 Jan 2027

Two more competitors read through the same page reader: getboothiq.com/blog/trade-show-follow-up and vendelux.com/event-lead-capture/trade-show-follow-up-email. Both give a dated sequence for people who do not reply; our article had none.

| Finding | Change |
|---|---|
| No plan for leads who do not reply | New H3 with a sequence by priority, a last-note template and an FAQ |
| Priority B email had no postal address, against our own CAN-SPAM advice | Address and a short explanation added |
| CASL business card guidance was applied to badge scans | Limited to cards; advice is to ask for permission |
| AI voice calls: written consent for marketing was missing | Added (FCC 24-17, search excerpt) |
| A promise could be lost in a row with no email address | Paragraph added to step 3 |
| "Lead form template" is an autocomplete suggestion we did not answer | Booth fields are now a template table |
| CRM and marketing automation pages did not link back | One link added on each |
| Missing space in the lead generation page's guide links | Fixed |

CRTC, ICO and FCC pages still block the page reader, so those facts rest on search excerpts. The sequence is our suggestion, not a benchmark.

## 7. Checks

| Check | Result |
|---|---|
| ESLint (article, index, lead generation page) | Pass |
| Title, H1 and meta description limits in `types.ts` | Within limits |
| Internal link targets | Present in the live sitemap or the repository |
| Type check and production build | Not run: not permitted in the session |
| Page, SVG and mobile render, JSON-LD validation | Not run |
| Share image | Site default |
