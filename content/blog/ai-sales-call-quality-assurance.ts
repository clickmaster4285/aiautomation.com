// content/blog/ai-sales-call-quality-assurance.ts
// Research, keyword ownership and sources: AI_SALES_CALL_QUALITY_ASSURANCE_SEO_AUDIT.md (repo root, 16 Dec 2026) and
// content/seo-content/blog-ai-sales-call-quality-assurance-seo/ (02 competitors, 03 keywords, 06 evidence, fact check, 10 images).
// Primary keyword: "AI sales call quality assurance" (informational with commercial investigation). Angle: the whole QA
// and coaching loop for human sales calls: right call, call type, transcript and speakers, the right scorecard,
// criterion results backed by quotes, "insufficient evidence" instead of forced scores, calibration against people,
// one coaching action, verified CRM fields and honest reporting. A score is a claim; the quote is the evidence.
// Supports three destinations: /services/ai-voice-agents (calls handled by an agent are one source of calls, reviewed
// with their own scorecard; a voice agent does not evaluate human reps), /services/ai-reporting-automation (verified
// figures first, AI narrative second), /solutions/crm-automation (matching, fields, tasks, owners, no duplicates).
// Keyword boundaries (owned elsewhere: body or anchor text only, never in title, H1, H2s or keywords): "AI call
// summaries", "CRM updates from calls", "call recording consent", "AI meeting notes to CRM" (ai-sales-assistant
// product page); "AI quality assurance for customer support", "auto QA scoring" (ai-customer-support-software);
// "voice agent accuracy testing" (voice agent testing blog); "AI lead scoring"; "BANT questions"; "audit scorecard";
// "CRM automation", "sales automation", "AI reporting automation" (their pages); "AI agent evaluation" (blog).
// Evidence rules: no accuracy, WER or agreement percentages for any tool; the 2026 Array paper only as its abstract
// states; McHugh thresholds are health-research guidance, not a sales QA standard; no list of all-party consent
// states; not legal advice. Examples, weights and names are fictional. No Clickmasters clients. No links in FAQs.
import type { BlogArticle } from './types';

const IMG = '/images/blog/ai-sales-call-quality-assurance';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

const MS_STT_NOTE = 'https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/speech-service/speech-to-text/transparency-note';
const AWS_CALL_ANALYTICS = 'https://docs.aws.amazon.com/transcribe/latest/dg/call-analytics.html';
const MCHUGH = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3900052/';
const ZHENG_JUDGE = 'https://arxiv.org/abs/2306.05685';
const NIST_GAI = 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf';
const NIST_RMF = 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf';
const ARRAY_PAPER = 'https://doi.org/10.1016/j.array.2026.100755';
const GONG_SCORECARD = 'https://help.gong.io/docs/create-a-scorecard';
const HUBSPOT_RECORDINGS = 'https://knowledge.hubspot.com/calling/review-call-recordings-and-transcripts';
const HUBSPOT_SETTINGS = 'https://knowledge.hubspot.com/calling/manage-call-settings-and-preferences';
const USC_2511 = 'https://www.law.cornell.edu/uscode/text/18/2511';
const FLA_934 = 'https://www.flsenate.gov/Laws/Statutes/2025/934.03';
const UK_GDPR_22A = 'https://www.legislation.gov.uk/eur/2016/679/article/22A';
const UK_GDPR_22C = 'https://www.legislation.gov.uk/eur/2016/679/article/22C';
const ICO_MONITORING = 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/employment/monitoring-workers/';
const EU_AI_ACT_ANNEX3 = 'https://artificialintelligenceact.eu/annex/3/';
const EU_AI_ACT_113 = 'https://artificialintelligenceact.eu/article/113/';

export const aiSalesCallQualityAssurance: BlogArticle = {
  slug: 'ai-sales-call-quality-assurance',
  title: 'AI Sales Call Quality Assurance: A Guide | Clickmasters',
  metaDescription:
    'AI sales call quality assurance that holds up: scorecards by call type, scores backed by transcript quotes, calibration with managers, coaching and CRM.',
  keywords:
    'AI sales call quality assurance, AI sales call scoring, sales call scorecard, sales call evaluation criteria, sales call quality assurance, AI call scoring, discovery call scorecard, calibrate AI call scoring, speaker diarization, conversation intelligence, AI sales coaching, sales conversation analysis',
  h1: 'AI Sales Call Quality Assurance: Scorecards, Evidence and Coaching',
  excerpt:
    'How to review far more sales calls without treating an AI score as the truth: the right scorecard for each call type, a quote behind every result, calibration against managers, one coaching action at a time, and verified results in the CRM and reports.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Growth Automation',
  datePublished: '2026-12-16',
  dateModified: '2026-12-16',
  readMinutes: 19,
  intro: [
    'Most sales teams record their calls. Far fewer review them in a consistent way. A manager listens to a handful, often the big deals or the ones that went wrong. Feedback depends on memory and on that manager’s own idea of a good call. Two managers can hear the same call and grade it differently.',
    'AI can now transcribe and assess every recorded call. That solves the volume problem and creates a new one. Reviewing more calls is not the same as improving them. A confident score with no evidence behind it can mislead managers faster than no score at all.',
    'This guide sets out **AI sales call quality assurance** as a full loop. The right call is scored against the right scorecard. Every result points to a quote in the transcript. The AI is checked against trained people before anyone relies on it. Each finding becomes one coaching action, a clean CRM record and a trend you can trust.',
  ],
  keyTakeaways: [
    'Score observable behavior against a scorecard built for that call type.',
    'Every result needs a quote and a timestamp, or it is “insufficient evidence”.',
    'Compare the AI with trained reviewers per criterion before anyone relies on it.',
    'Use scores for coaching, not as unquestioned proof of performance.',
  ],
  sections: [
    {
      heading: 'Why sales call reviews often fail',
      blocks: [
        {
          type: 'list',
          items: [
            'Calls are recorded, but nobody has time to listen to them.',
            'Managers review a small sample, chosen by deal size or by complaints.',
            'Feedback relies on memory and personal style.',
            'Different managers use different standards.',
            'The same weakness repeats across a team without anyone seeing the pattern.',
            'What a manager notices rarely becomes a tracked coaching task.',
            'The CRM shows a call happened, but not what was agreed.',
          ],
        },
        {
          type: 'p',
          text: 'The fix is not simply more reviews. It is reviews that are consistent, based on evidence anyone can check, and connected to coaching and follow-up. That is what calibrated, evidence-backed call quality assurance means.',
        },
      ],
    },
    {
      heading: 'What is AI sales call quality assurance?',
      blocks: [
        {
          type: 'p',
          text: '**AI sales call quality assurance is the use of transcription and AI models to assess recorded sales calls against a defined scorecard, with each result supported by evidence from the call, checked against human reviewers, and turned into coaching and follow-up actions.**',
        },
        {
          type: 'p',
          text: 'Several related terms get mixed together. They describe different jobs, and most teams use more than one.',
        },
        {
          type: 'table',
          caption: 'Approaches to reviewing sales calls',
          head: ['Approach', 'What it does', 'Strength', 'Limitation'],
          rows: [
            ['Manual call QA', 'A manager listens and fills in a scorecard', 'Judgment and context', 'Covers few calls; standards vary between managers'],
            ['Rule-based checks', 'Flags keywords, talk time or missing phrases', 'Fast, cheap and predictable', 'Cannot judge quality; misses paraphrases'],
            ['AI-assisted evaluation', 'Assesses each scorecard criterion from the transcript', 'Covers many calls; can cite evidence', 'Needs calibration; inherits transcript errors'],
            ['Conversation intelligence', 'Searches, tags and summarizes calls across the team', 'Finds patterns and topics', 'Insight, not a quality judgment'],
            ['AI sales coaching', 'Suggests practice and feedback for a rep', 'Turns findings into action', 'Only as good as the evaluation behind it'],
            ['Real-time assistance', 'Prompts the rep during the call', 'Help at the moment it matters', 'Little time to check; can distract'],
          ],
        },
        {
          type: 'p',
          text: 'These layers work together. Conversation intelligence and sales conversation analysis find the patterns. QA judges calls against agreed standards. Coaching changes behavior. If some calls are handled by an [AI voice agent](/services/ai-voice-agents) that answers, routes and logs calls, those calls can enter the same review loop with their own scorecard. A voice agent does not, by itself, evaluate your human reps. Testing the agent itself is a separate job, covered in [AI voice agent testing](/blog/ai-voice-agent-testing). Support teams that review calls, chats and emails can follow our guide to [customer service QA automation](/blog/customer-service-qa-automation), which adds score disputes and scorecard versions.',
        },
      ],
    },
    {
      heading: 'How AI sales call quality assurance works',
      blocks: [
        {
          type: 'figure',
          src: `${IMG}/call-qa-workflow-1920.webp`,
          srcSet: srcSet('call-qa-workflow'),
          alt: 'AI sales call quality assurance workflow in six stages, each with an exit path: the call is collected and matched, or excluded when there is no recording notice or the audio is poor; it is transcribed with speakers labeled, or a person checks unclear labels; the call type selects the scorecard, or a call that fits none is not scored; each criterion is scored with a quote and timestamp, or marked insufficient evidence; a manager reviews the evidence and disagreements feed calibration; a coaching task, verified CRM fields and reports follow, while unmatched calls wait in a review queue.',
          width: 1920,
          height: 2721,
        },
        {
          type: 'p',
          text: 'The figure groups the work into six stages. In full, the pipeline has 15 steps, and each one can fail in its own way:',
        },
        {
          type: 'table',
          caption: 'The call QA pipeline: inputs, outputs and checks',
          head: ['Step', 'Input', 'Output', 'Common failure', 'Validation'],
          rows: [
            ['1. Collect the recording', 'Phone or meeting system', 'Audio file', 'Calls missing; recorded without notice', 'Compare call logs with recordings'],
            ['2. Collect metadata', 'Phone system, calendar, CRM', 'Rep, contact, deal, time', 'Wrong rep or deal', 'Match on IDs, not names'],
            ['3. Check audio quality', 'Audio', 'Usable or excluded', 'Noise, one silent channel', 'Exclude, do not score'],
            ['4. Transcribe', 'Audio', 'Transcript', 'Misheard names, numbers, jargon', 'Spot-check against audio'],
            ['5. Identify speakers', 'Audio, channels', 'Rep and prospect turns', 'Turns given to the wrong person', 'Map labels to people; check samples'],
            ['6. Classify the call type', 'Transcript, metadata', 'Discovery, demo, renewal…', 'Wrong scorecard chosen', 'Human check on low confidence'],
            ['7. Prepare the transcript', 'Transcript', 'Cleaned, redacted text', 'Sensitive data left in', 'Redaction checks'],
            ['8. Select the scorecard', 'Call type', 'Scorecard and version', 'Old version used', 'Store the version with the result'],
            ['9. Evaluate each criterion', 'Transcript, scorecard', 'Result per criterion', 'Forced scores on missing stages', 'Allow N/A and insufficient evidence'],
            ['10. Extract evidence', 'Transcript', 'Quote and timestamp', 'Quote invented or misattributed', 'Check the quote exists, said by the right person'],
            ['11. Handle uncertainty', 'Results, audio quality', 'Flags for review', 'Uncertain results look certain', 'Route flags to a person'],
            ['12. Human review', 'Evidence, flags', 'Confirmed or corrected results', 'Rubber-stamping', 'Track overrides'],
            ['13. Create coaching actions', 'Confirmed results', 'One task per rep', 'Too many actions at once', 'Manager owns the task'],
            ['14. Update the CRM', 'Confirmed results', 'Fields and tasks', 'Duplicate or unverified updates', 'Write only confirmed fields'],
            ['15. Report', 'Stored results', 'Dashboards and trends', 'Misleading averages', 'Show sample sizes and exclusions'],
          ],
        },
        {
          type: 'p',
          text: 'Transcription errors flow into every later step. Microsoft’s documentation for its speech service lists overlapping speech, background noise, unfamiliar vocabulary and accents among the causes of lower accuracy. It advises that [“you should expect a certain level of inaccuracy”](' +
            MS_STT_NOTE +
            ') and that you test on real calls from your own setting. The same note says its speaker labels are generic and “cannot be used to identify individuals.” So after speaker diarization, the step that separates who spoke when, the system must map each speaker to the rep or the prospect using other data.',
        },
        {
          type: 'p',
          text: 'Recording each side on its own channel makes this easier. Amazon Transcribe’s call analytics, for example, [only supports two-channel audio](' +
            AWS_CALL_ANALYTICS +
            '), with the agent on one channel and the customer on the other. Coordinating all 15 steps across the phone system, the model, the CRM and the reports is [AI workflow automation](/services/ai-workflow-automation) work.',
        },
      ],
    },
    {
      heading: 'Build the right sales call scorecard',
      blocks: [
        {
          type: 'p',
          text: 'A sales call scorecard lists the behaviors you want to see, how each is judged, and how much it counts. The most common mistake is writing criteria about personality instead of behavior. “Confident” and “builds rapport” are opinions. “States the purpose of the call in the first two minutes” can be checked in a transcript.',
        },
        {
          type: 'p',
          text: 'Typical sales call evaluation criteria include:',
        },
        {
          type: 'list',
          items: [
            'Opening and call purpose.',
            'Professional, respectful communication.',
            'Discovery questions about the prospect’s situation and problem.',
            'Playing back the prospect’s needs to confirm understanding.',
            'Answers that respond to what the prospect actually asked.',
            'Clear explanation of the product or service.',
            'Objection handling.',
            'Accuracy of claims about price, features and terms.',
            'Qualification, using your own method.',
            'An agreed next step with a date and owner.',
            'Clear follow-up commitments.',
            'Required disclosures, where your business or market requires them.',
          ],
        },
      ],
      subsections: [
        {
          heading: 'Five results, not two',
          blocks: [
            {
              type: 'p',
              text: 'Pass and fail are not enough. Each criterion should return one of five results:',
            },
            {
              type: 'list',
              items: [
                '**Met:** the evidence shows the behavior.',
                '**Partly met:** the behavior started but was incomplete.',
                '**Not met:** the call reached that stage and the behavior was missing.',
                '**Not applicable:** the call never reached that stage, so the criterion does not count.',
                '**Insufficient evidence:** the transcript cannot show either way, for example because of poor audio.',
              ],
            },
            {
              type: 'p',
              text: 'A prospect who hangs up after three minutes did not hear an objection, so objection handling is not applicable, not failed. Leave not-applicable and insufficient-evidence criteria out of the score, and report them separately. If too much of the scorecard is missing, do not publish a score for that call at all.',
            },
          ],
        },
        {
          heading: 'Critical and weighted criteria',
          blocks: [
            {
              type: 'p',
              text: 'Some criteria matter more than any weighting can show. A false claim about price, or a missing required disclosure, should be flagged on its own, whatever the total. Treat these as critical criteria: a person reviews every critical failure before it counts.',
            },
            {
              type: 'table',
              caption: 'Illustrative discovery call scorecard (weights are examples, not a benchmark)',
              head: ['Criterion', 'Observable behavior', 'Weight', 'Critical?'],
              rows: [
                ['Opening', 'States the purpose and agrees on an agenda', '10', 'No'],
                ['Discovery questions', 'Asks open questions about the situation, problem and impact', '25', 'No'],
                ['Needs confirmed', 'Plays back the main need and the prospect agrees', '15', 'No'],
                ['Relevant answers', 'Answers address what the prospect asked', '10', 'No'],
                ['Accurate claims', 'Price, features and terms match approved information', '15', 'Yes'],
                ['Qualification', 'Covers the points your method requires', '10', 'No'],
                ['Next step', 'Date, owner and action agreed by both sides', '15', 'Yes'],
                ['Required disclosures', 'Said where required', 'Pass/fail', 'Yes, where applicable'],
              ],
            },
            {
              type: 'p',
              text: 'For qualification, use the questions your team already agrees on; our list of [lead qualification questions](/blog/lead-qualification-questions) is one starting point.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Evidence-based AI call scoring',
      blocks: [
        {
          type: 'p',
          text: 'A statement such as “the representative demonstrated excellent discovery skills” is not an evaluation. Nobody can check it or coach from it. AI call scoring should return a record like this for every criterion:',
        },
        {
          type: 'table',
          caption: 'Illustrative evidence record for one criterion (fictional call)',
          head: ['Field', 'Value'],
          rows: [
            ['Criterion', 'Next step (critical)'],
            ['Result', 'Partly met'],
            ['Evidence', '[31:42] Rep: “I’ll send over some info and we can reconnect at some point.” [31:50] Prospect: “Sure, sounds good.”'],
            ['Explanation', 'A follow-up was mentioned, but no date, owner or specific action was agreed.'],
            ['Confidence', 'High: clear audio, speakers on separate channels'],
            ['Human review', 'Yes: critical criterion not fully met'],
          ],
        },
        {
          type: 'p',
          text: 'The quote must exist in the transcript, belong to the right speaker and actually support the result. A real quote from the wrong moment is still wrong evidence. NIST describes [confabulation](' +
            NIST_GAI +
            ') as “the production of confidently stated but erroneous or false content”, so check that every quoted line is really there.',
        },
        {
          type: 'p',
          text: 'The system should return “insufficient evidence” instead of forcing a score when:',
        },
        {
          type: 'list',
          items: [
            'The relevant part of the call is missing or inaudible.',
            'Speakers overlap, or turns may be attributed to the wrong person.',
            'Transcription errors change the meaning, such as a misheard price.',
            'A statement is ambiguous, or the meaning depends on tone or sarcasm.',
            'The call is too short to judge the criterion.',
            'The call does not fit the selected scorecard.',
          ],
        },
        {
          type: 'p',
          text: 'Remember what a transcript leaves out. Tone, pace, pauses and interruptions live in the audio. Judging them needs analysis of the recording itself, validated separately. Sentiment scores are no substitute for understanding what the prospect actually needs.',
        },
      ],
    },
    {
      heading: 'Different call types need different evaluation rules',
      blocks: [
        {
          type: 'p',
          text: 'One scorecard for every call makes results misleading. A renewal call that skips discovery is not a bad call. A first outbound call that never reaches a demo has not failed the demo criteria. Identify the call type first, then apply the matching scorecard.',
        },
        {
          type: 'table',
          caption: 'Which criteria usually apply to which call type (illustrative; adapt to your sales process)',
          head: ['Criterion', 'Discovery', 'Demo', 'Inbound inquiry', 'Outbound prospecting', 'Follow-up', 'Negotiation', 'Renewal or retention'],
          rows: [
            ['Opening and purpose', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes'],
            ['Discovery questions', 'Core', 'Light', 'Yes', 'Light', 'If new needs', 'No', 'Yes, on changes'],
            ['Needs confirmed', 'Yes', 'Yes', 'Yes', 'If reached', 'No', 'Yes', 'Yes'],
            ['Product explanation', 'Light', 'Core', 'Yes', 'Light', 'If asked', 'Yes', 'Yes'],
            ['Objection handling', 'If raised', 'If raised', 'If raised', 'Core', 'If raised', 'Core', 'Core'],
            ['Accurate claims', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes'],
            ['Qualification', 'Core', 'Check', 'Core', 'Core', 'No', 'No', 'No'],
            ['Next step agreed', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes'],
          ],
        },
        {
          type: 'p',
          text: 'Use metadata where you can: the calendar event name, the deal stage, whether the call was inbound or outbound. Let the AI suggest the type only when metadata is missing, and send low-confidence guesses to a person. If a call changes type halfway, for example a follow-up that becomes a negotiation, score it against the type it mostly was and note the change. Do not assume every call follows one named sales methodology.',
        },
      ],
    },
    {
      heading: 'How to calibrate AI call scoring before you trust it',
      blocks: [
        {
          type: 'p',
          text: 'A model that gives consistent-looking scores is not necessarily giving correct ones. To calibrate AI call scoring, test it against trained people on the same calls:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Select representative calls: each call type, good and bad, clear and noisy.',
            'Write clear criteria, with examples of acceptable and unacceptable evidence.',
            'Have two or more trained reviewers score each call independently.',
            'Discuss their disagreements and fix unclear wording in the rubric.',
            'Score the same calls with the AI.',
            'Compare the AI with the agreed human results.',
            'Investigate disagreement criterion by criterion.',
            'Improve unclear criteria or instructions.',
            'Repeat on a held-out set of calls the AI has never been tuned on.',
            'Recalibrate after any change to the model, the prompt, the scorecard or the transcription service.',
          ],
        },
        {
          type: 'table',
          caption: 'Measures for comparing AI and human scoring',
          head: ['Measure', 'What it shows', 'Watch out for'],
          rows: [
            ['Exact agreement', 'Share of results where AI and humans match', 'Can be high by chance'],
            ['Per-criterion agreement', 'Agreement for each criterion separately', 'Small samples per criterion'],
            ['Chance-corrected agreement (kappa)', 'Agreement beyond what guessing would give', 'Harder to explain to managers'],
            ['Weighted agreement', 'Treats “partly met” vs “met” as a smaller miss than “not met” vs “met”', 'Only where the scale is ordered'],
            ['Critical false passes', 'AI says met when humans say not met', 'The costliest error; review closely'],
            ['Critical false fails', 'AI says not met when humans say met', 'Damages trust with reps'],
            ['Human inter-rater agreement', 'How often trained people agree with each other', 'The practical ceiling for the AI'],
            ['Score distribution drift', 'Shift in scores over time on similar calls', 'Can signal a model or prompt change'],
            ['Evidence validity', 'Share of quotes that exist, match the speaker and support the result', 'Check by sampling'],
          ],
        },
        {
          type: 'p',
          text: 'Percent agreement has a known weakness. As McHugh explains in a widely cited paper, it does not account for chance and so [“may overestimate the true agreement among raters”](' +
            MCHUGH +
            '). Her advice is to “calculate both percent agreement and kappa”, and when agreement is low, to “retrain raters or redesign the instruments.” McHugh’s suggested cut-offs, such as treating a kappa below 0.60 as inadequate agreement, were written for health research. So set your own acceptance levels before go-live.',
        },
        {
          type: 'p',
          text: 'An overall average can hide a serious problem. A model can agree with people on most easy criteria and still miss critical failures. Set a separate bar for each critical criterion. Also watch for known biases in AI evaluators: researchers testing 2023 AI judges found they may be prone to [verbosity bias](' +
            ZHENG_JUDGE +
            '): favoring “longer, verbose responses, even if they are not as clear, high-quality, or accurate as shorter alternatives.” In a sales call, that could mean rewarding the rep who talks most. The general method for test sets and pass marks is in our [AI agent evaluation checklist](/blog/ai-agent-evaluation-checklist).',
        },
        {
          type: 'p',
          text: 'Published research is still early and dataset-specific. A 2026 open-access study in the journal *Array* by [Mäntyvaara and colleagues](' +
            ARRAY_PAPER +
            ') analyzed 5,183 Finnish B2B sales calls. Its abstract reports that a temporal prediction model identified a 60-second intervention window for real-time guidance, with 78.4% AUC. It also reports a bias audit that found equitable performance across salesperson groups. Those figures describe the authors’ models on their data. They are not a measure of how accurately any tool scores your calls.',
        },
      ],
    },
    {
      heading: 'Turn sales call scores into coaching',
      blocks: [
        {
          type: 'p',
          text: 'A score only helps if it changes what happens on the next call. AI sales coaching works best as a short, repeatable routine:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Find a behavior that repeats across several calls.',
            'Open one of those calls.',
            'Check the evidence yourself.',
            'Choose one coaching priority, not five.',
            'Explain what happened, using the quote.',
            'Practice a better response together.',
            'Assign a follow-up action with a date.',
            'Review a later call of the same type.',
            'Record whether the behavior improved.',
          ],
        },
        {
          type: 'p',
          text: 'Before coaching, decide what the result actually shows:',
        },
        {
          type: 'table',
          caption: 'What a low result might mean',
          head: ['Situation', 'How to recognize it', 'What to do'],
          rows: [
            ['A low score', 'One call, several criteria missed', 'Check the call type and evidence first'],
            ['A recurring skill gap', 'The same criterion missed across comparable calls', 'Coach it'],
            ['A one-off mistake', 'Missed once; met on other calls', 'Mention it; no plan needed'],
            ['A data problem', 'Bad audio, wrong speaker, wrong call type', 'Fix the pipeline; remove the score'],
            ['A call that cannot be judged fairly', 'Too short, or mostly not applicable', 'Exclude it'],
          ],
        },
        {
          type: 'p',
          text: 'A hypothetical example: across eight discovery calls, a fictional rep, Alex, meets the discovery-question criterion but rarely confirms the prospect’s needs. The manager checks two of the calls, agrees, and sets one action: end discovery by summarizing the main need and asking the prospect to confirm it. They practice it once. Two weeks later, the manager reviews Alex’s next three discovery calls for that one criterion.',
        },
      ],
    },
    {
      heading: 'What a scored call writes to the CRM',
      blocks: [
        {
          type: 'p',
          text: 'Call QA is only useful if the results reach the records people work from. [CRM automation](/solutions/crm-automation) matches each call to the right rep, contact and deal. It logs the outcome, creates coaching and follow-up tasks with owners, records next steps, and prevents duplicate activities. Calls that cannot be matched go to a review queue instead of being guessed. Most CRMs accept these fields through their API or a workflow tool.',
        },
        {
          type: 'table',
          caption: 'Suggested CRM fields for scored calls (adapt names to your CRM)',
          head: ['Field', 'Definition', 'Written by', 'Owner'],
          rows: [
            ['Call type', 'Discovery, demo, renewal and so on', 'Workflow, from metadata or AI with review', 'Sales ops'],
            ['Scorecard version', 'Which version was applied', 'Workflow', 'Sales ops'],
            ['Result per criterion', 'Met, partly, not met, N/A, insufficient evidence', 'AI, confirmed by a manager where flagged', 'Manager'],
            ['Evidence link', 'Link to the quote and timestamp in the call', 'Workflow', 'Sales ops'],
            ['Review status', 'Not reviewed, confirmed, corrected', 'Manager', 'Manager'],
            ['Coaching action', 'One action, due date', 'Manager', 'Manager'],
            ['Next step', 'Agreed action, date and owner from the call', 'AI draft, approved by the rep', 'Rep'],
            ['Follow-up commitments', 'What the rep promised to send or do', 'AI draft, approved by the rep', 'Rep'],
            ['Match status', 'Matched, or waiting in the review queue', 'Workflow', 'Sales ops'],
          ],
        },
        {
          type: 'p',
          text: 'Keep the original recording and transcript linked, so anyone can check the evidence later. Do not let an AI score change a deal stage, an amount or a close date on its own. Never let it drive an employment decision. Call summaries and follow-up drafts that reps approve are covered on our [AI sales assistant](/products/ai-sales-crm/ai-sales-assistant) page. Tracking the commitments themselves is covered in [AI meeting action item tracking](/blog/ai-meeting-action-item-tracking), and the sequences that follow a call belong to [sales automation](/solutions/sales-automation).',
        },
        {
          type: 'p',
          text: 'Tools differ in how much of this they do. Gong’s scorecards, for example, can have the [AI suggest an answer](' +
            GONG_SCORECARD +
            ') “the reviewer can keep or change”, or score matching calls automatically without manual review. In HubSpot, automatic call transcription depends on the user’s [seat type](' +
            HUBSPOT_RECORDINGS +
            '). Check your own plan and settings before designing around a feature.',
        },
      ],
    },
    {
      heading: 'Reporting: what a call quality dashboard should show',
      blocks: [
        {
          type: 'p',
          text: 'Managers need to see what was scored, what was not, and how much the AI and people disagree. [AI reporting automation](/services/ai-reporting-automation) can gather the stored results, build the dashboards, track criteria over time and alert managers to changes. The rule is verified figures first, AI-written narrative second: check the numbers before a summary calls something a trend.',
        },
        {
          type: 'table',
          caption: 'Illustrative dashboard specification',
          head: ['View', 'What it shows', 'Why it matters'],
          rows: [
            ['Coverage', 'Calls recorded, scored and excluded, with reasons', 'Exclusions can hide problems'],
            ['Results by criterion', 'Distribution of results per criterion and call type', 'Shows where coaching is needed'],
            ['Critical failures', 'Count and status of review', 'Nothing critical goes unchecked'],
            ['Insufficient evidence', 'Share per criterion and source', 'Points to audio or pipeline problems'],
            ['Human overrides', 'How often managers change AI results, by criterion', 'A rising rate suggests drift'],
            ['AI–human agreement', 'From the latest calibration set', 'Whether the scores can be trusted'],
            ['Coaching actions', 'Assigned, completed, overdue', 'Whether insight turns into action'],
            ['Change over time', 'Same criterion, same call type, before and after coaching', 'Whether coaching works'],
            ['Behavior and outcomes', 'Criteria results next to stage progression', 'Correlation, not proof of cause'],
          ],
        },
        {
          type: 'p',
          text: 'Averages mislead easily. Compare the same call types. Keep incomplete calls out of the averages. Show sample sizes and distributions, not just means. A rep with four scored calls cannot fairly be compared with one who has forty. Do not rank reps on scores that have not passed calibration. Where behaviors and won deals move together, treat it as a lead to investigate, not proof. Our guide on [how to automate business reporting](/blog/how-to-automate-business-reporting) covers the data checks, and [AI automation monitoring](/blog/ai-automation-monitoring) covers alerts when the pipeline breaks.',
        },
      ],
    },
    {
      heading: 'Illustrative example: one discovery call, start to finish',
      blocks: [
        {
          type: 'p',
          text: 'This is a hypothetical scenario with fictional names. It is not a Clickmasters client or a measured result. Jordan Lee, a rep at a software company, holds a 32-minute first call with Sam Patel of Larkfield Logistics.',
        },
        {
          type: 'table',
          caption: 'Hypothetical walk-through of one scored call',
          head: ['Step', 'What happens', 'Done by'],
          rows: [
            ['1. Call received', 'Recording arrives from the meeting tool; the recording notice was given at the start', 'Workflow'],
            ['2. Metadata', 'Calendar and CRM link the call to Jordan, Sam’s contact record and an open deal', 'Workflow'],
            ['3. Transcript', 'Two-channel recording transcribed; rep and prospect on separate channels', 'Speech-to-text'],
            ['4. Call type', 'Calendar event “Intro call” and the early deal stage: discovery', 'Workflow, from metadata'],
            ['5. Scorecard', 'Discovery scorecard, version 3', 'Workflow'],
            ['6. Evaluation', 'Opening met; discovery questions met; needs confirmed not met; relevant answers met; accurate claims met; next step partly met; required disclosures not applicable', 'AI, with quotes'],
            ['7. Evidence', 'Each result linked to quotes and timestamps', 'AI, checked by sampling'],
            ['8. Flag', 'Qualification marked insufficient evidence: budget was discussed during a stretch where both spoke at once', 'AI'],
            ['9. Review', 'Elena, the sales manager, checks the next-step evidence and agrees; she listens to the budget segment and marks qualification partly met', 'Manager'],
            ['10. Coaching', 'One action: close every discovery call with a dated next step agreed on the call', 'Manager'],
            ['11. CRM', 'Call type, results, evidence link and review status saved; Jordan approves the follow-up commitment “send pricing information”; the next-step field stays open until a date is agreed with Sam', 'Workflow, rep'],
            ['12. Report', 'The call appears in the team view; “next step” is partly met on 6 of Jordan’s last 10 discovery calls', 'Reporting'],
            ['13. Progress', 'Three weeks later, Elena checks Jordan’s next four discovery calls for the next-step criterion', 'Manager'],
          ],
        },
        {
          type: 'p',
          text: 'Software did the transcription, matching, first-pass scoring and evidence gathering. People made the judgments that mattered: the uncertain criterion, the coaching priority and what was written to the deal.',
        },
      ],
    },
    {
      heading: 'Privacy, consent and who sees the scores',
      blocks: [
        {
          type: 'p',
          text: 'Recording and analyzing calls involves the law, your customers and your own staff. The rules depend on where the people on the call are. Assess the law that applies to you and get qualified legal advice where needed. Nothing here is legal advice.',
        },
        {
          type: 'p',
          text: 'Recording rules differ even within one country. In the US, federal law says it is not unlawful “under this chapter” to intercept a call [where one party has given prior consent](' +
            USC_2511 +
            '), unless it is done for a criminal or tortious purpose. Some states require more. Florida, for example, generally makes interception lawful only when [“all of the parties to the communication have given prior consent”](' +
            FLA_934 +
            '). Calls across state or national borders need extra care. Some tools help: HubSpot, for instance, lets you set a [recording consent message](' +
            HUBSPOT_SETTINGS +
            ') for inbound callers. But the obligation stays with your business.',
        },
        {
          type: 'p',
          text: 'Recordings and transcripts usually contain personal data. Microsoft’s speech documentation states plainly that [“audio data that contains a person speaking is personal information.”](' +
            MS_STT_NOTE +
            ') Practical controls include:',
        },
        {
          type: 'list',
          items: [
            'Role-based access: reps see their own calls; managers see their team.',
            'Secure storage and a defined retention period for audio, transcripts and scores.',
            'Redaction of payment details and other sensitive data where appropriate.',
            'Audit logs of who viewed or changed a result.',
            'Collecting only what the QA purpose needs.',
          ],
        },
        {
          type: 'p',
          text: 'Be open with your team. Tell reps what is recorded, what is scored, who sees it and how it is used. In the UK, the ICO’s guidance on [monitoring workers](' +
            ICO_MONITORING +
            ') expects employers to tell workers about monitoring before it starts. It says a data protection impact assessment is sometimes required before monitoring, and should be carried out even when it is not. Under UK data protection law, a decision is solely automated when there is [“no meaningful human involvement”](' +
            UK_GDPR_22A +
            '). Significant decisions of that kind need [safeguards](' +
            UK_GDPR_22C +
            ') that let people make representations, obtain human intervention and contest the decision.',
        },
        {
          type: 'p',
          text: 'In the EU, the AI Act lists AI systems intended “to monitor and evaluate the performance and behaviour” of workers among its [high-risk use cases](' +
            EU_AI_ACT_ANNEX3 +
            '). As amended in 2026, the [obligations for these systems](' +
            EU_AI_ACT_113 +
            ') apply from 2 December 2027. Whether a particular QA setup falls in scope is a legal question.',
        },
        {
          type: 'p',
          text: 'Whatever the law requires, the principle is the same: AI call scores support coaching and process improvement. They are not unquestionable proof of performance. A person should review the evidence before any consequential decision. NIST’s voluntary AI Risk Management Framework lists, as one outcome, that [processes for human oversight](' +
            NIST_RMF +
            ') are defined, assessed and documented. Write your rules down as part of an [AI governance framework](/blog/ai-governance-framework-growing-businesses).',
        },
      ],
    },
    {
      heading: 'Common AI sales call quality assurance mistakes',
      blocks: [
        {
          type: 'list',
          items: [
            'Using one scorecard for every call type.',
            'Writing vague criteria about personality instead of behavior.',
            'Accepting scores without transcript evidence.',
            'Ignoring transcription and speaker-labeling quality.',
            'Treating silence or a missing stage as poor performance.',
            'Scoring an unanswered question as a failed criterion.',
            'Giving AI results more authority than trained reviewers.',
            'Ignoring disagreements between reviewers.',
            'Ranking reps before the scoring has been calibrated.',
            'Producing insights that never become coaching tasks.',
            'Writing unverified conclusions into the CRM.',
            'Changing the model or prompt without re-testing.',
            'Collecting more audio and data than the purpose needs.',
          ],
        },
      ],
    },
    {
      heading: 'AI sales call quality assurance roadmap, in seven phases',
      blocks: [
        {
          type: 'table',
          caption: 'A phased rollout',
          head: ['Phase', 'Main tasks'],
          rows: [
            ['1. Define the purpose', 'Decide what QA should improve; list call types; agree acceptable uses of scores'],
            ['2. Build the scorecards', 'Observable criteria; critical criteria; examples of acceptable and unacceptable evidence; scoring rules'],
            ['3. Prepare the data', 'Confirm recording sources and notices; validate metadata; review transcription quality; set access and retention'],
            ['4. Build the evaluation workflow', 'Classify calls; select scorecards; evaluate criteria; store evidence; flag uncertainty'],
            ['5. Calibrate', 'Compare AI and human results; resolve disagreements; test on unseen calls; set acceptance levels'],
            ['6. Connect operations', 'CRM fields and tasks; reporting; named review owners'],
            ['7. Pilot and improve', 'Start with a limited call sample; review failures; ask reps for feedback; expand only after agreed checks pass'],
          ],
        },
        {
          type: 'p',
          text: 'Before the business relies on the system, a few things must be true. Each call type has its own scorecard. Critical criteria meet their agreed bar on a held-out set. Managers review flagged results. Reps know how scores are used and can see the evidence. The process re-tests itself after every change. Deciding what to automate first, and what to leave with managers, is the kind of question our [AI strategy and advisory](/services/ai-strategy-advisory) work covers.',
        },
        {
          type: 'callout',
          title: 'Want a second opinion on your call review process?',
          text: 'If your calls are recorded but rarely reviewed, or reviews never reach the CRM, a [free automation audit](/free-automation-audit) is a 30-minute call with no obligation. We map one workflow with you, such as how a call becomes coaching and follow-up today. Then we give a straight answer on what is worth automating. You get a proposal only if it is a fit.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is AI sales call quality assurance?',
      answer:
        'It is the use of transcription and AI to assess recorded sales calls against a scorecard. Each result is backed by a quote from the call, checked against human reviewers, and turned into coaching and follow-up.',
    },
    {
      question: 'How does AI score sales calls?',
      answer:
        'The call is transcribed and the speakers are separated. The system identifies the call type and applies the matching scorecard. For each criterion it returns a result, a supporting quote with a timestamp and a short explanation, or marks it not applicable or insufficient evidence.',
    },
    {
      question: 'What should be included in a sales call scorecard?',
      answer:
        'Observable behaviors for that call type: opening, discovery questions, confirming needs, relevant answers, accurate claims, qualification and an agreed next step, plus required disclosures where they apply. Mark which criteria are critical, and how each is judged.',
    },
    {
      question: 'Can AI evaluate sales representatives accurately?',
      answer:
        'It can be accurate enough for coaching on some criteria, but only your own test can show it. Compare AI results with trained reviewers on a held-out set of your calls, per criterion, with a separate bar for critical criteria.',
    },
    {
      question: 'How do you measure sales call quality?',
      answer:
        'Use a scorecard of observable behaviors per call type, and report results by criterion rather than one average. Show sample sizes, exclusions and how often managers correct the AI.',
    },
    {
      question: 'What is the difference between conversation intelligence and call quality assurance?',
      answer:
        'Conversation intelligence searches, tags and summarizes calls to find patterns. Call quality assurance judges calls against agreed standards and leads to coaching. Many teams use the first to support the second.',
    },
    {
      question: 'Can AI identify coaching opportunities?',
      answer:
        'Yes, by finding criteria a rep misses repeatedly across comparable calls. A manager should check the evidence and choose one priority before coaching.',
    },
    {
      question: 'How do businesses calibrate AI call scoring?',
      answer:
        'Trained reviewers score a representative set of calls independently and agree on the results. The AI scores the same calls, and disagreements are investigated per criterion. The rubric is improved and the test repeated on unseen calls, then again after any model, prompt or transcription change.',
    },
    {
      question: 'Can AI call scoring integrate with a CRM?',
      answer:
        'Usually, through the CRM’s API or a workflow tool. Write only confirmed results, link to the evidence, create coaching tasks with owners, and do not let a score change deal stages on its own.',
    },
    {
      question: 'Should AI scores be used for employee performance reviews?',
      answer:
        'Not on their own. Use them for coaching, review the evidence before any consequential decision, tell reps how scores are used, and let them see and challenge the evidence. Some laws, such as UK data protection law, require safeguards for significant decisions made without meaningful human involvement.',
    },
  ],
  related: [
    { href: '/services/ai-voice-agents', label: 'AI voice agent development' },
    { href: '/services/ai-reporting-automation', label: 'AI reporting automation' },
    { href: '/solutions/crm-automation', label: 'CRM automation' },
    { href: '/blog/ai-voice-agent-testing', label: 'AI voice agent testing' },
    { href: '/blog/ai-agent-evaluation-checklist', label: 'AI agent evaluation checklist' },
  ],
  sources: [
    { label: 'Microsoft Learn, Transparency Note: Speech to text', url: MS_STT_NOTE, checked: '2026-12-16' },
    { label: 'Amazon Transcribe, Call Analytics', url: AWS_CALL_ANALYTICS, checked: '2026-12-16' },
    { label: 'McHugh (2012), Interrater reliability: the kappa statistic, Biochemia Medica', url: MCHUGH, checked: '2026-12-16' },
    { label: 'Zheng et al. (2023), Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena', url: ZHENG_JUDGE, checked: '2026-12-16' },
    { label: 'Mäntyvaara et al. (2026), AI-assisted sales coaching framework, Array (abstract)', url: ARRAY_PAPER, checked: '2026-12-16' },
    { label: 'NIST AI 600-1, Generative AI Profile (confabulation)', url: NIST_GAI, checked: '2026-12-16' },
    { label: 'NIST AI 100-1, AI Risk Management Framework 1.0', url: NIST_RMF, checked: '2026-12-16' },
    { label: 'Gong Help, Create a scorecard', url: GONG_SCORECARD, checked: '2026-12-16' },
    { label: 'HubSpot Knowledge Base, Review call recordings and transcripts', url: HUBSPOT_RECORDINGS, checked: '2026-12-16' },
    { label: 'HubSpot Knowledge Base, Manage call settings and preferences', url: HUBSPOT_SETTINGS, checked: '2026-12-16' },
    { label: '18 U.S.C. § 2511 (Cornell Legal Information Institute)', url: USC_2511, checked: '2026-12-16' },
    { label: 'Florida Statutes § 934.03 (2025)', url: FLA_934, checked: '2026-12-16' },
    { label: 'UK GDPR Article 22A (legislation.gov.uk)', url: UK_GDPR_22A, checked: '2026-12-16' },
    { label: 'UK GDPR Article 22C (legislation.gov.uk)', url: UK_GDPR_22C, checked: '2026-12-16' },
    { label: 'ICO, Employment practices and data protection: monitoring workers', url: ICO_MONITORING, checked: '2026-12-16' },
    { label: 'EU AI Act, Annex III (AI Act Explorer)', url: EU_AI_ACT_ANNEX3, checked: '2026-12-16' },
    { label: 'EU AI Act, Article 113 as amended (AI Act Explorer)', url: EU_AI_ACT_113, checked: '2026-12-16' },
  ],
};
