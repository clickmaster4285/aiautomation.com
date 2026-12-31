// scripts/content-images/pages/blog-customer-onboarding-automation.mjs
// Diagrams for /blog/customer-onboarding-automation (content/blog/customer-onboarding-automation.ts).
// 1280px canvas for the article column. No statistics, no company claims. Keep the `height` value in the article file
// in sync (1920 * h / 1280; generate.mjs prints the files).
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

// 1. The onboarding workflow: eleven stages and what each passes on ---------------------------------
const workflow = compose(
  {
    kicker: 'Customer onboarding automation',
    title: 'From signed deal to ready-to-serve customer.',
    subtitle: 'Eleven stages, and the information each one must hand to the next.',
  },
  (top) => {
    let svg = '';
    const startH = 140;
    svg += box(PAD, top, IW, startH, 'Starts: deal won, agreement signed or customer confirmed', 'One reliable event, recorded once', { fill: C.secondary, stroke: C.secondary, titleSize: 26, subSize: 21 });
    let y = top + startH + 20;
    svg += arrow(PAD + IW / 2, y, PAD + IW / 2, y + 34);
    y += 50;
    const rows = [
      ['Handoff', 'Scope, promises, contacts, deal value'],
      ['Customer record', 'One verified customer ID'],
      ['Welcome', 'Named contact and the next steps'],
      ['Intake', 'Answers mapped to fields'],
      ['Documents', 'Files received, gaps listed'],
      ['Checks', 'Signed, paid, approved: yes or no'],
      ['Setup', 'Folder, workspace and accounts linked'],
      ['Team', 'Owner and tasks with dates'],
      ['Kickoff', 'Meeting booked, agenda drafted'],
      ['Tracking', 'Status, overdue items, exceptions'],
      ['First value', 'Milestone met, handed to account owner'],
    ];
    const labelW = 330;
    const colW = IW - labelW - 20;
    const rowH = 76;
    const gap = 10;
    svg += text(PAD + labelW + 20, y + 22, 'PASSES TO THE NEXT STAGE', { size: 19, weight: 700, fill: C.ok });
    y += 40;
    rows.forEach(([stage, out], i) => {
      svg += rect(PAD, y, labelW, rowH, { fill: C.secondary, stroke: 'none', r: 12 });
      svg += numCircle(PAD + 38, y + rowH / 2, i + 1, { r: 21 });
      svg += text(PAD + 74, y + rowH / 2 + 9, stage, { size: 25, weight: 700 });
      svg += rect(PAD + labelW + 20, y, colW, rowH, { fill: C.okSoft, stroke: 'none', r: 12 });
      svg += textBlock(PAD + labelW + 44, y + 46, out, colW - 48, { size: 23, fill: C.ink }).svg;
      y += rowH + gap;
    });
    y += 20;
    svg += arrow(PAD + IW / 2, y, PAD + IW / 2, y + 34);
    y += 50;
    svg += box(PAD, y, IW, startH, 'Ends: setup done, owner clear, first milestone reached', 'Not when the welcome email goes out', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 26, subSize: 21 });
    y += startH;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Customer Onboarding Automation', 1060, { size: 60, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From signed deal to a ready-to-serve customer, without the chasing.', 1060, { size: 27, fill: C.muted });
    const y = 420;
    const items = [
      ['Handoff', C.secondary],
      ['Intake and setup', C.okSoft],
      ['First value', C.brandSoft],
    ];
    const gap = 20;
    const bw = (1060 - gap * 2) / 3;
    let boxes = '';
    items.forEach(([t, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 130, t, '', { titleSize: 28, fill: f, stroke: f, center: true });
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

const page = {
  slug: 'blog/customer-onboarding-automation',
  contentDir: 'content/seo-content/blog-customer-onboarding-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'Map the customer onboarding workflow, stage by stage', w: W, h: workflow.h, svg: workflow.svg,
      alt: 'A customer onboarding workflow in eleven stages, from a won deal or signed agreement to the first delivery milestone, showing the information each stage passes to the next.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Customer Onboarding Automation, a Clickmasters guide: handoff, intake and setup, first value.' },
  ],
};

export default page;
