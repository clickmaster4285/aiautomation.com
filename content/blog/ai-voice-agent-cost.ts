// content/blog/ai-voice-agent-cost.ts
// Research, keyword ownership and sources: content/seo-content/blog-voice-agents-topic-seo/README.md (15 Dec 2026).
// Primary keyword: "ai voice agent cost" (with "ai voice agent pricing", "how much does an ai voice agent cost",
// "ai voice agent cost per minute", "ai phone agent pricing", "ai receptionist cost", "voice ai pricing models",
// "ai voice agent hidden costs", "ai voice agent monthly cost").
// Supports /services/ai-voice-agents (owner of "ai voice agent development", which covers BUILD cost). This post covers
// the RUNNING bill. 19 Dec 2026: Search Console query "ai voice agent pricing" worked in (about 8 visible uses); wording
// only, no price changed, so dateModified was not touched. It must not target "ai voice agent cost per call" or repeat the Test 7 component table
// (/blog/ai-voice-agent-testing owns both), must not put "AI receptionist" or "AI answering service" in the title or H1
// (the case study owns those), and must not become an ROI guide (/blog/workflow-automation-roi).
// The worked month (a fictional property management office) is illustrative, built from list prices only. It is not a
// client case and not a Clickmasters quote. Do not reuse the testing post's dental example.
// Rules: no Clickmasters prices, durations, statistics, clients or results. No links in FAQ answers.
// PRICES CHANGE OFTEN. Every price was read on the vendor's own page on 15 Dec 2026. Re-check every row before any
// update, and update `dateModified`, the "checked" dates and the at-a-glance date line together.
import type { BlogArticle } from './types';

const IMG = '/images/blog/ai-voice-agent-cost';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const aiVoiceAgentCost: BlogArticle = {
  slug: 'ai-voice-agent-cost',
  title: 'AI Voice Agent Cost: What You Actually Pay | Clickmasters',
  metaDescription:
    'AI voice agent pricing explained: platform, model, voice, phone line, numbers and transfers, priced from vendor pages, with a worked monthly bill.',
  keywords:
    'ai voice agent cost, ai voice agent pricing, how much does an ai voice agent cost, ai voice agent cost per minute, ai phone agent pricing, ai receptionist cost, voice ai pricing models, ai voice agent hidden costs, ai voice agent monthly cost',
  h1: 'AI Voice Agent Cost: Every Line on the Bill, With 2026 Prices',
  excerpt:
    'The running bill of an AI voice agent, line by line: platform, model, voice, phone minutes, numbers, add-ons and capacity. Includes one month of calls priced on five platforms from their own pricing pages.',
  ogImage: `${IMG}/og.webp`,
  category: 'AI Voice Agents',
  datePublished: '2026-12-15',
  dateModified: '2026-12-15',
  readMinutes: 12,
  intro: [
    'Search for AI voice agent cost and you will find rates from a few cents to around 50 cents a minute, and monthly plans from under $50 to almost $1,000. Both can be true, because the vendors are not pricing the same thing. One rate covers the platform only. Another bundles the language model and the voice but not the phone line. A third is a monthly plan with an allowance of minutes and a steep rate after it.',
    'This guide breaks the bill into its lines and prices each one from the vendor’s own pricing page. It then prices one month of calls on five platforms so you can compare like with like. It is written for owners, practice managers and operations leads in US small and mid-sized businesses, and for the technical staff comparing platforms for them. All prices were read on 15 December 2026. They change often, so re-check the pages linked in each section before you plan.',
  ],
  keyTakeaways: [
    'A voice agent bill has **seven lines**: platform, language model, speech and voice, phone minutes, numbers, add-ons and capacity. Headline rates rarely include all seven.',
    'Developer platforms listed **about $0.08 to $0.14 a minute** for a typical inbound set-up in our worked month, before some phone and transfer charges.',
    'Bundled receptionist plans are simple to start but **cost more once you pass the included minutes**. One plan we priced charges $0.50 a minute over its allowance.',
    '**Transfers, toll-free numbers, outbound calls, concurrency and health data** are where bills grow beyond the headline rate.',
    'Running cost and **build cost are separate**. Neither tells you the cost of a call that actually did its job.',
  ],
  sections: [
    {
      heading: 'AI voice agent cost at a glance',
      blocks: [
        {
          type: 'callout',
          title: 'AI voice agent pricing in short (checked 15 December 2026)',
          text: 'Developer voice platforms list from $0.05 a minute for hosting alone (Vapi) to $0.07–$0.44 a minute on pay as you go, depending on the models, voice and add-ons chosen (Retell). Bland lists $0.14 a minute with the models included but the phone line extra. Bundled plans include $99 a month for 1,238 minutes (ElevenLabs Agents Pro) and $49 a month for 100 minutes (RingCentral AI Receptionist). What you actually pay depends on your minutes, what each price includes, how many calls you transfer and which add-ons you need.',
        },
        {
          type: 'p',
          text: 'That is the running cost. Designing the call flows, connecting your calendar or CRM and testing the agent is a separate cost, covered further down. Calling rules, such as consent for outbound AI calls and recording notices, are covered in the calling rules section of our [AI voice agent development](/services/ai-voice-agents) page, so this guide does not repeat them.',
        },
      ],
    },
    {
      heading: 'The seven lines on an AI voice agent bill',
      blocks: [
        {
          type: 'p',
          text: 'Most AI voice agent cost per minute figures are a sum of several smaller rates. The figure below shows the seven lines. Some platforms bundle several of them; others list each one. Knowing which lines a price includes is the main skill in reading AI voice agent pricing.',
        },
        {
          type: 'figure',
          src: `${IMG}/seven-lines-1920.webp`,
          srcSet: srcSet('seven-lines'),
          alt: 'The seven lines on an AI voice agent bill: voice platform, language model, speech and voice, phone minutes, phone numbers, add-ons, and capacity, grouped into per-minute, per-month and per-call charges',
          width: 1920,
          height: 2439,
        },
      ],
      subsections: [
        {
          heading: '1. Voice platform',
          blocks: [
            {
              type: 'p',
              text: 'The platform runs the conversation: it listens, decides when the caller has finished, calls the model and speaks the reply. Retell lists its voice infrastructure at $0.055 a minute. Vapi charges $0.05 a minute for hosting. Bland does not price this line separately, because its per-minute rate includes the models.',
            },
          ],
        },
        {
          heading: '2. Language model',
          blocks: [
            {
              type: 'p',
              text: 'The model writes what the agent says. Retell lists each model it offers per minute: its own Tell-1 at $0.035, OpenAI GPT models from $0.0016 and OpenAI GPT Realtime from $0.070. Vapi passes model costs through "at cost", with "no markup". ElevenLabs lists the model as "Based on usage and varies by model." If you contract with a model provider directly, the bill is per token, not per minute. OpenAI, for example, lists gpt-realtime-2.1 audio at $32 per million input tokens and $64 per million output tokens. Any per-minute figure for a token-billed model is an estimate that depends on how much the caller and the agent say.',
            },
          ],
        },
        {
          heading: '3. Speech recognition and voice',
          blocks: [
            {
              type: 'p',
              text: 'Two more models turn the caller’s speech into text and the reply back into speech. On Retell, most voices cost $0.015 a minute and ElevenLabs voices from $0.040 a minute, so the choice of voice alone can change the rate by $0.025 a minute. On Vapi’s cost calculator, the voice ranged from $0.0146 to $0.0238 a minute for ElevenLabs and speech recognition from $0.0095 to $0.0099 a minute for Deepgram.',
            },
          ],
        },
        {
          heading: '4. Phone minutes',
          blocks: [
            {
              type: 'p',
              text: 'The phone line is billed by the carrier, either through the platform or on your own account. Twilio’s US price list shows $0.0085 a minute to receive a call on a local number, $0.014 a minute to make an outbound call and $0.022 a minute to receive a call on a toll-free number. Retell resells US telephony at $0.015 a minute, or $0.06 a minute for toll-free. Retell lists "SIP trunking or custom telephony" at no charge, and Vapi lists its own telephony and SIP as "Free": if you bring your own carrier, you pay that carrier instead.',
            },
          ],
        },
        {
          heading: '5. Phone numbers',
          blocks: [
            {
              type: 'p',
              text: 'Each number is a monthly charge. Twilio lists a US local number at $1.15 a month and a toll-free number at $2.15. Retell lists $2.00 a month for a number, $5.00 for toll-free and $10.00 for a verified number. Small amounts, but they add up for businesses that want a number per location or per campaign.',
            },
          ],
        },
        {
          heading: '6. Add-ons',
          blocks: [
            {
              type: 'p',
              text: 'Optional features are usually priced per minute or per call. Retell lists knowledge base use at +$0.005 a minute (the first 10 knowledge bases are stored free, then $8.00 a month each), advanced denoising at +$0.005 a minute, PII removal (removing personal data) at +$0.01 a minute and branded caller ID at +$0.10 per outbound call. Twilio lists call recording at $0.0025 a minute, plus $0.0005 a minute for each month a recording is stored.',
            },
          ],
        },
        {
          heading: '7. Capacity: how many calls at once',
          blocks: [
            {
              type: 'p',
              text: 'Every plan caps how many calls can run at the same time. Retell says "Every account includes 20 concurrent calls for free" and charges $8 a month for each additional concurrent call. Vapi includes 4 concurrent calls without a paid package and 10 on its $29 Core plan, then charges $10 per line per month. Bland’s Start plan allows 10 concurrent calls and 100 calls a day. ElevenLabs’ Pro plan includes 20 concurrent calls and bills "burst" calls above that at $0.16 a minute, "double the standard rate".',
            },
            {
              type: 'p',
              text: 'These seven lines give you a cost per minute. A minute is not what you are buying, though. Calls that end in the wrong place cost the same as calls that work. To turn the bill into a cost per call that actually did its job, use the formula in Test 7 of our [AI voice agent testing checklist](/blog/ai-voice-agent-testing).',
            },
          ],
        },
      ],
    },
    {
      heading: 'Four ways AI voice agent pricing is structured',
      blocks: [
        {
          type: 'p',
          text: 'AI voice agent pricing comes in four main shapes, often called voice AI pricing models, each packaging the seven lines differently. Which one is cheapest depends on how many minutes you use and how steady they are.',
        },
        {
          type: 'table',
          caption: 'Voice AI pricing models (examples from pricing pages, 15 December 2026)',
          head: ['Model', 'How it works', 'Example', 'Suits'],
          rows: [
            ['Per minute, pay as you go', 'No monthly fee. Every minute is billed at a set rate', 'Retell pay as you go; Bland Start at $0.14 a minute with no platform fee', 'Low or uncertain volume, pilots'],
            ['Platform fee plus usage', 'A monthly fee buys capacity or a lower rate, then minutes are billed', 'Vapi Core $29 a month; Bland Build $299 a month with minutes at $0.12', 'Steady volume that needs more capacity'],
            ['Bundled minutes', 'A monthly plan includes a set number of minutes, then an overage rate', 'ElevenLabs Agents Pro $99 for 1,238 minutes, then $0.08 a minute; RingCentral AI Receptionist from $49 for 100 minutes, then $0.50 a minute', 'Predictable volume close to the allowance'],
            ['Per outcome', 'Billed per resolved conversation rather than per minute', 'None of the five voice platforms priced here offers it; more often seen in customer service software', 'High volume where resolutions are clearly defined'],
          ],
        },
        {
          type: 'p',
          text: 'None of the voice platforms priced here offers outcome pricing; it is more often seen in [AI customer service automation](/products/ai-customer-support/ai-customer-service-automation) software. Our guide to [choosing AI voice agent software](/products/ai-customer-support/ai-voice-agent) explains how it interacts with containment rates. For low or uncertain call volume, pay as you go keeps the risk small. For steady volume, a plan that lowers the per-minute rate can pay for its fee. For spiky volume, check the concurrency limit and the burst or overage rate before the headline price.',
        },
      ],
    },
    {
      heading: 'AI voice agent monthly cost: one month of calls on five platforms',
      blocks: [
        {
          type: 'callout',
          title: 'Illustrative example, not a client case or a quote',
          text: 'A property management office sends after-hours and lunchtime calls to an agent that logs maintenance requests and answers tenant questions. Assume 300 inbound calls a month, 3 minutes each with the agent (900 agent minutes), and 60 urgent calls transferred to an on-call phone, each lasting 4 minutes after the transfer (240 minutes). One US local number. List prices only, read on 15 December 2026. No discounts, taxes or set-up work.',
        },
        {
          type: 'table',
          caption: 'Same calls, five price tags (illustrative, list prices, 15 December 2026)',
          head: ['Platform and plan', 'How it is worked out', 'Illustrative monthly total'],
          rows: [
            ['Retell, pay as you go, built from components', '$0.055 voice infrastructure + $0.035 Tell-1 model + $0.015 voice + $0.015 US telephony = $0.12 a minute × 900 = $108.00; number $2.00; after transfer only telephony continues: 240 × $0.015 = $3.60', '**About $113.60**'],
            ['Vapi, no success package, Twilio number', '$0.05 hosting + model costs from Vapi’s calculator (Deepgram, OpenAI and ElevenLabs ranges) = $0.0818–$0.1289 a minute × 900 = $73.62–$116.01; Twilio inbound 900 × $0.0085 = $7.65; number $1.15', '**About $82.42–$124.81**, plus the transferred calls, which the page does not price'],
            ['Bland Start', '900 × $0.14 = $126.00; transfer minutes on Bland’s telephony 240 × $0.05 = $12.00', '**About $138.00**, plus the phone line, billed separately at pass-through cost'],
            ['ElevenLabs Agents Pro', '$99 a month includes 1,238 minutes, which covers the 900; the model is billed "based on usage"; ElevenLabs adds no telephony fee, so Twilio inbound 900 × $0.0085 = $7.65 and a number $1.15', '**About $107.80 plus model usage** and any transfer legs'],
            ['RingCentral AI Receptionist, standalone', '$49 a month includes 100 minutes; 800 more minutes × $0.50 = $400.00', '**About $449.00**, before 30-second rounding'],
          ],
        },
        {
          type: 'p',
          text: 'Notes on the table: Vapi’s model costs are a range because they depend on which models you pick, so the total is a range too. Where a vendor’s page does not price a line, such as the transferred leg on Vapi or the model on ElevenLabs, the table says so rather than guessing. The RingCentral price is the page’s "Starts at" price; check the plan terms for your account.',
        },
      ],
      subsections: [
        {
          heading: 'What the table shows',
          blocks: [
            {
              type: 'list',
              items: [
                '**The developer platforms land close together.** At 900 minutes, Retell, Vapi, Bland and ElevenLabs all came out between roughly $80 and $140 before the unpriced lines. Differences in model and voice choice move the total as much as the choice of platform.',
                '**The bundled receptionist plan is not cheap above its allowance.** At 100 minutes a month the RingCentral plan costs $49. At 900 minutes it costs roughly three to five times as much as the developer platforms. What it buys is a ready-made product inside a phone system, with no build. That is worth paying for at low volume, and expensive at high volume. This is the main trade-off behind most AI receptionist cost comparisons.',
                '**The developer platforms need building.** The lower rates assume someone designs the prompts, call flows, transfers and integrations, and tests them. That cost is not in the table.',
                '**The table excludes failures.** If 1 call in 10 ends in the wrong place, you pay for it anyway. That is why the cost of a completed call matters more than the cost of a minute.',
              ],
            },
            {
              type: 'p',
              text: 'If most of your calls are bookings, an [appointment booking automation](/solutions/appointment-booking-automation) that offers a booking link by text or chat may handle part of the volume for less. For the full range of call types worth automating, see our [AI voice agent examples and use cases](/solutions/ai-voice-agents).',
            },
          ],
        },
      ],
    },
    {
      heading: 'AI voice agent hidden costs the headline rate leaves out',
      blocks: [
        {
          type: 'p',
          text: 'Six lines are easy to miss when you compare AI voice agent pricing on headline rates alone.',
        },
      ],
      subsections: [
        {
          heading: 'What happens to billing after a transfer',
          blocks: [
            {
              type: 'p',
              text: 'Platforms treat transferred calls differently. Retell says that "Once the call is transferred, the AI voice agent fee stops" and "Only the telephony fee continues for the remainder of the transferred call." Bland bills transfer minutes at $0.05 a minute on Start and $0.04 on Build. Bland also says customers who bring their own telephony do not pay its transfer fees. Twilio’s price list charges per minute for each call it carries. If the agent forwards a call by dialing out, the inbound call and the new outbound call are likely to be billed side by side ($0.0085 plus $0.014 a minute on a local number); the price list does not spell this out, so confirm it with your platform. Handing a call to another phone system over SIP is listed at $0.10 per refer. If many of your calls end with a person, model this line separately.',
            },
          ],
        },
        {
          heading: 'Billing increments and rounding',
          blocks: [
            {
              type: 'p',
              text: 'A rate per minute says nothing about how partial minutes are counted. RingCentral’s AI Receptionist page says "Call time is rounded up and billed in 30-second increments", so a 61-second call counts as 90 seconds, against both the included minutes and any overage. Retell, by contrast, says each call "is tracked to the nearest second". With short calls, rounding can add a noticeable share to the bill. Ask each vendor how it rounds before you compare rates.',
            },
          ],
        },
        {
          heading: 'Toll-free and outbound calls cost more',
          blocks: [
            {
              type: 'p',
              text: 'On Twilio, receiving a call on a toll-free number costs $0.022 a minute against $0.0085 on a local number, and an outbound call costs $0.014 a minute. On Retell, toll-free telephony is $0.06 a minute against $0.015 for a local number. A toll-free line can multiply the phone part of the bill, even though it is a small part of the total. Outbound calls also raise consent questions, which is why we start with inbound calls.',
            },
          ],
        },
        {
          heading: 'Capacity for busy hours',
          blocks: [
            {
              type: 'p',
              text: 'Concurrency is priced for your busiest hour, not your average. If Monday morning brings 15 calls at once and your plan includes 4 or 10, the extra callers either wait or cost extra. Count your peak from your phone system’s call log before you choose a plan.',
            },
          ],
        },
        {
          heading: 'Health data and HIPAA',
          blocks: [
            {
              type: 'p',
              text: 'If calls include patient information, you need a business associate agreement with every vendor that handles it. That is not always available on standard plans. Vapi lists HIPAA compliance as an add-on at $2,000 a month per organization. ElevenLabs lists "BAAs for HIPAA customers" under its Enterprise plan. Check this before you compare prices, because it can change which plans are possible at all. Our [AI automation for healthcare](/industries/ai-automation-for-healthcare) page covers the wider rules for patient data.',
            },
          ],
        },
        {
          heading: 'Testing minutes',
          blocks: [
            {
              type: 'p',
              text: 'Test calls are billed too. On Retell, for example, a test call from the browser "bills like any web call" (voice infrastructure, model, voice and add-ons, with no telephony charge), and a good test plan runs dozens of scenarios several times after every change. Budget for them. The [AI voice agent testing checklist](/blog/ai-voice-agent-testing) explains what to test and how test calls are billed on one platform.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Build cost is a separate line from AI voice agent cost',
      blocks: [
        {
          type: 'p',
          text: 'Everything above is the running cost: what you pay the providers each month. The other cost is the work that makes those minutes useful. That means writing the call flows and the agent’s instructions, deciding when to transfer and to whom, connecting a calendar, CRM or ticketing system through [AI integration services](/products/general-ai-automation/ai-integration-services), and testing with real voices on real phones.',
        },
        {
          type: 'p',
          text: 'What moves build cost is the number of call types, your phone set-up, how many systems the agent connects to, languages, and rules around recording or health data. Our [AI voice agent development](/services/ai-voice-agents) page explains each of these, and why platform charges are paid by you directly to each provider, with the accounts in your name. If the agent will also work across chat and email, our [AI agents and assistants](/services/ai-agents-and-assistants) service covers the wider build, and an [AI chatbot](/services/ai-chatbots) can take the same questions on your website. The [free automation audit](/free-automation-audit) ends with a scoped proposal if there is a fit.',
        },
      ],
    },
    {
      heading: 'Comparing AI voice agent cost with a person on the phone',
      blocks: [
        {
          type: 'p',
          text: 'Comparisons with a receptionist’s salary are common, and often use unsourced figures. The US Bureau of Labor Statistics puts the median wage for receptionists at $18.27 an hour, or $38,010 a year, in May 2025. Use it as a sense check, with three caveats:',
        },
        {
          type: 'list',
          items: [
            'Wages exclude benefits, payroll taxes, training and cover for absence, so the cost of employing someone is higher than the wage.',
            'A person is paid for every staffed hour, while a voice agent is billed for talk time. The worked month above is 15 hours of agent conversation, spread across hours when nobody is at the desk.',
            'A person handles calls an agent should not: upset callers, complex complaints and anything the agent was not designed for. We usually start an agent on after-hours and overflow calls, alongside the person rather than instead of them.',
          ],
        },
        {
          type: 'p',
          text: 'For the business case beyond the phone bill, such as time saved, calls recovered and payback, see [how to measure workflow automation ROI](/blog/workflow-automation-roi). For a worked design of an AI receptionist that answers and follows up on enquiries, read our [AI receptionist case study](/case-studies/ai-receptionist-lead-response-automation).',
        },
      ],
    },
    {
      heading: 'How to estimate your own AI voice agent cost in five steps',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Count your calls by hour.** Export a month of call logs from your phone system and count the calls in the hours the agent would cover. Note the busiest hour for capacity.',
            '**Find the average call length.** Use the logs for the call types the agent would take. Different call types can differ a lot in length, so average them separately.',
            '**Estimate the transfer share.** Decide which calls must reach a person and estimate how long they last after the transfer.',
            '**Pick an AI voice agent pricing model.** Pay as you go for a pilot or low volume; a plan if your minutes are steady and near an allowance. Check the overage rate.',
            '**Add the fixed lines and re-check prices.** Add numbers, extra capacity, add-ons such as recording, and testing minutes. Then open each vendor’s pricing page on the day you decide, because rates change.',
          ],
        },
        {
          type: 'p',
          text: 'Multiply minutes by the per-minute rate, add the monthly lines, and you have a running cost you can defend. Divide it by the calls you expect to complete properly, and you have the number that matters most.',
        },
        {
          type: 'callout',
          title: 'Get your own numbers checked',
          text: 'Send us a month of call logs. In the [free automation audit](/free-automation-audit) we look at your call volumes and lengths, the platforms that would fit, and whether a voice agent, a simpler receptionist plan or neither makes sense.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'How much does an AI voice agent cost per month for a small business?',
      answer:
        'It depends mostly on minutes. In our illustrative month of 300 three-minute calls (900 minutes), list prices on 15 December 2026 gave roughly $80 to $140 on developer platforms such as Retell, Vapi, Bland and ElevenLabs, before some phone and transfer charges, and about $449 on a bundled receptionist plan with 100 included minutes. Build work is extra.',
    },
    {
      question: 'Is the per-minute price all-in?',
      answer:
        'Rarely. Bland includes the language model, speech recognition and voice in its rate but bills the phone line separately. Vapi passes model costs through at cost on top of its hosting fee. ElevenLabs bills the model by usage and adds no telephony fee of its own, so you pay your carrier. Retell lists each part separately, including telephony.',
    },
    {
      question: 'Do I pay for the AI after a call is transferred to a person?',
      answer:
        'It depends on the platform. Retell says the AI voice agent fee stops on transfer and only the telephony fee continues. Bland bills transferred minutes at a lower rate. If the platform forwards the call by dialing out on your carrier account, the original call and the new call may both be billed while they are connected, so check how your set-up handles transfers.',
    },
    {
      question: 'Are AI receptionist plans cheaper than building on Retell or Vapi?',
      answer:
        'At low volume they can be, because there is no build and the plan includes a set number of minutes. Above the allowance they often cost more: the RingCentral AI Receptionist plan we priced charges $0.50 a minute over its 100 included minutes, against about $0.08 to $0.14 a minute on developer platforms.',
    },
    {
      question: 'Does it cost more to make calls than to receive them?',
      answer:
        'Usually, yes. On Twilio’s US price list, an outbound call costs $0.014 a minute against $0.0085 to receive a call on a local number. Some platforms also charge per outbound call for features such as branded caller ID. Outbound AI calls also need the right consent before you make them.',
    },
    {
      question: 'Can I keep my existing business phone number?',
      answer:
        'Usually. Most set-ups either forward calls from your existing number to the agent or connect your phone system to the platform over SIP. Retell lists SIP trunking or custom telephony at no charge, and Vapi lists its SIP connection as free, but your own carrier may still charge for the forwarded minutes.',
    },
    {
      question: 'Why is AI voice agent pricing so different between vendors?',
      answer:
        'Because they include different lines. A hosting-only rate leaves out the model, voice and phone line. An all-in rate includes some or all of them. A bundled plan spreads a monthly fee across an allowance. Compare prices only after listing which of the seven lines each one covers.',
    },
    {
      question: 'Are there extra costs for healthcare calls?',
      answer:
        'Often. Calls that include patient information need a business associate agreement with each vendor that handles them. Some vendors offer this only as an add-on or on enterprise plans: Vapi lists HIPAA compliance at $2,000 a month, and ElevenLabs lists BAAs under its Enterprise plan.',
    },
  ],
  related: [
    { label: 'AI Voice Agent Development', href: '/services/ai-voice-agents' },
    { label: 'AI Voice Agent Testing Checklist', href: '/blog/ai-voice-agent-testing' },
    { label: 'AI Voice Agent Software', href: '/products/ai-customer-support/ai-voice-agent' },
    { label: 'AI Voice Agents: Examples and Use Cases', href: '/solutions/ai-voice-agents' },
    { label: 'AI Receptionist Case Study', href: '/case-studies/ai-receptionist-lead-response-automation' },
    { label: 'Workflow Automation ROI', href: '/blog/workflow-automation-roi' },
  ],
  sources: [
    { label: 'Retell AI: Pricing', url: 'https://www.retellai.com/pricing', checked: '2026-12-15' },
    { label: 'Vapi: Pricing', url: 'https://vapi.ai/pricing', checked: '2026-12-15' },
    { label: 'Bland AI: Pricing', url: 'https://www.bland.ai/pricing', checked: '2026-12-15' },
    { label: 'ElevenLabs: Agents pricing', url: 'https://elevenlabs.io/pricing/agents', checked: '2026-12-15' },
    { label: 'Twilio: Voice pricing, United States', url: 'https://www.twilio.com/en-us/voice/pricing/us', checked: '2026-12-15' },
    { label: 'OpenAI: API pricing', url: 'https://developers.openai.com/api/docs/pricing', checked: '2026-12-15' },
    { label: 'RingCentral: AI Receptionist pricing', url: 'https://www.ringcentral.com/pricing/ai-receptionist', checked: '2026-12-15' },
    { label: 'US Bureau of Labor Statistics: Receptionists, Occupational Outlook Handbook', url: 'https://www.bls.gov/ooh/office-and-administrative-support/receptionists.htm', checked: '2026-12-15' },
  ],
};
