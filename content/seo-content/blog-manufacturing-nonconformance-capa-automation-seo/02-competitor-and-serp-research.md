# Competitor and SERP research: NCR and CAPA workflow automation

Research date: 22 December 2026. A fetch agent read 8 of 9 selected US-ranking pages; ComplianceQuest and ASQ returned 403.

| Page | Type | a | b | c | d | e | f | g | h | i | j | k |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Intelex, NCR vs CAPA (2019) | Vendor blog | Y | N | N | N | N | N | P | N | N | N | N |
| Epsilon3, NCR/CAPA workflow | Vendor blog | P | Y | P | N | N | N | Y | Y | N | N | P |
| SimplerQMS, NCR | eQMS vendor guide | P | Y | N | N | P | N | P | Y | N | N | P |
| Greenlight Guru, write an NCR | Vendor guide (medtech) | P | P | N | N | N | N | P | P | N | N | P |
| Kissflow, CAPA delays with BPM | BPM vendor blog | P | Y | P | Y | N | Y | Y | P | N | Y | N |
| Siemens, CAPA system | Product page | N | N | N | N | N | N | N | P | P | N | N |
| 1factory, nonconformance guide | Vendor guide | N | P | N | N | N | N | N | P | P | P | P |
| CheckProof, NC vs CAPA | Vendor blog | Y | P | N | N | N | N | P | P | N | N | P |

Columns:
- a: term definitions
- b: end-to-end flow
- c: rules/AI/human split
- d: duplicate prevention
- e: missing evidence
- f: escalation specifics
- g: effectiveness verification
- h: traceability
- i: ERP/MES/QMS integration
- j: metric definitions
- k: humans approve root cause and closure

## SERP type

Almost entirely vendor guides and product pages with demo CTAs. There are no neutral how-to guides and no service-provider pages.

## Gaps this post fills

1. **A rules / AI / human split per task.** AI is absent from all eight pages. The post has a 12-row table with a control per task.
2. **Duplicate NCRs.** Only Kissflow covers this. The post gives a matching rule (part, lot, characteristic, time window), with links confirmed by a person.
3. **Missing evidence.** No page covers it. The post uses evidence gates and requests, and never closes or downgrades a record for missing evidence.
4. **Integration.** The post covers source of truth, identifiers, field mapping, sync direction, retry and duplicate keys, failed-hold alerts and reconciliation.
5. **Explicit human approval of root cause, disposition, effectiveness and closure.** No page states it.
6. **Metric definitions.** Ten metrics with formulas and review frequency; only Kissflow gives one formula.
7. **A worked example with recurrence:** a linked prior NCR triggers a CAPA proposal, which a person decides.
8. **A regulated-sector section with verified primary citations:** QMSR, 820.10, 211.192 and Part 11.

## Statistics not used

- Kissflow: three weeks to 5–10 days; a Gartner 20–30%.
- 1factory: 50–70%.
- No vendor figure appears in the post.
