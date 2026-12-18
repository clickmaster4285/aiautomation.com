# 10 · Quality review

Verified on a local production build (`next build` and `next start -p 3100`) on 8 December 2026.

| Check | Result |
|---|---|
| `tsc --noEmit` | Pass |
| `next build` | Pass (only the known local ERP fetch warnings) |
| /products/ai-marketing-automation | 200 |
| Title and meta length | 55 and 155 characters |
| H1 | "AI Marketing Automation That Drafts, Sorts and Reports", four lines at 390 px |
| Links on page | 76 checked, all 200 |
| Structured data | Organization, WebSite, BreadcrumbList, Service, FAQPage (12 questions) |
| Open Graph image | 200, absolute https URL |
| Horizontal overflow | None at 1440 or 390 px (31 screenshots at each width) |
| Words | About 4,700 body words (a little over the 4,200 target) plus 666 in the FAQs |
| Line endings | CRLF kept (494 lines) |

## Template findings

- No figures can go inside sections, and `hero.image` is used only for Open Graph and Twitter, so this page has an Open Graph image only.
- **Links render only in rich-text fields:** paragraphs in intro, explainer, aiAutomation, spotlight and extras, plus `features.intro` and `gettingStarted.intro`.
  - `howItWorks.intro`, `benefits.intro` and `whyUs.intro` are plain text, so a markdown link there shows as raw text.
  - The first build had two links in those intros. They showed as `[text](/path)` on the page and were moved.
  - /products/ai-customer-support has the same problem in its `howItWorks.intro`: the link to AI customer service automation shows as raw text. It needs a one-line fix.
