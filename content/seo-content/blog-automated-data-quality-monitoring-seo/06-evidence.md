# Evidence (read 21 Dec 2026, quotes rechecked with curl)

| Fact in the article | Source | Quote |
|---|---|---|
| Six dimensions per DAMA UK | https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework | "the six data quality dimensions as defined by DAMA UK" |
| Completeness definition | same | "the degree to which records are present" |
| Accuracy definition; complete is not accurate | same | "the degree to which data matches reality"; "the telephone number field is not necessarily accurate" |
| Consistency definition | same | "do not contradict other values representing the same entity" |
| Near-duplicate example | same | "Fred Smith and Freddy Smith as separate records" |
| Validity definition | same | "the degree to which the data is in the range and format expected" |
| dbt generic tests | https://docs.getdbt.com/docs/build/data-tests | "Out of the box, dbt ships with four generic data tests already defined: unique, not_null, accepted_values, and relationships" |
| AWS Glue DQDL rule types | https://docs.aws.amazon.com/glue/latest/dg/dqdl.html | Rule type list includes Completeness, Uniqueness, ReferentialIntegrity, DataFreshness, SchemaMatch, RowCount, DetectAnomalies |
| Databricks freshness anomaly detection | https://docs.databricks.com/aws/en/data-quality-monitoring/ | "builds a per-table model to predict the time of the next commit. If a commit is unusually late, the table is marked as stale" |
| Foreign key / referential integrity | https://www.postgresql.org/docs/current/ddl-constraints.html | "A foreign key constraint specifies that the values in a column (or a group of columns) must match the values appearing in some row of another table" |

## Deliberately not used
- HubSpot validation rules not enforced in workflows: already used by /blog/crm-data-quality-automation.
- Experian data monitoring page: 403.
- Vendor knowledge-center claims (Datadog, Atlan) and any cost-of-bad-data or error-rate statistics: vendor or unsourced.

## Fictional content (labeled in the article)
Severity targets, the distributor, the "Harbor Point Supply" records, the six-hour refresh, the 20-hour delay and the 40-invoice failure example.
