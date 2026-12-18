// scripts/content-images/pages/blog-accounts-receivable-automation.mjs
// Diagrams for /blog/accounts-receivable-automation (content/blog/accounts-receivable-automation.ts).
// 1280px canvas for the article column. No statistics, no thresholds, no platform or vendor names, no customer data, no
// company claims. Keep the `height` values in the article file in sync (1920 * h / 1280; generate.mjs prints the files).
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

// 1. Invoice-to-cash flow: three phases, 12 numbered steps ---------------------------------------------------------
const flow = compose(
  {
    kicker: 'Accounts receivable automation',
    title: 'The invoice-to-cash process in three phases.',
    subtitle: 'Reminders sit in the middle. Most of the record-keeping happens after the money arrives.',
  },
  (top) => {
    let svg = '';
    const phases = [
      ['BILL AND DELIVER', C.secondary, [['Create', 'From contract, milestone or order'], ['Check', 'Amounts, terms, PO, contact'], ['Deliver', 'Email, portal or e-invoice'], ['Confirm delivery', 'Bounces become tasks']]],
      ['FOLLOW UP', C.brandSoft, [['Track status', 'Open, due, overdue'], ['Remind', 'Only while still open'], ['Handle replies', 'Disputes and promises routed'], ['Receive payment', 'Transfer, card, ACH, check']]],
      ['RECEIVE AND RECORD', C.okSoft, [['Apply cash', 'Match payments to invoices'], ['Reconcile', 'Bank, payouts and ledgers agree'], ['Resolve exceptions', 'A person clears what is left'], ['Report', 'Aging, unapplied cash, exceptions']]],
    ];
    const gap = 26;
    const colW = (IW - gap * 2) / 3;
    const stepH = 112;
    const stepGap = 22;
    let n = 1;
    let maxY = 0;
    phases.forEach(([label, fill, steps], c) => {
      const x = PAD + c * (colW + gap);
      let y = top;
      svg += text(x, y + 22, label, { size: 19, weight: 700, fill: C.brand });
      y += 44;
      steps.forEach(([t, d], i) => {
        svg += rect(x, y, colW, stepH, { fill, stroke: 'none', r: 14 });
        svg += numCircle(x + 36, y + 40, n++, { r: 20 });
        svg += text(x + 68, y + 48, t, { size: 23, weight: 700 });
        svg += textBlock(x + 68, y + 80, d, colW - 88, { size: 19, fill: C.muted }).svg;
        y += stepH;
        if (i < steps.length - 1) {
          svg += arrow(x + colW / 2, y + 2, x + colW / 2, y + stepGap - 2);
          y += stepGap;
        }
      });
      maxY = Math.max(maxY, y);
    });
    let y = maxY + 40;
    svg += box(PAD, y, IW, 170, 'Every reminder re-checks the live balance first.', 'A payment, a recorded dispute or a promise to pay stops the sequence; a reply moves the account to a person.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 170;
    return { svg, height: y - top };
  }
);

// 2. Matching ladder ------------------------------------------------------------------------------------------------
const ladder = compose(
  {
    kicker: 'Cash application',
    title: 'The matching ladder: each rung takes what the one above could not.',
    subtitle: 'Ambiguity stops automation. Two equally good candidates always go to a person.',
  },
  (top) => {
    let svg = '';
    const rungs = [
      ['Exact match', 'Invoice number and amount agree, one candidate only', 'Applied automatically', C.okSoft],
      ['Tolerance match', 'Known payer; small set difference, such as a bank fee', 'Applied; difference posted to a defined account', C.okSoft],
      ['AI-assisted suggestion', 'Messy references, remittance emails and payer names read; candidates ranked with reasons', 'Never posted without approval', C.brandSoft],
      ['A person decides', 'No reference, several candidates, disputes, anything left over', 'Decision recorded with the evidence', C.secondary],
    ];
    const rowH = 130;
    const rowGap = 34;
    const leftW = 640;
    const g = 30;
    const rightW = IW - leftW - g;
    let y = top + 10;
    rungs.forEach(([t, d, out, fill], i) => {
      const indent = i * 28;
      svg += rect(PAD + indent, y, leftW - indent, rowH, { fill, stroke: 'none', r: 14 });
      svg += numCircle(PAD + indent + 40, y + 44, i + 1, { r: 22 });
      svg += text(PAD + indent + 78, y + 52, t, { size: 25, weight: 700 });
      svg += textBlock(PAD + indent + 78, y + 86, d, leftW - indent - 100, { size: 19, fill: C.muted }).svg;
      const xR = PAD + leftW + g;
      svg += `<line x1="${PAD + leftW}" y1="${y + rowH / 2}" x2="${xR}" y2="${y + rowH / 2}" stroke="${C.brand}" stroke-width="3" stroke-dasharray="6 6"/>`;
      svg += rect(xR, y, rightW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      const tb = textBlock(xR + 24, 0, out, rightW - 48, { size: 21, weight: 700, fill: C.brand });
      svg += textBlock(xR + 24, y + (rowH - tb.height) / 2 + 20, out, rightW - 48, { size: 21, weight: 700, fill: C.brand }).svg;
      y += rowH;
      if (i < rungs.length - 1) {
        svg += arrow(PAD + 200, y + 4, PAD + 200, y + rowGap - 6);
        y += rowGap;
      }
    });
    y += 40;
    svg += box(PAD, y, IW, 140, 'A confidence score ranks candidates. It is not proof.', 'Every application is logged with its evidence and, for suggestions, who approved it.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 140;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Accounts Receivable Automation', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From invoice delivery and status-checked reminders to cash application, reconciliation and reporting.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Deliver', C.secondary],
      ['Apply cash', C.okSoft],
      ['Reconcile', C.brandSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 120, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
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

const FLOW_ALT =
  'The invoice-to-cash process in 12 steps across three phases: bill and deliver (create, check, deliver, confirm delivery); follow up (track status, send reminders only while the invoice is open, handle replies, receive payment); receive and record (apply cash to invoices, reconcile bank, payouts and ledgers, resolve exceptions with a person, report). Every reminder first re-checks the live balance; a payment, a recorded dispute or a promise to pay stops the sequence.';
const LADDER_ALT =
  'A four-rung matching ladder for cash application: exact match, where invoice number and amount agree with one candidate, applied automatically; tolerance match, a known payer with a small set difference such as a bank fee, applied with the difference posted to a defined account; AI-assisted suggestion, candidates ranked with reasons and never posted without approval; and a person, who decides everything left, including whenever two candidates are equally good. A confidence score ranks candidates and is not proof.';

const page = {
  slug: 'blog/accounts-receivable-automation',
  contentDir: 'content/seo-content/blog-accounts-receivable-automation-seo',
  images: [
    { file: 'invoice-to-cash-flow.webp', heading: 'The invoice-to-cash process in 12 steps', w: W, h: flow.h, svg: flow.svg, alt: FLOW_ALT },
    { file: 'matching-ladder.webp', heading: 'Exact, tolerance-based and AI-assisted matching', w: W, h: ladder.h, svg: ladder.svg, alt: LADDER_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Accounts Receivable Automation, a ClickMasters guide: deliver, apply cash, reconcile.' },
  ],
};

export default page;
