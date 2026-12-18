# 06 · Fact check and evidence

Re-verified 11 December 2026 on primary pages (nothing carried over from the 5 Dec check). Research notes with verbatim quotes are kept outside the repo.

## Platforms

| Claim on the page | Source | Status |
|---|---|---|
| Power Automate Premium $15 per user per month, paid yearly; includes attended desktop flows | microsoft.com Power Automate pricing (viewed 11 Dec 2026); Learn "Types of Power Automate licenses" (22 Sep 2026) | Confirmed |
| Process plan $150 per bot per month; Hosted Process $215 per bot per month, paid yearly; a bot runs one unattended desktop flow at a time | Same | Confirmed |
| Building and running desktop flows locally (attended) needs no paid licence; cloud triggers, sharing and unattended need paid licences | Learn licence types (Free licence), licensing FAQ (1 Dec 2026), Power Automate for desktop prerequisites | Confirmed |
| Unattended runs need a machine with all users signed out; the screen stays locked | Learn "Run unattended desktop flows" (1 Sep 2026) | Confirmed |
| Azure Key Vault and CyberArk credentials for desktop flows | Microsoft Learn | Confirmed |
| Fallback selectors tried in a defined order | Microsoft Learn | Confirmed |
| Agent for virtual desktops: RDP, RemoteApp, Citrix; other platforms not supported | Microsoft Learn | Confirmed |
| UiPath Community free; Basic from $25 per month; Standard and Enterprise through sales; "Basic is evolving", "An updated plan offering is coming soon"; positioned as agentic automation | uipath.com/pricing (viewed 11 Dec 2026) | Confirmed; **changed** (Basic plan flag) |
| UiPath attended and unattended automation definitions; Orchestrator credential stores (Azure Key Vault, CyberArk, HashiCorp Vault, AWS Secrets Manager and others); Object Repository | docs.uipath.com | Confirmed |
| Automation Anywhere: agentic process automation positioning; no published price; licensing in Automation Credits | automationanywhere.com home; docs.automationanywhere.com licences | Confirmed; **changed** (positioning) |
| SS&C Blue Prism: backed by SS&C; Enterprise and Cloud (managed SaaS); several deployment options; no published price; Next Generation now WorkHQ | blueprism.com home, products, FAQ; documentation.blueprism.com "Next Generation to WorkHQ changes" (15 Oct 2026) | Confirmed; **changed** (WorkHQ). Rename date not stated (snippet only) |
| Robocorp acquired by Sema4.ai (early 2024); robocorp.com redirects to sema4.ai; open-source RPA Framework remains on GitHub | sema4.ai blog 22 Apr 2024; HTTP 301; github.com/robocorp/rpaframework | Confirmed; **changed** (new row) |

## Rules, risk and governance

| Claim on the page | Source | Status |
|---|---|---|
| RPA works through application user interfaces, similar to a human user | Microsoft Learn; UiPath docs | Confirmed |
| EY: "seen as many as 30 to 50% of initial RPA projects fail" … "isn't a reflection of the technology" | EY "Get ready for robots" (© 2016 EYGM), hosted on EY Ireland's thought-gallery site | Confirmed (not found on ey.com) |
| LinkedIn User Agreement forbids "bots or other unauthorized automated methods to access the Services" | linkedin.com/legal/user-agreement, s.8.2, effective 3 Nov 2025 | Confirmed |
| OWASP 2026 Top 10 for LLM Applications ranks prompt injection first | genai.owasp.org (2026 edition, Aug 2026) | Confirmed |
| GDPR Art 5(1)(c) data minimisation; Art 32 security of processing | legislation.gov.uk | Confirmed |
| UiPath robot accounts; Microsoft dedicated credentials for unattended runs | docs.uipath.com; Microsoft Learn | Confirmed |
| UiPath does not retry business exceptions by default | docs.uipath.com (queues and exceptions) | Confirmed |

## Not stated (unverified or conflicting)

- Power Automate trial length (30 days on the pricing page, 90 on Learn).
- Current Automation Anywhere attended/unattended Bot Runner licence terms (legacy docs, snippet only).
- "Least privilege" as a vendor quote (neither vendor's docs used the phrase; the page states it as our practice).
- A default retention period for desktop flow run history.
- A primary-source standard definition of RPA (IEEE 2755 page has none public; Gartner blocked).
- The date of Blue Prism's WorkHQ rename.

## Not used

Any statistics about Clickmasters, prices for Clickmasters, client names, results, testimonials, certifications or partner status. Competitor statistics from file 02.
