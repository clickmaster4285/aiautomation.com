This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Analytics (Google Tag Manager)

GTM loads from `app/layout.tsx` on the visitor's first interaction (pointer, touch, key, scroll or mouse move; owner decision 18 Dec 2026). Visits with no interaction are therefore not counted in GA4 or Clarity; in exchange the tags no longer slow mobile time to interactive. GA4 and Microsoft Clarity are configured as tags inside the GTM container, not in code, so neither is loaded twice.

- **Container:** set `NEXT_PUBLIC_GTM_ID` to use a different container. Without it, the site uses the existing container `GTM-5KDWQXP7` (`lib/analytics.ts`).
- **Events:** the site pushes the events below to `window.dataLayer`. In GTM, create a Custom Event trigger for each event name and map it to a GA4 event tag.
- **Not yet done in GTM (checked 18 Dec 2026):** published container version 5 holds only the Google tag (GA4 `G-4YTCQ78SGH`), Clarity and the conversion linker. No GA4 event tag reads these dataLayer events, so GA4 receives page views only: a headless test that clicked a phone link, an email link and the audit button saw the events in the dataLayer and no GA4 request for them. Someone with GTM access needs to add one GA4 Event tag (measurement ID `G-4YTCQ78SGH`, event name `{{Event}}`, with Data Layer Variables for the parameters in the table) on a Custom Event trigger matching `^(generate_lead|click_to_call|click_to_email|whatsapp_click|calendar_booking|chat_start|audit_cta_click)$`, then publish, and mark `generate_lead` as a key event in GA4.

| Event | Sent when | Parameters |
|---|---|---|
| `generate_lead` | The contact, audit or product lead form is accepted by the CRM | `form_location` (`contact`, `audit`, `product`), `page_path` |
| `click_to_call` | Any `tel:` link is clicked | `phone_number`, `page_path` |
| `click_to_email` | Any `mailto:` link is clicked | `email_address`, `page_path` |
| `whatsapp_click` | Any `wa.me` / `whatsapp.com` link is clicked | `link_url`, `page_path` |
| `calendar_booking` | Any Calendly, Cal.com, Google Calendar, Microsoft Bookings, zcal or TidyCal link is clicked | `link_url`, `page_path` |
| `chat_start` | A link or button with `data-analytics-event="chat_start"` is clicked. No chat widget exists yet, so add this attribute to its launcher when one is added. | `link_text`, `page_path` |
| `audit_cta_click` | Any link to `/free-automation-audit` is clicked | `cta_position` (from `data-cta-position`, else `content`), `link_text`, `page_path` |

Click events come from one listener (`components/analytics/AnalyticsEvents.tsx`), so links in CMS and ERP-edited content are covered too. Any link can send another event by naming it in `data-analytics-event`. Never put what a visitor typed (name, email, phone, message) in an event.

Calls to action also carry `data-cta-position` (`hero`, `header`, `nav-menu`, `faq`, `mid-page`, ...). GTM click triggers can read it as the button's position.
