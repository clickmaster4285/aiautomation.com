# Fact-check: /blog/processes-suitable-for-rpa (12 Dec 2026)

File checked: content/blog/processes-suitable-for-rpa.ts. All nine primary sources in `sources` were opened on 12 Dec 2026 with WebFetch. None failed.

Apostrophes: the post uses curly apostrophes (’) inside quotes where Microsoft Learn and MuleSoft use straight ones ('). This is a typographic difference only. It is not counted as "Wording off".

## 1. Third-party claims and quotations

| # | Claim (short) | Location | Source URL | Verdict | Exact source wording or note |
|---|---|---|---|---|---|
| 1 | "RPA enables the automation of applications that don't have an API that can be used for such automation tasks." | What makes a process suitable | https://learn.microsoft.com/en-us/training/modules/robotic-process-automation/1-introduction | Confirmed | Verbatim. Page updated 27 Oct 2026. |
| 2 | Desktop flows automate "legacy applications, such as terminal emulators, modern web and desktop applications, Excel files, and folders" | What makes a process suitable | https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction | Confirmed | Verbatim excerpt from "It allows you to automate both legacy applications, such as terminal emulators, modern web and desktop applications, Excel files, and folders." Updated 24 Aug 2026. |
| 3 | Desktop flows work through "application UI elements, images, or coordinates" | What makes a process suitable | same as #2 | Confirmed | "You can interact with the machine by using application UI elements, images, or coordinates." |
| 4 | Microsoft "sets out the order of preference": "If a connector isn't available, you can create a custom connector if the service has a modern REST API. If an API isn't available, then Power Automate for desktop flows are available." | Gate 1 | same as #1 | Confirmed | Verbatim. Calling it an "order of preference" and saying "the bot comes last" are fair readings of the sequence. |
| 5 | Desktop flows can be used "where an API is available, but the API doesn't expose all operations that are available in the application's UI." | Gate 1 | same as #1 | Confirmed | Verbatim excerpt from "Desktop flows can also be used for situations where an API is available, but the API doesn't expose all operations that are available in the application's UI." |
| 6 | LinkedIn User Agreement: members must not "Use bots or other unauthorized automated methods to access the Services" (section 8.2) | Gate 2; sources label | https://www.linkedin.com/legal/user-agreement | Confirmed | Section 8.2 "Don'ts", item 13: "Use bots or other unauthorized automated methods to access the Services, add or download contacts, send or redirect messages, ..." The quote cuts off mid-sentence without an ellipsis, which is acceptable. Effective 3 Nov 2025. |
| 7 | MuleSoft: "A process is costly if either one manual execution takes a lot of time or if it is carried out very often." | Factor 1 | https://docs.mulesoft.com/rpa-manager/processevaluation-consider | Confirmed | Verbatim. |
| 8 | UiPath defines a business exception as "an error rooted in the fact that certain data which the automation project depends on is incomplete or missing" | Factor 4 | https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/business-exception-vs-application-exception | Confirmed | Verbatim: "A Business Exception describes an error rooted in the fact that certain data which the automation project depends on is incomplete or missing." |
| 9 | "Retrying will not fix those" | Factor 4 | same as #8 | Confirmed | "Retrying the transaction does not yield any chance of solving the issue"; "By default, Orchestrator does not retry transactions which are failed due to Business Exceptions." |
| 10 | MuleSoft: "You can only automate a process if it always runs predictably, that is, if it is stable." | Factor 5 | same as #7 | Confirmed | Verbatim. The source puts *stable* in italics. |
| 11 | UiPath Automation Hub scores feasibility from "Process Stability" and "Applications Stability" | Seven factors, vendor paragraph | https://docs.uipath.com/automation-hub/automation-cloud/latest/user-guide/information-about-the-detailed-assessment-algorithm | Confirmed | Feasibility is a yes/no result built from those two factors. |
| 12 | UiPath: automation potential from how structured the input data is, "Process Variability" and "The input has a high level of digitization" | Seven factors, vendor paragraph | same as #11 | Confirmed | The factors are "Degree to which the input data is structured", "Process Variability" and "The input has a high level of digitization". |
| 13 | SS&C Blue Prism's Process Assessment Tool assesses "automation readiness and potential business value" | Seven factors, vendor paragraph | https://documentation.blueprism.com/pat/en-us/pat-about.htm | Confirmed | "...simplifies the task of assessing and qualifying processes for automation readiness and potential business value". The page names it "Blue Prism's Process Assessment Tool (PAT)". |
| 14 | Automation Anywhere's four questions: "Is the process repetitive?" "Is it high-volume?" "Is it a rule-based process?" "Is it prone to human error?" | Seven factors, vendor paragraph | https://www.automationanywhere.com/company/blog/rpa-thought-leadership/discovering-what-to-automate-with-rpa | Confirmed | Verbatim. The source is a 2020 blog post (Semyon Sergunin, 25 Jun 2020), not an assessment tool. The post calls it a "shorter test", which is fine. |
| 15 | "The seven factors here add the two that cost small businesses most after launch: exceptions and screen changes." | Seven factors, vendor paragraph | none | Not supported | No source says these two cost small businesses the most. The sentence also contradicts #11: UiPath already scores Process Stability and Applications Stability, so screen stability is not an addition to "the vendors' tools". |
| 16 | UiPath Automation Hub "labels an idea 'Easy' if the result is between 65% and 100%, 'Medium' between 35% and 65% and 'Difficult' below 35%" | Scoring sheet | same as #11 | Wording off | The bands are correct, but they classify the **Ease of Implementation** result, not the idea as a whole. Source: "Easy" if the result is between 65%-100%; "Medium" difficulty if the result is between 35%-65%; "Difficult" if the result is between 0%-35%. |
| 17 | "MuleSoft's criteria run from 2 to 5 levels" | Scoring sheet | https://docs.mulesoft.com/rpa-manager/processevaluation-configure | Wording off (minor) | The number of levels is something you set. Source: "Move the slide control to the right to increase the number of gradations of the criterion step by step from 2 to 5." |
| 18 | "The higher the level, the better the rating for the process automation's feasibility respectively benefits." | Scoring sheet | same as #17 | Confirmed | Verbatim. |
| 19 | Attended is "quicker to set up and easier to supervise"; unattended "needs a dedicated machine and closer monitoring"; "attended is usually the safer start" | H3 "Does it need a person at the keyboard?" | none | Not supported (general claim) | There is no source for this. It is broadly reasonable, but "dedicated machine" is overstated. Power Automate unattended runs need a machine with no user signed in during the run, and that machine can be a shared VM or part of a machine group. Soften the wording. |
| 20 | Unattended runs need "A machine ... physical or virtual, that nobody else uses" | Estimate the return, list | none | Not supported (general claim) | Same issue as #19. The requirement is that no one is signed in while the bot runs, not that nobody else ever uses the machine. |
| 21 | Licences are "Per user, per bot or per run, depending on the platform" | Estimate the return, list | none | Not supported (unsourced, plausible) | This matches common models: Power Automate has per-user, per-bot (Process) and pay-as-you-go plans; UiPath licenses per robot or user. No price is given, and the post tells readers to check the vendor page. Low risk. |
| 22 | An application on "a virtual desktop the bot cannot read" | Processes not to automate | none | Not supported (unsourced, plausible) | Written as a condition ("cannot read"), so it is not a factual claim about any one platform. Low risk. UiPath's own algorithm counts "% of Applications accessed via a thin client" as a factor, which supports the point. |
| 23 | An API integration "is faster and does not break when a button moves"; a bot on a connectable system "costs more to run and breaks more often" | Gate 1; Processes not to automate; FAQ "RPA or API" | none | Not supported (general claim, low risk) | This is standard practice guidance and matches Microsoft's connector-first order (#4). No change needed. |
| 24 | Image text (matrix) | Matrix figure | n/a (scripts/content-images/pages/blog-processes-suitable-for-rpa.mjs) | Confirmed | The kicker reads "Illustrative example, not a client case". Plotted points A 19/16 h, B 15/20 h, C 13/30 h and D 11/6 h fall in the quadrants the alt text names (threshold: score 16, 10 h a month). |

## 2. Company claims and the illustrative example

- **No invented Clickmasters results, clients, prices, durations, statistics, certifications or partnerships** appear in the post.
- **Service claims match the service page:**
  - "assessment is the first stage": stage 1 is discovery and process assessment.
  - "sets out each stage, with what we do, what you provide and what you get": the service page heading is "RPA Implementation Stages: What We Do, What You Provide, What You Get".
  - "consulting, development, implementation and managed support, so bots are monitored and fixed when screens change": this matches the service page's managed RPA section.
- **Audit claim matches the audit page:** the free audit "maps one workflow and shows where the time goes" matches app/free-automation-audit ("We map one workflow with you, show where the hours go").
- **The illustrative label is clear wherever the example's numbers appear:**
  - Excerpt: "an illustrative freight forwarder".
  - Intro: "an illustrative freight forwarder".
  - Callout title above the score table: "Illustrative example, not a client case", plus "Every name, number and score below is illustrative."
  - Matrix figure alt text: "illustrative example".
  - Matrix image kicker: "Illustrative example, not a client case".
  - ROI callout title: "Illustrative arithmetic for candidate A (your figures go here)".
- **Minor gap:** the paragraph under "Score against hours" ("as candidate C shows") sits in a different H3 from the callout. It is covered by the figure label and the alt text, so no change is required.

## 3. Arithmetic

| Candidate | Vol | Rules | Input | Exc. | Stable | Apps | Mistake | Sum | Post total |
|---|---|---|---|---|---|---|---|---|---|
| A | 2 | 3 | 3 | 3 | 3 | 3 | 2 | 19 | 19 OK |
| B | 3 | 3 | 3 | 2 | 1 | 1 | 2 | 15 | 15 OK |
| C | 3 | 2 | 1 | 1 | 3 | 2 | 1 | 13 | 13 OK |
| D | 1 | 1 | 2 | 1 | 3 | 2 | 1 | 11 | 11 OK |

**Hours:** 16 h/month x 12 = 192 h/yr (OK). 2 h/month x 12 = 24 h/yr (OK). 192 - 24 = 168 h freed (OK).

**Consistency against the post's own scoring sheet:**
- A: Apps 3 means one or two applications (spreadsheet plus freight system). OK.
- B: Apps 1 means five or more (four carrier sites plus own system). OK.
- C: Apps 2 means "Three or four" applications. The row only names PDFs keyed into a system, which would be two applications (score 3, total 14). This can stay as is if C also involves email and a customs portal, but the row does not say so. See the Optional list.

## Required changes

1. **Unsupported "cost small businesses most" claim, which also contradicts UiPath's stability factors** (Seven factors, vendor paragraph).
   - Current: `The seven factors here add the two that cost small businesses most after launch: exceptions and screen changes.`
   - Replacement: `The seven factors here also score the exception rate and the stability of each screen separately, because those two drive most of the upkeep once a bot is live.`
   - If even "drive most of the upkeep" is too strong, use: `The seven factors here also score the exception rate and screen stability as separate factors, because both keep costing time after launch.`

2. **UiPath bands apply to Ease of Implementation, not to "an idea"** (Scoring sheet paragraph).
   - Current: `UiPath’s Automation Hub, for example, labels an idea "Easy" if the result is between 65% and 100%, "Medium" between 35% and 65% and "Difficult" below 35%.`
   - Replacement: `UiPath’s Automation Hub, for example, rates an idea’s ease of implementation "Easy" if the result is between 65% and 100%, "Medium" between 35% and 65% and "Difficult" below 35%.`

3. **MuleSoft levels are configurable** (Scoring sheet paragraph).
   - Current: `MuleSoft’s criteria run from 2 to 5 levels, where "The higher the level, the better the rating for the process automation’s feasibility respectively benefits."`
   - Replacement: `MuleSoft lets you set each criterion to between 2 and 5 levels, where "The higher the level, the better the rating for the process automation’s feasibility respectively benefits."`

4. **Unattended machine requirement is overstated** (H3 "Does it need a person at the keyboard?").
   - Current: `A task that runs on a schedule with nobody signed in (unattended) needs a dedicated machine and closer monitoring.`
   - Replacement: `A task that runs on a schedule with nobody signed in (unattended) needs a machine where no one is using the session while it runs, usually a higher license tier, and closer monitoring.`
   - If the license point should not be made without a source, use: `... needs a machine where no one is using the session while it runs, and closer monitoring.`

5. **Same overstatement in the ROI list** (Estimate the return).
   - Current: `'**A machine** for unattended runs, physical or virtual, that nobody else uses.'`
   - Replacement: `'**A machine** for unattended runs, physical or virtual, that is free of signed-in users while the bot runs.'`

## Optional

1. Candidate C "Apps" score. Either name the applications in the row, e.g. `C. Customs data keyed from supplier invoice PDFs (email, PDF, freight system, customs portal)`, or change Apps from `2` to `3` and the total from `**13**` to `**14**`. If you change the total, update the matrix figure (script line 119 and the alt text "C scores 13") to match. Candidate C stays in the same quadrant either way, because 14 is below the threshold of 16.
2. Attended "is quicker to set up and easier to supervise": add "usually" (`is usually quicker to set up and easier to supervise`), because no source is cited.
3. Use straight apostrophes inside the Microsoft and MuleSoft quotes (`don't`, `isn't`, `doesn't`, `application's`, `automation's`) for strict verbatim matching, if the house style allows it.
4. Add an ellipsis at the end of the LinkedIn quote (`"Use bots or other unauthorized automated methods to access the Services ..."`), since the source sentence continues.
5. Re-verify all quotes on the publish date, as the research notes require.
