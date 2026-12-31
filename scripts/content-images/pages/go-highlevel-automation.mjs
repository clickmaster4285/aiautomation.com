// scripts/content-images/pages/go-highlevel-automation.mjs
// Diagrams for /platforms/gohighlevel-automation-services (content/Platforms/go-highlevel-automation-service.ts).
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

// 1. Anatomy of a well-run HighLevel account --------------------------------------------
const LANES = [
  {
    label: 'THE WORKFLOW',
    steps: [
      ['Trigger', 'Form, booking or inbound message.', ''],
      ['Filter', 'Which contacts enter, and re-entry.', ''],
      ['Act', 'Message, wait, move opportunity.', ''],
      ['Code & webhooks', 'Reach other systems.', 'PREMIUM'],
      ['Time window', 'Messages held outside set hours.', ''],
    ],
  },
  {
    label: 'AROUND THE WORKFLOWS',
    steps: [
      ['Pipeline rules', 'Each stage has an entry rule.', ''],
      ['Registered & consented', 'A2P numbers, consent recorded.', ''],
      ['Owner', 'A named owner per workflow.', ''],
      ['Logs checked', 'Errors and failures reach a person.', ''],
      ['Master snapshot', 'Versioned changes for agencies.', ''],
    ],
  },
];
const anatomy = compose(
  {
    kicker: 'GoHighLevel automation',
    title: 'What goes into a well-run HighLevel account',
    subtitle: 'Workflows are only half of it. Pipeline rules, registered numbers and owners keep them working.',
  },
  (top) => {
    const n = 5;
    const gap = 40;
    const colW = (W - PAD * 2 - gap * (n - 1)) / n;
    const bh = 240;
    const labelH = 56;
    const laneGap = 50;
    let svg = '';
    LANES.forEach((lane, li) => {
      const y0 = top + li * (labelH + bh + laneGap);
      svg += pill(PAD, y0, lane.label, { size: 20 }).svg;
      lane.steps.forEach(([t, d, tag], i) => {
        const x = PAD + i * (colW + gap);
        const y = y0 + labelH;
        const hl = Boolean(tag);
        svg += box(x, y, colW, bh, t, d, { titleSize: 30, subSize: 24, fill: hl ? C.brandSoft : C.paper });
        if (tag) {
          const tagOpts = { size: 16, fill: C.brand, color: C.paper };
          const tw = pill(0, 0, tag, tagOpts).w;
          svg += pill(x + colW - 20 - tw, y + bh - 20 - 38, tag, tagOpts).svg;
        }
        if (li === 0 && i < n - 1) svg += arrow(x + colW + 4, y + bh / 2, x + colW + gap - 4, y + bh / 2);
      });
    });
    const ly = top + 2 * (labelH + bh) + laneGap + 40;
    const lh = 110;
    svg += rect(PAD, ly, W - PAD * 2, lh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ly + 48, 'Built in your HighLevel account, within your plan', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Usage estimated before launch, and workflows switched off before anything is deleted.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Messaging checks ------------------------------------------------------------
const messaging = compose(
  {
    kicker: 'Messaging rules',
    title: 'Six checks before a GHL workflow sends a text',
    subtitle: 'Registration lets messages through. Consent, opt-outs and send hours decide what you may send.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [420, 670, 670],
      columns: ['Check', 'What we set up', 'What goes wrong without it'],
      rows: [
        ['Registration', 'US local numbers on an approved A2P brand and campaign', 'Carriers filter or block the texts'],
        ['Consent', 'Wording and source recorded on each contact', 'Texts to people who never agreed'],
        ['Opt-outs', 'STOP sets Do Not Disturb; no workflow works around it', 'Messages after someone opted out'],
        ['Send hours', 'A time window in each contact\'s time zone', 'Texts arriving late at night'],
        ['Content', 'Messages match the registered campaign and name the business', 'Filtering and failed campaign reviews'],
        ['Other channels', 'Own opt-in and set-up for WhatsApp and email', 'Rules from one channel assumed for another'],
      ],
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
    title: 'Six phases from audit to live workflows, each with a gate',
    subtitle: 'Pipeline rules, messages, consent, send hours and usage are agreed before anything is built.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery & audit', subtitle: 'Account, plan, numbers, snapshots and workflows.', foot: 'Gate: scope agreed' },
      { title: 'Design', subtitle: 'Pipeline rules, messages, consent, usage estimate.', foot: 'Gate: you approve the design' },
      { title: 'Build', subtitle: 'Workflows, calendars and integrations in your account.', foot: 'Gate: runs on test contacts' },
      { title: 'Testing', subtitle: 'Real cases, opt-outs, time zones and failures.', foot: 'Gate: your team signs off' },
      { title: 'Launch', subtitle: 'One flow or sub-account first; old ones off, not deleted.', foot: 'Gate: named owner' },
      { title: 'Monitoring', subtitle: 'Execution logs, delivery failures and wallet use.', foot: 'Ongoing: next process' },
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
    title: 'Three GoHighLevel mistakes that cost leads and money',
    subtitle: 'What happens, and the habit that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Snapshots with no master account', 'Duplicates and local edits pile up. Client accounts drift apart.', 'One master per offer, a change log and a test sub-account.'],
        ['Texting before registration and consent', 'Carriers filter messages. Opt-outs are mishandled.', 'A2P registration, recorded consent, DND respected.'],
        ['Launching without a usage estimate', 'Premium actions, AI and messages drain the wallet.', 'Estimate per workflow; set rebilling and low-balance alerts.'],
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
    const title = textBlock(70, 210, 'GoHighLevel Automation Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'GHL workflows, snapshots, pipelines and compliant texting, audited, fixed and built in your account.', 1000, { size: 28, fill: C.muted });
    const chips = ['Workflows', 'Snapshots', 'A2P 10DLC', 'Usage'];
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
  anatomy: 'Anatomy of a well-run HighLevel account. The workflow: a trigger such as a form, booking or inbound message starts it; filters decide which contacts enter; actions send messages, wait, and move opportunities; premium actions such as custom code and webhooks reach other systems and are billed per run; and a time window holds messages outside allowed hours. Around the workflows: each pipeline stage has an agreed entry rule; US numbers are registered and consent is recorded; each workflow has a named owner; errors are checked in the execution logs; and agencies keep one master snapshot with versioned changes.',
  messaging: 'Six checks before a HighLevel account sends its first automated text: the US local number is registered for A2P 10DLC with an approved brand and campaign; consent is captured with the wording and source recorded on the contact; STOP replies put the contact on Do Not Disturb and no workflow works around it; a time window holds messages outside allowed hours in the contact\'s time zone; message content matches the registered campaign and identifies the business; and other channels such as WhatsApp and email have their own opt-in and sending set-up.',
  process: 'Six phases of a GoHighLevel automation project with the gate after each: discovery and audit review the account, plan, numbers, snapshots and existing workflows (gate: scope agreed); design sets pipeline rules, messages, consent, send hours and usage estimates (gate: you approve the design); build creates workflows, calendars and integrations in your account (gate: runs on test contacts); testing covers real cases, opt-outs, time zones and failures (gate: your team signs off); launch switches flows on one at a time, or one sub-account first for agencies, with old workflows turned off but kept (gate: named owner); and monitoring checks execution logs, delivery failures and wallet use.',
  failures: 'Three common GoHighLevel mistakes: loading snapshots without a master account, so duplicates and local edits pile up and every client account drifts, avoided by keeping one master per offer, a change log and a test sub-account; texting before numbers are registered and consent is recorded, so carriers filter messages and opt-outs are mishandled, avoided by completing A2P registration, capturing consent and respecting DND; and launching without estimating usage, so premium actions, AI and messaging drain the wallet and rebilling does not cover it, avoided by estimating usage per workflow and setting rebilling and low-balance alerts before launch.',
};

const H2 = {
  anatomy: 'What a GHL Consultant Does That a Bought Snapshot Does Not',
  messaging: 'Texts That Deliver: A2P 10DLC, Consent, Opt-Outs and Send Hours',
  process: 'How We Build GoHighLevel Automation: Six Phases, Each With a Gate',
  failures: 'Three GoHighLevel Mistakes That Cost Leads and Money',
};

const page = {
  slug: 'platforms/gohighlevel-automation-services',
  contentDir: 'content/seo-content/go-highlevel-automation-seo',
  images: [
    { file: 'account-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'messaging-checks.webp', heading: H2.messaging, w: W, h: messaging.h, svg: messaging.svg, alt: ALT.messaging },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'GoHighLevel Automation Services by Clickmasters: GHL workflows, snapshots, pipelines and compliant texting, audited, fixed and built in your account.' },
  ],
};

export default page;
