# AI Lead Generation service page: /services/ai-lead-generation

**Status:** rewritten and verified on the local dev server, 7 Dec 2026. Not committed or deployed. Fifth of the 11 service-page rewrites.

| | |
|---|---|
| URL | `/services/ai-lead-generation` (AI Services menu → Business Growth Automation) |
| Title | AI Lead Generation & Qualification Services \| Clickmasters (56 chars; was 51) |
| Meta | 154 chars |
| H1 | AI Lead Generation Services That Reply, Qualify and Route Every Inbound Lead |
| Primary keyword | AI lead generation services (volume not available) |
| Size | 3,791 body words (was about 720); 12 FAQs; 4 diagrams plus OG |
| Links | 34 in-copy links to 20 destinations (was 0); 77 internal hrefs, all 200 |
| SEO score | 41 → 87 (self-assessed). Competitors: 70, 67, 67 |

## Files

| File | Contents |
|---|---|
| 01 | Old page audit and claims |
| 02 | SERP make-up, competitor scores, published prices |
| 03 | Keywords, buyer questions, placement |
| 04 | Audience segments and question-to-section map |
| 05 | Cannibalization audit |
| 06 | Fact-check with sources and dates |
| 07 | Positioning and outline |
| 08 | Metadata, [CONFIRM] list, full draft |
| 09 | On-page SEO and internal links |
| 10-images | Diagram files and alt text (generated) |
| 10-quality-review | Verification, score, remaining issues |
| 11 | Page content as rendered |

## What changed

- **Removed as unapproved:** "1M+ leads processed", "3.2x conversion rate", "built on real client outcomes" and "dramatically improving conversion rates".
- **Positioning:** inbound and opted-in leads only. No bought lists, scraping or cold outreach, which matches the product page and the AI receptionist case study.
- **Added:**
  - a six-part pipeline with a diagram;
  - a worked example;
  - an honest speed-to-lead section (HBR 2011, plus why "21x" and "78%" shouldn't be used);
  - a chat/voice/form/person decision table;
  - the scoring method;
  - five readiness questions;
  - six phases with gates;
  - a dated compliance section (EU AI Act Art. 50, California bot law, FCC AI-voice ruling, opt-outs, CAN-SPAM B2B, GDPR Art. 22, enrichment, prompt injection);
  - failure modes, cost drivers, a "not a fit" section and a build-vs-buy comparison.

## Code touched

- `content/services/ai-lead-generation.ts` (rewritten; CRLF kept)
- `content/solution-index.ts` (title, description, meta, primary keyword, keywords for this entry)
- `scripts/content-images/pages/ai-lead-generation.mjs` (new)
- `public/images/services/ai-lead-generation/*` (new)

## Next steps

1. Approve the [CONFIRM] items in file 08, especially the inbound-only statements and outbound voice.
2. Decide on published prices.
3. Re-check the FCC rules in March 2027 (file 06).

## Round 2, 12 Dec 2026 (code ready, not live until deployed)

Research and sources: `research-round-2-2026-12-12.md`. Both the page and the new post were fact-checked on primary sources after editing, and the fixes are applied.

- **Old snippet (1M+, 3.2x, 500+ companies, Trusted by):** in no page code and not in the live HTML. The route is code-owned, so the snippet is a stale search index entry. Nothing was restored.
- **Corrected:**
  - Opt-out bullet: FCC 26-67, in force 25 Nov 2026, replaced the "delayed until 31 January 2027" line.
  - HubSpot AI score sample: 50 contacts, 25 converted and 25 not; contact scores need Marketing Hub, deal scores Sales Hub.
  - EU AI Act Art. 50(1): a provider duty.
  - GDPR Art. 22(3): applies to the contract and consent cases.
- **Added:**
  - "within seconds" defined as a design target, measured per lead;
  - generation vs qualification vs management;
  - the full inbound channel list, with outbound out of scope;
  - questions drawn from won and lost deals; "unknown stays unknown"; approved thresholds;
  - enrichment provenance per field;
  - PECR reg 22;
  - a "When Something Fails" section (duplicate events, matching without overwriting, 429 limits, fallback owner, failed messages, calendar clashes, logs);
  - a "What You Receive and What You Own" section;
  - 2 FAQs;
  - a sources line with 13 links.
- **Changed:**
  - Title is now "AI Lead Generation Services & Qualification | Clickmasters" (also in solution-index.ts).
  - The case study is relabelled as architecture and test method only.
  - The page links twice to /blog/inbound-lead-funnel-audit.
- **Case study:** `content/case-studies/clickmasters-ai-lead-response-case-study.ts` was hand-edited:
  - placeholders removed;
  - parts 10 and 11 (internal drafts) removed;
  - results shown as pass thresholds, not measured results.
  Update `doc/` before re-running `scripts/build_case_study.py`, or these edits are lost.
- **Score:** 100. Build passes (358 pages); 0 links to redirects; 0 indexable-to-noindex links.
- **Owner to confirm:**
  - the deliverables list;
  - quiet hours and attempt caps (written as design items only);
  - AI-provider data use;
  - whether anything runs on Clickmasters-hosted infrastructure (this affects "designed to keep running if a contract ends").
- **Not done (recommended):**
  - with-hubspot and with-salesforce are about 89% identical: rewrite them, or noindex until rewritten.
  - ai-workflow-automation-service.ts still has the 500+ and 120+ stats.
  - /solutions/marketing-automation "any reasonable means" needs the FCC 26-67 nuance.
  - Re-check in March 2027.
