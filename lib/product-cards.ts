// lib/product-cards.ts
// Card data for links to product pages, from the product catalogue (content/products/index.ts),
// so card titles and one-line descriptions always match the product's own navigation entry.
import { allProducts, isLiveProductPath } from '@/content/products';
import type { RelatedCardItem } from '@/components/seo/RelatedCards';

const byPath = new Map(allProducts.map((p) => [p.path, p]));

/** Cards for the given product paths, in order. Unknown or unpublished paths and duplicates are skipped. */
export function productCards(paths: string[], limit = 6): RelatedCardItem[] {
  const seen = new Set<string>();
  const out: RelatedCardItem[] = [];
  for (const path of paths) {
    const product = byPath.get(path);
    if (!product || !isLiveProductPath(path) || seen.has(path)) continue;
    seen.add(path);
    out.push({ title: product.title, description: product.description, href: path });
    if (out.length >= limit) break;
  }
  return out;
}

/**
 * Service pages that deliver a product (the reverse of SERVICE_PRODUCT_LINKS), as cards. Links a
 * product page up to the service that sells it, so "<topic> services" queries point at the service page.
 * Server only: card text comes from each service's own metadata.
 */
export async function serviceCardsForProduct(productPath: string): Promise<RelatedCardItem[]> {
  const { SERVICE_PRODUCT_LINKS } = await import('@/lib/internal-links');
  const { allServices } = await import('@/content/services');
  const { pageSummary } = await import('@/lib/page-summaries');
  return Object.entries(SERVICE_PRODUCT_LINKS)
    .filter(([, products]) => products.includes(productPath))
    .map(([slug]) => {
      const href = `/services/${slug}`;
      const title = allServices.find((s) => s.slug === slug)?.title ?? slug;
      return { title: `${title} Service`, description: pageSummary(href), href };
    })
    .slice(0, 2);
}

/**
 * The solution hub a product belongs to (PRODUCT_SOLUTION_HUB in lib/link-graph.ts), as one card.
 * Links a product child up to its /solutions topic page, which already links down to it.
 * Server only. Empty when the product has no matching solution topic or the hub isn't live.
 */
export async function solutionCardsForProduct(productPath: string): Promise<RelatedCardItem[]> {
  const { PRODUCT_SOLUTION_HUB, TOPICS } = await import('@/lib/link-graph');
  const { SOLUTION_HUBS } = await import('@/content/Solutions/pages');
  const topic = PRODUCT_SOLUTION_HUB[productPath];
  const hub = topic ? (SOLUTION_HUBS[topic] as { metaDescription?: string } | undefined) : undefined;
  if (!topic || !hub || !TOPICS[topic]) return [];
  const description = hub.metaDescription?.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? hub.metaDescription;
  return [{ title: `${TOPICS[topic].title} Solutions`, description, href: `/solutions/${topic}` }];
}
