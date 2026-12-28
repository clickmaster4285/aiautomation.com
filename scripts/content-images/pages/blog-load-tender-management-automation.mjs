// scripts/content-images/pages/blog-load-tender-management-automation.mjs
// Diagrams for the load tender management post (content/blog/load-tender-management-automation.ts).
// 1280px canvas for the article column.
// 1. workflow: ten stages from shipment release to confirmed carrier, each tagged with who performs it, plus the tender
//    status ladder and the X12 rule that a 997 or 999 is a syntax acknowledgment, not acceptance.
// 2. example: the fictional Harborline Distribution waterfall (same facts as the article table).
// No statistics, vendor or company claims. Keep the `height` values in the article file in sync (master height / 2).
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
  auto: ['Automation', C.paper],
  ai: ['AI reads replies', C.secondary],
  rules: ['Approved rules', C.paper],
  person: ['Planner', C.okSoft],
  carrier: ['Carrier', C.brandSoft],
};

const workflow = compose(
  {
    kicker: 'Load tender management',
    title: 'From shipment release to confirmed carrier',
    subtitle: 'Automation checks, sends, tracks and moves the waterfall. People approve the policy and the exceptions.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Validate shipment readiness', 'Locations, windows, weight, equipment, rate', 'rules'],
      ['Retrieve the routing guide', 'Version in effect for lane, equipment, date', 'rules'],
      ['Select the next carrier', 'Eligibility first; reason recorded', 'rules'],
      ['Generate and send the tender', 'EDI 204, API, portal or email', 'auto'],
      ['Capture the response', 'Accept, reject, counter, no reply, failure', 'carrier'],
      ['Run the acceptance window', 'By urgency, carrier and pickup time', 'auto'],
      ['Move down the waterfall', 'Next eligible carrier, then spot', 'rules'],
      ['Route exceptions', 'Status, owner, next action', 'person'],
      ['Confirm the assignment', 'Matches current shipment version', 'auto'],
      ['Handle changes after acceptance', 'Amend, reconfirm or re-tender', 'person'],
    ];
    const MW = 790;
    const rowH = 92;
    const gap = 22;
    const tagW = 200;
    const rows = [];
    let y = top + 10;
    steps.forEach(([t, d, who], i) => {
      const [label, fill] = WHO[who];
      svg += rect(PAD, y, MW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += numCircle(PAD + 44, y + rowH / 2, i + 1, { r: 24 });
      svg += text(PAD + 90, y + 38, t, { size: 24, weight: 700 });
      svg += text(PAD + 90, y + 68, d, { size: 17, fill: C.muted });
      svg += rect(PAD + MW - tagW - 20, y + 24, tagW, rowH - 48, { fill, stroke: fill === C.paper ? C.border : 'none', r: 22 });
      svg += text(PAD + MW - tagW / 2 - 20, y + rowH / 2 + 6, label, { size: 16, weight: 700, anchor: 'middle' });
      rows.push({ top: y, mid: y + rowH / 2, bottom: y + rowH });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + 44, y + 2, PAD + 44, y + gap - 2);
        y += gap;
      }
    });
    const LX = PAD + MW + 36;
    const NX = LX + 46;
    const NW = PAD + IW - NX;
    const note = (yTop, fill, title, body) => {
      const t = textBlock(NX + 14, yTop + 32, title, NW - 28, { size: 18, weight: 700 });
      const b = textBlock(NX + 14, yTop + 32 + t.height + 6, body, NW - 28, { size: 15, fill: C.muted });
      const h = 32 + t.height + 6 + b.height + 14;
      return rect(NX, yTop, NW, h, { fill, stroke: 'none', r: 14 }) + t.svg + b.svg;
    };
    // Incomplete record: held.
    svg += path(`M ${PAD + MW} ${rows[0].mid} H ${NX - 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[0].top - 8, C.brandSoft, 'Incomplete?', 'Held for correction, never sent');
    // 997 or 999.
    svg += path(`M ${PAD + MW} ${rows[4].mid} H ${NX - 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[4].top - 8, C.brandSoft, '997 or 999?', 'Received and readable. Not accepted');
    // Waterfall exhausted.
    svg += path(`M ${PAD + MW} ${rows[6].mid} H ${NX - 6}`, { stroke: C.brand, sw: 3, dash: '8 6' });
    svg += note(rows[6].top - 8, C.brandSoft, 'Waterfall exhausted?', 'A person approves spot or another option');
    y += 40;
    // Status ladder.
    svg += text(PAD, y + 24, 'Status ladder for every load', { size: 21, weight: 700 });
    y += 44;
    const ladder = [
      ['Ready', 'auto'], ['Offered', 'auto'], ['Received (997/999)', 'carrier'],
      ['Accepted (990)', 'carrier'], ['Confirmed', 'person'], ['Dispatched', 'person'],
    ];
    const lgap = 10;
    const lw = (IW - lgap * 2) / 3;
    ladder.forEach(([t, who], i) => {
      const fill = who === 'person' ? C.okSoft : who === 'carrier' ? C.brandSoft : C.paper;
      const x = PAD + (i % 3) * (lw + lgap);
      const yy = y + Math.floor(i / 3) * 70;
      svg += rect(x, yy, lw, 56, { fill, stroke: fill === C.paper ? C.border : 'none', r: 12 });
      svg += text(x + lw / 2, yy + 35, `${i + 1}. ${t}`, { size: 18, weight: 700, anchor: 'middle' });
    });
    y += 140 + 20;
    svg += box(PAD, y, IW, 160, 'A 997 or 999 is not a yes.', 'X12 acknowledgments report syntax, not meaning. Only the carrier’s 990 or equivalent reply accepts the load.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Illustrative example',
    title: 'Harborline Distribution: one truckload',
    subtitle: 'Harborline, Keystone, Prairie Line and Ridgeway are fictional. Rates and times are for illustration.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const items = [
      ['Release', 'Dry van, 40,000 lb, Columbus, OH to Nashville, TN. Pickup Tue 8 am to 2 pm Eastern.'],
      ['Guide', 'Routing guide v12: Keystone $1,450, Prairie Line $1,520, Ridgeway $1,575.'],
      ['Tender 1', 'EDI 204 to Keystone, 2-hour window. A 997 arrives: logged as received, not accepted.'],
      ['Decline', 'Keystone 990: declined, equipment unavailable. Recorded as a rejection.'],
      ['Tender 2', 'Eligibility re-checked. 204 to Prairie Line with a 3-hour window.'],
      ['Change', 'Weight corrected to 38,500 lb: shipment version 2. Change 204 sent to Prairie Line.'],
      ['Accept', 'Prairie Line 990 accepts the changed tender. It matches version 2.'],
      ['Confirm', 'Assigned at $1,520. TMS updated, dispatch notified. Ridgeway never contacted.'],
      ['Review', 'Keystone’s equipment declines counted in the monthly carrier review.'],
    ];
    const kw = 220;
    items.forEach(([k, v], i) => {
      const lines = textBlock(PAD + kw + 40, 0, v, IW - kw - 64, { size: 18 });
      const h = Math.max(78, lines.height + 40);
      const fill = ['Accept', 'Confirm'].includes(k) ? C.okSoft : ['Tender 1', 'Decline', 'Change'].includes(k) ? C.brandSoft : C.paper;
      svg += rect(PAD, y, IW, h, { fill, stroke: fill === C.paper ? C.border : 'none', r: 14 });
      svg += numCircle(PAD + 36, y + h / 2, i + 1, { r: 20 });
      svg += text(PAD + 70, y + h / 2 + 7, k, { size: 19, weight: 700 });
      svg += textBlock(PAD + kw + 40, y + (h - lines.height) / 2 + 20, v, IW - kw - 64, { size: 18 }).svg;
      y += h + 14;
    });
    y += 16;
    svg += box(PAD, y, IW, 160, 'Tendered is not assigned.', 'The load was confirmed only when an acceptance matched the current version of the shipment.', { fill: C.okSoft, stroke: C.okSoft, titleSize: 25, subSize: 21 });
    y += 160;
    return { svg, height: y - top };
  }
);

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Load Tender Management Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From shipment release to confirmed carrier acceptance.', 1060, { size: 27, fill: C.muted });
    const y = 470;
    const items = [
      ['Validate', C.secondary],
      ['Tender', C.brandSoft],
      ['Confirm', C.okSoft],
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
  'Load tender workflow in ten stages from shipment release to confirmed carrier. 1. Validate shipment readiness; incomplete records are held for correction. 2. Retrieve the routing guide version in effect for the lane, equipment and date. 3. Select the next eligible carrier by approved rules and record why. 4. Generate the tender and send it by EDI 204, API, portal or email, as the carrier supports. 5. Capture the response: accept, reject, counteroffer, clarification, no response or technical failure; a 997 or 999 is not acceptance. 6. Run the acceptance window; a timeout is its own outcome. 7. Move down the waterfall to the next carrier, or to approved spot escalation. 8. Route exceptions with a status, owner and next action. 9. Confirm the assignment only after acceptance matches the current shipment version, then update the TMS and notify dispatch. 10. Handle changes after acceptance with an amendment, reconfirmation or cancel and re-tender. The status ladder runs ready, offered, received, accepted, confirmed and dispatched.';

const EXAMPLE_ALT =
  'Illustrative tender waterfall for a fictional distributor shipping one dry van truckload. Harborline Distribution releases a 40,000 lb load from Columbus, Ohio to Nashville, Tennessee for pickup the next day between 8 am and 2 pm. Readiness checks pass and the workflow retrieves routing guide version 12, in effect since October 1. The primary carrier, Keystone Transport at 1,450 dollars, receives an EDI 204 and returns a 997, which is recorded as received, not accepted. Keystone sends a 990 decline with the reason equipment unavailable. The workflow re-checks eligibility and sends a 204 to the secondary carrier, Prairie Line Carriers at 1,520 dollars, with a 3-hour window. Meanwhile, the warehouse corrects the weight to 38,500 lb, creating shipment version 2, and the workflow sends a change tender. Prairie Line accepts version 2 with a 990. The workflow confirms that the acceptance matches the current version, records the assignment, updates the TMS and notifies dispatch. The third carrier, Ridgeway Freight, is never contacted.';

const page = {
  slug: 'blog/load-tender-management-automation',
  contentDir: 'content/seo-content/blog-load-tender-management-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The complete automated load tender workflow', w: W, h: workflow.h, svg: workflow.svg, alt: WORKFLOW_ALT },
    { file: 'example.webp', heading: 'Illustrative example: an automated tender waterfall', w: W, h: example.h, svg: example.svg, alt: EXAMPLE_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Load Tender Management Automation, a Clickmasters guide: validate, tender, confirm.' },
  ],
};

export default page;
