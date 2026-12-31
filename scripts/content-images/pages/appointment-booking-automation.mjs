// scripts/content-images/pages/appointment-booking-automation.mjs
// Diagrams for /solutions/appointment-booking-automation (content/Solutions/appointment-booking-automation.ts).
// Every diagram shows content from the page itself; no company claims beyond the published process.
// Heights are computed from content; keep the `fig(..., height)` values in the page file in sync.
import { C, frame, box, sequence, decisionChain, table, text, rect, arrow, pill, textBlock, SERIF } from '../lib.mjs';

const W = 1920;
const PAD = 80;

/** Two-pass compose: measure the header, build the body, then size the canvas. */
function compose(head, body) {
  const { top } = frame({ ...head, h: 1000 });
  const b = body(top);
  const h = Math.ceil(top + b.height + 130);
  const f = frame({ ...head, h });
  return { h, svg: () => f.svg(b.svg) };
}

// 1. Booking lifecycle ------------------------------------------------------------
const LANES = [
  {
    label: 'GETTING BOOKED',
    steps: [
      ['Request', 'Website, chat, phone, email or text.'],
      ['Qualify', 'Intake questions; urgent cases to a person.'],
      ['Offer', 'Real open slots, by your booking rules.'],
      ['Book', 'Written to the calendar and the CRM.'],
      ['Confirm', 'Details, location and how to change.'],
    ],
    person: 1,
  },
  {
    label: 'KEEPING THE SLOT',
    steps: [
      ['Remind', 'Email, text or WhatsApp, with consent.'],
      ['Change', 'Reschedule or cancel within your rules.'],
      ['Refill', 'Freed slot offered to the waitlist.'],
      ['Attend', 'Your team marks attended or no-show.'],
      ['Follow up', 'Rebook, next visit, review request.'],
    ],
    person: 3,
  },
];
const lifecycle = compose(
  {
    kicker: 'Appointment booking automation',
    title: 'From request to rebooking',
    subtitle: 'One calendar of record, your booking rules, a person where judgment is needed.',
  },
  (top) => {
    const n = 5;
    const gap = 40;
    const colW = (W - PAD * 2 - gap * (n - 1)) / n;
    const bh = 220;
    const labelH = 56;
    const laneGap = 50;
    let svg = '';
    LANES.forEach((lane, li) => {
      const y0 = top + li * (labelH + bh + laneGap);
      svg += pill(PAD, y0, lane.label, { size: 20 }).svg;
      lane.steps.forEach(([t, d], i) => {
        const x = PAD + i * (colW + gap);
        const y = y0 + labelH;
        const person = i === lane.person;
        svg += box(x, y, colW, bh, t, d, { titleSize: 30, subSize: 24, fill: person ? C.brandSoft : C.paper });
        if (person) {
          const tagOpts = { size: 16, fill: C.brand, color: C.paper };
          const tw = pill(0, 0, 'PERSON', tagOpts).w;
          svg += pill(x + colW - 20 - tw, y + 20, 'PERSON', tagOpts).svg;
        }
        if (i < n - 1) svg += arrow(x + colW + 4, y + bh / 2, x + colW + gap - 4, y + bh / 2);
      });
    });
    const ly = top + 2 * (labelH + bh) + laneGap + 40;
    const lh = 110;
    svg += rect(PAD, ly, W - PAD * 2, lh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ly + 48, 'Built on the calendar and CRM your team already uses', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Google Calendar, Outlook and Bookings, Calendly, Cal.com, HubSpot. AI only offers slots that are really free.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Readiness questions ---------------------------------------------------------
const readiness = compose(
  {
    kicker: 'Are you ready?',
    title: 'Five questions before automating bookings',
    subtitle: 'Ask them in this order before choosing any tool.',
  },
  (top) => {
    const items = [
      { q: 'Is availability kept in more than one place?', yes: 'One calendar of record first', yesNote: 'Then sync everything to it' },
      { q: 'Are the booking rules only in someone\'s head?', yes: 'Write them down', yesNote: 'Durations, buffers, notice, who does what' },
      { q: 'Does most work need a quote or triage first?', yes: 'Qualify, then book', yesNote: 'Or request-to-book with approval' },
      { q: 'Do you take only a few bookings a week?', yes: 'A booking link is enough', yesNote: 'No workflow needed yet' },
      { q: 'Do bookings involve health or other sensitive data?', yes: 'Check consent and data terms', yesNote: 'Before any tool is chosen' },
    ];
    const rowH = 140;
    const gap = 36;
    return { svg: decisionChain({ x: PAD, y: top, w: W - PAD * 2, items, rowH, gap, qW: 900 }), height: items.length * (rowH + gap) - gap };
  }
);

// 3. Process phases -------------------------------------------------------------
const process = compose(
  {
    kicker: 'Our process',
    title: 'Six phases from audit to live, each with a gate',
    subtitle: 'Booking rules and message wording are approved before anything is built. Timelines are set in the proposal.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Channels, booking volumes, calendars, no-shows, who books what.', foot: 'Gate: first booking type agreed' },
      { title: 'Strategy & design', subtitle: 'Booking rules, routing, intake, reminders, consent, hand-offs.', foot: 'Gate: rules approved in writing' },
      { title: 'Development', subtitle: 'Booking flows, sync and messages built in your accounts.', foot: 'Gate: books from test data' },
      { title: 'Testing', subtitle: 'Clashes, time zones, changes, cancellations, every channel.', foot: 'Gate: team signs off' },
      { title: 'Deployment', subtitle: 'One booking type or location at a time; old links retired.', foot: 'Gate: owner and alerts live' },
      { title: 'Monitoring', subtitle: 'No-shows, late changes, failed syncs, unanswered requests.', foot: 'Ongoing: next booking type' },
    ];
    const boxH = 290;
    const gapY = 70;
    return { svg: sequence({ x: PAD, y: top, w: W - PAD * 2, steps, perRow: 3, boxH, gapY }), height: 2 * boxH + gapY };
  }
);

// 4. Failure modes --------------------------------------------------------------
const failures = compose(
  {
    kicker: 'Failure modes',
    title: 'Three mistakes that get booking automation bypassed',
    subtitle: 'What happens, and the control that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Two places for availability', 'The online diary and the real one disagree, and two people turn up for one slot.', 'One calendar of record, two-way sync, and a final check at the moment of booking.'],
        ['Reminders with no way out', 'People who cannot come simply do not, and the slot is lost.', 'A reschedule or cancel link in every reminder; freed slots offered to the waitlist.'],
        ['Booking without context', 'Wrong service, wrong length or wrong person, and a wasted visit.', 'Intake questions set service, duration and staff; urgent cases go to a person.'],
      ],
      size: 26,
      headSize: 22,
      pad: 26,
    });
    return { svg: t.svg, height: t.height };
  }
);

// 5. Open Graph -----------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION', { size: 18 });
    const title = textBlock(70, 210, 'Appointment Booking Automation', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Bookings from every channel into one calendar, with reminders, easy rescheduling and freed slots offered back out.', 1000, { size: 28, fill: C.muted });
    const chips = ['Google Calendar', 'Outlook', 'Calendly', 'Cal.com', 'Your CRM'];
    let cx = 70;
    let chipSvg = '';
    for (const c of chips) {
      const ch = pill(cx, 500, c, { size: 22, fill: C.secondary, color: C.ink });
      chipSvg += ch.svg;
      cx += ch.w + 14;
    }
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) +
      `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
      p.svg + title.svg + sub.svg + chipSvg +
      `</svg>`
    );
  },
};

const ALT = {
  lifecycle: 'Appointment booking automation from request to rebooking. Getting booked: a request arrives by website, chat, phone, email or text; intake questions qualify it and urgent cases go to a person; real open slots are offered by your booking rules; the booking is written to the calendar and the CRM; and a confirmation goes out with the details and how to change. Keeping the slot: reminders by email, text or WhatsApp with consent; reschedule or cancel within your rules; freed slots offered to the waitlist; your team marks the appointment attended or no-show; and a follow-up offers rebooking, the next visit or a review request.',
  readiness: 'Five questions before automating bookings: if availability is kept in more than one place, set one calendar of record first; if the booking rules are only in someone\'s head, write down durations, buffers, notice periods and who does what; if most work needs a quote or triage first, qualify before booking or use request-to-book with approval; if you take only a few bookings a week, a booking link is enough; and if bookings involve health or other sensitive data, check consent and data terms before choosing a tool.',
  process: 'Six phases of an appointment booking automation project with the gate after each: discovery (channels, volumes, calendars, no-shows and who books what), strategy and design (booking rules, routing, intake, reminders, consent and hand-offs approved in writing), development (booking flows, sync and messages built in your accounts), testing of clashes, time zones, changes, cancellations and every channel (team signs off), deployment one booking type or location at a time, and monitoring of no-shows, late changes, failed syncs and unanswered requests.',
  failures: 'Three common booking automation mistakes: two places for availability, avoided with one calendar of record, two-way sync and a final check at booking; reminders with no way out, avoided with a reschedule or cancel link in every reminder and freed slots offered to the waitlist; and booking without context, avoided with intake questions that set service, duration and staff, and urgent cases sent to a person.',
};

const H2 = {
  lifecycle: 'What Appointment Booking Automation Covers: From Request to Rebooking',
  readiness: 'Is Your Booking Process Ready to Automate? Five Questions',
  process: 'How We Build Appointment Booking Automation: Six Phases, Each With a Gate',
  failures: 'Three Common Booking Automation Mistakes and How to Avoid Them',
};

const page = {
  slug: 'solutions/appointment-booking-automation',
  contentDir: 'content/seo-content/appointment-booking-automation-seo',
  images: [
    { file: 'booking-lifecycle.webp', heading: H2.lifecycle, w: W, h: lifecycle.h, svg: lifecycle.svg, alt: ALT.lifecycle },
    { file: 'readiness-questions.webp', heading: H2.readiness, w: W, h: readiness.h, svg: readiness.svg, alt: ALT.readiness },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Appointment Booking Automation by Clickmasters: bookings from every channel into one calendar, with reminders, easy rescheduling and freed slots offered back out.' },
  ],
};

export default page;
