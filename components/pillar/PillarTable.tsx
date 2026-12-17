// components/pillar/PillarTable.tsx
// Grid sections with `columns`: a sharp-cornered bordered table on desktop (eyebrow headers, display
// first column), stacked cards on mobile so nothing scrolls sideways. Cells support **bold** and links.
import type { Section } from '@/content/type';
import { RichText } from '@/components/solutions/sections/variants/RichText';
import { Figure, SectionHeader, linkCls, toneText, type Tone } from './shared';

// Single-markup classes. Tables with 4 columns need more room next to the contents bar, so they switch
// from cards to a table at 2xl instead of xl; 5+ columns never fit beside it, so they stay cards
// (SINGLE_CARDS: the base classes above with the breakpoint variants left out). Written out for Tailwind.
const SINGLE_XL = {
    table: 'block w-full text-left xl:table xl:table-fixed',
    thead: 'hidden xl:table-header-group',
    tbody: 'grid grid-cols-1 gap-px xl:table-row-group xl:divide-y xl:bg-transparent',
    tr: 'group block p-5 align-top transition-colors xl:table-row xl:bg-transparent xl:p-0',
    th: 'mb-4 block font-normal xl:mb-0 xl:table-cell xl:px-6 xl:py-6',
    num: 'eyebrow pt-1 text-xs text-brand tabular-nums xl:pt-1.5',
    title: 'display text-xl leading-snug transition-colors group-hover:text-brand xl:text-lg',
    td: 'mt-3 block text-sm leading-relaxed xl:mt-0 xl:table-cell xl:px-6 xl:py-6 xl:text-[15px]',
    label: 'eyebrow mb-1 block text-[11px] xl:hidden',
  };
const SINGLE_2XL = {
    table: 'block w-full text-left 2xl:table 2xl:table-fixed',
    thead: 'hidden 2xl:table-header-group',
    tbody: 'grid grid-cols-1 gap-px 2xl:table-row-group 2xl:divide-y 2xl:bg-transparent',
    tr: 'group block p-5 align-top transition-colors 2xl:table-row 2xl:bg-transparent 2xl:p-0',
    th: 'mb-4 block font-normal 2xl:mb-0 2xl:table-cell 2xl:px-6 2xl:py-6',
    num: 'eyebrow pt-1 text-xs text-brand tabular-nums 2xl:pt-1.5',
    title: 'display text-xl leading-snug transition-colors group-hover:text-brand 2xl:text-lg',
    td: 'mt-3 block text-sm leading-relaxed 2xl:mt-0 2xl:table-cell 2xl:px-6 2xl:py-6 2xl:text-[15px]',
    label: 'eyebrow mb-1 block text-[11px] 2xl:hidden',
  };
const SINGLE_CARDS = Object.fromEntries(
  Object.entries(SINGLE_XL).map(([key, cls]) => [key, cls.split(' ').filter((c) => !c.startsWith('xl:')).join(' ')])
) as typeof SINGLE_XL;

export default function PillarTable({
  section,
  marker,
  tone,
  single = false,
}: {
  section: Section;
  marker: string;
  tone: Tone;
  /** Render the content once: stacked cards, then a table from xl (2xl for 4 columns; 5+ stay cards). See ServiceContent.singleTables. */
  single?: boolean;
}) {
  const t = toneText(tone);
  const link = linkCls(t.dark);
  const columns = section.columns || [];
  const rows = (section.items || []).map((item) => [item.title || '', ...(item.columns || [])]);

  if (single) {
    // One <table>. Below xl the rows display as the same bordered cards as the mobile layout, each cell
    // labelled with its column; from xl (2xl for 4 columns), where the column is wide enough next to the
    // contents bar, it is a normal table. Tables with 5+ columns stay cards. Explicit ARIA roles keep table semantics while display is changed.
    const k = columns.length >= 5 ? SINGLE_CARDS : columns.length === 4 ? SINGLE_2XL : SINGLE_XL;
    return (
      <>
        <SectionHeader section={section} marker={marker} tone={tone} />
        <div className={`reveal border ${t.border}`}>
          <table role="table" className={k.table}>
            <colgroup>
              {columns.map((_, i) => (
                <col key={i} className={i === 0 ? 'w-[30%]' : undefined} />
              ))}
            </colgroup>
            <thead role="rowgroup" className={k.thead}>
              <tr role="row" className={`border-b ${t.border}`}>
                {columns.map((col) => (
                  <th key={col} role="columnheader" scope="col" className={`eyebrow px-6 py-4 text-xs font-normal ${t.muted}`}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody
              role="rowgroup"
              className={`${k.tbody} ${t.gridBg} ${t.divide}`}
            >
              {rows.map((row, r) => (
                <tr
                  key={r}
                  role="row"
                  className={`${k.tr} ${t.cell} ${t.hover}`}
                >
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} role="rowheader" scope="row" className={k.th}>
                        <span className="flex gap-3">
                          <span className={k.num}>{String(r + 1).padStart(2, '0')}</span>
                          <span className={k.title}>
                            <RichText text={cell} linkClassName={link} />
                          </span>
                        </span>
                      </th>
                    ) : (
                      <td
                        key={c}
                        role="cell"
                        className={`${k.td} ${t.body}`}
                      >
                        <span className={`${k.label} ${t.muted}`}>{columns[c]}</span>
                        <RichText text={cell} linkClassName={link} />
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {section.figure && <Figure figure={section.figure} tone={tone} />}
      </>
    );
  }

  return (
    <>
      <SectionHeader section={section} marker={marker} tone={tone} />

      {/* Desktop table */}
      <div className={`reveal hidden border md:block ${t.border}`}>
        <table className="w-full table-fixed text-left">
          <colgroup>
            {columns.map((_, i) => (
              <col key={i} className={i === 0 ? 'w-[30%]' : undefined} />
            ))}
          </colgroup>
          <thead>
            <tr className={`border-b ${t.border}`}>
              {columns.map((col) => (
                <th key={col} scope="col" className={`eyebrow px-6 py-4 text-xs font-normal ${t.muted}`}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={`divide-y ${t.divide}`}>
            {rows.map((row, r) => (
              <tr key={r} className={`group align-top transition-colors ${t.hover}`}>
                {row.map((cell, c) =>
                  c === 0 ? (
                    <th key={c} scope="row" className="px-6 py-6 font-normal">
                      <span className="flex gap-3">
                        <span className="eyebrow pt-1.5 text-xs text-brand tabular-nums">{String(r + 1).padStart(2, '0')}</span>
                        <span className="display text-lg leading-snug transition-colors group-hover:text-brand">
                          <RichText text={cell} linkClassName={link} />
                        </span>
                      </span>
                    </th>
                  ) : (
                    <td key={c} className={`px-6 py-6 text-[15px] leading-relaxed ${t.body}`}>
                      <RichText text={cell} linkClassName={link} />
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className={`reveal grid grid-cols-1 gap-px border md:hidden ${t.border} ${t.gridBg}`}>
        {rows.map((row, r) => (
          <div key={r} className={`p-5 ${t.cell}`}>
            <div className="mb-4 flex gap-3">
              <span className="eyebrow pt-1 text-xs text-brand tabular-nums">{String(r + 1).padStart(2, '0')}</span>
              <h3 className="display text-xl leading-snug">
                <RichText text={row[0]} linkClassName={link} />
              </h3>
            </div>
            <dl className="space-y-3">
              {row.slice(1).map((cell, c) => (
                <div key={c}>
                  <dt className={`eyebrow mb-1 text-[11px] ${t.muted}`}>{columns[c + 1]}</dt>
                  <dd className={`text-sm leading-relaxed ${t.body}`}>
                    <RichText text={cell} linkClassName={link} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      {section.figure && <Figure figure={section.figure} tone={tone} />}
    </>
  );
}
