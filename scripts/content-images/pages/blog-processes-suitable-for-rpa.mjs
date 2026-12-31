// scripts/content-images/pages/blog-processes-suitable-for-rpa.mjs
// Diagrams for /blog/processes-suitable-for-rpa (content/blog/processes-suitable-for-rpa.ts).
// 1280px canvas for the article column. Every label repeats the article's own words; no prices, no statistics,
// no company claims. The freight forwarder scores and hours are illustrative and labelled as such.
// Keep the `height` values in the article file in sync (generate.mjs prints them).
import { C, frame, box, text, rect, pill, textBlock, arrow, SERIF } from '../lib.mjs';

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

// 1. Gates, then a score -------------------------------------------------------------------------
const gates = compose(
  {
    kicker: 'Gates first, then a score',
    title: 'Which screen tasks are suitable for RPA?',
    subtitle: 'A task that fails a gate leaves the list before anyone scores it.',
  },
  (top) => {
    let svg = '';
    let y = top;
    const qW = 700;
    const exitX = PAD + qW + 60;
    const exitW = IW - qW - 60;
    const h = 180;
    svg += box(PAD, y, qW, 140, 'Candidate screen tasks', 'Work people repeat on screens each week', { titleSize: 28, subSize: 22, fill: C.secondary, stroke: C.secondary });
    svg += arrow(PAD + qW / 2, y + 140, PAD + qW / 2, y + 180);
    y += 190;
    const G = [
      ['Gate 1: Is there an API, an import or a vendor feature?', 'Yes', 'Integrate instead', C.okSoft],
      ['Gate 2: Do the site’s terms forbid bots?', 'Yes', 'Do not automate access', C.brandSoft],
      ['Gate 3: Is a major change coming?', 'Yes', 'Wait for the change', C.secondary],
    ];
    G.forEach(([q, yes, exit, fill]) => {
      svg += box(PAD, y, qW, h - 30, q, '', { titleSize: 27 });
      svg += arrow(PAD + qW, y + (h - 30) / 2, exitX - 6, y + (h - 30) / 2);
      svg += text(PAD + qW + 30, y + (h - 30) / 2 - 12, yes.toUpperCase(), { size: 17, weight: 700, fill: C.muted, anchor: 'middle' });
      svg += box(exitX, y + 10, exitW, h - 50, exit, '', { titleSize: 24, fill, stroke: fill });
      svg += arrow(PAD + qW / 2, y + h - 30, PAD + qW / 2, y + h + 6);
      svg += text(PAD + qW / 2 + 16, y + h - 2, 'NO', { size: 17, weight: 700, fill: C.muted });
      y += h + 14;
    });
    // score box
    const factors = ['Volume', 'Clear rules', 'Structured input', 'Exception rate', 'Screen stability', 'Applications', 'Cost of a mistake'];
    const sH = 260;
    svg += rect(PAD, y, IW, sH, { fill: C.paper, stroke: C.brand, sw: 4 });
    svg += text(PAD + 32, y + 56, 'Score seven factors, 1 to 3 each (out of 21)', { size: 30, weight: 700, family: SERIF });
    let px = PAD + 32;
    let py = y + 96;
    factors.forEach((f) => {
      const p = pill(px, py, f.toUpperCase(), { size: 18, fill: C.brandSoft, color: C.brand });
      if (px + p.w > PAD + IW - 32) {
        px = PAD + 32;
        py += 60;
      }
      const p2 = pill(px, py, f.toUpperCase(), { size: 18, fill: C.brandSoft, color: C.brand });
      svg += p2.svg;
      px += p2.w + 14;
    });
    y += sH;
    svg += arrow(PAD + IW / 2, y, PAD + IW / 2, y + 46);
    y += 56;
    svg += box(PAD, y, IW, 150, 'Shortlist ranked by score and hours a month', 'Build first where both are high', { titleSize: 28, subSize: 22, fill: C.okSoft, stroke: C.okSoft });
    y += 150;
    return { svg, height: y - top };
  }
);

// 2. Score against hours ---------------------------------------------------------------------------
const matrix = compose(
  {
    kicker: 'Illustrative example, not a client case',
    title: 'Score against hours: what to build first',
    subtitle: 'Four candidate tasks at a 50-person freight forwarder. Scores out of 21; hours a month spent by people.',
  },
  (top) => {
    let svg = '';
    const ax = PAD + 70; // y-axis x
    const ay = top + 20; // plot top
    const pw = IW - 90;
    const ph = 860;
    const xMin = 7, xMax = 21, yMax = 35;
    const X = (s) => ax + ((s - xMin) / (xMax - xMin)) * pw;
    const Y = (hrs) => ay + ph - (hrs / yMax) * ph;
    const midX = X(16);
    const midY = Y(10);
    const Q = [
      [ax, ay, midX - ax, midY - ay, 'Change the route or the input first', C.secondary],
      [midX, ay, ax + pw - midX, midY - ay, 'Build first', C.okSoft],
      [ax, midY, midX - ax, ay + ph - midY, 'Leave with people', C.paper],
      [midX, midY, ax + pw - midX, ay + ph - midY, 'Build when there is capacity', C.brandSoft],
    ];
    Q.forEach(([x, y, w, h, label, fill]) => {
      svg += rect(x, y, w, h, { fill, stroke: C.border, r: 0 });
      svg += textBlock(x + 22, y + 40, label.toUpperCase(), w - 44, { size: 19, weight: 700, fill: C.muted }).svg;
    });
    // axes
    svg += `<line x1="${ax}" y1="${ay + ph}" x2="${ax + pw}" y2="${ay + ph}" stroke="${C.ink}" stroke-width="3"/>`;
    svg += `<line x1="${ax}" y1="${ay}" x2="${ax}" y2="${ay + ph}" stroke="${C.ink}" stroke-width="3"/>`;
    [7, 11, 16, 21].forEach((s) => {
      svg += text(X(s), ay + ph + 34, String(s), { size: 20, fill: C.muted, anchor: 'middle' });
    });
    [0, 10, 20, 30].forEach((hh) => {
      svg += text(ax - 14, Y(hh) + 7, String(hh), { size: 20, fill: C.muted, anchor: 'end' });
    });
    svg += text(ax + pw / 2, ay + ph + 76, 'Suitability score (out of 21)', { size: 22, weight: 700, anchor: 'middle' });
    svg += `<text x="${PAD + 4}" y="${ay + ph / 2}" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-size="22" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 ${PAD + 4} ${ay + ph / 2})">Hours a month</text>`;
    const P = [
      ['A', 19, 16, 'Rate sheets'],
      ['B', 15, 20, 'Status look-ups'],
      ['C', 13, 30, 'Customs PDFs'],
      ['D', 11, 6, 'Credit approvals'],
    ];
    P.forEach(([id, s, hh, label]) => {
      const cx = X(s);
      const cy = Y(hh);
      svg += `<circle cx="${cx}" cy="${cy}" r="30" fill="${id === 'A' ? C.brand : C.ink}"/>`;
      svg += text(cx, cy + 10, id, { size: 28, weight: 700, fill: C.paper, anchor: 'middle' });
      svg += text(cx + 42, cy + 8, `${label} (${s}, ~${hh} h)`, { size: 21, weight: 700, anchor: s > 17 ? 'end' : 'start' }).replace(`x="${cx + 42}"`, s > 17 ? `x="${cx - 42}"` : `x="${cx + 42}"`);
    });
    return { svg, height: ph + 100 };
  }
);

// Open Graph ---------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'Processes Suitable for RPA', 1060, { size: 64, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'Three gates first, then score seven factors.', 1060, { size: 28, fill: C.muted });
    const y = 410;
    const items = [
      ['Gates', 'API, site terms, a change coming', C.secondary],
      ['Score', 'Seven factors, 1 to 3 each', C.brandSoft],
      ['Rank', 'Score against hours a month', C.okSoft],
    ];
    const bw = 340;
    const gap = (1060 - bw * 3) / 2;
    let boxes = '';
    items.forEach(([t, s, f], i) => {
      boxes += box(70 + i * (bw + gap), y, bw, 170, t, s, { titleSize: 28, subSize: 21, fill: f, stroke: f });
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

const H2 = {
  gates: 'Processes suitable for RPA: the short answer',
  matrix: 'How to score and prioritize RPA candidates',
};

const page = {
  slug: 'blog/processes-suitable-for-rpa',
  contentDir: 'content/seo-content/blog-processes-suitable-for-rpa-seo',
  images: [
    { file: 'gates.webp', heading: H2.gates, w: W, h: gates.h, svg: gates.svg,
      alt: 'Gates first, then a score: candidate screen tasks pass three gates. If an API, import or vendor feature exists, integrate instead. If the site’s terms forbid bots, do not automate access. If a major change is coming, wait. Tasks that pass are scored on seven factors from 1 to 3 and the shortlist is ranked by score and hours a month.' },
    { file: 'matrix.webp', heading: H2.matrix, w: W, h: matrix.h, svg: matrix.svg,
      alt: 'Score against hours, illustrative example: candidate A scores 19 of 21 at about 16 hours a month and sits in the build first quadrant. B scores 15 at about 20 hours and C scores 13 at about 30 hours; both sit in the change the route or the input first quadrant. D scores 11 at about 6 hours and sits in leave with people.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Processes Suitable for RPA, a Clickmasters guide: pass three gates first, score seven factors from 1 to 3, then rank by score against hours a month.' },
  ],
};

export default page;
