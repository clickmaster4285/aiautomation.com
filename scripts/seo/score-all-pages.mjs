// On-page SEO score (100) for every page in the production build, from the rendered HTML only.
// usage: node scripts/seo/score-all-pages.mjs <sitemap-paths.json | crawl.json> <out.csv>
// Target keyword: first entry of <meta name="keywords">, else the <title> without the brand suffix.
// Same checks for every page, so scores are comparable across sections. Utility pages (contact,
// legal, hubs) are scored too, but they are not meant to rank for a keyword, so read them separately.
import fs from 'node:fs';
import path from 'node:path';

const APP = path.join(process.cwd(), '.next/server/app');
const input = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const paths = Array.isArray(input) ? input : input.sitemap;
const OUT = process.argv[3] || 'scores.csv';

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;|&#160;/g, ' ');
const strip = (h) => h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ');
const text = (h) => decode(strip(h).replace(/<[^>]+>/g, ' ')).replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
const norm = (s) => s.toLowerCase().replace(/e-commerce/g, 'ecommerce').replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
const has = (hay, kw) => (' ' + norm(hay) + ' ').includes(' ' + norm(kw) + ' ');

function syllables(w) {
  w = w.toLowerCase().replace(/[^a-z]/g, '');
  if (w.length <= 3) return 1;
  w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
  const m = w.match(/[aeiouy]{1,2}/g);
  return m ? m.length : 1;
}
function flesch(t) {
  const sentences = t.split(/[.!?]+\s/).filter((s) => s.trim().split(/\s+/).length > 2);
  const words = t.split(/\s+/).filter((w) => /[a-z]/i.test(w));
  if (!sentences.length || !words.length) return 0;
  const syl = words.reduce((a, w) => a + syllables(w), 0);
  return 206.835 - 1.015 * (words.length / sentences.length) - 84.6 * (syl / words.length);
}
const shingles = (t, n = 8) => {
  const w = norm(t).split(' ');
  const s = new Set();
  for (let i = 0; i + n <= w.length; i++) s.add(w.slice(i, i + n).join(' '));
  return s;
};
const file = (p) => {
  for (const c of [p === '/' ? 'index.html' : p.slice(1) + '.html', p.slice(1) + '/index.html']) {
    const f = path.join(APP, c);
    if (fs.existsSync(f)) return f;
  }
  return null;
};

// Load every page once (for duplicate and overlap checks).
const pages = paths.map((p) => {
  const f = file(p);
  if (!f) return { p, missing: true };
  const h = fs.readFileSync(f, 'utf8');
  const ms = h.search(/<main[\s>]/), me = h.lastIndexOf('</main>');
  const main = ms >= 0 ? h.slice(ms, me) : h;
  const body = text(main);
  return {
    p,
    h,
    main,
    body,
    title: decode((h.match(/<title>([^<]*)<\/title>/) || [])[1] || ''),
    meta: decode((h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || ''),
    keywords: decode((h.match(/<meta name="keywords" content="([^"]*)"/) || [])[1] || ''),
    h1s: [...main.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => text(m[1])),
    h2s: [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => text(m[1])),
    sh: shingles(body),
  };
});
const count = (key) => pages.reduce((m, x) => (x[key] ? m.set(x[key], (m.get(x[key]) || 0) + 1) : m), new Map());
const titles = count('title'), metas = count('meta');
const h1count = pages.reduce((m, x) => (x.h1s?.[0] ? m.set(x.h1s[0], (m.get(x.h1s[0]) || 0) + 1) : m), new Map());

function score(x) {
  const checks = [];
  const add = (name, max, ok, partial = 0, note = '') => checks.push({ name, max, got: ok ? max : partial, note });
  const kw = (x.keywords.split(',')[0] || x.title.replace(/\s*[|–-]\s*Clickmasters.*$/i, '')).trim();
  const words = x.body.split(/\s+/).filter(Boolean);
  const first100 = words.slice(0, 120).join(' ');
  const occurrences = (' ' + norm(x.body) + ' ').split(' ' + norm(kw) + ' ').length - 1;
  const density = (occurrences * norm(kw).split(' ').length * 100) / Math.max(words.length, 1);
  const ld = [...x.h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join(' ');
  const canonical = (x.h.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] || '';
  const imgs = [...x.main.matchAll(/<img\s[^>]*>/g)].map((m) => m[0]);
  const noAlt = imgs.filter((i) => !/alt="[^"]+"/.test(i)).length;
  const anchors = [...x.main.matchAll(/<a\s[^>]*href="([^"]*)"[^>]*>/g)].map((m) => m[1]);
  const internal = new Set(anchors.filter((a) => a.startsWith('/') && !a.startsWith('//') && a !== x.p));
  const external = new Set(anchors.filter((a) => /^https?:\/\//.test(a) && !a.includes('clickmastersaiautomation.com')));
  const fl = flesch(x.body);
  let maxOverlap = 0, overlapWith = '';
  for (const y of pages) {
    if (y === x || !y.sh || !x.sh.size) continue;
    let inter = 0;
    for (const s of x.sh) if (y.sh.has(s)) inter++;
    const o = inter / x.sh.size;
    if (o > maxOverlap) { maxOverlap = o; overlapWith = y.p; }
  }

  add('Title length 30–60', 5, x.title.length >= 30 && x.title.length <= 60, x.title.length > 0 && x.title.length <= 70 ? 2 : 0, String(x.title.length));
  add('Keyword in title', 5, has(x.title, kw));
  add('Brand in title', 2, /clickmasters/i.test(x.title));
  add('Meta description 120–160', 5, x.meta.length >= 120 && x.meta.length <= 160, x.meta.length >= 70 ? 2 : 0, String(x.meta.length));
  add('Keyword in meta', 4, has(x.meta, kw));
  add('Exactly one H1', 4, x.h1s.length === 1);
  add('Keyword in H1', 5, x.h1s.some((h) => has(h, kw)));
  add('Keyword in opening text', 5, has(first100, kw));
  add('Keyword density 0.2–2.5%', 2, density >= 0.2 && density <= 2.5, 0, density.toFixed(2) + '%');
  add('4+ H2 headings', 4, x.h2s.length >= 4, x.h2s.length >= 2 ? 2 : 0, String(x.h2s.length));
  add('Keyword in an H2', 3, x.h2s.some((h) => has(h, kw)));
  add('Word count 1500+', 5, words.length >= 1500, words.length >= 800 ? 3 : words.length >= 400 ? 1 : 0, String(words.length));
  add('FAQPage schema', 5, /"FAQPage"/.test(ld));
  add('BreadcrumbList schema', 4, /"BreadcrumbList"/.test(ld));
  add('Page-type schema', 3, /"@type":"(Service|Article|BlogPosting|WebPage|CollectionPage|AboutPage|ContactPage|Organization|ProfessionalService)"/.test(ld));
  add('Self canonical', 4, canonical.replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, '') === (x.p === '/' ? '' : x.p));
  add('Open Graph title + image', 3, /property="og:title"/.test(x.h) && /property="og:image"/.test(x.h));
  add('All images have alt text', 4, noAlt === 0, 0, `${noAlt}/${imgs.length} missing`);
  add('10+ internal links in body', 5, internal.size >= 10, internal.size >= 5 ? 3 : 0, String(internal.size));
  add('Cites external sources', 3, external.size >= 1, 0, String(external.size));
  add('Readability (Flesch 30+)', 4, fl >= 30, fl >= 20 ? 2 : 0, fl.toFixed(0));
  add('Unique title', 2, titles.get(x.title) === 1);
  add('Unique meta description', 2, metas.get(x.meta) === 1);
  add('Unique H1', 2, h1count.get(x.h1s[0]) === 1);
  add('Indexable (no noindex)', 2, !/<meta name="robots" content="[^"]*noindex/.test(x.h));
  add('Text overlap with closest page under 20%', 8, maxOverlap < 0.2, maxOverlap < 0.4 ? 4 : 0, `${(maxOverlap * 100).toFixed(0)}% ${overlapWith}`);
  const total = checks.reduce((a, c) => a + c.got, 0);
  return { total, kw, words: words.length, checks };
}

const rows = [];
for (const x of pages) {
  if (x.missing) { rows.push({ p: x.p, total: 'MISSING' }); continue; }
  rows.push({ p: x.p, ...score(x) });
}
const max = rows[0]?.checks?.reduce((a, c) => a + c.max, 0);
const header = ['path', 'score', 'target_keyword', 'words', ...rows[0].checks.map((c) => `${c.name} (${c.max})`)];
const csv = [header.join(',')].concat(rows.map((r) => [r.p, r.total, JSON.stringify(r.kw), r.words, ...r.checks.map((c) => (c.got === c.max ? 'pass' : `${c.got}${c.note ? ' [' + c.note + ']' : ''}`))].map((v) => (String(v).includes(',') && !String(v).startsWith('"') ? JSON.stringify(String(v)) : v)).join(',')));
fs.writeFileSync(OUT, csv.join('\n'));
console.log('max points', max, 'pages', rows.length, '->', OUT);
