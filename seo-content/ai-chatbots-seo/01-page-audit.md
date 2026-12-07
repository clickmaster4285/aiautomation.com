# 01 — Page audit: /services/ai-chatbots (before the rewrite)

Audited 7 Dec 2026 from `content/services/ai-chatbot-automation.ts` at commit 24da0ab (last content change 8655e7e). Old URLs /ai-chatbot-automation and the two category paths already redirect here (next.config.ts).

## Live metadata (old)

| Field | Value | Notes |
|---|---|---|
| Title | Custom AI Chatbots for Support Teams \| Clickmasters | 51 chars. Misses "development services", the commercial term |
| Meta | AI chatbot development services: custom chatbots trained on your content for support, lead capture, sales questions and booking. Book a free audit. | 149 chars. OK |
| H1 | AI Chatbot Development Services for Better Customer Conversations | OK |
| Keywords | ai chatbot, conversational ai, chatbot automation, customer service chatbot | "ai chatbot" is owned by /solutions/ai-chatbots |
| Slug field | ai-chatbot-automation | Did not match the URL key (ai-chatbots); field unused by routing. Changed to ai-chatbots |
| Template | default ServiceTemplate | No FAQ schema flag, no OG image |

## Heading tree (old)

- H1 AI Chatbot Development Services for Better Customer Conversations
  - H2 Improve Customer Support With a Custom AI Chatbot
  - H2 The Chatbots We Build (5)
  - H2 How We Keep Chatbot Answers Accurate
  - H2 Channels and Tools (6)
  - H2 What Modern AI Chatbots Can Actually Do
  - H2 Why Clickmasters (5)
  - H2 Where Chatbots Deliver the Most Value (6)
  - H2 How We Build a Chatbot (4 steps) + an untitled text block
  - H2 Frequently Asked Questions (6 one-line answers)
  - H2 CTA

## Size and links

About 1,030 body words plus 106 FAQ words. 0 in-copy internal links. The hero subheading and content were the same paragraph.

## Every factual claim on the old page

| Claim | Verdict | Action |
|---|---|---|
| "Our chatbot platform scales effortlessly from hundreds to millions of conversations … you only pay for what you use" | Unverifiable capacity claim; implies a Clickmasters platform | **Removed** |
| "Many clients find their knowledge base … improves" | Unapproved client claim | Reworded as a general effect, with no client claim |
| "Answer customer questions 24/7" | Fine as a capability | Kept in substance |
| Channels: web, WhatsApp, Messenger, Slack, Teams | Fine; Slack/Teams moved to the knowledge assistants page | Kept web and messaging |
| RAG and grounding explanation | Accurate | **Kept and expanded** (five controls, test set) |
| "Book Your Free Audit: 30 minutes" | Duration not stated elsewhere on the site's audit page | **Removed** |
| Four-step build process | Did not match the site's six phases | **Replaced** |
| Restaurants & hospitality card (reservations) | Fine, but generic | Dropped in favour of the worked example |

## Keep / fix / remove

| Item | Decision |
|---|---|
| Grounding/RAG section | Keep, rewritten with testing and "I don't know" |
| Human handoff emphasis | Keep, made specific (triggers, help desk, history) |
| "Scalable infrastructure" card | Remove |
| Six "where chatbots deliver value" cards | Replace with a worked example and industry links |
| FAQs | Replace with 12 full answers |
| No risk, disclosure or platform content | Add |
