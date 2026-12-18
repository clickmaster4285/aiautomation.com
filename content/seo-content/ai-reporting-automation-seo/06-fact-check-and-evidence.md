# 06 — Fact check and evidence

All checked 5 Dec 2026 against primary sources. Only high-confidence items are on the page.

## Used on the page

| Claim on page | Source | Date | Confidence |
|---|---|---|---|
| Public Health England left 15,841 positive cases (25 Sep to 2 Oct 2020) out of daily figures because some files exceeded the maximum file size its system could load | gov.uk/government/news/phe-statement-on-delayed-reporting-of-covid-19-cases | 4 Oct 2020 | High. The statement does **not** mention Excel, so the page does not either |
| Excel: 1,048,576 rows per sheet; .xls (97–2003): 65,536 rows | support.microsoft.com, Excel specifications and limits; "Use Excel with earlier versions" | undated | High |
| Google Sheets: up to 20 million cells per spreadsheet | support.google.com/drive/answer/37603 | undated | High (**not 10 million**) |
| Field audits found errors in most spreadsheets examined | Panko, "Spreadsheet Errors: What We Know…", EuSpRIG 2000 (arXiv:0802.3457); EuSpRIG 2015 update (arXiv:1602.02601) | 2000; 2015 | High. The page gives no percentage, because the figure varies between versions (86%, 91%, 94%) |
| Looker Studio renamed **Data Studio** in April 2026; free; AI features need Data Studio Pro | cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio; docs.cloud.google.com/data-studio/welcome | 11 Apr 2026 | High |
| Data Studio freshness: Google Analytics 12 h default; Google Ads fixed at 12 h; Sheets 15 min | docs.cloud.google.com/looker/docs/studio/manage-data-freshness | undated | High |
| Gemini in Data Studio is in preview and needs Data Studio Pro | docs.cloud.google.com/looker/docs/studio/gemini-in-looker-overview | undated | High (current status) |
| Power BI: 8 scheduled refreshes/day on shared capacity (e.g. Pro); up to 48 on Premium, PPU or Fabric | learn.microsoft.com/power-bi/connect-data/refresh-data | updated 1 Oct 2026 | High |
| Copilot in Power BI summarises a report, page or visual; Microsoft says to read the summary to make sure it is accurate; needs paid Fabric capacity | learn.microsoft.com/power-bi/create-reports/copilot-create-narrative | updated 4 Dec 2026 | High |
| Tableau Pulse generally available February 2024 | salesforce.com/news/stories/tableau-pulse-general-availability-news | 22 Feb 2024 | High |
| GA4 keeps user-level data for explorations for 2 or 14 months | support.google.com/analytics/answer/7667196 | undated | High. 360 extends event data only |
| Anthropic: models "can sometimes generate text that is factually incorrect"; validate critical information | platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations | undated | High |
| OpenAI: hallucinations "a fundamental challenge for all large language models" | openai.com/index/why-language-models-hallucinate | 5 Sep 2025 | High |
| GDPR Article 5(1)(c) data minimisation; Article 28 processor contracts | GDPR text (as on the data and integration page) | 2016 | High |

## Checked but not used

| Item | Why not |
|---|---|
| PHE cause was the Excel .xls row limit | Press reports only; the official statement says "maximum file size" |
| JPMorgan "London Whale" spreadsheet error | Primary report PDF returned 403; low confidence. The loss was mainly due to strategy and control failures |
| Reinhart–Rogoff spreadsheet error | High confidence, but one spreadsheet example (Panko plus PHE) was enough |
| OpenAI Code Interpreter "use Python for maths" | It is an example, not a warning; covered by the "formulas calculate" rule instead |

## Re-check

Re-check in **March 2027**: Data Studio naming and pricing, Power BI refresh limits, Copilot capacity requirements, and Gemini in Data Studio's status.
