// scripts/content-images/pages/blog-shared-inbox-automation.mjs
// Diagrams for /blog/shared-inbox-automation (content/blog/shared-inbox-automation.ts).
// 1280px canvas for the article column. No statistics, no thresholds, no vendor names, no customer data, no company
// claims. Keep the `height` values in the article file in sync (1920 * h / 1280; generate.mjs prints the files).
import { C, frame, box, text, rect, pill, textBlock, numCircle, arrow, SERIF } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

function compose(head, body) {
  const { top } = frame({ w: W, ...head, h: 1000 });
  const b = body(top);
  const h = Math.ceil(top + b.height + 130);
  const f = frame({ w: W, ...head, h });
  return { h, svg: () => f.svg(b.svg) };
}

const WHO = {
  rules: ['Rules', C.secondary],
  ai: ['AI', C.brandSoft],
  person: ['Person', C.okSoft],
  system: ['System', C.paper],
};

// 1. The workflow, step by step ---------------------------------------------------------------------------------
const workflow = compose(
  {
    kicker: 'Shared inbox automation',
    title: 'From email to owned, tracked work.',
    subtitle: 'Rules filter and route, AI reads and drafts, people own and approve.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Receive', 'Store the message ID and thread ID first', 'system'],
      ['Filter', 'Drop notifications, bounces and bulk mail', 'rules'],
      ['Classify', 'Pick one request type from your fixed list', 'ai'],
      ['Extract', 'References, dates, amounts, requested action', 'ai'],
      ['Validate', 'Check values against the system of record', 'rules'],
      ['Route', 'The routing table picks the team', 'rules'],
      ['Assign', 'A named owner accepts it, with a backup', 'person'],
      ['Record', 'Create or update one record, linked to the email', 'system'],
      ['Track', 'Status, due time and next action', 'system'],
      ['Escalate', 'Unowned or overdue items move up', 'rules'],
      ['Resolve', 'Owner records the outcome; email kept as evidence', 'person'],
    ];
    const rowH = 92;
    const gap = 18;
    const tagW = 150;
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, IW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 40, t, { size: 25, weight: 700 });
      svg += text(PAD + 84, y + 72, d, { size: 20, fill: C.muted });
      svg += rect(PAD + IW - tagW - 20, y + 22, tagW, rowH - 44, { fill, stroke: who === 'system' ? C.border : 'none', r: 24 });
      svg += text(PAD + IW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 20, weight: 700, anchor: 'middle' });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    y += 40;
    svg += box(PAD, y, IW, 170, 'Routed is not owned.', 'An email in a team queue still needs one person to accept it before the workflow counts it as handled.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

// 2. Exception paths --------------------------------------------------------------------------------------------
const exceptions = compose(
  {
    kicker: 'Exception paths',
    title: 'Every exception has a destination.',
    subtitle: 'Nothing is dropped silently. Anything uncertain reaches a person.',
  },
  (top) => {
    let svg = '';
    const rows = [
      ['Unknown sender', 'Record without account links; a person verifies', C.okSoft],
      ['Missing order number', 'Owner approves a request to the sender; status "waiting on sender"', C.okSoft],
      ['Unreadable attachment', 'Flag and ask for a new copy; never guess', C.secondary],
      ['Mixed request types', 'Split into two records, or a person decides', C.okSoft],
      ['Low confidence', 'Unassigned queue, with the model’s reason', C.okSoft],
      ['Duplicate delivery', 'Match the message ID; update the record', C.secondary],
      ['Integration failure', 'Retry, then alert a named person', C.brandSoft],
      ['No available owner', 'Backup owner, then the queue lead', C.brandSoft],
      ['Sensitive content', 'Payments, bank details, legal: a person', C.okSoft],
      ['Urgent', 'Rules flag it for an instant alert', C.brandSoft],
    ];
    const rowH = 96;
    const gap = 16;
    const leftW = 400;
    const g = 40;
    const rightW = IW - leftW - g;
    let y = top + 10;
    rows.forEach(([t, d, fill]) => {
      svg += rect(PAD, y, leftW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += text(PAD + 26, y + rowH / 2 + 9, t, { size: 24, weight: 700 });
      svg += arrow(PAD + leftW + 4, y + rowH / 2, PAD + leftW + g - 4, y + rowH / 2);
      svg += rect(PAD + leftW + g, y, rightW, rowH, { fill, stroke: 'none', r: 14 });
      svg += textBlock(PAD + leftW + g + 26, y + rowH / 2 + 8, d, rightW - 52, { size: 21 }).svg;
      y += rowH + gap;
    });
    y += 24;
    svg += box(PAD, y, IW, 170, 'Green rows always reach a person.', 'Grey rows resolve by rule. Red rows alert a named owner when automation cannot continue.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Shared Inbox Automation', 1060, { size: 62, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Turn info@ and orders@ email into work with a named owner, a status and a due time, and keep the email as evidence.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Classify', C.secondary],
      ['Assign', C.brandSoft],
      ['Track', C.okSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 110, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
    });
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) +
      `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + sub.svg + boxes +
      `</svg>`
    );
  },
};

const WORKFLOW_ALT =
  'The shared inbox automation workflow: receive the email and store its message ID; filter notifications and spam with rules; classify the request type with AI against a fixed list; extract the key details; validate them against business systems; route to a team; assign a named owner; create or update one work record linked to the original email; track status and due time; escalate when overdue or unowned; resolve and record the outcome, keeping the email as evidence.';
const EXCEPTIONS_ALT =
  'Exception paths for shared inbox automation: unknown sender, missing order number, unreadable attachment, mixed request types, low classification confidence, duplicate delivery, integration failure, no available owner, sensitive content, and urgent messages each have a defined outcome, such as asking the sender, sending to a person, updating the existing record, retrying then alerting, or escalating to a backup owner.';

const page = {
  slug: 'blog/shared-inbox-automation',
  contentDir: 'content/seo-content/blog-shared-inbox-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The shared inbox automation workflow, step by step', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'exceptions.webp', heading: 'Exception paths', w: W, h: exceptions.h, svg: exceptions.svg, alt: EXCEPTIONS_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Shared Inbox Automation, a Clickmasters guide: classify, assign, track.' },
  ],
};

export default page;
