# Fact check: /blog/ai-readiness-assessment-checklist (draft)

- Draft: `content/blog/ai-readiness-assessment-checklist.ts` (unpublished; not registered in `content/blog/index.ts`)
- Checked: 15 Dec 2026. Every third-party claim was checked against the primary source only. Snippets, trade press and secondary summaries were not accepted.
- Method: the NIST PDF was downloaded and searched as text. The gov.uk, ONS, EU AI Act Service Desk, NIST and legislation.gov.uk pages were fetched and searched for the quoted wording.
- Verdicts: **Supported**, **Partly** (true but cut, out of context or overstated), **Not supported**, **Could not open** (removal recommended).

## Summary

| Verdict | Count |
|---|---|
| Supported | 14 |
| Partly | 2 |
| Not supported | 0 |
| Could not open | 1 (ISO/IEC 42001) |
| Unsourced general claims needing softening or a source | 6 (section C) |

**New fact the draft is missing:** on 9 Dec 2026, NIST released a draft update to the AI RMF for public comment (see A1). The published AI RMF 1.0 is still the framework in force, but the draft should say an update is out for comment.

---

## A. Claims attributed to outside bodies

### A1. NIST AI RMF: voluntary, US, January 2023
- **Draft:** "The NIST AI Risk Management Framework, a voluntary US framework published in January 2023, …"
- **Opened:** https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf (cover and p. 2) and https://www.nist.gov/itl/ai-risk-management-framework
- **Verbatim:** PDF cover: "January 2023". PDF: "The Framework is intended to be voluntary, rights-preserving, non-sector-specific, and use-case agnostic". NIST page news item: "NIST Risk Management Framework Aims to Improve Trustworthiness of Artificial Intelligence January 26, 2023".
- **Also on the NIST page (new):** "On December 9, 2026, NIST released the draft Super Intelligence Risk Management Framework (SI RMF) 2.0, the first update to the 2023 AI RMF" … "NIST is soliciting public comments on the new draft until February 8, 2027."
- **Verdict:** Supported, but now incomplete.
- **Corrected sentence:** "The NIST AI Risk Management Framework (AI RMF 1.0), a voluntary US framework published in January 2023, organises AI risk work into four functions: Govern, Map, Measure and Manage. NIST released a draft update for public comment in December 2026; version 1.0 remains the published framework."

### A2. Four functions: Govern, Map, Measure, Manage
- **Opened:** NIST AI 100-1 PDF, section 5.
- **Verbatim:** "the Core is composed of four functions: GOVERN, MAP, MEASURE, and MANAGE."
- **Verdict:** Supported.

### A3. "most users of the AI RMF would start with the MAP function"
- **Draft:** "… and notes that "most users of the AI RMF would start with the MAP function", the step that … A readiness assessment is that first step, sized for a smaller business."
- **Opened:** NIST AI 100-1 PDF, section 5.
- **Verbatim:** "After instituting the outcomes in GOVERN, most users of the AI RMF would start with the MAP function and continue to MEASURE or MANAGE."
- **Verdict:** Partly. The quote cuts off the condition ("After instituting the outcomes in GOVERN"). NIST puts Govern (policies, roles, inventory) first, so calling Map "that first step" overstates it.
- **Corrected sentence:** "… and notes that, once the Govern outcomes are in place, "most users of the AI RMF would start with the MAP function", the step that "establishes the context to frame risks related to an AI system". NIST adds that after Map, users "should have sufficient contextual knowledge about AI system impacts to inform an initial go/no-go decision". A readiness assessment does the same job, sized for a smaller business."
- **Extra verbatim (for the corrected sentence):** "After completing the MAP function, Framework users should have sufficient contextual knowledge about AI system impacts to inform an initial go/no-go decision about whether to design, develop, or deploy an AI system."

### A4. MAP "establishes the context to frame risks related to an AI system"
- **Opened:** NIST AI 100-1 PDF, section 5.2.
- **Verbatim:** "The MAP function establishes the context to frame risks related to an AI system."
- **Verdict:** Supported.

### A5. UK AI Playbook, published February 2025
- **Draft:** "The UK Government's AI Playbook, published in February 2025, …"
- **Opened:** https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government/artificial-intelligence-playbook-for-the-uk-government-html
- **Verbatim:** "Published 10 February 2025". Page metadata: "dateModified": "2025-02-10".
- **Verdict:** Supported. (Low-priority note: the Playbook is written for government departments and public-sector bodies, not businesses. Say so, e.g. "the UK Government's AI Playbook, written for the public sector, …".)

### A6. "must be led by business and user needs, pain points and inefficiencies, not what the technology can do."
- **Opened:** the gov.uk Playbook page above.
- **Verbatim:** "When thinking about how your organisation could benefit from AI, consider the possible situations or appropriate use cases. This must be led by business and user needs, pain points and inefficiencies, not what the technology can do."
- **Verdict:** Supported. The draft's lead-in, "identifying uses for AI", is a fair paraphrase of "consider the possible situations or appropriate use cases".

### A7. NIST: "viable non-AI alternative systems, approaches, or methods"
- **Draft:** "… someone must have checked whether a simpler, non-AI route would do. NIST's framework asks the same, telling teams to consider "viable non-AI alternative systems, approaches, or methods"."
- **Opened:** NIST AI 100-1 PDF, Table 4 (MANAGE).
- **Verbatim:** "MANAGE 2.1: Resources required to manage AI risks are taken into account - along with viable non-AI alternative systems, approaches, or methods - to reduce the magnitude or likelihood of potential impacts."
- **Verdict:** Partly. The words are accurate, but NIST uses them in the Manage function, as a way to reduce the impact of risk. It is not a check before the project starts. "Asks the same" overstates the match.
- **Corrected sentence:** "NIST's framework makes a similar point when it discusses how to reduce an AI system's potential impacts, listing "viable non-AI alternative systems, approaches, or methods" alongside the resources needed to manage AI risks."

### A8. "AI systems heavily rely on the quality and quantity of data to drive accuracy."
- **Opened:** the gov.uk Playbook page above.
- **Verbatim:** "data quantity and quality: AI systems heavily rely on the quality and quantity of data to drive accuracy."
- **Verdict:** Supported.

### A9. ONS, July 2026: lack of expertise is "one of the most cited barriers"
- **Draft:** "The Office for National Statistics reported in July 2026 that a lack of expertise is "one of the most cited barriers" to AI adoption among UK businesses with 10 or more employees."
- **Opened:** https://www.ons.gov.uk/businessindustryandtrade/business/businessservices/articles/artificialintelligenceinukbusinesses/2023to2026
- **Verbatim:** "Release date: 20 July 2026". "41% of UK businesses with 10 or more employees report no barriers to adoption. Among businesses that do report challenges, a lack of expertise is one of the most cited barriers."
- **Verdict:** Supported. Minor precision gap: the figure is among businesses that report barriers.
- **Optional corrected sentence:** "The Office for National Statistics reported in July 2026 that, among UK businesses with 10 or more employees that report barriers to AI adoption, a lack of expertise is "one of the most cited barriers"."

### A10. EU AI Act Article 4, as amended in 2026
- **Draft:** "Article 4 of the EU AI Act, as amended in 2026, requires providers and deployers of AI systems to "take measures to support the development of AI literacy" of their staff and others using AI systems on their behalf."
- **Opened:** https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4
- **Verbatim:** "The text displayed here is based on the EUR-Lex consolidated version of the AI Act as at 27 July 2026. Where shown, "NEW" and "AMENDED" identify passages containing additions or amendments to the original AI Act made by the Digital Omnibus on AI." "AMENDED 1. Providers and deployers of AI systems shall take measures to support the development of AI literacy of their staff and other persons dealing with the operation and use of AI systems on their behalf, … This obligation does not require providers or deployers to guarantee any specific level of AI literacy of any individual."
- **Verdict:** Supported.

### A11. Article 4 "applies to businesses that use AI, not only to those that build it"
- **Opened:** the Article 4 page above. Article 2 (scope) was also opened at https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-2
- **Verbatim:** Art. 4: "Providers and deployers of AI systems shall …". Art. 2(1): "(b) deployers of AI systems that have their place of establishment or are located within the Union; (c) providers and deployers of AI systems that have their place of establishment or are located in a third country, where the output produced by the AI system is used in the Union".
- **Verdict:** Supported. Recommended addition for a US audience: the duty applies to US businesses only when Article 2 brings them into scope.
- **Corrected sentence:** "In the EU this is also a legal duty, and it can reach US businesses with EU operations or whose AI output is used in the EU. …"

### A12. NIST: "Mechanisms are in place to inventory AI systems"
- **Opened:** NIST AI 100-1 PDF, Table 1 (GOVERN).
- **Verbatim:** "GOVERN 1.6: Mechanisms are in place to inventory AI systems and are resourced according to organizational risk priorities."
- **Verdict:** Supported. (The draft's "exactly this kind of record" is acceptable. "A similar record" is safer.)

### A13. GDPR and UK GDPR Article 35: DPIA for high-risk processing using new technologies
- **Draft:** "Under Article 35 of the GDPR and UK GDPR, processing that uses new technologies and is likely to result in a high risk to people's rights needs a data protection impact assessment before it starts."
- **Opened:** UK GDPR: https://www.legislation.gov.uk/eur/2016/679/article/35 . EU text as adopted: https://www.legislation.gov.uk/eur/2016/679/article/35/adopted . EUR-Lex (https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679 and /eli/reg/2016/679/oj/eng) returned empty responses and **could not be opened**.
- **Verbatim (both versions, para. 1):** "Where a type of processing in particular using new technologies, and taking into account the nature, scope, context and purposes of the processing, is likely to result in a high risk to the rights and freedoms of natural persons, the controller shall, prior to the processing, carry out an assessment of the impact of the envisaged processing operations on the protection of personal data."
- **Verdict:** Supported. Note that the UK version shows amendments to Art. 35(4)-(5) by the Data (Use and Access) Act 2025 regulations (S.I. 2026/386), but para. 1 is unchanged. **The `sources` array has no entry for Article 35. Add one** (legislation.gov.uk UK GDPR Art. 35; add EUR-Lex once it opens).
- **Low-priority wording fix:** "Many AI uses involving customer or staff data meet that test" is the draft's own judgement and has no source. Use "may meet that test".

### A14. ISO/IEC 42001 is the international standard for AI management systems
- **Draft:** "For a management-system view, ISO/IEC 42001 is the international standard for AI management systems. Most small businesses will not seek certification, but its structure is a useful checklist."
- **Opened:** https://www.iso.org/standard/42001 (curl: Cloudflare "Just a moment… Enable JavaScript and cookies" challenge. WebFetch: HTTP 403). https://www.iso.org/standard/81230.html (HTTP 403).
- **Verbatim:** none obtainable.
- **Verdict:** **Could not open.** Per the research standard, **remove the ISO sentence and the ISO entry in `sources`**, or have a person open the ISO page in a browser and record a verbatim quote before publishing. The same sentence is also nearly word-for-word on /services/ai-strategy-advisory (see README duplicate check), which is another reason to drop it here.

### A15. NIST: "processes for human oversight"
- **Opened:** NIST AI 100-1 PDF, Table 2 (MAP).
- **Verbatim:** "MAP 3.5: Processes for human oversight are defined, assessed, and documented in accordance with organizational policies from the GOVERN function."
- **Verdict:** Supported.

### A16. UK Playbook: "ensuring that humans validate any high-risk decisions influenced by AI"
- **Opened:** the gov.uk Playbook page above.
- **Verbatim:** "You need to monitor the AI's behaviour and have plans in place to prevent any harmful effects on users. This includes ensuring that humans validate any high-risk decisions influenced by AI and that you have strategies for meaningful intervention."
- **Verdict:** Supported.

### A17. NIST MANAGE 1.1 quote
- **Draft:** "a determination of "whether the AI system achieves its intended purposes and stated objectives and whether its development or deployment should proceed.""
- **Opened:** NIST AI 100-1 PDF, Table 4 (MANAGE).
- **Verbatim:** "MANAGE 1.1: A determination is made as to whether the AI system achieves its intended purposes and stated objectives and whether its development or deployment should proceed."
- **Verdict:** Supported.

---

## B. `sources` array check

| # | Label in draft | URL | Opened 15 Dec 2026 | Action |
|---|---|---|---|---|
| 1 | NIST AI RMF 1.0, NIST AI 100-1 | nvlpubs.nist.gov/…/NIST.AI.100-1.pdf | Yes (PDF) | Keep; set `checked: '2026-12-15'` |
| 2 | NIST: AI Risk Management Framework | nist.gov/itl/ai-risk-management-framework | Yes | Keep; mention the Dec 2026 draft update (A1) |
| 3 | ISO/IEC 42001:2023 | iso.org/standard/42001 | **No (403 / Cloudflare)** | **Remove**, or verify manually in a browser |
| 4 | UK AI Playbook | gov.uk/…/artificial-intelligence-playbook-for-the-uk-government-html | Yes | Keep |
| 5 | EU AI Act Service Desk, Article 4 | ai-act-service-desk.ec.europa.eu/en/ai-act/article-4 | Yes | Keep; add Article 2 if the scope sentence (A11) is added |
| 6 | ONS: AI in UK businesses, 2023 to 2026 | ons.gov.uk/…/artificialintelligenceinukbusinesses/2023to2026 | Yes (release 20 July 2026) | Keep |
| — | *(missing)* GDPR / UK GDPR Art. 35 | legislation.gov.uk/eur/2016/679/article/35 | Yes | **Add** |

All `checked` dates read 2026-12-12. Update them to the date the corrected draft is re-verified.

---

## C. Unsourced general claims (no outside source; soften or source)

| Draft sentence | Problem | Suggested fix |
|---|---|---|
| "Most AI money is lost before anything is built." (intro, first line) | A factual-sounding claim with no evidence | "A lot of AI money is lost before anything is built." or "AI money is often lost before anything is built." |
| "This is where most AI ideas stall" (data section) | Same | "This is where many AI ideas stall" |
| "Informal use with company data is common" | No source. The service page cites the Microsoft/LinkedIn 2024 Work Trend Index for this, but that was not re-verified here | Soften to "Informal use with company data happens in many businesses", or cite the Work Trend Index after opening it |
| "Many business software licences now include AI features." | No source | "Some of the software you already license may include AI features." |
| "Most businesses find one idea that is ready now, one that needs a fix, and a policy they should have written already." (conclusion) | Reads as Clickmasters' experience or results, which the rules don't allow | "Often the result is one idea that is ready now, one that needs a fix, and a policy you should have written already." |
| "That is a normal result." (worked example) | Implies observed results | "That is a common pattern." or "That is not a bad result." |

No unsourced statistics, prices, durations, client names or results for Clickmasters were found. "These bands are the working thresholds we use" describes Clickmasters' method. It agrees with the header note but has not been owner-confirmed, so confirm it with the owner or change it to "These bands are a working method, not a validated industry benchmark".
