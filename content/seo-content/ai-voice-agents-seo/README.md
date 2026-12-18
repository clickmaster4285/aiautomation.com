# AI Voice Agents service page: /services/ai-voice-agents

**Status:** rewritten and verified on the local dev server, 7 Dec 2026. Not committed or deployed. Ninth of the 11 service-page rewrites.

| | |
|---|---|
| URL | `/services/ai-voice-agents` (AI Services menu → AI Agents & Assistants) |
| Title | AI Voice Agent Development Services \| Clickmasters (50 chars; was 54) |
| Meta | 153 chars |
| H1 | AI Voice Agent Development: Phone Agents That Answer, Book and Hand Over |
| Primary keyword | AI voice agent development (volume not available) |
| Size | 2,845 body words (was about 1,436); 12 FAQs; 4 diagrams plus OG |
| Links | 28 in-copy links to 18 destinations (was 0); 76 internal hrefs, all 200 |
| SEO score | 41 → 88 (self-assessed). Competitors: 80, 79, 69 |

## What changed

- **Removed:** five unverifiable "client reviews" (four under personal names), outbound lead-generation calling, the "voice agents for marketing automation" sections and German keyword, "30 minutes".
- **Added:**
  - a definition and six parts, including phone set-up and transfers, with a call anatomy diagram;
  - six call types (after-hours, booking, enquiries, status, triage, consented reminders) and a physiotherapy example;
  - call quality and testing on real phone lines;
  - a calling-rules section: FCC 24-17 (AI voices are "artificial"), the New Hampshire deepfake fines, PECR, EU AI Act Art. 50, recording consent and GDPR;
  - a platform / provider add-on / custom / no-agent table with dated per-minute prices;
  - five readiness questions and six phases with gates;
  - privacy and security: provider retention, model training, BAAs, no card numbers by voice, caller checks, prompt injection, voice permissions;
  - failure modes, cost drivers including per-minute running cost, "not a fit" and a comparison.

## Code touched

- `content/services/ai-voice-agents.ts` (rewritten; CRLF kept)
- `scripts/content-images/pages/ai-voice-agents.mjs` (new)
- `public/images/services/ai-voice-agents/*` (new)
- `content/solution-index.ts`: no entry for this page, not changed

## Next steps

1. Approve the [CONFIRM] items in file 08, especially the outbound policy and the removed reviews.
2. Decide on published prices.
3. Re-check AB 1609 and ICO guidance in January 2027, prices in March 2027.

## Round 2 (12 December 2026)

- Research: research-round-2-2026-12-12.md. Fact-check: fact-check-round-2-2026-12-12.md.
- Live page already matched the code (title, H1, canonical, 200; trailing slash 308; query strings canonicalise). The route is code-owned (no CMS fallback), so an older snippet in search results is a stale index entry; confirm with Search Console URL Inspection.
- Corrected: FCC identification applies to all AI-voice calls; New Hampshire calls told voters to skip the primary; PECR contact details are regulation 24; AI Act 50(1) and (5); BAA wording (Retell self-signed); Bland includes model costs; OWASP 2026 without a day.
- Added: IVR / answering service distinction; four phone set-up options; retention defaults; turn-taking tuning and lookup holding line; "When Something Fails" section; AB 1609 line (Governor release only); cost per completed call with one dated list-price illustration; "What You Receive and What You Own"; company-choice framing on the comparison grid; 5 FAQs (ownership, CRM down, accents, languages, testing).
- Case study link relabelled "How we build": the live case study shows placeholder text and unpublished threshold values (owner to finish).
- Supporting post: /blog/ai-voice-agent-testing (content/seo-content/blog-voice-agent-testing-seo).
- Owner to confirm: ownership wording against contracts; failure-fallback behaviour as standard; languages offered.
