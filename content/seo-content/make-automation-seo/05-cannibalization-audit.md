# 05 · Cannibalization audit

## Pages that mention Make

| Page | Owns | Relationship to this page |
|---|---|---|
| /platforms/make-automation-services (this page) | make automation services, make.com experts, make consultant, make agency, make audit | The only page about hiring help with Make itself |
| /blog/n8n-vs-zapier-vs-make | Platform comparison | Linked from the hero CTA, the credits section and Related. This page only summarises the comparison |
| /platforms/zapier-automation-services and /platforms/n8n-automation-services | Their own platforms | Cross-linked in the "choosing the platform" grid and Related |
| /services/ai-workflow-automation | AI workflow automation services (platform-neutral) | Mentions Make in its platform grid; this page goes deeper on Make only |
| /services/index.ts platform list, lib/link-graph.ts | Navigation | Point to this URL; unchanged |

There are **no** `/solutions/*/with-make` pages (checked in content/Solutions on 8 December 2026). The inline linker's `with-${platform}` rule therefore resolves Make mentions straight to this page.

## How this page avoids overlap

- **Topic:** the Make platform and the service around it: credits, features, error handlers, reliability, data zones and audits.
- **Different from the Zapier page:**
  - the worked example is a wholesale order with line items, where Zapier's is a course payment
  - it adds an error-handler table and a data-zone section
  - its three mistakes are different: no handlers, loops without an aggregator, and one giant scenario
- **The platform comparison** is a short table with one row per option, and it links out for detail.

## Route

No route work was needed. `app/platforms/[slug]/page.tsx` already renders `template: 'pillar'` pages since the Zapier rewrite (commit 13b9c19).
