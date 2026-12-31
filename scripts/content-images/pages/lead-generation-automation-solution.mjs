// scripts/content-images/pages/lead-generation-automation-solution.mjs
// Diagrams for /solutions/lead-generation-automation (content/Solutions/lead-generation-automation.ts).
// The service page /services/ai-lead-generation has its own script (ai-lead-generation.mjs); do not merge them.
// Every diagram shows content from the page itself; no company claims beyond the published process.
// Heights are computed from content; keep the `fig(..., height)` values in the page file in sync.
import { C, frame, box, sequence, table, text, rect, arrow, pill, textBlock, SERIF } from '../lib.mjs';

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

// 1. The lead pipeline ---------------------------------------------------------------
const LANES = [
  {
    label: 'FROM SOURCE TO RECORD',
    steps: [
      ['Capture', 'Form, ad, call or event, the moment it arrives.'],
      ['Match', 'Against existing contacts and companies.'],
      ['Record', 'Stored with its source and consent.'],
      ['Enrich', 'Details the form did not ask for.'],
      ['Score', 'Fit against who you sell to.'],
    ],
    person: -1,
  },
  {
    label: 'FROM RECORD TO RESULT',
    steps: [
      ['Route', 'To an owner by your rules, with a fallback.'],
      ['Contact', 'The owner is alerted and reaches out.'],
      ['Follow up', 'Tasks continue until there is an answer.'],
      ['Outcome', 'Won, lost or not a fit, with a reason.'],
      ['Report back', 'Result sent to the ad platform or channel.'],
    ],
    person: 1,
  },
];
const pipeline = compose(
  {
    kicker: 'Lead generation automation',
    title: 'From source to sales outcome in ten steps',
    subtitle: 'Automation handles the hand-offs between source, record and owner. A person still makes the contact.',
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
    svg += text(W / 2, ly + 48, 'Built inside your own CRM and accounts', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'HubSpot, Salesforce, Pipedrive or Zoho, joined to forms, ads and phones directly or through Zapier, Make or n8n.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Leak checks ----------------------------------------------------------------------
const LEAK_ROWS = [
  ['Arrival', 'Leads a source sent are missing from the CRM', 'A direct connection for each source'],
  ['Duplicates', 'New leads already exist as contacts or customers', 'Matching on email, phone and domain'],
  ['Ownership', 'No owner, or an owner who is away or gone', 'Routing rules with a fallback owner'],
  ['First contact', 'Long gaps at night, weekends or busy weeks', 'Instant alerts and an out-of-hours reply'],
  ['Follow-up', 'One attempt and nothing after it', 'Follow-up tasks until there is an answer'],
  ['Outcome', 'Results not recorded or sent back', 'Required outcome fields and uploads'],
];
const leaks = compose(
  {
    kicker: 'Finding the leaks',
    title: 'Six checks before you automate anything',
    subtitle: 'Run them on the last few months of leads. Fix the biggest leak with the simplest fix first.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [380, 690, 690],
      columns: ['Check', 'How to spot the leak', 'Usual fix'],
      rows: LEAK_ROWS,
      size: 26,
      headSize: 22,
      pad: 26,
    });
    return { svg: t.svg, height: t.height };
  }
);

// 3. Process phases -------------------------------------------------------------
const process = compose(
  {
    kicker: 'Our process',
    title: 'Six phases from leak check to live pipeline',
    subtitle: 'The lead record, matching, routing and consent fields are approved before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Six leak checks on recent leads; every source, owner and system.', foot: 'Gate: first leak agreed' },
      { title: 'Strategy & design', subtitle: 'Lead record, matching, routing, consent and outcome fields.', foot: 'Gate: sales lead approves' },
      { title: 'Development', subtitle: 'Sources, matching, enrichment, routing, alerts and uploads.', foot: 'Gate: test leads flow' },
      { title: 'Testing', subtitle: 'Real past leads and edge cases through every route.', foot: 'Gate: team signs off' },
      { title: 'Deployment', subtitle: 'Alongside the old route briefly, then switched over.', foot: 'Gate: owner and alerts live' },
      { title: 'Monitoring', subtitle: 'Arrival gaps, duplicates, first contact and outcomes.', foot: 'Ongoing: next source or leak' },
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
    title: 'Three mistakes that lose leads after automation',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['No matching rules', 'Every lead becomes a new record and two people call the same person.', 'Match on email, phone and company domain before creating anything.'],
        ['Routing to people who are not there', 'Leads sit with someone on leave, at capacity or gone.', 'Check availability, set a fallback owner and alert if a lead is not picked up.'],
        ['Reporting form fills to ad platforms', 'Ads find people who fill in forms but never buy.', 'Send qualified leads and customers back as conversions, with the click ID.'],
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
    const title = textBlock(70, 210, 'Lead Generation Automation: Real Examples', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Every lead from its source to the right owner, and the result sent back to your ad platforms.', 1000, { size: 28, fill: C.muted });
    const chips = ['Capture', 'Match', 'Enrich', 'Route', 'Report back'];
    let cx = 70;
    let chipSvg = '';
    for (const c of chips) {
      const ch = pill(cx, 520, c, { size: 22, fill: C.secondary, color: C.ink });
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
  pipeline: 'The lead pipeline in two halves. From source to record: the lead is captured from a form, ad, call or event the moment it arrives; matched against existing contacts and companies; stored with its source and consent; enriched with the details the form did not ask for; and scored on fit. From record to result: it is routed to an owner by your rules; the owner makes contact, which stays with a person; follow-up tasks continue until there is an answer; the outcome is logged; and the result is reported back to the ad platform or channel that produced the lead. Everything runs inside your own CRM and accounts.',
  leaks: 'Six checks for finding where leads leak, with how to spot each and the usual fix. Arrival: the leads a source sent do not match the leads in the CRM; fix with a direct connection for each source. Duplicates: new leads already exist as contacts or customers; fix with matching rules on email, phone and company domain. Ownership: leads have no owner or an owner who is away; fix with routing rules and a fallback owner. First contact: long gaps at night, at weekends or in busy weeks; fix with instant alerts and an out-of-hours reply. Follow-up: one attempt and nothing after; fix with follow-up tasks until there is an answer. Outcome: results are not recorded or sent back; fix with required outcome fields and conversion uploads.',
  process: 'Six phases of a lead generation automation project with the gate after each: discovery runs the six leak checks on recent leads and lists every source, owner and system; strategy and design set the lead record, matching, routing with fallbacks, consent fields and outcome reporting, approved by the sales lead; development connects each source and builds matching, enrichment, routing, alerts and conversion uploads in your accounts; testing sends real past leads and edge cases through every route until the team signs off; deployment runs alongside the old route briefly so every lead can be checked; and monitoring tracks arrival gaps, duplicates, unowned leads, first-contact time and outcomes by source.',
  failures: 'Three mistakes that make lead generation automation lose leads: no matching rules, so every lead becomes a new record and two people may call the same person, avoided by matching on email, phone and company domain before creating anything; routing to people who are not there, so leads sit with someone on leave or gone, avoided by checking availability, setting a fallback owner and alerting when a lead is not picked up; and reporting form fills to ad platforms, so ads find people who never buy, avoided by sending qualified leads and customers back as conversions with the click ID.',
};

const H2 = {
  pipeline: 'The Lead Pipeline: From Source to Sales Outcome in Ten Steps',
  leaks: 'Where Leads Leak: Six Checks Before You Automate Anything',
  process: 'From Leak Check to Live Pipeline: Six Phases, Each With a Gate',
  failures: 'Where Lead Generation Automation Goes Wrong: Three Mistakes to Avoid',
};

const page = {
  slug: 'solutions/lead-generation-automation',
  contentDir: 'content/seo-content/lead-generation-automation-solution-seo',
  images: [
    { file: 'lead-pipeline.webp', heading: H2.pipeline, w: W, h: pipeline.h, svg: pipeline.svg, alt: ALT.pipeline },
    { file: 'leak-checks.webp', heading: H2.leaks, w: W, h: leaks.h, svg: leaks.svg, alt: ALT.leaks },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Lead Generation Automation by Clickmasters: real examples of taking every lead from its source to the right owner and sending the result back to your ad platforms.' },
  ],
};

export default page;
