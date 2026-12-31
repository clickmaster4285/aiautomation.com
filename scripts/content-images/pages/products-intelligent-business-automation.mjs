// scripts/content-images/pages/products-intelligent-business-automation.mjs
// Open Graph image for /products/general-ai-automation/intelligent-business-automation
// (content/products/general-ai-automation/intelligent-business-automation.ts).
// The product template has no in-section figures, so this page has an OG image only.
// It is also the hero.image value, which the product template uses for Open Graph and Twitter.
import { C, rect, pill, textBlock, SERIF } from '../lib.mjs';

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION', { size: 18 });
    const title = textBlock(70, 200, 'Intelligent Business Automation', 1060, { size: 54, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 20, 'Rules, AI and people, each doing the step it does best.', 1020, { size: 28, fill: C.muted });
    const chips = ['Checks', 'Exceptions', 'Approvals', 'Audit logs', 'The law'];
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
  slug: 'products/intelligent-business-automation',
  contentDir: 'content/seo-content/products-intelligent-business-automation-seo',
  images: [
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'Intelligent business automation explained by Clickmasters: rules, AI and people each taking a step, with checks, exceptions, approvals and audit logs' },
  ],
};

export default page;
