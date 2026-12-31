// scripts/content-images/pages/blog-sales-automation-vs-marketing-automation.mjs
// Diagrams for /blog/sales-automation-vs-marketing-automation (content/blog/sales-automation-vs-marketing-automation.ts).
// 1280px canvas for the ~768px article column (see blog-ai-agents-vs-ai-assistants.mjs). Every box repeats the
// article's own words; no company claims. Keep the `height` values in the article file in sync (generate.mjs prints them).
import { C, frame, box, arrow, text, rect, pill, textBlock, numCircle, SERIF } from '../lib.mjs';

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

// 1. Where each one works in the lead lifecycle ---------------------------------------
const lifecycle = compose(
  {
    kicker: 'The short answer',
    title: 'Where each one works in the lead lifecycle',
    subtitle: 'Marketing automation works with people who are not ready to buy. Sales automation works with active deals.',
  },
  (top) => {
    let svg = '';
    const midW = 150;
    const colW = (IW - midW) / 2;
    const xL = PAD;
    const xR = PAD + colW + midW;
    let y = top;
    const p1 = pill(xL, y, 'MARKETING AUTOMATION', { size: 20, fill: C.secondary, color: C.ink });
    const p2 = pill(xR, y, 'SALES AUTOMATION', { size: 20 });
    svg += p1.svg + p2.svg;
    y += 70;
    const bh = 170;
    const g = 30;
    const left = [
      ['Subscriber', 'Opted in to hear from you, no buying signal yet.'],
      ['Lead', 'Filled in a form or showed interest.'],
      ['Marketing qualified', 'Marketing judges them ready for sales.'],
    ];
    const right = [
      ['Sales qualified', 'A rep has accepted them as a real prospect.'],
      ['Opportunity', 'A deal is open: calls, proposal, quote.'],
      ['Customer', 'Signed. Onboarding begins.'],
    ];
    left.forEach(([t, s], i) => {
      const by = y + i * (bh + g);
      svg += box(xL, by, colW, bh, t, s, { titleSize: 28, subSize: 22, fill: C.secondary, stroke: C.secondary });
      if (i < left.length - 1) svg += arrow(xL + colW / 2, by + bh + 4, xL + colW / 2, by + bh + g - 6);
    });
    right.forEach(([t, s], i) => {
      const by = y + i * (bh + g);
      svg += box(xR, by, colW, bh, t, s, { titleSize: 28, subSize: 22, fill: C.brandSoft, stroke: C.brandSoft });
      if (i < right.length - 1) svg += arrow(xR + colW / 2, by + bh + 4, xR + colW / 2, by + bh + g - 6);
    });
    // Handoff: from MQL (bottom left) up to SQL (top right).
    const mqlY = y + 2 * (bh + g) + bh / 2;
    const sqlY = y + bh / 2;
    const cx = xL + colW + midW / 2;
    svg += `<path d="M ${xL + colW + 6} ${mqlY} L ${cx} ${mqlY} L ${cx} ${sqlY} L ${xR - 8} ${sqlY}" stroke="${C.brand}" stroke-width="4" fill="none" marker-end="url(#arrow)"/>`;
    svg += rect(cx - 62, (mqlY + sqlY) / 2 - 44, 124, 72, { fill: C.paper, stroke: 'none', r: 8 });
    svg += text(cx, (mqlY + sqlY) / 2 - 14, 'The', { size: 22, weight: 700, fill: C.brand, anchor: 'middle' });
    svg += text(cx, (mqlY + sqlY) / 2 + 16, 'handoff', { size: 22, weight: 700, fill: C.brand, anchor: 'middle' });
    y += 3 * bh + 2 * g + 40;
    // Jobs under each column.
    const jh = 200;
    svg += box(xL, y, colW, jh, 'Typical jobs', 'Segments, nurture emails, lead scoring, campaign reports, re-engagement.', { titleSize: 24, subSize: 22 });
    svg += box(xR, y, colW, jh, 'Typical jobs', 'Rep tasks, one-to-one sequences, stage updates, quotes, reminders.', { titleSize: 24, subSize: 22 });
    y += jh + 30;
    const bottom = box(PAD, y, IW, 130, 'After the sale, both work together', 'Onboarding, check-ins, renewals and referrals draw on both systems.', { titleSize: 26, subSize: 22, fill: C.okSoft, stroke: C.okSoft });
    svg += bottom;
    y += 130;
    return { svg, height: y - top };
  }
);

// 2. A handoff rule both systems can read -----------------------------------------------
const handoff = compose(
  {
    kicker: 'The handoff',
    title: 'A handoff rule both systems can read',
    subtitle: 'Most leaks happen here. Write the rule down once and let both tools follow it.',
  },
  (top) => {
    const steps = [
      ['1. Ready signal', 'A score passes your line, or the lead asks for a call or a price.'],
      ['2. Stage changes', 'The CRM moves the contact to marketing qualified.'],
      ['3. Owner and alert', 'A rep is assigned and told at once, with the history attached.'],
      ['4. Rep decides', 'Accept as sales qualified, or return to nurture with a reason.'],
      ['5. Emails pause', 'Bulk marketing stops while a rep is in conversation.'],
      ['6. Outcome recorded', 'Won, lost or returned goes back, so scoring can improve.'],
    ];
    const cols = 3;
    const gapX = 44;
    const gapY = 64;
    const bh = 250;
    const bw = (IW - gapX * (cols - 1)) / cols;
    let svg = '';
    steps.forEach(([t, s], i) => {
      const row = Math.floor(i / cols);
      const col = i % cols;
      const x = PAD + col * (bw + gapX);
      const y = top + row * (bh + gapY);
      const fill = i === 3 || i === 4 ? { fill: C.brandSoft, stroke: C.brandSoft } : {};
      svg += box(x, y, bw, bh, t, s, { titleSize: 27, subSize: 22, ...fill });
      if (col < cols - 1 && i < steps.length - 1) svg += arrow(x + bw + 5, y + bh / 2, x + bw + gapX - 7, y + bh / 2);
      if (col === cols - 1 && i < steps.length - 1) {
        const nx = PAD + bw / 2;
        svg += `<path d="M ${x + bw / 2} ${y + bh + 4} L ${x + bw / 2} ${y + bh + gapY / 2} L ${nx} ${y + bh + gapY / 2} L ${nx} ${y + bh + gapY - 6}" stroke="${C.muted}" stroke-width="3" fill="none" marker-end="url(#arrow)"/>`;
      }
    });
    const note = textBlock(PAD, top + 2 * bh + gapY + 56, 'Highlighted steps are the two most often missing: a rep’s decision, and marketing knowing when to stop.', IW, { size: 24, weight: 700, fill: C.brand });
    svg += note.svg;
    return { svg, height: 2 * bh + gapY + 40 + note.height };
  }
);

// 3. What to automate first ---------------------------------------------------------------
const order = compose(
  {
    kicker: 'Where to start',
    title: 'What to automate first, for a small team',
    subtitle: 'Start where leads are lost today. Add nurture and reporting once every lead is answered.',
  },
  (top) => {
    const rows = [
      ['Capture every lead in one CRM', 'Forms, calls, chat and ads land in one place, with source and consent recorded.', 'Both'],
      ['Reply and assign at once', 'An instant acknowledgement, an owner and a task, so nobody waits for an inbox check.', 'Sales'],
      ['Follow-up reminders for reps', 'Tasks and one-to-one sequences that stop when the person replies.', 'Sales'],
      ['Nurture leads who are not ready', 'Useful emails to people who agreed to them, with a clear way back to sales.', 'Marketing'],
      ['Report from source to sale', 'Which source produced customers, not just form fills.', 'Both'],
    ];
    const rh = 180;
    const gap = 22;
    let svg = '';
    rows.forEach(([t, s, tag], i) => {
      const y = top + i * (rh + gap);
      svg += rect(PAD, y, IW, rh, { fill: i % 2 ? C.secondary : C.paper });
      svg += numCircle(PAD + 60, y + rh / 2, i + 1, { r: 28 });
      const tagW = 170;
      svg += text(PAD + 120, y + 56, t, { size: 28, weight: 700 });
      const sub = textBlock(PAD + 120, y + 96, s, IW - 120 - tagW - 30, { size: 22, fill: C.muted });
      if (96 + sub.height + 10 > rh) throw new Error(`order overflow: ${t}`);
      svg += sub.svg;
      svg += text(PAD + IW - 30, y + 56, tag, { size: 22, weight: 700, fill: C.brand, anchor: 'end' });
    });
    return { svg, height: rows.length * (rh + gap) - gap };
  }
);

// Open Graph ---------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Sales Automation vs Marketing Automation', 1060, { size: 62, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'What each one does, where the handoff sits, what to automate first.', 1060, { size: 28, fill: C.muted });
    const y = 425;
    const cw = 500;
    const a = box(70, y, cw, 175, 'Marketing automation', 'People who are not ready to buy yet.', { titleSize: 30, subSize: 22, fill: C.secondary, stroke: C.secondary });
    const g = box(70 + cw + 60, y, cw, 175, 'Sales automation', 'Active deals and the reps working them.', { titleSize: 30, subSize: 22, fill: C.brandSoft, stroke: C.brandSoft });
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      `<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C.muted}"/></marker></defs>` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) +
      `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + sub.svg + a + g +
      arrow(70 + cw + 8, y + 87, 70 + cw + 52, y + 87) +
      `</svg>`
    );
  },
};

const H2 = {
  lifecycle: 'Sales automation vs marketing automation: the short answer',
  handoff: 'The handoff: where most pipelines leak',
  order: 'What to automate first',
};

const page = {
  slug: 'blog/sales-automation-vs-marketing-automation',
  contentDir: 'content/seo-content/blog-sales-automation-vs-marketing-automation-seo',
  images: [
    { file: 'lifecycle.webp', heading: H2.lifecycle, w: W, h: lifecycle.h, svg: lifecycle.svg,
      alt: 'Where sales and marketing automation work in the lead lifecycle: marketing automation covers subscribers, leads and marketing qualified leads with segments, nurture emails, scoring and campaign reports; at the handoff the lead passes to sales automation, which covers sales qualified leads, opportunities and new customers with rep tasks, one-to-one sequences, stage updates and quotes; after the sale, onboarding, check-ins, renewals and referrals use both.' },
    { file: 'handoff.webp', heading: H2.handoff, w: W, h: handoff.h, svg: handoff.svg,
      alt: 'A handoff rule both systems can read: a ready signal such as a score or a request for a call, the CRM stage changes to marketing qualified, a rep is assigned and alerted with the history, the rep accepts the lead as sales qualified or returns it to nurture with a reason, bulk marketing emails pause while the rep is in conversation, and the outcome is recorded so scoring can improve.' },
    { file: 'order.webp', heading: H2.order, w: W, h: order.h, svg: order.svg,
      alt: 'What to automate first for a small team: one, capture every lead in one CRM with source and consent; two, reply and assign at once; three, follow-up reminders and one-to-one sequences for reps that stop on reply; four, nurture leads who are not ready with emails they agreed to; five, report from source to sale.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Sales Automation vs Marketing Automation, a Clickmasters guide: marketing automation works with people not ready to buy; sales automation works with active deals.' },
  ],
};

export default page;
