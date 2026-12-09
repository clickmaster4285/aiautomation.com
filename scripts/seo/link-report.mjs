// Summarise crawl.json: counts, orphans, inbound links, depth, broken/redirect links, externals.
// usage: node report.mjs crawl.json [out-prefix]
import fs from 'fs';
const { sitemap, pages } = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const pre = process.argv[3] || 'rep';
const norm = (p) => (p.length > 1 ? p.replace(/\/$/, '') : p);
const ok = Object.entries(pages).filter(([, v]) => v.status === 200);
const indexable = ok.filter(([p, v]) => !/noindex/.test(v.robots)).map(([p]) => p);
const smSet = new Set(sitemap);

let intAll = 0, intMain = 0, intCtx = 0;
const inbound = {}; // target -> {all:Set, main:Set, ctx:Set}
const ib = (t) => (inbound[t] ??= { all: new Set(), main: new Set(), ctx: new Set() });
const broken = [], redir = [], trailing = [], nofollowInt = [], absInt = [], toNoindex = [];
const ext = {};
for (const [p, v] of ok) {
  for (const l of v.links) {
    if (l.kind === 'int') {
      if (/\.(webp|png|jpg|jpeg|svg|pdf|xml|txt|ico|mp4)$/i.test(l.path)) continue;
      intAll++; if (l.inMain) intMain++; if (l.ctx) intCtx++;
      const t = l.path;
      const tp = pages[t] || pages[norm(t)];
      if (t !== norm(t) && t !== '/') trailing.push([p, t]);
      if (!tp) broken.push([p, t, 'not crawled']);
      else if (tp.status >= 300 && tp.status < 400) redir.push([p, t, tp.location]);
      else if (tp.status !== 200) broken.push([p, t, tp.status]);
      else if (/noindex/.test(tp.robots) && !/noindex/.test(v.robots)) toNoindex.push([p, t]);
      if (/nofollow/.test(l.rel)) nofollowInt.push([p, t]);
      if (l.abs) absInt.push([p, l.href]);
      if (t !== p) { const e = ib(norm(t)); e.all.add(p); if (l.inMain) e.main.add(p); if (l.ctx) e.ctx.add(p); }
    } else if (l.kind === 'ext') {
      const e = (ext[l.url] ??= { from: new Set(), rel: new Set(), text: new Set(), target: new Set() });
      e.from.add(p); e.rel.add(l.rel); e.text.add(l.text); e.target.add(l.target);
    }
  }
}
// depth via BFS from / over all internal links (only indexable pages)
const depth = { '/': 0 };
const q = ['/'];
while (q.length) {
  const p = q.shift(); const v = pages[p]; if (!v || v.status !== 200) continue;
  for (const l of v.links) if (l.kind === 'int') { const t = norm(l.path); if (depth[t] == null && pages[t]?.status === 200) { depth[t] = depth[p] + 1; q.push(t); } }
}
const indexableFromIndexable = (t) => [...(inbound[t]?.all ?? [])].filter((s) => indexable.includes(s));
const rows = indexable.map((p) => ({
  p,
  inAll: indexableFromIndexable(p).length,
  inMain: [...(inbound[p]?.main ?? [])].filter((s) => indexable.includes(s)).length,
  inCtx: [...(inbound[p]?.ctx ?? [])].filter((s) => indexable.includes(s)).length,
  depth: depth[p] ?? 'unreached',
  inSitemap: smSet.has(p),
  words: pages[p].words,
}));
const summary = {
  crawled: Object.keys(pages).length,
  ok200: ok.length,
  indexable: indexable.length,
  noindex: ok.length - indexable.length,
  sitemap: sitemap.length,
  sitemapNot200: sitemap.filter((p) => pages[p]?.status !== 200),
  sitemapNoindex: sitemap.filter((p) => /noindex/.test(pages[p]?.robots || '')),
  indexableNotInSitemap: indexable.filter((p) => !smSet.has(p)),
  canonicalMismatch: indexable.filter((p) => { const c = pages[p].canonical; if (!c) return true; return norm(new URL(c).pathname) !== p; }),
  internalLinkInstances: { all: intAll, inMain: intMain, contextual: intCtx },
  internalLinkInstancesIndexableSources: ok.filter(([p]) => indexable.includes(p)).reduce((n, [, v]) => n + v.links.filter((l) => l.kind === 'int' && !/\.(webp|png|jpg|svg|pdf|xml)$/i.test(l.path)).length, 0),
  uniqueInternalEdges: Object.values(inbound).reduce((n, e) => n + e.all.size, 0),
  orphans: rows.filter((r) => r.inAll === 0).map((r) => r.p),
  noBodyInbound: rows.filter((r) => r.inMain === 0).map((r) => r.p),
  noContextualInbound: rows.filter((r) => r.inCtx === 0).map((r) => r.p),
  maxDepth: Math.max(...rows.map((r) => (typeof r.depth === 'number' ? r.depth : 99))),
  deepPages: rows.filter((r) => typeof r.depth !== 'number' || r.depth > 3).map((r) => [r.p, r.depth]),
  broken, redirects: redir, trailingSlash: trailing.length, nofollowInternal: nofollowInt, absoluteInternal: absInt.length,
  indexableLinkingToNoindex: toNoindex.length,
  externalUnique: Object.keys(ext).length,
};
fs.writeFileSync(pre + '-summary.json', JSON.stringify(summary, null, 1));
fs.writeFileSync(pre + '-pages.csv', 'path,inbound_all,inbound_body,inbound_contextual,depth,in_sitemap,words\n' + rows.sort((a, b) => a.inCtx - b.inCtx).map((r) => [r.p, r.inAll, r.inMain, r.inCtx, r.depth, r.inSitemap, r.words].join(',')).join('\n'));
fs.writeFileSync(pre + '-external.json', JSON.stringify(Object.fromEntries(Object.entries(ext).map(([u, e]) => [u, { from: [...e.from], rel: [...e.rel], text: [...e.text], target: [...e.target] }])), null, 1));
fs.writeFileSync(pre + '-noindex-links.json', JSON.stringify(toNoindex.slice(0, 500)));
console.log(JSON.stringify({ ...summary, broken: broken.length, redirects: redir.length, nofollowInternal: nofollowInt.length, orphans: summary.orphans, noBodyInbound: summary.noBodyInbound.length, noContextualInbound: summary.noContextualInbound.length, deepPages: summary.deepPages.length, sitemapNot200: summary.sitemapNot200.length, sitemapNoindex: summary.sitemapNoindex.length, indexableNotInSitemap: summary.indexableNotInSitemap, canonicalMismatch: summary.canonicalMismatch }, null, 1));
