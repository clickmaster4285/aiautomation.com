// scripts/content-images/pages/blog-vendor-risk-monitoring-automation.mjs
// Diagrams for the vendor risk monitoring post (content/blog/vendor-risk-monitoring-automation.ts), 1280px canvas.
// 1. workflow: nine steps and who does each. 2. example: two signals, two linked cases (fictional).
// Keep the `height` values in the article file in sync (1920-wide derivative).
import fs from 'node:fs';
import { C, frame, box, text, rect, pill, textBlock, numCircle, SERIF } from '../lib.mjs';

const W = 1280;
const PAD = 80;
const IW = W - PAD * 2;

// Alt text lives in the article so the two never drift.
const article = fs.readFileSync(new URL('../../../content/blog/vendor-risk-monitoring-automation.ts', import.meta.url), 'utf8');
const altOf = (name) => article.match(new RegExp(`srcSet\\('${name}'\\),\\s+alt: '([^']+)'`))[1];

function compose(head, body) {
  const { top } = frame({ w: W, ...head, h: 1000 });
  const b = body(top);
  const h = Math.ceil(top + b.height + 130);
  return { h, svg: () => frame({ w: W, ...head, h }).svg(b.svg) };
}

const WHO = { rules: ['Rules', C.paper], both: ['Rules, then person', C.secondary], person: ['Person decides', C.okSoft] };

const workflow = compose(
  {
    kicker: 'Vendor risk monitoring',
    title: 'From risk signal to closed case',
    subtitle: 'Nine steps, and who does each one.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    let n = 0;
    const rowH = 88;
    const tagW = 250;
    [
      ['Find the right vendor', [
        ['Collect the signal', 'Notices, document dates, ratings, finance', 'rules'],
        ['Match it to one vendor record', 'By ID or domain, never by a similar name', 'both'],
        ['Group repeat alerts', 'Same vendor, same issue: same case', 'rules'],
      ]],
      ['Decide', [
        ['Check it and set the priority', 'Is it real, relevant and urgent?', 'person'],
      ]],
      ['Fix or accept', [
        ['Open a case', 'An internal owner and a due date', 'rules'],
        ['Request specific evidence', 'What was found, what is needed, by when', 'both'],
        ['Accept any remaining risk', 'Named approver, end date', 'person'],
      ]],
      ['Finish', [
        ['Verify the evidence', 'Right company, service and period', 'person'],
        ['Close and set the next review', 'Update the vendor record', 'rules'],
      ]],
    ].forEach(([name, steps]) => {
      svg += text(PAD, y + 26, name, { size: 25, weight: 700, fill: C.brand });
      y += 44;
      steps.forEach(([t, d, who]) => {
        const [label, fill] = WHO[who];
        n += 1;
        svg += rect(PAD, y, IW, rowH, { fill: C.paper, stroke: C.border, r: 14 });
        svg += numCircle(PAD + 46, y + rowH / 2, n, { r: 24 });
        svg += text(PAD + 94, y + 38, t, { size: 26, weight: 700 });
        svg += text(PAD + 94, y + 68, d, { size: 21, fill: C.muted });
        svg += rect(PAD + IW - tagW - 20, y + 20, tagW, rowH - 40, { fill, stroke: fill === C.paper ? C.border : 'none', r: 24 });
        svg += text(PAD + IW - tagW / 2 - 20, y + rowH / 2 + 7, label, { size: 20, weight: 700, anchor: 'middle' });
        y += rowH + 14;
      });
      y += 14;
    });
    svg += box(PAD, y, IW, 140, 'No match, or a feed goes quiet? Send it to a person.', 'Silence from a broken feed looks like good news.', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 28, subSize: 22 });
    y += 140;
    return { svg, height: y - top };
  }
);

const example = compose(
  {
    kicker: 'Illustrative example',
    title: 'One vendor, two signals, two linked cases',
    subtitle: 'A fictional payroll vendor, February to May 2027.',
  },
  (top) => {
    let svg = '';
    let y = top + 10;
    const h = 124;
    [
      ['Feb 1', 'A', 'Security report is out of date', 'Matched by vendor ID. Case A opens.', C.secondary],
      ['Feb 2', 'A', 'The same check fires again', 'Added to case A. No new ticket.', C.secondary],
      ['Feb 4', 'B', 'Email about a new subprocessor', 'Sent under the parent company name. A person confirms it.', C.brandSoft],
      ['Feb 12', 'A', 'Report for the wrong product', 'Rejected. The case stays open.', C.secondary],
      ['Feb 19', 'A', 'Right report, one weakness', 'Risk accepted until May 28 by the finance director.', C.okSoft],
      ['May 24', 'A', 'Proof of the fix arrives', 'Checked against the finding. Closed on May 26.', C.okSoft],
    ].forEach(([date, c, t, d, fill]) => {
      svg += text(PAD, y + h / 2 + 9, date, { size: 28, weight: 700, fill: C.brand });
      svg += rect(PAD + 130, y, IW - 130, h, { fill, stroke: 'none', r: 14 });
      svg += text(PAD + 160, y + 52, t, { size: 27, weight: 700 });
      svg += text(PAD + 160, y + 90, d, { size: 22, fill: C.muted });
      svg += rect(PAD + IW - 150, y + 36, 124, 52, { fill: C.paper, stroke: C.border, r: 26 });
      svg += text(PAD + IW - 88, y + 70, `Case ${c}`, { size: 22, weight: 700, anchor: 'middle' });
      y += h + 16;
    });
    y -= 16;
    return { svg, height: y - top };
  }
);

const og = () => {
  const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
  const title = textBlock(70, 200, 'Vendor Risk Monitoring: From Risk Signal to Closed Case', 1060, { size: 60, weight: 700, family: SERIF });
  const sub = textBlock(70, 200 + title.height + 16, 'Find the right vendor, decide what matters, prove it was handled.', 1060, { size: 28, fill: C.muted });
  const bw = (1060 - 60) / 4;
  const boxes = [['Match', C.secondary], ['Decide', C.okSoft], ['Fix', C.okSoft], ['Verify', C.brandSoft]]
    .map(([t, f], i) => box(70 + i * (bw + 20), 470, bw, 100, t, '', { titleSize: 28, fill: f, stroke: f, center: true }))
    .join('');
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
    rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) +
    `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
    p.svg + title.svg + sub.svg + boxes + `</svg>`
  );
};

const page = {
  slug: 'blog/vendor-risk-monitoring-automation',
  contentDir: 'content/seo-content/blog-vendor-risk-monitoring-automation-seo',
  images: [
    { file: 'workflow.webp', heading: 'The vendor risk remediation workflow, step by step', w: W, h: workflow.h, svg: workflow.svg, alt: altOf('workflow') },
    { file: 'example.webp', heading: 'Worked example: one payroll vendor, two signals', w: W, h: example.h, svg: example.svg, alt: altOf('example') },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og,
      alt: 'Vendor Risk Monitoring, a Clickmasters guide: match, decide, fix, verify.' },
  ],
};

export default page;
