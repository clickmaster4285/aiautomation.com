# 06 — Fact-check and evidence

All checked 7 Dec 2026. H = high (primary source opened), M = medium.

## Facts used on the page

| Claim | Source | Published | Conf. |
|---|---|---|---|
| "Microsoft Copilot only surfaces organizational data to which individual users have at least view permissions" | learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy | updated 4 Nov 2026 | H |
| "Overshared or poorly governed content can affect Copilot results and increase risk." | learn.microsoft.com/en-us/copilot/plan/security-microsoft-copilot | 13 Oct 2026 | H |
| Restricted Content Discovery is "designed as a temporary governance control" and "doesn't change existing permissions" | learn.microsoft.com/en-us/sharepoint/restricted-content-discovery | 11 Oct 2026 | H (page paraphrases "a temporary governance control") |
| AI responses "aren't guaranteed to be 100% factual" | Copilot privacy page above | 9 Jul 2026 | H |
| Prompts, responses and Microsoft Graph data "aren't used to train foundation LLMs"; Purview retention policies for Copilot interactions | Copilot privacy page above | 2026 | H |
| OWASP Top 10 for LLM Applications 2025: LLM01 indirect prompt injection "such as websites or files"; RAG and fine-tuning "do not fully mitigate"; LLM02 least privilege; LLM08 "embeddings containing sensitive information", "permission-aware vector and embedding stores" | genai.owasp.org/llm-top-10/ | 2025 edition | H |
| Legal research tools from LexisNexis and Thomson Reuters "each hallucinate between 17% and 33% of the time" | Magesh, Surani, Dahl, Suzgun, Manning, Ho, "Hallucination-Free? …", Journal of Empirical Legal Studies, doi 10.1111/jels.12413 | 2025 (tools tested 2024) | H |
| Microsoft 365 Copilot enterprise $30 user/month paid yearly | microsoft.com/en-us/microsoft-365-copilot/pricing/enterprise | read 7 Dec 2026 | H |
| Copilot Business $21 list (promo $18 until 31 Dec 2026, not used) | microsoft.com Copilot Business pricing | read 7 Dec 2026 | H |
| Copilot Chat included at no additional cost with eligible Microsoft 365 subscriptions | Enterprise pricing page | read 7 Dec 2026 | H |
| Copilot Studio $200 per pack of 25,000 Copilot Credits per month | microsoft.com/…/pricing/copilot-studio | read 7 Dec 2026 | H |
| Google Workspace Business Standard $14 (annual) includes Gemini in Gmail, Docs, Drive, Chat; Starter only Gmail and the Gemini app | workspace.google.com/pricing | read 7 Dec 2026 | H |
| Notion AI on Business plan, $20 per seat a month billed monthly | notion.com/pricing; Notion AI FAQ | read 7 Dec 2026 | H |
| Slack lists enterprise search only on Enterprise+ | slack.com/pricing | read 7 Dec 2026 | M-H |
| Glean: no public price; pricing page offers a demo | glean.com/pricing | read 7 Dec 2026 | H |
| Slack API terms effective 10 Oct 2025: third-party apps may not "use API Data to train a large language model"; no persistent indexes of other organisations' data via Data Access and Real-Time Search APIs | slack.com/terms-of-service/api | 10 Oct 2025 | H (scope for internal apps is our reading; page says "framed around third-party apps" and that we confirm) |
| OpenAI: API data not used for training by default since 1 Mar 2023; Anthropic commercial terms: may not train on customer content; both up to 30 days retention by default | developers.openai.com/api/docs/guides/your-data; anthropic.com/legal/commercial-terms | 2023–2026 | H (also used on /services/ai-chatbots) |
| GDPR/UK GDPR: personal data in indexed documents, questions and logs stays personal data, so rights requests apply | General GDPR principle; ICO guidance says rights apply "at any of the various points in the development and deployment lifecycle" | — | M (inference; ICO page returned 403). Page states the general principle only |

## Deliberately not used

| Claim | Reason |
|---|---|
| "Employees spend 1.8 hours a day searching (McKinsey)" | Not in the McKinsey text; derived figure |
| "19% of the workweek searching" (MGI 2012) | Medium; 2012 and sourced to IDC; adds little |
| IDC "2.5 hours a day" | No accessible primary source |
| Microsoft Work Trend Index 2023: 62% struggle with time spent searching | Vendor perception survey; usable later if wanted |
| Separate Lexis 17% / Westlaw 33% figures | Paper gives the range; per-tool split not quoted |
| Copilot Business $18 | Promo ends 31 Dec 2026 |
| Gemini Enterprise $21/$30 | Search snippet only; live page shows no prices |
| Atlassian Rovo credits and "included in all paid plans" | Atlassian pages did not render (M). Page names Rovo without price or plan claims |
| "Slack AI add-on" | Not sold as such on the pricing page |
| EDPB Opinion 28/2024 | About trained models, not RAG indexes |
| "RAG eliminates hallucinations" | Contradicted by the JELS study |
