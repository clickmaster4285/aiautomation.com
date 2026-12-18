# 06 · Fact check and evidence

All sources are Zapier's own help centre, pricing pages, blog and legal pages, found through web search on 8 December 2026. Zapier changes plans and limits often, so re-check before relying on any figure.

## Used on the page

| Claim on page | Source | Date | Confidence |
|---|---|---|---|
| A task is used each time an action step runs successfully. Triggers, Filter and Paths steps, and steps that don't run (stopped by a filter, or after an error) don't use tasks | help.zapier.com "How is task usage measured in Zapier?" (8496196837261) | Updated about Nov 2026 | High |
| Formatter steps don't use tasks | Same article; zapier.com/blog/zapier-pricing; community announcement of the 2024 change | 2024 onwards | High |
| Delay steps don't use tasks | help.zapier.com "Add delays to Zap workflows" | Current | High (an old community post says otherwise but is outdated) |
| A search usually uses a task. A search that finds nothing and doesn't let the Zap continue uses none | help.zapier.com task usage article | Current | High (the page says "usually") |
| On paid plans, Zaps keep running past the task allowance and extra tasks are charged individually | zapier.com/pricing; zapier.com/blog/zapier-pricing | 2026 | High. The page gives no rates; the 1.25x and 2.5x overage multipliers are left out |
| Polling intervals: Free 15 min, Professional 2 min, Team and Enterprise 1 min. Instant triggers aren't affected | help.zapier.com "How Zap triggers work" (8496244568589) | Current | High |
| AI by Zapier model tiers: Standard 1x, Advanced 3x, Premium 5x. Tool calls are charged at the model rate. New steps default to Premium. Per-run cap 75 tasks by default, adjustable up to 500 | help.zapier.com "AI by Zapier model tier pricing" (46425475442829) | From 15 Jun 2026 | High. The page mentions "cap tasks per run" but not the numbers |
| Paths: up to 10 branches per Paths step, nesting three levels deep, 100 steps per Zap | help.zapier.com "Add branching logic to Zaps with Paths" (8496288555917) | Current | High |
| Sub-Zaps must return a result from every branch, or the parent can stall; add a fallback | help.zapier.com "Understanding the Sub-Zap app" (32283713627533) | Current | High |
| Webhooks by Zapier needs a paid plan (it's listed under Professional) | zapier.com/pricing; help.zapier.com webhooks rate limits | 2026 | High |
| Code by Zapier base runtime: 1 s Free, 30 s Professional and Team, 2 min Enterprise. Extended runtimes up to 10 min on paid plans, billed from 15 Jun 2026 | help.zapier.com "Using Code by Zapier" (45405528551181); "Run longer Code steps with extended runtimes" | 2026 | High |
| Tables is a database built for automation; Interfaces are forms and basic pages | help.zapier.com "What is Zapier?"; zapier.com/blog/zaps-tables-interfaces-mcp | 2025–2026 | High |
| Zapier MCP connects AI tools such as Claude and ChatGPT to apps; MCP tool calls use tasks | zapier.com/pricing; zapier.com/pricing/rates | 2026 | High. The free promotion until 5 Jan 2027 isn't mentioned because it's time-limited |
| Agents in beta; Next Gen Zaps announced at ZapConnect 2026 and in beta, and agents can build and repair them | zapier.com/pricing FAQ; community "The next generation of Zaps is here"; zapier.com/blog/agent-built-zaps | 2026 | High for "beta in December 2026" |
| Manual replay re-runs only the failed steps. Autoreplay is on Professional and above, retries on a back-off schedule with the last attempt about 10 hours after the first error, and held runs need manual replay | help.zapier.com "Replay Zap runs" (8496241726989); zapier.com/help/autoreplay | Current | High |
| Zapier guarantees up to 60 days of history for standard (Classic) Zaps | help.zapier.com "View and manage your Zap history" (8496291148685) | Current | High. Enterprise custom retention exists, but the sources conflict on the upper limit, so it's left out |
| Team plan offers shared app connections | zapier.com/pricing | 2026 | High |
| SOC 2 Type II report (under NDA) and public SOC 3; data encrypted in transit and at rest | zapier.com/security-compliance | 2026 | High |
| Processor under its DPA; relies on the EU-US Data Privacy Framework with SCCs as fallback | zapier.com/legal/data-processing-addendum | Current DPA | High |
| Data passes through Zapier's infrastructure in the US | Inferred from the DPA's reliance on the DPF for transfers to the US; no EU residency option found | 2026 | Medium. The page doesn't claim Zapier lacks EU hosting; it points readers who need regional or on-premises processing to n8n |
| Zapier lists independent partners in its directory, with tiers and reviews | zapier.com/experts | 2026 | High |

## Arithmetic on the page

Worked example: 1 search and 4 actions per sale gives 5 tasks per sale, so 300 sales a month use 1,500 tasks. This is an illustration, labelled as such.

## Not used

- Plan prices in dollars and overage multipliers. The page's rule is billing basis only.
- App counts: sources say 6,000+, 8,000+ and 10,000+.
- Agency claims from the SERP, such as "10,000+ Zaps" and partner tiers.
- "If you spend 20% of your time on admin, hire an expert" (Zapier blog). It's marketing, not evidence.
- Enterprise history retention range, because the sources conflict.

## Not claimed

No Zapier Solution Partner tier, certification or "Zapier Expert" status. The old page didn't claim one either. See [CONFIRM] in file 08.
