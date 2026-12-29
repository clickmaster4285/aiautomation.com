// content/type.ts

// ── Existing Types ──

export interface SectionItem {
  title?: string;
  /** Fallback heading some stats items use instead of `title`. */
  label?: string;
  description?: string;
  icon?: string;
  link?: string;
  image?: string | {
    src: string;
    alt?: string;
    width?: number;
    height?: number;
    fadeEdges?: boolean;
  };
  value?: number | string;
  suffix?: string;
  prefix?: string;
  isViewAll?: boolean;
  columns?: string[];
  // ✅ NEW — case studies
  challenge?: string;
  solution?: string;
  result?: string;
  // ✅ NEW — reviews
  quote?: string;
  author?: string;
}

export interface Section {
  type:
    | 'hero'
    | 'text'
    | 'features'
    | 'grid'
    | 'steps'
    | 'stats'
    | 'painpoint'
    | 'image-text'
    | 'faq'
    | 'cta'
    // ✅ NEW
    | 'industries'
    | 'casestudies'
    | 'reviews';
  heading?: string;
  subheading?: string;
  content?: string | string[];
  items?: SectionItem[];
  columns?: string[];
  stats?: { label: string; value: string }[];
  ctas?: { text: string; link: string; primary?: boolean }[];
  image?: string | {
    src: string;
    alt?: string;
    width?: number;
    height?: number;
    fadeEdges?: boolean;
  };
  cta?: { text: string; link: string; primary?: boolean };
  /** Pillar template only: label shown in the section's label row (e.g. "How it works"). */
  eyebrow?: string;
  /** Pillar template only: section background. Defaults alternate paper / secondary. */
  tone?: 'paper' | 'secondary' | 'ink';
  /** Diagram shown under a text section (services TextSec). Separate from `image`, which TextSec ignores. */
  figure?: { src: string; srcSet?: string; alt: string; width: number; height: number; caption?: string };
  /**
   * Pillar template, text sections only: a labelled brief for an illustrative example (not a client project).
   * The situation strip renders under the heading, the rest after the section's steps.
   */
  example?: ExampleBrief;
  /** Pillar template, text sections only: HTML demonstrations built from synthetic data, rendered after the text. */
  visuals?: PillarVisual[];
}

/** Illustrative example brief. Every field describes a sample implementation, never a client result. */
export interface ExampleBrief {
  /** Badge text, e.g. "Illustrative example". */
  label: string;
  situation: string;
  challenge: string;
  approach: string;
  /** System categories involved (e.g. "Field service app", "Accounting system"). */
  systems: string[];
  checks: string[];
  /** Expected operational benefits, in words. No percentages or invented results. */
  benefits: string[];
  /** Limitations and where people stay in control. */
  oversight: string[];
}

/** Status of one step in a run-log demonstration; always shown as text as well as colour. */
export type RunStatus = 'done' | 'review' | 'waiting' | 'stopped' | 'skipped';

export type PillarVisual =
  | {
      kind: 'before-after';
      title: string;
      before: { title: string; items: string[] };
      after: { title: string; items: string[] };
      note?: string;
    }
  | {
      kind: 'run-log';
      title: string;
      /** Short facts shown in the log header, e.g. ["Job J-1048", "Started 16:42"]. */
      meta: string[];
      /** Who does each step: shown as a tag. */
      steps: { label: string; actor: string; detail: string; status: RunStatus }[];
      note?: string;
    }
  | {
      kind: 'dashboard';
      title: string;
      period: string;
      kpis: { label: string; value: string; change: string; flag?: string }[];
      bars: { title: string; unit?: string; rows: { label: string; value: number; display: string }[] };
      checks: { label: string; status: RunStatus }[];
      summary: { title: string; text: string; status: string };
      note?: string;
    }
  | {
      kind: 'assistant';
      title: string;
      context: string[];
      requirements: { label: string; status: RunStatus }[];
      sources: { ref: string; title: string }[];
      draft: { heading: string; text: string };
      checks: { label: string; status: RunStatus }[];
      status: string;
      note?: string;
    }
  | {
      kind: 'roadmap';
      title: string;
      lanes: { title: string; tag: string; items: { title: string; detail: string }[] }[];
      note?: string;
    };

export interface ServiceContent {
  slug: string;
  title: string;
  metaDescription?: string;
  keywords?: string;
  /** 'pillar' renders with components/pillar (homepage design system) instead of ServiceTemplate. */
  template?: 'default' | 'workflow' | 'dark' | 'light' | 'pillar';
  path?: string;
  /** Emit FAQPage JSON-LD from the page's faq section (opt-in per page). */
  faqSchema?: boolean;
  /** Open Graph image path (1200x630). Falls back to the site default. */
  ogImage?: string;
  /** Alt text for the Open Graph image (og:image:alt). */
  ogImageAlt?: string;
  /** Optional Service schema details. */
  schema?: { serviceType?: string; areaServed?: string[] };
  /** ISO date (YYYY-MM-DD) the content was last reviewed; emitted as WebPage dateModified. */
  lastReviewed?: string;
  /** ISO date the content last changed (from git), for the sitemap on pages without a lastReviewed date. */
  lastModified?: string;
  /**
   * Pillar template only: render each table once (cards, then a table from xl or 2xl; 5+ columns stay cards) instead of a
   * desktop table plus a separate set of mobile cards. On by default since 18 Dec 2026 (ticket PF-03/AIA-04: the
   * double markup sent every table's text twice in the HTML and twice in the RSC payload); set false to opt out.
   */
  singleTables?: boolean;
  /** Pillar template only: name of the free offer in the hero form heading, e.g. 'AI strategy audit'. Default 'automation audit'. */
  leadOffer?: string;
  /**
   * Pillar template only: service-specific wording for the next step. All of it still leads to the same working
   * form and /free-automation-audit, so tracking (generate_lead, data-cta-position) is unchanged.
   */
  conversion?: {
    /** Hero form line under its heading. Default: the generic "No pitch…" line. */
    formIntro?: string;
    /** Placeholder for the hero form's message box. */
    messagePlaceholder?: string;
    /** Mobile bottom bar note, e.g. "Free 30-minute audit of one process". */
    barNote?: string;
    /** Button text in the mobile bottom bar and the contents bar. Default "Book a Free Audit". */
    barText?: string;
  };
  sections: Section[];
}

// ── SOLUTION TYPES ──

export interface FAQ {
  question: string;
  answer: string;
}

export interface SolutionFeature {
  icon: string;
  title: string;
  description: string;
}

export interface SolutionProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface SolutionStat {
  value: string;
  label: string;
}

export interface RelatedSolution {
  title: string;
  slug: string;
  description: string;
}

export interface SolutionData {
  slug: string;
  url: string;
  platform: string;
  category: string;
  title: string;
  primaryKeyword: string;
  titleTag: string;
  metaDescription: string;
  keywordEvidence: string;
  schema: string;
  internalLinks: string[];
  heroHeading: string;
  heroSubheading: string;
  heroBadge: string;
  description: string;
  sections: {
    [key: string]: string;
  };
  features: SolutionFeature[];
  processSteps: SolutionProcessStep[];
  stats: SolutionStat[];
  bestFor: string[];
  considerAlternatives: string[];
  relatedSolutions: RelatedSolution[];
  faqQuestions: FAQ[];
  cta: string;
  bookingLink: string;
  /** Layout for app/solutions/[service]/[slug] (see components/solutions/SolutionPage.tsx). */
  page: SolutionPageConfig;
}

/**
 * One section of a solution page, rendered by components/solutions/SolutionPage.tsx.
 * - type:    section component name (HeroSection, WhySection, ContentSection, FAQSection, …)
 * - section: key in `sections` whose copy the block renders
 * - props:   page-specific props (titles, subtitles, ids, hero visual…). Values may reference the
 *            content object: { $ref: 'field', slice?: [a, b] }, { $related: 'title' | 'subtitle' },
 *            { $element: 'AutomationHeroMockup' | 'ChatbotHeroMockup', props }.
 */
export interface SolutionBlock {
  type: string;
  section?: string;
  props?: Record<string, unknown>;
}

export interface SolutionPageConfig {
  /** Service JSON-LD fields. */
  schema: { name: string; serviceType: string };
  /** Sections in render order. */
  blocks: SolutionBlock[];
}

/** What the solution page template needs. SolutionData satisfies it; a few hub files use array sections. */
export interface SolutionPageContent {
  url: string;
  titleTag: string;
  metaDescription: string;
  primaryKeyword: string;
  sections: Record<string, string | string[]>;
  relatedSolutions?: RelatedSolution[];
  page: SolutionPageConfig;
  /**
   * Rewritten hubs: the page renders with the pillar template from this content instead of `page.blocks`
   * (app/solutions/[service]). titleTag/metaDescription above stay the source for /solutions cards and metadata.
   */
  pillar?: ServiceContent;
}