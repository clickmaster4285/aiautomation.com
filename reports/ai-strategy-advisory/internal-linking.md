# Internal linking: /services/ai-strategy-advisory

Date: 17 December 2026. Measured on the production build, inside `<main>`.

## 1. Page roles

| Page | Job | How this page links to it |
|---|---|---|
| **AI strategy consulting** (this page) | Commercial: deciding what to do with AI and why; opportunity assessment, roadmap, policy, first project | — |
| [AI readiness assessment checklist](/blog/ai-readiness-assessment-checklist) | Informational: score your own processes | Scoring section ("AI readiness assessment checklist") |
| [AI implementation roadmap](/blog/ai-implementation-roadmap) | Informational: how to plan a rollout | Related section ("Guides") |
| [AI governance framework](/blog/ai-governance-framework-growing-businesses) | Informational: governance method, register, risk tiers | Governance section intro |
| [Custom AI development](/services/custom-ai-development) | Build service | At a glance, "what it includes", scoring routes (new), who-it-is-for card, related |
| [AI agent development](/services/ai-agent-development), [AI knowledge assistants](/services/ai-knowledge-assistants) | Build services | Related section |
| [AI workflow automation](/services/ai-workflow-automation) | Build service | "What it includes" routes, scoring routes, related |
| [Business process automation](/services/business-process-automation) | Build service | "What it includes" routes, related |
| [AI integration services](/products/general-ai-automation/ai-integration-services) | Product: connecting a model to existing systems | Related section and rail. **Removed** from the "Operations Leads Choosing Tools" card, which is about choosing tools, not integration |

**8-gram overlap** (share of this page's text found on the other page):

| Page | Before | After |
|---|---|---|
| Readiness checklist | 0.4% | 0.4% |
| Roadmap guide | 0.0% | 0.0% |
| Governance guide | 0.0% | 0.0% |
| Custom AI development | 3.3% | 2.5% |
| AI agent development | 4.5% | 2.3% |
| AI workflow automation | 3.4% | 2.3% |
| Business process automation | 3.2% | 2.2% |
| AI integration services | 1.1% | 0.9% |
| AI knowledge assistants | 4.4% | 2.3% |
| AI automation hub | 5.3% | 3.2% |

**Cannibalisation:** none is claimed. There is no Search Console evidence, and overlap is low.

## 2. Outbound links

| Measure | Before | After |
|---|---|---|
| Internal hrefs in `<main>` | 27 | 28, all 200, none noindexed, none redirected |
| In-page anchors | — | 20, all resolve |
| External source links | 0 | 16 (statistics and legal sources) |

**Changes:**
- Added `/services/custom-ai-development` in the scoring routes.
- Removed the "Operations Leads" card link.
- All "free automation audit" anchors now read "free AI strategy audit". They still point to `/free-automation-audit`, the one audit page; the new FAQ says the call is "booked through our free audit page".

**Repeated links:**
- `/free-automation-audit` appears in the hero, at a glance, cost, not a fit and the CTA. These are conversion points, and each sits in a different context.
- `/services/custom-ai-development` appears 5 times (4 text links and 1 card), and workflow automation, data and integration, and AI agents and assistants 3 times each. Each sits in a different section.

## 3. Inbound links

**About 90 links point to this page.** They come from services (15 files), blog (13), products (about 40), solutions (7), industries (7), landing-page components (2) and the link maps (`lib/link-graph.ts` and `lib/internal-links.ts`).

| Anchor text | Count |
|---|---|
| "AI strategy and advisory" | 67 |
| "AI strategy advisory" | 16 |
| "AI strategy consulting" | 4 |
| Other variants | 3 |

The page is well linked and not orphaned. The anchors are relevant.

**Recommendation (not applied):** use "AI strategy consulting" in a few more inbound anchors where it reads naturally, especially from the three guides. Do not change anchors in bulk.

## 4. Recommendations (not applied; other files)

1. The readiness, roadmap and governance guides should link to this page with commercial wording at their natural decision point, for example "if you want help scoring these, see AI strategy consulting". Check each guide's current links first.
2. The free audit page (`app/free-automation-audit/page.tsx`) describes "one workflow". If the owner wants a distinct "AI strategy audit" landing page, that is a new page decision, not a link change.
