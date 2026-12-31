// scripts/content-images/pages/marketing-automation.mjs
// Diagrams for /solutions/marketing-automation (content/Solutions/marketing-automation.ts).
// Every diagram shows content from the page itself; no company claims beyond the published process.
// Heights are computed from content; keep the `fig(..., height)` values in the page file in sync.
import { C, frame, box, sequence, decisionChain, table, text, rect, arrow, pill, textBlock, SERIF } from '../lib.mjs';

const W = 1920;
const PAD = 80;

/** Two-pass compose: measure the header, build the body, then size the canvas. */
function compose(head, body) {
  const { top } = frame({ ...head, h: 1000 });
  const b = body(top);
  const h = Math.ceil(top + b.height + 130);
  const f = frame({ ...head, h });
  return { h, svg: () => f.svg(b.svg) };
}

// 1. Customer lifecycle -----------------------------------------------------------
const LANES = [
  {
    label: 'BEFORE THE SALE',
    steps: [
      ['Capture', 'Form, sign-up or event; consent recorded.'],
      ['Profile', 'Source, interests and fit on one record.'],
      ['Nurture', 'A journey for each segment and stage.'],
      ['Score', 'Fit and intent against an agreed bar.'],
      ['Hand off', 'To sales with context; a rep accepts.'],
    ],
    person: 4,
  },
  {
    label: 'AFTER THE SALE',
    steps: [
      ['Welcome', 'Onboarding or first-order journey.'],
      ['Grow', 'Post-purchase, cross-sell, referrals.'],
      ['Re-engage', 'Lapsed customers and win-back.'],
      ['Clean', 'Suppress bounces and the unengaged.'],
      ['Measure', 'Holdout groups; revenue, not opens.'],
    ],
    person: 4,
  },
];
const lifecycle = compose(
  {
    kicker: 'Marketing automation',
    title: 'From first visit to repeat customer',
    subtitle: 'Consented data, journeys by segment, a clear handoff to sales and honest measurement.',
  },
  (top) => {
    const n = 5;
    const gap = 40;
    const colW = (W - PAD * 2 - gap * (n - 1)) / n;
    const bh = 220;
    const labelH = 56;
    const laneGap = 50;
    let svg = '';
    LANES.forEach((lane, li) => {
      const y0 = top + li * (labelH + bh + laneGap);
      svg += pill(PAD, y0, lane.label, { size: 20 }).svg;
      lane.steps.forEach(([t, d], i) => {
        const x = PAD + i * (colW + gap);
        const y = y0 + labelH;
        const person = i === lane.person;
        svg += box(x, y, colW, bh, t, d, { titleSize: 30, subSize: 24, fill: person ? C.brandSoft : C.paper });
        if (person) {
          const tagOpts = { size: 16, fill: C.brand, color: C.paper };
          const tw = pill(0, 0, 'PERSON', tagOpts).w;
          svg += pill(x + colW - 20 - tw, y + 20, 'PERSON', tagOpts).svg;
        }
        if (i < n - 1) svg += arrow(x + colW + 4, y + bh / 2, x + colW + gap - 4, y + bh / 2);
      });
    });
    const ly = top + 2 * (labelH + bh) + laneGap + 40;
    const lh = 110;
    svg += rect(PAD, ly, W - PAD * 2, lh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ly + 48, 'Built on the marketing platform and CRM you already use', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'HubSpot, Klaviyo, Mailchimp, ActiveCampaign, Brevo, Salesforce. Every message has an exit.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Readiness questions ---------------------------------------------------------
const readiness = compose(
  {
    kicker: 'Are you ready?',
    title: 'Five questions before automating marketing',
    subtitle: 'Ask them in this order before choosing any tool.',
  },
  (top) => {
    const items = [
      { q: 'Are contacts spread across tools, with duplicates?', yes: 'One source of contacts first', yesNote: 'Then sync everything to it' },
      { q: 'Can you show how each contact agreed to hear from you?', yes: 'Record consent and source', yesNote: 'Before any journey is built' },
      { q: 'Do marketing and sales disagree on a good lead?', yes: 'Agree the handoff definition', yesNote: 'And what happens to rejects' },
      { q: 'Is your list small, with only a few launches a year?', yes: 'Use the platform\'s templates', yesNote: 'No custom journeys needed yet' },
      { q: 'Does your email bounce or land in spam?', yes: 'Fix sending and list hygiene', yesNote: 'Authentication, clean-up, sunsetting' },
    ];
    const rowH = 140;
    const gap = 36;
    return { svg: decisionChain({ x: PAD, y: top, w: W - PAD * 2, items, rowH, gap, qW: 900 }), height: items.length * (rowH + gap) - gap };
  }
);

// 3. Process phases -------------------------------------------------------------
const process = compose(
  {
    kicker: 'Our process',
    title: 'Six phases from audit to live, each with a gate',
    subtitle: 'Segments, journeys, consent and the handoff to sales are agreed before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Contacts, consent, platforms, journeys, sending health, results.', foot: 'Gate: first journey agreed' },
      { title: 'Strategy & design', subtitle: 'Segments, journey maps, exits, scoring, handoff, measurement.', foot: 'Gate: marketing lead approves' },
      { title: 'Development', subtitle: 'Data sync, journeys and messages built in your accounts.', foot: 'Gate: works on test contacts' },
      { title: 'Testing', subtitle: 'Every branch, exit, suppression and frequency cap.', foot: 'Gate: team signs off' },
      { title: 'Deployment', subtitle: 'One journey at a time, with a holdout group where it counts.', foot: 'Gate: owner and alerts live' },
      { title: 'Monitoring', subtitle: 'Revenue against holdout, unsubscribes, complaints, handoffs.', foot: 'Ongoing: next journey' },
    ];
    const boxH = 290;
    const gapY = 70;
    return { svg: sequence({ x: PAD, y: top, w: W - PAD * 2, steps, perRow: 3, boxH, gapY }), height: 2 * boxH + gapY };
  }
);

// 4. Failure modes --------------------------------------------------------------
const failures = compose(
  {
    kicker: 'Failure modes',
    title: 'Three mistakes that make marketing automation backfire',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Journeys with no exit', 'People get offers for things they already bought, and unsubscribe.', 'Exits on purchase, reply or sales contact; frequency caps across journeys.'],
        ['Judging by opens and clicks', 'Privacy features inflate opens, and sales that would happen anyway get the credit.', 'Holdout groups, and revenue or pipeline as the measure.'],
        ['Sending every lead to sales', 'Reps ignore the leads, and marketing loses trust.', 'An agreed handoff definition, rep feedback, and rejects back into nurture.'],
      ],
      size: 26,
      headSize: 22,
      pad: 26,
    });
    return { svg: t.svg, height: t.height };
  }
);

// 5. Open Graph -----------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION', { size: 18 });
    const title = textBlock(70, 210, 'Marketing Automation Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Customer journeys on your own platform, built on consented data and measured on revenue, not opens.', 1000, { size: 28, fill: C.muted });
    const chips = ['HubSpot', 'Klaviyo', 'Mailchimp', 'ActiveCampaign', 'Brevo'];
    let cx = 70;
    let chipSvg = '';
    for (const c of chips) {
      const ch = pill(cx, 500, c, { size: 22, fill: C.secondary, color: C.ink });
      chipSvg += ch.svg;
      cx += ch.w + 14;
    }
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) +
      `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + sub.svg + chipSvg +
      `</svg>`
    );
  },
};

const ALT = {
  lifecycle: 'Marketing automation from first visit to repeat customer. Before the sale: a contact is captured from a form, sign-up or event with consent recorded; source, interests and fit are kept on one record; a nurture journey runs for each segment and stage; fit and intent are scored against an agreed bar; and the lead is handed to sales with context for a rep to accept. After the sale: an onboarding or first-order journey welcomes the customer; post-purchase, cross-sell and referral journeys grow the relationship; lapsed customers get re-engagement and win-back journeys; bounces and unengaged contacts are suppressed; and results are measured against holdout groups on revenue, not opens, reviewed by your team.',
  readiness: 'Five questions before automating marketing: if contacts are spread across tools with duplicates, set one source of contacts first; if you cannot show how each contact agreed to hear from you, record consent and source before building journeys; if marketing and sales disagree on a good lead, agree the handoff definition and what happens to rejected leads; if your list is small with only a few launches a year, use the platform\'s templates; and if your email bounces or lands in spam, fix authentication, list hygiene and sunsetting first.',
  process: 'Six phases of a marketing automation project with the gate after each: discovery (contacts, consent, platforms, journeys, sending health and results), strategy and design (segments, journey maps, exits, scoring, handoff and measurement approved by the marketing lead), development (data sync, journeys and messages built in your accounts), testing of every branch, exit, suppression and frequency cap (team signs off), deployment one journey at a time with a holdout group where it counts, and monitoring of revenue against holdout, unsubscribes, complaints and handoffs.',
  failures: 'Three common marketing automation mistakes: journeys with no exit, avoided with exits on purchase, reply or sales contact and frequency caps across journeys; judging by opens and clicks, avoided with holdout groups and revenue or pipeline as the measure; and sending every lead to sales, avoided with an agreed handoff definition, rep feedback and rejected leads returned to nurture.',
};

const H2 = {
  lifecycle: 'What Marketing Automation Covers: From First Visit to Repeat Customer',
  readiness: 'Is Your Marketing Ready to Automate? Five Questions',
  process: 'How We Build Marketing Automation: Six Phases, Each With a Gate',
  failures: 'Three Common Marketing Automation Mistakes and How to Avoid Them',
};

const page = {
  slug: 'solutions/marketing-automation',
  contentDir: 'content/seo-content/marketing-automation-seo',
  images: [
    { file: 'customer-lifecycle.webp', heading: H2.lifecycle, w: W, h: lifecycle.h, svg: lifecycle.svg, alt: ALT.lifecycle },
    { file: 'readiness-questions.webp', heading: H2.readiness, w: W, h: readiness.h, svg: readiness.svg, alt: ALT.readiness },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Marketing Automation Services by Clickmasters: customer journeys on your own platform, built on consented data and measured on revenue, not opens.' },
  ],
};

export default page;
