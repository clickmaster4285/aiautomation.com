// scripts/content-images/pages/blog-phishing-report-investigation-response-automation.mjs
// Share image (1200x630) for the phishing report post (content/blog/phishing-report-investigation-response-automation.ts).
// The banner and workflow of this post are SVG files kept in
// public/images/blog/phishing-report-investigation-response-automation/ and are edited there; this script only reuses banner.svg.
// After running it, set ogImage in the article to '/images/blog/phishing-report-investigation-response-automation/og.webp'.
import fs from 'node:fs';
import { C, text, rect, pill, textBlock, SERIF } from '../lib.mjs';

const banner = () =>
  fs
    .readFileSync(new URL('../../../public/images/blog/phishing-report-investigation-response-automation/banner.svg', import.meta.url), 'utf8')
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '');

const og = () => {
  const p = pill(70, 50, 'CLICKMASTERS AI AUTOMATION · GUIDE', { size: 18 });
  const title = textBlock(70, 158, 'Phishing Report Automation', 1060, { size: 52, weight: 700, family: SERIF });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
    rect(0, 0, 1200, 630, { fill: C.paper, stroke: 'none', r: 0 }) + `<rect x="0" y="0" width="1200" height="12" fill="${C.brand}"/>` +
    p.svg + title.svg + text(70, 204, 'From employee report to verified response', { size: 26, fill: C.muted }) +
    `<g transform="translate(60,238) scale(0.845)" font-family="Inter, 'Segoe UI', Arial, Helvetica, sans-serif">${banner()}</g></svg>`;
};

const page = {
  slug: 'blog/phishing-report-investigation-response-automation',
  contentDir: 'content/seo-content/blog-phishing-report-investigation-response-automation-seo',
  images: [
    { file: 'og.webp', og: true, heading: 'Open Graph', w: 1200, h: 630, svg: og,
      alt: 'Phishing Report Automation, a Clickmasters guide: one reported email, the other mailboxes that received it, and a security case where the removal is not verified yet.' },
  ],
};

export default page;
