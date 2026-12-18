# AI Agents & Assistants pillar: /services/ai-agents-and-assistants

**Status:** built and verified on the local dev server on 5 Dec 2026. Not committed or deployed.

| | |
|---|---|
| URL | `/services/ai-agents-and-assistants`. Linked from the "AI Agents & Assistants" heading in the AI Services menu |
| Title | AI Agents & Assistants Development Services \| Clickmasters |
| Meta | AI agents and assistants built into your tools: chatbots, voice agents, knowledge assistants and support automation, with a person for hard cases. |
| H1 | AI Agents and Assistants for Chat, Phone, Support and Internal Knowledge |
| Primary keyword | AI agents and assistants. Volume not available |
| Size | About 4,050 body words; 12 FAQs (847 words); 5 diagrams plus an OG image |
| Links | 52 in-copy links to 26 destinations. 70 unique internal hrefs on the page, all 200 |
| SEO score | 0 (no page) → 89, self-assessed. Competitors: 78, 75, 65 |

## Files

| File | Contents |
|---|---|
| 01–07 | Audit, competitors, keywords, audience, cannibalization (with conflicts), fact check, strategy |
| 08-recommended-page-draft.md | Metadata, the [CONFIRM] list and the full body |
| 09-on-page-seo-and-internal-links.md | Metadata checks, heading tree, link table, inbound links, schema |
| 10-images.md, 10-quality-review.md | Image list with alt text; verification, scores and issues |
| 11-page-content.md | Rendered copy. The source of truth is `content/services/ai-agents-and-assistants.ts` |

## Code touched

**New files**
- `content/services/ai-agents-and-assistants.ts`: the page (`template: 'pillar'`, reuses `components/pillar/`).
- `scripts/content-images/pages/ai-agents-and-assistants.mjs`: the diagrams.
- `public/images/services/ai-agents-and-assistants/*`: the generated images.

**Registration**
- `content/services/index.ts`: the route map, plus first in the "AI Agents & Assistants" category.
- `app/sitemap_utils.ts`.
- `lib/internal-links.ts`: related solutions and products.

**Nav**
- `components/landingPage/navConfig.ts`: `href` on the group heading.

**Template**
- `components/pillar/PillarCards.tsx`:
  - five new icons
  - five cards lay out 3 + 2
  - an odd last card spans the row on tablets

**Sister pillar**
- `content/services/ai-automation.ts`: links to this page from its routing row and its Related section.

**Redirects**
- `next.config.ts`: removed the 308 `/services/ai-agents-and-assistants` → `/services/ai-agent-development`.
- `/ai-agents-and-assistants` now points to the pillar.

## Key decisions

- **"AI agents and assistants" is the primary keyword.** The child keywords are owned elsewhere: "ai agents", "ai chatbots" and "ai voice agents" by the solution pages, and "customer support automation" by its solution page.
- **Customer Support links to `/solutions/customer-support-automation`.** That is the nav target, not the overlapping `/services/ai-customer-support-automation`.
- **No prices, durations, third-party statistics or company stats.**
- **Regulatory facts are dated as of Dec 2026.**

## Next steps

1. Approve the [CONFIRM] items in file 08, including the redirect change.
2. Decide on the two customer-support pages, and on the conflicting claims on the child pages (file 05).
3. Add links back to this page from the five child pages and the three solution hubs.
4. Check keyword volume in Search Console after 4–6 weeks.

**11 Dec 2026:** supporting blog published at /blog/ai-agents-vs-ai-assistants (informational twin of this page; research in content/seo-content/blog-ai-agents-vs-ai-assistants-seo). Linked from this page's "Guides" line. This page keeps the commercial terms.
