// lib/erp-edits.ts
// Server-only client for ERP/Nexus "edited pages": published visual edits to
// existing pages on this site (code-owned or CMS). Separate from lib/cms.ts,
// which renders pages *created* in the CMS. The browser applies the edits
// (components/cms/ErpPageEdits.tsx) through the app/api/erp-edits proxy; the
// server only uses the SEO fields (withEditedPageSeo).
import type { Metadata } from 'next';
import { unstable_cache } from 'next/cache';
import { canonicalUrl } from '@/lib/canonical';
import { normalizeEditPath, parseErpSections, type ErpEdit } from '@/lib/erp-edits-shared';

// Same base URL / domain resolution as lib/cms.ts.
const CMS_API_URL = (
  process.env.CMS_API_URL ??
  (process.env.NODE_ENV === 'development' ? 'https://erp.clickmasters.pk' : undefined)
)?.replace(/\/+$/, '');

const CMS_SITE_DOMAIN = process.env.CMS_SITE_DOMAIN ?? 'clickmastersaiautomation.com';

// How long the SEO fields from the ERP are cached. It also sets the ISR window of every page that
// calls withEditedPageSeo (all /services/* pages). At 60 s those pages were re-rendered in the
// background about once a minute while crawled (ticket PF-05 / AIA-06, 18 Dec 2026: s-maxage=60 and
// x-nextjs-cache STALE on /services/*, HIT everywhere else). Published edits still show at once:
// the ERP calls /api/erp-revalidate on publish, and the browser-applied edits are always read fresh
// through /api/erp-edits. Only if that webhook is not called does an SEO-field edit take up to an hour.
export const EDITS_REVALIDATE_SECONDS = 3600;
const EDITS_TIMEOUT_MS = 4000;
// After a failed list fetch, don't retry for this long. Keeps builds and
// requests fast while the ERP is down (failures are never cached by unstable_cache).
const FAILURE_BACKOFF_MS = 30_000;

// Slugs from the list are used to build the page URL; allow only plain paths.
const SLUG_REGEX = /^\/[a-z0-9\-._~%/]*$/;

export type EditedPageSeo = {
  title: string;
  metaDescription: string;
  canonicalUrl: string;
  robots: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
};

export type EditedPage = {
  slug: string;
  version: number;
  seo: EditedPageSeo;
  edits: ErpEdit[];
};

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
const obj = (v: unknown): Record<string, unknown> =>
  v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {};

const base = () => `${CMS_API_URL}/public/${encodeURIComponent(CMS_SITE_DOMAIN)}`;

async function getJson(url: string, fresh = false): Promise<unknown | null> {
  // Fresh reads add a cache-buster and no-cache header so a CDN or proxy in
  // front of the ERP can't hand back the version from before the publish.
  const target = fresh ? `${url}${url.includes('?') ? '&' : '?'}_t=${Date.now()}` : url;
  const res = await fetch(target, {
    cache: 'no-store',
    headers: fresh ? { 'Cache-Control': 'no-cache', Pragma: 'no-cache' } : undefined,
    signal: AbortSignal.timeout(EDITS_TIMEOUT_MS),
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${url} responded ${res.status}`);
  return res.json();
}

async function fetchEditedPaths(fresh = false): Promise<string[]> {
  const json = await getJson(`${base()}/edited-pages`, fresh);
  const pages = obj(obj(json).data).pages;
  if (!Array.isArray(pages)) return [];
  const paths = pages
    .map((p) => normalizeEditPath(str(obj(p).slug)))
    .filter((slug) => SLUG_REGEX.test(slug));
  return [...new Set(paths)];
}

async function fetchEditedPage(slug: string, fresh = false): Promise<EditedPage | null> {
  const url =
    slug === '/'
      ? `${base()}/edited-page?slug=${encodeURIComponent('/')}`
      : `${base()}/edited-pages${slug.split('/').map(encodeURIComponent).join('/')}`;
  const json = await getJson(url, fresh);
  if (json === null) return null;
  const page = obj(obj(obj(json).data).page);
  const seo = obj(page.seo);
  return {
    slug,
    version: typeof page.version === 'number' ? page.version : 0,
    seo: {
      title: str(seo.title),
      metaDescription: str(seo.metaDescription),
      canonicalUrl: str(seo.canonicalUrl),
      robots: str(seo.robots),
      ogTitle: str(seo.ogTitle),
      ogDescription: str(seo.ogDescription),
      ogImage: str(seo.ogImage),
    },
    edits: parseErpSections(page.sections),
  };
}

// unstable_cache (as in lib/cms.ts) so 404s are cached too; thrown errors are not.
// Bypassed in development so ERP publishes show on the next navigation.
const isDev = process.env.NODE_ENV === 'development';
const cacheOptions = { revalidate: EDITS_REVALIDATE_SECONDS, tags: ['erp-edited-pages'] };
const fetchEditedPathsCached = isDev
  ? () => fetchEditedPaths()
  : unstable_cache(() => fetchEditedPaths(), ['erp-edited-paths', CMS_SITE_DOMAIN], cacheOptions);
const fetchEditedPageCached = isDev
  ? (slug: string) => fetchEditedPage(slug)
  : unstable_cache((slug: string) => fetchEditedPage(slug), ['erp-edited-page', CMS_SITE_DOMAIN], cacheOptions);

let lastFailureAt = 0;

// `fresh: true` skips the cache and asks the ERP directly. Used by
// /api/erp-edits (the edits the browser applies), so a publish shows on the
// very next page view. Server-rendered metadata keeps the cache, so pages
// stay static; /api/erp-revalidate clears it on publish.
// `paths` reuses a list the caller already fetched.
type FetchOptions = { fresh?: boolean; paths?: string[] };

/** Normalized paths ("/a/b", home "/") that have published edits. Empty on any error. */
export async function getEditedPaths({ fresh = false }: Pick<FetchOptions, 'fresh'> = {}): Promise<string[]> {
  if (!CMS_API_URL) return [];
  // The backoff only protects builds and server renders. Fresh (browser) reads
  // always ask the ERP: one slow response must not hide edits for 30s.
  if (!fresh && Date.now() - lastFailureAt < FAILURE_BACKOFF_MS) return [];
  try {
    return await (fresh ? fetchEditedPaths(true) : fetchEditedPathsCached());
  } catch (error) {
    if (!fresh) lastFailureAt = Date.now();
    if (isDev) console.warn('[erp-edits] failed to fetch edited pages list:', error);
    return [];
  }
}

/**
 * Published edits for a URL path, or null when there are none (or the ERP is
 * unreachable). Checks the cached list first, so unedited paths never hit the
 * per-page endpoint.
 */
export async function getEditedPage(
  path: string,
  { fresh = false, paths: known }: FetchOptions = {},
): Promise<EditedPage | null> {
  const slug = normalizeEditPath(path);
  const paths = known ?? (await getEditedPaths({ fresh }));
  if (!paths.includes(slug)) return null;
  try {
    return await (fresh ? fetchEditedPage(slug, true) : fetchEditedPageCached(slug));
  } catch (error) {
    if (isDev) console.warn(`[erp-edits] failed to fetch edited page ${slug}:`, error);
    return null;
  }
}

/**
 * Overlays an edited page's SEO fields on a route's own metadata. Only fields
 * the edited page actually sets are replaced; everything else is untouched.
 */
export async function withEditedPageSeo(path: string, metadata: Metadata): Promise<Metadata> {
  const page = await getEditedPage(path);
  if (!page) return metadata;
  const { seo } = page;
  const ogImage = /^https?:\/\//i.test(seo.ogImage) ? seo.ogImage : '';
  const hasOg = Boolean(seo.ogTitle || seo.ogDescription || ogImage);

  return {
    ...metadata,
    ...(seo.title ? { title: seo.title } : {}),
    ...(seo.metaDescription ? { description: seo.metaDescription } : {}),
    ...(seo.robots ? { robots: seo.robots } : {}),
    ...(seo.canonicalUrl
      ? { alternates: { ...metadata.alternates, canonical: canonicalUrl(seo.canonicalUrl) } }
      : {}),
    ...(hasOg
      ? {
          openGraph: {
            ...metadata.openGraph,
            ...(seo.ogTitle ? { title: seo.ogTitle } : {}),
            ...(seo.ogDescription ? { description: seo.ogDescription } : {}),
            ...(ogImage ? { images: [ogImage] } : {}),
          },
        }
      : {}),
  };
}
