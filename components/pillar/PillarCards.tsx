// components/pillar/PillarCards.tsx
// Feature sections: numbered bordered cards (gap-px grid, as on the industry pages). When an item has
// a link, the whole card is the link and shows an "Explore" row; used to route to child services.
import Link from 'next/link';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Bot,
  Brain,
  CalendarCheck,
  Code,
  Database,
  FileText,
  GitBranch,
  Headphones,
  Layers,
  Megaphone,
  MessageSquare,
  PhoneCall,
  Plug,
  Receipt,
  ShoppingCart,
  Target,
  TrendingUp,
  UserCheck,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { Section } from '@/content/type';
import { RichText } from '@/components/solutions/sections/variants/RichText';
import { SectionHeader, linkCls, toneText, type Tone } from './shared';

// Explicit map (not a wildcard lucide import) to keep the bundle small. Add icons here as content needs them.
const ICONS: Record<string, LucideIcon> = {
  BarChart3,
  BookOpen,
  Bot,
  Brain,
  CalendarCheck,
  Code,
  Database,
  FileText,
  GitBranch,
  Headphones,
  Layers,
  Megaphone,
  MessageSquare,
  PhoneCall,
  Plug,
  Receipt,
  ShoppingCart,
  Target,
  TrendingUp,
  UserCheck,
  Users,
};

export default function PillarCards({ section, marker, tone }: { section: Section; marker: string; tone: Tone }) {
  const t = toneText(tone);
  const items = section.items || [];
  // Five cards sit 3 + 2 on a six-column grid, so no card is left alone on the last row.
  const five = items.length === 5;
  // Two columns until 2xl: from xl the contents bar takes the right gutter.
  const cols = five ? '2xl:grid-cols-6' : items.length % 3 === 0 ? '2xl:grid-cols-3' : items.length === 4 ? '2xl:grid-cols-4' : '';
  const span = (i: number) =>
    [
      five ? (i < 3 ? '2xl:col-span-2' : '2xl:col-span-3') : '',
      // On two columns an odd last card takes the full row.
      items.length % 2 === 1 && i === items.length - 1 ? (five ? 'sm:col-span-2' : 'sm:col-span-2 2xl:col-span-1') : '',
    ].join(' ');

  return (
    <>
      <SectionHeader section={section} marker={marker} tone={tone} />
      <div className={`reveal grid grid-cols-1 gap-px border sm:grid-cols-2 ${cols} ${t.border} ${t.gridBg}`}>
        {items.map((item, i) => {
          const Icon = (item.icon && ICONS[item.icon]) || Zap;
          const body = (
            <>
              <div className="mb-8 flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center border border-brand/30 bg-brand/10 text-brand transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                  <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                </span>
                <span className={`eyebrow text-xs transition-colors group-hover:text-brand ${t.muted}`}>{String(i + 1).padStart(2, '0')}</span>
              </div>
              {item.title && <h3 className="display mb-3 text-2xl transition-colors group-hover:text-brand md:text-3xl">{item.title}</h3>}
              {item.description && (
                <p className={`text-sm leading-relaxed md:text-base ${t.muted}`}>
                  <RichText text={item.description} linkClassName={linkCls(t.dark)} />
                </p>
              )}
              {item.link && (
                <span className="eyebrow mt-auto inline-flex items-center gap-2 pt-8 text-xs text-ink transition-colors group-hover:text-brand md:text-sm">
                  Explore service
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              )}
            </>
          );
          const cls = `pillar-card group flex h-full flex-col p-6 md:p-8 ${t.cell} ${span(i)}`;
          return item.link ? (
            <Link key={item.title} href={item.link} className={cls}>
              {body}
            </Link>
          ) : (
            <div key={item.title || i} className={cls}>
              {body}
            </div>
          );
        })}
      </div>
    </>
  );
}
