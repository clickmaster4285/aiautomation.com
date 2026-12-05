# 06 — Fact check and evidence (checked 5 Dec 2026)

"Opened" means the source page itself was read, not a search snippet.

## Facts on the page

| Claim on page | Source | Date | Verdict |
|---|---|---|---|
| Moffatt v. Air Canada, 2024 BCCRT 149, decided 14 Feb 2024; airline liable for its chatbot's wrong statement of refund policy; "separate entity" argument rejected | manatt.com newsletter (28 Feb 2024, opened); law.com (20 Feb 2024). The primary decision returned 403 | 14 Feb 2024 | Verified, medium-high. Date from snippets |
| EU AI Act Art. 50(1): AI systems interacting with people must disclose it, unless obvious; applies from 2 Aug 2026 | artificialintelligenceact.eu/article/50 (opened) | Reg. 2024/1689; Art. 113 | Verified, high |
| Digital Omnibus (Reg. 2026/1744, in force 27 Jul 2026) did not move Art. 50(1) | nicfab.eu (24 Jul 2026, opened); cpduk.co.uk (opened) | Jul 2026 | Verified. Art. 50(2) marking grace date conflicts between sources (2 Dec 2026 vs 2 Dec 2027), so it is **not used** |
| California B.O.T. Act (SB 1001), operative 1 Jul 2019; bots used to sell or influence must disclose | california.public.law §17941 (opened); operative date from snippets | 2019 | Verified, medium-high |
| FCC 24-17 declaratory ruling, adopted 2 Feb 2024: AI-generated voices are "artificial" under the TCPA; prior express consent required absent emergency or exemption | docs.fcc.gov FCC-24-17A1.pdf (opened) | Adopted 2 Feb, released 8 Feb 2024 | Verified, high |
| California requires all-party consent to record confidential calls | Cal. Penal Code §632 (opened); federal one-party rule 18 USC 2511(2)(d) (opened) | Current | Verified, high |
| OWASP LLM Top 10 2025: LLM01 Prompt Injection, LLM06 Excessive Agency | genai.owasp.org/llm-top-10 (opened) | 2025 list | Verified, high |
| OWASP 2026 update (Aug 2026) keeps prompt injection #1 and moves excessive agency to #3 | OWASP announcement (Sep 2026, opened, confirms #3); CSA (21 Oct 2026, opened) for the full order | Aug–Sep 2026 | Verified, medium (OWASP PDF not opened) |
| OWASP Top 10 for Agentic Applications starts with agent goal hijack (ASI01) and tool misuse (ASI02) | genai.owasp.org/top-10-for-agentic-applications-2026 (opened) | Dec 2025 (date from snippet) | Verified. Date not stated on the page |
| GDPR Art. 22 automated decisions | gdpr-info.eu/art-22-gdpr (opened) | — | Verified, high |
| MCP introduced by Anthropic Nov 2024; governed since Dec 2025 by the Agentic AI Foundation under the Linux Foundation | anthropic.com/news/model-context-protocol (opened); MCP blog 9 Dec 2025 (opened) | 25 Nov 2024; 9 Dec 2025 | Verified, high |
| HIPAA: a vendor handling PHI needs a business associate agreement | 45 CFR 164.502(e) and 164.504(e) via Cornell LII (opened); HHS returned 403 | Current | Verified, high |
| NIST AI RMF 1.0 (Jan 2023), NIST AI 600-1 (Jul 2024) | Reused from the first pillar's file 06 | — | Verified earlier |

## Company statements on the page

These are design principles, not facts. Each needs your confirmation; see file 08.

- assistants disclose they are AI at the start
- there is always a route to a person
- outbound voice is built around consent
- vendor-neutral model choice
- you pay usage costs directly
- you own the accounts

## Deliberately not used

- **Vendor statistics:**
  - ScienceSoft "40% shorter booking"
  - Azilen "5x faster"
  - Itransition "24% faster claims"
  - CHI "33% revenue"
  - Fora Soft "+25% close rate"
  - Intellias "6x"

  These are self-reported, with no baseline.
- **Zendesk and Gartner customer-preference figures** quoted by Azilen. The primaries were not opened.
- **MCP adoption counts.** These are the project's own promotional numbers.
- **FCC 24-84 NPRM on AI-call disclosure (Aug 2024).** It is still only a proposal, and its status was confirmed only by a vendor blog (medium-low confidence).
- **California SB 243 (companion chatbots, effective 1 Jan 2026).** It excludes customer-service and business bots, so it is not relevant to what we build.
- **Utah AI Policy Act (SB 149 / SB 226 / SB 332).** Accurate, but narrow (regulated occupations). Candidate for a future FAQ.
- **Child-page claims:** "24/7", "220+ / 95+", "leading company in the USA", case results. See file 05.

## Re-verify by

- EU AI Act and Omnibus dates: every 6 months.
- FCC AI-call rulemaking: every 6 months.
- OWASP lists: on each new release.
