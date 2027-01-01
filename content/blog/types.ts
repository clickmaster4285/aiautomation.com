// content/blog/types.ts
// Code-owned blog articles, rendered by app/blog/[slug]/page.tsx.
// Text fields support the RichText syntax: **bold** and [anchor](/path).

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'table'; caption?: string; head: string[]; rows: string[][] }
  | { type: 'callout'; title?: string; text: string }
  /**
   * A diagram from scripts/content-images (public/images/blog/<slug>/). src is the 1920px file, srcSet the
   * 960/1920/2560 files. Alt text over ~100 characters is written "Short name: full description"; the page
   * shows the short name as alt and the full description as a text version under the image.
   * mobile: optional narrow drawing of the same diagram, used below 768px so its text stays readable.
   */
  | {
      type: 'figure';
      src: string;
      srcSet?: string;
      mobile?: { src: string; width: number; height: number };
      alt: string;
      width: number;
      height: number;
      caption?: string;
    };

export interface ArticleSection {
  /** H2. An id is derived from it for the table of contents. */
  heading: string;
  blocks: ArticleBlock[];
  /** Optional H3 subsections. */
  subsections?: { heading: string; blocks: ArticleBlock[] }[];
}

export interface BlogArticle {
  slug: string;
  /** <title>, max 60 characters including the brand. */
  title: string;
  /** Meta description, 140 to 155 characters. */
  metaDescription: string;
  keywords?: string;
  /** Share image (1200x630) for Open Graph, Twitter and the BlogPosting schema. Defaults to the site image. */
  ogImage?: string;
  /**
   * Optional image at the top of the article, above the intro. Posts without it are unchanged. Do not use the
   * share image here: it repeats the title.
   */
  banner?: { src: string; srcSet?: string; alt: string; width: number; height: number };
  /** H1, max 70 characters. */
  h1: string;
  /** Card and hub summary. */
  excerpt: string;
  /** Cluster this article supports (see lib/link-graph.ts topics). */
  category: string;
  /** ISO dates. dateModified changes only when the content changes. */
  datePublished: string;
  dateModified: string;
  /**
   * The person who wrote the post, shown in the byline and as a schema.org Person. Only set it to the
   * real author. Without it the author is the founder, Amjad Khan (owner decision, 19 Dec 2026), whose
   * byline links to /about#founder and whose Person node is founderNode() in lib/organization.ts.
   */
  author?: { name: string; jobTitle?: string; url?: string };
  readMinutes: number;
  /** Paragraphs under the H1, before the first H2. */
  intro: string[];
  /** Short answer box shown near the top (also good for featured snippets). */
  keyTakeaways?: string[];
  sections: ArticleSection[];
  faqs?: { question: string; answer: string }[];
  /** Commercial and pillar pages this article supports. */
  related: { href: string; label: string }[];
  /** Official sources the facts were checked against. */
  sources?: { label: string; url: string; checked: string }[];
}
