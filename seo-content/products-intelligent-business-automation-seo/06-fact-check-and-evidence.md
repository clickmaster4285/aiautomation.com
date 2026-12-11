# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (33 entries).

## Notes

- ICO guidance on meaningful human involvement could not be opened (403) and is not quoted; the ICO consulted on draft ADM guidance in April 2026.
- EU GDPR Art 22 text checked on gdpr-info.eu; EUR-Lex and the Publications Office copy could not be read by the fetch tool.
- Regulation number 2026/1744 for the AI Act amendment is only partly verified; the page gives the date (2 December 2027) from the Service Desk Art 113 text and does not name the regulation.
- Zapier’s maximum Human in the Loop wait and per-plan history windows were not verified and are not stated; only the 60-day guarantee is used.
- n8n Cloud retention not verified; the 14-day / 10,000 default is stated for self-hosted n8n.
- Amazon A2I (closed to new customers) and Google Document AI HITL (deprecated) are not offered as options.
- Parasuraman & Manzey quoted from the PubMed record; the SAGE page returned 403.

## Appendix A · Vendor facts

Opened 10 December 2026. Quotes from Zapier, Make, n8n, OpenAI and Google came back through a summarising fetch tool; the page paraphrases them rather than quoting.

- **IBM**, https://www.ibm.com/think/topics/intelligent-automation: "Intelligent automation (IA), sometimes called cognitive automation, is the use of automation technologies—artificial intelligence (AI), business process management (BPM) and robotic process automation (RPA)—to streamline and scale decision-making across organizations."
- **Parasuraman & Manzey 2010**, Human Factors 52(3), PubMed 21077562 (publisher page 403): "Automation bias results in making both omission and commission errors when decision aids are imperfect. Automation bias occurs in both naive and expert participants, cannot be prevented by training or instructions, and can affect decision making in individuals as well as in teams."
- **Bansal et al., CHI 2021**, https://arxiv.org/abs/2006.14779: "explanations increased the chance that humans will accept the AI's recommendation, regardless of its correctness."
- **Zhang, Liao & Bellamy 2020**, https://arxiv.org/abs/2001.02114: "confidence score can help calibrate people's trust in an AI model, but trust calibration alone is not sufficient to improve AI-assisted decision making, which may also depend on whether the human can bring in enough unique knowledge to complement the AI's errors."
- **GPT-4 Technical Report**, https://arxiv.org/abs/2303.08774: "the pre-trained model is highly calibrated ... However, after the post-training process, the calibration is reduced."
- **NIST AI 600-1** (July 2024): "Human-AI Configuration: ... automation bias, over-reliance ..."; "Automation bias can exacerbate other risks of GAI".
- **Zapier Human in the Loop** (updated 1 Dec 2026): pauses a Classic Zap for review; Collect Data and Request Approval; premium app on paid plans; on Pro, requests only to yourself; timeout set by user (minimum 1), continue or stop. Maximum wait not stated (not used).
- **Zapier Zap history** (updated 8 Dec 2026): "Zapier can only guarantee a maximum of 60 days of Classic Zap run data."
- **Make incomplete executions** (help.make.com): off by default ("Store incomplete executions"); can be retried or resolved manually. **Make pricing**: detailed execution logs Free 7, Core 30, Pro 30, Teams 30, Enterprise 60 days. No native approval module found in Make's own docs.
- **n8n**: "You can require human approval before an AI Agent executes a specific tool." Send and Wait for Response: "pauses the workflow execution until the user submits a response" (Approval, Free Text, Custom Form; optional time limit). Execution data: "n8n enables pruning by default"; EXECUTIONS_DATA_MAX_AGE default 336 hours (14 days); prune max count 10,000.
- **Power Automate approvals** (updated 29 Oct 2026): "When you use the Start and wait for an approval action, the flow starts and then waits for the approvers' response before it completes the run." **Limits** (updated 11 Nov 2026): "After 30 days, any pending steps time out." Run retention 30 days.
- **Copilot Studio multistage approvals** (preview, updated 15 Oct 2026): "Multistage approvals combine human and AI reviews to make approval decisions".
- **Azure Document Intelligence** (updated 19 Oct 2026): "Field confidence indicates an estimated probability between 0 and 1 that the prediction is correct ... confidence can be used to determine whether to automatically accept the prediction or flag it for human review."
- **Amazon A2I**: "no longer open to new customers" (not offered on the page). **Google Document AI**: HITL deprecated 16 Jan 2024 (not offered).
- **OpenAI logprobs** (archived cookbook) enable classification confidence thresholds. **Structured Outputs**: "constrains completed, non-refusal model output to your supplied JSON Schema"; apps must "validate any business rules that the schema does not express."
- **Anthropic reduce hallucinations**: allowing Claude to say "I don't know" "can drastically reduce false information"; techniques "don't eliminate them entirely."
- **OpenAI your data**: abuse monitoring logs "retained for up to 30 days"; API data not used for training since 1 March 2023. **Anthropic** (updated 1 Jul 2026): deletes API inputs and outputs "within 30 days" by default, with exceptions (flagged content up to 2 years).


## Appendix B · Rules

- **UK GDPR Art 22A** (legislation.gov.uk): "a decision is based solely on automated processing if there is no meaningful human involvement in the taking of the decision"; significant decision = legal or similarly significant effect.
- **UK GDPR Art 22C(2)**: safeguards must "(a) provide the data subject with information ... (b) enable the data subject to make representations ... (c) enable the data subject to obtain human intervention ... (d) enable the data subject to contest such decisions."
- **Art 22B**: special category data decisions may not be solely automated unless explicit consent or contract/law plus Art 9(2)(g).
- **Commencement**: S.I. 2026/82 reg 2(j): section 80 (automated decision-making) in force 5 February 2026.
- **EU GDPR Art 22** (gdpr-info.eu; EUR-Lex unreadable by the fetch tool): "the right not to be subject to a decision based solely on automated processing, including profiling" with legal or similarly significant effects; in the contract and consent cases the controller must implement suitable measures, at least the right to obtain human intervention, to express a point of view and to contest the decision.
- **EU AI Act Art 14(1)** (AI Act Service Desk, consolidated to 27 Jul 2026): high-risk systems "can be effectively overseen by natural persons"; 14(4)(b) "automation bias". **Art 12(1)**: "automatic recording of events (logs)". **Art 113 (amended)**: Annex III high-risk from 2 December 2027; Annex I from 2 August 2028.
- **CFPB Circular 2022-03** (26 May 2022): "ECOA and Regulation B do not permit creditors to use complex algorithms when doing so means they cannot provide the specific and accurate reasons for adverse actions."
- **Not verified:** ICO guidance on meaningful human involvement (ico.org.uk returned 403; draft ADM guidance April 2026 under consultation).
