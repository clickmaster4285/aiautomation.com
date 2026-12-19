// Page-level JSON-LD for standalone pages (about, contact, legal, hubs) that otherwise only carry
// the site-wide Organization/WebSite graph: a typed WebPage node plus a BreadcrumbList.
// Uses only the page's own title, description and path; no business facts are added here.
import { canonicalUrl } from '@/lib/canonical';
import { ORGANIZATION_ID, WEBSITE_ID } from '@/lib/organization';

type PageType = 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';

export function PageJsonLd({
  type = 'WebPage',
  name,
  description,
  path,
  parent,
  extraNodes = [],
}: {
  type?: PageType;
  /** Short page name, also used as the last breadcrumb. */
  name: string;
  description: string;
  path: string;
  /** Optional middle breadcrumb, e.g. About for /about/our-process. */
  parent?: { name: string; path: string };
  /** Extra nodes for this page only, e.g. the founder Person on /about. */
  extraNodes?: Record<string, unknown>[];
}) {
  const url = canonicalUrl(path);
  const graph = [
    {
      '@type': type,
      '@id': `${url}#webpage`,
      url,
      name,
      description,
      isPartOf: { '@id': WEBSITE_ID },
      publisher: { '@id': ORGANIZATION_ID },
      ...(type === 'AboutPage' || type === 'ContactPage' ? { about: { '@id': ORGANIZATION_ID } } : {}),
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('/') },
        ...(parent ? [{ '@type': 'ListItem', position: 2, name: parent.name, item: canonicalUrl(parent.path) }] : []),
        { '@type': 'ListItem', position: parent ? 3 : 2, name, item: url },
      ],
    },
    ...extraNodes,
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }}
    />
  );
}
