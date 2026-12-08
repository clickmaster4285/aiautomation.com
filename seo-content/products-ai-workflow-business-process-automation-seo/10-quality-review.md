# 10 · Quality review

Checked on a local production build (`next build && next start -p 3100`) on 8 December 2026.

| Check | Result |
|---|---|
| `next build` (includes type check) | Pass (only the known local ERP fetch warnings) |
| Page status | 200 |
| Title, meta, H1 | As in 08 |
| H2s | 29 rendered (including template sections) |
| Links on page | 75 checked, 0 non-200 |
| Raw `[text](/path)` in visible text | 0 |
| Structured data | Organization, WebSite, BreadcrumbList, Service, FAQPage with 12 questions |
| Open Graph image | 200, absolute https URL |
| Horizontal overflow | None at 1440 px or 390 px |
| H1 on mobile (390 px) | 5 lines |
| Line endings | LF, as before |
| Body words / FAQ words | about 4,400 / 583 |

Notes: the "Platforms and Systems We Work With" heading leaves "We" alone on a line at 1440 px; that is the template's accent-word split and is the same on other product pages. Port 3100 server stopped; port 3000 not touched.
