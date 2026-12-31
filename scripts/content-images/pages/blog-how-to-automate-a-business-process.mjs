// scripts/content-images/pages/blog-how-to-automate-a-business-process.mjs
// Diagrams for /blog/how-to-automate-a-business-process (content/blog/how-to-automate-a-business-process.ts).
// 1280px canvas for the ~768px article column. Every box repeats the article's own words; no company claims, no statistics.
// The client onboarding example is illustrative and labelled as such.
// Keep the `height` values in the article file in sync (generate.mjs prints them).
import { C, frame, box, text, rect, pill, textBlock, arrow, path, numCircle, SERIF } from '../lib.mjs';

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

// 1. The nine steps ---------------------------------------------------------------------------
const STEPS = [
  ['Write it down', 'Three recent cases and two baseline numbers'],
  ['Outcome, owner, done', 'One sentence, one named owner, one written test'],
  ['Remove steps', 'Cut what only existed because the work was manual'],
  ['Rules and exceptions', 'If/then rules; every odd case has an owner'],
  ['Choose where it runs', 'Your own tools, a workflow platform, RPA or code'],
  ['Build in small pieces', 'Test each piece; look up before you create'],
  ['Test, then run in parallel', 'Past cases first, then alongside the old way'],
  ['Monitor after go-live', 'Run history checked; failures go to the owner'],
  ['Document and hand over', 'One-page run sheet; a second person can pause it'],
];
const steps = compose(
  {
    kicker: 'Nine steps',
    title: 'How to automate a business process',
    subtitle: 'Each step is a task you can finish and check. Change requests go back through the owner.',
  },
  (top) => {
    let svg = '';
    const per = 3;
    const gapX = 44;
    const gapY = 56;
    const bw = (IW - gapX * (per - 1)) / per;
    const bh = 260;
    STEPS.forEach(([t, s], i) => {
      const row = Math.floor(i / per);
      const col = row % 2 === 0 ? i % per : per - 1 - (i % per); // snake so arrows stay short
      const x = PAD + col * (bw + gapX);
      const y = top + row * (bh + gapY);
      const fill = i === 8 ? C.brandSoft : C.paper;
      svg += rect(x, y, bw, bh, { fill });
      svg += numCircle(x + 46, y + 46, i + 1, { r: 24 });
      const tb = textBlock(x + 28, y + 112, t, bw - 56, { size: 27, weight: 700 });
      svg += tb.svg;
      svg += textBlock(x + 28, y + 112 + tb.height + 8, s, bw - 56, { size: 21, fill: C.muted }).svg;
      if (i < STEPS.length - 1) {
        const nextRow = Math.floor((i + 1) / per);
        if (nextRow === row) {
          const dir = row % 2 === 0 ? 1 : -1;
          const x1 = dir === 1 ? x + bw + 6 : x - 6;
          const x2 = dir === 1 ? x + bw + gapX - 8 : x - gapX + 8;
          svg += arrow(x1, y + bh / 2, x2, y + bh / 2);
        } else {
          svg += arrow(x + bw / 2, y + bh + 6, x + bw / 2, y + bh + gapY - 8);
        }
      }
    });
    const rows = Math.ceil(STEPS.length / per);
    let y = top + rows * (bh + gapY) - gapY + 40;
    svg += rect(PAD, y, IW, 90, { fill: C.secondary, stroke: C.secondary });
    svg += text(PAD + 28, y + 56, 'After go-live: a change request goes to the owner, then back to step 4.', { size: 24, weight: 700, fill: C.ink });
    y += 90;
    return { svg, height: y - top };
  }
);

// 2. Before and after -------------------------------------------------------------------------
const BEFORE = [
  'Letter signed in the e-signature tool',
  'Partner emails the office manager',
  'Client typed into the CRM, then the billing tool',
  'Folder created by hand',
  'Checklist emailed; missing documents chased by hand',
  'Kickoff call booked by email',
  'Staff member told in chat',
];
const AFTER = [
  'Signature starts the run',
  'Look up the client; create one record, synced to billing',
  'Folder created with the standard name',
  'Checklist by service type, with timed reminders',
  'Booking link sent when the checklist is complete',
  'Assigned staff member notified',
  'Run logged; exceptions go to the owner’s queue',
];
const beforeAfter = compose(
  {
    kicker: 'Illustrative example, not a client case',
    title: 'Client onboarding, before and after',
    subtitle: 'A 12-person firm signs a new client. Same outcome, fewer hand-offs, one owner for the odd cases.',
  },
  (top) => {
    let svg = '';
    const gapX = 40;
    const colW = (IW - gapX) / 2;
    const xL = PAD;
    const xR = PAD + colW + gapX;
    svg += pill(xL, top, 'TODAY', { size: 20, fill: C.secondary, color: C.ink }).svg;
    svg += pill(xR, top, 'AFTER', { size: 20 }).svg;
    const y0 = top + 70;
    const bh = 124;
    const gap = 34;
    BEFORE.forEach((t, i) => {
      const y = y0 + i * (bh + gap);
      svg += box(xL, y, colW, bh, t, '', { titleSize: 23, fill: C.secondary, stroke: C.secondary });
      if (i < BEFORE.length - 1) svg += arrow(xL + colW / 2, y + bh + 4, xL + colW / 2, y + bh + gap - 6);
    });
    AFTER.forEach((t, i) => {
      const y = y0 + i * (bh + gap);
      svg += box(xR, y, colW, bh, t, '', { titleSize: 23, fill: C.brandSoft, stroke: C.brandSoft });
      if (i < AFTER.length - 1) svg += arrow(xR + colW / 2, y + bh + 4, xR + colW / 2, y + bh + gap - 6);
    });
    const height = 70 + BEFORE.length * (bh + gap) - gap;
    return { svg, height };
  }
);

// 3. What happens to each run -----------------------------------------------------------------
const routing = compose(
  {
    kicker: 'After go-live',
    title: 'What happens to each run',
    subtitle: 'Every run ends in one of three places. Only one of them should ever surprise the owner.',
  },
  (top) => {
    let svg = '';
    const startW = 420;
    const sx = PAD + (IW - startW) / 2;
    svg += box(sx, top, startW, 100, 'A run starts', '', { titleSize: 28, center: true });
    const gapX = 40;
    const colW = (IW - gapX * 2) / 3;
    const y1 = top + 100 + 90;
    const cols = [
      { t: 'Success', s: 'Written to the log', fill: C.okSoft },
      { t: 'Known exception', s: 'Sent to the owner’s queue with a due time', fill: C.secondary },
      { t: 'Failure', s: 'The platform raises an alert to the owner', fill: C.brandSoft },
    ];
    cols.forEach((c, i) => {
      const x = PAD + i * (colW + gapX);
      svg += path(`M ${PAD + IW / 2} ${top + 104} L ${PAD + IW / 2} ${top + 140} L ${x + colW / 2} ${top + 140} L ${x + colW / 2} ${y1 - 8}`);
      svg += box(x, y1, colW, 170, c.t, c.s, { titleSize: 27, subSize: 21, fill: c.fill, stroke: c.fill });
    });
    const fx = PAD + 2 * (colW + gapX);
    let y = y1 + 170;
    const follow = [
      ['Owner fixes the cause', 'A changed field, an expired login, a new case type'],
      ['Re-run it safely', 'Each step looks up before it creates, so nothing is duplicated'],
    ];
    follow.forEach(([t, s]) => {
      svg += arrow(fx + colW / 2, y + 6, fx + colW / 2, y + 44);
      y += 52;
      svg += box(fx, y, colW, 230, t, s, { titleSize: 25, subSize: 21 });
      y += 230;
    });
    const ex = PAD + colW + gapX;
    svg += arrow(ex + colW / 2, y1 + 176, ex + colW / 2, y1 + 214);
    svg += box(ex, y1 + 222, colW, 230, 'Owner decides', 'Handled by the deadline, then the case continues', { titleSize: 25, subSize: 21 });
    return { svg, height: y - top };
  }
);

// Open Graph ---------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'How to Automate a Business Process', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'One process carried through nine steps, from notes to a tested, monitored, owned automation.', 1060, { size: 28, fill: C.muted });
    const y = 465;
    const labels = ['Write it down', 'Rules and exceptions', 'Test in parallel', 'Monitor and hand over'];
    const bw = 240;
    const gap = (1060 - bw * 4) / 3;
    let boxes = '';
    labels.forEach((l, i) => {
      const x = 70 + i * (bw + gap);
      boxes += box(x, y, bw, 120, l, '', { titleSize: 22, fill: i === 3 ? C.brandSoft : C.secondary, stroke: i === 3 ? C.brandSoft : C.secondary });
      if (i < 3) boxes += `<line x1="${x + bw + 6}" y1="${y + 60}" x2="${x + bw + gap - 6}" y2="${y + 60}" stroke="${C.muted}" stroke-width="3"/>`;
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

const H2 = {
  steps: 'How to automate a business process: the short answer',
  beforeAfter: 'Step 3: Remove steps before you automate them',
  routing: 'Step 8: Monitor it after go-live',
};

const page = {
  slug: 'blog/how-to-automate-a-business-process',
  contentDir: 'content/seo-content/blog-how-to-automate-business-processes-seo',
  images: [
    { file: 'steps.webp', heading: H2.steps, w: W, h: steps.h, svg: steps.svg,
      alt: 'The nine steps to automate a business process: 1 write down how it runs today; 2 outcome, owner and done; 3 remove steps; 4 rules and exceptions; 5 choose where it runs; 6 build in small pieces; 7 test with real cases and run in parallel; 8 monitor after go-live; 9 document and hand over. Change requests go back to the owner and re-enter at step 4.' },
    { file: 'before-after.webp', heading: H2.beforeAfter, w: W, h: beforeAfter.h, svg: beforeAfter.svg,
      alt: 'Illustrative example, before and after: today a signed letter leads to a partner email, the office manager typing the client into the CRM and the billing tool, a folder made by hand, a checklist email, chasing by hand, a kickoff booked by email and a chat message to staff. After: the signature starts the run, one client record is created and synced to billing, the folder is created, the checklist is sent with timed reminders, a booking link is sent, staff are notified and the run is logged; exceptions go to the owner’s queue.' },
    { file: 'routing.webp', heading: H2.routing, w: W, h: routing.h, svg: routing.svg,
      alt: 'What happens to each run: a success is written to the log; a known exception goes to the owner’s queue with a due time; a failure raises a platform alert to the owner, who fixes the cause and re-runs it safely because every step looks up before it creates.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'How to Automate a Business Process, a Clickmasters guide: one process carried through nine steps, from writing it down and setting rules and exceptions to testing in parallel, monitoring and handing over.' },
  ],
};

export default page;
