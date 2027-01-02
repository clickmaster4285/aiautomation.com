// content/blog/omnichannel-customer-support.ts
// Research, keyword evidence, competitor notes, overlap check and sources:
// content/seo-content/blog-omnichannel-customer-support-seo/README.md
// Images: hand-written SVG in public/images/blog/omnichannel-customer-support/. No ogImage, so the site default is used.
// Primary keyword: "omnichannel customer support", with "omnichannel customer service examples", "omnichannel vs multichannel
// customer service", "omnichannel whatsapp integration" and "customer service context" (Google US autocomplete). No volume,
// difficulty or CPC was available; none is stated.
// Supports /solutions/customer-support-automation (primary), /solutions/ai-chatbots and /solutions/ai-voice-agents.
// Boundaries (link, do not target): support-ticket-triage-automation owns classification, priority and routing;
// automated-lead-qualification-chat-phone owns one lead record for sales; ai-agent-memory-persistent-context owns memory
// architecture; ai-chatbot-testing and ai-voice-agent-testing own single-channel tests; "omnichannel customer support software"
// and "platform" are commercial terms for the /products/ai-customer-support pages.
// Angle: recognizing a customer is not verifying them, and the case, not the transcript, is what has to travel.
// The lamp example is fictional. It is used in the worked example, the handover template, workflow.svg and banner.svg
// (chat Monday, WhatsApp Tuesday, call Wednesday, ships Friday, case C-2071). Keep them in step.
import type { BlogArticle } from './types';

const GARTNER = 'https://futurecio.tech/seamless-transition-between-channels-is-key-to-cx-outcomes/';
const META_BSUID = 'https://developers.facebook.com/documentation/business-messaging/whatsapp/business-scoped-user-ids/';
const META_WINDOW = 'https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages';
const TWILIO = 'https://www.twilio.com/docs/conversations/orchestrator/concepts/profiles';
const MS_IDENTIFY = 'https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/record-identification-rule';
const AWS_CHAT = 'https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html';
const HUBSPOT = 'https://knowledge.hubspot.com/records/merge-records';
const STRIPE = 'https://docs.stripe.com/webhooks';
const FTC = 'https://consumer.ftc.gov/consumer-alerts/2025/09/ignore-unexpected-calls-about-loans-you-didnt-apply';
const NIST = 'https://pages.nist.gov/800-63-4/sp800-63b.html';
const GDPR = 'https://gdpr-info.eu/art-5-gdpr/';
const HIPAA = 'https://www.law.cornell.edu/cfr/text/45/164.514';

const IMG = '/images/blog/omnichannel-customer-support';

export const omnichannelCustomerSupport: BlogArticle = {
  slug: 'omnichannel-customer-support',
  title: 'Omnichannel Customer Support: Keep Context | Clickmasters',
  metaDescription:
    'Omnichannel customer support keeps one case across chat, WhatsApp, email and phone. Learn to match identity, avoid duplicate tickets and pass on context.',
  keywords:
    'omnichannel customer support, omnichannel customer service, omnichannel customer service examples, omnichannel vs multichannel customer service, omnichannel support, omnichannel ai support, omnichannel whatsapp integration, customer service context, customer identity resolution, customer conversation history',
  banner: {
    src: `${IMG}/banner.svg`,
    alt: 'A chat on Monday, a WhatsApp message on Tuesday and a phone call on Wednesday all join one support case, C-2071',
    width: 1280,
    height: 420,
  },
  h1: 'Omnichannel Support: Keep Context Across Chat, WhatsApp and Phone',
  excerpt:
    'How to keep one customer history across website chat, WhatsApp, email and phone: matching identity safely, avoiding duplicate tickets, syncing CRM and help desk, and handing over without repeat questions.',
  category: 'AI Chatbots',
  datePublished: '2027-01-02',
  dateModified: '2027-01-02',
  readMinutes: 18,
  intro: [
    'A customer explains a problem in your website chat on Monday. On Tuesday they send a photo by WhatsApp. On Wednesday they call, and the first question they hear is: "Can you tell me what this is about?"',
    'Nobody did anything wrong. The chat tool, the messaging app and the phone system each did its job, and none of them knew about the others. The customer became the only link between them.',
    '**Omnichannel customer support** moves that job from the customer to your systems. This guide explains how to do it: how to recognize the same person on different channels, when recognition is not enough, which records to keep, and what to do when the systems disagree.',
  ],
  keyTakeaways: [
    '**Recognizing a customer is not verifying them.** A matching phone number can find a record. It should not open it.',
    '**Carry the case, not the transcript.** The next person needs the problem, what was done, what was promised and what is still open.',
    '**Separate the customer, the conversation and the case.** One case can hold many conversations.',
    '**Do not rely on the phone number for WhatsApp.** Messages can now arrive without one.',
    '**Plan for a failed lookup.** "I can’t see your earlier messages" is better than a confident wrong answer.',
  ],
  sections: [
    {
      heading: 'What is omnichannel customer support?',
      blocks: [
        {
          type: 'p',
          text: 'Omnichannel customer support means a customer can start on one channel and continue on another without starting again. Website chat, WhatsApp, email and phone all read from and write to the same customer and case records, so whoever answers next knows what has already happened.',
        },
      ],
      subsections: [
        {
          heading: 'Omnichannel vs multichannel customer service',
          blocks: [
            {
              type: 'p',
              text: 'Multichannel means you offer several channels. Omnichannel means those channels share what they know. You can have six channels and still be purely multichannel.',
            },
            {
              type: 'table',
              caption: 'The difference shows when a customer switches',
              head: ['Question', 'Multichannel', 'Omnichannel'],
              rows: [
                ['Where is the history?', 'In each tool', 'On one case, linked to one customer'],
                ['What happens on a switch?', 'The customer explains again', 'The next person or assistant continues'],
                ['How many tickets for one problem?', 'Often one per channel', 'One, with several conversations inside it'],
                ['Who owns the problem?', 'Whoever answered last', 'A named owner until it is solved'],
                ['What do you measure?', 'Results per channel', 'Whether the problem was solved'],
              ],
            },
            {
              type: 'p',
              text: 'Multichannel is not a failure. If you have two channels, a handful of messages a day and one person reading both, that person is your integration. The trouble starts when volume, shifts or AI assistants mean nobody sees everything.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How customer context gets lost between channels',
      blocks: [
        {
          type: 'p',
          text: `Switching is risky even at large companies. In a Gartner survey of 1,492 customers in December 2022, 62% of channel transitions were "high-effort", meaning that switching did not lead to a resolution ([reported by FutureCIO](${GARTNER})). The causes are usually ordinary:`,
        },
        {
          type: 'list',
          items: [
            '**Each channel knows the customer by a different name.** Chat has a browser session, WhatsApp an account ID, email an address and the phone a number.',
            '**The conversation is saved, but not where it is needed.** The transcript sits in the chat tool, while the phone agent looks at the CRM.',
            '**Only the words are kept.** A transcript shows what was said. It may not show that a replacement was ordered an hour later.',
            '**Promises are not recorded.** "We’ll call you tomorrow" exists only in the chat window.',
            '**The update arrives late.** The customer calls two minutes after chatting, and the systems sync every hour.',
          ],
        },
        {
          type: 'p',
          text: 'The cost is not only annoyance. Two agents may work on the same problem and give different answers, or both send a refund. And an AI assistant without context repeats the advice that already failed.',
        },
      ],
    },
    {
      heading: 'The records behind a unified customer conversation history',
      blocks: [
        {
          type: 'p',
          text: 'Many projects begin by trying to put every message in one long thread. That makes a pile, not a history. Keep five kinds of records and link them:',
        },
        {
          type: 'table',
          caption: 'Five linked records, with a fictional example',
          head: ['Record', 'What it holds', 'Example'],
          rows: [
            ['Customer', 'The person or account, with contact details and consent choices', 'Customer 5518'],
            ['Channel identity', 'Each address or ID they use, how it was linked and when', 'A store login, a WhatsApp ID, a mobile number'],
            ['Interaction', 'One chat, message thread, email or call, with its own conversation ID', 'Chat on Monday, call on Wednesday'],
            ['Case or ticket', 'One problem, with an owner, a status and a next step', 'C-2071, lamp arrived cracked'],
            ['Action log', 'What was done or promised, by whom, and the result', 'Replacement ordered, ships Friday'],
          ],
        },
        {
          type: 'p',
          text: 'The case is the center. A customer may have two open problems, so "load the latest conversation" can load the wrong one. Give every interaction its own ID, attach it to a case, and keep the original even when you also store a summary.',
        },
        {
          type: 'p',
          text: 'Deciding what an AI assistant should remember between visits is a related question. Our guide to [AI agent memory](/blog/ai-agent-memory-persistent-context) covers storage, scope and deletion.',
        },
      ],
      subsections: [
        {
          heading: 'Write a summary people can act on',
          blocks: [
            {
              type: 'p',
              text: 'AI is useful here, because nobody reads four transcripts while a caller waits. But a summary can be wrong, and a wrong one travels to every channel. So fill in the facts, such as order number, status and promised date, from the systems that hold them. Let AI write only the description of the problem. Link the original, and let people correct the summary.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How to match customer identity across channels',
      blocks: [
        {
          type: 'p',
          text: 'This step decides whether the rest helps or harms. If you miss a match, the customer repeats themselves. If you make a false match, you show one person another person’s orders. The second mistake is far worse, so design for it.',
        },
        {
          type: 'table',
          caption: 'What each signal can and cannot tell you',
          head: ['Signal', 'Useful for', 'Why it is not proof', 'Treat as'],
          rows: [
            ['Signed-in session', 'Linking a chat to an account', 'Strong, but someone may share the device', 'Verified, for that session'],
            ['Email address', 'Finding a record', 'Addresses can be shared, mistyped or forged', 'Possible match'],
            ['Phone number on a call', 'Finding a record', 'Numbers are shared, reassigned and faked', 'Possible match'],
            ['WhatsApp ID', 'Recognizing a returning WhatsApp user', 'Shows the same account, not who holds the phone', 'Possible match until linked'],
            ['Order or case number', 'Finding the right problem', 'It is printed on parcels and forwarded in emails', 'Possible match'],
            ['Name', 'Greeting someone', 'Many people share it', 'Never a match by itself'],
          ],
        },
        {
          type: 'p',
          text: `Caller ID deserves special care. The US Federal Trade Commission’s advice to consumers is blunt: "Don’t trust caller ID" ([FTC](${FTC})). The same caution applies to a business that receives calls.`,
        },
      ],
      subsections: [
        {
          heading: 'Use three levels: unknown, possible and verified',
          blocks: [
            {
              type: 'table',
              caption: 'What each level allows',
              head: ['Level', 'Meaning', 'The assistant may', 'The assistant may not'],
              rows: [
                ['Unknown', 'No record found, or more than one', 'Answer general questions, open a new case', 'Mention any record'],
                ['Possible', 'One signal points to one record', 'Ask a question that helps confirm it', 'Reveal that a record exists, or what is in it'],
                ['Verified', 'The customer passed a check your business chose', 'Discuss the case and take permitted actions', 'Take high-risk actions without a further check'],
              ],
            },
            {
              type: 'p',
              text: 'The matching can be automatic. The step from possible to verified should not be assumed. Sign-in is a good check, as is a one-time code shown inside the customer’s account. Attach the result to the interaction with the method and time, so the next agent knows it was done and can see when it is too old.',
            },
            {
              type: 'p',
              text: `Be careful with codes sent elsewhere. US federal guidance on digital identity does not allow email for this kind of code, and it classes codes sent by text or phone call as "restricted" ([NIST SP 800-63B](${NIST})). It is written for government systems, so it may not bind you, but it is a sensible warning. Match the check to the risk: a delivery date needs less than a change of address.`,
            },
          ],
        },
        {
          heading: 'Why a phone number is no longer enough for WhatsApp',
          blocks: [
            {
              type: 'p',
              text: `Many integrations use the WhatsApp phone number as the customer key. That assumption is breaking. Meta now supports usernames, and when a person has adopted one, their number is usually left out of the message data. Exceptions include recent contact with that number, within 30 days, or a user in your contact book ([Meta](${META_BSUID})).`,
            },
            {
              type: 'p',
              text: 'What you receive instead is a **business-scoped user ID**: an identifier for that person in relation to your business. Three practical consequences follow:',
            },
            {
              type: 'list',
              items: [
                '**Store the ID next to the phone number,** and accept messages that have only the ID.',
                '**Handle changes.** The ID is regenerated when the person changes their phone number. Meta sends a notification with the old ID, so you can link the two.',
                '**Link it once, properly.** Ask the customer to sign in or confirm, then save the WhatsApp ID on their record.',
              ],
            },
            {
              type: 'p',
              text: 'If your WhatsApp integration was built before 2026, ask your provider how it handles a message without a phone number.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How to avoid duplicate customers and duplicate tickets',
      blocks: [
        {
          type: 'p',
          text: 'These are two separate problems. A duplicate customer is one person with two records. A duplicate ticket is one problem with two cases.',
        },
        {
          type: 'list',
          items: [
            '**Search before you create.** Put phone numbers in one international format and email addresses in lowercase first, or the same number will look like two.',
            '**Look for an open case.** If a verified customer has one about the same order or product, attach the new conversation to it.',
            '**Ask when it is unclear.** "Is this about the cracked lamp, or something new?" takes five seconds. Ask only after verification.',
            '**Link before you merge.** A link can be removed. A merge often cannot: HubSpot, for example, states that "it’s not possible to unmerge records" ([HubSpot](' + HUBSPOT + ')).',
            '**Let a person approve customer merges** unless the evidence is strong, such as the same signed-in account.',
          ],
        },
        {
          type: 'p',
          text: 'Cleaning up the duplicates you already have is its own project, described in our guide to [CRM data quality](/blog/crm-data-quality-automation). If the contact is a sales inquiry and not a support issue, see how to keep [one lead record across chat, phone and forms](/blog/automated-lead-qualification-chat-phone).',
        },
      ],
    },
    {
      heading: 'How to connect website chat, WhatsApp, email and phone',
      blocks: [
        {
          type: 'table',
          caption: 'Each channel brings different information and loses it in a different way',
          head: ['Channel', 'What arrives with it', 'How context gets lost', 'What to build'],
          rows: [
            ['Website chat', 'A browser session, and an account if signed in', 'The visitor closes the tab', 'Offer sign-in early, and save as the chat goes, not at the end'],
            ['WhatsApp', 'A WhatsApp ID, and sometimes a phone number', 'The ID is not linked to a customer', 'A one-time linking step, and approved templates for late replies'],
            ['Email', 'An address and a subject line', 'A new subject starts a new ticket', 'A case reference in every reply, and a search for open cases'],
            ['Phone', 'A calling number, which may be hidden or false', 'Nothing is written down', 'A lookup when the call starts, and a summary when it ends'],
          ],
        },
        {
          type: 'p',
          text: `WhatsApp has one more rule. You can reply freely for 24 hours after the customer’s last message or WhatsApp call. After that, only pre-approved template messages are allowed ([Meta](${META_WINDOW})). A reply that waits for Monday’s shift may need a template, so prepare one that names the case.`,
        },
      ],
      subsections: [
        {
          heading: 'Decide which system owns each fact',
          blocks: [
            {
              type: 'p',
              text: 'CRM and help desk synchronization fails most often because two systems can both change the same field. Give each fact one owner. Other systems may show it, but not overwrite it.',
            },
            {
              type: 'table',
              caption: 'A typical split. Yours may differ.',
              head: ['Information', 'Usual owner', 'Who needs to read it'],
              rows: [
                ['Name, contact details, linked channel identities', 'CRM or customer database', 'Every channel'],
                ['Case status, case owner, next step, conversations', 'Help desk', 'Chatbot, voice agent, CRM'],
                ['Orders, deliveries, subscriptions', 'Order or billing system', 'Help desk, chatbot, voice agent'],
                ['Marketing and contact preferences', 'CRM or consent tool', 'Anything that sends messages'],
              ],
            },
            {
              type: 'p',
              text: `Then send changes as they happen, using webhooks, which are automatic notifications between systems. Expect them to misbehave. Stripe’s documentation is a clear example: it says endpoints "might occasionally receive the same event more than once", and that it does not guarantee the order of delivery ([Stripe](${STRIPE})). So record the ID of each event you process, ignore repeats, and read the current record before you act on an old message.`,
            },
          ],
        },
        {
          heading: 'What common platforms do, and what they leave to you',
          blocks: [
            {
              type: 'p',
              text: 'Most support platforms have some of this built in. Read the details, as the documentation stood on January 2, 2027:',
            },
            {
              type: 'list',
              items: [
                `**Dynamics 365** can look up a customer from answers given before a chat, or from the number of an incoming call. If more than one record matches, it links none of them ([Microsoft Learn](${MS_IDENTIFY})). That is a good default to copy.`,
                `**Twilio** can group conversations by customer profile. But "resolution must succeed for grouping to work", and otherwise it falls back to grouping by address ([Twilio](${TWILIO})).`,
                `**Amazon Connect** can carry an earlier chat into a new one, if you supply the earlier contact ID. Its guide says "this is not automatically done for you", and recommends building your own store of those IDs ([AWS](${AWS_CHAT})).`,
              ],
            },
            {
              type: 'p',
              text: 'The pattern is the same each time. The platform can show the history, once you have told it who the customer is.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Omnichannel support example: one problem, three channels',
      blocks: [
        {
          type: 'figure',
          src: `${IMG}/workflow.svg`,
          mobile: { src: `${IMG}/workflow-mobile.svg`, width: 400, height: 1690 },
          alt: 'Omnichannel support workflow: one case followed across three channels in seven steps, each with a safeguard. 1 Website chat, Monday, AI chatbot: the customer reports a cracked lamp; the customer signs in, so identity is verified. 2 Save, support system: case C-2071 is opened and the chat attached; the next step, a photo, is recorded. 3 WhatsApp, Tuesday, AI chatbot: a message arrives from an unknown WhatsApp ID; the customer signs in through a link and the ID is linked. 4 Continue, AI chatbot: the open case is found and a replacement is ordered; no second case is created. 5 Phone, Wednesday, AI voice agent: the number matches one record; that is only a possible match, so a code is checked first. 6 Handover, a support agent: the agent reads the summary and changes the address; the earlier check is shown with its time. 7 Close, support system: delivery is confirmed by the customer; one case holds the full history.',
          width: 960,
          height: 1060,
          caption: 'Seven steps, three channels, one case. The green step belongs to a person.',
        },
        {
          type: 'p',
          text: 'The company, customer and case here are fictional. An online lighting store sells a floor lamp, and it arrives cracked.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Monday, website chat.** The customer writes that the lamp is broken. The chatbot asks them to sign in, because it will discuss an order. Now the customer is verified, and the chatbot reads the order: one lamp, delivered Saturday.',
            '**The case is opened.** The system checks for an open case on that order and finds none. It creates C-2071, attaches the chat under its own conversation ID, and names the returns team as owner. The next step is recorded as "customer to send a photo". Then the customer closes the tab.',
            '**Tuesday, WhatsApp.** "Here’s the photo of my lamp." The message has a WhatsApp ID that is not on any record, and no phone number. The level is unknown, so the chatbot says nothing about the order. It sends a sign-in link. The customer uses it, and the WhatsApp ID is saved to their record.',
            '**The conversation continues.** The system finds C-2071 and attaches the new thread, so there is no second ticket. The chatbot says: "Thanks. You told us on Monday that the lamp arrived cracked. I’ve added your photo." The damage fits the store’s replacement rule, so a new lamp is ordered. The case records the promise: ships Friday.',
            '**Wednesday, phone.** The calling number matches one customer. The voice agent treats that as possible, not proven. It says only that it can help, and asks the caller to read out the one-time code shown in their store account. The code is right, so it continues: "Your replacement lamp is due to ship on Friday. Is that what you’re calling about?"',
            '**A person takes over.** The customer wants the lamp sent to a different address. Under the store’s rules, only an employee may change that. The voice agent transfers the call with the summary below. The support agent sees that a code was checked two minutes ago, makes the store’s extra check for address changes, and updates the order.',
            '**Resolution.** On Friday, the customer gets a WhatsApp update. More than 24 hours have passed since their last WhatsApp message, so it uses an approved template. The lamp arrives, the customer confirms it is fine, and C-2071 is closed with all three conversations and every action in it.',
          ],
        },
        {
          type: 'p',
          text: 'Notice what the customer never had to do: describe the crack twice. They did prove who they were on each new channel, and that is the right trade.',
        },
      ],
      subsections: [
        {
          heading: 'What the human agent receives',
          blocks: [
            {
              type: 'callout',
              title: 'Handover summary template',
              text: '**Case:** C-2071, open, owned by returns. **Customer:** [name and record link]. **Identity:** verified by account code, Wednesday 10:42 a.m. **Problem:** floor lamp arrived cracked. **Done so far:** photo received, replacement ordered. **Promised:** ships Friday. **Still open:** wants a different delivery address. **Why transferred:** address changes need an employee. **Already tried or refused:** nothing. **Originals:** [chat], [WhatsApp], [call so far].',
            },
            {
              type: 'p',
              text: 'The agent’s first sentence should prove that the context arrived: "I can see the new lamp ships Friday, and you’d like it sent somewhere else. Let’s change that." Stating it aloud also lets the customer correct it.',
            },
            {
              type: 'p',
              text: 'A transfer is complete when someone accepts it, not when the assistant lets go. Until then, the case keeps its current owner. If nobody is free, give a callback time, record it as a promise, and keep the case open.',
            },
          ],
        },
      ],
    },
    {
      heading: 'The roles of support automation, chatbots and voice agents',
      blocks: [
        {
          type: 'p',
          text: 'In the example, three kinds of automation worked on one case. Each has a different job, and only one of them owns the process.',
        },
        {
          type: 'table',
          caption: 'Who does what in the lamp case',
          head: ['Part', 'Its job', 'In the example'],
          rows: [
            ['Customer support automation', 'Opens, routes and tracks the case, keeps its owner and deadlines, and escalates', 'Created C-2071, prevented a second ticket, recorded the promise'],
            ['AI chatbot', 'Handles written conversations, collects details and answers from approved information', 'Took the report and the photo'],
            ['AI voice agent', 'Handles spoken conversations, looks up what it is allowed to see, and transfers with a summary', 'Checked the code and passed on the address change'],
            ['Support agent', 'Handles exceptions, judgment and sensitive changes', 'Changed the address'],
          ],
        },
        {
          type: 'p',
          text: 'Start with the case process. Without [help desk workflows that own each ticket from first message to resolution](/solutions/customer-support-automation), an assistant has nowhere to put what it learns. Then decide [which written conversations a chatbot should handle](/solutions/ai-chatbots), usually the frequent questions with a clear answer. For the phone, pick [the calls a voice agent can take safely](/solutions/ai-voice-agents), and leave complaints and distressed callers to people.',
        },
        {
          type: 'p',
          text: 'Use fixed rules for anything that must be right every time: matching, verification, permissions, and creating or closing cases. Use AI to understand the message, draft the reply and summarize. A language model should not decide that two people are the same customer. Once cases arrive in one place, [ticket triage rules](/blog/support-ticket-triage-automation) decide their priority and who gets them.',
        },
      ],
    },
    {
      heading: 'Omnichannel customer service examples by industry',
      blocks: [
        {
          type: 'table',
          caption: 'Illustrative situations. The sensitive point matters most.',
          head: ['Business', 'A typical switch', 'What should carry over', 'Take care with'],
          rows: [
            ['Ecommerce', 'Chat about a late parcel, then a call', 'Order, tracking status, what was offered', 'Address and refund changes'],
            ['SaaS', 'In-app chat about an error, then email with screenshots', 'Workspace, steps already tried, bug reference', 'Which workspace the person may discuss'],
            ['Healthcare appointments', 'WhatsApp about a booking, then a call to the clinic', 'Appointment time and the request to move it', 'Keep symptoms and clinical details out of general chat history'],
            ['Logistics', 'Email from a shipper, then a call from the driver', 'Shipment number, exception, agreed new time', 'Two different people on one case'],
            ['Telecommunications', 'Chat about a fault, then a call when the connection drops', 'Tests already run, outage status, engineer visit', 'SIM and account changes, which attract fraud'],
            ['Professional services', 'Web chat inquiry, then email with documents', 'Matter or project, deadline, named contact', 'Confidential files, and who may receive them'],
          ],
        },
        {
          type: 'p',
          text: 'The logistics row shows why a case needs its own list of people. A driver and a shipper share a case, but should not see the same information.',
        },
      ],
    },
    {
      heading: 'Privacy, consent and access to conversation history',
      blocks: [
        {
          type: 'p',
          text: 'A joined-up history is more useful to your team. It is also more useful to anyone who should not have it. Decide these points before you connect anything:',
        },
        {
          type: 'list',
          items: [
            '**Collect less.** In the EU, the GDPR requires personal data to be "limited to what is necessary" for its purpose, kept accurate, and not kept in identifiable form longer than needed ([Article 5](' + GDPR + ')). Keeping every transcript forever is hard to defend.',
            '**Set a retention period for each record.** A recording, a transcript and a case summary do not need the same lifetime. Deleting a customer must reach all of them.',
            '**Keep secrets out of the history.** Passwords, full card numbers and one-time codes should never be stored in a transcript or summary.',
            '**Limit access by role.** A chatbot that answers delivery questions does not need billing notes. Log who and what opened each record.',
            '**Keep consent per purpose and channel.** A customer who messages you for help has not agreed to marketing. Tell people when they are talking to AI, and when a call is recorded.',
            `**Know your sector’s rules.** US healthcare providers covered by HIPAA must verify the identity and authority of a person requesting protected health information, if they are not already known to them ([45 CFR 164.514](${HIPAA})).`,
          ],
        },
        {
          type: 'p',
          text: 'Most of this list is good practice, and some of it is law in certain places and sectors. Ask your legal adviser which rules apply to you.',
        },
      ],
    },
    {
      heading: 'What to do when integrations fail or records conflict',
      blocks: [
        {
          type: 'p',
          text: 'Something will be down, missing or wrong on a busy day. Decide the behavior now, or the assistant will improvise.',
        },
        {
          type: 'table',
          caption: 'Failure, response and follow-up',
          head: ['What goes wrong', 'What the customer experiences', 'What happens behind the scenes'],
          rows: [
            ['The CRM or help desk does not answer', '"I can’t see your earlier messages right now." The assistant takes the details once', 'Save locally, retry, then attach to the right case'],
            ['No record matches', 'General help, and a new case', 'Flag for matching later. Do not guess'],
            ['Two records match', 'A neutral check, such as signing in', 'Link neither until it is resolved, and queue a possible duplicate'],
            ['Two systems show different addresses', 'The assistant asks a verified customer which is right', 'The owning system is corrected, and the old value kept in the log'],
            ['The same message is delivered twice', 'Nothing', 'The repeated event is ignored'],
            ['The transfer drops', 'A callback, not a new queue', 'The case stays open with its owner, and the callback has a time'],
            ['The summary is wrong', 'The agent says what they see, and the customer corrects it', 'Fix the summary, and report the error for review'],
          ],
        },
        {
          type: 'p',
          text: 'Old context can be as harmful as none. If a case was updated an hour ago, check the live status before quoting it. For alerts and safe retries, see our guide to [monitoring AI automations](/blog/ai-automation-monitoring).',
        },
      ],
    },
    {
      heading: 'How to test channel switching before launch',
      blocks: [
        {
          type: 'p',
          text: 'Testing each channel separately will not find these problems, because they happen in between. Run these with test accounts:',
        },
        {
          type: 'table',
          caption: 'Eight switching tests',
          head: ['Try this', 'Expected result'],
          rows: [
            ['Sign in to chat, leave, then continue on a linked WhatsApp account', 'Same case, and no repeated question'],
            ['Send a WhatsApp message that carries no phone number', 'It is accepted, and the customer is asked to link the account'],
            ['Call from a number that is on another customer’s record', 'Nothing about that customer is revealed'],
            ['Call from a number shared by two customers', 'Neither record is linked until the caller is verified'],
            ['Call one minute after a chat ends', 'The chat is already on the case, or the agent says it cannot see it yet'],
            ['Contact you about a second, different order', 'A new case, with the first left alone'],
            ['Turn off the CRM connection during a chat', 'The fallback message appears, and the details are attached later'],
            ['Transfer to a person when nobody is available', 'A callback time is given and recorded'],
          ],
        },
        {
          type: 'p',
          text: 'You still need to check each assistant by itself. Use our guides to [testing chatbot answers](/blog/ai-chatbot-testing) and [testing a voice agent on real calls](/blog/ai-voice-agent-testing).',
        },
      ],
    },
    {
      heading: 'KPIs for cross-channel customer support',
      blocks: [
        {
          type: 'p',
          text: 'Channel dashboards can look healthy while customers go in circles. A chat that ends and becomes a call may be counted as a success twice. Measure the case instead:',
        },
        {
          type: 'table',
          caption: 'Seven measures, and what to do with them',
          head: ['KPI', 'How to calculate it', 'If it is poor'],
          rows: [
            ['Repeat-question rate', 'Sampled switches where the customer was asked again for known information ÷ sampled switches', 'Check which field did not arrive'],
            ['Context arrival rate', 'Transfers where the summary was visible when the agent answered ÷ all transfers', 'Look at sync speed and failed events'],
            ['Cross-channel resolution', 'Cases with two or more channels that were solved and not reopened ÷ all such cases', 'Read the ones that failed'],
            ['Time to resolution', 'First contact on any channel to confirmed solution', 'Find where cases wait'],
            ['Duplicate case rate', 'Cases later linked or merged as duplicates ÷ all cases', 'Improve the search before creation'],
            ['Wrong-match incidents', 'Times a person was linked to, or shown, someone else’s record', 'The target is zero. Stop and investigate'],
            ['Kept promises', 'Callbacks and updates delivered on time ÷ all promised', 'Give each promise an owner and an alert'],
          ],
        },
        {
          type: 'p',
          text: 'Measure them for a few weeks before you change anything, so you have a baseline. Repeat questions are best found by reading conversations, so add one line to your [quality review scorecard](/blog/customer-service-qa-automation): "Was the customer asked for something we already knew?"',
        },
      ],
    },
    {
      heading: 'Common omnichannel implementation mistakes',
      blocks: [
        {
          type: 'list',
          items: [
            '**Adding channels before joining them.** A fifth separate channel makes the problem worse.',
            '**Treating a phone number as proof of identity.** It is a way to search, not a password.',
            '**Greeting callers with what you know.** "Hi Maria, calling about your prescription?" tells everyone in the room.',
            '**Passing on the whole transcript.** Nobody reads it. Send the summary, with a link to the original.',
            '**Making customers verify again within one call.** Pass the result and the time along with the transfer.',
            '**Forcing everyone into chat.** The aim is to continue well on the channel the customer chose.',
            '**Forgetting to close the loop.** A solved case should be updated everywhere, or the chatbot will ask about it next week.',
          ],
        },
      ],
    },
    {
      heading: 'A practical implementation roadmap',
      blocks: [
        {
          type: 'p',
          text: 'Connect two channels well before adding a third. Move to the next stage when its test is met, not on a fixed date.',
        },
        {
          type: 'table',
          caption: 'Six stages, each with an exit test',
          head: ['Stage', 'What to do', 'Move on when'],
          rows: [
            ['1. Find the switches', 'Sample recent cases and note who used two channels, and what they had to repeat', 'You know your most common switch'],
            ['2. Agree on the records', 'Define customer, interaction, case and action, and name one owner for each fact', 'Support, sales and IT have signed off'],
            ['3. Set the identity rules', 'List the signals, the three levels, and the check for each type of request', 'Each request type has a required level'],
            ['4. Connect two channels', 'Join the pair you found in stage 1, with human agents first', 'The switching tests for that pair pass'],
            ['5. Add the assistant', 'Let a chatbot or voice agent read and write the same case', 'Sampled summaries are right, and there are no wrong matches'],
            ['6. Extend', 'Add the next channel, then repeat the tests', 'Ongoing. Pause after any wrong-match incident'],
          ],
        },
        {
          type: 'p',
          text: 'Stage 4 comes before stage 5 for a reason. If your own team cannot see the history, an AI assistant will not be able to either.',
        },
      ],
    },
    {
      heading: 'Start with the switch your customers make most',
      blocks: [
        {
          type: 'p',
          text: 'You do not have to connect everything. Take ten recent cases in which someone contacted you twice, and mark the moment the customer had to start again. The same gap will probably appear several times. Fix that one first: one shared case, one safe way to recognize the customer, and one summary that arrives before the agent says hello.',
        },
        {
          type: 'callout',
          title: 'Bring us ten of those cases',
          text: 'In a [free automation audit](/free-automation-audit), we can trace where the context was lost, which system should own it, and whether you need an AI assistant or just a better connection.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is omnichannel customer support?',
      answer:
        'It is support in which every channel shares the same customer and case history. A customer can start in website chat, continue on WhatsApp and finish by phone, and each person or assistant can see what was said, done and promised before.',
    },
    {
      question: 'What is the difference between omnichannel and multichannel customer service?',
      answer:
        'Multichannel service offers several ways to make contact, but each keeps its own history. Omnichannel service connects them, so a problem stays one case when the customer changes channel. The test is simple: does the customer have to explain it again?',
    },
    {
      question: 'What is an example of omnichannel customer service?',
      answer:
        'A customer reports a broken lamp in website chat and sends a photo by WhatsApp the next day. When they call later, the agent already sees the report, the photo and the replacement order, and only has to deal with the new question.',
    },
    {
      question: 'How do you identify the same customer across channels?',
      answer:
        'Link each channel identity, such as an account login, email address, WhatsApp ID or phone number, to one customer record. Treat a matching number, address or order number as a possible match, and confirm it, for example by sign-in, before you share personal details.',
    },
    {
      question: 'Can a chatbot transfer a customer to phone support?',
      answer:
        'Yes, if the chatbot saves the conversation to a case that the phone team can open. It can offer a callback or give a number with a case reference. The phone agent then needs the summary, the identity check and the open question before they answer.',
    },
    {
      question: 'Can an AI voice agent see previous chat conversations?',
      answer:
        'Only if it is connected to the system that stores them and has permission to read them. It should look up the case when the call starts, confirm who is calling before mentioning any details, and say so if the history is unavailable.',
    },
    {
      question: 'Do you need a new platform for omnichannel customer service?',
      answer:
        'Not always. Many help desks already accept chat, email, WhatsApp and phone, and what is missing is identity matching and shared case rules. Consider a new platform if yours cannot store several identities per customer, or has no API or webhooks for connecting the rest.',
    },
    {
      question: 'How do you set up omnichannel customer support?',
      answer:
        'Find the channel switch your customers make most. Agree on which system owns customer details, cases and orders. Set rules for matching and verifying identity, connect those two channels, test the switch, and only then add an AI assistant or another channel.',
    },
  ],
  related: [
    { href: '/solutions/customer-support-automation', label: 'Customer support automation' },
    { href: '/solutions/ai-chatbots', label: 'AI chatbots: examples and use cases' },
    { href: '/solutions/ai-voice-agents', label: 'AI voice agents: examples and use cases' },
    { href: '/blog/support-ticket-triage-automation', label: 'Support ticket triage automation' },
    { href: '/blog/ai-chatbot-testing', label: 'AI chatbot testing' },
    { href: '/blog/ai-voice-agent-testing', label: 'AI voice agent testing' },
  ],
  sources: [
    { label: 'FutureCIO: report on the Gartner channel transition survey (December 2022)', url: GARTNER, checked: '2027-01-02' },
    { label: 'Meta for Developers: WhatsApp business-scoped user IDs', url: META_BSUID, checked: '2027-01-02' },
    { label: 'Meta for Developers: WhatsApp customer service window', url: META_WINDOW, checked: '2027-01-02' },
    { label: 'FTC: consumer alert with caller ID advice (September 2025)', url: FTC, checked: '2027-01-02' },
    { label: 'NIST SP 800-63B: Authentication', url: NIST, checked: '2027-01-02' },
    { label: 'Microsoft Learn: Identify customers automatically', url: MS_IDENTIFY, checked: '2027-01-02' },
    { label: 'Twilio Docs: Conversation Orchestrator profiles', url: TWILIO, checked: '2027-01-02' },
    { label: 'AWS: Resume chat conversations in Amazon Connect', url: AWS_CHAT, checked: '2027-01-02' },
    { label: 'HubSpot: Merge records', url: HUBSPOT, checked: '2027-01-02' },
    { label: 'Stripe: Webhook delivery behavior', url: STRIPE, checked: '2027-01-02' },
    { label: 'GDPR Article 5: Principles', url: GDPR, checked: '2027-01-02' },
    { label: '45 CFR 164.514: HIPAA verification requirements', url: HIPAA, checked: '2027-01-02' },
  ],
};
