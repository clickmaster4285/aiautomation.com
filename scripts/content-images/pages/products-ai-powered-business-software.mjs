// scripts/content-images/pages/products-ai-powered-business-software.mjs
// Open Graph image for /products/general-ai-automation/ai-powered-business-software
// (content/products/general-ai-automation/ai-powered-business-software.ts).
// The product template has no in-section figures, so this page has an OG image only.
// It is also the hero.image value, which the product template uses for Open Graph and Twitter.
import { C, rect, pill, textBlock, SERIF } from '../lib.mjs';

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION', { size: 18 });
    const title = textBlock(70, 200, 'AI-Powered Business Software', 1060, { size: 54, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 20, 'Start with the AI in the tools you already pay for.', 1020, { size: 28, fill: C.muted });
    const chips = ['Audit', 'Data use', 'Admin controls', 'Add-ons', 'Rollout'];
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
  slug: 'products/ai-powered-business-software',
  contentDir: 'content/seo-content/products-ai-powered-business-software-seo',
  images: [
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI-powered business software explained by Clickmasters: auditing built-in AI, built-in vs new product vs API, data use, admin controls, legacy tools and rollout' },
  ],
};

export default page;
