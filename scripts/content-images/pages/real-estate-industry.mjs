// scripts/content-images/pages/real-estate-industry.mjs
// Diagrams for /industries/ai-automation-for-real-estate (content/Industries/real-estate.ts).
// Every diagram shows content from the page itself; no company claims beyond the published process.
// Heights are computed from content; keep the `fig(..., height)` values in the page file in sync.
import { C, frame, box, sequence, table, text, rect, pill, textBlock, SERIF } from '../lib.mjs';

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

// 1. Where work piles up -------------------------------------------------------------
const LANES = [
  {
    label: 'SALES',
    steps: [
      ['Enquiry', 'Answered and logged at once.', 'RULES'],
      ['Routing', 'To an agent by your rules.', 'RULES'],
      ['Showing', 'Booked and confirmed.', ''],
      ['Agreement', 'Signed before the tour.', 'AGENT'],
      ['Contract', 'Deadlines and documents.', 'AGENT'],
    ],
  },
  {
    label: 'RENTALS',
    steps: [
      ['Viewing', 'Requests answered, booked.', 'RULES'],
      ['Application', 'Complete, then screened.', 'PERSON'],
      ['Lease', 'Signed, move-in set.', ''],
      ['Maintenance', 'Triaged, sent to vendors.', 'RULES'],
      ['Renewal', 'Notices and owner reports.', 'PERSON'],
    ],
  },
];
const anatomy = compose(
  {
    kicker: 'AI automation for real estate',
    title: 'Where work piles up in a real estate business',
    subtitle: 'Sales, where each deal starts and ends, and rentals, where the same work comes round every month.',
  },
  (top) => {
    const n = 5;
    const gap = 40;
    const colW = (W - PAD * 2 - gap * (n - 1)) / n;
    const bh = 240;
    const labelH = 56;
    const laneGap = 50;
    let svg = '';
    LANES.forEach((lane, li) => {
      const y0 = top + li * (labelH + bh + laneGap);
      svg += pill(PAD, y0, lane.label, { size: 20 }).svg;
      lane.steps.forEach(([t, d, tag], i) => {
        const x = PAD + i * (colW + gap);
        const y = y0 + labelH;
        const hl = Boolean(tag);
        svg += box(x, y, colW, bh, t, d, { titleSize: 30, subSize: 24, fill: hl ? C.brandSoft : C.paper });
        if (tag) {
          const tagOpts = { size: 16, fill: C.brand, color: C.paper };
          const tw = pill(0, 0, tag, tagOpts).w;
          svg += pill(x + colW - 20 - tw, y + bh - 20 - 38, tag, tagOpts).svg;
        }
      });
    });
    const ly = top + 2 * (labelH + bh) + laneGap + 40;
    const lh = 110;
    svg += rect(PAD, ly, W - PAD * 2, lh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ly + 48, 'Built on the CRM and platforms you already use', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Prices, rents, offers, tenant decisions and wire instructions stay with licensed people.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. What to automate first ---------------------------------------------------------
const first = compose(
  {
    kicker: 'Choosing where to start',
    title: 'Six signals for what to automate first',
    subtitle: 'Score your business against all six. Where several point to the same process, start there.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [440, 660, 660],
      columns: ['Signal', 'What you see', 'Usually automate'],
      rows: [
        ['Leads waiting', 'Enquiries sit until an agent is free', 'Immediate logging, reply and routing'],
        ['Re-keying', 'Lead and deal details typed into several systems', 'A connection between the systems'],
        ['Booking by text', 'Back-and-forth messages for every showing', 'Self-booking against real availability'],
        ['Document chasing', 'Coordinators chasing the same documents per deal', 'Requests and reminders from a checklist'],
        ['Repeat questions', 'Tenants and owners ask the same things', 'Answers from approved content, person on hand'],
        ['Scattered requests', 'Maintenance by phone, email and text', 'One intake form with triage and work orders'],
      ],
      size: 26,
      headSize: 22,
      pad: 26,
    });
    return { svg: t.svg, height: t.height };
  }
);

// 3. Process phases -------------------------------------------------------------
const process = compose(
  {
    kicker: 'Our process',
    title: 'Six phases from audit to live, each with a gate',
    subtitle: 'Consent, wording and routing are approved before anything messages a real lead, buyer or tenant.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Lead sources, systems, deal and rental steps, licensed decisions.', foot: 'Gate: first process agreed' },
      { title: 'Design', subtitle: 'Data flow, routing, consent, message wording and approvals.', foot: 'Gate: broker or manager approves' },
      { title: 'Build', subtitle: 'In your accounts, with test leads and test units only.', foot: 'Gate: runs on test cases' },
      { title: 'Testing', subtitle: 'Past deals, edge cases, opt-outs and failures.', foot: 'Gate: agents and staff sign off' },
      { title: 'Launch', subtitle: 'One team, office or property group first, alongside the old way.', foot: 'Gate: owner and alerts on' },
      { title: 'Monitoring', subtitle: 'Response times, errors, opt-outs and running costs.', foot: 'Ongoing: next process' },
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
    title: 'Three mistakes that cost trust',
    subtitle: 'What happens, and the habit that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Texting every lead in the database', 'Old and bought leads get messages they never agreed to, and complaints follow.', 'Message only people who asked; record consent at the source; honour every opt-out.'],
        ['A chatbot that answers differently', 'Enquirers get different information, or are steered toward or away from areas.', 'One set of approved answers for everyone; suitability questions go to an agent.'],
        ['Payment details in deal updates', 'A fake "updated instructions" email looks like part of the normal flow.', 'Never send wiring details automatically; route any bank change to a person.'],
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
    const title = textBlock(70, 210, 'AI Automation for Real Estate', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Enquiries, showings, agreements, transactions and rentals automated. Prices, offers and decisions stay with people.', 1000, { size: 28, fill: C.muted });
    const chips = ['Lead routing', 'Showings', 'Buyer agreements', 'Maintenance'];
    let cx = 70;
    let chipSvg = '';
    for (const c of chips) {
      const ch = pill(cx, 520, c, { size: 22, fill: C.secondary, color: C.ink });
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
  anatomy: 'Where work piles up in a real estate business. Sales: an enquiry arrives and is answered and logged; the lead is routed by your rules; a showing is booked and confirmed; a written buyer agreement is signed before the tour, with terms set by the agent; and once under contract, deadlines, documents and closing are tracked. Rentals: viewing requests are answered and booked; applications are collected and screened, with a person deciding; leases are signed and move-in scheduled; maintenance requests are triaged and sent to vendors; and renewals and owner statements are prepared on schedule. Prices, rents, offers, tenant decisions and wire instructions stay with licensed people.',
  first: 'Six signals for choosing what to automate first in a real estate business. Leads waiting for a reply suggest immediate logging, acknowledgement and routing. Re-keying lead and deal details into several systems suggests a connection between them. Back-and-forth messages to book showings suggest self-booking against real availability. Chasing documents for each deal suggests automated requests and reminders from a checklist. Repeat tenant and owner questions suggest answers from approved content with a person on hand. Maintenance requests arriving by phone, email and text suggest one intake form with triage and vendor tasks.',
  process: 'Six phases of a real estate automation project with the gate after each: discovery maps lead sources, systems, deal and rental steps and the decisions that need a licensed person (gate: first process agreed); design sets data flow, routing, consent, message wording and approvals (gate: the broker or manager approves); build works in your accounts with test leads and test units (gate: runs on test cases); testing covers past deals, edge cases, opt-outs and failures (gate: agents and staff sign off); launch starts with one team, office or property group alongside the old process (gate: named owner and alerts on); and monitoring tracks response times, errors, opt-outs and running costs.',
  failures: 'Three common real estate automation mistakes: texting every lead in the database, including bought or old leads without consent, avoided by messaging only people who asked to hear from you, recording consent at the source and honouring every opt-out across all tools; letting a chatbot answer differently depending on who asks, or steer people toward areas, avoided by answering everyone from the same approved content and routing anything about suitability to an agent; and putting payment details in automated deal updates, avoided by never sending wiring instructions automatically and routing any message about changed bank details to a person.',
};

const H2 = {
  anatomy: 'Where Work Piles Up in a Real Estate Business',
  first: 'What to Automate First: Follow the Waiting and the Re-Keying',
  process: 'How We Automate Real Estate Work: Six Phases, Each With a Gate',
  failures: 'Three Real Estate Automation Mistakes That Cost Trust',
};

const page = {
  slug: 'industries/ai-automation-for-real-estate',
  contentDir: 'content/seo-content/real-estate-industry-seo',
  images: [
    { file: 'deal-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'first-automation.webp', heading: H2.first, w: W, h: first.h, svg: first.svg, alt: ALT.first },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Automation for Real Estate by Clickmasters: enquiries, showings, buyer agreements, transactions and rentals automated in the systems you already use, with prices, offers and decisions kept with people.' },
  ],
};

export default page;
