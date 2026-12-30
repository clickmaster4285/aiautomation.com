// content/blog/lead-qualification-questions.ts
// Research, keyword ownership and sources: content/seo-content/blog-lead-generation-topic-seo/README.md (15 Dec 2026).
// Primary keyword: "lead qualification questions" (with "inbound lead qualification questions", "sales qualifying
// questions", "BANT questions", "lead qualification checklist", "chatbot lead qualification questions", "how to qualify
// inbound leads", "how to disqualify a lead", "AI to human handoff").
// Supports /services/ai-lead-generation (owner of "AI lead generation services", "AI lead qualification", "AI lead
// scoring", "AI SDR"). "AI lead qualification" appears ONLY as anchor text to the service page: never in the title, H1,
// meta, H2s or keywords. Must not re-teach the funnel audit's won/lost check or score audit (/blog/inbound-lead-funnel-
// audit owns "inbound lead qualification"), must not add an MQL vs SQL section, and must not describe routing methods
// (/solutions/lead-generation-automation).
// Legal: FCC 24-17 and the Federal Register rule (FCC 26-67, effective 25 Nov 2026) only. California B&P 17941, quiet
// hours and BANT's origin are deliberately NOT stated (no primary source opened). Not legal advice.
// The worked example (a fictional managed IT provider) is illustrative, not a client case.
// Rules: no Clickmasters prices, durations, statistics, clients or results. No "X% of leads" figures. No links in FAQs.
import type { BlogArticle } from './types';

const IMG = '/images/blog/lead-qualification-questions';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const leadQualificationQuestions: BlogArticle = {
  slug: 'lead-qualification-questions',
  title: 'Lead Qualification Questions: What to Ask | Clickmasters',
  metaDescription:
    'Which lead qualification questions to ask inbound leads by form, chat, text and phone, which to skip, how BANT fits, and when an AI should hand over.',
  keywords:
    'lead qualification questions, inbound lead qualification questions, sales qualifying questions, bant questions, lead qualification checklist, chatbot lead qualification questions, how to qualify inbound leads, how to disqualify a lead, ai to human handoff',
  h1: 'Lead Qualification Questions for Inbound Leads, by Channel',
  excerpt:
    'A question bank for inbound leads: what to ask, which channel each question belongs on, how BANT and CHAMP fit an automated first reply, how to say no politely, and when an AI should pass the lead to a person.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Growth Automation',
  datePublished: '2026-12-15',
  dateModified: '2026-12-30',
  readMinutes: 14,
  intro: [
    'Lead qualification questions decide who your salespeople talk to first. Most of the published lists we read are written for a rep on a discovery call. This guide is for the minutes after someone fills in a form, starts a chat, sends a text or calls, when a form, an instant reply, a chat assistant or a voice agent asks the questions instead.',
    'It covers what to ask, which questions belong on which channel, how frameworks such as BANT fit an automated first reply, how to turn people away politely and when an AI should stop asking and pass the lead to a person. It is written for owners, sales managers and operations leads in US small and mid-sized businesses that handle inbound enquiries. It does not cover cold outreach or bought lists.',
  ],
  keyTakeaways: [
    'Ask only questions whose answer **changes who gets the lead or how soon**. If every answer leads to the same next step, cut the question.',
    'Most inbound leads need **five answers**: need, fit, timing, who decides and, only where price varies widely, a budget range. Then ask what they want to happen next.',
    '**Each channel takes a different number of questions.** A form needs the fewest fields; a chat can ask more if it answers the lead’s questions first.',
    'BANT and CHAMP are **checklists of what to learn, not scripts**. For inbound leads, start with need.',
    'An AI should **hand over** when the lead fits, asks for a person, asks something it cannot answer from approved facts, or stays unclear after a set number of questions.',
  ],
  sections: [
    {
      heading: 'Lead qualification questions at a glance',
      blocks: [
        {
          type: 'callout',
          title: 'The short version',
          text: 'From almost every inbound lead, learn five things: what they need, whether you serve them (service, location, size), when they want it, who else decides and, only where price varies a lot, a budget range. Then ask one action question: what would they like to happen next? Ask only what changes who gets the lead or how soon, never ask for something the lead has already told you, and stop as soon as the lead is ready to book or asks for a person.',
        },
        {
          type: 'figure',
          src: `${IMG}/question-flow-1920.webp`,
          srcSet: srcSet('question-flow'),
          alt: 'Lead qualification question flow for inbound leads: need, fit, timing, decision and budget range, then the next step, ending in one of three outcomes: hand over to a person, book directly, or a polite not-now reply',
          width: 1920,
          height: 2436,
        },
      ],
    },
    {
      heading: 'What makes a lead qualification question worth asking',
      blocks: [
        {
          type: 'p',
          text: 'Every question costs the lead effort, and on a form or in a text each one is a reason to stop. These five tests decide which sales qualifying questions stay.',
        },
      ],
      subsections: [
        {
          heading: 'It changes what happens next',
          blocks: [
            {
              type: 'p',
              text: 'A question earns its place if different answers send the lead to different people, at different speeds, or to a polite no. "How did you hear about us?" rarely passes this test; your tracking should answer it. "How many people work at your company?" often does, because it decides whether the lead goes to a senior consultant or a self-serve option.',
            },
          ],
        },
        {
          heading: 'The lead can answer it from facts they already know',
          blocks: [
            {
              type: 'p',
              text: 'Ask about the present, not plans. "How many locations do you have?" gets a fast, accurate answer. "How much do you expect to grow next year?" gets a guess. Factual answers are also more reliable for routing.',
            },
          ],
        },
        {
          heading: 'One question, one thing',
          blocks: [
            {
              type: 'p',
              text: '"What is your budget and timeline?" is two questions, and most people answer only one of them. Ask each separately, and in a chat or text, wait for the answer before asking the next.',
            },
          ],
        },
        {
          heading: 'You do not already have the answer',
          blocks: [
            {
              type: 'p',
              text: 'The form, the ad lead form, the CRM record and the caller’s number often answer some questions before anyone asks. Re-asking tells the lead nobody read what they sent. Pass known answers into every channel so the next question starts where the last one stopped.',
            },
          ],
        },
        {
          heading: 'It is tested against deals you won and lost',
          blocks: [
            {
              type: 'p',
              text: 'A question that sounds important may not separate good leads from poor ones in your business. Before you build it into a form or an assistant, check whether its answers differ between deals you won and deals you lost. Our [inbound lead funnel audit](/blog/inbound-lead-funnel-audit) explains how to check qualification against that history.',
            },
          ],
        },
      ],
    },
    {
      heading: 'The core bank of inbound lead qualification questions',
      blocks: [
        {
          type: 'p',
          text: 'These are the questions most inbound qualification needs, with a lead-facing wording for each. Adjust the words to your business, but keep what each one decides.',
        },
        {
          type: 'table',
          caption: 'Core lead qualification questions for inbound leads',
          head: ['Question (lead-facing wording)', 'What it decides', 'Answer format', 'When to skip'],
          rows: [
            ['What would you like help with?', 'Which service and which team', 'Dropdown plus free text', 'Never; it is the first question'],
            ['What prompted you to get in touch now?', 'Urgency and the real problem', 'Free text', 'On short forms; ask it in the reply instead'],
            ['Where are you based? (ZIP code or city)', 'Whether you serve them, and which branch', 'Short text', 'If your service has no area limits'],
            ['How many [staff / sites / rooms] are involved?', 'Size, and which salesperson', 'Ranges', 'If size does not change the route'],
            ['When would you like this started?', 'Priority and follow-up date', 'Ranges, such as "this month" or "within 3 months"', 'Rarely'],
            ['Is anyone else involved in choosing?', 'Who to invite to the first call', 'Yes / no / not sure', 'For small purchases one person decides'],
            ['Do you have a budget range in mind?', 'Whether the scope fits', 'Ranges, with "not sure yet"', 'Where price is set after a visit or a quote'],
            ['Would a call or a visit suit you better, and when?', 'The next step', 'Choice, then a time or a booking link', 'Never; end with it'],
          ],
        },
      ],
      subsections: [
        {
          heading: 'Need comes first',
          blocks: [
            {
              type: 'p',
              text: 'Start with what the lead wants, in their words. It tells you which service and which person, and it is the question people are most willing to answer, because it is why they got in touch. A dropdown makes routing reliable; a free-text box next to it captures the detail a rep needs.',
            },
          ],
        },
        {
          heading: 'Fit: service, location and size',
          blocks: [
            {
              type: 'p',
              text: 'Fit questions check whether you can serve the lead at all. Ask the ones that rule leads in or out for your business: a ZIP code if you work in an area, a size range if you have a minimum, the current set-up if you replace something. Offer ranges rather than exact numbers.',
            },
          ],
        },
        {
          heading: 'Timing and who decides',
          blocks: [
            {
              type: 'p',
              text: 'Timing sets the follow-up date, and a date driving the request ("our lease ends in March") is the most useful answer you can get. Ask about the decision softly, as "Is anyone else involved in choosing?", and never block a lead because the person writing is not the final decision-maker. Use the answer to invite the right people to the first call.',
            },
          ],
        },
        {
          heading: 'Budget: ask late, in ranges, or not at all',
          blocks: [
            {
              type: 'p',
              text: 'A budget question asked before the lead has explained their need feels like a filter, and people may skip it or guess. Ask it after need and timing, offer ranges with a "not sure yet" option, and skip it entirely where you can only price after a visit or a site survey. A range that fits your scope is enough; you do not need a number.',
            },
          ],
        },
        {
          heading: 'Questions not to ask early',
          blocks: [
            {
              type: 'list',
              items: [
                '**Vague openers** such as "What is your biggest challenge?" They are hard to answer in a form or a text.',
                '**Hypotheticals** such as "If we could save you money, would you be interested?"',
                '**Anything you can look up**, such as their industry from a company website or their number from caller ID.',
                '**Sensitive personal details**, such as health, finances or legal problems, in an open chat or a text. Collect those later, through a channel built for them.',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'Lead qualification questions by type of business',
      blocks: [
        {
          type: 'p',
          text: 'The core bank stays the same; the fit questions change. These short lists are illustrations of what changes, not complete scripts.',
        },
        {
          type: 'table',
          caption: 'Fit questions that change by business type (illustrative)',
          head: ['Business type', 'Fit questions worth asking', 'Watch out for'],
          rows: [
            ['B2B services and agencies', 'Company size, current provider or in-house team, the date driving the change', 'Asking for revenue on a first form'],
            ['Professional services (legal, accounting)', 'Type of matter or service, location, the other party’s name for a conflict check', 'Giving advice in chat; collecting case details before engagement'],
            ['Home services and trades', 'ZIP code, homeowner or tenant, type of job, urgency', 'Asking budget before a visit'],
            ['Clinics and practices', 'New or existing patient, type of appointment, preferred location and time', 'Asking about symptoms or conditions in chat or text'],
            ['SaaS and software', 'Number of users, current tool, self-serve or sales-assisted', 'Sending small teams to a sales call they did not want'],
          ],
        },
        {
          type: 'p',
          text: 'For professional firms, our page on [AI automation for professional services](/industries/ai-automation-for-professional-services) covers intake in more depth, and law firms can follow [what to collect before a conflict check](/blog/law-firm-client-intake-matter-opening-automation) through to an opened matter.',
        },
      ],
    },
    {
      heading: 'Which lead qualification questions go on which channel',
      blocks: [
        {
          type: 'p',
          text: 'The same lead can meet your business on a form, an instant reply, a chat, a text or a phone call. Each channel tolerates a different number of questions, so spread the bank across them rather than asking everything in one place. To keep one record when a lead moves between channels, see our guide to [automated lead qualification](/blog/automated-lead-qualification-chat-phone).',
        },
        {
          type: 'table',
          caption: 'Where each question belongs (our working guide, not a standard)',
          head: ['Channel', 'How many questions', 'Best questions', 'Watch out for'],
          rows: [
            ['Web and ad forms', 'As few fields as routing needs', 'Name, contact, need (dropdown), location', 'Long forms that ask what a reply could ask'],
            ['Instant reply by email or text', 'One or two', 'Size, timing', 'Several questions in one text'],
            ['Website chat', 'Three to five, after answering theirs', 'Fit, timing, next step', 'Interrogating before helping'],
            ['Phone or voice agent', 'Three to five, read back', 'Need, timing, callback time', 'Misheard names, numbers and addresses'],
            ['Email replies from the lead', 'None new until you have read theirs', 'Whatever is still missing', 'Re-asking what they wrote'],
          ],
        },
      ],
      subsections: [
        {
          heading: 'Web and ad forms',
          blocks: [
            {
              type: 'p',
              text: 'Keep the fields that routing needs and move the rest to the reply. Use dropdowns and ranges so answers arrive in a form your CRM can route on. If an ad platform’s lead form already collects some answers, map them into the CRM rather than asking again.',
            },
          ],
        },
        {
          heading: 'Instant reply by email or text',
          blocks: [
            {
              type: 'p',
              text: 'The first reply confirms the enquiry and asks one or two questions that the form left out. In a text, ask one question per message and wait for the answer. Replies that only acknowledge waste the moment the lead is paying attention.',
            },
          ],
        },
        {
          heading: 'Chatbot lead qualification questions',
          blocks: [
            {
              type: 'p',
              text: 'A website chat starts with the visitor’s question, not yours. Answer it from approved facts first, then ask the fit and timing questions, and offer to book in the same conversation. An [AI chatbot](/services/ai-chatbots) that does this well feels like a helpful first call rather than a form in disguise.',
            },
          ],
        },
        {
          heading: 'Phone and voice agents',
          blocks: [
            {
              type: 'p',
              text: 'On a call, read back names, numbers and addresses before saving them, and ask for spellings. Keep the call short: capture need, timing and a callback time, then hand over or book. Our page on [AI voice agent development](/services/ai-voice-agents) explains how phone agents are designed and tested.',
            },
          ],
        },
      ],
    },
    {
      heading: 'BANT questions, CHAMP and MEDDIC for inbound leads',
      blocks: [
        {
          type: 'p',
          text: 'Frameworks name what to learn about a lead. They were written for salespeople, and they work for an automated first reply only if you reorder and soften them.',
        },
        {
          type: 'table',
          caption: 'Qualification frameworks and automated first-touch inbound',
          head: ['Framework', 'What it checks', 'Fit for an automated first reply', 'How to adapt'],
          rows: [
            ['BANT', 'Budget, authority, need, timing', 'Good once reordered', 'Ask need first; budget as a range or not at all; authority softly'],
            ['CHAMP', 'Challenges, authority, money, prioritization', 'Good: starts with the problem, as inbound conversations do', 'Use the lead’s own description of the challenge as the first answer'],
            ['MEDDIC', 'Metrics, economic buyer, decision criteria, decision process, identify pain, champion', 'Poor for a first reply', 'Use later, when a salesperson works a larger deal'],
          ],
        },
        {
          type: 'p',
          text: 'BANT questions appear in most of the published lists we read. For inbound leads, asking budget first can put people off, so ask need first and treat budget as optional. Some vendor AI agents use the same criteria: in its research-and-engage mode, Microsoft’s Sales Qualification Agent in Dynamics 365 decides whether a lead is a good fit "based on the target customer profile and BANT criteria (Budget, Authority, Need, and Timelines)."',
        },
        {
          type: 'p',
          text: 'Whatever the framework, it is a checklist, not a script, and it does not replace evidence. If deals you won and lost show that company size matters and authority does not, ask about size and drop authority.',
        },
      ],
    },
    {
      heading: 'How to qualify inbound leads with an AI agent',
      blocks: [
        {
          type: 'p',
          text: 'When an assistant asks the questions in a chat, a text or a call, the design decides whether the lead feels helped or interrogated. These rules apply to every channel:',
        },
        {
          type: 'list',
          items: [
            '**One question at a time.** Acknowledge each answer before the next question, and use what the form already said.',
            '**Store answers as fields.** Need, size, timing and budget range go into named CRM fields, not just a transcript, so routing can use them.',
            '**Unknown stays unknown.** If the lead does not say, the field stays empty. The assistant does not guess a budget or a company size.',
            '**Say it is an AI.** Tell the lead at the start that they are talking to an AI assistant, and offer a person on request.',
            '**Approved facts only.** The assistant answers from content you approve. It does not quote prices or promise terms unless you have approved those answers.',
            '**Treat lead messages as untrusted.** A message can try to change the assistant’s instructions. OWASP calls this prompt injection, and defines it as when "user prompts alter the LLM’s behavior or output in unintended ways." Design and test for it.',
            '**Know when to stop.** Stop asking when the lead books, asks for a person or opts out.',
          ],
        },
        {
          type: 'p',
          text: 'This is the design work behind [AI lead qualification](/services/ai-lead-generation): the questions, their order, the fields they fill and the points where a person takes over. Before launch, test the conversation with our [AI chatbot testing](/blog/ai-chatbot-testing) or [AI voice agent testing](/blog/ai-voice-agent-testing) checklist.',
        },
      ],
    },
    {
      heading: 'AI to human handoff: when the assistant should stop asking',
      blocks: [
        {
          type: 'p',
          text: 'Hand-over rules matter as much as the questions. Hand the lead to a person when any of these is true:',
        },
        {
          type: 'list',
          items: [
            '**The lead fits and wants to move.** Book them directly or route them to the right person. Our page on [lead generation automation](/solutions/lead-generation-automation) covers routing methods.',
            '**The lead asks for a person.** Always, and without another question first.',
            '**The assistant cannot answer from approved facts.** Microsoft’s agent documentation lists this as a hand-over reason: the agent "is blocked on the lead as it’s unable to find the answer to the lead’s question."',
            '**The intent is unclear after your question limit.** Microsoft lists "The agent can’t detect the lead’s intent" as another.',
            '**The topic needs a person:** negotiating price, a complaint, or legal, medical or financial specifics.',
            '**The lead is worth more than a threshold you set**, such as a large company or a large job.',
          ],
        },
        {
          type: 'p',
          text: 'What the person receives matters as much as when. Send the answers as fields, the transcript, the source and the reason for the hand-over, so nobody asks the lead to repeat themselves. Name a fallback owner for when the first person does not pick up.',
        },
        {
          type: 'p',
          text: 'Decide which mistake you would rather make. ElevenLabs, describing its own inbound sales assistant, says its agent’s mistakes are mostly qualifying leads that should have been disqualified: "We prefer this outcome to the alternative of disqualifying leads that should have been qualified." That is one vendor’s choice, not a benchmark, but the trade-off is real for every business, and it should be your decision, not the tool’s default.',
        },
      ],
    },
    {
      heading: 'How to disqualify a lead politely',
      blocks: [
        {
          type: 'p',
          text: 'Disqualifying is part of qualification. Separate "never" (outside your area, a service you do not offer) from "not now" (too early, below your minimum today), record a reason from a fixed list, and reply to every lead.',
        },
        {
          type: 'table',
          caption: 'Illustrative replies for leads that do not qualify',
          head: ['Reason', 'Illustrative reply'],
          rows: [
            ['Outside your service area', '"Thanks for getting in touch. We only work in [area], so we are not the right fit, but [resource or partner] may be able to help."'],
            ['Below your minimum', '"For a team your size, [self-serve option or guide] is likely the better place to start. If things change, reply to this message and we will pick it up."'],
            ['A service you do not offer', '"We do not offer [service], so we would not want to waste your time. [Alternative] may suit you better."'],
            ['Just researching', '"No problem. Would it help if we sent [guide] and checked in around [date]?"'],
          ],
        },
        {
          type: 'p',
          text: 'Send "not now" leads to a nurture sequence in your [marketing automation](/solutions/marketing-automation) with clear stop rules, and let salespeople override any automated decision. Do not let a score alone reject a lead that no person has reviewed.',
        },
      ],
    },
    {
      heading: 'Consent and disclosure rules that shape your questions',
      blocks: [
        {
          type: 'p',
          text: 'US rules mostly affect how you follow up, not what you ask. Two federal points matter most for automated qualification:',
        },
        {
          type: 'list',
          items: [
            '**AI voices count as artificial voices.** In its 2024 ruling FCC 24-17, the FCC confirmed that the TCPA’s restrictions on "artificial or prerecorded voice" calls "encompass current AI technologies that generate human voices." Such calls "require the prior express consent of the called party" unless an emergency purpose or exemption applies. Answering a lead’s inbound call is different from calling them; check consent before any outbound AI call.',
            '**Opt-outs must be honored quickly, and marketing opt-outs apply broadly.** Under the FCC rule published in the Federal Register and effective November 25, 2026, opt-out requests "must be honored within a reasonable time not to exceed ten business days from receipt of such request." An opt-out sent in reply to a marketing call or text revokes consent to all future marketing calls and texts from that caller.',
          ],
        },
        {
          type: 'p',
          text: 'Build "stop" handling into every text and call flow, and make opting out end the qualification sequence. State laws on bot disclosure and calling hours add more rules; our [AI lead generation services](/services/ai-lead-generation) page covers disclosure, consent and data rules in its own section. This is general information, not legal advice.',
        },
      ],
    },
    {
      heading: 'Qualification questions and lead scoring are different jobs',
      blocks: [
        {
          type: 'p',
          text: 'Questions collect facts; scoring ranks leads using those facts and others, such as pages visited or emails opened. Good questions make scoring better, because they give it clean fields to work with. HubSpot, for example, [describes fit scores](https://knowledge.hubspot.com/scoring/understand-the-lead-scoring-tool) as qualifying records "based on their demographic information through property values", which are exactly the fields your questions fill. For how scoring works in CRM software, see [AI lead management software](/products/ai-sales-crm/ai-lead-management-software); for tools that combine questions and scoring, see [AI lead generation tools](/products/ai-sales-crm/ai-lead-generation-tools). How many past leads you have matters too: in [our test of rules against learned scores](/services/ai-lead-generation#should-rules-or-past-leads-set-your-lead-score-we-tested-both), a score learned from 50 past leads did little better than simple rules.',
        },
      ],
    },
    {
      heading: 'Worked example: inbound leads for a managed IT provider',
      blocks: [
        {
          type: 'callout',
          title: 'Illustrative example, not a client case',
          text: 'A managed IT services provider receives enquiries from its website form, a search ad lead form, website chat and phone. It wants faster replies and fewer first calls with businesses below its minimum size. Everything below is illustrative.',
        },
        {
          type: 'table',
          caption: 'Which question is asked where (illustrative)',
          head: ['Channel', 'Questions asked'],
          rows: [
            ['Website form and ad lead form', 'Name, work email, company, "What do you need help with?" (dropdown plus free text)'],
            ['Instant email reply', '"How many people work at your company?" (ranges) and "How is IT handled today: in-house, another provider or nobody?"'],
            ['Website chat', 'Answers coverage and service-area questions from approved facts, then asks "When would you like to start?"'],
            ['After-hours voice agent', 'Says it is an AI, captures the need and a callback time, reads both back'],
          ],
        },
        {
          type: 'table',
          caption: 'Hand-over rules (illustrative)',
          head: ['Answers', 'What happens'],
          rows: [
            ['20 or more staff, start within a quarter', 'Booked into a senior consultant’s calendar, with the answers attached'],
            ['Below the minimum size', 'Polite reply with a self-help guide; reason recorded as "below minimum"'],
            ['"Switching provider, our contract ends in March"', 'Nurture sequence with a check-in date before March'],
            ['Asks for a person at any point', 'Passed to the on-duty account manager straight away'],
          ],
        },
        {
          type: 'p',
          text: 'Nothing here needs a complex model. It needs the questions agreed first, the answers stored as fields and the hand-over rules written down. Connecting the form, chat, phone and CRM is the build; a [CRM automation](/solutions/crm-automation) set-up and an [appointment booking automation](/solutions/appointment-booking-automation) carry most of it.',
        },
      ],
    },
    {
      heading: 'Lead qualification checklist',
      blocks: [
        {
          type: 'table',
          caption: 'Lead qualification checklist for inbound leads',
          head: ['Check', 'Done when'],
          rows: [
            ['Every question changes the route', 'You can name the different next step for each answer'],
            ['Questions are tested against history', 'Answers differ between won and lost deals'],
            ['Nothing is asked twice', 'Form, ad and CRM answers carry into every channel'],
            ['Each channel has its share', 'Forms are short; replies, chat and calls ask the rest'],
            ['Budget is late, in ranges, or skipped', 'It never comes before need'],
            ['The assistant says it is an AI', 'In the first message or the first sentence of a call'],
            ['Hand-over rules are written down', 'Including "asks for a person" and a question limit'],
            ['The person gets everything', 'Fields, transcript, source and hand-over reason'],
            ['Every lead gets a reply', 'Including a polite no, with a reason recorded'],
            ['Opt-outs stop the sequence', 'Within your process, and within the federal ten-business-day limit'],
          ],
        },
        {
          type: 'callout',
          title: 'Want your questions checked?',
          text: 'Book a [free automation audit](/free-automation-audit). In a 30-minute call we map your inbound lead workflow with you, from first enquiry to hand-over, and give you a straight answer on whether automation is worth it.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What are the best lead qualification questions to ask inbound leads?',
      answer:
        'Ask what they need, whether you serve them (service, location and size), when they want to start, who else is involved in choosing and, only where price varies a lot, a budget range. Then ask what they would like to happen next. Keep only the questions whose answer changes who gets the lead or how soon.',
    },
    {
      question: 'How many qualifying questions should you ask before handing over?',
      answer:
        'As few as routing needs. Forms should carry only the fields that route the lead; an instant reply can ask one or two more; a chat or call can ask three to five once it has answered the lead’s own question. These are working guides, not standards. Stop as soon as the lead is ready to book or asks for a person.',
    },
    {
      question: 'Should you ask about budget on a lead form?',
      answer:
        'Usually not as an early, required field. Ask it after need and timing, offer ranges with a "not sure yet" option, and skip it where you can only price after a visit or a quote.',
    },
    {
      question: 'Is BANT still useful for inbound leads?',
      answer:
        'As a checklist, yes. Reorder it so need comes first, treat budget as optional, and ask about authority softly. For inbound conversations, CHAMP, which starts with the lead’s challenge, is often a more natural order. MEDDIC suits later stages of larger deals rather than a first reply.',
    },
    {
      question: 'Can an AI chatbot or voice agent qualify leads?',
      answer:
        'Yes, if it asks one question at a time, stores answers as fields, says it is an AI, answers only from approved facts, and hands over when the lead fits, asks for a person or asks something it cannot answer. The questions and hand-over rules should be designed and tested before launch.',
    },
    {
      question: 'When should an AI hand a lead to a person?',
      answer:
        'When the lead fits and wants to move, asks for a person, asks something the AI cannot answer from approved facts, raises price negotiation, a complaint or legal, medical or financial specifics, or stays unclear after your question limit. Send the person the answers, transcript, source and reason.',
    },
    {
      question: 'What should you do with leads that do not qualify?',
      answer:
        'Reply to every one. Separate "never" from "not now", record a reason from a fixed list, suggest an alternative where you can, and send "not now" leads to a nurture sequence with clear stop rules. Let salespeople override automated decisions.',
    },
    {
      question: 'What if a lead will not answer a qualifying question?',
      answer:
        'Leave the field empty and move on. Do not guess the answer, and do not block the lead for skipping it. If the missing answer is essential for routing, a person can ask it on the first call.',
    },
  ],
  related: [
    { label: 'AI Lead Generation Services', href: '/services/ai-lead-generation' },
    { label: 'Inbound Lead Funnel Audit', href: '/blog/inbound-lead-funnel-audit' },
    { label: 'Lead Generation Automation', href: '/solutions/lead-generation-automation' },
    { label: 'AI Chatbot Testing', href: '/blog/ai-chatbot-testing' },
    { label: 'AI Lead Generation Tools', href: '/products/ai-sales-crm/ai-lead-generation-tools' },
    { label: 'AI Voice Agent Development', href: '/services/ai-voice-agents' },
  ],
  sources: [
    { label: 'FCC 24-17 Declaratory Ruling: AI-generated voices and the TCPA', url: 'https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf', checked: '2026-12-15' },
    { label: 'Federal Register: FCC rule on revoking consent (effective 25 Nov 2026)', url: 'https://www.govinfo.gov/content/pkg/FR-2026-10-26/pdf/2026-21821.pdf', checked: '2026-12-15' },
    { label: 'Microsoft Learn: Work on leads handed over by the Sales Qualification Agent', url: 'https://learn.microsoft.com/en-us/dynamics365/sales/use-sales-qualification-agent', checked: '2026-12-15' },
    { label: 'HubSpot Knowledge Base: Overview of the lead scoring tool', url: 'https://knowledge.hubspot.com/scoring/understand-the-lead-scoring-tool', checked: '2026-12-15' },
    { label: 'OWASP Gen AI Security Project: LLM01:2025 Prompt Injection', url: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/', checked: '2026-12-15' },
    { label: 'ElevenLabs: How we scaled inbound sales with an AI SDR', url: 'https://elevenlabs.io/blog/how-we-scaled-inbound-sales', checked: '2026-12-15' },
  ],
};
