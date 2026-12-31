// scripts/content-images/pages/products-ai-product-recommendation-software.mjs
// Open Graph image for /products/ai-ecommerce-automation/ai-product-recommendation-software
// (content/products/ai-ecommerce-automation/ai-product-recommendation-software.ts).
// The product template has no in-section figures, so this page has an OG image only.
// It is also the hero.image value, which the product template uses for Open Graph and Twitter.
import { C, rect, pill, textBlock, SERIF } from '../lib.mjs';

const og = {
  w: 1200,
  h: 630,
  svg: () => {
    const p = pill(70, 70, 'CLICKMASTERS AI AUTOMATION', { size: 18 });
    const title = textBlock(70, 200, 'AI Product Recommendation Software', 1060, { size: 50, weight: 700, family: SERIF });
    const sub = textBlock(70, 200 + title.height + 20, 'The right next product, with rules you control.', 1020, { size: 28, fill: C.muted });
    const chips = ['Related', 'Add-ons', 'Cold start', 'Email', 'Holdouts'];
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
  slug: 'products/ai-product-recommendation-software',
  contentDir: 'content/seo-content/products-ai-product-recommendation-software-seo',
  images: [
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og.svg,
      alt: 'AI product recommendation software explained by Clickmasters: related and complementary products, cold start, merchandising rules, placement, email feeds, measurement and consent' },
  ],
};

export default page;
