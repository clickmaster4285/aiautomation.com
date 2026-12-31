// scripts/content-images/pages/hubspot-automation.mjs
// Diagrams for /platforms/hubspot-automation-services (content/Platforms/hubspot-automation-service.ts).
// Every diagram shows content from the page itself; no company claims beyond the published process.
// Heights are computed from content; keep the `fig(..., height)` values in the page file in sync.
import { C, frame, box, sequence, table, text, rect, arrow, pill, textBlock, SERIF } from '../lib.mjs';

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

// 1. Anatomy of a well-run HubSpot setup ------------------------------------------------
const LANES = [
  {
    label: 'THE WORKFLOW',
    steps: [
      ['Enroll', 'Triggers decide which records enter.', ''],
      ['Re-enroll & exit', 'Who can re-enter, and who leaves.', ''],
      ['Branch', 'Each record routed by its data.', ''],
      ['Act', 'Properties, tasks, owners, notifications.', ''],
      ['Code & webhooks', 'Reach other systems.', 'DATA HUB'],
    ],
  },
  {
    label: 'AROUND THE WORKFLOWS',
    steps: [
      ['Meanings', 'Lifecycle, lead status, deal stage agreed.', ''],
      ['Source of truth', 'One system owns each synced field.', ''],
      ['Owner', 'A named owner and written purpose.', ''],
      ['Alerts', 'Errors and sync failures reach a person.', ''],
      ['Test first', 'Changes tried on a few records.', ''],
    ],
  },
];
const anatomy = compose(
  {
    kicker: 'HubSpot automation',
    title: 'What goes into a well-run HubSpot setup',
    subtitle: 'Workflows are only half of it. Clear meanings, owners and sources of truth keep them from fighting each other.',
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
        if (li === 0 && i < n - 1) svg += arrow(x + colW + 4, y + bh / 2, x + colW + gap - 4, y + bh / 2);
      });
    });
    const ly = top + 2 * (labelH + bh) + laneGap + 40;
    const lh = 110;
    svg += rect(PAD, ly, W - PAD * 2, lh, { fill: C.ink, stroke: C.ink });
    svg += text(W / 2, ly + 48, 'Built in your HubSpot portal, within your editions', { size: 32, weight: 700, fill: C.paper, anchor: 'middle', family: SERIF });
    svg += text(W / 2, ly + 86, 'Workflows switched off before anything is deleted, and every change documented.', { size: 24, fill: '#D9D6D6', anchor: 'middle' });
    return { svg, height: 2 * (labelH + bh) + laneGap + 40 + lh };
  }
);

// 2. Portal audit checks ------------------------------------------------------------
const audit = compose(
  {
    kicker: 'Portal audit',
    title: 'Six checks in every HubSpot portal audit',
    subtitle: 'What we look at, and the problems each check usually finds. Risks first, then waste, then improvements.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [420, 670, 670],
      columns: ['Check', 'What we look at', 'What it often finds'],
      rows: [
        ['Workflows', 'Which are on, what they do, who owns them', 'Overlaps, loops, workflows that enroll nothing'],
        ['Properties', 'Duplicates, values and which tools fill them', 'Two fields for one thing, inconsistent values'],
        ['Lifecycle stage', 'Every form, import, sync and workflow that sets it', 'Tools following different rules'],
        ['Connected apps', 'Permissions, what each writes, sync errors', 'Broad access, silent sync failures'],
        ['Users and access', 'Who can edit workflows, properties, apps', 'Former staff or agencies still with access'],
        ['Errors and limits', 'Workflow errors, webhooks, API and workflow limits', 'Failures nobody sees, limits nearly reached'],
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
    title: 'Six phases from audit to live workflows, each with a gate',
    subtitle: 'Property meanings, enrollment rules and sources of truth are agreed before anything is built.',
  },
  (top) => {
    const steps = [
      { title: 'Discovery & audit', subtitle: 'Your portal, editions, existing workflows and apps.', foot: 'Gate: scope agreed' },
      { title: 'Design', subtitle: 'Property meanings, enrollment rules, sources of truth.', foot: 'Gate: you approve the design' },
      { title: 'Build', subtitle: 'Workflows, code and integrations in your portal.', foot: 'Gate: runs on test records' },
      { title: 'Testing', subtitle: 'Real cases, re-enrollment, errors and edge cases.', foot: 'Gate: your team signs off' },
      { title: 'Launch', subtitle: 'Switched on one at a time; old ones off, not deleted.', foot: 'Gate: named owner' },
      { title: 'Monitoring', subtitle: 'Errors, sync failures, limits and changes.', foot: 'Ongoing: next process' },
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
    title: 'Three HubSpot mistakes that break routing and reports',
    subtitle: 'What happens, and the habit that prevents it.',
  },
  (top) => {
    const t = table({
      x: PAD,
      y: top,
      colW: [460, 640, 660],
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      rows: [
        ['Adding workflows without reading the portal', 'New workflows fight old ones. Records loop or get duplicate tasks.', 'Check what already touches the same records and properties first.'],
        ['Letting every tool set lifecycle stage', 'The funnel and reports stop matching reality.', 'Agree what each stage means and which tools may set it.'],
        ['Re-enrollment with no exit rules', 'Records repeat actions and get repeated emails or tasks.', 'Unenrollment triggers, suppression lists, tests on a few records.'],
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
    const title = textBlock(70, 210, 'HubSpot Automation Services', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 210 + title.height + 20, 'HubSpot workflows, lifecycle stages and integrations audited, fixed and built in your portal.', 1000, { size: 28, fill: C.muted });
    const chips = ['Audits', 'Workflows', 'Lifecycle', 'Integrations'];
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
  anatomy: 'Anatomy of a well-run HubSpot automation setup: enrollment triggers decide which records enter; re-enrollment and unenrollment rules decide who can re-enter and who leaves; branches route each record; actions set properties, create tasks, rotate owners and notify; custom code and webhooks reach other systems on Data Hub Professional or Enterprise. Around the workflows: lifecycle stage, lead status and deal stage each have one agreed meaning; each synced field has one source of truth; each workflow has a named owner and a written purpose; errors and sync failures reach a person; and changes are tested on a few records before they go live.',
  audit: 'Six checks in a HubSpot portal audit and what each one finds: workflows that overlap, loop or no longer enroll anything; duplicate properties and fields filled by several tools; lifecycle stage set by different tools with different rules; connected apps with broad permissions or sync errors; former staff or agencies who can still edit workflows; and workflow errors, failed webhooks and limits close to being reached.',
  process: 'Six phases of a HubSpot automation project with the gate after each: discovery and audit review the portal, editions and existing workflows (gate: scope agreed); design sets property meanings, enrollment rules and sources of truth (gate: you approve the design); build creates workflows, code and integrations in your portal, named and owned (gate: runs on test records); testing covers real cases, re-enrollment, errors and edge cases (gate: your team signs off); launch switches workflows on one at a time with old ones turned off but kept (gate: named owner); and monitoring checks errors, sync failures and limits.',
  failures: 'Three common HubSpot automation mistakes: adding workflows without reading the portal, so new workflows fight old ones and records loop or get duplicate tasks, avoided by auditing what already touches the same records and properties; letting every tool set lifecycle stage, so the funnel and reports stop matching reality, avoided by agreeing what each stage means and which tools may set it; and switching on re-enrollment without exit rules, so records repeat actions and receive repeated emails or tasks, avoided with unenrollment triggers, suppression lists and tests on a few records.',
};

const H2 = {
  anatomy: 'What a HubSpot Automation Consultant Does That a Quick Workflow Does Not',
  audit: 'HubSpot Workflow Audits: Fixing a Portal That Has Grown Messy',
  process: 'How We Build HubSpot Automation: Six Phases, Each With a Gate',
  failures: 'Three HubSpot Automation Mistakes That Break Routing and Reports',
};

const page = {
  slug: 'platforms/hubspot-automation-services',
  contentDir: 'content/seo-content/hubspot-automation-seo',
  images: [
    { file: 'portal-anatomy.webp', heading: H2.anatomy, w: W, h: anatomy.h, svg: anatomy.svg, alt: ALT.anatomy },
    { file: 'portal-audit.webp', heading: H2.audit, w: W, h: audit.h, svg: audit.svg, alt: ALT.audit },
    { file: 'process-phases.webp', heading: H2.process, w: W, h: process.h, svg: process.svg, alt: ALT.process },
    { file: 'failure-modes.webp', heading: H2.failures, w: W, h: failures.h, svg: failures.svg, alt: ALT.failures },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'HubSpot Automation Services by Clickmasters: HubSpot workflows, lifecycle stages and integrations audited, fixed and built in your portal.' },
  ],
};

export default page;
