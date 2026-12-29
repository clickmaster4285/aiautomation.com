// app/solutions/page.tsx
// The /solutions hub. Cards show a title, a one-line summary and a link; each page's full description
// lives on that page. Only indexable pages are listed: the 14 solution types and their with-<platform>
// pages. The 182 noindex for-<industry> pages are not rendered or serialized here (SEO ticket AIA-02/03:
// the hub was 954 KB of HTML with ~200 long cards, measured 3 Dec 2026).
import { Metadata } from 'next';
import ConceptProjects from '@/components/projects/ConceptProjects';
import { PROJECT_SLUGS } from '@/content/projects/data';
import Link from 'next/link';
import { canonicalPath, canonicalUrl } from '@/lib/canonical';
import { withSocialDefaults } from '@/lib/seo';
import { HubJsonLd } from '@/components/seo/HubJsonLd';
import { hubSeo } from '@/lib/hub-seo';
import { SOLUTION_HUBS, SOLUTION_DETAILS } from '@/content/Solutions/pages';
import { TOPICS, PLATFORMS } from '@/lib/link-graph';
import { isIndexableSolutionPath } from '@/lib/solution-indexing';
import { HeroSection } from '@/components/solutions/sections/Hero';
import { Section, SectionHeading } from '@/components/solutions/layout/Section';
import {
  MessageSquare,
  Workflow,
  Database,
  Headphones,
  FileText,
  Target,
  TrendingUp,
  BarChart3,
  Briefcase,
  Brain,
  PhoneCall,
  CalendarCheck,
  Receipt,
  Cog,
  ArrowRight,
  BrainCircuit,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const metadata: Metadata = withSocialDefaults({
  title: 'AI Automation Solutions for Business Teams | Clickmasters',
  description: 'Explore Clickmasters AI automation solutions for sales, support, documents, reporting, and the tools your team already uses. Book a free audit.',
  alternates: {
    canonical: canonicalUrl('/solutions'),
  },
});

// One icon per solution type (the /solutions/<type> slug).
const topicIcons: Record<string, LucideIcon> = {
  'ai-agents': Brain,
  'ai-chatbots': MessageSquare,
  'ai-voice-agents': PhoneCall,
  'ai-workflow-automation': Workflow,
  'business-process-automation': Cog,
  'lead-generation-automation': Target,
  'reporting-automation': BarChart3,
  'appointment-booking-automation': CalendarCheck,
  'crm-automation': Database,
  'customer-support-automation': Headphones,
  'document-automation': FileText,
  'invoice-automation': Receipt,
  'marketing-automation': TrendingUp,
  'sales-automation': Briefcase,
};

// Each icon is defined once as a <symbol> and every card references it with <use>, so the SVG paths are
// not repeated per card in the HTML and again in the RSC payload.
const spriteIcons: LucideIcon[] = Array.from(new Set<LucideIcon>([...Object.values(topicIcons), BrainCircuit, ArrowRight]));
const spriteId = (icon: LucideIcon) => `solutions-icon-${spriteIcons.indexOf(icon)}`;

function IconSprite() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
      <defs>
        {spriteIcons.map((Icon) => (
          <symbol key={spriteId(Icon)} id={spriteId(Icon)} viewBox="0 0 24 24">
            <Icon />
          </symbol>
        ))}
      </defs>
    </svg>
  );
}

function SpriteIcon({ icon, className }: { icon: LucideIcon; className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <use href={`#${spriteId(icon)}`} />
    </svg>
  );
}

/** First sentence of a meta description, without the closing call to action. */
function oneLine(text = ''): string {
  const first = text.replace(/\s*Book a free (automation )?audit\.?\s*$/i, '').trim();
  const end = first.search(/[.!?](\s|$)/);
  return end > 0 ? first.slice(0, end + 1) : first;
}

/** Title tag without the " | Clickmasters" suffix. */
const shortTitle = (titleTag: string) => titleTag.split(' | ')[0];

type Card = { href: string; title: string; summary: string; icon: LucideIcon };

const typeCards: Card[] = Object.entries(SOLUTION_HUBS).map(([slug, page]) => ({
  href: canonicalPath(page.url),
  title: TOPICS[slug]?.title ?? shortTitle(page.titleTag),
  summary: oneLine(page.metaDescription),
  icon: topicIcons[slug] ?? BrainCircuit,
}));

const platformCards: Card[] = Object.entries(SOLUTION_DETAILS)
  .filter(([key]) => key.split('/')[1]?.startsWith('with-') && isIndexableSolutionPath(key))
  .map(([key, page]) => {
    const [topic, child] = key.split('/');
    const platform = PLATFORMS[child.slice(5)]?.name;
    return {
      href: canonicalPath(page.url),
      title: platform ? `${TOPICS[topic]?.title ?? topic} with ${platform}` : shortTitle(page.titleTag),
      summary: oneLine(page.metaDescription),
      icon: topicIcons[topic] ?? BrainCircuit,
    };
  });

function CardGrid({ cards }: { cards: Card[] }) {
  return (
    <div className="grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <Link
          key={card.href}
          href={card.href}
          className="group flex h-full flex-col bg-paper p-6 transition-colors duration-500 hover:bg-ink hover:text-white md:p-8"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-brand/30 bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
              <SpriteIcon icon={card.icon} className="h-5 w-5" />
            </div>
            <h3 className="display text-lg transition-colors group-hover:text-brand md:text-xl">{card.title}</h3>
          </div>
          <p className="mb-5 text-sm leading-relaxed text-muted-foreground group-hover:text-white/70">{card.summary}</p>
          <div className="eyebrow mt-auto flex items-center gap-2 text-xs text-brand">
            <span>Learn More</span>
            <SpriteIcon icon={ArrowRight} className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function SolutionsPage() {
  const heroData = {
    badge: 'Solutions',
    heading: 'AI Automation Solutions',
    subheading:
      'AI automation solutions built around the way your business works. They range from AI chatbots and AI agents to workflow, CRM, sales, customer support, document and reporting automation. We connect the tools you already use with practical workflows that people review. The result is less repetitive work, faster replies and room for your team to grow.',
    primaryCta: {
      text: 'Book a Free Audit',
      href: '/free-automation-audit',
    },
    leadName: 'AI automation solutions',
    subheadingClassName: 'lg:text-[1.625rem]',
    textSize: 'xlarge' as const,
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Solutions', href: '/solutions' },
    ],
  };

  return (
    <>
      <HubJsonLd hub={hubSeo.solutions} />
      <IconSprite />
      <HeroSection {...heroData} />

      <Section bg="paper" pattern="dots" className="py-20">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="Explore Our Solutions"
            subtitle="End-to-end automation systems that save time, reduce errors, and scale with your business."
            eyebrow="Solutions"
            align="center"
          />

          <h2 className="display mb-6 mt-12 text-2xl md:text-3xl">By type of automation</h2>
          <CardGrid cards={typeCards} />

          {platformCards.length > 0 && (
            <>
              <h2 className="display mb-6 mt-16 text-2xl md:text-3xl">On the platform you already use</h2>
              <CardGrid cards={platformCards} />
            </>
          )}
        </div>
      </Section>
      <ConceptProjects slugs={PROJECT_SLUGS} />
    </>
  );
}
