// components/pillar/PillarExample.tsx
// Labelled brief for an illustrative example on a pillar page (Section.example). Two parts:
//   ExampleStrip: badge + situation / challenge / approach, under the section heading
//   ExampleSpec:  systems, checks, benefits and oversight, after the section's steps
// Every example on the service pages is a sample implementation, not a client project, and the label says so.
// The evidence slot (ExampleBrief.caseStudy) stays empty until a client approves a published case study.
import Link from 'next/link';
import type { ExampleBrief } from '@/content/type';
import { toneText, type Tone } from './shared';

export function ExampleStrip({ example, tone }: { example: ExampleBrief; tone: Tone }) {
  const t = toneText(tone);
  const cells = [
    { label: 'Business situation', text: example.situation },
    { label: 'Operational challenge', text: example.challenge },
    { label: 'Proposed implementation', text: example.approach },
  ];
  return (
    <div className="reveal mb-12 md:mb-14">
      <p className="mb-4 inline-flex items-center gap-2 border border-brand px-3 py-1 text-xs font-medium text-brand">
        <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
        {example.label}: not a client project
      </p>
      <dl className={`grid grid-cols-1 gap-px border md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 ${t.border} ${t.gridBg}`}>
        {cells.map((c) => (
          <div key={c.label} className={`p-5 md:p-6 ${t.cell}`}>
            <dt className={`eyebrow mb-2 text-[11px] ${t.muted}`}>{c.label}</dt>
            <dd className={`text-[15px] leading-relaxed ${t.dark ? 'text-white/85' : 'text-ink/85'}`}>{c.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function ExampleSpec({ example, tone }: { example: ExampleBrief; tone: Tone }) {
  const t = toneText(tone);
  const lists = [
    { label: 'Validation and quality controls', items: example.checks },
    { label: 'Expected operational benefits', items: example.benefits },
    { label: 'Limitations and human oversight', items: example.oversight },
  ];
  return (
    <div className="reveal mt-12 md:mt-14">
      <div className={`grid grid-cols-1 gap-px border sm:grid-cols-2 ${t.border} ${t.gridBg}`}>
        <div className={`p-5 md:p-6 ${t.cell}`}>
          <p className={`eyebrow mb-3 text-[11px] ${t.muted}`}>Systems involved</p>
          <ul className="flex flex-wrap gap-2">
            {example.systems.map((s) => (
              <li key={s} className={`border px-2.5 py-1 text-[13px] ${t.border} ${t.dark ? 'text-white/80' : 'text-ink/80'}`}>
                {s}
              </li>
            ))}
          </ul>
        </div>
        {lists.map((l) => (
          <div key={l.label} className={`p-5 md:p-6 ${t.cell}`}>
            <p className={`eyebrow mb-3 text-[11px] ${t.muted}`}>{l.label}</p>
            <ul className={`space-y-2 text-[15px] leading-relaxed ${t.body}`}>
              {l.items.map((it) => (
                <li key={it} className="flex gap-3">
                  <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {/* TODO(evidence): when a client approves a published case study for this service, add its link to the
          page's ExampleBrief (a `caseStudy` field) and show it here instead of this note. Never fill it with an
          unapproved or invented project. */}
      <p className={`mt-4 text-[13px] leading-relaxed ${t.muted}`}>
        This sample shows how we would approach the work. It is not a Clickmasters client project and reports no
        measured results. Published client work is on our{' '}
        <Link href="/case-studies" className={t.dark ? 'pillar-link pillar-link-dark' : 'pillar-link'}>
          case studies
        </Link>{' '}
        page.
      </p>
    </div>
  );
}
