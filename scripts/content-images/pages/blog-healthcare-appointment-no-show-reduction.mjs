// scripts/content-images/pages/blog-healthcare-appointment-no-show-reduction.mjs
// Diagrams for /blog/healthcare-appointment-no-show-reduction (content/blog/healthcare-appointment-no-show-reduction.ts).
// 1280px canvas for the article column. No statistics, no reminder timings, no vendor names, no patient data, no
// company claims. Keep the `height` value in the article file in sync (1920 * h / 1280; generate.mjs prints the files).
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

// Text block centred vertically in a row of height h starting at top.
function midText(x, top, h, str, maxW, opts) {
  const probe = textBlock(x, 0, str, maxW, opts);
  const first = top + (h - probe.height) / 2 + opts.size * 0.95;
  return textBlock(x, first, str, maxW, opts).svg;
}

// 1. The attendance workflow: main path on the left, the exit paths on the right ------------------
const flow = compose(
  {
    kicker: 'Appointment attendance workflow',
    title: 'From booking to attendance, with every exit path.',
    subtitle: 'The main path runs down the left. Each step has a defined way out on the right.',
  },
  (top) => {
    let svg = '';
    const steps = [
      ['Appointment booked', 'Confirmation sent with the time, place and how to change it', 'Contact details missing or wrong', 'Front desk task to correct them before reminders start'],
      ['Reminders scheduled', 'Timing and channel set by appointment type and patient preference', 'Appointment changed or cancelled', 'Pending reminders are withdrawn or rescheduled'],
      ['Patient replies', 'Confirm, reschedule or cancel, by reply, link, call or chat', 'No reply', 'One follow-up, then a staff call list'],
      ['Reply recorded, schedule updated', 'Status changes only when the scheduling system accepts it', 'Unclear, clinical or upset reply', 'Routed to staff; nothing changed automatically'],
      ['Released slot offered', 'Eligible waitlist patients offered the slot under clinic rules', 'Cancellation not yet confirmed', 'Slot stays held; no one is offered it'],
      ['Attendance recorded', 'Arrived, no-show or late cancellation, measured by appointment', 'Patient did not attend', 'Follow-up with an easy way to rebook'],
    ];
    const leftW = 560;
    const gap = 30;
    const rightW = IW - leftW - gap;
    const rowH = 132;
    const rowGap = 40;
    const xR = PAD + leftW + gap;
    svg += text(PAD, top + 22, 'MAIN PATH', { size: 19, weight: 700, fill: C.ok });
    svg += text(xR, top + 22, 'WHEN THIS HAPPENS', { size: 19, weight: 700, fill: C.brand });
    let y = top + 44;
    steps.forEach(([title, detail, when, then], i) => {
      svg += rect(PAD, y, leftW, rowH, { fill: C.okSoft, stroke: 'none', r: 14 });
      svg += numCircle(PAD + 40, y + 44, i + 1, { r: 22 });
      svg += text(PAD + 78, y + 52, title, { size: 25, weight: 700 });
      svg += textBlock(PAD + 78, y + 86, detail, leftW - 100, { size: 20, fill: C.muted }).svg;
      svg += `<line x1="${PAD + leftW}" y1="${y + rowH / 2}" x2="${xR}" y2="${y + rowH / 2}" stroke="${C.brand}" stroke-width="3" stroke-dasharray="6 6"/>`;
      svg += rect(xR, y, rightW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
      svg += textBlock(xR + 24, y + 42, when, rightW - 48, { size: 21, weight: 700, fill: C.brand }).svg;
      svg += midText(xR + 24, y + 56, rowH - 64, then, rightW - 48, { size: 20, fill: C.ink });
      y += rowH;
      if (i < steps.length - 1) {
        svg += arrow(PAD + leftW / 2, y + 4, PAD + leftW / 2, y + rowGap - 6);
        y += rowGap;
      }
    });
    y += 34;
    svg += box(PAD, y, IW, 132, 'Measure attendance, not messages sent.', 'Sent, delivered, replied, confirmed and attended are five different numbers.', { fill: C.secondary, stroke: C.secondary, titleSize: 25, subSize: 21 });
    y += 132;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Healthcare Appointment No-Show Reduction', 1060, { size: 56, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Reminders, patient replies, schedule updates and refilled slots.', 1060, { size: 27, fill: C.muted });
    const y = 430;
    const items = [
      ['Remind', C.secondary],
      ['Capture the reply', C.okSoft],
      ['Update and refill', C.brandSoft],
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
  'Appointment attendance workflow: six steps from booking to recorded attendance, each with its exit path, such as correcting contact details, withdrawing reminders after a change, following up when there is no reply, routing unclear or clinical replies to staff, holding a slot until the cancellation is confirmed, and offering a rebooking after a missed visit.';

const page = {
  slug: 'blog/healthcare-appointment-no-show-reduction',
  contentDir: 'content/seo-content/blog-healthcare-appointment-no-show-reduction-seo',
  images: [
    { file: 'attendance-flow.webp', heading: 'How an automated appointment reminder workflow works', w: W, h: flow.h, svg: flow.svg, alt: FLOW_ALT },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Healthcare Appointment No-Show Reduction, a Clickmasters guide: remind, capture the reply, update and refill.' },
  ],
};

export default page;
