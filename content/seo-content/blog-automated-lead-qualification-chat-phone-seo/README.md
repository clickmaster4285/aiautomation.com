# Blog: automated lead qualification across chat, phone and forms (21 Dec 2026)

Status: implemented locally, uncommitted, not deployed. Not live.

- URL: /blog/automated-lead-qualification-chat-phone (slug as proposed in the brief)
- File: content/blog/automated-lead-qualification-chat-phone.ts (export `automatedLeadQualificationChatPhone`)
- Registered in content/blog/index.ts and content/seo-content/blog.md
- Diagram: scripts/content-images/pages/blog-automated-lead-qualification-chat-phone.mjs, output public/images/blog/automated-lead-qualification-chat-phone/ (lifecycle 1920x2516, og)
- Services supported: /services/ai-lead-generation, /services/ai-chatbots, /services/ai-voice-agents

## Metadata
- Title: "Automated Lead Qualification Across Channels | Clickmasters" (59)
- H1: "Automated Lead Qualification Across Chat, Phone and Web Forms" (61). The brief's H1 is 86 characters, over the 70 limit.
- Meta description: 147 characters
- Category: Business Growth Automation; author default; dates 2026-12-21

## Uniqueness gate
Overlap found with /blog/lead-qualification-questions (questions per channel, AI-agent rules, handoff triggers, consent), /blog/b2b-lead-routing, /blog/inbound-lead-funnel-audit and /services/ai-lead-generation (duplicates, outages, consent). Refined to the cross-channel system: one lead record, ask only what is missing, conversation-to-field mapping, status model, integration rules, an illustrative roofing contractor workflow with exceptions, testing a channel switch, and metrics including a re-ask rate. Questions, routing and the audit are linked, not repeated.

## Checks (21 Dec 2026)
- tsc and eslint: clean; next build (ipv4first): exit 0, 405 pages
- SEO score (391 pages): 100. Neighbours unchanged (lead gen, chatbots, voice agents, B2B routing 100; questions, funnel audit, sales automation, lead generation automation 97, as before)
- Prose 2,475 words (tables 458, FAQ 280, takeaways 97); Flesch about 62 (local formula)
- 18 contextual internal links (11 unique), all resolve; external links in body all 200 (FTC source listed only, 404 to curl)
- Title, description, canonical self, Open Graph image, Twitter summary_large_image; BlogPosting, BreadcrumbList, FAQPage (6 visible); one H1; no robots meta; in sitemap_blogs.xml; listed on /blog; local route 200
- Overlap (6-word shingles): at most 0.5% with services and solutions, 4.1 to 4.8% with the three lead posts
- Headless Chrome 1440/820/390: no overflow, 5 tables in scroll containers, 0 console errors, diagram loads

## Inbound links (added 21 Dec at the user's request)
- /services/ai-lead-generation, "When Something Fails" (matching without overwriting)
- /services/ai-chatbots, "Related Services and Guides", Growth bullet
- /services/ai-voice-agents, "Related Services and Guides", Guides bullet
- /blog/lead-qualification-questions, "Which lead qualification questions go on which channel" intro
- /blog/b2b-lead-routing, "The data B2B lead routing depends on" intro
- /solutions/lead-generation-automation, "What Every Lead Record Needs Before Anyone Calls"
Scores unchanged after the edits (100, 100, 100, 97, 100, 97).

## Open
- Not deployed; live route not verified.
- California statutes (Penal Code 632, B&P 17941) could not be opened; the post states the state-law point generally.
- Volumes once Ubersuggest is reconnected.
