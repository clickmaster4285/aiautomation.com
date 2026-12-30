# /services/ai-voice-agents: SEO improvement, 30 Dec 2026

Status: in the working tree, not committed or deployed. Own estimate: 70 to 84 of 100 (split in service-page-scores-2026-12-29.md). Source file: content/services/ai-voice-agents.ts.

| Limit found | Fix |
|---|---|
| Very long: 52,861 px on mobile, 7,132 words, 25 main sections | 36,934 px (30% shorter), about 4,650 words, 19 main sections |
| No first-hand evidence | New section: how well speech recognition hears 70 spoken details on a phone line. Script at /downloads/voice-detail-hearing-test.mjs.txt |
| 14 sources in one block | Each source linked where it is used, re-read on 30 December |
| Wrong fact: ElevenLabs keeps conversation data for two years | Its docs now say no time limit. Corrected |
| No review date, nobody named as responsible | Review date added; founder and company facts from lib/company-facts.ts |

## Test result (values fully right)

| Detail (10 each) | Larger model, phone line | Smaller model, phone line | Larger model, phone line plus people talking |
|---|---|---|---|
| Phone number | 10 | 9 | 10 |
| Date | 10 | 10 | 9 |
| Time | 10 | 10 | 8 |
| Booking reference | 9 | 9 | 6 |
| Surname, spelled | 8 | 9 | 2 |
| Surname, said | 4 | 3 | 4 |
| Email address | 1 | 1 | 0 |
| **Total of 70** | **52** | **51** | **39** |

All 18 wrong values on the phone line (larger model) looked normal. Clear audio scored 50 with both models; the smaller model scored 32 with noise.

The first run was discarded because of our own faults: the phrase "four forty free?" invited "4:43", and the scoring marked correct answers such as "references F9S30" as wrong. A repeat run of the smaller model gave identical results on all 210 clips. The larger model was run once with the final script.

Limits: computer voices, small open models, no live calls, and some hard surnames chosen on purpose. The computer voices may also mispronounce some names. The page states the main limits.

Removed as not re-verified or owned by another page: vendor response-time claims, OpenAI realtime HIPAA eligibility, the Lingo Telecom penalty, AB 1609, the OWASP line and the Retell cost sum (the cost guide has the arithmetic).

Inbound link added from the voice agent testing post.

Checks: tsc, eslint and build clean; all 48 links return 200; schema parses; no raw markup; no overflow at 390 or 1440 px; no console errors after moving two links that sat inside linked cards; script score 100. Lighthouse mobile, local, 3 runs: performance 99, accessibility 97, SEO 100, no layout shift. The accessibility point is a diagram label measured mid fade-in; its final colour (60% white on near-black) has enough contrast.

Needed for 90: deploy, www certificate and HTTP/2; an approved client result; independent reviews; a named technical reviewer.
