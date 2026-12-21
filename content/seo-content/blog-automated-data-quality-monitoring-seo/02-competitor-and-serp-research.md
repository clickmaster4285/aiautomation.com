# Competitor and SERP research (21 Dec 2026, US)

| Query | First-page composition |
|---|---|
| automated data quality monitoring | O'Reilly book (Anomalo authors), Datadog knowledge center, Experian data monitoring, Anomalo coverage, ICIQ paper, USPTO patents |
| data quality automation | Gartner abstract, Qlik, Atlan, IBM, Google Dataplex, AWS prescriptive guidance, Acceldata, insightsoftware |
| automated data validation | Experian blog, Adobe, Dun & Bradstreet, BMC, patents |
| data quality vs data observability | Datadog, Atlan, ThoughtSpot, Alation, Bigeye, Hevo, ISG |
| six dimensions of data quality | IBM Think, GOV.UK, TechTarget, IBM docs, SAP |
| data anomaly detection | Datadog, Atlan docs, DataHub docs, Databricks docs, Acceldata |
| monitor data quality across multiple systems CRM ERP | DZone, Precisely, ClickUp, Computerworld, Salesforce Trailhead |

## Pages read
- Datadog, data quality checks (SQL examples, null/unique, freshness/volume, ranges, referential integrity, distribution, rules vs monitoring, block vs alert, frequency)
- Datadog, data observability vs data quality
- Datadog, data anomaly detection (volume, freshness, distribution, null rate; seasonality; alert noise; "a value inside its range is not necessarily correct")
- Atlan, automated data quality (rule-based vs AI-based automation)
- IBM Think, data quality dimensions (six core dimensions, implementation)
- Databricks docs, data quality monitoring (per-table freshness model)
- Experian data monitoring: 403 to curl; seen only in the SERP summary, not used

## Findings
1. Definitions: dimension-based (accuracy, completeness, consistency, timeliness, validity, uniqueness); sources do not agree on one list.
2. Detection is table- and SQL-centric (warehouse, dbt, Snowflake). Missing and duplicate checks are SQL null and unique tests.
3. Pipelines are monitored for freshness, volume and schema; anomaly detection learns history and seasonality.
4. Failed synchronization between business applications (CRM, accounting, ERP via APIs) is barely covered.
5. Reporting is vendor dashboards; little on denominators.
6. Prevention: block vs alert in pipelines; little on quarantine vs reject vs suggested fix for business records.
7. Ownership and issue lifecycle (owner, revalidation, correction history) mentioned briefly or not at all.

## Gap addressed
Business-app monitoring for operations teams: one rule catalog and issue register across CRM, accounting, ERP and reporting; conditional completeness; source of truth per field; five resolution types including quarantine; an issue record schema; severity with downstream impact; anomaly vs confirmed error; metrics with explicit denominators; a worked example with an ambiguous duplicate that a person rejects.
