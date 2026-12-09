// Crawl a local production build and record the internal/external link graph.
// usage: node crawl.mjs <baseUrl> <out.json>
import fs from 'fs';
const BASE = process.argv[2] || 'http://127.0.0.1:3100';
const OUT = process.argv[3] || 'crawl.json';
const SITE_HOSTS = ['clickmastersaiautomation.com', 'www.clickmastersaiautomation.com', '127.0.0.1:3100', 'localhost:3100'];

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;|&#160;/g, ' ');
const strip = (s) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

async function get(url, redirect = 'manual') {
  const r = await fetch(url, { redirect });
  return { status: r.status, location: r.headers.get('location'), text: r.status === 200 ? await r.text() : '' };
}

async function sitemapUrls() {
  const idx = (await get(BASE + '/sitemap.xml')).text;
  const locs = [...idx.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  const out = [];
  for (const l of locs) {
    const p = new URL(l).pathname;
    if (p.endsWith('.xml')) {
      const t = (await get(BASE + p)).text;
      for (const m of t.matchAll(/<loc>([^<]+)<\/loc>/g)) out.push(new URL(m[1].trim()).pathname.replace(/\/$/, '') || '/');
    } else out.push(p.replace(/\/$/, '') || '/');
  }
  return [...new Set(out)];
}

function parse(html) {
  const mainStart = html.search(/<main[\s>]/);
  const mainEnd = html.lastIndexOf('</main>');
  const links = [];
  const re = /<a\s([^>]*?)>([\s\S]*?)<\/a>/g;
  let m;
  while ((m = re.exec(html))) {
    const attrs = m[1];
    const href = (attrs.match(/href="([^"]*)"/) || [])[1];
    if (href == null) continue;
    const rel = (attrs.match(/rel="([^"]*)"/) || [])[1] || '';
    const target = (attrs.match(/target="([^"]*)"/) || [])[1] || '';
    const pos = m.index;
    const inMain = pos > mainStart && pos < mainEnd;
    // contextual = nearest open block among p/li/td/dd is still open at this position
    const before = html.slice(Math.max(0, pos - 4000), pos);
    let ctx = false;
    for (const tag of ['p', 'li', 'td', 'dd']) {
      const o = before.lastIndexOf('<' + tag + ' ') > before.lastIndexOf('<' + tag + '>') ? before.lastIndexOf('<' + tag + ' ') : before.lastIndexOf('<' + tag + '>');
      const c = before.lastIndexOf('</' + tag + '>');
      if (o > c && o >= 0) {
        // li containing only this anchor is navigation-like, not contextual prose
        const blockText = strip(before.slice(o));
        ctx = tag === 'li' ? blockText.replace(/^[^>]*>/, '').length > 15 : true;
        if (ctx) break;
      }
    }
    links.push({ href: decode(href), text: strip(m[2]).slice(0, 120), rel, target, inMain, ctx: inMain && ctx });
  }
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] || null;
  const robots = (html.match(/<meta name="robots" content="([^"]+)"/) || [])[1] || '';
  const title = strip((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
  const mainHtml = mainStart >= 0 ? html.slice(mainStart, mainEnd) : html;
  const words = strip(mainHtml.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '')).split(' ').length;
  return { links, canonical, robots, title, words };
}

function classify(href, from) {
  if (/^(mailto|tel|javascript):/.test(href) || href.startsWith('#')) return { kind: 'other' };
  let u;
  try { u = new URL(href, BASE + from); } catch { return { kind: 'bad' }; }
  if (SITE_HOSTS.includes(u.host)) {
    let p = u.pathname;
    return { kind: 'int', path: p, hash: u.hash, query: u.search, abs: /^https?:/.test(href) };
  }
  return { kind: 'ext', url: u.href };
}

const sm = await sitemapUrls();
const pages = {};
const queue = ['/', ...sm];
const seen = new Set(queue);
const redirects = {};
while (queue.length) {
  const batch = queue.splice(0, 8);
  await Promise.all(batch.map(async (p) => {
    let r;
    try { r = await get(BASE + p); } catch (e) { pages[p] = { status: 'ERR ' + e.message }; return; }
    if (r.status >= 300 && r.status < 400) { redirects[p] = r.location; pages[p] = { status: r.status, location: r.location }; return; }
    if (r.status !== 200) { pages[p] = { status: r.status }; return; }
    const d = parse(r.text);
    const links = d.links.map((l) => ({ ...l, ...classify(l.href, p) }));
    pages[p] = { status: 200, canonical: d.canonical, robots: d.robots, title: d.title, words: d.words, links };
    for (const l of links) if (l.kind === 'int' && !seen.has(l.path)) {
      if (/\.(webp|png|jpg|jpeg|svg|pdf|xml|txt|ico|mp4)$/i.test(l.path)) continue;
      seen.add(l.path); queue.push(l.path);
    }
  }));
}
fs.writeFileSync(OUT, JSON.stringify({ sitemap: sm, pages, redirects }, null, 0));
console.log('sitemap', sm.length, 'crawled', Object.keys(pages).length);
