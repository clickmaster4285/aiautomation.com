# 09 — On-page SEO and internal links

| Element | Value | Check |
|---|---|---|
| URL | `/services/ai-automation` | Matches the nav label "AI Automation" |
| Title | AI Process Automation Services \| Clickmasters AI | 48 chars ✓ |
| Meta description | AI process automation: workflows, RPA bots, reporting, custom AI and strategy, built in your own tools, with a person approving judgment calls. | 143 chars ✓ |
| H1 | AI Process Automation Services for Workflows, Bots, Reports and Custom AI | One H1 ✓ (verified in rendered HTML) |
| Canonical | https://clickmastersaiautomation.com/services/ai-automation | ✓ |
| OG image | /images/services/ai-automation/og.webp (1200×630) | ✓ |
| Robots | No noindex | ✓ |

## Heading tree (H2)

1. AI Process Automation at a Glance
2. What AI Process Automation Is, and What It Is Not
3. Which AI Automation Service Do You Need?
4. The Six Services in AI Process Automation (H3 × 6)
5. How the Services Work Together on One Process
6. How an AI Process Automation System Works
7. Rules, RPA, AI or an Agent: Choosing the Right Approach
8. When to Use Each Automation Approach
9. Our AI Process Automation Process: Six Phases, Each With a Gate
10. What Each Phase Delivers
11. Risk, Security and Compliance in AI Process Automation
12. After Launch: What Running AI Automation Looks Like
13. Three Common AI Automation Mistakes and How to Avoid Them
14. What AI Process Automation Costs
15. Ways to Work With Us on AI Automation
16. When We Are Not the Right Fit
17. Doing It Yourself, Buying a Platform, or Working With Clickmasters
18. Related AI Services and Guides
19. AI Process Automation FAQs (12 Qs)
20. Start With One Process (CTA)

## Featured-snippet targets

| Query | Target block |
|---|---|
| what is AI process automation | Hero subheading (51 words) and FAQ 1 |
| AI workflow automation vs RPA | FAQ 2 and the "When to Use Each Automation Approach" table |
| which processes to automate first | FAQ 3 |
| steps of an AI automation project | The "What Each Phase Delivers" table |

## Internal links: 57 links to 28 destinations (all HTTP 200 on the dev server, 5 Dec 2026)

| Target | Count | Anchor(s) | Sections |
|---|---|---|---|
| /services/ai-workflow-automation | 5 | AI workflow automation; AI workflow automation service; card | At a glance, What it is, routing, cards, together |
| /services/business-process-automation | 4 | business process automation; Business process automation services | At a glance, routing, cards, together |
| /services/robotic-process-automation | 4 | robotic process automation (RPA); Robotic process automation services; RPA bot | At a glance, routing, cards, together |
| /services/ai-reporting-automation | 4 | AI reporting automation; reporting automation | At a glance, routing, cards, together |
| /services/custom-ai-development | 4 | custom AI development | At a glance, routing, cards, together |
| /services/ai-strategy-advisory | 5 | AI strategy and advisory; Strategy and advisory | At a glance, routing, cards, together, ways to work |
| /free-automation-audit | 4 | free automation audit | At a glance, cost, CTAs |
| /services | 2 | See all AI services; all AI automation services | Hero, related |
| /services/ai-agent-development | 1 | AI agent development | What it is |
| /products/…/intelligent-process-automation | 1 | intelligent process automation product page | What it is |
| /services/ai-chatbots, /services/ai-voice-agents | 2 each | AI chatbots; AI voice agents | Routing, related |
| /services/ai-knowledge-assistants | 1 | AI knowledge assistants | Related |
| /industries/ai-automation-for-finance-accounting | 1 | AI automation for finance and accounting | Together |
| /industries/ai-automation-for-professional-services | 1 | AI automation for professional services | Together |
| /industries | 1 | all industries we work with | Related |
| /products/general-ai-automation | 1 | AI automation for business | Together |
| /products/general-ai-automation/ai-integration-services | 1 | AI integration services | Related |
| /products/general-ai-automation/ai-process-optimization | 1 | AI process optimization | Failure modes |
| /platforms/zapier-, make-, n8n-automation-services | 2/1/1 | Zapier; Make; n8n; platform pages | Layers, not a fit |
| /blog/n8n-vs-zapier-vs-make | 2 | n8n vs Zapier vs Make comparison | Layers, related |
| /blog/ai-agents-vs-workflow-automation | 2 | AI agents vs workflow automation | Decision, related |
| /solutions/document-, invoice-, crm-automation | 1 each | document automation; invoice automation; CRM automation | Related |
| /about#our-approach | 1 | how we work | Related |

The route also adds a "Related solutions" block (4 links, `lib/internal-links.ts`) and a "Software We Build for This" block (4 product cards).

## Inbound links added

- **Nav:** the "AI Automation" group heading in the AI Services menu now links here, on both desktop and mobile.
- **`/services` hub:** the page is listed first in "Core Automation" (`content/services/index.ts`).

## Inbound links to add next (not done)

- Each of the six child pages should link back with an anchor such as "all AI process automation services". The best place is near the end of each page or in its related links.
- `/products/general-ai-automation` should link here as the service-side counterpart.
- `/blog/ai-agents-vs-workflow-automation` should link here ("AI process automation").

## Schema

The page emits BreadcrumbList (Home › Services › AI Automation) + Service + FAQPage (12 Qs) through `HubJsonLd`. Organization and WebSite come from the layout. There are no duplicates (verified in the rendered HTML).

## Pre-publish checklist

- [x] 200, title, meta, canonical, one H1, no noindex
- [x] JSON-LD parses, FAQPage mirrors the visible FAQ
- [x] All internal links 200
- [x] In `sitemap_services.xml`
- [x] Images served, with alt text
- [ ] Confirm the [CONFIRM] items in file 08
- [ ] Add the inbound links above
