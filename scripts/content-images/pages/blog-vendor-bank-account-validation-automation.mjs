// scripts/content-images/pages/blog-vendor-bank-account-validation-automation.mjs
// Images for the vendor bank account validation post (content/blog/vendor-bank-account-validation-automation.ts), 1280px canvas.
// 1. workflow: eleven steps from request to audit closure, with the failure branch at each control point.
// 2. banner and og: validation record for one fictional change; every check that passed is labelled with what it
//    actually proves, ownership is inconclusive and the change is not payable. No statistics or company facts.
// Keep the `height` value in the article in sync (1920-wide derivative).
import fs from 'node:fs';
import { C, frame, text, rect, pill, textBlock, numCircle, arrow, SERIF } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

const article = fs.readFileSync(new URL('../../../content/blog/vendor-bank-account-validation-automation.ts', import.meta.url), 'utf8');
const altOf = (name) => article.match(new RegExp(`srcSet\\('${name}'\\),\\s+alt: '([^']+)'`))[1];

// [step, detail, failure title, failure route]
const steps = [
  ['Request received', 'One case from an approved channel', '', ''],
  ['Pending hold', 'Existing verified details stay active', '', ''],
  ['Supplier match', 'Stable identifiers, never name alone', 'No single match', 'Paused to vendor master owner'],
  ['Trusted contact retrieval', 'Contact held before the request', 'Incomplete evidence', 'Paused with owner and deadline'],
  ['Independent verification', 'Outbound call to an authorized person', 'Failed verification', 'Rejected; investigated as fraud'],
  ['Bank account validation', 'Format, existence, ownership', 'Inconclusive or not performed', 'Senior review; never a pass'],
  ['Approval', 'Bound to the validated version', 'Approval rejected', 'Closed with reason'],
  ['ERP update', 'Authorized execution, idempotent', 'Integration failure', 'Pending until reconciled'],
  ['Synchronization', 'Approved record to connected systems', '', ''],
  ['Post-update verification', 'Read back; check first payment run', 'Values differ', 'Case reopened; payments blocked'],
  ['Audit closure', 'Evidence locked; re-validation triggers set', '', ''],
];

const body = (top) => {
  let svg = '';
  let y = top + 10;
  const rowH = 92;
  const gap = 30;
  const boxW = 640;
  const failX = PAD + boxW + 80;
  const failW = PAD + IW - failX;
  steps.forEach(([t, d, ft, fr], i) => {
    const isValidation = t === 'Bank account validation';
    svg += rect(PAD, y, boxW, rowH, { fill: isValidation ? C.secondary : C.paper, stroke: isValidation ? C.brand : C.border, sw: isValidation ? 3 : 2, r: 16 });
    svg += numCircle(PAD + 46, y + rowH / 2, i + 1, { r: 24 });
    svg += text(PAD + 90, y + 40, t, { size: 25, weight: 700 });
    svg += text(PAD + 90, y + 72, d, { size: 19, fill: C.muted });
    if (ft) {
      svg += arrow(PAD + boxW + 4, y + rowH / 2, failX - 6, y + rowH / 2, { stroke: C.brand });
      svg += rect(failX, y + 6, failW, rowH - 12, { fill: C.brandSoft, stroke: C.brandSoft, r: 14 });
      svg += text(failX + 20, y + 40, ft, { size: 21, weight: 700, fill: C.brand });
      svg += text(failX + 20, y + 68, fr, { size: 18, fill: C.ink });
    }
    if (i < steps.length - 1) svg += arrow(PAD + 46, y + rowH + 3, PAD + 46, y + rowH + gap - 3);
    y += rowH + gap;
  });
  svg += rect(PAD, y, IW, 100, { fill: C.okSoft, stroke: C.okSoft, r: 14 });
  svg += text(PAD + 28, y + 43, 'A valid account is not proof of who owns it', { size: 25, weight: 700, fill: C.ok });
  svg += text(PAD + 28, y + 77, 'No single check makes an account payable. Every required question needs its own evidence.', { size: 21, fill: C.muted });
  y += 100;
  return { svg, height: y - top };
};
const head = { kicker: 'Bank-detail change with validation', title: 'From request to a payable account', subtitle: 'Eleven steps. A failed or incomplete check never becomes an approval.' };
const measure = body(frame({ w: W, ...head, h: 1000 }).top);
const workflowH = Math.ceil(frame({ w: W, ...head, h: 1000 }).top + measure.height + 130);
const workflow = { h: workflowH, svg: () => { const f = frame({ w: W, ...head, h: workflowH }); return f.svg(body(f.top).svg); } };

/** Validation record for one fictional change. */
function record(x, y, w, h) {
  const rows = [
    ['Format check', 'Passed', 'Well-formed only'],
    ['Routing lookup', 'Bank found', 'Says nothing about the account'],
    ['Prenote', 'No return', 'Accepts entries; owner unknown'],
    ['Ownership service', 'Inconclusive', 'Owner not confirmed'],
    ['Independent callback', 'Pending', 'Trusted contact on file'],
  ];
  const look = {
    Passed: [C.okSoft, C.ok], 'Bank found': [C.okSoft, C.ok], 'No return': [C.okSoft, C.ok],
    Inconclusive: [C.brand, C.paper], Pending: [C.secondary, C.ink],
  };
  const headH = 64;
  const colHeadH = 36;
  const rh = (h - headH - colHeadH) / rows.length;
  const cx = [x + 26, x + w * 0.34, x + w * 0.56];
  let s = rect(x, y, w, h, { fill: C.paper, stroke: C.border, sw: 3, r: 16 });
  s += text(x + 26, y + 41, 'BCR-2291  ·  Supplier bank-detail change', { size: 24, weight: 700 });
  const sp = w * 0.2;
  s += rect(x + w - 20 - sp, y + 14, sp, 38, { fill: C.brandSoft, stroke: C.brandSoft, r: 19 });
  s += text(x + w - 20 - sp / 2, y + 40, 'Not payable', { size: 19, weight: 700, fill: C.brand, anchor: 'middle' });
  ['Check', 'Result', 'What it proves'].forEach((c, k) => {
    s += text(cx[k], y + headH + 24, c, { size: 18, fill: C.muted, weight: 700 });
  });
  rows.forEach(([check, st, proves], j) => {
    const ry = y + headH + colHeadH + rh * j;
    s += `<path d="M ${x} ${ry} H ${x + w}" stroke="${C.border}" stroke-width="2"/>`;
    s += text(cx[0], ry + rh / 2 + 7, check, { size: 20, weight: 700 });
    const [bg, fg] = look[st];
    const pw = w * 0.18;
    s += rect(cx[1] - 8, ry + 7, pw, rh - 14, { fill: bg, stroke: bg, r: 12 });
    s += text(cx[1] - 8 + pw / 2, ry + rh / 2 + 7, st, { size: 18, weight: 700, fill: fg, anchor: 'middle' });
    s += text(cx[2], ry + rh / 2 + 7, proves, { size: 19, fill: C.muted });
  });
  return s;
}

const banner = {
  w: 1280, h: 420,
  svg: () => `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="420" viewBox="0 0 1280 420">` +
    rect(0, 0, 1280, 420, { fill: C.secondary, stroke: 'none', r: 0 }) + record(60, 30, 1160, 360) + '</svg>',
};
const og = {
  svg: () => {
    const p = pill(70, 50, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 172, 'Vendor Bank Account Validation', 1060, { size: 43, weight: 700, family: SERIF });
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) + `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + record(70, 232, 1060, 350) + '</svg>';
  },
};

const page = {
  slug: 'blog/vendor-bank-account-validation-automation',
  contentDir: 'content/seo-content/blog-vendor-bank-account-validation-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Where validation sits in a supplier bank-detail change', w: W, h: workflow.h, svg: workflow.svg, alt: altOf('workflow') },
    { file: 'banner.webp', heading: 'Top of the article', w: banner.w, h: banner.h, svg: banner.svg, alt: altOf('banner') },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Vendor Bank Account Validation Before Payment, a Clickmasters guide: validation record for a fictional supplier bank change marked not payable.' },
  ],
};

export default page;
