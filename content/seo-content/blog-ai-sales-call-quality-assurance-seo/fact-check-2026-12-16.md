# Fact check: AI sales call quality assurance (16 Dec 2026)

Article: `content/blog/ai-sales-call-quality-assurance.ts`. Independent check. Each source was fetched again on 16 Dec 2026; the claims were not taken from `06-evidence.md`.

How each source was read:
- Fetched directly with curl and full text read: Microsoft transparency note, AWS Call Analytics, McHugh (Europe PMC full-text XML; the PMC page also returned 200), Zheng et al. (arXiv abs page and v4 PDF), NIST AI 600-1 PDF, NIST AI 100-1 PDF, Gong, both HubSpot pages, Cornell 18 U.S.C. 2511, flsenate.gov 934.03, legislation.gov.uk 22A and 22C (XML), AI Act Explorer Annex III and Article 113.
- Mäntyvaara et al. (Array): ScienceDirect returned **403**. I checked it through OpenAlex (the abstract, rebuilt from its word index), Crossref (metadata: CC BY 4.0 version-of-record licence, vol. 30, article 100755) and OpenAlex citation data.
- ICO monitoring workers: ico.org.uk returned **403** (a Cloudflare challenge) to curl and to WebFetch. I read the text from Wayback Machine snapshots: the hub page (4 Dec 2026) and the subpage "data-protection-and-monitoring-workers" (28 Nov 2026).
- Regulation (EU) 2026/1744: neither the AI Act Explorer Article 113 page nor EUR-Lex names the amending act (EUR-Lex returned 202 with an empty body). The European Parliament Legislative Train page, read through WebFetch and "updated as of 20/11/2026", confirms the regulation: "Regulation (EU) 2026/1744 ... of 8 July 2026", "published in the Official Journal of the EU on 24 July 2026", and "2 December 2027 for stand-alone high-risk AI systems". The article does not name the regulation number. It only says "As amended in 2026", which is accurate.

## Claims table

| # | Claim (article) | Source | Verdict | Fix |
|---|---|---|---|---|
| 1 | Microsoft lists overlapping speech, background noise, unfamiliar vocabulary and accents among causes of lower accuracy | MS STT Transparency Note | Verified. The note lists "Non-speech noise", "Overlapped speech", "Vocabularies" (jargon not in the model) and "Accents" under "Many factors can lead to a lower accuracy" | None |
| 2 | "you should expect a certain level of inaccuracy" | MS note | Verified verbatim | None |
| 3 | Test on real calls from your own setting | MS note: "conduct your own evaluations..."; "actual voice inputs that were collected in your applications in production" | Verified (faithful paraphrase) | None |
| 4 | Speaker labels are generic and "cannot be used to identify individuals." | MS note (Unsupported uses: Guest1, Guest2... randomly assigned) | Verified verbatim, in context | None |
| 5 | "audio data that contains a person speaking is personal information." | MS note | Verified verbatim (the page capitalizes "Audio") | Optional O7: the article's lead-in "Recordings and transcripts are personal data" goes beyond the quote, which covers audio only |
| 6 | Amazon Transcribe call analytics only supports two-channel audio, agent on one channel and customer on the other | AWS Call Analytics | Verified verbatim | None |
| 7 | McHugh: percent agreement does not account for chance; "may overestimate the true agreement among raters" | McHugh 2012 (Conclusion) | Verified. The source reads "It thus may overestimate the true agreement among raters" | None |
| 8 | "calculate both percent agreement and kappa" | McHugh 2012 | Verified verbatim ("Perhaps the best advice for researchers is to...") | None |
| 9 | When agreement is low, "retrain raters or redesign the instruments." | McHugh 2012 | Verified. McHugh says this about a kappa below 0.60 ("Such a finding requires action to either retrain raters or redesign the instruments") | None |
| 10 | "Those thresholds were written for health research" | McHugh 2012 | Partly. The health-research framing is correct (the abstract refers to "health related studies" and "healthcare studies"). But the article never states any threshold, so "Those thresholds" points at nothing | **Required R1** |
| 11 | McHugh's paper is a "widely cited review" | OpenAlex (24,643 citations) | Verified that it is widely cited. It is a "Lessons in biostatistics" tutorial article, so "review" is loose | Optional O8 |
| 12 | "researchers studying AI judges found verbosity bias"; quote "longer, verbose responses, even if they are not as clear, high-quality, or accurate." | Zheng et al. 2023 (sec. 3.3, Table 3) | Partly. The quote is verbatim but cut before "as shorter alternatives", which drops the comparison. On "found": the paper says "all LLMs may be prone to verbosity bias though GPT-4 defends significantly better than others". Under the repetitive-list attack, GPT-4 failed 8.7% of the time, against 91.3% for Claude-v1 and GPT-3.5. That was 2023 models judging chatbot answers. "Found" with no hedge overstates the result | **Required R2** |
| 13 | Array paper: 2026, open access, Mäntyvaara and colleagues, 5,183 Finnish B2B sales calls | Crossref/OpenAlex | Verified. Crossref shows CC BY 4.0 for the version of record and vol. 30 (2026). The abstract reads "5183 Finnish B2B sales calls". Authors: Mäntyvaara, Nevalainen, Glavatskiy, Heikkonen | None |
| 14 | "a 78.4% AUC for predicting a 60-second window for real-time guidance" | OpenAlex abstract: "Temporal prediction identifies a 60-second optimal intervention window, achieving 78.4% AUC for reliable real-time guidance." | Partly. The model does not "predict a window". Its temporal prediction identifies a 60-second intervention window, and the 78.4% AUC belongs to that model | **Required R3** |
| 15 | "a bias audit across salesperson groups" | Abstract: "bias auditing demonstrates equitable performance across salesperson groups (FPR disparity = 0.027)" | Verified (the article's wording is neutral) | Folded into R3 |
| 16 | NIST: confabulation is "the production of confidently stated but erroneous or false content" | NIST AI 600-1 | Verified verbatim | None |
| 17 | "NIST's AI Risk Management Framework expects processes for human oversight to be defined and documented" | NIST AI 100-1, MAP 3.5: "Processes for human oversight are defined, assessed, and documented in accordance with organizational policies from the GOVERN function." | Partly. The wording drops "assessed". "Expects" also makes a voluntary framework's outcome sound like a requirement | **Required R9** |
| 18 | Gong: AI can suggest an answer "the reviewer can keep or change", or score matching calls automatically without manual review | Gong "Create a scorecard" | Verified. The page reads "Gong AI analyzes the transcript and suggests an answer the reviewer can keep or change" and "Turn on Automatic review to have Gong AI score matching calls without manual review" | None |
| 19 | In HubSpot, automatic call transcription depends on the user's seat type | HubSpot "Review call recordings and transcripts" | Verified: "Only recordings made by users with assigned Sales Hub or Service Hub Professional or Enterprise seats will be automatically transcribed." | None |
| 20 | HubSpot lets you set a recording consent message for inbound callers | HubSpot "Manage call settings and preferences" | Verified: "Customize the recording consent message that plays before an inbound caller is connected to your reps." | None |
| 21 | Federal law: not unlawful "under this chapter" to intercept a call where one party has given prior consent, unless for a criminal or tortious purpose | 18 U.S.C. 2511(2)(d) (Cornell LII) | Verified as a faithful paraphrase. It leaves out "not acting under color of law" and "a party to the communication", and both omissions are acceptable. The jurisdiction (US federal) is stated | None |
| 22 | Florida requires that "all of the parties to the communication have given prior consent" | Fla. Stat. 934.03(2)(d) (2025) | Verified verbatim. Strictly, (2)(d) makes interception lawful when all parties consent; it is not written as a "requires" clause | Optional O4 |
| 23 | UK data protection law restricts significant decisions taken with "no meaningful human involvement" and requires safeguards to obtain human intervention and contest | UK GDPR Art 22A (linked); safeguards are in Art 22C | Partly. The quote is verbatim on 22A, but 22A only holds definitions. The safeguards (representations, human intervention, contest) are in **22C(2)(b)-(d)**, which the article neither links nor lists. "Restricts" fits 22B (special category data); 22C requires safeguards rather than restricting | **Required R4** (reword, link 22C, add source) |
| 24 | ICO expects employers to tell workers about monitoring before it starts | ICO monitoring workers (Wayback, 28 Nov 2026 subpage) | Verified: "you must provide information about it to your workers before you begin monitoring"; "Apart from in very exceptional circumstances where covert monitoring is justified, you must inform workers about any monitoring." | None |
| 25 | ICO expects employers "to consider a data protection impact assessment" | Same | Partly. This understates the guidance: "In some circumstances you must carry out a DPIA before carrying out monitoring. Even if you are not required to carry one out, you should still do so." | **Required R5** |
| 26 | EU AI Act lists AI intended "to monitor and evaluate the performance and behaviour" of workers among high-risk use cases | AI Act Explorer, Annex III point 4(b) | Verified verbatim ("...of persons in such relationships", meaning work-related relationships). The article already hedges scope ("a legal question") | None |
| 27 | As amended in 2026, obligations for these systems apply from 2 December 2027 | AI Act Explorer Art 113, marked "amended": "(i) 2 December 2027 as regards AI systems classified as high-risk pursuant to Article 6(2) and Annex III"; EP Legislative Train confirms Reg. (EU) 2026/1744 of 8 July 2026, OJ 24 July 2026 | Verified. The linked page does not name 2026/1744 or the year of amendment; the EP page does | None (optional: cite EUR-Lex once it loads) |
| 28 | Invented statistics | Whole article | None found. The only figures are the Array abstract numbers, the fictional examples and the illustrative weights | None |
| 29 | Voice agent evaluates human reps | Whole article | Not claimed. The article says explicitly: "A voice agent does not, by itself, evaluate your human reps." | None |
| 30 | Illustrative weights labeled and sum to 100 | Scorecard table | Verified: the caption reads "weights are examples, not a benchmark", and 10+25+15+10+15+10+15 = 100, with disclosures as pass/fail | None |
| 31 | Five results used consistently | Whole article | Verified: the five results are listed, and the CRM field lists the same five. No "four" anywhere | None |
| 32 | Fictional rep "Jordan" in the coaching example vs the worked example | Internal | Wrong (contradiction). In the coaching section, Jordan's gap is *needs confirmed* across 8 calls, coached on confirming needs, and reviewed "two weeks later" on the "next three" calls. In the worked example, the same Jordan is coached on *next step*, with "6 of Jordan's last 10" and "three weeks later" on the "next four" calls. Readers will read these as one person with conflicting histories | **Required R6** |
| 33 | Worked example step 11: Jordan approves the next step "send pricing by Friday" | Internal | Wrong (contradiction). The next step was scored *partly met*. The evidence record (fictional call, quote at 31:42, matching the 32-minute call) says "no date, owner or specific action was agreed". Writing a dated next step to the CRM conflicts with that result | **Required R7** |
| 34 | Worked example criteria vs discovery scorecard | Internal | Partly. Step 6/8 cover opening, discovery questions, needs confirmed, accurate claims, next step and qualification. "Relevant answers" and "Required disclosures" from the scorecard are not mentioned | Optional O2 |
| 35 | "The AI did the transcription matching..." | Internal | Partly. The phrase reads as a typo (missing comma). The walk-through table also assigns matching to "Workflow" and transcription to "Speech-to-text", not "the AI" | Optional O3 |
| 36 | US spelling | Whole article | One British spelling outside quotes: "Inbound enquiry" (call-type table header). "agrees an agenda" is British usage. "behaviour" appears only inside the EU quote, which is fine. "organisations" appears only in the ICO URL, which is fine | **Required R8**; Optional O1 |
| 37 | Legal statements have jurisdiction | Privacy section | Verified for the US federal, Florida, UK and EU statements. The FAQ "Some laws restrict decisions made without meaningful human involvement" names no jurisdiction | Optional O5 |
| 38 | FAQ claims supported in body | FAQs | Mostly verified. "through the CRM's API" (FAQ 9) is not in the body, which only says "CRM automation". "let them see and challenge the evidence" (FAQ 10) is partly in the body ("can see the evidence", and contest under UK law) | Optional O6 |
| 39 | Sources listed but unused or mislabeled | Sources array | All 16 sources are used in the body, and labels match their pages. After R4, UK GDPR Art 22C must be added | Part of R4 |

## Required fixes

Old text is quoted exactly as it appears in the `.ts` source, including the curly quotes and apostrophes used there.

**R1. McHugh "Those thresholds" points at nothing (line ~371)**

Old:
```
Those thresholds were written for health research, so set your own acceptance levels before go-live.
```
New:
```
McHugh’s suggested cut-offs, such as treating a kappa below 0.60 as inadequate agreement, were written for health research, so set your own acceptance levels before go-live.
```
(Source: "any kappa below 0.60 indicates inadequate agreement among the raters".)

**R2. Zheng: hedge "found" and finish the quote (lines ~375-377)**

Old:
```
researchers studying AI judges found [verbosity bias](
```
New:
```
researchers testing 2023 AI judges found they may be prone to [verbosity bias](
```
Old:
```
'), a preference for “longer, verbose responses, even if they are not as clear, high-quality, or accurate.” In a sales call, that could mean rewarding the rep who talks most.
```
New:
```
'): favoring “longer, verbose responses, even if they are not as clear, high-quality, or accurate as shorter alternatives.” In a sales call, that could mean rewarding the rep who talks most.
```

**R3. Array paper AUC paraphrase (line ~383)**

Old:
```
Its abstract reports a 78.4% AUC for predicting a 60-second window for real-time guidance, and a bias audit across salesperson groups.
```
New:
```
Its abstract reports that a temporal prediction model identified a 60-second intervention window for real-time guidance, with 78.4% AUC, and that a bias audit found equitable performance across salesperson groups.
```

**R4. UK GDPR: link the safeguards to Article 22C (lines ~567-569, plus a constant and a source entry)**

Old:
```
UK data protection law also restricts significant decisions taken with [“no meaningful human involvement”](' +
            UK_GDPR_22A +
            '), and requires safeguards that let people obtain human intervention and contest the decision.
```
New:
```
Under UK data protection law, a decision is solely automated when there is [“no meaningful human involvement”](' +
            UK_GDPR_22A +
            '), and significant decisions of that kind need [safeguards](' +
            UK_GDPR_22C +
            ') that let people make representations, obtain human intervention and contest the decision.
```
Add after the `UK_GDPR_22A` constant:
```
const UK_GDPR_22C = 'https://www.legislation.gov.uk/eur/2016/679/article/22C';
```
Add after the 22A source entry:
```
    { label: 'UK GDPR Article 22C (legislation.gov.uk)', url: UK_GDPR_22C, checked: '2026-12-16' },
```

**R5. ICO DPIA understated (line ~567)**

Old:
```
expects employers to tell workers about monitoring before it starts, and to consider a data protection impact assessment.
```
New:
```
expects employers to tell workers about monitoring before it starts. It says a data protection impact assessment is sometimes required before monitoring, and should be carried out even when it is not.
```

**R6. Two different histories for the fictional "Jordan" (line ~427)**

Old:
```
A hypothetical example: across eight discovery calls, a fictional rep, Jordan, meets the discovery-question criterion
```
New:
```
A hypothetical example: across eight discovery calls, a fictional rep, Alex, meets the discovery-question criterion
```
Old:
```
the manager reviews Jordan’s next three discovery calls for that one criterion.
```
New:
```
the manager reviews Alex’s next three discovery calls for that one criterion.
```

**R7. Dated next step written to the CRM although the next step was only partly met (lines ~519 and ~526)**

Old:
```
'Call type, results, evidence link and review status saved; Jordan approves the next step: “send pricing by Friday”'
```
New:
```
'Call type, results, evidence link and review status saved; Jordan approves the follow-up commitment “send pricing information”; the next-step field stays open until a date is agreed with Sam'
```
Old:
```
People made the judgments that mattered: the uncertain criterion, the coaching priority and the next step written to the deal.
```
New:
```
People made the judgments that mattered: the uncertain criterion, the coaching priority and what was written to the deal.
```

**R8. British spelling (line ~310, table header)**

Old:
```
'Inbound enquiry'
```
New:
```
'Inbound inquiry'
```

**R9. NIST AI RMF MAP 3.5 paraphrase (lines ~581-583)**

Old:
```
NIST’s AI Risk Management Framework expects [processes for human oversight](' +
```
New:
```
NIST’s voluntary AI Risk Management Framework lists, as one outcome, that [processes for human oversight](' +
```
Old:
```
') to be defined and documented.
```
New:
```
') are defined, assessed and documented.
```

## Optional fixes

- **O1.** Line ~235, discovery scorecard: `'States the purpose and agrees an agenda'` → `'States the purpose and agrees on an agenda'` (US usage).
- **O2.** Line ~514, worked example step 6: `'Opening met; discovery questions met; needs confirmed not met; accurate claims met; next step partly met'` → `'Opening met; discovery questions met; needs confirmed not met; relevant answers met; accurate claims met; next step partly met; required disclosures not applicable'`. This covers every criterion on the scorecard.
- **O3.** Line ~526: `The AI did the transcription matching, first-pass scoring and evidence gathering.` → `Software did the transcription, matching, first-pass scoring and evidence gathering.`
- **O4.** Line ~541: `Florida, for example, requires that [` → `Florida, for example, generally makes interception lawful only when [`. Florida has other narrow exceptions in 934.03(2), so "requires" is slightly absolute.
- **O5.** FAQ 10: `Some laws restrict decisions made without meaningful human involvement.` → `Some laws, such as UK data protection law, require safeguards for significant decisions made without meaningful human involvement.`
- **O6.** FAQ 9: `Usually, through the CRM’s API or a workflow tool.` is not in the body. Either add one sentence to the CRM section, for example "Most CRMs accept these fields through their API or a workflow tool.", or reword the FAQ to `Usually, through a CRM automation workflow.`
- **O7.** Line ~549: `Recordings and transcripts are personal data.` → `Recordings and transcripts usually contain personal data.` The Microsoft quote covers audio only.
- **O8.** Line ~369: `in a widely cited review` → `in a widely cited paper`. It is a "Lessons in biostatistics" tutorial article, not a systematic review.
