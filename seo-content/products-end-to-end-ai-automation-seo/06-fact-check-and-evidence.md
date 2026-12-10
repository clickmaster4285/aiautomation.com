# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (22 entries).

## Notes

- Zapier: member-removal transfer is stated without plan scope (help page does not name plans); version history and autoreplay apply to Classic Zaps.
- Make error handlers: Ignore renamed Skip, Break renamed Retry; the page says older guides are out of date.
- OpenAI Evals API and dashboard shut down on 30 November 2026 (OpenAI migration page); the page cites it only as a reason to keep test sets in client files.
- EU AI Act Article 4 quoted in its amended form (AI Act Service Desk, consolidated 27 July 2026); the amending regulation number is not stated on the page.
- Not used: Zapier autoreplay attempt count, Make moves between teams, any OpenAI quote about model upgrades.
- The enterprise sibling says AI literacy duties apply "since 2 February 2025"; consistent with this page.

## Appendix A · Vendor facts

Opened 10 December 2026. Quotes came back through a summarising fetch tool; the page paraphrases.

- **Zapier, Manage assets in your Zapier account** (updated 1 Dec 2026): on removing a member, "ownership of their Zap workflows and folders will transfer to a new owner that you designate"; "Check that the new owner has access to every app connection the Zap uses." Plan scope not stated (not used).
- **Zapier, Create Classic Zap drafts and versions** (updated 8 Dec 2026): Free "No version history"; Pro "Versions created within 1 month"; Team "Versions created within 6 months"; Enterprise "Versions created within 1 year".
- **Zapier, error notifications** (updated 29 May 2026): email per error by default; "Zapier will not send any error notification emails when an error handler runs."
- **Zapier, Replay Classic Zap runs** (updated 8 Dec 2026): autoreplay replays errored Classic Zap runs; owner or super admin; paid plans. Attempt count not verified (not used).
- **Make, Organizations** (created 3 Feb 2025): Owner "Is the only role that can transfer ownership or delete the organization"; only owners or admins invite; invitations expire after 7 days.
- **Make, Scenario version control**: "Make stores each saved version for 60 days, except the latest version, which it keeps until you save a newer one." "Make doesn't save the restored version automatically."
- **Make, Error handlers**: Skip, Retry, Resume, Commit, Rollback; Ignore renamed Skip, Break renamed Retry.
- **Make, Email preferences**: emails by default when an error prevents a scenario running and when Make disables a scenario due to errors.
- **n8n, RBAC**: "Built-in project roles are Admin, Editor, and Viewer." "Team projects and project roles aren't available on the Community and Registered Community editions."
- **n8n, Add and remove users**: UI offers transfer of workflows, credentials and data tables; via API, "n8n permanently deletes their data unless you pass the transferId query parameter."
- **n8n, Environments**: "n8n uses Git-based source control to support environments." Cloud Enterprise; self-hosted Business and Enterprise.
- **n8n, Workflow history**: last 24 hours for all users; longer on paid plans; "n8n never prunes named versions automatically."
- **n8n, Error handling**: error workflow starting with the Error Trigger; "You can use the same error workflow for multiple workflows."
- **Power Automate, co-owners** (updated 19 Nov 2026): "If the shared flow still has an active owner, the flow continues to run"; actions using the departed user's connections "might fail".
- **Power Automate, change cloud flow owner** (updated 24 Nov 2026): service principal ownership "isn't tied to a user that could leave the organization"; flow must be solution-aware.
- **Power Automate, flow failure notifications** (updated 29 Oct 2026): alerts to owner and co-owners; "Failure alert emails are never sent to environment admins or tenant admins"; "Per-run failure alerts aren't enabled for all flows by default."
- **Power Platform ALM, environment strategy** (updated 5 Nov 2025): "we recommend that you also maintain at least one test environment that's separate from your development and production environments."
- **Power Platform ALM, solution concepts**: "Solutions are the mechanism for implementing application lifecycle management (ALM) in Power Apps and Power Automate."
- **OpenAI, Evaluation best practices**: "Set up continuous evaluation (CE) to run evals on every change". **OpenAI Evals migration page**: "The OpenAI Evals API and dashboard shut down on November 30, 2026."
- **Anthropic, Define success criteria and build evaluations**: "Building a successful LLM-based application starts with clearly defining your success criteria and then designing evaluations to measure performance against them." "Design evals that mirror your real-world task distribution. Don't forget to factor in edge cases!"
- **EU AI Act Article 4 (AI Act Service Desk, consolidated as at 27 July 2026, AMENDED)**: "Providers and deployers of AI systems shall take measures to support the development of AI literacy of their staff and other persons dealing with the operation and use of AI systems on their behalf ... This obligation does not require providers or deployers to guarantee any specific level of AI literacy of any individual."

