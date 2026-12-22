# Competitor and SERP research: user access review automation

Researched 22 December 2026 with the session's US web search tool and a fetch agent. Pages were read for analysis only. No wording, structure or examples were copied.

## SERP shape

Searches used:
- user access review automation
- how to automate user access reviews across applications
- user access recertification process
- access review vs access certification difference how often
- Microsoft Entra access reviews if reviewers don't respond settings

What ranks:
- **Microsoft Learn:** Entra deploy, create and perform access reviews.
- **Identity, GRC and integration vendors:** Drata, Delinea, CyberArk, Tray, Ping, Secureframe, Zluri, Lumos, Pathlock, ManageEngine, Okta, Radiant Logic.
- **Non-vendor sources:** ISACA Journal, IDPro Body of Knowledge, TechTarget.

## Pages read (11 of 11 loaded)

Pages: Ping, Secureframe, Delinea, Zluri (multi-app), Lumos, ISACA 2019, IDPro BoK, TechTarget, Okta, Drata, Tray.

8 of the 11 are vendor pages with product calls to action. ISACA, IDPro and TechTarget are not.

## Gaps (counts across the 11 pages)

- **Inherited or nested group access:** 0 pages. **Failed or partial removals:** 0.
- **Shared or generic accounts:** 0. **Employee ID vs email as the matching key:** 0. **HR-to-account matching:** 1 (Tray).
- **Metrics with formulas:** 0.
- **Verification that a removal took effect:** 3 (Delinea, TechTarget, Tray).
- **What happens when reviewers don't respond:** 1 (Tray). The other 10 say nothing.
- **Self-review / conflict of interest:** 2. **Service accounts:** 2. **Apps without APIs:** 2 explicit.
- **Review frequency stated as law without citation:** Zluri (SOX quarterly) and TechTarget ("mandatory"). This article states no frequency as a legal requirement.
- **Statistics:** Ping's 74% (no source), Delinea's "up to 80%" (interviews), and Zluri's integration count (unnamed analysis). None are used here.

## What the article adds

- A matching order: employee ID, then IdP immutable ID, then normalized email, then a controlled username with a second field. An exception queue catches the rest, and display names are never trusted.
- Owner and review rules for service, shared, guest and break-glass accounts, plus NIST's guidance on shared authenticators.
- "Silence is not approval", with Microsoft's documented non-response options and warning.
- Verification as its own stage. It covers nested groups (Microsoft's documented limitation) and SCIM's 204 response with no body, and treats "partially removed" as a status.
- Twelve metrics with formulas, including a bulk-approval signal and repeat findings.
- An illustrative multi-app example: a cover assignment that outlived its purpose, a nested-group partial removal, and a rejected API change handled as an IT exception.
