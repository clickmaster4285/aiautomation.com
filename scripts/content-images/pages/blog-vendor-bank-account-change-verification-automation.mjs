// scripts/content-images/pages/blog-vendor-bank-account-change-verification-automation.mjs
// Diagrams for the vendor bank account change verification post
// (content/blog/vendor-bank-account-change-verification-automation.ts). 1280px canvas for the article column.
// 1. workflow: eleven stages on the left, each tagged with who does it; on the right, what is never accepted as proof
//    and the roles that must be held by different people. Footer: a request is not an instruction.
// 2. events: five separate events (received, verified, authorized, updated, paid) that must not be merged.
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
  integration: ['Integration', C.paper],
  ai: ['AI + rules', C.brandSoft],
  rules: ['Rules', C.paper],
  person: ['Staff', C.okSoft],
  approver: ['Approvers', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Vendor bank account change verification',
    title: 'From change request to protected payment',
    subtitle: 'The workflow holds, routes and records. People verify, approve and make the change.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Capture the request', 'Original message and files kept', 'integration'],
      ['Identify the vendor', 'Matched to the existing record', 'rules'],
      ['Open a pending change', 'Current details stay active', 'rules'],
      ['Run risk checks', 'Flags, never a verdict', 'ai'],
      ['Verify independently', 'Callback to contacts held before', 'person'],
      ['Record the evidence', 'Who, how, whom, result', 'person'],
      ['Approve separately', 'Not the requester or verifier', 'approver'],
      ['Update the vendor master', 'Authorized user, after all checks', 'person'],
      ['Sync and confirm', 'Saved values match approved ones', 'integration'],
      ['Control the first payment', 'Your policy: review or hold', 'rules'],
      ['Keep the audit trail', 'Before, after, evidence, approvals', 'integration'],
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
    const notProof = ['A familiar sender name', 'A reply in the same thread', 'A number in the request', 'An AI summary or score'];
    svg += text(EX, kTop - 16, 'Never accepted as proof', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    notProof.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[6].top + 40;
    const roles = ['Requester', 'Verifier', 'Approver', 'Payment releaser'];
    svg += text(EX, oTop - 16, 'Held by different people', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    roles.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[6].mid, EX - 6, rows[6].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'A change request is not an instruction.', 'Existing bank details stay active until independent verification and separate approval are both on the record.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const events = compose(
  {
    kicker: 'Five separate events',
    title: 'Received is not verified is not paid',
    subtitle: 'Each event has its own owner and its own record. None of them implies the next one.',
  },
  (top) => {
    let svg = '';
    const items = [
      ['Received', 'A request arrived', 'Intake'],
      ['Verified', 'Confirmed through a trusted channel', 'Verifier'],
      ['Authorized', 'Approved under your matrix', 'Approver'],
      ['Updated', 'Vendor master changed and checked', 'Authorized user'],
      ['Paid', 'First payment released under policy', 'Payment releaser'],
    ];
    const bw = IW;
    const bh = 112;
    const gap = 30;
    let y = top + 10;
    items.forEach(([t, d, who], i) => {
      const last = i === items.length - 1;
      svg += rect(PAD, y, bw, bh, { fill: last ? C.okSoft : C.paper, stroke: last ? C.okSoft : C.border, r: 14 });
      svg += numCircle(PAD + 46, y + bh / 2, i + 1, { r: 24 });
      svg += text(PAD + 96, y + 48, t, { size: 28, weight: 700 });
      svg += text(PAD + 96, y + 84, d, { size: 20, fill: C.muted });
      svg += rect(PAD + bw - 270, y + 32, 240, bh - 64, { fill: C.secondary, stroke: 'none', r: 24 });
      svg += text(PAD + bw - 150, y + bh / 2 + 7, who, { size: 18, weight: 700, anchor: 'middle' });
      y += bh;
      if (!last) {
        svg += arrow(PAD + 46, y + 2, PAD + 46, y + gap - 2);
        y += gap;
      }
    });
    y += 40;
    svg += box(PAD, y, IW, 170, 'Merge two events and you lose a control.', 'Updating the record on receipt skips verification. Paying on approval skips the update check.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Vendor Bank Account Change Verification', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Hold the change, verify it independently, approve it separately, then update and protect the first payment.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Hold', C.secondary],
      ['Verify', C.brandSoft],
      ['Approve', C.okSoft],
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
  'Vendor bank account change workflow in eleven stages: integration captures the request and keeps the original message and files; rules match it to the existing vendor record; rules open a pending change while the current bank details stay active; AI and rules raise risk flags, never a verdict; staff verify independently by calling contact details held before the request; staff record who verified, how, whom they reached and the result; approvers who are not the requester or verifier approve separately; an authorized user updates the vendor master only after all checks pass; integration syncs the change and confirms the saved values match the approved ones; rules apply your policy to the first payment; and integration keeps the audit trail of before and after values, evidence and approvals. Never accepted as proof: a familiar sender name, a reply in the same thread, a number given in the request, or an AI summary or score. Requester, verifier, approver and payment releaser are held by different people. A change request is not an instruction.';

const EVENTS_ALT =
  'Five separate events in a vendor bank account change: received, when a request arrives, owned by intake; verified, when it is confirmed through a trusted channel, owned by the verifier; authorized, when it is approved under your approval matrix, owned by the approver; updated, when the vendor master is changed and checked, owned by an authorized user; and paid, when the first payment is released under policy, owned by the payment releaser. Merging two events removes a control: updating the record on receipt skips verification, and paying on approval skips the update check.';

const page = {
  slug: 'blog/vendor-bank-account-change-verification-automation',
  contentDir: 'content/seo-content/blog-vendor-bank-account-change-verification-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Vendor bank account change workflow from request to protected payment', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'events.webp', heading: 'Five separate events in a bank account change', w: W, h: events.h, svg: events.svg, alt: EVENTS_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Vendor Bank Account Change Verification, a Clickmasters guide: hold, verify, approve.' },
  ],
};

export default page;
