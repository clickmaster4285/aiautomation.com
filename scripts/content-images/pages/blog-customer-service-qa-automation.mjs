// scripts/content-images/pages/blog-customer-service-qa-automation.mjs
// Diagram for the customer service QA automation blog post (content/blog/<slug>.ts).
// 1280px canvas for the article column. Eight stages of the QA loop on the left, each tagged with who does it. On the
// right, the review triggers that send a scored conversation to a person, and the four owners a finding can go to.
// No statistics, vendor or company claims. Keep the `height` in the article file in sync (1920 * h / 1280).
import { C, frame, box, text, rect, pill, textBlock, numCircle, arrow, path, SERIF } from '../lib.mjs';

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
  system: ['System', C.paper],
  rules: ['Rules', C.paper],
  ai: ['AI', C.brandSoft],
  reviewer: ['Reviewer', C.okSoft],
  manager: ['Manager', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Customer service QA automation',
    title: 'Score every conversation. Let people check the doubtful ones.',
    subtitle: 'Findings go to whoever can fix the cause, then the next month shows whether it worked.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Capture closed conversations', 'Calls, chats, emails, bot sessions', 'system'],
      ['Transcribe and redact', 'Remove card data and other secrets', 'system'],
      ['Score against the scorecard', 'One version, with quoted evidence', 'ai'],
      ['Check confidence and risk', 'Critical items, low confidence', 'rules'],
      ['Review by a person', 'Confirm, override or uphold a dispute', 'reviewer'],
      ['Report the patterns', 'By team, topic, channel and criterion', 'system'],
      ['Assign each fix', 'Coaching, article, policy or process', 'manager'],
      ['Measure again', 'Same scorecard, next period', 'rules'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 88;
    const gap = 16;
    const tagW = 136;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 38, t, { size: 25, weight: 700 });
      svg += text(PAD + 84, y + 69, d, { size: 20, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 21, tagW, rowH - 42, { fill, stroke: fill === C.paper ? C.border : 'none', r: 24 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 19, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    // Review triggers (right, top), fed by row 4, feeding row 5.
    const tTop = rows[2].top + 10;
    const tH = 56;
    const triggers = ['Critical criterion failed', 'Low confidence', 'Agent disputes the score', 'Random calibration sample'];
    svg += text(EX, tTop - 16, 'Sent to a person when', { size: 22, weight: 700, fill: C.brand });
    let ty = tTop;
    triggers.forEach((k) => {
      svg += rect(EX, ty, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ty + tH / 2 + 7, k, { size: 19, weight: 700 });
      ty += tH + 8;
    });
    const gx = PAD + MW + 35;
    svg += arrow(PAD + MW + 4, rows[3].mid, EX - 6, rows[3].mid, { stroke: C.brand });
    const lastMid = ty - 8 - tH / 2;
    svg += path(`M ${EX - 4} ${lastMid} L ${gx} ${lastMid} L ${gx} ${rows[4].mid} L ${PAD + MW + 6} ${rows[4].mid}`, { stroke: C.brand });
    // Fix owners (right, bottom), fed by row 7.
    const oTop = rows[6].top - 60;
    const owners = ['Agent coaching', 'Help article or macro', 'Policy owner', 'Process or product team'];
    svg += text(EX, oTop - 16, 'Each fix has an owner', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    owners.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[6].mid, EX - 6, rows[6].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 200, 'AI scores. People calibrate. Owners fix causes.', 'AI scores against a written, versioned scorecard and quotes the conversation. People review what is critical or uncertain, agents can dispute, and findings fix causes, not only behavior.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 200;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Customer Service QA Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Score every support conversation, calibrate with people, and fix what the scores find.', 1060, { size: 27, fill: C.muted });
    const y = 450;
    const items = [
      ['Score', C.secondary],
      ['Calibrate', C.brandSoft],
      ['Improve', C.okSoft],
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
  'Customer service QA automation in eight stages: the system captures closed conversations from calls, chats, emails and bot sessions; the system transcribes and redacts them, removing card data and other secrets; AI scores each conversation against one version of the scorecard with quoted evidence; rules check confidence and risk, such as critical criteria and low confidence; a reviewer confirms, overrides or upholds a dispute; the system reports patterns by team, topic, channel and criterion; a manager assigns each fix to coaching, a help article, a policy or a process; and rules measure again with the same scorecard the next period. A scored conversation goes to a person when a critical criterion failed, confidence is low, the agent disputes the score, or it is part of a random calibration sample. Each fix has an owner: agent coaching, a help article or macro, the policy owner, or the process or product team. AI scores, people calibrate, and owners fix causes.';

const page = {
  slug: 'blog/customer-service-qa-automation',
  contentDir: 'content/seo-content/blog-customer-service-qa-automation-seo',
  images: [
    { file: 'lifecycle.webp', heading: 'The customer service QA loop, stage by stage', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Customer Service QA Automation, a Clickmasters guide: score, calibrate, improve.' },
  ],
};

export default page;
