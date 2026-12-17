# Changes: /services/robotic-process-automation (third pass)

Date: 17 December 2026.

- **Branch:** `seo/rpa-audit-2026-12-17`.
- **Status:** not committed, pushed or deployed.
- **Scope:** the RPA content file only, plus reports. The branch also carries the uncommitted BPA third pass, including the shared form fix described in section 3.

## 1. Files

| File | Change |
|---|---|
| `content/services/robotic-process-automation.ts` | Edited (72 insertions, 62 deletions across the RPA file and the shared form, per `git diff --stat`) |
| `components/products/ProductLeadForm.tsx` | **Not changed in this pass.** It carries the BPA-pass fix; re-tested here (section 3) |
| `reports/robotic-process-automation/*.md` | New: six reports |

**Content preserved:** 91.1% of the live page's 8-word passages remain in the final page. Words: 9,232 live → 9,535 final.

## 2. Content changes, by issue (issue numbers from initial-audit.md)

| # | Before | After |
|---|---|---|
| R1 | The offer had three names: "Book a Free RPA Consultation", "free review" and "free consultation" (4 times) | **One name everywhere:** "free automation audit", matching the destination page, nav, contents bar, mobile bar and form: <br>• hero stat: "A free 30-minute automation audit of one process: bot, integration or leave it" <br>• hero and closing buttons: "Book a Free Automation Audit" <br>• ways-to-work option: "Free automation audit (RPA feasibility check)" <br>• new FAQ, "What happens in the free automation audit?": 30 minutes on one process; what to send; API and import check; exceptions and access; the answer and, if there is a fit, a proposal. Not a technical audit, no system access, nothing built, no obligation. FAQ count 18 → 19 |
| R2 | 2016 EY statistic: "30 to 50% of initial RPA projects fail" | Replaced with an unquantified explanation of why projects stall: wrong task, no production set-up, nobody owning the bot. Each is linked to the controls on the page. EY source removed |
| R3 | Freelancers: "Monitoring, credentials and fixes… are often outside the engagement" | "Scope varies by engagement: agree up front who handles monitoring, credentials and fixes after a screen change." |
| R4 | Use-case rows stated no benefit | Last column renamed "Sent to a person, and the result". Each row ends with "Result: …", describing what the bot is designed to do. The subheading states these are not client outcomes |
| R5 | Separate H2 "RPA in the Contact Center" | Merged into the use-case table as row 11 (attended bot for lookups and after-call work; refunds and credits prepared for a person to approve). Links kept. H2s 25 → 24 |
| R7 | "RPA service provider", "legacy system automation" and "desktop automation" missing or weak | Used once each where they read naturally: <br>• "Most RPA service providers start from the bot." <br>• "Where RPA fits best: desktop automation, portal work and legacy system automation" <br>No other keyword insertions |
| R8 | Platform details | Four corrections, all on official sources (see platform-verification.md): <br>• Power Automate prices labelled US list prices that vary by region <br>• attended and unattended licence types named <br>• Automation Anywhere licensing corrected <br>• Automation Anywhere cloud licensing FAQ added to sources |
| — | Worked example, step 7 | Starts "**Log and report:**", so the step reads as a labelled card |

**Kept unchanged:**
- the H1 ("Robotic Process Automation Services for Legacy Systems and Portals")
- the API-first positioning
- the worked example (labelled as an illustration)
- the security, reliability and managed RPA sections
- the cost section (platform licensing kept separate from implementation)
- title and meta description (already as the brief suggested)

Section tones were reassigned in order after the removed section, so backgrounds still alternate.

## 3. Shared form (carried from the BPA pass, re-tested here)

- **Label:** "Phone, with country code". **Placeholder:** "+1, +44 or +92 and your number".
- **Accepts** any international format with 7–15 digits (the E.164 maximum). Rejects anything else, with a message that asks for the country code.
- **Unchanged:** the endpoint, payload and `generate_lead` tracking.

**Test on this page:** production build, 390 and 1440 px. CRM requests were intercepted and answered locally, so **no lead was sent**. Result: 14/14 pass.
- **Blocked:** "abc", "12345", a 16-digit number.
- **Sent:** +44, +1, +92 and a local 0300 number, with an unchanged payload; `generate_lead` fired.

## 4. Not changed (and why)

| Item | Reason |
|---|---|
| URL slug | Changing it would break the existing URL and links. This is the only score-script check that fails |
| Global nav "Get an Automation Consultation", "Clickmasters" spelling, `og:site_name` | Global settings, outside this page's scope |
| Mobile bar "audit of one workflow" (the page says "process") | Shared component used on every pillar page |
| Customer evidence, a named reviewer, certifications, managed-service terms, prices | Owner facts. Nothing invented |
