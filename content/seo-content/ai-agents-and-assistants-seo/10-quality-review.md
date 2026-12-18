# 10 — Quality review (5 Dec 2026)

## Verification

| Check | Result |
|---|---|
| Dev server | `http://localhost:3001/services/ai-agents-and-assistants` → 200 |
| Metadata | Title, meta, canonical and OG image correct. One H1. No noindex |
| JSON-LD | Organization, WebSite, BreadcrumbList, Service, FAQPage(12). No duplicates |
| Links | 70 unique internal hrefs, all 200. 6 images, all 200 |
| Redirects and sitemap | `/ai-agents-and-assistants` → 308 to the pillar. Listed in the sitemap |
| `tsc --noEmit` | Clean |
| ESLint | Clean on `components/pillar`, the content file and `navConfig` |
| First pillar | `/services/ai-automation` still 200 and now links here |

**Screenshots** (1440×900 and 390×844), checked:
- the hero, prose, routing table and 3 + 2 card grid
- the sticky "On this page" bar (19 entries plus the audit button)
- the mobile stacking

**Diagrams.** Every diagram was opened and checked for overflow. The process title was shortened, and "weekly review" was changed to "review transcripts" so it promises no cadence.

## SEO score (same rubric as competitors)

| Criterion | Max | Before (no page) | After |
|---|---|---|---|
| Intent and direct answer | 15 | 0 | 14 |
| Topical depth | 15 | 0 | 14 |
| Accuracy and dated evidence | 15 | 0 | 13 |
| Original value | 10 | 0 | 10 |
| On-page SEO | 10 | 0 | 9 |
| Internal linking and ownership | 10 | 0 | 9 |
| Trust / E-E-A-T | 10 | 0 | 7 |
| Conversion path | 10 | 0 | 9 |
| Readability | 5 | 0 | 4 |
| **Total** | 100 | **0** | **89** |

Top competitors scored 78 (RaftLabs), 75 (ScienceSoft) and 65 (Azilen).

Points lost:
- **Trust.** No named author or reviewer, and no approved company proof.
- **Accuracy.** Some dates rest on secondary sources (see file 06).
- **Volumes.** Keyword volumes are unavailable.

## Remaining issues

- The body is about 4,050 words, counting table cells and headings. That is at the top of the 3,000–4,000 range. Trimming the "Options compared" or "Your options" tables would bring it under.
- FAQ answers are in the HTML (native `<details>`). ✓
- Cross-page conflicts are listed in file 05:
  - two support pages
  - "220+/95+" vs "500+"
  - "leading company in the USA"
  - "24/7"
  - "a few weeks"

## Re-verify by

| Fact | When |
|---|---|
| EU AI Act Art. 50 and Omnibus | June 2027 |
| FCC AI-call rules | June 2027 |
| OWASP lists | On next release |
| MCP governance | June 2027 |

## Suggested company claims (NOT on the page; would strengthen it)

- A named author or reviewer with a role, shown on the page.
- A real, approved case study for a chatbot or voice agent, with a baseline.
- Supported languages for voice and chat.
- Which help desks, telephony providers and CRMs the team has shipped integrations for.
- Whether a business associate agreement can be signed for healthcare clients.
