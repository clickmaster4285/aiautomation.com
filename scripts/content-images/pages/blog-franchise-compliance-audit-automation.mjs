// scripts/content-images/pages/blog-franchise-compliance-audit-automation.mjs
// Diagrams for the franchise compliance audit automation post
// (content/blog/franchise-compliance-audit-automation.ts). 1280px canvas for the article column.
// 1. workflow: eleven stages on the left, each tagged with who does it; on the right, what a closed finding needs
//    and the roles kept apart. Footer: a submitted photo is not a verified fix.
// 2. closure: one finding's path from recorded to verified closed, with the rejection loop and the repeat link.
// No statistics, vendor or company claims. Keep the `height` values in the article file in sync (1920 * h / 1280).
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
  hq: ['Headquarters', C.secondary],
  rules: ['Rules', C.paper],
  auditor: ['Auditor', C.okSoft],
  ai: ['AI + rules', C.brandSoft],
  owner: ['Location owner', C.okSoft],
  verifier: ['Verifier', C.okSoft],
  reports: ['Reporting', C.paper],
};

const workflow = compose(
  {
    kicker: 'Franchise compliance audit automation',
    title: 'From brand standard to verified fix',
    subtitle: 'The workflow schedules, routes, reminds and reports. People inspect, fix, verify and decide.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Define versioned standards', 'ID, scope, owner, effective date', 'hq'],
      ['Build audit templates', 'Questions, evidence, scoring, N/A', 'hq'],
      ['Schedule audits', 'By location, type and audit policy', 'rules'],
      ['Collect responses and evidence', 'Photos, notes, template version', 'auditor'],
      ['Validate and record findings', 'Complete, linked to a standard', 'ai'],
      ['Create corrective actions', 'Owner, due date, evidence needed', 'rules'],
      ['Track progress and escalate', 'Reminders by policy, not noise', 'rules'],
      ['Submit corrective evidence', 'What was done, with proof', 'owner'],
      ['Verify closure', 'Accept, reject or reinspect', 'verifier'],
      ['Track repeat findings', 'Same standard, same location', 'reports'],
      ['Report and improve', 'Location to HQ; training, standards', 'hq'],
    ];
    const MW = 660;
    const EX = PAD + MW + 70;
    const EW = PAD + IW - EX;
    const rowH = 88;
    const gap = 16;
    const tagW = 190;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 42, y + rowH / 2, i + 1, { r: 22 });
      svg += text(PAD + 84, y + 38, t, { size: 24, weight: 700 });
      svg += text(PAD + 84, y + 69, d, { size: 18, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 21, tagW, rowH - 42, { fill, stroke: fill === C.paper ? C.border : 'none', r: 24 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 16, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2 });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 42, y + 2, PAD + 42, y + gap - 2);
        y += gap;
      }
    });
    const tH = 56;
    const kTop = rows[4].top + 40;
    const needs = ['A link to the standard', 'An owner and a due date', 'Evidence that fits the finding', 'A reviewer’s decision'];
    svg += text(EX, kTop - 16, 'A finding closes only with', { size: 22, weight: 700, fill: C.ok });
    let ky = kTop;
    needs.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[8].top - 60;
    const roles = ['Person who fixes', 'Person who verifies'];
    svg += text(EX, oTop - 16, 'Kept apart for closure', { size: 22, weight: 700, fill: C.brand });
    let oy = oTop;
    roles.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[8].mid, EX - 6, rows[8].mid, { stroke: C.brand });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'A submitted photo is not a verified fix.', 'A finding stays open until a designated reviewer accepts evidence that matches what was found.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const closure = compose(
  {
    kicker: 'One finding, start to finish',
    title: 'Audit finding to verified closure',
    subtitle: 'Rejected evidence sends the action back. A repeat links to the earlier finding.',
  },
  (top) => {
    let svg = '';
    const items = [
      ['Finding recorded', 'Linked to the standard, location and audit', 'Auditor'],
      ['Corrective action assigned', 'Owner, due date and required evidence', 'Workflow rules'],
      ['Evidence submitted', 'Photos, documents or a completed task', 'Location owner'],
      ['Evidence reviewed', 'Accept, ask for more or require reinspection', 'Verifier'],
      ['Verified closed', 'Decision, reviewer and date on the record', 'Verifier'],
    ];
    const bw = IW - 190;
    const bh = 112;
    const gap = 30;
    let y = top + 10;
    const mids = [];
    items.forEach(([t, d, who], i) => {
      const last = i === items.length - 1;
      svg += rect(PAD, y, bw, bh, { fill: last ? C.okSoft : C.paper, stroke: last ? C.okSoft : C.border, r: 14 });
      svg += numCircle(PAD + 46, y + bh / 2, i + 1, { r: 24 });
      svg += text(PAD + 96, y + 48, t, { size: 27, weight: 700 });
      svg += text(PAD + 96, y + 84, d, { size: 19, fill: C.muted });
      svg += rect(PAD + bw - 250, y + 32, 225, bh - 64, { fill: C.secondary, stroke: 'none', r: 24 });
      svg += text(PAD + bw - 137, y + bh / 2 + 7, who, { size: 17, weight: 700, anchor: 'middle' });
      mids.push(y + bh / 2);
      y += bh;
      if (!last) {
        svg += arrow(PAD + 46, y + 2, PAD + 46, y + gap - 2);
        y += gap;
      }
    });
    // Rejection loop: from "Evidence reviewed" back up to "Corrective action assigned".
    const lx = PAD + bw + 70;
    svg += `<path d="M ${PAD + bw + 4} ${mids[3]} H ${lx} V ${mids[1]} H ${PAD + bw + 12}" fill="none" stroke="${C.brand}" stroke-width="4" stroke-dasharray="10 8"/>`;
    svg += arrow(PAD + bw + 30, mids[1], PAD + bw + 6, mids[1], { stroke: C.brand });
    svg += text(lx + 14, (mids[1] + mids[3]) / 2 - 12, 'Rejected:', { size: 18, weight: 700, fill: C.brand });
    svg += text(lx + 14, (mids[1] + mids[3]) / 2 + 14, 'reason sent,', { size: 17, fill: C.brand });
    svg += text(lx + 14, (mids[1] + mids[3]) / 2 + 38, 'action reopens', { size: 17, fill: C.brand });
    y += 40;
    svg += box(PAD, y, IW, 170, 'Next audit cycle: same standard, same location?', 'The new finding is linked to the closed one as a repeat, so headquarters sees a pattern, not a fresh issue.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Franchise Compliance Audit Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Versioned standards, consistent audits, owned corrective actions and verified closure across every location.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Inspect', C.secondary],
      ['Fix', C.brandSoft],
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
  'Franchise compliance audit workflow in eleven stages: headquarters defines versioned standards with an ID, scope, owner and effective date; headquarters builds audit templates with questions, evidence requirements, scoring and not-applicable rules; rules schedule audits by location, type and audit policy; the auditor collects responses and evidence, including photos, notes and the template version; AI and rules validate the record and findings are linked to a standard; rules create corrective actions with an owner, due date and required evidence; rules track progress and escalate by policy; the location owner submits corrective evidence; a verifier accepts it, rejects it or requires reinspection; reporting tracks repeat findings for the same standard at the same location; and headquarters reports and improves training and standards. A finding closes only with a link to the standard, an owner and a due date, evidence that fits the finding, and a reviewer’s decision. The person who fixes and the person who verifies are kept apart. A submitted photo is not a verified fix.';

const CLOSURE_ALT =
  'Audit finding to verified closure in five steps: the auditor records the finding, linked to the standard, location and audit; workflow rules assign a corrective action with an owner, due date and required evidence; the location owner submits evidence such as photos, documents or a completed task; the verifier reviews it and accepts it, asks for more or requires reinspection; and the verifier closes it with the decision, reviewer and date on the record. Rejected evidence sends a reason and reopens the corrective action. In the next audit cycle, a new finding against the same standard at the same location is linked to the closed one as a repeat.';

const page = {
  slug: 'blog/franchise-compliance-audit-automation',
  contentDir: 'content/seo-content/blog-franchise-compliance-audit-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Franchise compliance audit workflow from standard to verified fix', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'closure.webp', heading: 'Audit finding to verified closure', w: W, h: closure.h, svg: closure.svg, alt: CLOSURE_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Franchise Compliance Audit Automation, a Clickmasters guide: inspect, fix, verify.' },
  ],
};

export default page;
