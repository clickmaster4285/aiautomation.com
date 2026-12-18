# 10 — Quality review

## Verification (7 Dec 2026, local dev server)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Clean |
| GET /services/ai-voice-agents | 200 |
| Title, meta, H1 | Match file 09 |
| Schema | Service, FAQPage (12 Q/A), BreadcrumbList |
| Diagrams | 4 inline figures render; heights match (1153, 1321, 1163, 977) |
| Internal hrefs | 76 unique, all 200 |
| Screenshots | 1440 and 390: calling-rules cards, route table (link in cell renders), privacy section |
| Size | 2,845 body words + 685 FAQ words; 28 in-copy links to 18 destinations |
| Line endings | CRLF kept |

## SEO score (/100)

| Criterion (max) | Old | New | RaftLabs (best competitor) |
|---|---|---|---|
| Intent and direct answer (15) | 10 | 14 | 13 |
| Topical depth (15) | 8 | 14 | 14 |
| Accuracy, sourcing, dates (15) | 3 | 14 | 10 |
| Original value (10) | 3 | 9 | 9 |
| On-page SEO (10) | 6 | 9 | 8 |
| Internal links and ownership (10) | 1 | 9 | 8 |
| Trust / E-E-A-T (10) | 2 | 7 | 6 |
| Conversion and pricing (10) | 5 | 7 | 9 |
| Readability (5) | 3 | 5 | 3 |
| **Total** | **41** | **88** | **80** |

Others: ElevenLabs guide 79, Fora Soft 69, Aircall 66. Self-assessed.

**Still losing points on:** pricing (RaftLabs and Fora Soft publish starting prices) and trust (no named author or approved, dated call results).

## Remaining issues

1. **Outbound policy** must be confirmed (file 08). If outbound is offered beyond reminders and requested callbacks, the page needs the consent-revocation rules (FCC 26-67, effective 25 Nov 2026) and counsel review.
2. PECR regulation 19 wording rests on the regulation and an ICO snippet (ICO pages returned 403). Check the ICO guidance in a browser; it is under review after the Data (Use and Access) Act 2025.
3. Latency figures are vendor claims and are labelled as such.
4. Twilio's BAA coverage of Voice was not verified, so Twilio is not named in the health-data bullet.

## [CONFIRM] items

See file 08: removed reviews, outbound policy, platforms, scope statements, "fix an existing voice agent", healthcare, illustrative example, price, removed marketing sections.

## Re-verification dates

- January 2027: California AB 1609 (in force 1 Jan 2027), FCC AI-call disclosure proposal, ICO guidance.
- March 2027: all platform and telephony prices; BAA availability; OpenAI data terms.

## Suggested company claims (NOT on the page)

- Number of voice agents built and call types handled.
- A dated, consented client example (answered calls, bookings, transfers).
- Recorded demo calls.
- A named author or reviewer.
