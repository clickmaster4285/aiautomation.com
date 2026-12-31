// scripts/content-images/pages/healthcare-industry.mjs
// Diagrams for /industries/ai-automation-for-healthcare (content/Industries/healthcare.ts).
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

// 1. Where admin work piles up -----------------------------------------------------
const LANES = [
  {
    label: 'ALONG THE PATIENT JOURNEY',
    steps: [
      ['Referral', 'Arrives by fax or portal; logged.', 'AI'],
      ['Booking', 'Patient called or self-books.', ''],
      ['Intake', 'Forms sent, returned, chased.', 'RULES'],
      ['Coverage', 'Insurance details checked early.', ''],
      ['Reminders', 'Confirm, remind, rebook.', 'RULES'],
    ],
  },
  {
    label: 'IN THE BACK OFFICE',
    steps: [
      ['Prior auth', 'Packet prepared and tracked.', 'STAFF'],
      ['Claims', 'Submitted and status checked.', ''],
      ['Denials', 'Sorted by reason and worked.', 'AI'],
      ['Records', 'Requests answered on time.', 'RULES'],
      ['Reports', 'What is waiting, and where.', ''],
    ],
  },
];
const anatomy = compose(
  {
    kicker: 'AI automation for healthcare',
    title: 'Where administrative work piles up in healthcare',
    subtitle: 'Along the patient journey, and in the back office that pays for it. Both grow with patient volume.',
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
    svg += text(W / 2, ly + 48, 'Admin work only, in the systems you already use', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Diagnosis, triage, care advice and coverage decisions stay with clinicians and authorized staff.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. What to automate first ---------------------------------------------------------
const first = compose(
  {
    kicker: 'Choosing where to start',
    title: 'Six signals for what to automate first',
    subtitle: 'Score your organization against all six. Where several point to the same process, start there.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [440, 660, 660],
      columns: ['Signal', 'What you see', 'Usually automate'],
      rows: [
        ['Re-keying', 'The same patient or referral details typed into several systems', 'A connection between the systems'],
        ['Chasing', 'Hours spent calling patients for forms or payers for status', 'Automated requests and status collection'],
        ['Fax and paper intake', 'Referrals and records sorted by hand from the fax tray', 'Document reading, with staff confirming'],
        ['Deadlines from memory', 'Records requests and authorization dates in one person\'s head', 'Tracked due dates, owners and alerts'],
        ['Unanswered calls', 'Booking calls go to voicemail when the desk is busy', 'Admin call handling; clinical calls to staff'],
        ['Missing reports', 'Nobody can say how many referrals or claims are stuck', 'Reports built from your own systems'],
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
    subtitle: 'Vendor agreements, access and wording are approved before anything touches live patient data.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery', subtitle: 'Where staff time goes, the systems involved, the data each step needs.', foot: 'Gate: first process agreed' },
      { title: 'Design', subtitle: 'Data flow, vendor agreements, approvals and message wording.', foot: 'Gate: compliance lead approves' },
      { title: 'Build', subtitle: 'In your systems, with test data only.', foot: 'Gate: runs on test cases' },
      { title: 'Testing', subtitle: 'Past cases, edge cases, failures and hand-offs to staff.', foot: 'Gate: your staff sign off' },
      { title: 'Launch', subtitle: 'One site or team first, alongside the old process.', foot: 'Gate: owner and alerts on' },
      { title: 'Monitoring', subtitle: 'Errors, hand-offs, access and running costs.', foot: 'Ongoing: next process' },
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
    title: 'Three mistakes that put patients and data at risk',
    subtitle: 'What happens, and the habit that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Patient data in a tool with no BAA', 'Protected health information flows through a vendor with no agreement.', 'Check every vendor first; keep patient data out of tools that will not sign.'],
        ['Letting automation answer clinical questions', 'Patients get care advice or coverage judgements from a machine.', 'Route anything clinical to staff; decisions stay with qualified people.'],
        ['Automating a process each site runs differently', 'The workflow breaks at every site that does it another way.', 'Agree one process and its required fields first; launch at one site.'],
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
    const title = textBlock(70, 210, 'AI Automation for Healthcare', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'Administrative work first: referrals, authorizations, claims and records. Clinical decisions stay with people.', 1000, { size: 28, fill: C.muted });
    const chips = ['Referrals', 'Prior authorization', 'Claims', 'Records requests'];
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
  anatomy: 'Where administrative work piles up in healthcare. Along the patient journey: a referral arrives and is logged; the patient is booked; intake forms are sent and chased; coverage is checked before the visit; and reminders and follow-ups go out. In the back office: prior authorization packets are prepared and tracked; claims are submitted and checked; denials are sorted and worked; records requests are answered within legal deadlines; and reports show what is waiting. Diagnosis, triage, care advice and coverage decisions stay with clinicians and authorized staff.',
  first: 'Six signals for choosing what to automate first in a healthcare organization. Re-keying the same details into several systems suggests a connection between them. Chasing patients for forms or payers for status suggests automated requests and status collection. Fax and paper intake suggests document reading with staff confirmation. Deadlines tracked from memory, such as records requests and authorization expiry dates, suggest tracked due dates and alerts. Unanswered administrative calls suggest call handling that routes anything clinical to staff. Missing reports suggest reporting built from your own systems.',
  process: 'Six phases of a healthcare automation project with the gate after each: discovery maps where staff time goes, the systems involved and the data each step needs (gate: first process agreed); design sets the data flow, vendor agreements, approvals and message wording (gate: your compliance lead approves); build works in your systems with test data (gate: runs on test cases); testing uses past cases, edge cases and failures (gate: your staff sign off); launch starts with one site or team alongside the old process (gate: named owner and alerts on); and monitoring tracks errors, hand-offs, access and costs.',
  failures: 'Three common healthcare automation mistakes: sending patient data through a tool with no business associate agreement, avoided by checking every vendor before it touches protected health information and keeping data out of tools that will not sign one; letting automation answer clinical questions or make coverage judgements, avoided by routing anything clinical to staff and keeping decisions with qualified people; and automating a process each site runs differently, avoided by agreeing one process and its required fields first and launching at one site.',
};

const H2 = {
  anatomy: 'Where Administrative Work Piles Up in Healthcare',
  first: 'What to Automate First: Follow the Re-Keying and the Chasing',
  process: 'How We Automate Healthcare Admin: Six Phases, Each With a Gate',
  failures: 'Three Healthcare Automation Mistakes That Put Patients and Data at Risk',
};

const page = {
  slug: 'industries/ai-automation-for-healthcare',
  contentDir: 'content/seo-content/healthcare-industry-seo',
  images: [
    { file: 'admin-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'first-automation.webp', heading: H2.first, w: W, h: first.h, svg: first.svg, alt: ALT.first },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Automation for Healthcare by Clickmasters: administrative work first, from referrals and prior authorization to claims and records requests, with clinical decisions kept with people.' },
  ],
};

export default page;
