"use client";

import { canonicalUrl } from "@/lib/canonical";
import { ORGANIZATION_ID } from "@/lib/organization";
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
      name: hub.name,
      description: hub.description,
      url: canonicalUrl(hub.path),
      provider: { "@id": ORGANIZATION_ID },
    },
  ];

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
