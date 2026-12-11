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



## Full re-verification, 11 Dec 2026 (all sources fetched fresh)

# Fact-check 11 Dec 2026

Page: d:/AI Automation/content/products/general-ai-automation/end-to-end-ai-automation.ts
Every source was fetched fresh on 11 Dec 2026. Quotes came back through WebFetch, which summarises pages but was asked for exact wording. Microsoft Learn pages came back as raw markdown, so those quotes are exact.

## Totals

- VERIFIED: 30 of 31 (4 of these have a caveat: C2, C8, C13, C18)
- OUTDATED: 1 (C1)
- WRONG: 0
- UNVERIFIABLE: 0. The header comment lists "flow checker" and "moving workflows (n8n)", but the copy states neither, so there was nothing to check.

## Claims

### Zapier

**C1. OUTDATED (minor).** Page: "In Zapier, when an account admin removes a member, ownership of that person’s Zaps and folders transfers to a new owner the admin chooses."
- URL: https://help.zapier.com/hc/en-us/articles/8496277647629 redirects to https://help.zapier.com/hc/en-us/articles/39703938224781-Manage-assets-in-your-Zapier-account (a new article ID). Updated 1 Dec 2026.
- Quote: "ownership of their Zap workflows and folders will transfer to a new owner that you designate, or to the account owner."
- Current fact: if the admin does not choose a new owner, the Zaps go to the account owner. Suggested wording: "...transfers to a new owner the admin chooses, or to the account owner." Zapier's docs now call Zaps "Zap workflows".

**C2. VERIFIED (with a caveat on the reason given).** Page: "Zapier’s help centre also warns that the new owner must check they have access to every app connection a Zap uses, because connections are not shared automatically."
- Same URL. Quote: "Check that the new owner has access to every app connection the Zap uses." If the new owner lacks access, the article says to share the app connections with them (paraphrase).
- Caveat: the reason "because connections are not shared automatically" is our inference; the page does not say it. Also, the check sits under the steps for changing an owner, before a transferred Classic Zap runs again, not in the removal section. Suggest softening to "...uses, and to share any connection they lack."

**C3. VERIFIED.** Page: "Zapier keeps version history for Classic Zaps by plan: none on Free, one month on Professional, six months on Team and one year on Enterprise."
- URL: https://help.zapier.com/hc/en-us/articles/9693520498445 (Create Classic Zap drafts and versions). Updated 8 Dec 2026.
- Quotes: Free "No version history"; Pro "Versions created within 1 month"; Team "Versions created within 6 months"; Enterprise "Versions created within 1 year".

**C4. VERIFIED.** Page: "By default Zapier emails the account for each error as it happens, but it does not send those emails when an error handler runs."
- URL: https://help.zapier.com/hc/en-us/articles/8496289225229 (Manage notifications when errors occur in Zap workflows). Updated 29 May 2026.
- Quotes: "receive an email notification for each error when it occurs". The "Immediately" option "is the default". "Zapier will not send any error notification emails when an error handler runs."

**C5. VERIFIED.** Page: "Zapier’s autoreplay re-runs errored Classic Zap runs on paid plans."
- URL: https://help.zapier.com/hc/en-us/articles/8496241726989 (Replay Classic Zap runs). Updated 8 Dec 2026.
- Quote: "Zapier will automatically replay any Classic Zap run with an errored status." It is available on Professional, Team and Enterprise, not Free (paraphrase). Quote: "You must be an account super admin or owner to enable autoreplay."

### Make

**C6. VERIFIED.** Page: "the Owner is the only role that can transfer ownership of an organization or delete it, and only owners and admins can invite people"
- URL: https://help.make.com/organizations (Organizations). Created 3 Feb 2025; no update date shown.
- Quotes: "Is the only role that can transfer ownership or delete the organization." "To add users to an organization, you must be the owner or an admin of the organization." Roles: Owner, Admin, Member, Accountant, App Developer, Guest; custom roles are also possible.

**C7. VERIFIED.** Page: "Make stores each saved version of a scenario for 60 days, and keeps the latest version until a newer one is saved; it notes that a restored version is not saved automatically."
- URL: https://help.make.com/restore-and-recover-scenario. The page now has the title "Scenario version control" and the slug scenario-version-control (looks like a redirect). Created 3 Feb 2025.
- Quotes: "Make stores each saved version for 60 days, except the latest version, which it keeps until you save a newer one." "Make doesn't save the restored version automatically."

**C8. VERIFIED (source gap).** Page: "Make’s error handlers let a scenario skip a failed item, retry, carry on with a substitute value, or stop and either commit or roll back what was done; Make has renamed two of them, so older guides calling them Break and Ignore are out of date."
- URL: https://help.make.com/error-handlers. Created 3 Feb 2025. It lists the Skip, Retry, Resume, Commit and Rollback error handlers. Their functions match the page's description (paraphrase).
- Source gap: neither this page nor https://help.make.com/skip-error-handler, https://help.make.com/retry-error-handler or https://help.make.com/Overview-of-error-handling.md mentions "Ignore", "Break" or a rename anywhere.
- The only source found is a Make Community "News" post tagged product-updates, posted 26 May 2026 by "vendy" (not shown as staff): https://community.make.com/t/error-handlers-update/109506. Quote: "Break has become Retry, and Ignore has turned into Skip."
- Action: add the community post to sources.ts, or drop the rename clause. The sources.ts entry (error-handlers) does not support it.

**C9. VERIFIED.** Page: "Make emails by default when an error stops a scenario and when it disables a scenario because of repeated errors."
- URL: https://help.make.com/manage-your-email-preferences. Dated 3 Dec 2024.
- Quotes (default notification list): "An error prevents your scenario from successfully running." "Make automatically disables your scenario due to errors."
- Small nuance: the page does not say "repeated" errors.

### n8n

**C10. VERIFIED.** Page: "workflows and credentials are grouped into projects, and the built-in project roles are Admin, Editor and Viewer, though team projects are not available on the Community editions."
- URL: https://docs.n8n.io/user-management/rbac/ redirects to the "Set permissions and roles (RBAC)" page (administer/manage-users-and-access/set-permissions-and-roles-rbac).
- Quotes: "Built-in project roles are Admin, Editor, and Viewer." "team projects and project roles aren't available on the Community and Registered Community editions."

**C11. VERIFIED.** Page: "When a user is deleted in the n8n interface, their workflows, credentials and data tables can be transferred to another user or project".
- URL: https://docs.n8n.io/administer/manage-users-and-access/add-and-remove-users redirects to https://docs.n8n.io/administer/manage-users-and-access/manage-users/add-and-remove-users
- Quote: "Transfer their workflows, credentials, and data tables to another user or project"

**C12. VERIFIED.** Page: "deleting a user through the API removes their data permanently unless a transfer target is given."
- Same URL. Quote: n8n "permanently deletes their data unless you pass the `transferId` query parameter."

**C13. VERIFIED (a newer version is in preview).** Page: "n8n supports environments through Git-based source control, on its Enterprise Cloud plan and its Business and Enterprise self-hosted plans."
- URL: https://docs.n8n.io/source-control-environments/ redirects to https://docs.n8n.io/administer/use-source-control-and-environments, now titled "Environments (Classic)".
- Quotes: "n8n uses Git-based source control to support environments." Plans: "n8n Cloud: Enterprise" and "Self-hosted: Business, Enterprise."
- New in 2026: a new Environments version is in Preview on Cloud Enterprise and self-hosted Enterprise from n8n 2.47.0 (paraphrase). Worth watching.

**C14. VERIFIED.** Page: "n8n keeps workflow versions from the last 24 hours for all users, longer on paid plans, and never prunes named versions automatically."
- URL: https://docs.n8n.io/workflows/history/ redirects to https://docs.n8n.io/build/manage-workflows/view-change-history, now titled "View change history" (renamed from "Workflow history").
- Quotes: "Versions from the last 24 hours are available for all users." "Versions from the last five days are available on n8n Cloud Pro." Full history requires an Enterprise plan (paraphrase). "n8n never prunes named versions automatically."
- Nuance: "longer on paid plans" is a fair summary of Pro and Enterprise. The page does not name every paid plan.

**C15. VERIFIED.** Page: "a separate error workflow starting with an Error Trigger node can be set for each workflow, and one error workflow can serve many."
- URL: https://docs.n8n.io/flow-logic/error-handling/ redirects to https://docs.n8n.io/build/flow-logic/handle-errors-gracefully, now titled "Handle errors gracefully".
- Quotes: "The error workflow must start with the Error Trigger node." "You can use the same error workflow for multiple workflows."

### Microsoft Power Automate / Power Platform

**C16. VERIFIED.** Page: "Microsoft says a flow shared with co-owners keeps running if an owner remains, though actions using a departed person’s connections might fail."
- URL: https://learn.microsoft.com/en-us/power-automate/create-team-flows (Share a cloud flow). Updated 19 Nov 2026.
- Quotes: "If the shared flow still has an active owner, the flow continues to run." "If the flow uses any active or embedded connections that belong to the user who left the organization, those specific actions might fail."

**C17. VERIFIED.** Page: "A flow can also be owned by a service principal, which Microsoft notes is not tied to a user who could leave the organization; the flow has to be in a solution for this."
- URL: https://learn.microsoft.com/en-us/power-automate/change-cloud-flow-owner. Updated 24 Nov 2026.
- Quotes: "If the flow owner is a service principal application user, the ownership isn't tied to a user that could leave the organization." "To perform this action, the flow must be a solution-aware flow."
- Extra fact: "You can't make a Service Principal application user a co-owner of a flow." Connections must be shared with the service principal.

**C18. VERIFIED.** Page: "Power Automate sends failure alert emails to a flow’s owners and co-owners".
- URL: https://learn.microsoft.com/en-us/power-automate/understand-flow-failure-notifications. Updated 29 Oct 2026.
- Quote: "an alert email is sent to the flow owner and co-owners with steps to resolve it."
- Nuance worth adding: per-run alerts are sent only when the root cause "matches a known issue with a specific fix". There is a "28-day cooldown period" per flow, and a weekly failure digest covers all failures.

**C19. VERIFIED.** Page: "Microsoft notes that they are never sent to environment or tenant admins".
- Same URL. Quote: "Failure alert emails are never sent to environment admins or tenant admins."

**C20. VERIFIED.** Page: "per-run failure alerts are not on for every flow by default."
- Same URL. Quote: "Per-run failure alerts aren't enabled for all flows by default."

**C21. VERIFIED.** Page: "Microsoft’s guidance for Power Platform recommends keeping at least one test environment separate from development and production".
- URL: https://learn.microsoft.com/en-us/power-platform/alm/environment-strategy-alm. Updated 5 Nov 2025.
- Quote: "we recommend that you also maintain at least one test environment that's separate from your development and production environments."

**C22. VERIFIED.** Page: "...and says any healthy practice should include using a test environment before deploying anything to production."
- Same URL. Quote: "at a minimum, any healthy ALM practice should include using a test environment prior to deploying anything to the production environment."

**C23. VERIFIED.** Page: "In Power Platform, solutions are the mechanism for moving flows between those environments."
- URL: https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm. Updated 7 May 2025.
- Quotes: "Solutions are the mechanism for implementing application lifecycle management (ALM) in Power Apps and Power Automate." "Makers and developers work in development environments using unmanaged solutions, then import them to other downstream environments—such as test—as managed solutions."
- The page's wording ("mechanism for moving flows") is a reasonable paraphrase.

### OpenAI

**C24. VERIFIED.** Page: "OpenAI’s evaluation best practices suggest continuous evaluation, running evals on every change."
- URL: https://developers.openai.com/api/docs/guides/evaluation-best-practices. No date shown.
- Quote: "Set up continuous evaluation (CE) to run evals on every change"

**C25. VERIFIED.** Page: "OpenAI shut down its own Evals dashboard on 30 November 2026".
- URL: https://developers.openai.com/api/docs/guides/evals ("Migrate from OpenAI Evals"). Its deprecation notice is dated 3 Jun 2026.
- Quote: "The OpenAI Evals API and dashboard shut down on November 30, 2026."

### Anthropic

**C26. VERIFIED.** Page: "building a successful LLM-based application starts with clearly defining success criteria and then designing evaluations to measure performance against them"
- URL: https://platform.claude.com/docs/en/test-and-evaluate/define-success ("Define success criteria and build evaluations"). The fetched content gives its own URL as .../test-and-evaluate/develop-tests, so this may be a redirect or merged page. Check the link in a browser.
- Quote: "Building a successful LLM-based application starts with clearly defining your success criteria and then designing evaluations to measure performance against them."

**C27. VERIFIED.** Page: "evaluations should mirror the real-world task distribution, edge cases included."
- Same URL. Quote: "Be task-specific: Design evals that mirror your real-world task distribution. Don't forget to factor in edge cases!"

### EU AI Act

**C28. VERIFIED.** Page: "Article 4 of the AI Act, as amended in 2026, requires providers and deployers of AI systems to take measures to support the development of AI literacy of their staff and others operating AI systems on their behalf, taking into account their knowledge and experience and the context the systems are used in."
- URL: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4. All of Article 4 is marked "AMENDED". The page says: "The text displayed here is based on the EUR-Lex consolidated version of the AI Act as at 27 July 2026." It also says the amendments were "made by the Digital Omnibus on AI".
- Quote of paragraph 1 (pieced together in order): "Providers and deployers of AI systems shall take measures to support the development of AI literacy of their staff and other persons dealing with the operation and use of AI systems on their behalf, taking into account their technical knowledge, experience, education and training and the context the AI systems are to be used in, and considering the persons or groups of persons on whom the AI systems are to be used."
- Is the amendment in force? The Service Desk shows it in the EUR-Lex consolidated text as at 27 July 2026. Article 113 on the Service Desk (https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113) now includes "Articles 102 to 110 shall apply from 27 July 2026." and moves the high-risk dates to "2 December 2027" (Annex III) and "2 August 2028" (Annex I). That indicates the Omnibus is in force. Neither page states the Omnibus's own entry-into-force date.
- EUR-Lex: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202601744 (the OJ reference linked from the Service Desk) returned an empty page. Not retried. The regulation number was therefore not confirmed. The page correctly does not state it.

**C29. VERIFIED.** Page: "The amended text says this does not require guaranteeing any specific level of AI literacy for any individual."
- Same URL. Quote: "This obligation does not require providers or deployers to guarantee any specific level of AI literacy of any individual."

**C30. VERIFIED.** Page FAQ: "In the EU, Article 4 of the AI Act also asks for measures supporting AI literacy." Points: "As amended: take measures to support AI literacy, suited to role and context." Both match C28.

### Other

**C31. VERIFIED (consistent).** The page's description of Make's handlers matches the five current handlers on the Make pages: skip a failed item (Skip), retry (Retry), substitute value (Resume), stop and commit (Commit), stop and roll back (Rollback).

## Product names and 2025–2026 renames

- Zapier: help docs now say "Zap workflows". "Classic Zaps" is still used. The page's "Zaps" is fine.
- Make: error handlers renamed (Ignore became Skip, Break became Retry; community news post, 26 May 2026). The page reflects this.
- n8n doc pages were renamed or moved: "Workflow history" is now "View change history"; "Error handling" is now "Handle errors gracefully"; "Source control and environments" is now "Environments (Classic)", with a new Environments version in Preview from n8n 2.47.0; the RBAC page is now "Set permissions and roles (RBAC)".
- Microsoft: "Power Automate Process license (previously Power Automate per flow)" (change-cloud-flow-owner page). The page does not use it. Power Automate, Power Platform, Microsoft Teams and SharePoint are unchanged.
- Google Gemini, OpenAI GPT and Anthropic Claude are still current names. The OpenAI Evals dashboard has been retired (C25).

## Link check (sources.ts entry, 22 links)

All 22 loaded except as noted below.

- Redirects (update the hrefs):
  - Zapier 8496277647629 now goes to /articles/39703938224781-Manage-assets-in-your-Zapier-account (new ID).
  - Make /restore-and-recover-scenario now serves "Scenario version control" (slug scenario-version-control).
  - n8n /user-management/rbac/ now goes to /administer/manage-users-and-access/set-permissions-and-roles-rbac.
  - n8n /administer/manage-users-and-access/add-and-remove-users now goes to .../manage-users/add-and-remove-users.
  - n8n /source-control-environments/ now goes to /administer/use-source-control-and-environments.
  - n8n /workflows/history/ now goes to /build/manage-workflows/view-change-history.
  - n8n /flow-logic/error-handling/ now goes to /build/flow-logic/handle-errors-gracefully.
  - Anthropic define-success: the content reports its URL as /test-and-evaluate/develop-tests (possible redirect).
- Labels to update: "Workflow history" becomes "View change history"; "Error handling" becomes "Handle errors gracefully"; "Source control and environments" becomes "Environments (Classic)".
- Missing source: the Make rename (C8) needs https://community.make.com/t/error-handlers-update/109506 or the claim should be removed.
- Blocked/failed loads: EUR-Lex OJ:L_202601744 (empty page, not retried).

## Clickmasters statements that read as unapproved business facts

Frequency or experience claims:
- "Vague answers here are the cause of most stalled projects"
- "are the two most common causes of trouble we see in design reviews"
- "Automation handover and documentation is the part most often skipped"
- "Most of the trust an automation earns, or loses, is earned in its first weeks."
- "a rising number of handled errors is often the first sign that something upstream has changed"
- "Some clients take this over themselves ... Others keep us involved." (implies an existing client base)

Promises or guarantees:
- "Everything lives in your accounts, so you are never locked out."
- "your own team or another provider can take over without starting again"
- "so changes are never tried out on live work"
- Retries "Never on steps that would send or charge twice"
- "The AI is evaluated on your past cases before launch and again after every change."
- "We are removed at the end of the engagement"
- "with at least two people of yours able to sign in as owner or admin"

Commercial terms:
- "pay platform and AI usage costs directly"
- "free automation audit ... with no obligation to continue"
- "We will also say no if the request is to build in an account we control and rent it back, or to launch without testing on real cases."

Process claims (need to match the published process):
- The eight-stage lifecycle (it adds Free Audit and Handover) next to "our published six steps"
- "For the first period, people review every AI output"
- "the previous model is kept where the provider allows it"


### Applied on the page
- Zapier: Zaps go to the owner the admin chooses "or to the account owner" (help article updated 1 Dec 2026). The connection advice is no longer framed as our inference.
- Make Break/Ignore rename clause removed: no primary source (only a non-staff community post).
- n8n environments: noted that a newer version is in preview (docs now "Environments (Classic)").
- Power Automate alerts: known-issue alerts with a 28-day cooldown per flow, plus a weekly digest.
- sources.ts: 8 moved URLs updated (n8n x5, Zapier, Make, Anthropic); shared n8n and Anthropic URLs updated on every page that cites them.
- Frequency claims softened: most stalled projects, two most common causes we see, most often skipped, some clients, never locked out.
