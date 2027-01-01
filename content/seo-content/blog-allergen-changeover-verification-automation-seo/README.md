# /blog/allergen-changeover-verification-automation: research record

Written 1 Jan 2027, then re-researched and rewritten the same day. Article: `content/blog/allergen-changeover-verification-automation.ts`. Images: `public/images/blog/allergen-changeover-verification-automation/` (banner, workflow, workflow-mobile, all SVG).

## 1. Decision

| Item | Value |
|---|---|
| URL | `/blog/allergen-changeover-verification-automation` (not in the live sitemap before this work) |
| Title | Allergen Changeover Automation Guide \| Clickmasters |
| H1 | Allergen Changeover Automation: Cleaning Verification Before Restart (the brief's title is 88 characters; the limit in `types.ts` is 70) |
| Category | Business Process Automation |
| Primary keyword | allergen changeover |
| Supporting keywords | allergen changeover procedure, allergen cleaning verification, allergen cleaning validation, allergen cleaning procedure, allergen cross-contact prevention, allergen control program, pre-operational inspection |
| Audience | US food and beverage manufacturers: QA, sanitation, production, compliance |
| Intent | Informational and procedural, with commercial investigation of software |
| Angle | One record that ties the previous run, next run, evidence and release together, and what happens to it when the schedule changes or a check fails |

## 2. Query evidence (Google US autocomplete, 1 Jan 2027)

Suggestions show that people search a phrase, not how many. Volume, difficulty and CPC were unavailable (Ubersuggest is not signed in), so none is stated.

| Seed | Relevant suggestions |
|---|---|
| allergen changeover | allergen changeover procedure |
| allergen changeover automation | none |
| allergen cleaning | validation, procedure, food industry, validation report, validation protocol |
| allergen cleaning verification | verification, validation, validation report, validation protocol |
| allergen control | program, plan, in food manufacturing, sop, procedure |
| allergen cross contact | prevention, meaning, fda |
| pre operational inspection | checklist, food (the rest are mostly forklifts) |

## 3. Competitors

Read through a page reader that summarizes, so "missing" means not found in that reading.

| Page | Strong at | Missing |
|---|---|---|
| FoodReady (product) | Allergen matrix, checklists, record attached to both lots | Failed-check workflow, schedule changes |
| Certdox | Documentation burden | Release criteria, failed checks, schedule changes |
| OxMaint | Swab-gated release, QA sign-off, retest | Rescheduling, who may override |
| iFactory | Photo, sign-off and lab result per changeover | Schedule change during cleaning, release authority |
| Fabrico | Validation methods, line clearance | Failure handling, roles. One ppm calculation is inconsistent |
| Cambridge Environmental | Hold, reclean, retest, authorized release | Schedule changes, who authorizes. Canadian context |
| Harmony AI (meat and poultry) | Steps with a release gate | Failed checks, re-sequencing |

## 4. Gaps filled

- A changeover record bound to two run numbers, so it cannot be reused for another pair.
- What happens when the schedule, recipe or line changes during cleaning, backed by FDA's own sequence example.
- No federal allergen threshold exists, so the plant must define and justify its criteria.
- Inspection as a gate before reassembly.
- Failed checks: correction or corrective action, affected lots "from cleanup to cleanup", and missed step or ineffective procedure.
- The hook effect: a heavily loaded allergen strip can look negative.
- Regulation, draft guidance, seafood guidance, industry guidance, certification and facility rules labeled separately.

## 5. Overlap check

Checked the live blog sitemap (125 URLs) and searched the repository for allergen terms. There was no article, only incidental mentions.

| Existing page | Already owns | Treatment here |
|---|---|---|
| manufacturing-production-rescheduling-automation | What runs next | Linked from the scheduling section |
| manufacturing-nonconformance-capa-automation | Investigation and CAPA | Linked from stage 9 |
| equipment-calibration-management-automation | Instrument status | Linked from stage 6 |
| employee-training-compliance-automation | Training records | Linked from stage 4 |
| document-extraction-accuracy | Testing AI extraction | Linked from the AI section |

Only the headings of the neighbouring manufacturing posts were compared, not their full text.

## 6. Facts checked on 1 Jan 2027

| Source | How it was checked |
|---|---|
| FDA Chapter 11, Food Allergen Program | PDF read in full. **Draft, nonbinding.** A Federal Register notice of 23 Oct 2026 (91 FR 66798) still lists it as draft |
| FDA Fish and Fishery Products guidance, Appendix 10 (Aug 2019) | PDF read in full. Seafood HACCP guidance, nonbinding |
| FoodDrinkEurope guidance, version 2 (Mar 2022) | PDF read in full in the first session. European industry guidance |
| Sharma, Ma and Luccioli 2023, FDA recalls FY2013 to 2019 | Paper read in full |
| 21 CFR 117.5, .135, .150, .160, .165, .170, .305, .315 and 101.91 | Cornell LII pages, read through a summarizing reader, because eCFR blocked access |
| FDA food allergies page | Nine major allergens |
| Ross and others 2020, hook effect in lateral flow tests | **Search excerpts only.** The full text was blocked. It tested hazelnut and peanut strips |

- Part 117 does not require validation of allergen controls (117.160(c)). Do not change this to "FDA requires validation".
- The article uses 25.3% (wrong label or wrong package, 326 of 1,286 recalls with a known root cause). The better-known 71.1% covers all labeling errors, including label content, which a changeover check would not catch.
- Not used: the Université Laval / Food Allergy Canada guide (file too large to read). Certification scheme texts were not read, so the article says to check the current code.
- Our own reasoning, not sourced: the profile comparison, status table, roles, system table, KPI definitions and every scenario.
- Left out on purpose: cleaning times, temperatures and concentrations, and vendor savings claims.

## 7. Checks

| Check | Result |
|---|---|
| ESLint (article, index, image script) | Pass after the rewrite |
| Title, H1 and meta description | Unchanged by the rewrite; within the limits in `types.ts` |
| Internal link targets | Present in the repository |
| Type check and production build | Not run: the commands were not permitted in the session |
| Page render, SVG render, JSON-LD validation | Not run |
| Share image (og.webp) | Not generated; the site default is used until the image script is run and ogImage is set |
| Length | Estimated at 4,300 words with tables and FAQs (source file: about 5,800 words including code, alt text and source list). Still above the 2,800 to 3,500 target, because of the sections the brief requires |

## 8. Next

1. Have a PCQI or food safety specialist review the article, especially stages 8 to 10.
2. Run the build, and check the page and diagram on desktop and mobile.
3. Check whether FDA has finalized Chapter 11, and update the wording if so.
4. Add volume and difficulty when Ubersuggest is available.
