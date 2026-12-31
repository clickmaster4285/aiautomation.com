// scripts/content-images/pages/products-ai-automation-tools-for-businesses.mjs
// Open Graph image for /products/general-ai-automation/ai-automation-tools-for-businesses
// (content/products/general-ai-automation/ai-automation-tools-for-businesses.ts).
// The product template has no in-section figures, so this page has an OG image only.
// It is also the hero.image value, which the product template uses for Open Graph and Twitter.
import { C, rect, pill, textBlock, SERIF } from '../lib.mjs';

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION', { size: 18 });
    const title = textBlock(70, 200, 'AI Automation Tools for Business', 1060, { size: 58, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 20, 'Six types of tool, chosen and combined for the job.', 1020, { size: 28, fill: C.muted });
    const chips = ['Suite AI', 'No-code', 'Agents', 'RPA', 'Model APIs', 'Custom'];
    let cx = 70;
    let chipSvg = '';
    for (const c of chips) {
      const ch = pill(cx, 530, c, { size: 22, fill: C.secondary, color: C.ink });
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

const page = {
  slug: 'products/ai-automation-tools-for-businesses',
  contentDir: 'content/seo-content/products-ai-automation-tools-for-businesses-seo',
  images: [
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI automation tools for business sorted into six types: AI inside your apps, no-code platforms, agent builders, RPA, model APIs and custom code, joined into one stack' },
  ],
};

export default page;
