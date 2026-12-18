# 06 · Fact check and evidence

All facts were checked on 8 December 2026 with web search, restricted to n8n's own domains (n8n.io, docs.n8n.io, blog.n8n.io, trust.n8n.io) and GitHub's advisory database where possible. n8n changes plans, versions and features often; re-check before relying on any of this.

## Used on the page

| # | Claim on the page | Source | Confidence |
|---|---|---|---|
| 1 | An execution is one run of a whole workflow, however many steps and however much data | n8n.io/pricing; blog.n8n.io "n8n execution advantage" | High |
| 2 | Workflows keep running over quota; overage charges may apply | n8n.io/pricing FAQ | High |
| 3 | Cloud plans limit concurrent executions | n8n.io/pricing (plan table) | High (figures not quoted) |
| 4 | Community Edition is free to self-host under the Sustainable Use License | docs.n8n.io Sustainable Use License; n8n.io/pricing | High |
| 5 | Licence allows internal business purposes, non-commercial or personal use; paid consulting on workflows is fine; hosting for paying customers, white-labelling and products whose value comes mainly from n8n are not | docs.n8n.io/sustainable-use-license and the licence FAQ | High (grey areas stated as grey) |
| 6 | n8n describes itself as "fair-code" | n8n docs and blog | High |
| 7 | SSO, Git-backed environments (source control) on Business and Enterprise | docs.n8n.io source control page; pricing page | High |
| 8 | Log streaming and external secret stores are Enterprise features | docs.n8n.io log streaming and external secrets pages | High (one overview page lists them under Business too; the feature pages were preferred) |
| 9 | Multi-main high availability is Enterprise, self-hosted | docs.n8n.io production requirements | High |
| 10 | Queue mode: main instance, Redis queue, workers; SQLite not supported in queue mode; lost Redis jobs are marked as crashed, not rebuilt | docs.n8n.io enable queue mode; production requirements | High |
| 11 | Execution pruning on by default: 336 hours, 10,000 executions | docs.n8n.io executions environment variables; manage execution data | High |
| 12 | Credentials are encrypted with an encryption key; a lost key means stored credentials cannot be decrypted | docs.n8n.io rotate encryption keys / configuration | High |
| 13 | Since n8n 2.0, Code node executions run in task runners by default; env-var access blocked by default; Python Code needs external runners | docs.n8n.io v2.0 breaking changes | High |
| 14 | CVE-2026-21858 (GHSA-v4pr-fm98-w9pg): published 7 Jan 2026, critical, file access through form-based workflows, affected 1.65.0 to before 1.121.0, no official workaround beyond restricting public webhook/form endpoints | github.com/n8n-io/n8n/security/advisories/GHSA-v4pr-fm98-w9pg | High |
| 15 | Further critical and high advisories followed in 2026, several reachable by users who can edit workflows | Multiple 2026 GitHub advisories as reported by Rapid7, SecurityWeek and The Hacker News (March 2026 patch for seven Critical/High issues) | Medium–high; stated generally, no counts on the page |
| 16 | n8n 3.0 default on Cloud, Docker Hub and GitHub from 1 Dec 2026 | blog.n8n.io "n8n v3 is here" (2 Dec 2026) | High |
| 17 | 1.x support ends 31 Jan 2027 (moved from 31 Dec 2026); 2.x security and critical fixes until at least 1 Dec 2027; no direct 1.x→3.x upgrade | blog.n8n.io (2 Dec 2026); support.n8n.io "How do I prepare for n8n 3.0?" | High |
| 18 | n8n Cloud stores data in the EU, on Microsoft Azure servers in Frankfurt | n8n.io/pricing; n8n.io/legal/security; n8n.io/vs/zapier | High |
| 19 | Trust centre lists SOC 2 Type 2, SOC 3 and GDPR documentation | trust.n8n.io | High |
| 20 | AI Agent node = chat model + memory + tools; Tools Agent | docs.n8n.io glossary and AI Agent docs | High |
| 21 | MCP Client Tool lets an agent use external MCP tools; MCP Server Trigger exposes workflows as tools; supports auth; queue mode needs MCP traffic routed to one webhook replica | docs.n8n.io MCP Client Tool and MCP Server Trigger pages | High |
| 22 | Error Trigger workflow must be published and cannot be tested by running manually | docs.n8n.io Error Trigger | High |
| 23 | Retry on fail: up to 5 tries, up to 5,000 ms apart | docs.n8n.io nodes settings | High |
| 24 | HTTP Request node does not automatically honour Retry-After | docs.n8n.io rate limits page | High |
| 25 | Retrying a failed execution re-sends the saved input to the failed node, which processes every item again (duplicate risk) | docs.n8n.io executions | High (the page states the duplicate-safe design rather than the mechanism) |

## Arithmetic on the page

- A schedule every minute: 60 × 24 × 30 = 43,200 executions a month ("around 43,000").
- Worked example: 3,000 emails = about 3,000 executions, plus error-workflow runs and a nightly refresh. Illustration only.

## Not used

| Claim | Why |
|---|---|
| Plan prices in euros or dollars, execution allowances per tier | Pricing snapshots disagree (e.g. Pro 10K vs 25K); rule against prices |
| Concurrency numbers per plan (5, 50, 200+) | Medium confidence and change often |
| "100,000 servers affected" by CVE-2026-21858 | Vendor (Cyera) estimate, not n8n |
| CVSS scores and individual later CVEs | Secondary sources; the page states the pattern generally |
| Community threads on SUL edge cases | Not official; the page points readers to n8n's FAQ instead |
| Funding, valuation, user counts | Not relevant to buyers of services; change often |
