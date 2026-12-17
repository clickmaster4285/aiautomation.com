"use client";

import { canonicalUrl } from "@/lib/canonical";
import { ORGANIZATION_ID, WEBSITE_ID } from "@/lib/organization";
import type { HubSeo } from "@/lib/hub-seo";

type Faq = { question: string; answer: string };

export function HubJsonLd({
  hub,
  faqs,
  breadcrumbs = true,
}: {
  hub: HubSeo;
  faqs?: Faq[];
  /** False where a layout already emits the BreadcrumbList (app/solutions/layout.tsx). */
  breadcrumbs?: boolean;
}) {
  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: hub.crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: canonicalUrl(crumb.path),
      })),
    },
    {
      "@type": "Service",
      ...(hub.dateModified ? { "@id": `${canonicalUrl(hub.path)}#service` } : {}),
      name: hub.name,
      description: hub.description,
      url: canonicalUrl(hub.path),
      provider: { "@id": ORGANIZATION_ID },
      ...(hub.serviceType ? { serviceType: hub.serviceType } : {}),
      ...(hub.areaServed?.length
        ? { areaServed: hub.areaServed.map((name) => ({ "@type": "Country", name })) }
        : {}),
    },
  ];

  if (hub.dateModified) {
    graph.push({
      "@type": "WebPage",
      "@id": `${canonicalUrl(hub.path)}#webpage`,
      url: canonicalUrl(hub.path),
      name: hub.title,
      inLanguage: "en",
      dateModified: hub.dateModified,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": `${canonicalUrl(hub.path)}#service` },
    });
  }

  if (!breadcrumbs) graph.shift();

  if (faqs && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }),
      }}
    />
  );
}
