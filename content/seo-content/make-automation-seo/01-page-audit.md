# 01 · Page audit: /platforms/make-automation-services (before)

Audited on 8 December 2026. This is the old `content/Platforms/make-automation-service.ts` as of commit HEAD before the rewrite, rendered with the legacy platform template.

## Metadata (old)

| Field | Value |
|---|---|
| Title | Make.com Automation Services & Make Experts \| Clickmasters (kept: it already matches intent) |
| Meta | Make.com automation services: Clickmasters builds Make scenarios that connect your apps, process data and run complex workflows. Book a free audit. |
| H1 | Make.com Automation Services for Complex, Visual Workflows |
| Template | Legacy platform sections (hero, text, features, industries, casestudies, reviews, faq, cta) |
| Words | About 643 body words, plus 7 short FAQs (about 150 words) |
| In-copy links | 0 (only the audit CTA) |

## Problems

- **Thin and generic.** Nothing in the copy was specific to Make: no credits, no routers or iterators explained, no error handlers, no data zones. The text could describe any automation tool.
- **Fabricated social proof.** Five unattributed "customer reviews" (Olivia M., Ethan R., Sophia T., Noah C., Ava T.) and three "case studies" with no client, date or result. None can be verified, so they were removed.
- **Unsupported positioning.** "U.S. Business Focus" and "USA" in keywords and the FAQ, with no basis on the page.
- **Irrelevant images.** A generic robot image (`/images/rob.png`) and a hero image (`/images/make-hero.png`). Neither is used now; neither file was deleted.
- **Invalid icons.** `Map`, `AlertTriangle`, `BarChart`, `Search`, `Workflow`, `CheckCircle`, `Rocket`, `Settings`, `Globe` are outside the allowed icon set.
- **No structured data beyond the defaults.** No FAQPage schema and no OG image specific to the page.
- **No internal links** to the related services, solutions or the n8n/Zapier/Make comparison post.
- **Duplicate hero text.** The subheading and the first paragraph repeated the same sentence.

## Inbound links (kept working)

The URL is unchanged. It is linked from the site footer (Platforms → Make), /platforms, /services/index (platform list), lib/link-graph.ts (`make` → `make-automation-services`), the Zapier platform page and the n8n vs Zapier vs Make blog post.
