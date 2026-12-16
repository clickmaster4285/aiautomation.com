# 06 Evidence: AI sales call quality assurance

Collected 2026-12-16. Workflow covered: recording -> transcription and speaker diarization -> call-type classification -> scorecard -> evidence-backed criterion scores -> human calibration -> coaching -> CRM -> reporting; plus privacy and consent.

How quotes were captured:
- **Verbatim (full text)**: page or PDF text downloaded with `curl` (arXiv PDF via `pdftotext`, NIST PDFs via `pdftotext`, Europe PMC full-text XML, law.cornell.edu HTML, legislation.gov.uk XML, flsenate.gov HTML, artificialintelligenceact.eu HTML, OpenAlex/Crossref API JSON) or returned in full by the fetch tool (Microsoft Learn transparency note, AWS docs). Safe to quote as written.
- **Short exact quotes (as returned)**: the fetch tool returned short quoted sentences, not the full page (Google Cloud, Microsoft Learn quickstart, Gong, HubSpot, Deepgram, European Parliament legislative train). Treat as exact but re-check wording on the live page before publishing.
- **SEARCH SNIPPET ONLY**: the page itself did not load (HTTP 403 or JS-rendered); text comes from search-result excerpts. Paraphrase only, or re-check on the live page before quoting.

General rule for the article: transcription, diarization and scoring accuracy depend on **audio, channel setup, language, vendor, model and configuration**; say "in Amazon Transcribe Call Analytics..." not "AI QA tools do X". Every legal point depends on **jurisdiction and facts**; this is not legal advice.

---

## 1. Research paper: Mäntyvaara et al. (2026), Array

- Requested URL: https://www.sciencedirect.com/science/article/pii/S2590005626000780 : **failed (HTTP 403)**.
- DOI: https://doi.org/10.1016/j.array.2026.100755
- Fallbacks tried: University of Turku repository (utupub.fi handle 11111/60438) **403**; UTU research portal **bot-blocked**; Theseus repository copy (handle 11111/137001) **403**; SSRN preprint (abstract_id 6025619, DOI 10.2139/ssrn.6025619) **403**; Elsevier text-mining API **400 (needs API key)**; Unpaywall lists no PDF URL. Browser-impersonating downloads were not attempted (blocked by policy).
- What loaded: **Crossref API** (metadata), **OpenAlex API** (metadata + abstract), **Semantic Scholar API** (metadata), **Unpaywall API** (OA status).

Verified metadata (Crossref/OpenAlex/Semantic Scholar):
- Title: "AI-assisted sales coaching framework: Empirically-derived models for B2B communication analysis"
- Journal: *Array* (Elsevier BV), ISSN 2590-0056; volume 30, article number 100755; issue date July 2026 (Crossref). OpenAlex publication date 2026-03-23 (likely online date); Crossref CC BY licence start 2026-03-12. **Received/accepted/online dates not verified on the publisher page.**
- Authors (Crossref): Joona Mäntyvaara, Paavo Nevalainen, Kirill Glavatskiy, Jukka Heikkonen. Affiliations (OpenAlex, not publisher page): University of Turku (Mäntyvaara, Nevalainen, Heikkonen); University of Newcastle, Australia (Glavatskiy).
- Licence: CC BY 4.0, gold open access; journal in DOAJ. Copyright line (Crossref): "© 2026 The Author(s). Published by Elsevier Inc."
- Funders listed (OpenAlex): Business Finland, Turun Yliopisto (University of Turku), University of Newcastle Australia. Not checked on the paper.
- A preprint version exists on SSRN (10.2139/ssrn.6025619), same title and authors.

Abstract (verbatim via OpenAlex; OpenAlex reconstructs the publisher abstract, so re-check punctuation; "4.3 ×" had a garbled multiplication sign in the API output):
1. "This research addresses the design challenge of integrating multimodal communication analytics into AI-assisted coaching systems suitable for real-time deployment."
2. "Drawing on analysis of 5183 Finnish B2B sales calls, this study provides the first empirically-grounded design specifications for multimodal sales coaching by unifying graph-theoretic conversation analysis, temporal prediction, and rejection modeling."
3. "Network analysis reveals that successful conversations exhibit 4.3 × lower structural density (0.0224 vs. 0.0960) while covering broader topic ranges, establishing conversational efficiency rather than complexity as a guiding design principle."
4. "Temporal prediction identifies a 60-second optimal intervention window, achieving 78.4% AUC for reliable real-time guidance."
5. "Rejection modeling achieves 95.7% AUC with interpretable early-warning signals validated through SHAP analysis."
6. "These findings are operationalized through evidence-based quality indicators spanning acoustic, semantic, and linguistic modalities, supported by computationally efficient formulations suitable for real-time processing."
7. "Duration-matched validation confirms threshold robustness independent of call length, and bias auditing demonstrates equitable performance across salesperson groups (FPR disparity = 0.027)."
8. "The framework provides validated design specifications aligned with EU AI Act compliance provisions, demonstrating how multimodal communication analytics can be transformed into deployable coaching systems."

Could NOT verify (full text unavailable):
- Methodology details beyond the abstract: how "successful" calls were defined, how rejection was labelled, train/test split, model types, recording/transcription pipeline, number of salespeople or companies, time period, language handling.
- Whether the 5,183 calls were from one company or many; call type (cold calls vs other).
- **Stated limitations**: not seen. Nothing about limitations can be attributed to the paper.
- Whether the paper uses human QA scorers, inter-rater agreement, or scorecards (abstract does not say).
- Peer-review dates.

Safe to use as: "A 2026 open-access study in *Array* (Mäntyvaara et al.) analysed 5,183 Finnish B2B sales calls and reports..." with the abstract numbers attributed and scoped (Finnish B2B calls; AUC figures are model-discrimination metrics on their dataset, not accuracy of QA scoring). Good for: research is early and dataset-specific; real-time coaching designs exist; the authors frame bias auditing and EU AI Act alignment as design requirements. **Do not** describe its limitations, methods, or generalisability beyond the abstract.

---

## 2. Speech-to-text and diarization docs

### 2a. Microsoft, Transparency Note: Speech to text (Azure Speech in Foundry Tools)
- URL: https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/speech-service/speech-to-text/transparency-note
- Publisher: Microsoft Learn. Date: page metadata `updated_at` 2026-12-16 (likely a build timestamp; treat as "current as of Dec 2026")
- Status: loaded, verbatim (full text returned)

Quotes:
1. (Diarization) "Diarization answers the question of who spoke and when. It differentiates speakers in an audio input based on their voice characteristics."
2. (WER) "Word error rate (WER) is the industry standard to measure speech to text accuracy."
3. (WDER) "Word diarization error rate (WDER) counts the number of errors on the words assigned to the wrong speaker compared to the ground truth."
4. "Many factors can lead to a lower accuracy in transcription:" followed by: Acoustic quality; Non-speech noise; "**Overlapped speech:** There might be multiple speakers within range of an audio input device, and they might speak at the same time."; Vocabularies ("If a word that doesn't exist in a model appears in the audio, the result is an error in transcription."); Accents; Mismatched locales; Insertion errors.
5. "Because of these acoustic and linguistic variations, you should expect a certain level of inaccuracy in the output text when you design an application."
6. "Conversation transcription: Although there is no limitation on the numbers of speakers in the conversation, the system performs better when the number of speakers is under 30."
7. "Conversation transcription on prerecorded events: The system will perform better if all speakers are in the same acoustic environment"
8. (Unsupported use) "The Speech service is not designed to provide diarization with speaker recognition, and it cannot be used to identify individuals."
9. "For each conversation transcription, the assignment of Guest1, Guest2, Guest3, and so on, will be random."
10. "The performance of speech to text will vary depending on the real-world uses and conditions that you implement."
11. "To ensure optimal performance in your scenario, you should conduct your own evaluations of the solutions you implement by using speech to text."
12. "A test voice dataset should consist of actual voice inputs that were collected in your applications in production."
13. (Human-in-the-loop) "Keep a human-in-the-loop and include human oversight as a consistent pattern area to explore."
14. (Consent) "This includes understanding your obligations under privacy and communication laws, including national and regional privacy, eavesdropping, and wiretap laws that apply to your jurisdiction."
15. "Audio data that contains a person speaking is personal information."
16. "Speech to text is not intended to be used for covert audio surveillance purposes"
17. Lists "Call center transcriptions" and "transcribing call center recordings to gain insights into customers and call center agent performance" as use cases.

Safe to use as: the strongest primary vendor statement that ASR accuracy drops with audio quality, noise, overlapping speech, jargon, accents and wrong locale; diarization labels are generic (Guest1/Guest2) and do not identify who the person is, so the pipeline must map speaker labels to rep vs prospect separately; test on your own production calls; keep human oversight; respect wiretap/consent laws.

### 2b. Microsoft Learn, Real-time diarization quickstart
- URL: https://learn.microsoft.com/en-us/azure/ai-services/speech-service/get-started-stt-diarization
- Status: loaded; short exact quotes (as returned)
- Quotes: "Diarization distinguishes between the different speakers who participate in the conversation." / "Speakers are identified as Guest-1, Guest-2, and so on, depending on the number of speakers in the conversation." / "You might see `Speaker ID=Unknown` in some of the early intermediate results when the speaker isn't yet identified."
- Safe to use as: real-time speaker labels can be "Unknown" early; supports "real-time scoring needs a settle step".

### 2c. Amazon Transcribe, Partitioning speakers (diarization)
- URL: https://docs.aws.amazon.com/transcribe/latest/dg/diarization.html
- Publisher: AWS documentation. Date: none shown
- Status: loaded, verbatim
- Quotes: "With speaker diarization, you can distinguish between different speakers in your transcription output." / "Amazon Transcribe can differentiate between a maximum of 30 unique speakers and labels the text from each unique speaker with a unique value (`spk_0` through `spk_29`)."
- The page **does not** state accuracy figures or overlap/audio-quality caveats.
- Safe to use as: speaker labels are anonymous (spk_0...), with a 30-speaker maximum.

### 2d. Amazon Transcribe, Call Analytics
- URL: https://docs.aws.amazon.com/transcribe/latest/dg/call-analytics.html
- Status: loaded, verbatim
- Quotes:
  1. "Call Analytics is designed specifically for call center audio and automatically provides you with valuable data relating to each call and each participant."
  2. "Call Analytics only supports two-channel audio, where an agent is present on one channel and a customer is present on a second channel."
  3. (Use case) "Ensure regulatory compliance or adherence to company policy: Set keywords and phrases for company-specific greetings or disclaimers to verify that your agents are meeting regulatory requirements." (links removed)
  4. (Use case) "Use call characteristics (non-talk time, talk time, interruptions, voice loudness, talk speed) and sentiment analysis to determine if customer issues are being appropriately resolved during the call." (links removed)
  5. "If using categories, you must create all desired categories before starting a Call Analytics transcription. Any new categories cannot be applied to existing transcriptions."
  6. "Input files for post-call analytics jobs cannot be greater than 500 MB and must be less than 4 hours."
  7. "Use PII redaction in your transcription output or audio file to help protect customer privacy." (link removed)
- Safe to use as: record rep and customer on separate channels where possible (dual-channel avoids relying on diarization); rules/categories as a deterministic layer; PII redaction exists in this product. AWS's framing is contact-centre, not B2B sales specifically.

### 2e. Google Cloud Speech-to-Text, Detect different speakers
- URL: https://docs.cloud.google.com/speech-to-text/docs/multiple-voices (redirected from cloud.google.com)
- Status: loaded; short exact quotes (as returned). Title/date not captured.
- Quotes: "detects when speakers change and labels by number the individual voices detected in the audio." / "The transcription result tags each word with a number assigned to individual speakers." / "You must set the `min_speaker_count` and `max_speaker_count` values" / "Cloud STT V2 supports speaker diarization for the `Recognize` and `BatchRecognize` methods."
- Paraphrase: V2 streaming does not support diarization (returns INVALID_ARGUMENT); language availability varies. The page says nothing about accuracy, audio quality or overlap.
- Safe to use as: speaker labels are numbers, not identities; speaker-count settings must be configured; feature availability varies by API version and language.

### 2f. Deepgram, "What is speaker diarization?" (VENDOR BLOG; flag)
- URL: https://deepgram.com/learn/what-is-speaker-diarization
- Date: published August 16, 2022; last modified May 30, 2025 (as returned)
- Status: loaded; short exact quotes (as returned)
- Quotes: "If voices are too similar, the embedder may not differentiate between them." / "smaller segments produce less informative representations." / "it is also hard for people to decide who's talking from a very short clip."
- Safe to use as: secondary, vendor explanation that similar voices and short turns cause diarization errors. Prefer Microsoft 2a for the main claim.
- AssemblyAI: not fetched.

---

## 3. Inter-rater agreement: McHugh (2012)

- Citation: McHugh ML. "Interrater reliability: the kappa statistic." *Biochemia Medica* (Zagreb) 2012;22(3):276-282. PMCID PMC3900052; PMID 23092060. DOI 10.11613/BM.2012.031 (resolves in Crossref, publisher Croatian Society for Medical Biochemistry and Laboratory Medicine).
- URL: https://pmc.ncbi.nlm.nih.gov/articles/PMC3900052/
- Status: verbatim (Europe PMC full-text XML + abstract via Europe PMC API)

Quotes:
1. (Abstract) "Measurement of the extent to which data collectors (raters) assign the same score to the same variable is called interrater reliability."
2. (Abstract) "traditionally it was measured as percent agreement, calculated as the number of agreement scores divided by the total number of scores."
3. (Abstract) "In 1960, Jacob Cohen critiqued use of percent agreement due to its inability to account for chance agreement."
4. (Abstract) "He introduced the Cohen's kappa, developed to account for the possibility that raters actually guess on at least some variables due to uncertainty."
5. (Abstract) "Like most correlation statistics, the kappa can range from -1 to +1."
6. (Abstract) "Cohen's suggested interpretation may be too lenient for health related studies because it implies that a score as low as 0.41 might be acceptable."
7. "Study designs typically involve training the data collectors, and measuring the extent to which they record the same scores for the same phenomena."
8. "Perfect agreement is seldom achieved"
9. "many texts recommend 80% agreement as the minimum acceptable interrater agreement."
10. "any kappa below 0.60 indicates inadequate agreement among the raters and little confidence should be placed in the study results."
11. "Such a finding requires action to either retrain raters or redesign the instruments."
12. Table 3 levels: .60-.79 Moderate; .80-.90 Strong; above .90 Almost Perfect (lower bands: None, Minimal, Weak).
13. (Conclusion) "Its key limitation is that it does not take account of the possibility that raters guessed on scores. It thus may overestimate the true agreement among raters."
14. (Conclusion) "The kappa was designed to take account of the possibility of guessing, but the assumptions it makes about rater independence and other factors are not well supported, and thus it may lower the estimate of agreement excessively."
15. (Conclusion) "Perhaps the best advice for researchers is to calculate both percent agreement and kappa."

Safe to use as: calibration method for QA (human-human and human-AI); percent agreement overstates agreement because it ignores chance; report both; low agreement means retrain raters or redesign the scorecard. **McHugh's thresholds are proposed for health research**; present them as a reference point, not a sales-QA standard.

---

## 4. LLM-as-judge limits and AI risk

### 4a. Zheng et al. (2023), "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena"
- URL: https://arxiv.org/abs/2306.05685 (v4, 24 Dec 2023); arXiv comment: NeurIPS 2023 Datasets and Benchmarks Track
- Authors: Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric P. Xing, Hao Zhang, Joseph E. Gonzalez, Ion Stoica (UC Berkeley, UC San Diego, CMU, Stanford, MBZUAI)
- Status: verbatim (arXiv PDF v4 via `pdftotext`)

Quotes:
1. (Abstract) "We examine the usage and limitations of LLM-as-a-judge, including position, verbosity, and self-enhancement biases, as well as limited reasoning ability, and propose solutions to mitigate some of them."
2. (Abstract) "Our results reveal that strong LLM judges like GPT-4 can match both controlled and crowdsourced human preferences well, achieving over 80% agreement, the same level of agreement between humans."
3. "Position bias is when an LLM exhibits a propensity to favor certain positions over others."
4. "Verbosity bias is when an LLM judge favors longer, verbose responses, even if they are not as clear, high-quality, or accurate as shorter alternatives."
5. "We adopt the term "self-enhancement bias" from social cognition literature [4] to describe the effect that LLM judges may favor the answers generated by themselves."
6. "Due to limited data and small differences, our study cannot determine whether the models exhibit a self-enhancement bias."
7. "It's worth noting that although GPT-4 can solve the problem (when asked separately), it was misled by the provided answers, ultimately resulting in incorrect judgment."
8. (Mitigation) "A conservative approach is to call a judge twice by swapping the order of two answers and only declare a win when an answer is preferred in both orders."

Safe to use as: LLM judges have documented biases (position, verbosity; self-enhancement observed but not confirmed); they can be misled by the content they grade; mitigations exist; measure agreement with humans. **Context**: the paper judges chatbot answers to open-ended questions, mostly pairwise, with 2023 models (GPT-4, GPT-3.5, Claude-v1). It does not study call scoring. Its "agreement" is percent agreement, not kappa.

### 4b. NIST AI 600-1, Generative AI Profile (July 2024)
- URL: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- Status: verbatim (`pdftotext`)
- Quote: "Confabulation: The production of confidently stated but erroneous or false content (known colloquially as "hallucinations" or "fabrications") by which users may be misled or deceived."
- Safe to use as: why each criterion score must cite a transcript quote/timestamp that a reviewer can check.

### 4c. NIST AI 100-1, AI Risk Management Framework 1.0 (January 2023)
- URL: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf (DOI 10.6028/NIST.AI.100-1)
- Status: verbatim (`pdftotext`)
- Quotes:
  1. Validation is the "confirmation, through the provision of objective evidence, that the requirements for a specific intended use or application have been fulfilled" (Source: ISO 9000:2015).
  2. "Deployment of AI systems which are inaccurate, unreliable, or poorly generalized to data and settings beyond their training creates and increases negative AI risks and reduces trustworthiness."
  3. "MAP 3.5: Processes for human oversight are defined, assessed, and documented in accordance with organizational policies from the GOVERN function."
  4. "GOVERN 3.2: Policies and procedures are in place to define and differentiate roles and responsibilities for human-AI configurations and oversight of AI systems."
  5. "AI systems can autonomously make decisions, defer decision making to a human expert, or be used by a human decision maker as an additional opinion."
- Safe to use as: validate the AI scorer for its specific use (your calls, your scorecard); define who reviews and overrides. Voluntary framework, not law.

---

## 5. Law (jurisdiction-specific; not legal advice)

### 5a. US federal: 18 U.S.C. § 2511(2)(d)
- URL: https://www.law.cornell.edu/uscode/text/18/2511
- Publisher: Legal Information Institute, Cornell Law School (unofficial compilation of the US Code). Date: not captured.
- Status: verbatim (curl). govinfo not fetched.
- Quote (full paragraph): "(d) It shall not be unlawful under this chapter for a person not acting under color of law to intercept a wire, oral, or electronic communication where such person is a party to the communication or where one of the parties to the communication has given prior consent to such interception unless such communication is intercepted for the purpose of committing any criminal or tortious act in violation of the Constitution or laws of the United States or of any State."
- Safe to use as: under the federal Wiretap Act, interception by a party or with one party's prior consent is "not unlawful under this chapter", with the criminal/tortious-purpose exception. **Do not paraphrase as "federal law allows recording"**; state laws can be stricter.

### 5b. US state, all-party consent example: Florida Statutes § 934.03 (2025)
- URL: https://www.flsenate.gov/Laws/Statutes/2025/934.03
- Publisher: The Florida Senate. Status: verbatim (curl)
- Quotes:
  1. (Heading) "Interception and disclosure of wire, oral, or electronic communications prohibited."
  2. (1)(a) "Except as otherwise specifically provided in this chapter, any person who: (a) Intentionally intercepts, endeavors to intercept, or procures any other person to intercept or endeavor to intercept any wire, oral, or electronic communication;" (sentence continues; penalties in subsection (4), not captured)
  3. (2)(d) "It is lawful under this section and ss. 934.04-934.09 for a person to intercept a wire, oral, or electronic communication when all of the parties to the communication have given prior consent to such interception."
- Safe to use as: Florida's lawful-interception path for private parties is all-party prior consent. Note Florida's "oral communication" definition (expectation of privacy) and other exceptions were not captured.
- California Penal Code § 632: **failed** (leginfo.legislature.ca.gov 403 via both tools; california.public.law 403). Do not quote § 632.

### 5c. UK ICO, "Employment practices and data protection: monitoring workers"
- URLs: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/employment/monitoring-workers/ and subpage .../monitoring-workers/data-protection-and-monitoring-workers/
- Status: **FAILED (HTTP 403 via fetch tool and curl; PDF also 403; Wayback not available to the tool)**. Content below is **SEARCH SNIPPET ONLY** from ico.org.uk search results. Publication date (believed October 2023) **not verified**.
- Snippet text (re-check before quoting):
  - "In some circumstances you must carry out a DPIA before carrying out monitoring. Even if you are not required to carry one out, you should still do so."
  - "The DPIA process includes a step where you can discuss your plans to introduce monitoring with workers."
  - "you must provide information about it to your workers before you begin monitoring."
  - (ICO consultation response) "in most cases, workers must be made aware of monitoring before it takes place."
  - "it is unlikely that you will be able to justify covert monitoring in most usual circumstances."
- Safe to use as: paraphrase only: the ICO expects a DPIA (sometimes legally required), telling workers before monitoring starts, and treats covert monitoring as rarely justified. Nothing on call scoring or automated decisions was captured from ICO.

### 5d. UK GDPR automated decisions: Articles 22A-22D (replaced Art 22)
- URLs: https://www.legislation.gov.uk/eur/2016/679/article/22A , /22B , /22C (and /22D)
- Status: verbatim (legislation.gov.uk XML)
- Amendment note (verbatim): "Ch. 3 Section 4A substituted for Art. 22 (19.6.2025 for specified purposes, 5.2.2026 in so far as not already in force) by Data (Use and Access) Act 2025 (c. 18), ss. 80(1), 142(1)(2)(h); S.I. 2026/82, reg. 2(j) (with reg. 5)"
- Quotes:
  1. (22A(1)(a)) "a decision is based solely on automated processing if there is no meaningful human involvement in the taking of the decision"
  2. (22A(1)(b)) "a decision is a significant decision, in relation to a data subject, if— (i) it produces a legal effect for the data subject, or (ii) it has a similarly significant effect for the data subject."
  3. (22A(2)) "When considering whether there is meaningful human involvement in the taking of a decision, a person must consider, among other things, the extent to which the decision is reached by means of profiling."
  4. (22C(2)) safeguards "must consist of or include measures which— (a) provide the data subject with information about decisions described in paragraph 1 taken in relation to the data subject; (b) enable the data subject to make representations about such decisions; (c) enable the data subject to obtain human intervention on the part of the controller in relation to such decisions; (d) enable the data subject to contest such decisions."
- Safe to use as: in the UK (from 5 Feb 2026), solely automated "significant decisions" need safeguards incl. human intervention and the ability to contest; "solely automated" means no **meaningful** human involvement. Whether a QA score feeding pay, discipline or dismissal is a "significant decision" is fact-specific.

### 5e. EU GDPR Article 22
- EUR-Lex (https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679): **failed** (HTTP 202, empty body).
- Fallback: legislation.gov.uk point-in-time copy as at 2020-01-31 (https://www.legislation.gov.uk/eur/2016/679/article/22/2020-01-31), verbatim. **This is the text as it stood at UK exit day, not a current EUR-Lex consolidated version.**
- Quotes: (22(1)) "The data subject shall have the right not to be subject to a decision based solely on automated processing, including profiling, which produces legal effects concerning him or her or similarly significantly affects him or her." / (22(3)) "...at least the right to obtain human intervention on the part of the controller, to express his or her point of view and to contest the decision."
- Safe to use as: EU baseline. Re-check EUR-Lex for any 2026 amendment (an EU "digital omnibus" package proposed GDPR changes; status not verified here).

### 5f. EU AI Act (Regulation (EU) 2024/1689): Annex III point 4 and application dates
- Annex III URL: https://artificialintelligenceact.eu/annex/3/ (Future of Life Institute's AI Act Explorer, not the Official Journal). Status: verbatim (curl)
- Quote (Annex III, 4(b)): "AI systems intended to be used to make decisions affecting terms of work-related relationships, the promotion or termination of work-related contractual relationships, to allocate tasks based on individual behaviour or personal traits or characteristics or to monitor and evaluate the performance and behaviour of persons in such relationships."
- Heading: "4. Employment, workers' management and access to self-employment:"
- Article 113 URL: https://artificialintelligenceact.eu/article/113/ (shows text as amended, with amendment markers). Status: verbatim (curl)
  - "It shall apply from 2 August 2026."
  - "(i) 2 December 2027 as regards AI systems classified as high-risk pursuant to Article 6 (2) and Annex III ; and" (marked as new by amendment)
  - "(ii) 2 August 2028 as regards AI systems classified as high-risk pursuant to Article 6 (1) and Annex I ;"
- Amending act confirmation: European Parliament Legislative Train, "Digital Omnibus on AI", https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai ("Information updated as of 20/11/2026"); short exact quotes (as returned): "Regulation (EU) 2026/1744 of the European Parliament and of the Council of 8 July 2026 on Digital Omnibus on AI" / "published in the Official Journal of the EU on 24 July 2026." / "2 December 2027 for stand-alone high-risk AI systems."
- EUR-Lex itself was not loaded; Official Journal text of 2024/1689 and 2026/1744 not read directly.
- Safe to use as: AI used to "monitor and evaluate the performance and behaviour" of workers is listed in Annex III (high-risk category, subject to Article 6 and its exceptions, not fetched). High-risk obligations for Annex III systems apply from **2 December 2027** (as amended by Regulation (EU) 2026/1744), not 2 August 2026. Attribute dates to the amended Article 113 and re-check on EUR-Lex before publishing.

---

## 6. Sales tools: CRM and conversation intelligence

### 6a. HubSpot, "Review call recordings and transcripts"
- URL: https://knowledge.hubspot.com/calling/review-call-recordings-and-transcripts
- Date: last updated November 16, 2026 (as returned). Status: loaded; short exact quotes (as returned)
- Quotes: "Only recordings made by users with assigned Sales Hub or Service Hub Professional or Enterprise seats" are transcribed automatically. / "You can review call stats by linking participants' contact records to the call." / "Only Super Admins can add or edit tracked terms." / (AI call summary) "This field isn't editable." / "HubSpot call recordings are turned on by default." / "Review call recording laws for your area."
- Paraphrase: transcription and analysis ("powered by Conversation Intelligence") require Sales Hub or Service Hub Professional or Enterprise; tracked terms require Enterprise; call stats include talk time, talk speed, longest monologue and interactivity.
- Search snippet only (not on fetched page): recordings older than seven days are not transcribed retroactively when transcription is turned back on. Do not state without re-checking.

### 6b. HubSpot, "Manage call settings and preferences"
- URL: https://knowledge.hubspot.com/calling/manage-call-settings-and-preferences
- Date: last updated September 1, 2026 (as returned). Status: loaded; short exact quotes (as returned)
- Quotes: "you must be a Super Admin or have Account access permissions to turn call recording on or off." / "It will be turned on by default on new HubSpot accounts." / "Customize the recording consent message that plays before an inbound caller is connected to your reps." / "An assigned Sales or Service seat is required to transcribe calls."
- Safe to use as: HubSpot supports an inbound recording consent message; recording is on by default for new accounts, so consent handling is the customer's job. Outbound consent handling not documented on this page.
- HubSpot "Analyze calls with conversation intelligence" URL given in brief returned **404**.

### 6c. Salesforce, Einstein Conversation Insights
- URL tried: https://help.salesforce.com/s/articleView?id=sales.einstein_conversation_insights.htm&type=5 : **page did not render (JS loading screen)**.
- **SEARCH SNIPPET ONLY** from help.salesforce.com pages ("Considerations for Setting Up Einstein Conversation Insights", "Einstein Conversation Insights"): users need ECI licences for calls to be processed; calls must be transcribed to be processed; voice calls over 10 seconds and video over 1 minute processed; 64 MB per recording; edition availability differs and generative features (call summaries) are not in Starter/Pro.
- Safe to use as: nothing quotable. At most: "Salesforce documents licence, edition and recording-provider requirements for Einstein Conversation Insights; check current Help pages."

### 6d. Gong, "Create a scorecard"
- URL: https://help.gong.io/docs/create-a-scorecard
- Date: none shown. Status: loaded; short exact quotes (as returned)
- Quotes:
  1. "Use scorecards to coach your team on their calls."
  2. "A scorecard is a short set of questions about how a call went."
  3. (Range question) "A numeric score on a scale you define. Can be weighted in a calculated overall score."
  4. (Single-select) "Choose one option from a list you define. Can't be weighted."
  5. ("Get answer from AI") "Gong AI analyzes the transcript and suggests an answer the reviewer can keep or change."
  6. (Automatic review) lets "Gong AI score matching calls without manual review."
  7. "The scorecard will automatically review matching calls and won't be available for manual review." (after converting a manual scorecard to automatic review)
  8. "If you edit a published scorecard, you must click Save and then Publish again before your changes take effect."
- Paraphrase: permission "Manage Scorecards and Trainings" required; automatic review requires every question to use "Get answer from AI" and a calculated overall score; previously generated results are not updated after edits.
- Safe to use as: a real product example of AI-suggested answers a human keeps or changes vs fully automatic review; scorecard version changes don't rescore old calls (plan versioning).

---

## 7. Contact-centre quality standards (optional)
- ISO 18295-1 (https://www.iso.org/standard/64739.html): **failed (HTTP 403)**. COPC: not attempted. Nothing collected; do not cite.

---

## Quotable shortlist

1. Mäntyvaara et al. 2026 (*Array*), abstract: "Drawing on analysis of 5183 Finnish B2B sales calls, this study provides the first empirically-grounded design specifications for multimodal sales coaching..." (1)
2. Mäntyvaara et al. 2026: "Temporal prediction identifies a 60-second optimal intervention window, achieving 78.4% AUC for reliable real-time guidance." (1)
3. Microsoft: "Because of these acoustic and linguistic variations, you should expect a certain level of inaccuracy in the output text when you design an application." (2a)
4. Microsoft: "Overlapped speech: There might be multiple speakers within range of an audio input device, and they might speak at the same time." (2a)
5. Microsoft: "The Speech service is not designed to provide diarization with speaker recognition, and it cannot be used to identify individuals." (2a)
6. Microsoft: "To ensure optimal performance in your scenario, you should conduct your own evaluations of the solutions you implement by using speech to text." (2a)
7. AWS: "Call Analytics only supports two-channel audio, where an agent is present on one channel and a customer is present on a second channel." (2d)
8. AWS: "Any new categories cannot be applied to existing transcriptions." (2d)
9. McHugh 2012: percent agreement's "key limitation is that it does not take account of the possibility that raters guessed on scores. It thus may overestimate the true agreement among raters." (3)
10. McHugh 2012: "Perhaps the best advice for researchers is to calculate both percent agreement and kappa." (3)
11. McHugh 2012: "Such a finding requires action to either retrain raters or redesign the instruments." (3)
12. Zheng et al. 2023: "Verbosity bias is when an LLM judge favors longer, verbose responses, even if they are not as clear, high-quality, or accurate as shorter alternatives." (4a)
13. Zheng et al. 2023: "Position bias is when an LLM exhibits a propensity to favor certain positions over others." (4a)
14. NIST AI 600-1: "Confabulation: The production of confidently stated but erroneous or false content..." (4b)
15. NIST AI RMF: "MAP 3.5: Processes for human oversight are defined, assessed, and documented..." (4c)
16. 18 U.S.C. § 2511(2)(d): "It shall not be unlawful under this chapter for a person not acting under color of law to intercept a wire, oral, or electronic communication where such person is a party to the communication or where one of the parties to the communication has given prior consent..." (5a)
17. Fla. Stat. § 934.03(2)(d): lawful "when all of the parties to the communication have given prior consent to such interception." (5b)
18. UK GDPR Art 22A(1)(a): a decision is solely automated "if there is no meaningful human involvement in the taking of the decision" (5d)
19. EU AI Act Annex III 4(b): AI systems intended "to monitor and evaluate the performance and behaviour of persons in such relationships." (5f)
20. Gong: "Gong AI analyzes the transcript and suggests an answer the reviewer can keep or change." (6d)
21. HubSpot: "Customize the recording consent message that plays before an inbound caller is connected to your reps." (6b)

## Must NOT claim

- Anything about the Mäntyvaara et al. paper beyond its abstract and metadata: no methods detail, no "stated limitations", no number of reps/companies, no claim it studied QA scorecards, human calibration or LLM scoring. Do not say its 95.7%/78.4% AUC means "AI scores calls with 95.7% accuracy" (AUC is a ranking metric for their rejection/outcome models on their Finnish B2B dataset). Do not state received/accepted dates. Do not call it "the first" study except as the authors' own claim in quotes.
- That the paper proves AI coaching improves win rates or revenue (abstract does not say so).
- Any WER, DER or accuracy percentage for any ASR vendor (none collected from primary docs). Do not say transcription or diarization is "99% accurate".
- That diarization identifies who the rep is. Labels are generic (Guest1 / spk_0 / speaker numbers); Microsoft says assignment is random per transcription.
- That AWS documents overlap/audio-quality caveats on its diarization page (it does not; the caveats come from Microsoft's transparency note).
- That LLM judges are unbiased or reliably match humans on sales-call scoring. Zheng et al. measured chatbot answers in 2023 with 2023 models; >80% is percent agreement on that task. Do not claim self-enhancement bias is proven (the authors say they "cannot determine" it).
- McHugh's 0.60 kappa / 80% agreement as an industry standard for sales QA (proposed for health research).
- That US federal law "allows" or "permits" call recording. Say it is "not unlawful under this chapter" with one-party consent, subject to the criminal/tortious-purpose exception, and that state laws can be stricter.
- A list of "two-party consent states" or any California § 632 wording (CA source failed). Florida is the only verified all-party example; its penalty and "oral communication" definitions were not captured.
- Exact ICO wording (ICO pages returned 403; only search snippets). Do not state the ICO guidance date as verified.
- That UK GDPR Article 22 is still the operative UK provision; since 5 Feb 2026 it is Articles 22A-22D (Data (Use and Access) Act 2025). Do not claim a QA score is automatically a "significant decision"; it depends on use (e.g. pay, discipline, termination).
- Current EU GDPR Art 22 text as verified from EUR-Lex (fallback 2020 copy used).
- That the EU AI Act's high-risk rules for Annex III systems apply from 2 August 2026 (amended to 2 December 2027 by Regulation (EU) 2026/1744). Do not claim every call-QA tool is high-risk: Annex III 4(b) covers systems "intended to be used" to monitor and evaluate worker performance and behaviour, and Article 6 exceptions (not fetched) may apply. Do not cite the 2030 public-authority date (single secondary source).
- HubSpot features or tiers beyond what is quoted; the "7-day retroactive transcription" rule (snippet only); that HubSpot handles outbound call consent automatically.
- Any Salesforce Einstein Conversation Insights detail as quoted fact (page did not render; snippets only).
- That Gong automatic review rescores past calls after scorecard edits (docs say previously generated results aren't updated).
- ISO 18295 or COPC requirements (not collected).
- That any source here is legal advice or covers every jurisdiction.
