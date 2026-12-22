// scripts/content-images/pages/blog-patient-referral-management-automation.mjs
// Diagram for the patient referral management automation post (content/blog/patient-referral-management-automation.ts).
// 1280px canvas for the article column. Eleven referral stages on the left, each tagged with who does it. On the right,
// the decisions that are never automated and the questions every open referral must answer. Footer: a reminder is not
// a completed referral. No statistics, vendor or company claims. Keep the `height` in the article file in sync
// (1920 * h / 1280).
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
  rules: ['Rules', C.paper],
  rulesperson: ['Rules + staff', C.okSoft],
  person: ['Staff', C.okSoft],
};

const workflow = compose(
  {
    kicker: 'Patient referral management automation',
    title: 'From referral receipt to closed loop',
    subtitle: 'The workflow captures, checks, routes, tracks and reports. Clinicians make every clinical decision.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Capture the referral', 'Fax, email, portal; original kept', 'integration'],
      ['Read the document', 'Administrative fields, flagged if unsure', 'ai'],
      ['Match the patient', 'Exact rules; staff confirm the rest', 'rulesperson'],
      ['Check completeness', 'Configured checklist per destination', 'rules'],
      ['Route to a queue', 'Specialty, location, provider group', 'rules'],
      ['Review and set status', 'Administrative and clinical review', 'person'],
      ['Chase missing records', 'Request, due date, owner, reply', 'rules'],
      ['Coordinate scheduling', 'Work queue, approved messages', 'rulesperson'],
      ['Reconcile appointments', 'Cancelled, no-show, rebooked', 'integration'],
      ['Close the loop', 'Approved status update to referrer', 'rulesperson'],
      ['Report and audit', 'Owner, age, status, history', 'integration'],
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
    const kept = ['Clinical urgency', 'Medical suitability', 'Triage or advice', 'Merging uncertain patients'];
    svg += text(EX, kTop - 16, 'Never automated', { size: 22, weight: 700, fill: C.brand });
    let ky = kTop;
    kept.forEach((k) => {
      svg += rect(EX, ky, EW, tH, { fill: C.brandSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, ky + tH / 2 + 7, k, { size: 19, weight: 700 });
      ky += tH + 8;
    });
    const oTop = rows[5].top + 40;
    const asks = ['A visible status', 'A named owner', 'A next action', 'A due date'];
    svg += text(EX, oTop - 16, 'Every open referral has', { size: 22, weight: 700, fill: C.ok });
    let oy = oTop;
    asks.forEach((o) => {
      svg += rect(EX, oy, EW, tH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += text(EX + 20, oy + tH / 2 + 7, o, { size: 19, weight: 700 });
      oy += tH + 8;
    });
    svg += arrow(PAD + MW + 4, rows[5].mid, EX - 6, rows[5].mid, { stroke: C.ok });
    y = Math.max(y, oy) + 40;
    svg += box(PAD, y, IW, 170, 'A reminder is not a completed referral.', 'The loop closes when the appointment outcome is recorded and the referring provider has received an approved status update.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

// Status flow: the main path down the left, loops (return to the path) and exits (leave it) on the right.
const statusFlow = compose(
  {
    kicker: 'Referral status model',
    title: 'One path, two kinds of detour',
    subtitle: 'Loops send a referral back to the main path. Exits end it with a recorded reason and a message to the referrer.',
  },
  (top) => {
    let svg = '';
    const main = [
      ['Received', 'Captured, original stored'],
      ['Processing', 'Fields read and validated'],
      ['Ready for review', 'Complete per checklist'],
      ['Under administrative review', 'Administrative checks'],
      ['Awaiting clinical review', 'A clinician decides'],
      ['Ready for scheduling', 'Accepted for booking'],
      ['Scheduled', 'Appointment booked'],
      ['Appointment completed', 'Outcome recorded'],
      ['Closed', 'Referrer updated, reason logged'],
    ];
    const side = {
      1: ['loop', 'Awaiting patient match', 'Staff confirm, then back'],
      2: ['loop', 'Awaiting records', 'Requested, then back'],
      4: ['exit', 'Returned to referrer', 'Declined or redirected'],
      5: ['loop', 'Contact attempted', 'Next attempt, then booked'],
      6: ['loop', 'Rescheduling required', 'Cancelled or no-show'],
      7: ['exit', 'Unable to contact', 'Contact attempts above used up', 'above'],
    };
    const MW = 560;
    const SX = PAD + MW + 120;
    const SW = PAD + IW - SX;
    const rowH = 92;
    const gap = 26;
    let y = top + 10;
    main.forEach(([t, d], i) => {
      const last = i === main.length - 1;
      svg += rect(PAD, y, MW, rowH, { fill: last ? C.okSoft : C.paper, stroke: last ? C.okSoft : C.border, r: 14 });
      svg += text(PAD + 28, y + 40, t, { size: 25, weight: 700 });
      svg += text(PAD + 28, y + 71, d, { size: 18, fill: C.muted });
      const s = side[i];
      if (s) {
        const [kind, st, sd, from] = s;
        const loop = kind === 'loop';
        svg += rect(SX, y, SW, rowH, { fill: loop ? C.secondary : C.brandSoft, stroke: 'none', r: 14 });
        svg += text(SX + 24, y + 40, st, { size: 22, weight: 700 });
        svg += text(SX + 24, y + 71, sd, { size: 18, fill: C.muted });
        if (from === 'above') svg += arrow(SX + SW / 2, y - gap + 2, SX + SW / 2, y - 4, { stroke: C.brand });
        else svg += arrow(PAD + MW + 6, y + rowH / 2 - (loop ? 12 : 0), SX - 8, y + rowH / 2 - (loop ? 12 : 0), { stroke: loop ? C.muted : C.brand });
        if (loop) svg += arrow(SX - 6, y + rowH / 2 + 12, PAD + MW + 8, y + rowH / 2 + 12, { stroke: C.muted });
      }
      y += rowH;
      if (!last) {
        svg += arrow(PAD + MW / 2, y + 2, PAD + MW / 2, y + gap - 2);
        y += gap;
      }
    });
    y += 30;
    svg += rect(PAD, y, 26, 26, { fill: C.secondary, stroke: C.muted, r: 6 });
    svg += text(PAD + 40, y + 21, 'Loop: returns to the main path', { size: 19, fill: C.muted });
    svg += rect(PAD + 460, y, 26, 26, { fill: C.brandSoft, stroke: C.brand, r: 6 });
    svg += text(PAD + 500, y + 21, 'Exit: closes with a reason and a referrer update', { size: 19, fill: C.muted });
    y += 60;
    svg += box(PAD, y, IW, 150, 'Every move is an event.', 'Each status change records the time, the person or system that made it, and the reason.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 150;
    return { svg, height: y - top };
  }
);

const STATUS_ALT =
  'Referral status flow: the main path runs Received, Processing, Ready for review, Under administrative review, Awaiting clinical review, Ready for scheduling, Scheduled, Appointment completed and Closed. Four loops return a referral to the main path: Awaiting patient match beside Processing, Awaiting records beside Ready for review, Contact attempted beside Ready for scheduling, and Rescheduling required beside Scheduled for cancellations and no-shows. Two exits end the referral with a recorded reason and an update to the referrer: Returned to referrer after clinical review, and Unable to contact when the contact and rescheduling attempts are used up. Every status change records the time, who made it and why.';

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Patient Referral Management Automation', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From referral receipt to closed-loop follow-up, with an owner and a status for every referral.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Received', C.secondary],
      ['Scheduled', C.brandSoft],
      ['Loop closed', C.okSoft],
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
  'Patient referral workflow in eleven stages: integration captures referrals from fax, email and portals and keeps the original document; OCR and AI read administrative fields and flag uncertain ones; matching rules link exact patient matches and staff confirm the rest; rules check completeness against a configured checklist; rules route the referral to the right administrative queue; staff complete administrative review, and clinical review where required, and set the status; rules request missing records with an owner and a due date; rules and staff coordinate scheduling through a work queue and approved messages; integration reconciles cancelled, no-show and rebooked appointments with the referral; rules and staff send an approved status update to the referring provider; and integration keeps the report and audit history. Never automated: clinical urgency, medical suitability, triage or advice, and merging uncertain patient records. Every open referral has a visible status, a named owner, a next action and a due date. A reminder is not a completed referral.';

const page = {
  slug: 'blog/patient-referral-management-automation',
  contentDir: 'content/seo-content/blog-patient-referral-management-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Patient referral workflow from receipt to closed loop', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'status-flow.webp', heading: 'Referral status flow with loops and exits', w: W, h: statusFlow.h, svg: statusFlow.svg, alt: STATUS_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Patient Referral Management Automation, a Clickmasters guide: received, scheduled, loop closed.' },
  ],
};

export default page;
