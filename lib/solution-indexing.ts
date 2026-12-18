// lib/solution-indexing.ts
// Which /solutions pages are offered to search engines.
//
// The /solutions/<service>/for-<industry> pages are generated from shared industry copy: pages for the
// same industry share about 80% of their text (measured 2026-11-26, see SEO_COMPETITOR_REPORT_2026-11-26.md
// §F.4). They stay live for visitors and internal links ("noindex, follow") and are left out of the
// sitemap, so Google judges the site on its unique pages.
//
// The 21 /solutions/<service>/with-<platform> pages get the same treatment (15 Dec 2026): about 1,150 words
// each, 55–78% of their 8-word phrases shared with other pages (live crawl 15 Dec 2026, see
// AI_AUTOMATION_SEO_ROOT_CAUSE_AUDIT.md §6.4, removed from the repo root 18 Dec 2026, still in git history), and they compete with the /platforms/* pages. Links that
// pointed at them now go to the matching /platforms/* page. Hubs are unaffected.
// 18 Dec 2026 (owner approval): all 21 now 301 to the matching /platforms/* page, or the topic hub for Salesforce
// (next.config.ts redirects). Re-indexing one means removing its redirect first.
//
// To put a for-<industry> page back in the index, first rewrite it so its copy is specific to that
// service and industry, then add its path (without /solutions/) here.
export const REINDEXED_FOR_INDUSTRY_PAGES = new Set<string>([
  // e.g. 'crm-automation/for-real-estate',
]);

/** Same rule for with-<platform> pages: rewrite the copy first, then add the path here, e.g. 'crm-automation/with-hubspot'. */
export const REINDEXED_WITH_PLATFORM_PAGES = new Set<string>([]);

/** `path` is relative to /solutions, e.g. "crm-automation/for-healthcare" or "ai-agents". */
export function isIndexableSolutionPath(path: string): boolean {
  const clean = path.replace(/^\/?(solutions\/)?/, '').replace(/\/$/, '');
  const child = clean.split('/')[1];
  if (child?.startsWith('for-')) return REINDEXED_FOR_INDUSTRY_PAGES.has(clean);
  if (child?.startsWith('with-')) return REINDEXED_WITH_PLATFORM_PAGES.has(clean);
  return true;
}

/**
 * Old-template /products guides kept live for visitors but left out of the index (group B2, approved
 * 15 Dec 2026; see STRUCTURAL_CHANGE_LOG.md and CANNIBALIZATION_RESOLUTION_REPORT.md in git history). Each one is thin or
 * duplicates a stronger page. To put one back, rewrite it first, then remove its path here.
 */
export const NOINDEX_PRODUCT_PAGES = new Set<string>([
  '/products/ai-agents-platforms/ai-agent-platform',
  '/products/ai-customer-support/ai-virtual-assistant',
  '/products/ai-document-data-intelligence/ai-contract-analysis',
  '/products/ai-finance-accounting/ai-expense-management-software',
  '/products/ai-marketing-automation/ai-seo-automation-tools',
  '/products/ai-sales-crm/ai-lead-generation-tools',
]);

/** `path` is a full product path, e.g. "/products/ai-sales-crm/ai-lead-generation-tools". */
export function isIndexableProductPath(path: string): boolean {
  return !NOINDEX_PRODUCT_PAGES.has(path.replace(/\/$/, ''));
}

/**
 * True for an internal link to a page that is not offered for indexing (a for-<industry> or with-<platform> page, or a NOINDEX_PRODUCT_PAGES guide).
 * Link renderers use it to show the link text as plain text instead, so no internal link points at a
 * noindex URL (SEO ticket AIA-03). Reversible: re-indexing a page above makes its links come back.
 */
export function isNoindexHref(href: string | undefined | null): boolean {
  if (!href) return false;
  const path = href
    .replace(/^https?:\/\/(www\.)?clickmastersaiautomation\.com/, '')
    .split(/[?#]/)[0];
  if (path.startsWith('/products/')) return !isIndexableProductPath(path);
  if (!path.startsWith('/solutions/')) return false;
  return !isIndexableSolutionPath(path);
}
