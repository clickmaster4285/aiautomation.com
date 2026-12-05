# 05 — Cannibalization audit

## Keyword ownership

| Page | Keyword it owns | This page |
|---|---|---|
| /services/ai-agents-and-assistants | **AI agents and assistants** (new) | — |
| /services/ai-agent-development | ai agent development company/services | Links 5×, anchor "AI agent development" |
| /services/ai-voice-agents | ai voice agent services | Links 5×, anchor "AI voice agent development" |
| /services/ai-chatbots (content file ai-chatbot-automation.ts) | ai chatbot (development) | Links 5×, anchor "AI chatbot development" |
| /services/ai-knowledge-assistants | ai knowledge assistant | Links 5×, anchor "AI knowledge assistants" |
| /solutions/customer-support-automation | customer support automation | Links 6×, exact anchor |
| /solutions/ai-agents, /solutions/ai-chatbots, /solutions/ai-voice-agents | ai agents / ai chatbots / ai voice agents | 1× each, exact anchors, in Related |
| /services/ai-automation | AI process automation | Cross-linked both ways |

This page does not target any of those keywords.

## Prices and timelines

| Figure | Source | Used here |
|---|---|---|
| Prices | No service page publishes prices | None. Cost drivers only |
| Timelines | Support service page says "live in a few weeks". Other pages give none | None. "Set in your proposal after discovery" |
| Process | Six phases (discovery, strategy & mapping, development, testing, deployment, monitoring), the same as /services/ai-automation and the published process | Same six phases |

## Conflicts found (not fixed; need your decision)

1. **Two customer-support pages compete.**
   - `/solutions/customer-support-automation` is the nav target and owns "customer support automation".
   - `/services/ai-customer-support-automation` targets "ai customer support, support automation" and is not in the nav.
   - Recommendation: choose one. Either 301 the services page to the solution page, or re-focus it. The services page also links to `/work`.
2. **Company stats disagree.**
   - `/services/ai-customer-support-automation` hero shows "220+ projects / 95+ clients".
   - The strategy page says "500+ projects" (already flagged on the first pillar).
   - Neither figure is on an approved list.
3. **Unverified claims on `/services/ai-agent-development`:**
   - "a leading AI agent development company in the USA"
   - case studies with results
   - testimonials
   The voice page also has client reviews. Confirm these or remove them.
4. **Timeline.** `/services/ai-customer-support-automation` FAQ says "live in a few weeks". This sits alongside the "few weeks" items flagged on the first pillar.
5. **"24/7" claims** on the agent, voice, chatbot and support pages, and in the services index ("work 24/7"). This page avoids the phrase and says "at any hour" in one routing row only. Confirm whether 24/7 coverage is a promise.
6. **Category list mismatch.** The `/services` category "AI Agents & Assistants" includes AI Lead Generation, but the nav group does not. This page routes to lead generation in a table row rather than listing it as a sixth service.

## Redirect change (made; please confirm)

`/services/ai-agents-and-assistants` was a 308 to `/services/ai-agent-development`. That rule is removed, so the URL now serves this pillar. `/ai-agents-and-assistants` now 308s to the pillar instead of the agent page. Any old links to the hub land on the page that covers the whole group.
