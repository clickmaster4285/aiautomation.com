# 01 — Page audit (before the rewrite)

**URL:** `/services/robotic-process-automation`. Audited 5 Dec 2026 from `content/services/robotic-process-automation.ts` (previous version in git history).

## Live metadata before

| | Value | Issue |
|---|---|---|
| Title | Robotic Process Automation Services and Solutions \| Clickmasters AI (68) | Too long; likely truncated |
| Meta | Robotic process automation (RPA) services: implementation, robotic process automation as a service, contact center bots and RPA for ERPs and legacy systems. Start with one workflow. (184) | Too long; keyword list rather than a description |
| H1 | Robotic Process Automation (RPA) Services for Repetitive Digital Tasks | OK |
| Template | default (`ServiceTemplate`) | No contents bar, figures or tones |
| Size | about 3,700 words, 22 sections, 13 FAQs | Long, but heavy keyword stuffing ("robotic RPA services", "robotics process automation services", "robotic process automation services: automation") |
| In-copy links | 0 | No links to the pillar, siblings or products |

## Factual claims before, and what happened to each

| Claim | Source on site | Verdict |
|---|---|---|
| Five reviews attributed to named people (Hiroshi Tanaka, Elena Petrova, Carlos Mendez, Amara Okafor, Wei Zhang) | none | **Removed.** These are unverifiable testimonials with personal names, a high risk if not real |
| Three case studies (invoice processing, HR onboarding "from hours to minutes", ticket routing) | none | **Removed** (unnamed, unsourced) |
| "USA-based support" | not on the About page | **Removed** (unapproved company claim) |
| "Made a noticeable difference within weeks" | none | **Removed** |
| Benefits list ("once took hours can be completed much faster") | none | **Replaced** by after-launch measures |
| "Vendor-neutral … not partnerships or commissions" | — | **Kept in spirit** ("we choose the platform by fit"), without the commission claim. [CONFIRM] |
| RPA as a service: hosted, monitored bots on a monthly plan, a written service level, fixes when screens change, exit path | existing page | **Kept**, rewritten. [CONFIRM] that this offer still stands |
| Implementation: dedicated machine, credentials stored securely, exceptions, supervised go-live, take over stalled bots | existing page | **Kept** and made central ("production bot vs demo"; "Rescue and take over") |
| Contact centre: lookups, after-call work, updates, refunds; bots never speak to customers | existing page | **Kept**, condensed into one section |
| Four engagements (pilot, department rollout, RPAaaS, advisory) | existing page | **Kept** as five: pilot, RPAaaS, rescue and take over, advisory, plus the audit. "Department rollout" was merged into RPAaaS and the pilot |
| Six-step delivery | similar to the site's six phases | **Aligned** with the six phases and gates |

The hero image `/images/robotic.png` is no longer used by this page. The file was not deleted.

## 11 Dec 2026 re-audit (before the revision)

Brief reported GSC 8 impressions, 0 clicks. Inspected the content file, the pillar components, the local build and the live page.

- **Live page = the 5 Dec rewrite.** No case studies or testimonials exist on the live page or in the code; the brief's "duplicate case studies and testimonials" describe the pre-5 Dec page.
- **Apparent duplication** in a text extraction is the marquee strip (four copies, three `aria-hidden`) and the shared table component (desktop table plus mobile cards). Both are intended; neither was changed.
- **Title** "Robotic Process Automation (RPA) Services" split the primary phrase (scorer: primary keyword not in title).
- **Gaps against the brief:** no section listing the five services; no department use cases with human-review points; comparison limited to API/RPA/AI; attended vs unattended only in a paragraph; no Blue Prism or Robocorp status; no platform-type guidance; process lacked "what you provide" and deliverables; governance missing audit logs, approval checkpoints, backup, retention and change management; no return formula; CTA did not say what to prepare.
- **Score:** 87/100 (`seo-score-svc.mjs`): fails on title phrase, URL slug and secondary keyword coverage (4/9).
