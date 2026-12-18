# Fact check: /blog/contract-obligation-tracking (16 Dec 2026)

Article: `content/blog/contract-obligation-tracking.ts`. The article was not edited.

## How I checked

- I downloaded the UK Playbook, the NISTA CMP guidance and the AU guide, using the Wayback copy of the 2025-09 path (capture 28 Jan 2026), and converted each to text with `pdftotext -layout`. I grepped the text for each claim and read the passages around each match.
- I read FAR 52.217-9 from the raw HTML at acquisition.gov, and FAR 17.204 through WebFetch.
- I read the HCR Law article through WebFetch. A direct curl request got a Cloudflare challenge.
- I confirmed the expansion of NISTA on its gov.uk organisation page.
- I checked the dates and weekdays with Python's `datetime`.
- **Not verified:** the live URL the article cites for the AU guide (`.../2026-11/australian-contract-management-guide-august-2025.pdf`). The earlier fetch was blocked (403), and my own status check was not permitted in this session.

## Issues

### 1. FAR 52.217-9: the 60-day default applies to the wrong notice (MUST FIX)

- **Article (Notice periods section):** "The US federal clause for extending a contract, FAR 52.217-9, leaves the notice period blank, with 60 days as the default only if no other number is inserted."
- **Source (FAR 52.217-9(a), Mar 2000):** "The Government may extend the term of this contract by written notice to the Contractor within _____ [insert the period of time within which the Contracting Officer may exercise the option]; provided that the Government gives the Contractor a preliminary written notice of its intent to extend at least _____ days [60days unless a different number of days is inserted] before the contract expires. The preliminary notice does not commit the Government to an extension."
- **Problem:** the clause has two blanks. The exercise period has no default. The 60-day default applies only to the *preliminary notice of intent* to extend. The article reads as though the notice period itself defaults to 60 days.
- **Replacement:** "The US federal clause for extending a contract, FAR 52.217-9, leaves both the exercise period and the advance notice of intent blank, to be filled in for each contract. Only the preliminary notice has a fallback: 60 days before expiry if no other number is inserted."
- The sources label "(notice period blank, 60-day default)" should become "(exercise period and preliminary-notice period blank; 60-day default for the preliminary notice)".

### 2. FAQ: "In England and Wales" is not in the source (SHOULD FIX)

- **Article (FAQ "What happens if you miss…"):** "In England and Wales, for example, courts generally apply notice clauses strictly, so a late notice may not be valid."
- **Source (HCR Law, 19 Nov 2026):** "The courts generally expect businesses to stick to what they have agreed. Notice clauses are therefore applied strictly, and getting the detail slightly wrong can mean the notice is not valid at all." The article body names no jurisdiction. The only mention is the footer: "Registered in England number OC382982."
- **Problem:** the FAQ states a jurisdiction-specific legal position that the source does not state, and it gives no attribution.
- **Replacement:** "A UK law firm notes that courts generally apply notice clauses strictly, so a notice that is late or given the wrong way may not be valid."

### 3. "Exit planning" 12 to 18 months before expiry (SHOULD FIX)

- **Article:** "UK government guidance suggests starting exit planning about 12 to 18 months before expiry for public contracts, depending on size and complexity."
- **Source (UK Playbook, printed p.56):** "Start the exit process early (approximately 12 to 18 months prior to the contract expiry date) depending on size and complexity of the contract". Printed p.55 says: "Exit should be planned for before the contract is awarded … If exit is only being considered near contract end, it is too late."
- **Problem:** the Playbook says planning starts before award. The 12 to 18 months applies to the exit *process*.
- **Replacement:** "UK government guidance for public contracts suggests starting the exit process about 12 to 18 months before expiry, depending on size and complexity."

### 4. "Let and forget" paraphrase shifts the meaning (SHOULD FIX, minor)

- **Article:** "…describes a 'let and forget' culture, where contracts get too little time and skill once they are awarded."
- **Source (UK Playbook, Key policy 3, printed p.10):** "Historically, contract management has been under-valued and underfunded, leading to a `let and forget' culture that neglects the necessary investment in time, resource, and skills."
- **Replacement:** "The UK Cabinet Office's Contract Management Playbook describes a 'let and forget' culture, in which contract management has been undervalued and underfunded, with too little investment in time, resources and skills."

### 5. Centralising records: UK spelling and a stretched link (SHOULD FIX)

- **Article:** "A register that needs manual updates from five systems will drift. The UK playbook makes the same point about centralising records so they are not lost across personal drives."
- **Source (UK Playbook, Key objective 4, printed p.15):** "Centralising these records in an auditable, consistent format is crucial for transparency and accountability … This approach prevents records from being lost or scattered across personal drives".
- **Problems:** "centralising" is UK spelling, and the site uses US spelling. Also, the Playbook makes a related point about central, auditable records. It does not make "the same point" about manual updates causing drift.
- **Replacement:** "A register that needs manual updates from five systems will drift. The UK playbook makes a related point: centralizing records in one auditable format keeps them from being lost or scattered across personal drives."

### 6. The AU guide URL was not verified (SHOULD FIX before publishing)

- The article links `https://www.finance.gov.au/sites/default/files/2026-11/australian-contract-management-guide-august-2025.pdf`. Neither I nor the evidence pass could open it. All AU quotes were checked against the August 2025 edition at `/2025-09/Australian-Contract-Management-Guide-August_2025.pdf` (Wayback, 28 Jan 2026).
- **Action:** open the 2026-11 URL in a normal browser. Confirm that it returns the August 2025 edition and that the definition, the "Warning: Once a contract has expired…" box and the measurement, assessment and adjustment table are unchanged. If it does not load, link the 2025-09 path or the Wayback capture. The sources label already notes that the quotes were checked against the archived copy, which is good.

### 7. Optional hedges (OK as written; optional polish)

- "Australian guidance warns that failing to act on known underperformance can weaken your rights over time." The guide supports this (s3.2: "an entity cannot reserve its rights forever. At some point, an entity will be taken to have waived its rights"; s3.5: "If you fail to address the non-performance with the supplier, it could inadvertently cause a waiver"). Optionally add "depending on the contract and the applicable law".
- "Remedies such as service credits apply only where the contract provides for them." This sits in a paragraph about the AU guide, but the support comes from the UK Playbook (printed p.53: "they can only be applied where they are provided for in the contract"). It is accurate as general guidance. Optionally attribute it: "UK guidance notes that service credits can only be applied where the contract provides for them."
- "That default applies to US federal contracts that use the clause, and to nothing else." This is fine once item 1 is fixed. "and to nothing else" is a little absolute; "and is not a general rule" is softer.

## Worked example: arithmetic and weekdays (all CONFIRMED)

- Friday 31 Dec 2027 minus 90 days = Saturday 2 Oct 2027. Correct.
- Thu 1 Jul, Mon 2 Aug, Wed 1 Sep, Fri 17 Sep, Fri 24 Sep, Fri 1 Oct, Sat 2 Oct and Fri 31 Dec 2027 are all correct weekdays.
- Fri 1 Oct is 91 days before 31 Dec, so "about three months earlier" holds.
- The OB-017 row, "Received by 1 Oct 2027", matches the safe target.
- "on one common reading" and "confirms it with legal" hedge the counting rule well.

## Confirmed claims

- **AU definition** (AU guide, printed p.5): "all the activities undertaken by an entity, after the contract has been signed or commenced, to manage the performance of the contract … and to achieve the agreed outcomes". Leaving out "or commenced" is acceptable.
- **"Let and forget"** is the UK Playbook's exact phrase (printed p.10; also in the Foreword).
- **Obligations matrix** (UK, printed p.47): "captures each obligation, for both the supplier and the contracting authority, detailing the `who, what, where and when'". Calling the contracting authority "the buyer" is fair.
- **RACI** (UK, printed p.46): "At the commencement of a contract a RACI matrix should be agreed to make it clear where the responsibility for delivering on contract obligations lies". This also covers the FAQ wording.
- **Handovers in both guides:**
  - UK, printed p.10: "When a contract manager changes, thorough handovers and comprehensive, up-to-date documentation are essential". There is also a "Conduct thorough handovers" section.
  - AU, s3.3: "it is imperative that a handover is conducted between the outgoing and incoming Contract Managers".
- **NISTA expansion:** "National Infrastructure and Service Transformation Authority" is correct (gov.uk organisation page heading).
- **NISTA guidance is PFI-specific** (the "NISTA PFI guidance" header). It confirms the three parts: "An obligations matrix (enabling compliance and tracking). A contract calendar (enabling forward planning and scheduling)." It also says "schedule time-based actions using the calendar" and "The contract is always authoritative" (p.8). "Long-term PFI contracts" is a fair description.
- **HCR Law** (19 Nov 2026):
  - "If that window is missed, the contract rolls over"
  - "Notice clauses are therefore applied strictly"
  - "Check whether the deadline refers to sending or receiving"
  - "at least a month before the window closes"
  - "more than one person is responsible"
  - "Many commercial contracts … renew automatically", which supports the article's "Many commercial contracts renew automatically".
  - Describing HCR Law as "a UK law firm" is fine.
- **FAR 17.204(b):** "The contract shall state the period within which the option may be exercised."
- **AU options:**
  - "Normally, the contract will state the timeframe or date…". This matches the article's "usually states".
  - "Warning: Once a contract has expired, you cannot exercise an unused option to extend, or vary the contract." (s3.7 and s3.12)
- **AU performance management:** the measurement, assessment and adjustment table (s3.4) matches the article's definitions.
- **AU "own side" caution:** "Sometimes a supplier's apparent underperformance can be caused by the procuring entity".
- **UK KPIs** (printed p.50): "More than 10 to 15 KPIs could lead to over-complicated contracts and ambiguity with suppliers." Quoted accurately.
- **Source metadata:**
  - The UK Playbook is "Produced by Cabinet Office", March 2026.
  - NISTA: "Published 2026".
  - HCR date: 19 Nov 2026.

## Overgeneralization and spelling scan

- Government guidance is framed as guidance, and NISTA is labeled PFI. The FAR is labeled US federal, and the 12 to 18 months is labeled UK public contracts. The text says there is no universal notice period. The only lapses are items 1 to 3 above.
- **US/UK spelling:** "centralising" on line 353 is the only UK spelling in the article body; see item 5. "Centre of Excellence" in the NISTA source label is a proper name, so leave it. "prioritize" and "judgment" are already US spelling.
- **Unsupported claims:** none found in the factual statements. The intro ("Most contract problems start after the signatures") and the RACI, metrics and workflow tables are labeled editorial or illustrative and need no source.
