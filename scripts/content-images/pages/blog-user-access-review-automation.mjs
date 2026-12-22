// scripts/content-images/pages/blog-user-access-review-automation.mjs
// Diagram for the user access review automation post (content/blog/user-access-review-automation.ts).
// 1280px canvas for the article column. Nine review stages on the left, each tagged with who does it. On the right,
// the conditions before a decision is accepted and the cases that stop for a person. Footer: decided is not done.
// No statistics, vendor or company claims. Keep the `height` in the article file in sync (1920 * h / 1280).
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
  integration: ['Integration', C.paper],
  ai: ['OCR and AI', C.brandSoft],
  rulesai: ['AI + rules', C.brandSoft],
  rules: ['Rules', C.paper],
  person: ['Person', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'User access review automation',
    title: 'Collect, match, decide, then verify',
    subtitle: 'Rules prepare every item. People who know the access decide. Systems confirm the change.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Define scope', 'Apps, account types, risk tiers', 'rules'],
      ['Collect access', 'HR, identity provider, each app', 'integration'],
      ['Match accounts', 'Employee ID or named owner', 'rules'],
      ['Flag risks', 'Unused, admin, outside role', 'rulesai'],
      ['Assign reviewers', 'Manager, app owner, security', 'rules'],
      ['Decide', 'Keep, remove, reduce, escalate', 'person'],
      ['Make the change', 'API, IT task or RPA', 'integration'],
      ['Verify', 'Re-read, other groups, failures', 'rules'],
      ['Keep evidence', 'Scope, decision, change, result', 'integration'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 88;
    const gap = 16;
    const tagW = 170;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 38, t, { size: 25, weight: 700 });
      svg += text(PAD + 84, y + 69, d, { size: 18, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 21, tagW, rowH - 42, { fill, stroke: fill === C.paper ? C.border : 'none', r: 24 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 17, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    const tH = 56;
    const kTop = rows[0].top + 40;
    const kept = ['Authenticated reviewer', 'No conflict of interest', 'Actual permissions shown', 'Reason for exceptions'];
    svg += text(EX, kTop - 16, 'Before a decision counts', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    kept.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[4].top + 40;
    const stops = ['Account with no owner', 'Uncertain identity match', 'Privileged access', 'Failed or partial change'];
    svg += text(EX, oTop - 16, 'Stops for a person', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    stops.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[5].mid, EX - 6, rows[5].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'Decided is not done.', 'A removal decision becomes a change request. The item closes only when a fresh read of the target system shows the access gone, including through other groups.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'User Access Review Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Collect access from every app, match it to people, route decisions, then verify each change.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Collect', C.secondary],
      ['Decide', C.brandSoft],
      ['Verify', C.okSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 100, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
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
  'Access review workflow in nine stages: rules define the scope by application, account type and risk tier; integration collects accounts, roles, groups and last activity from the HR system, identity provider and each application; rules match each account to an employee ID or a named owner; rules and AI flag risk indicators such as inactivity, privileged roles and access outside the current role; rules assign each item to the manager, application owner or privileged-access reviewer; a person keeps, removes, reduces or escalates each item, with reminders and escalation instead of silent approval; integration sends approved changes to the target system or opens an IT task; rules re-read the system to verify the change, including access through other groups; and the record keeps scope, data, reviewer, decision, change and verification result. Before a decision is accepted: an authenticated reviewer with no conflict, the actual permissions shown, a reason for exceptions, and no open item past its deadline. Stops for a person: an account with no owner, an uncertain identity match, privileged access, and a failed or partial change. Decided is not done.';

const page = {
  slug: 'blog/user-access-review-automation',
  contentDir: 'content/seo-content/blog-user-access-review-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'User access review workflow from scope to verified change', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'User Access Review Automation, a Clickmasters guide: collect, decide, verify.' },
  ],
};

export default page;
