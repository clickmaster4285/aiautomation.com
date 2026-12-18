# 09 — On-page SEO and internal links

| Element | Value | Check |
|---|---|---|
| URL | `/services/ai-agents-and-assistants` | Matches the nav label "AI Agents & Assistants" and the `/services` category slug |
| Title | AI Agents & Assistants Development Services \| Clickmasters | 58 chars ✓ |
| Meta description | AI agents and assistants built into your tools: chatbots, voice agents, knowledge assistants and support automation, with a person for hard cases. | 146 chars ✓ |
| H1 | AI Agents and Assistants for Chat, Phone, Support and Internal Knowledge | One H1 ✓ (rendered HTML) |
| Canonical | https://clickmastersaiautomation.com/services/ai-agents-and-assistants | ✓ |
| OG image | /images/services/ai-agents-and-assistants/og.webp (1200×630) | ✓ |
| Robots | No noindex | ✓ |

## Heading tree (H2)

1. AI Agents and Assistants at a Glance
2. What AI Agents and Assistants Are, and How They Differ
3. Which AI Agent or Assistant Service Do You Need?
4. The Five Services in AI Agents and Assistants (H3 × 5)
5. How the Services Work Together for One Business
6. How an AI Agent or Assistant Works
7. Chatbot, Voice Agent, Knowledge Assistant or AI Agent: How to Choose
8. When to Use Each Type of AI Assistant
9. Our Process for AI Agents and Assistants: Six Phases, Each With a Gate
10. What Each Phase Delivers for an Assistant
11. Risk, Security and Compliance for AI Assistants
12. After Launch: How to Tell If an Assistant Is Working
13. Three Common AI Assistant Mistakes and How to Avoid Them
14. What AI Agents and Assistants Cost
15. Ways to Work With Us on AI Agents and Assistants
16. When We Are Not the Right Fit
17. A Chatbot Builder, Your Help Desk's AI, or Working With Clickmasters
18. Related AI Services and Guides
19. AI Agents and Assistants FAQs (12 Qs)
20. Start With One Conversation (CTA)

## Featured-snippet targets

| Query | Target block |
|---|---|
| what are AI agents and assistants | Hero subheading (58 words) |
| AI agent vs AI assistant | FAQ 1 |
| chatbot vs voice agent | FAQ 2 and the "When to Use Each Type" table |
| do you have to disclose a chatbot is AI | FAQ 5 |
| how to measure an AI chatbot | The "After launch" list |

## Internal links in body copy: 52 links to 26 destinations

All return HTTP 200 on the dev server (5 Dec 2026). The full rendered page has 70 unique internal hrefs, all 200.

| Target | Count | Anchor(s) |
|---|---|---|
| /solutions/customer-support-automation | 6 | customer support automation; Customer support automation; card |
| /services/ai-chatbots | 5 | AI chatbot development; chatbot; card |
| /services/ai-voice-agents | 5 | AI voice agent development; voice agent; card |
| /services/ai-knowledge-assistants | 5 | AI knowledge assistants; knowledge assistant; card |
| /services/ai-agent-development | 5 | AI agent development; AI agent; card |
| /services/ai-automation | 3 | AI process automation |
| /free-automation-audit | 2 (+ hero, sidebar and CTA band) | free automation audit |
| /services/ai-lead-generation | 2 | AI lead generation |
| /blog/ai-agents-vs-workflow-automation | 2 | AI agents vs workflow automation |
| /solutions/ai-agents, /solutions/ai-chatbots, /solutions/ai-voice-agents | 1 each | AI agents; AI chatbots; AI voice agents |
| /solutions/appointment-booking-automation, /solutions/lead-generation-automation | 1 each | appointment booking automation; lead generation automation |
| /products/ai-agents-platforms, /products/ai-agents-platforms/multi-agent-systems | 1 each | AI agent platforms; multi-agent systems |
| /products/ai-customer-support | 1 | AI customer support software page |
| /products/general-ai-automation/ai-integration-services | 1 | AI integration services |
| /services/custom-ai-development, /services/ai-strategy-advisory | 1 each | custom AI development; AI strategy and advisory |
| /industries/ai-automation-for-healthcare, /industries/ai-automation-for-real-estate, /industries | 1 each | industry anchors |
| /case-studies/ai-receptionist-lead-response-automation | 1 | AI receptionist and lead response case study |
| /services, /about#our-approach | 1 each | all AI automation services; how we work |

The route also adds a "Related solutions" block and a "Software We Build for This" block, both from `lib/internal-links.ts` (key `ai-agents-and-assistants`).

## Inbound links added

- **Nav:** the "AI Agents & Assistants" group heading now links here, on desktop and mobile.
- **`/services` hub:** this page is listed first in the "AI Agents & Assistants" category.
- **`/services/ai-automation`:** links here from its routing table and its Related section.
- **Redirect:** the legacy `/ai-agents-and-assistants` now 308s here.

## Inbound links to add next (not done)

- The five child pages should link back with an anchor such as "all AI agents and assistants". The best place is the related links or near the end of each page.
- `/solutions/ai-agents`, `/solutions/ai-chatbots` and `/solutions/ai-voice-agents` should link back once each.
- `/blog/ai-agents-vs-workflow-automation` should link to both pillars.

## Schema

The page emits BreadcrumbList (Home › Services › AI Agents & Assistants), Service and FAQPage (12 Qs). Organization and WebSite come from the layout. No duplicates, confirmed in the rendered HTML.

## Pre-publish checklist

- [x] 200, title, meta, canonical, one H1, no noindex
- [x] JSON-LD parses; FAQPage mirrors the visible FAQ
- [x] All internal links 200
- [x] In `sitemap_services.xml`
- [x] Images served, with alt text
- [ ] Confirm the [CONFIRM] items in file 08
- [ ] Add the inbound links above
