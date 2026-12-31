// scripts/content-images/pages/blog-ai-demand-forecasting.mjs
// Diagrams for /blog/ai-demand-forecasting (content/blog/ai-demand-forecasting.ts).
// 1280px canvas for the article column. The numbers are the article's illustrative example, not real data.
// Keep the `height` value in the article file in sync (1920 * h / 1280; generate.mjs prints the files).
import { C, frame, box, text, rect, pill, textBlock, numCircle, SERIF } from '../lib.mjs';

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

// 1. From forecast to purchase order ----------------------------------------------------------------
const chain = compose(
  {
    kicker: 'AI demand forecasting',
    title: 'A forecast is not a purchase order.',
    subtitle: 'Ten steps from expected demand to an order a buyer approves. Illustrative numbers.',
  },
  (top) => {
    let svg = '';
    const groups = [
      ['FORECAST', C.okSoft, [['Estimate demand', '120 a week (range 95 to 150)']]],
      ['STOCK POSITION', C.secondary, [
        ['Usable stock', '380 on hand − 20 damaged = 360'],
        ['Committed orders', '360 − 90 = 270'],
        ['Inbound orders', '270 + 200 = 470'],
      ]],
      ['POLICY', C.secondary, [
        ['Lead time + review', '5 weeks × 120 = 600'],
        ['Safety stock', '+150, target 750'],
        ['Net requirement', '750 − 470 = 280'],
      ]],
      ['ORDER', C.brandSoft, [
        ['Minimums and packs', 'Min 300, cartons of 48 = 336'],
        ['Constraints', '336 × $4.20 = $1,411.20'],
        ['Recommendation', 'Draft order, buyer approves'],
      ]],
    ];
    const labelW = 420;
    const colW = IW - labelW - 20;
    const rowH = 76;
    const gap = 10;
    let y = top;
    let n = 0;
    groups.forEach(([g, fill, rows]) => {
      svg += text(PAD, y + 22, g, { size: 19, weight: 700, fill: C.ok });
      y += 38;
      rows.forEach(([step, ex]) => {
        n += 1;
        svg += rect(PAD, y, labelW, rowH, { fill: C.ink, stroke: 'none', r: 12 });
        svg += numCircle(PAD + 38, y + rowH / 2, n, { r: 21, fill: C.paper, color: C.ink });
        svg += text(PAD + 74, y + rowH / 2 + 9, step, { size: 25, weight: 700, fill: C.paper });
        svg += rect(PAD + labelW + 20, y, colW, rowH, { fill, stroke: 'none', r: 12 });
        svg += textBlock(PAD + labelW + 44, y + 47, ex, colW - 48, { size: 24, fill: C.ink }).svg;
        y += rowH + gap;
      });
      y += 18;
    });
    const noteH = 130;
    svg += box(PAD, y, IW, noteH, 'Forecast 120 a week. Order 336 units.', 'Stock, open orders, policy and supplier rules decide the quantity', { fill: C.brandSoft, stroke: C.brandSoft, titleSize: 27, subSize: 22 });
    y += noteH;
    return { svg, height: y - top };
  }
);

// Open Graph -----------------------------------------------------------------------------------
const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
    const title = textBlock(70, 200, 'AI Demand Forecasting for Inventory', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 16, 'From a forecast to a purchase order a buyer can approve.', 1060, { size: 27, fill: C.muted });
    const y = 420;
    const items = [
      ['Forecast', C.okSoft],
      ['Stock position', C.secondary],
      ['Approved order', C.brandSoft],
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
  slug: 'blog/ai-demand-forecasting',
  contentDir: 'content/seo-content/blog-ai-demand-forecasting-seo',
  images: [
    { file: 'forecast-to-order.webp', heading: 'Forecasting versus replenishment: from forecast to purchase order', w: W, h: chain.h, svg: chain.svg,
      alt: 'From forecast to purchase order in ten steps, with the numbers from an illustrative distributor example: a forecast of 120 a week becomes an order of 336 units.' },
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI Demand Forecasting for Inventory, a Clickmasters guide: forecast, stock position, approved order.' },
  ],
};

export default page;
